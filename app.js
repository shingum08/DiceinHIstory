"use strict";(()=>{var yx=Object.defineProperty;var xx=(n,e,t)=>e in n?yx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var re=(n,e,t)=>xx(n,typeof e!="symbol"?e+"":e,t);var l0=0,qd=1,c0=2;var _r=1,u0=2,wo=3,Vs=0,Nn=1,Jt=2,br=0,Ws=1,wi=2,Yd=3,Zd=4,h0=5;var Mr=100,d0=101,f0=102,p0=103,m0=104,g0=200,y0=201,x0=202,v0=203,Qd=204,Kd=205,_0=206,b0=207,M0=208,S0=209,w0=210,E0=211,T0=212,A0=213,R0=214,Tc=0,Ac=1,Rc=2,uo=3,Cc=4,Pc=5,Lc=6,Ic=7,uu=0,C0=1,P0=2,Yi=0,Jd=1,jd=2,ef=3,qa=4,tf=5,nf=6,sf=7;var rf=300,ps=301,$s=302,Ya=303,Za=304,ho=1e3,Bi=1001,kc=1002,$t=1003,hu=1004;var of=1005;var kn=1006,L0=1007;var Sr=1008;var Xn=1009,af=1010,lf=1011,Eo=1012,du=1013,Ei=1014,ti=1015,Ti=1016,fu=1017,pu=1018,wr=1020,cf=35902,uf=35899,hf=1021,df=1022,Ai=1023,Gi=1026,Zi=1027,mu=1028,gu=1029,Xs=1030,yu=1031;var xu=1033,Qa=33776,Ka=33777,Ja=33778,ja=33779,vu=35840,_u=35841,bu=35842,Mu=35843,Su=36196,wu=37492,Eu=37496,Tu=37488,Au=37489,el=37490,Ru=37491,Cu=37808,Pu=37809,Lu=37810,Iu=37811,ku=37812,Du=37813,Nu=37814,Uu=37815,Fu=37816,Ou=37817,Bu=37818,Hu=37819,zu=37820,Gu=37821,Vu=36492,Wu=36494,$u=36495,Xu=36283,qu=36284,tl=36285,Yu=36286;var ya=2300,Dc=2301,Sc=2302,Nd=2303,Ud=2400,Fd=2401,Od=2402;var I0=3200;var nl=0,k0=1,Ri="",Tn="srgb",xa="srgb-linear",va="linear",Et="srgb";var wc=7680;var D0=519,N0=512,U0=513,F0=514,ff=515,O0=516,B0=517,pf=518,mf=519,gf=35044;var yf="300 es",di=2e3,fo=2001;function vx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var _x={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_x.Float16Array=Float16Array);function bx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H0(){let n=po("canvas");return n.style.display="block",n}var Sm={},mo=null;function _a(...n){let e="THREE."+n.shift();mo?mo("log",e,...n):console.log(e,...n)}function z0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=z0(n);let e="THREE."+n.shift();if(mo)mo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=z0(n);let e="THREE."+n.shift();if(mo)mo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){let e=n.join(" ");e in Sm||(Sm[e]=!0,je(...n))}function G0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var V0={[Tc]:Tc,[Rc]:Lc,[Cc]:Cc,[uo]:Pc,[Ac]:Ac,[Lc]:Rc,[Ic]:Ic,[Pc]:uo},Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ad=Math.PI/180,Nc=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Mx(n,e){return(n%e+e)%e}function ld(n,e,t){return(1-t)*n+t*e}function Zu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Sf=class Sf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sf.prototype.isVector2=!0;var ge=Sf,jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wf=class wf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cd.copy(this).projectOnVector(e),this.sub(cd)}reflect(e){return this.sub(cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wf.prototype.isVector3=!0;var C=wf,cd=new C,wm=new jt,Ef=class Ef{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],y=s[0],m=s[3],g=s[6],v=s[1],T=s[4],w=s[7],E=s[2],S=s[5],x=s[8];return r[0]=o*y+a*v+l*E,r[3]=o*m+a*T+l*S,r[6]=o*g+a*w+l*x,r[1]=c*y+u*v+d*E,r[4]=c*m+u*T+d*S,r[7]=c*g+u*w+d*x,r[2]=h*y+f*v+p*E,r[5]=h*m+f*T+p*S,r[8]=h*g+f*w+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ud.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ud.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;var ot=Ef,ud=new ot,Em=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:e,whitePoint:i,transfer:va,toXYZ:Em,fromXYZ:Tm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Em,fromXYZ:Tm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var yt=Sx();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,Uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=po("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hd(s[o].image)):r.push(hd(s[o]))}else r=hd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Ex=0,dd=new C,An=class n extends Vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=kn,o=Sr,a=Ai,l=Xn,c=n.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=qs(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dd).x}get height(){return this.source.getSize(dd).y}get depth(){return this.source.getSize(dd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ho:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ho:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=rf;An.DEFAULT_ANISOTROPY=1;var Tf=class Tf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(f+1)/2,E=(g+1)/2,S=(u+h)/4,x=(d+y)/4,_=(p+m)/4;return T>w&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=x/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=_/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;var Rt=Tf,Fc=class extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Fc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ba=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cu=class cu{constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,Ax)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ps.crossVectors(i,Qn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ps.crossVectors(i,Qn)),Ps.normalize(),Xl.crossVectors(Qn,Ps),s[0]=Ps.x,s[4]=Xl.x,s[8]=Qn.x,s[1]=Ps.y,s[5]=Xl.y,s[9]=Qn.y,s[2]=Ps.z,s[6]=Xl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],y=i[6],m=i[10],g=i[14],v=i[3],T=i[7],w=i[11],E=i[15],S=s[0],x=s[4],_=s[8],P=s[12],R=s[1],U=s[5],B=s[9],k=s[13],I=s[2],O=s[6],q=s[10],z=s[14],ee=s[3],G=s[7],te=s[11],F=s[15];return r[0]=o*S+a*R+l*I+c*ee,r[4]=o*x+a*U+l*O+c*G,r[8]=o*_+a*B+l*q+c*te,r[12]=o*P+a*k+l*z+c*F,r[1]=u*S+d*R+h*I+f*ee,r[5]=u*x+d*U+h*O+f*G,r[9]=u*_+d*B+h*q+f*te,r[13]=u*P+d*k+h*z+f*F,r[2]=p*S+y*R+m*I+g*ee,r[6]=p*x+y*U+m*O+g*G,r[10]=p*_+y*B+m*q+g*te,r[14]=p*P+y*k+m*z+g*F,r[3]=v*S+T*R+w*I+E*ee,r[7]=v*x+T*U+w*O+E*G,r[11]=v*_+T*B+w*q+E*te,r[15]=v*P+T*k+w*z+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*f-c*h,T=a*f-c*d,w=a*h-l*d,E=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(y*v-m*T+g*w)-i*(p*v-m*E+g*S)+s*(p*T-y*E+g*x)-r*(p*w-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*a-i*o,T=t*l-s*o,w=t*c-r*o,E=i*l-s*a,S=i*c-r*a,x=s*c-r*l,_=u*y-d*p,P=u*m-h*p,R=u*g-f*p,U=d*m-h*y,B=d*g-f*y,k=h*g-f*m,I=v*k-T*B+w*U+E*R-S*P+x*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(a*k-l*B+c*U)*O,e[1]=(s*B-i*k-r*U)*O,e[2]=(y*x-m*S+g*E)*O,e[3]=(h*S-d*x-f*E)*O,e[4]=(l*R-o*k-c*P)*O,e[5]=(t*k-s*R+r*P)*O,e[6]=(m*w-p*x-g*T)*O,e[7]=(u*x-h*w+f*T)*O,e[8]=(o*B-a*R+c*_)*O,e[9]=(i*R-t*B-r*_)*O,e[10]=(p*S-y*w+g*v)*O,e[11]=(d*w-u*S-f*v)*O,e[12]=(a*P-o*U-l*_)*O,e[13]=(t*U-i*P+s*_)*O,e[14]=(y*T-p*E-m*v)*O,e[15]=(u*E-d*T+h*v)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,y=o*u,m=o*d,g=a*d,v=l*c,T=l*u,w=l*d,E=i.x,S=i.y,x=i.z;return s[0]=(1-(y+g))*E,s[1]=(f+w)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+T)*x,s[9]=(m-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),l=$r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,u=1/a,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=di,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=di,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===di)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};cu.prototype.isMatrix4=!0;var _t=cu,$r=new C,vi=new _t,Tx=new C(0,0,0),Ax=new C(1,1,1),Ps=new C,Xl=new C,Qn=new C,Am=new _t,Rm=new jt,Wi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Am,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rx=0,Cm=new C,Xr=new jt,ss=new _t,ql=new C,ra=new C,Cx=new C,Px=new jt,Pm=new C(1,0,0),Lm=new C(0,1,0),Im=new C(0,0,1),km={type:"added"},Lx={type:"removed"},qr={type:"childadded",child:null},fd={type:"childremoved",child:null},pd=!0,md=!0,mn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Wi,i=new jt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ot}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=pd,this.matrixWorldAutoUpdate=md,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(Lm,e)}rotateZ(e){return this.rotateOnAxis(Im,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(Lm,e)}translateZ(e){return this.translateOnAxis(Im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ql.copy(e):ql.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ra,ql,this.up):ss.lookAt(ql,ra,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ss),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),qr.child=e,this.dispatchEvent(qr),qr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lx),fd.child=e,this.dispatchEvent(fd),fd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md=e}};mn.DEFAULT_UP=new C(0,1,0);var Ht=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ix={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ix)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},lr={h:0,s:0,l:0};function gd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Mx(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=gd(o,r,e+1/3),this.g=gd(o,r,e),this.b=gd(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=X0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return yt.workingToColorSpace(En.copy(this),e),Math.round(mt(En.r*255,0,255))*65536+Math.round(mt(En.g*255,0,255))*256+Math.round(mt(En.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Tn){yt.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(lr),_i.s===0&&(_i.h=lr.h),lr.s===0&&(lr.h=_i.h);let i=ld(_i.h,lr.h,t),s=ld(_i.s,lr.s,t),r=ld(_i.l,lr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ke;Ke.NAMES=X0;var Sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new C,rs=new C,yd=new C,os=new C,Yr=new C,Zr=new C,Dm=new C,xd=new C,vd=new C,_d=new C,bd=new Rt,Md=new Rt,Sd=new Rt,xo=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),rs.subVectors(i,t),yd.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(rs),l=bi.dot(yd),c=rs.dot(rs),u=rs.dot(yd),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return bd.setScalar(0),Md.setScalar(0),Sd.setScalar(0),bd.fromBufferAttribute(e,t),Md.fromBufferAttribute(e,i),Sd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bd,r.x),o.addScaledVector(Md,r.y),o.addScaledVector(Sd,r.z),o}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),rs.subVectors(e,t),bi.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),bi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),Zr.subVectors(r,i),xd.subVectors(e,i);let l=Yr.dot(xd),c=Zr.dot(xd);if(l<=0&&c<=0)return t.copy(i);vd.subVectors(e,s);let u=Yr.dot(vd),d=Zr.dot(vd);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Yr,o);_d.subVectors(e,r);let f=Yr.dot(_d),p=Zr.dot(_d);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Zr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Dm.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Dm,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(i).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$i=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),Zl.subVectors(this.max,oa),Qr.subVectors(e.a,oa),Kr.subVectors(e.b,oa),Jr.subVectors(e.c,oa),!wd(kx,Qr,Kr,Jr,Zl)))return!1;Ls.subVectors(Kr,Qr),Is.subVectors(Jr,Kr),cr.subVectors(Qr,Jr);let t=[0,-Ls.z,Ls.y,0,-Is.z,Is.y,0,-cr.z,cr.y,Ls.z,0,-Ls.x,Is.z,0,-Is.x,cr.z,0,-cr.x,-Ls.y,Ls.x,0,-Is.y,Is.x,0,-cr.y,cr.x,0];return wd(t,Qr,Kr,Jr,Zl)?(Ql.crossVectors(Ls,Is),t=[Ql.x,Ql.y,Ql.z],wd(t,Qr,Kr,Jr,Zl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new C,new C,new C,new C,new C,new C,new C,new C],Mi=new C,Yl=new $i,Qr=new C,Kr=new C,Jr=new C,Ls=new C,Is=new C,cr=new C,oa=new C,Zl=new C,Ql=new C,ur=new C,kx=[1,0,0,0,1,0,0,0,1];function wd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ur.fromArray(n,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),u=i.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nn=new C,Kl=new ge,Dx=0,Gn=class extends Vi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$0(e,this.array)}};var wa=class extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ea=class extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nx=new $i,aa=new C,Ed=new C,Ns=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Ed)),this.expandByPoint(aa.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ux=0,hi=new _t,Td=new mn,jr=new C,Kn=new $i,la=new $i,Fi=new C,Jl=new C,jl=new C,gn=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vx(e)?Ea:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Td.lookAt(e),Td.updateMatrix(),this.applyMatrix4(Td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,Kn.min),jl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Jl),this.boundingBox.expandByPoint(jl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Jl.addVectors(Kn.min,la.min),jl.addVectors(Kn.max,la.max),Kn.expandByPoint(Jl),Kn.expandByPoint(jl)):(Kn.expandByPoint(la.min),Kn.expandByPoint(la.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fi.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(e,c),Fi.add(jr)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;let u=new C,d=new C,h=new C,f=new ge,p=new ge,y=new ge,m=new C,g=new C;function v(P,R,U){c[P]=c[R]=c[U]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(B),a[P].add(m),a[R].add(m),a[U].add(m),l[P].add(g),l[R].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){let U=T[P],B=U.start,k=U.count;for(let I=B,O=Math.min(e.count,B+k);I<O;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new C,E=new C,S=new C,x=new C;function _(P){S.fromBufferAttribute(s,P),x.copy(S);let R=a[P];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),E.crossVectors(x,R);let B=E.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,R=i.count;P<R;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Gn(h,u,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gf,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Nm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var In=new C,Ta=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$0(e,this.data.array)}},Ad=new C,Fx=new C,Ox=new ot,Si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ad.subVectors(i,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ad),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ox.getNormalMatrix(e),s=this.coplanarPoint(Ad).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bx=0,Xi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ws,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Kd,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},us=class extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,ca=new C,to=new C,no=new C,io=new ge,ua=new ge,q0=new _t,ec=new C,ha=new C,tc=new C,Um=new ge,Rd=new ge,Fm=new ge,Us=class extends mn{constructor(e=new us){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bc(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Ta(i,3,0,!1)),eo.setAttribute("uv",new Ta(i,2,3,!1))}this.geometry=eo,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),q0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;nc(ec.set(-.5,-.5,0),no,o,to,s,r),nc(ha.set(.5,-.5,0),no,o,to,s,r),nc(tc.set(.5,.5,0),no,o,to,s,r),Um.set(0,0),Rd.set(1,0),Fm.set(1,1);let a=e.ray.intersectTriangle(ec,ha,tc,!1,ca);if(a===null&&(nc(ha.set(-.5,.5,0),no,o,to,s,r),Rd.set(0,1),a=e.ray.intersectTriangle(ec,tc,ha,!1,ca),a===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:xo.getInterpolation(ca,ec,ha,tc,Um,Rd,Fm,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function nc(n,e,t,i,s,r){io.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ua.x=r*io.x-s*io.y,ua.y=s*io.x+r*io.y):ua.copy(io),n.copy(e),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(q0)}var ls=new C,Cd=new C,ic=new C,sc=new C,Hc=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cd.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),sc.copy(this.origin).sub(Cd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=sc.dot(this.direction),l=-sc.dot(ic),c=sc.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cd).addScaledVector(ic,h),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(u),x,_,P,R,U,B,k,I,O,q,z,ee;if(w>=E&&w>=S?(P=l,B=d,O=p,ee=g,l>=0?(x=c,_=u,R=h,U=f,k=y,I=m,q=v,z=T):(x=u,_=c,R=f,U=h,k=m,I=y,q=T,z=v)):E>=S?(P=c,B=h,O=y,ee=v,c>=0?(x=u,_=l,R=f,U=d,k=m,I=p,q=T,z=g):(x=l,_=u,R=d,U=f,k=p,I=m,q=g,z=T)):(P=u,B=f,O=m,ee=T,u>=0?(x=l,_=c,R=d,U=h,k=p,I=y,q=g,z=v):(x=c,_=l,R=h,U=d,k=y,I=p,q=v,z=g)),P===0)return null;let G=x/P,te=_/P,F=1/P,Y=R-G*B,le=U-te*B,H=k-G*O,se=I-te*O,fe=q-G*ee,be=z-te*ee,ce=fe*se-be*H,Ne=Y*be-le*fe,K=H*le-se*Y;if(s){if(ce<0||Ne<0||K<0)return null}else if((ce<0||Ne<0||K<0)&&(ce>0||Ne>0||K>0))return null;let Q=ce+Ne+K;if(Q===0)return null;let me=F*(ce*B+Ne*O+K*ee);return(Q>0?me<0:me>0)?null:this.at(me/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Om=new _t,hr=new Hc,rc=new Ns,Bm=new C,oc=new C,ac=new C,lc=new C,Hm=new C,zm=new C,Gm=new C,cc=new ge,uc=new ge,hc=new ge,Pd=new Rt,dc=new Rt,Vm=new C,fc=new C,qe=class extends mn{constructor(e=new gn,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){dc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Pd.fromBufferAttribute(o[c],t),a?dc.addScaledVector(Pd,d):dc.addScaledVector(Pd.sub(i),d))}i.add(dc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(rc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(rc,Bm)===null||hr.origin.distanceToSquared(Bm)>(e.far-e.near)**2))&&(Om.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Om),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let S=a.getX(w),x=a.getX(w+1),_=a.getX(w+2);s=pc(this,g,e,i,c,u,d,S,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=pc(this,o,e,i,c,u,d,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let S=w,x=w+1,_=w+2;s=pc(this,g,e,i,c,u,d,S,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,T=m+1,w=m+2;s=pc(this,o,e,i,c,u,d,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hx(n,e,t,i,s,r,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Vs,a),l===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fc);return c<t.near||c>t.far?null:{distance:c,point:fc.clone(),object:n}}function pc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,oc),n.getVertexAttribute("position",l,ac),n.getVertexAttribute("position",c,lc);let u=Hx(n,e,t,i,oc,ac,lc,Vm);if(u){let d=new C;xo.getBarycoord(Vm,oc,ac,lc,d),s&&(n.getVertexAttribute("uv",a,cc),n.getVertexAttribute("uv",l,uc),n.getVertexAttribute("uv",c,hc),u.uv=new ge().addScaledVector(cc,d.x).addScaledVector(uc,d.y).addScaledVector(hc,d.z)),r&&(n.getVertexAttribute("uv1",a,cc),n.getVertexAttribute("uv1",l,uc),n.getVertexAttribute("uv1",c,hc),u.uv1=new ge().addScaledVector(cc,d.x).addScaledVector(uc,d.y).addScaledVector(hc,d.z)),o&&(n.getVertexAttribute("normal",a,Hm),n.getVertexAttribute("normal",l,zm),n.getVertexAttribute("normal",c,Gm),u.normal=new C().addScaledVector(Hm,d.x).addScaledVector(zm,d.y).addScaledVector(Gm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};xo.getNormal(oc,ac,lc,h.normal),u.face=h,u.barycoord=d}return u}var Fs=class extends An{constructor(e=null,t=1,i=1,s,r,o,a,l,c=$t,u=$t,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends Gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new _t,Wm=new _t,mc=[],$m=new $i,zx=new _t,da=new qe,fa=new Ns,hs=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),$m.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union($m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),fa.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),Wm.multiplyMatrices(i,so),da.matrixWorld=Wm,da.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let l=mc[o];l.instanceId=r,l.object=this,t.push(l)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,mu,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new Ns,Gx=new ge(.5,.5),gc=new C,Os=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-p,E-v).normalize(),s[1].setComponents(c+o,f+u,g+p,E+v).normalize(),s[2].setComponents(c+a,f+d,g+y,E+T).normalize(),s[3].setComponents(c-a,f-d,g-y,E-T).normalize(),i)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,f-h,g-m,E-w).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-w).normalize(),t===di)s[5].setComponents(c+l,f+h,g+m,E+w).normalize();else if(t===fo)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=Gx.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xm=new _t,zc=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Os),i[s].setFromProjectionMatrix(Xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends An{constructor(e=[],t=ps,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends An{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends An{constructor(e,t,i=Ei,s,r,o,a=$t,l=$t,c,u=Gi,d=1){if(u!==Gi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends ds{constructor(e,t=Ei,i=ps,s,r,o=$t,a=$t,l,c=Gi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class n extends gn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function p(y,m,g,v,T,w,E,S,x,_,P){let R=w/x,U=E/_,B=w/2,k=E/2,I=S/2,O=x+1,q=_+1,z=0,ee=0,G=new C;for(let te=0;te<q;te++){let F=te*U-k;for(let Y=0;Y<O;Y++){let le=Y*R-B;G[y]=le*v,G[m]=F*T,G[g]=I,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[g]=S>0?1:-1,u.push(G.x,G.y,G.z),d.push(Y/x),d.push(1-te/_),z+=1}}for(let te=0;te<_;te++)for(let F=0;F<x;F++){let Y=h+F+O*te,le=h+F+O*(te+1),H=h+(F+1)+O*(te+1),se=h+(F+1)+O*te;l.push(Y,le,se),l.push(le,H,se),ee+=6}a.addGroup(f,ee,P),f+=ee,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qi=class n extends gn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wn=class n extends gn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],m=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function v(){let w=new C,E=new C,S=0,x=(t-e)/i;for(let _=0;_<=r;_++){let P=[],R=_/r,U=R*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,I=k*l+a,O=Math.sin(I),q=Math.cos(I);E.x=U*O,E.y=-R*i+m,E.z=U*q,d.push(E.x,E.y,E.z),w.set(O,x,q).normalize(),h.push(w.x,w.y,w.z),f.push(k,1-R),P.push(p++)}y.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let R=y[P][_],U=y[P+1][_],B=y[P+1][_+1],k=y[P][_+1];(e>0||P!==0)&&(u.push(R,U,k),S+=3),(t>0||P!==r-1)&&(u.push(U,B,k),S+=3)}c.addGroup(g,S,0),g+=S}function T(w){let E=p,S=new ge,x=new C,_=0,P=w===!0?e:t,R=w===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let I=B/s*l+a,O=Math.cos(I),q=Math.sin(I);x.x=P*q,x.y=m*R,x.z=P*O,d.push(x.x,x.y,x.z),h.push(0,R,0),S.x=O*.5+.5,S.y=q*.5*R+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let k=E+B,I=U+B;w===!0?u.push(I,I+1,k):u.push(I+1,I,k),_+=3}c.addGroup(g,_,w===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class n extends Wn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],o=[],a=new C,l=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends jn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends vo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var qm=new C,Ym=new C,Ld=new xf,Id=new xf,kd=new xf,Vc=class extends jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ym.subVectors(s[0],s[1]).add(s[0]),c=Ym);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Ld.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),Id.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),kd.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Ld.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Id.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),kd.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Ld.calc(l),Id.calc(l),kd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Vx(n,e){let t=1-n;return t*t*e}function Wx(n,e){return 2*(1-n)*n*e}function $x(n,e){return n*n*e}function ma(n,e,t,i){return Vx(n,e)+Wx(n,t)+$x(n,i)}function Xx(n,e){let t=1-n;return t*t*t*e}function qx(n,e){let t=1-n;return 3*t*t*n*e}function Yx(n,e){return 3*(1-n)*n*n*e}function Zx(n,e){return n*n*n*e}function ga(n,e,t,i,s){return Xx(n,e)+qx(n,t)+Yx(n,i)+Zx(n,s)}var Ia=class extends jn{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ga(e,s.x,r.x,o.x,a.x),ga(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends jn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ga(e,s.x,r.x,o.x,a.x),ga(e,s.y,r.y,o.y,a.y),ga(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends jn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends jn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends jn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ma(e,s.x,r.x,o.x),ma(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends jn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ma(e,s.x,r.x,o.x),ma(e,s.y,r.y,o.y),ma(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Zm(a,l.x,c.x,u.x,d.x),Zm(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Bd=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Vc,CubicBezierCurve:Ia,CubicBezierCurve3:Wc,EllipseCurve:vo,LineCurve:ka,LineCurve3:$c,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Xc,SplineCurve:Na}),qc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fs=class extends qc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ka(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Da(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ia(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new vo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pr=class extends fs{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fs().fromJSON(s))}return this}};function Qx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Y0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=tv(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=n[h],p=n[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ua(r,o,t,a,l,c,0),o}function Y0(n,e,t,i,s){let r;if(s===dv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Qm(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Qm(o/i|0,n[o],n[o+1],r);return r&&_o(r,r.next)&&(Oa(r),r=r.next),r}function mr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_o(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ua(n,e,t,i,s,r,o){if(!n)return;!o&&r&&ov(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Jx(n,i,s,r):Kx(n)){e.push(l.i,n.i,c.i),Oa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=jx(mr(n),e),Ua(n,e,t,i,s,r,2)):o===2&&ev(n,e,t,i,s,r):Ua(mr(n),e,t,i,s,r,1);break}}}function Kx(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&pa(s,a,r,l,o,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),y=Math.max(a,l,c),m=Math.max(u,d,h),g=Hd(f,p,e,t,i),v=Hd(y,m,e,t,i),T=n.prevZ,w=n.nextZ;for(;T&&T.z>=g&&w&&w.z<=v;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&pa(a,u,l,d,c,h,T.x,T.y)&&Wt(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=f&&w.x<=y&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&pa(a,u,l,d,c,h,w.x,w.y)&&Wt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=y&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&pa(a,u,l,d,c,h,T.x,T.y)&&Wt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=y&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&pa(a,u,l,d,c,h,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function jx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!_o(i,s)&&Q0(i,t,t.next,s)&&Fa(i,s)&&Fa(s,i)&&(e.push(i.i,t.i,s.i),Oa(t),Oa(t.next),t=n=s),t=t.next}while(t!==n);return mr(t)}function ev(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let l=K0(o,a);o=mr(o,o.next),l=mr(l,l.next),Ua(o,e,t,i,s,r,0),Ua(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function tv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Y0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(lv(c))}s.sort(nv);for(let r=0;r<s.length;r++)t=iv(s[r],t);return t}function nv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function iv(n,e){let t=sv(n,e);if(!t)return e;let i=K0(t,n);return mr(i,i.next),mr(t,t.next)}function sv(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(_o(n,t))return t;do{if(_o(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Z0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Fa(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&rv(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function rv(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function ov(n,e,t,i){let s=n;do s.z===0&&(s.z=Hd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Hd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function lv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Z0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function pa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Z0(n,e,t,i,s,r,o,a)}function cv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!uv(n,e)&&(Fa(n,e)&&Fa(e,n)&&hv(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||_o(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _o(n,e){return n.x===e.x&&n.y===e.y}function Q0(n,e,t,i){let s=xc(Wt(n,e,t)),r=xc(Wt(n,e,i)),o=xc(Wt(t,i,n)),a=xc(Wt(t,i,e));return!!(s!==r&&o!==a||s===0&&yc(n,t,e)||r===0&&yc(n,i,e)||o===0&&yc(t,n,i)||a===0&&yc(t,e,i))}function yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xc(n){return n>0?1:n<0?-1:0}function uv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Q0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fa(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function hv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function K0(n,e){let t=zd(n.i,n.x,n.y),i=zd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qm(n,e,t,i){let s=zd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gd=class{static triangulate(e,t,i=2){return Qx(e,t,i)}},zi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Km(e),Jm(i,e);let o=e.length;t.forEach(Km);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Jm(i,t[l]);let a=Gd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Km(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ba=class n extends gn{constructor(e=new pr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:fv,T,w=!1,E,S,x,_;if(g){T=g.getSpacedPoints(u),w=!0,h=!1;let $=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,$),S=new C,x=new C,_=new C}h||(m=0,f=0,p=0,y=0);let P=a.extractPoints(c),R=P.shape,U=P.holes;!zi.isClockWise(R)&&(R=R.reverse());for(let $=0,ae=U.length;$<ae;$++){let J=U[$];zi.isClockWise(J)&&(U[$]=J.reverse())}function k($){let J=10000000000000001e-36,xe=$[0];for(let ye=1;ye<=$.length;ye++){let nt=ye%$.length,Ge=$[nt],Xe=Ge.x-xe.x,Je=Ge.y-xe.y,at=Xe*Xe+Je*Je,D=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(xe.x),Math.abs(xe.y)),Yt=J*D*D;if(at<=Yt){$.splice(nt,1),ye--;continue}xe=Ge}}k(R),U.forEach(k);let I=U.length,O=R;for(let $=0;$<I;$++){let ae=U[$];R=R.concat(ae)}function q($,ae,J){return ae||Qe("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ae,J)}let z=R.length;function ee($,ae,J){let xe,ye,nt,Ge=$.x-ae.x,Xe=$.y-ae.y,Je=J.x-$.x,at=J.y-$.y,D=Ge*Ge+Xe*Xe,Yt=Ge*at-Xe*Je;if(Math.abs(Yt)>Number.EPSILON){let ut=Math.sqrt(D),kt=Math.sqrt(Je*Je+at*at),Me=ae.x-Xe/ut,Zt=ae.y+Ge/ut,Ze=J.x-at/kt,st=J.y+Je/kt,A=((Ze-Me)*at-(st-Zt)*Je)/(Ge*at-Xe*Je);xe=Me+Ge*A-$.x,ye=Zt+Xe*A-$.y;let b=xe*xe+ye*ye;if(b<=2)return new ge(xe,ye);nt=Math.sqrt(b/2)}else{let ut=!1;Ge>Number.EPSILON?Je>Number.EPSILON&&(ut=!0):Ge<-Number.EPSILON?Je<-Number.EPSILON&&(ut=!0):Math.sign(Xe)===Math.sign(at)&&(ut=!0),ut?(xe=-Xe,ye=Ge,nt=Math.sqrt(D)):(xe=Ge,ye=Xe,nt=Math.sqrt(D/2))}return new ge(xe/nt,ye/nt)}let G=[];for(let $=0,ae=O.length,J=ae-1,xe=$+1;$<ae;$++,J++,xe++)J===ae&&(J=0),xe===ae&&(xe=0),G[$]=ee(O[$],O[J],O[xe]);let te=[],F,Y=G.concat();for(let $=0,ae=I;$<ae;$++){let J=U[$];F=[];for(let xe=0,ye=J.length,nt=ye-1,Ge=xe+1;xe<ye;xe++,nt++,Ge++)nt===ye&&(nt=0),Ge===ye&&(Ge=0),F[xe]=ee(J[xe],J[nt],J[Ge]);te.push(F),Y=Y.concat(F)}let le;if(m===0)le=zi.triangulateShape(O,U);else{let $=[],ae=[];for(let J=0;J<m;J++){let xe=J/m,ye=f*Math.cos(xe*Math.PI/2),nt=p*Math.sin(xe*Math.PI/2)+y;for(let Ge=0,Xe=O.length;Ge<Xe;Ge++){let Je=q(O[Ge],G[Ge],nt);Ne(Je.x,Je.y,-ye),xe===0&&$.push(Je)}for(let Ge=0,Xe=I;Ge<Xe;Ge++){let Je=U[Ge];F=te[Ge];let at=[];for(let D=0,Yt=Je.length;D<Yt;D++){let ut=q(Je[D],F[D],nt);Ne(ut.x,ut.y,-ye),xe===0&&at.push(ut)}xe===0&&ae.push(at)}}le=zi.triangulateShape($,ae)}let H=le.length,se=p+y;for(let $=0;$<z;$++){let ae=h?q(R[$],Y[$],se):R[$];w?(x.copy(E.normals[0]).multiplyScalar(ae.x),S.copy(E.binormals[0]).multiplyScalar(ae.y),_.copy(T[0]).add(x).add(S),Ne(_.x,_.y,_.z)):Ne(ae.x,ae.y,0)}for(let $=1;$<=u;$++)for(let ae=0;ae<z;ae++){let J=h?q(R[ae],Y[ae],se):R[ae];w?(x.copy(E.normals[$]).multiplyScalar(J.x),S.copy(E.binormals[$]).multiplyScalar(J.y),_.copy(T[$]).add(x).add(S),Ne(_.x,_.y,_.z)):Ne(J.x,J.y,d/u*$)}for(let $=m-1;$>=0;$--){let ae=$/m,J=f*Math.cos(ae*Math.PI/2),xe=p*Math.sin(ae*Math.PI/2)+y;for(let ye=0,nt=O.length;ye<nt;ye++){let Ge=q(O[ye],G[ye],xe);Ne(Ge.x,Ge.y,d+J)}for(let ye=0,nt=U.length;ye<nt;ye++){let Ge=U[ye];F=te[ye];for(let Xe=0,Je=Ge.length;Xe<Je;Xe++){let at=q(Ge[Xe],F[Xe],xe);w?Ne(at.x,at.y+T[u-1].y,T[u-1].x+J):Ne(at.x,at.y,d+J)}}}fe(),be();function fe(){let $=s.length/3;if(h){let ae=0,J=z*ae;for(let xe=0;xe<H;xe++){let ye=le[xe];K(ye[2]+J,ye[1]+J,ye[0]+J)}ae=u+m*2,J=z*ae;for(let xe=0;xe<H;xe++){let ye=le[xe];K(ye[0]+J,ye[1]+J,ye[2]+J)}}else{for(let ae=0;ae<H;ae++){let J=le[ae];K(J[2],J[1],J[0])}for(let ae=0;ae<H;ae++){let J=le[ae];K(J[0]+z*u,J[1]+z*u,J[2]+z*u)}}i.addGroup($,s.length/3-$,0)}function be(){let $=s.length/3,ae=0;ce(O,ae),ae+=O.length;for(let J=0,xe=U.length;J<xe;J++){let ye=U[J];ce(ye,ae),ae+=ye.length}i.addGroup($,s.length/3-$,1)}function ce($,ae){let J=$.length;for(;--J>=0;){let xe=J,ye=J-1;ye<0&&(ye=$.length-1);for(let nt=0,Ge=u+m*2;nt<Ge;nt++){let Xe=z*nt,Je=z*(nt+1),at=ae+xe+Xe,D=ae+ye+Xe,Yt=ae+ye+Je,ut=ae+xe+Je;Q(at,D,Yt,ut)}}}function Ne($,ae,J){l.push($),l.push(ae),l.push(J)}function K($,ae,J){me($),me(ae),me(J);let xe=s.length/3,ye=v.generateTopUV(i,s,xe-3,xe-2,xe-1);Le(ye[0]),Le(ye[1]),Le(ye[2])}function Q($,ae,J,xe){me($),me(ae),me(xe),me(ae),me(J),me(xe);let ye=s.length/3,nt=v.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);Le(nt[0]),Le(nt[1]),Le(nt[3]),Le(nt[1]),Le(nt[2]),Le(nt[3])}function me($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Le($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return pv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bd[s.type]().fromJSON(s)),new n(i,e.options)}},fv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-d),new ge(h,1-p),new ge(y,1-g)]:[new ge(a,1-l),new ge(u,1-d),new ge(f,1-p),new ge(m,1-g)]}};function pv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yn=class n extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let T=0;T<c;T++){let w=T*d-r;p.push(w,-v,0),y.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,w=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;f.push(T,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ha=class n extends gn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,p=new ge;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let v=g+m,T=v,w=v+i+1,E=v+i+2,S=v+1;a.push(T,w,S),a.push(w,E,S)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gr=class n extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let v=[],T=g/i,w=o+T*a,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let P=_/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=E,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+x,1-T),v.push(c++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=u[g][v+1],w=u[g][v],E=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&f.push(T,w,S),(g!==i-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bs=class n extends gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,w=(s+1)*y+m;l.push(g,v,w),l.push(v,T,w)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(jm(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(jm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function jm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var J0={clone:Er,merge:Rn},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yc=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fn=class extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zc=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function vc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fd:r=e,a=2*t-i;break;case Od:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fd:o=e,l=2*i-t;break;case Od:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*y+.5*p,w=f*m-f*y;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+v*o[c+E]+T*o[l+E]+w*o[d+E];return r}},Jc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},jc=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eu=class extends Hs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],T=d[g+1],w=e*h+p*2,E=u[w],S=u[w+1],x=vv(i,t,v,E,s);r[p]=j0(x,y,T,S,m)}return r}};function j0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function xv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function vv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=j0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=xv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),vc(e.settings)&&(i.settings={inTangents:ro(e.settings.inTangents,Array),outTangents:ro(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Dc:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break;case Nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return Nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;vc(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;vc(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function e0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function t0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Dc;var zs=class extends ei{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ya;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};tu.prototype.ValueTypeName="color";var nu=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};nu.prototype.ValueTypeName="number";var iu=class extends Hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},za=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ei{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ya;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};su.prototype.ValueTypeName="vector";var Ec={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(n0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!n0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function n0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ru=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eg=new ru,bo=class{constructor(e){this.manager=e!==void 0?e:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new WeakMap,ou=class extends bo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ec.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=oo.get(o);d===void 0&&(d=[],oo.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=po("img");function l(){u(),t&&t(this);let d=oo.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ec.remove(`image:${e}`);let h=oo.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ec.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ga=class extends bo{constructor(e){super(e)}load(e,t,i,s){let r=new An,o=new ou(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Mo=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yr=class extends Mo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dd=new _t,i0=new C,s0=new C,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Dd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_c=new C,bc=new jt,Oi=new C,Wa=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,bc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,bc,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_c,bc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,bc,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new C,r0=new ge,o0=new ge,dn=class extends Wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nc*2*Math.atan(Math.tan(ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,r0,o0),t.subVectors(o0,r0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ad*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vd=class extends Va{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},xr=class extends Mo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$a=class extends Wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wd=class extends Va{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Wd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ao=-90,lo=1,So=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ao,lo,e,t);s.layers=this.layers,this.add(s);let r=new dn(ao,lo,e,t);r.layers=this.layers,this.add(r);let o=new dn(ao,lo,e,t);o.layers=this.layers,this.add(o);let a=new dn(ao,lo,e,t);a.layers=this.layers,this.add(a);let l=new dn(ao,lo,e,t);l.layers=this.layers,this.add(l);let c=new dn(ao,lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},au=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _f="\\[\\]\\.:\\/",_v=new RegExp("["+_f+"]","g"),bf="[^"+_f+"]",bv="[^"+_f.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",bf),Sv=/(WCOD+)?/.source.replace("WCOD",bv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),Tv=new RegExp("^"+Mv+Sv+wv+Ev+"$"),Av=["material","materials","bones","map"],Mc=["__proto__","constructor","prototype"],$d=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Av.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mc.includes(i)||Mc.includes(t.objectIndex)||Mc.includes(s)||Mc.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=$d;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZE=new Float32Array(1);var Af=class Af{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Af.prototype.isMatrix2=!0;var Xd=Af,a0=new ge,lu=class{constructor(e=new ge(1/0,1/0),t=new ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=a0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,a0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Xa=class{constructor(){this.type="ShapePath",this.color=new Ke,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new fs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,s){return this.currentPath.quadraticCurveTo(e,t,i,s),this}bezierCurveTo(e,t,i,s,r,o){return this.currentPath.bezierCurveTo(e,t,i,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],y=c[f];p.y>l.y!=y.y>l.y&&l.x<(y.x-p.x)*(l.y-p.y)/(y.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new ge);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let y=l[p],m=l[(p+1)%f];if(y.y>d!=m.y>d){let g=y.x+(d-y.y)*(m.x-y.x)/(m.y-y.y);h.push(g)}}return h.length>1&&(h.sort((p,y)=>p-y),u.x=(h[0]+h[1])/2),u}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(je('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=zi.area(c);if(u===0)continue;let d=new lu;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new pr;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let u=new fs;u.curves=l.subPath.curves,c.holes.push(u)}return o}};function Mf(n,e,t,i){let s=Rv(i);switch(t){case hf:return n*e;case mu:return n*e/s.components*s.byteLength;case gu:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case yu:return n*e*2/s.components*s.byteLength;case df:return n*e*3/s.components*s.byteLength;case Ai:return n*e*4/s.components*s.byteLength;case xu:return n*e*4/s.components*s.byteLength;case Qa:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:case Mu:return Math.max(n,16)*Math.max(e,8)/4;case vu:case bu:return Math.max(n,8)*Math.max(e,8)/2;case Su:case wu:case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eu:case el:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Wu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xu:case qu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tl:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(n){switch(n){case Xn:case af:return{byteLength:1,components:1};case Eo:case lf:case Ti:return{byteLength:2,components:1};case fu:case pu:return{byteLength:2,components:4};case Ei:case du:case ti:return{byteLength:4,components:1};case cf:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pv(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",a_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,x_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M_=`#ifdef USE_ANISOTROPY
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A_=`PhysicalMaterial material;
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
#endif`,R_=`uniform sampler2D dfgLUT;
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
}`,C_=`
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W_=`#if defined( USE_MORPHCOLORS )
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
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mb=`float getShadowMask() {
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
}`,gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yb=`#ifdef USE_SKINNING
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
#endif`,xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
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
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lb=`uniform sampler2D t2D;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform float backgroundBlurriness;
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
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`#include <common>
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
}`,Fb=`#if DEPTH_PACKING == 3200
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Wb=`#include <common>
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
}`,$b=`uniform vec3 diffuse;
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
}`,Xb=`#define LAMBERT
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
}`,qb=`#define LAMBERT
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
}`,Yb=`#define MATCAP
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
}`,Zb=`#define MATCAP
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
}`,Qb=`#define NORMAL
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
}`,Kb=`#define NORMAL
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
}`,Jb=`#define PHONG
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
}`,jb=`#define PHONG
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
}`,eM=`#define STANDARD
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
}`,tM=`#define STANDARD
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
}`,nM=`#define TOON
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
}`,iM=`#define TOON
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
}`,sM=`uniform float size;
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
}`,rM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 color;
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
}`,lM=`uniform float rotation;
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
}`,cM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Lv,alphahash_pars_fragment:Iv,alphamap_fragment:kv,alphamap_pars_fragment:Dv,alphatest_fragment:Nv,alphatest_pars_fragment:Uv,aomap_fragment:Fv,aomap_pars_fragment:Ov,batching_pars_vertex:Bv,batching_vertex:Hv,begin_vertex:zv,beginnormal_vertex:Gv,bsdfs:Vv,iridescence_fragment:Wv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:qv,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:Zv,color_fragment:Qv,color_pars_fragment:Kv,color_pars_vertex:Jv,color_vertex:jv,common:e_,defaultnormal_vertex:t_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:o_,colorspace_pars_fragment:a_,envmap_fragment:l_,envmap_common_pars_fragment:c_,envmap_pars_fragment:u_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:M_,envmap_vertex:d_,fog_vertex:f_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:y_,lightmap_pars_fragment:x_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:__,lights_pars_begin:b_,lights_toon_fragment:S_,lights_toon_pars_fragment:w_,lights_phong_fragment:E_,lights_phong_pars_fragment:T_,lights_physical_fragment:A_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:P_,lights_fragment_end:L_,lightprobes_pars_fragment:I_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:U_,map_fragment:F_,map_pars_fragment:O_,map_particle_fragment:B_,map_particle_pars_fragment:H_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:G_,morphinstance_vertex:V_,morphcolor_vertex:W_,morphnormal_vertex:$_,morphtarget_pars_vertex:X_,morphtarget_vertex:q_,normal_fragment_begin:Y_,normal_fragment_maps:Z_,normal_pars_fragment:Q_,normal_pars_vertex:K_,normal_vertex:J_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:eb,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:nb,iridescence_pars_fragment:ib,opaque_fragment:sb,packing:rb,premultiplied_alpha_fragment:ob,project_vertex:ab,dithering_fragment:lb,dithering_pars_fragment:cb,roughnessmap_fragment:ub,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:db,shadowmap_pars_vertex:fb,shadowmap_vertex:pb,shadowmask_pars_fragment:mb,skinbase_vertex:gb,skinning_pars_vertex:yb,skinning_vertex:xb,skinnormal_vertex:vb,specularmap_fragment:_b,specularmap_pars_fragment:bb,tonemapping_fragment:Mb,tonemapping_pars_fragment:Sb,transmission_fragment:wb,transmission_pars_fragment:Eb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:Rb,worldpos_vertex:Cb,background_vert:Pb,background_frag:Lb,backgroundCube_vert:Ib,backgroundCube_frag:kb,cube_vert:Db,cube_frag:Nb,depth_vert:Ub,depth_frag:Fb,distance_vert:Ob,distance_frag:Bb,equirect_vert:Hb,equirect_frag:zb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Wb,meshbasic_frag:$b,meshlambert_vert:Xb,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:Zb,meshnormal_vert:Qb,meshnormal_frag:Kb,meshphong_vert:Jb,meshphong_frag:jb,meshphysical_vert:eM,meshphysical_frag:tM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:sM,points_frag:rM,shadow_vert:oM,shadow_frag:aM,sprite_vert:lM,sprite_frag:cM},rl=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:br});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=kn),new So(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ju=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new So(1,10,null),this._boxMesh=new qe(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ps||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eh(n,e,t){return new rl(n,{minFilter:Sr,generateMipmaps:e,type:Ti,colorSpace:xa,depthBuffer:t})}function Ro(n,e,t){return new $n({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Nn,blending:br,depthTest:!1,depthWrite:!1})}function tg(n){return Ro(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ng(n){return Ro(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uM=256,ig=256,hM=512,Pf=class{constructor(e){this._cubeMapGenerator=new ju(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zu(6/r),16),uM),a=Math.min(2*o,ig),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=eh(o,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zu(s),ig),hM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dM(){return Ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ki={basic:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Rn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Rn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Rn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Rn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Rn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Rn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Rn([De.common,De.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Rn([De.lights,De.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ki.physical={uniforms:Rn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ku={r:0,b:0,g:0},fM=new _t,Sg=new ot;Sg.set(-1,0,0,0,1,0,0,0,1);function pM(n,e,t,i,s,r){let o=new Ke(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ps||x===$s||x===Ya||x===Za)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let _=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==_){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Pf(n)),x.renderTarget=p.fromTexture(S,_,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function g(E){let S=!1,x=y(E);x===null?T(o,a):x&&x.isColor&&(T(x,1),S=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new qe(new Vn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Er(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sg),c.material.toneMapped=yt.getTransfer(x.colorSpace)!==Et,(u!==x||d!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new qe(new yn(2,2),new $n({name:"BackgroundMaterial",uniforms:Er(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,S){E.getRGB(Ku,vf(n)),t.buffers.color.setClear(Ku.r,Ku.g,Ku.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:v,dispose:w}}function mM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(U,B,k,I,O){let q=!1,z=d(U,I,k,B);r!==z&&(r=z,c(r.object)),q=f(U,I,k,O),q&&p(U,I,k,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,w(U,B,k,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,B,k,I){let O=I.wireframe===!0,q=i[B.id];q===void 0&&(q={},i[B.id]=q);let z=U.isInstancedMesh===!0?U.id:0,ee=q[z];ee===void 0&&(ee={},q[z]=ee);let G=ee[k.id];G===void 0&&(G={},ee[k.id]=G);let te=G[O];return te===void 0&&(te=h(l()),G[O]=te),te}function h(U){let B=[],k=[],I=[];for(let O=0;O<t;O++)B[O]=0,k[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,B,k,I){let O=r.attributes,q=B.attributes,z=0,ee=k.getAttributes();for(let G in ee)if(ee[G].location>=0){let F=O[G],Y=q[G];if(Y===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function p(U,B,k,I){let O={},q=B.attributes,z=0,ee=k.getAttributes();for(let G in ee)if(ee[G].location>=0){let F=q[G];F===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(F=U.instanceColor));let Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),O[G]=Y,z++}r.attributes=O,r.attributesNum=z,r.index=I}function y(){let U=r.newAttributes;for(let B=0,k=U.length;B<k;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let k=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;k[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),O[U]!==B&&(n.vertexAttribDivisor(U,B),O[U]=B)}function v(){let U=r.newAttributes,B=r.enabledAttributes;for(let k=0,I=B.length;k<I;k++)B[k]!==U[k]&&(n.disableVertexAttribArray(k),B[k]=0)}function T(U,B,k,I,O,q,z){z===!0?n.vertexAttribIPointer(U,B,k,O,q):n.vertexAttribPointer(U,B,k,I,O,q)}function w(U,B,k,I){y();let O=I.attributes,q=k.getAttributes(),z=B.defaultAttributeValues;for(let ee in q){let G=q[ee];if(G.location>=0){let te=O[ee];if(te===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let F=te.normalized,Y=te.itemSize,le=e.get(te);if(le===void 0)continue;let H=le.buffer,se=le.type,fe=le.bytesPerElement,be=se===n.INT||se===n.UNSIGNED_INT||te.gpuType===du;if(te.isInterleavedBufferAttribute){let ce=te.data,Ne=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,K=te.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q,ce.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Q=0;Q<G.locationSize;Q++)T(G.location+Q,Y/G.locationSize,se,F,Ne*fe,(K+Y/G.locationSize*Q)*fe,be)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce,te.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ce=0;ce<G.locationSize;ce++)T(G.location+ce,Y/G.locationSize,se,F,Y*fe,Y/G.locationSize*ce*fe,be)}}else if(z!==void 0){let F=z[ee];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(G.location,F);break;case 3:n.vertexAttrib3fv(G.location,F);break;case 4:n.vertexAttrib4fv(G.location,F);break;default:n.vertexAttrib1fv(G.location,F)}}}}v()}function E(){P();for(let U in i){let B=i[U];for(let k in B){let I=B[k];for(let O in I){let q=I[O];for(let z in q)u(q[z].object),delete q[z];delete I[O]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let k in B){let I=B[k];for(let O in I){let q=I[O];for(let z in q)u(q[z].object),delete q[z];delete I[O]}}delete i[U.id]}function x(U){for(let B in i){let k=i[B];for(let I in k){let O=k[I];if(O[U.id]===void 0)continue;let q=O[U.id];for(let z in q)u(q[z].object),delete q[z];delete O[U.id]}}}function _(U){for(let B in i){let k=i[B],I=U.isInstancedMesh===!0?U.id:0,O=k[I];if(O!==void 0){for(let q in O){let z=O[q];for(let ee in z)u(z[ee].object),delete z[ee];delete O[q]}delete k[I],Object.keys(k).length===0&&delete i[B]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function gM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==ti&&!_&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:S}}function xM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Si,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,T=v*4,w=g.clippingState||null;l.value=w,w=u(p,h,T,f);for(let E=0;E!==T;++E)w[E]=t[E];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==y;++T,w+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var sg=256,vM=3,_M=20,wg=256,Eg=16,bM=3,MM=new C,SM=new Ke,Ao=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ju(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=MM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(SM));let m=new So(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sg,Zu(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===$s?this._setSize(e.image.length===0?sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eh(e,!1,!1),i=Math.log2(e)-vM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wM(),this._integrationMaterial=EM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-bM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function wM(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wg}u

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
	`)}function EM(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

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
	`)}function TM(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_M}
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
	`)}function AM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ya||f===Za)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new rl(p.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ya||f===Za,y=f===ps||f===$s;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ao(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ao(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Ya?h.mapping=ps:f===Za&&(h.mapping=$s),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function RM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function CM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,T=m.count>=65535?Ea:wa,w=new T(Math.ceil(v/3)*6,1),E=w.array;if(y!==null){let x=y.array;g=y.version;for(let _=0,P=0;_<v;_+=3){let R=x[_+0],U=x[_+1],B=x[_+2];E[P++]=R,E[P++]=U,E[P++]=U,E[P++]=B,E[P++]=B,E[P++]=R}}else{g=m.version;for(let x=0,_=0;x<v;x+=3){let P=x+0,R=x+1,U=x+2;E[_++]=P,E[_++]=R,E[_++]=R,E[_++]=U,E[_++]=U,E[_++]=P}}w.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function PM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function LM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function IM(n,e,t){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let w=a.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*d),x=new ba(S,w,E,d);x.type=ti,x.needsUpdate=!0;let _=T*4;for(let R=0;R<d;R++){let U=m[R],B=g[R],k=v[R],I=w*E*4*R;for(let O=0;O<U.count;O++){let q=O*_;f===!0&&(s.fromBufferAttribute(U,O),S[I+q+0]=s.x,S[I+q+1]=s.y,S[I+q+2]=s.z,S[I+q+3]=0),p===!0&&(s.fromBufferAttribute(B,O),S[I+q+4]=s.x,S[I+q+5]=s.y,S[I+q+6]=s.z,S[I+q+7]=0),y===!0&&(s.fromBufferAttribute(k,O),S[I+q+8]=s.x,S[I+q+9]=s.y,S[I+q+10]=s.z,S[I+q+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ge(w,E)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function kM(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var DM={[Jd]:"LINEAR_TONE_MAPPING",[jd]:"REINHARD_TONE_MAPPING",[ef]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[sf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function NM(n,e,t,i,s,r){let o=new Jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new gn;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new qe(u,d),f=new $a(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,T=[],w=!1,E=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let _=0;_<T.length;_++){let P=T[_];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let x=o.width,_=o.height;T.length>0&&a===null&&(a=new Jn(x,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(x,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ds(x,_),r===!0&&(c.format=Zi,c.type=wr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(x,_),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Yi&&T.length===0)return!1;if(v=x,x!==null){let _=x.width,P=x.height;(o.width!==_||o.height!==P)&&this.setSize(_,P)}return w===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Yi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),_=(x-E)/1e3;E=x;let P=o,R=a;for(let U=0;U<T.length;U++){let B=T[U];B.enabled!==!1&&(B.render(S,R,P,_),B.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,d.defines={},yt.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let U=DM[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Tg=new An,Ag=new ds(1,1),Rg=new Pa(1),Cg=new ba,Pg=new Oc,Lg=new Ra,rg=[],og=[],ag=new Float32Array(16),lg=new Float32Array(9),cg=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rg[s];if(r===void 0&&(r=new Float32Array(s),rg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=og[e];t===void 0&&(t=new Int32Array(e),og[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function UM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function HM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;cg.set(i),n.uniformMatrix2fv(this.addr,!1,cg),an(t,i)}}function zM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;lg.set(i),n.uniformMatrix3fv(this.addr,!1,lg),an(t,i)}}function GM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;ag.set(i),n.uniformMatrix4fv(this.addr,!1,ag),an(t,i)}}function VM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function qM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function QM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function ih(n){return n.version===0&&(n.compareFunction=mf,n.needsUpdate=!0),n}function KM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ih(Ag):r=Tg,t.setTexture2D(e||r,s)}function JM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pg,s)}function jM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ih(Rg):r=Lg,t.setTextureCube(e||r,s)}function e2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cg,s)}function t2(n){switch(n){case 5126:return UM;case 35664:return FM;case 35665:return OM;case 35666:return BM;case 35674:return HM;case 35675:return zM;case 35676:return GM;case 5124:case 35670:return VM;case 35667:case 35671:return WM;case 35668:case 35672:return $M;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return ZM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return e2}}function n2(n,e){n.uniform1fv(this.addr,e)}function i2(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function s2(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function r2(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function o2(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a2(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l2(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c2(n,e){n.uniform1iv(this.addr,e)}function u2(n,e){n.uniform2iv(this.addr,e)}function h2(n,e){n.uniform3iv(this.addr,e)}function d2(n,e){n.uniform4iv(this.addr,e)}function f2(n,e){n.uniform1uiv(this.addr,e)}function p2(n,e){n.uniform2uiv(this.addr,e)}function m2(n,e){n.uniform3uiv(this.addr,e)}function g2(n,e){n.uniform4uiv(this.addr,e)}function y2(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ih(Ag):o=Tg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function x2(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pg,r[o])}function v2(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ih(Rg):o=Lg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _2(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cg,r[o])}function b2(n){switch(n){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return u2;case 35668:case 35672:return h2;case 35669:case 35673:return d2;case 5125:return f2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return _2}}var Lf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t2(t.type)}},If=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b2(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function ug(n,e){n.seq.push(e),n.map[e.id]=e}function M2(n,e,t){let i=n.name,s=i.length;for(Rf.lastIndex=0;;){let r=Rf.exec(i),o=Rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ug(t,c===void 0?new Lf(a,n,e):new If(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new kf(a),ug(t,d)),t=d}}}var To=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);M2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var S2=37297,w2=0;function E2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var dg=new ot;function T2(n){yt._getMatrix(dg,yt.workingColorSpace,n);let e=`mat3( ${dg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case va:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+E2(n.getShaderSource(e),a)}else return r}function A2(n,e){let t=T2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R2={[Jd]:"Linear",[jd]:"Reinhard",[ef]:"Cineon",[qa]:"ACESFilmic",[nf]:"AgX",[sf]:"Neutral",[tf]:"Custom"};function C2(n,e){let t=R2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ju=new C;function P2(){yt.getLuminanceCoefficients(Ju);let n=Ju.x.toFixed(4),e=Ju.y.toFixed(4),t=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function I2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sl(n){return n!==""}function pg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(n){return n.replace(D2,N2)}function N2(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Df(t)}var U2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(n){return n.replace(U2,F2)}function F2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var O2={[_r]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function B2(n){return O2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H2={[$s]:"ENVMAP_MODE_REFRACTION"};function z2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G2={[uu]:"ENVMAP_BLENDING_MULTIPLY",[C0]:"ENVMAP_BLENDING_MIX",[P0]:"ENVMAP_BLENDING_ADD"};function V2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G2[n.combine]||"ENVMAP_BLENDING_NONE"}function W2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=B2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z2(t),d=V2(t),h=L2(t),f=I2(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(y=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?C2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,A2("linearToOutputTexel",t.outputColorSpace),P2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=Df(o),o=pg(o,t),o=mg(o,t),a=Df(a),a=pg(a,t),a=mg(a,t),o=gg(o),a=gg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,T=g+m+a,w=hg(s,s.VERTEX_SHADER,v),E=hg(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(E)||"",I=U.trim(),O=B.trim(),q=k.trim(),z=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,E);else{let G=fg(s,w,"vertex"),te=fg(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+G+`
`+te)}else I!==""?je("WebGLProgram: Program Info Log:",I):(O===""||q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:O,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),x=new To(s,p),_=k2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,S2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var $2=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uf(e),t.set(e,i)),i}},Uf=class{constructor(e){this.id=$2++,this.code=e,this.usedTimes=0}};function X2(n){return n===Xs||n===el||n===tl}function q2(n,e,t,i,s,r){let o=new Ma,a=new Nf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,P,R,U,B){let k=R.fog,I=U.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||O,q),ee=h[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,F=te!==void 0?te.length:0,Y=0;I.morphAttributes.position!==void 0&&(Y=1),I.morphAttributes.normal!==void 0&&(Y=2),I.morphAttributes.color!==void 0&&(Y=3);let le,H,se,fe;if(ee){let ke=Ki[ee];le=ke.vertexShader,H=ke.fragmentShader}else{le=x.vertexShader,H=x.fragmentShader;let ke=a.getVertexShaderStage(x),ht=a.getFragmentShaderStage(x);a.update(x,ke,ht),se=ke.id,fe=ht.id}let be=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,K=U.isBatchedMesh===!0,Q=!!x.map,me=!!x.matcap,Le=!!z,$=Le&&z.isPMREMTexture===!0,ae=!!x.aoMap,J=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,nt=!!x.displacementMap,Ge=!!x.emissiveMap,Xe=!!x.metalnessMap,Je=!!x.roughnessMap,at=x.anisotropy>0,D=x.clearcoat>0,Yt=x.diffuseRoughness>0,ut=x.dispersion>0,kt=x.retroreflectivity>0,Me=x.iridescence>0,Zt=x.sheen>0,Ze=x.transmission>0,st=at&&!!x.anisotropyMap,A=D&&!!x.clearcoatMap,b=D&&!!x.clearcoatNormalMap,V=D&&!!x.clearcoatRoughnessMap,ue=Yt&&!!x.diffuseRoughnessMap,oe=Me&&!!x.iridescenceMap,Se=Me&&!!x.iridescenceThicknessMap,Te=Zt&&!!x.sheenColorMap,ne=Zt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,we=!!x.specularColorMap,Be=!!x.specularIntensityMap,L=Ze&&!!x.transmissionMap,j=Ze&&!!x.thicknessMap,he=!!x.gradientMap,ve=!!x.alphaMap,Ce=x.alphaTest>0,Ie=!!x.alphaHash,et=!!x.extensions,de=Yi;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(de=n.toneMapping);let ct=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:H,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:K,batchingColor:K&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:me,envMap:Le,envMapMode:Le&&z.mapping,envMapPMREM:$,envMapMaxLod:$?ct.length-1:null,envMapSize:$?ct[0].width:null,aoMap:ae,lightMap:J,bumpMap:xe,normalMap:ye,displacementMap:nt,emissiveMap:Ge,normalMapObjectSpace:ye&&x.normalMapType===k0,normalMapTangentSpace:ye&&x.normalMapType===nl,packedNormalMap:ye&&x.normalMapType===nl&&X2(x.normalMap.format),metalnessMap:Xe,roughnessMap:Je,anisotropy:at,anisotropyMap:st,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Yt,diffuseRoughnessMap:ue,dispersion:ut,retroreflection:kt,iridescence:Me,iridescenceMap:oe,iridescenceThicknessMap:Se,sheen:Zt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:we,specularIntensityMap:Be,transmission:Ze,transmissionMap:L,thicknessMap:j,gradientMap:he,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Ie,combine:x.combine,mapUv:Q&&f(x.map.channel),aoMapUv:ae&&f(x.aoMap.channel),lightMapUv:J&&f(x.lightMap.channel),bumpMapUv:xe&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:nt&&f(x.displacementMap.channel),emissiveMapUv:Ge&&f(x.emissiveMap.channel),metalnessMapUv:Xe&&f(x.metalnessMap.channel),roughnessMapUv:Je&&f(x.roughnessMap.channel),anisotropyMapUv:st&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(x.sheenRoughnessMap.channel),specularMapUv:ie&&f(x.specularMap.channel),specularColorMapUv:we&&f(x.specularColorMap.channel),specularIntensityMapUv:Be&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ve&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ye||at),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Q||ve),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let _=h[x.type],P;if(_){let R=Ki[_];P=J0.clone(R.uniforms)}else P=x.uniforms;return P}function T(x,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new W2(n,_,x,s),c.push(P),u.set(_,P)),P}function w(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function Y2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Z2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,y,m,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,y,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,y,m,g){let v=a(h,f,p,y,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Z2),i.length>1&&i.sort(f||xg),s.length>1&&s.sort(f||xg)}function d(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Q2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vg,n.set(i,[o])):s>=r.length?(o=new vg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function K2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ke};break;case"SpotLight":t={position:new C,direction:new C,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function J2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j2=0;function eS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tS(n){let e=new K2,t=J2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new _t,o=new _t;function a(c){let u=0,d=0,h=0,f=0,p=0,y=0,m=0,g=0,v=0,T=0,w=0,E=0,S=0,x=0,_=0,P=0;c.sort(eS);for(let U=0,B=c.length;U<B;U++){let k=c[U],I=k.color,O=k.intensity,q=k.distance,z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Xs?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=I.r*O,d+=I.g*O,h+=I.b*O;else if(k.isSunLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let G=k.shadow,te=t.get(k);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=z;let F=G.getViewportCount();for(let Y=0;Y<F;Y++)i.sunShadowMatrix[y+Y]=G.getMatrix(Y),i.sunShadowCascade[y+Y]=G._cascadeData[Y];y+=F,p++}i.sun[f]=ee,f++}else if(k.isDirectionalLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let G=k.shadow,te=t.get(k);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=k.shadow.matrix,E++}i.directional[m]=ee,m++}else if(k.isSpotLight){let ee=e.get(k);ee.position.setFromMatrixPosition(k.matrixWorld),ee.color.copy(I).multiplyScalar(O),ee.distance=q,ee.coneCos=Math.cos(k.angle),ee.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ee.decay=k.decay,i.spot[v]=ee;let G=k.shadow;if(k.map&&(i.spotLightMap[_]=k.map,_++,G.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[v]=G.matrix,k.castShadow){let te=t.get(k);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=z,x++}v++}else if(k.isRectAreaLight){let ee=e.get(k);ee.color.copy(I).multiplyScalar(O),ee.halfWidth.set(k.width*.5,0,0),ee.halfHeight.set(0,k.height*.5,0),i.rectArea[T]=ee,T++}else if(k.isPointLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),ee.distance=k.distance,ee.decay=k.decay,k.castShadow){let G=k.shadow,te=t.get(k);te.shadowIntensity=G.intensity,te.shadowBias=G.bias,te.shadowNormalBias=G.normalBias,te.shadowRadius=G.radius,te.shadowMapSize=G.mapSize,te.shadowCameraNear=G.camera.near,te.shadowCameraFar=G.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=k.shadow.matrix,S++}i.point[g]=ee,g++}else if(k.isHemisphereLight){let ee=e.get(k);ee.skyColor.copy(k.color).multiplyScalar(O),ee.groundColor.copy(k.groundColor).multiplyScalar(O),i.hemi[w]=ee,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+_-P,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=_,i.version=j2++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let w=c[v];if(w.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(w.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function _g(n){let e=new tS(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _g(n),e.set(s,[a])):r>=o.length?(a=new _g(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var iS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sS=`uniform sampler2D shadow_pass;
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
}`,rS=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],oS=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],bg=new _t,il=new C,Cf=new C;function aS(n,e,t){let i=new Os,s=new ge,r=new ge,o=new Rt,a=new Zc,l=new Qc,c={},u=t.maxTextureSize,d={[Vs]:Nn,[Nn]:Vs,[Jt]:Jt},h=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:iS,fragmentShader:sS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(S,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===u0&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(br),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let q=S[I],z=q.shadow;if(z===void 0){je("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();s.multiply(ee),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wo){if(q.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Jn(s.x,s.y,{format:Xs,type:Ti,minFilter:kn,magFilter:kn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new ds(s.x,s.y,ti),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t}else q.isPointLight?(z.map=new rl(s.x),z.map.depthTexture=new Pa(s.x,Ei)):(z.map=new Jn(s.x,s.y),z.map.depthTexture=new ds(s.x,s.y,Ei)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Gi,this.type===_r?(z.map.depthTexture.compareFunction=G?pf:ff,z.map.depthTexture.minFilter=kn,z.map.depthTexture.magFilter=kn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$t,z.map.depthTexture.magFilter=$t);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,_);let F=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let Y=0;Y<te;Y++){let le=z.getCamera(Y);if(q.isPointLight){let H=z.camera,se=z.matrix,fe=q.distance||H.far;fe!==H.far&&(H.far=fe,H.updateProjectionMatrix()),il.setFromMatrixPosition(q.matrixWorld),H.position.copy(il),Cf.copy(H.position),Cf.add(rS[Y]),H.up.copy(oS[Y]),H.lookAt(Cf),H.updateMatrixWorld(),se.makeTranslation(-il.x,-il.y,-il.z),bg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(bg,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(z.map),n.clear());let H=z.getViewport(Y);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),B.viewport(o)}i=z.getFrustum(Y),w(x,_,le,q,F,this.type)}z.isPointLightShadow!==!0&&this.type===wo&&v(z,_),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,U)};function v(S,x){let _=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Jn(s.x,s.y,{format:Xs,type:Ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,_,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,_,f,y,null)}function T(S,x,_,P){let R=null,U=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)R=U;else if(R=_.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,k=x.uuid,I=c[B];I===void 0&&(I={},c[B]=I);let O=I[k];O===void 0&&(O=R.clone(),I[k]=O,x.addEventListener("dispose",E)),R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,P===wo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=_}return R}function w(S,x,_,P,R,U){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===wo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let I=e.update(S),O=S.material;if(Array.isArray(O)){let q=I.groups;for(let z=0,ee=q.length;z<ee;z++){let G=q[z],te=O[G.materialIndex];if(te&&te.visible){let F=T(S,te,P,U);S.onBeforeShadow(n,S,x,_,I,F,G),n.renderBufferDirect(_,null,I,F,S,G),S.onAfterShadow(n,S,x,_,I,F,G)}}}else if(O.visible){let q=T(S,O,P,U);S.onBeforeShadow(n,S,x,_,I,q,null),n.renderBufferDirect(_,null,I,q,S,null),S.onAfterShadow(n,S,x,_,I,q,null)}}let k=S.children;for(let I=0,O=k.length;I<O;I++)w(k[I],x,_,P,R,U)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in c){let P=c[_],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function lS(n,e){function t(){let L=!1,j=new Rt,he=null,ve=new Rt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!L&&(n.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){L=Ce},setClear:function(Ce,Ie,et,de,ct){ct===!0&&(Ce*=de,Ie*=de,et*=de),j.set(Ce,Ie,et,de),ve.equals(j)===!1&&(n.clearColor(Ce,Ie,et,de),ve.copy(j))},reset:function(){L=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,he=null,ve=null,Ce=null;return{setReversed:function(Ie){if(j!==Ie){let et=e.get("EXT_clip_control");Ie?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),j=Ie;let de=Ce;Ce=null,this.setClear(de)}},getReversed:function(){return j},setTest:function(Ie){Ie?ce(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(Ie){he!==Ie&&!L&&(n.depthMask(Ie),he=Ie)},setFunc:function(Ie){if(j&&(Ie=V0[Ie]),ve!==Ie){switch(Ie){case Tc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case uo:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Lc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ie}},setLocked:function(Ie){L=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,j&&(Ie=1-Ie),n.clearDepth(Ie))},reset:function(){L=!1,he=null,ve=null,Ce=null,j=!1}}}function s(){let L=!1,j=null,he=null,ve=null,Ce=null,Ie=null,et=null,de=null,ct=null;return{setTest:function($e){L||($e?ce(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function($e){j!==$e&&!L&&(n.stencilMask($e),j=$e)},setFunc:function($e,ke,ht){(he!==$e||ve!==ke||Ce!==ht)&&(n.stencilFunc($e,ke,ht),he=$e,ve=ke,Ce=ht)},setOp:function($e,ke,ht){(Ie!==$e||et!==ke||de!==ht)&&(n.stencilOp($e,ke,ht),Ie=$e,et=ke,de=ht)},setLocked:function($e){L=$e},setClear:function($e){ct!==$e&&(n.clearStencil($e),ct=$e)},reset:function(){L=!1,j=null,he=null,ve=null,Ce=null,Ie=null,et=null,de=null,ct=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,w=null,E=null,S=null,x=null,_=new Ke(0,0,0),P=0,R=!1,U=null,B=null,k=null,I=null,O=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=ee>=2);let te=null,F={},Y=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),H=new Rt().fromArray(Y),se=new Rt().fromArray(le);function fe(L,j,he,ve){let Ce=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(L,Ie),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<he;et++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(j+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Ie}let be={};be[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(uo),ye(!1),nt(qd),ce(n.CULL_FACE),J(br);function ce(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ne(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function K(L,j){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[L]===j?!1:(n.bindFramebuffer(L,j),h[L]=j,!0)}function Q(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function me(L,j){let he=p,ve=!1;if(L){he=f.get(j),he===void 0&&(he=[],f.set(j,he));let Ce=L.textures;if(he.length!==Ce.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,et=Ce.length;Ie<et;Ie++)he[Ie]=n.COLOR_ATTACHMENT0+Ie;he.length=Ce.length,ve=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ve=!0);ve&&n.drawBuffers(he)}function Le(L){return y!==L?(n.useProgram(L),y=L,!0):!1}let $={[Mr]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[f0]:n.FUNC_REVERSE_SUBTRACT};$[p0]=n.MIN,$[m0]=n.MAX;let ae={[g0]:n.ZERO,[y0]:n.ONE,[x0]:n.SRC_COLOR,[Qd]:n.SRC_ALPHA,[w0]:n.SRC_ALPHA_SATURATE,[M0]:n.DST_COLOR,[_0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[Kd]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[b0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function J(L,j,he,ve,Ce,Ie,et,de,ct,$e){if(L===br){m===!0&&(Ne(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),L!==h0){if(L!==g||$e!==R){if((v!==Mr||E!==Mr)&&(n.blendEquation(n.FUNC_ADD),v=Mr,E=Mr),$e)switch(L){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case Yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",L);break}T=null,w=null,S=null,x=null,_.set(0,0,0),P=0,g=L,R=$e}return}Ce=Ce||j,Ie=Ie||he,et=et||ve,(j!==v||Ce!==E)&&(n.blendEquationSeparate($[j],$[Ce]),v=j,E=Ce),(he!==T||ve!==w||Ie!==S||et!==x)&&(n.blendFuncSeparate(ae[he],ae[ve],ae[Ie],ae[et]),T=he,w=ve,S=Ie,x=et),(de.equals(_)===!1||ct!==P)&&(n.blendColor(de.r,de.g,de.b,ct),_.copy(de),P=ct),g=L,R=!1}function xe(L,j){L.side===Jt?Ne(n.CULL_FACE):ce(n.CULL_FACE);let he=L.side===Nn;j&&(he=!he),ye(he),L.blending===Ws&&L.transparent===!1?J(br):J(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ve=L.stencilWrite;a.setTest(ve),ve&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function nt(L){L!==l0?(ce(n.CULL_FACE),L!==B&&(L===qd?n.cullFace(n.BACK):L===c0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),B=L}function Ge(L){L!==k&&(z&&n.lineWidth(L),k=L)}function Xe(L,j,he){L?(ce(n.POLYGON_OFFSET_FILL),(I!==j||O!==he)&&(I=j,O=he,o.getReversed()&&(j=-j,he=-he),n.polygonOffset(j,he))):Ne(n.POLYGON_OFFSET_FILL)}function Je(L){L?ce(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function at(L){L===void 0&&(L=n.TEXTURE0+q-1),te!==L&&(n.activeTexture(L),te=L)}function D(L,j,he){he===void 0&&(te===null?he=n.TEXTURE0+q-1:he=te);let ve=F[he];ve===void 0&&(ve={type:void 0,texture:void 0},F[he]=ve),(ve.type!==L||ve.texture!==j)&&(te!==he&&(n.activeTexture(he),te=he),n.bindTexture(L,j||be[L]),ve.type=L,ve.texture=j)}function Yt(){let L=F[te];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Me(){try{n.texSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Zt(){try{n.texSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Ze(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function A(){try{n.texStorage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function V(){try{n.texImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function ue(){try{n.texImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function oe(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function Se(L,j){d[L]!==j&&(n.pixelStorei(L,j),d[L]=j)}function Te(L){H.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function ne(L){se.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function ie(L,j){let he=c.get(j);he===void 0&&(he=new WeakMap,c.set(j,he));let ve=he.get(L);ve===void 0&&(ve=n.getUniformBlockIndex(j,L.name),n.uniformBlockBinding(j,ve,ve),he.set(L,ve))}function we(L,j,he){let Ce=c.get(j).get(L);l[Ce]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,he),l[Ce]=he)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,F={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,T=null,w=null,E=null,S=null,x=null,_=new Ke(0,0,0),P=0,R=!1,U=null,B=null,k=null,I=null,O=null,H.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ne,bindFramebuffer:K,getBoundFramebuffer:Q,drawBuffers:me,useProgram:Le,setBlending:J,setMaterial:xe,setFlipSided:ye,setCullFace:nt,setLineWidth:Ge,setPolygonOffset:Xe,setScissorTest:Je,activeTexture:at,bindTexture:D,unbindTexture:Yt,compressedTexImage2D:ut,compressedTexImage3D:kt,texImage2D:V,texImage3D:ue,pixelStorei:Se,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:we,texStorage2D:A,texStorage3D:b,texSubImage2D:Me,texSubImage3D:Zt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:st,scissor:Te,viewport:ne,reset:Be}}function cS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):po("canvas")}function v(A,b,V){let ue=1,oe=st(A);if((oe.width>V||oe.height>V)&&(ue=V/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Se=Math.floor(ue*oe.width),Te=Math.floor(ue*oe.height);h===void 0&&(h=g(Se,Te));let ne=b?g(Se,Te):h;return ne.width=Se,ne.height=Te,ne.getContext("2d").drawImage(A,0,0,Se,Te),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Se+"x"+Te+")."),ne}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function T(A){return A.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,b,V,ue,oe,Se=!1){if(A!==null){if(n[A]!==void 0)return n[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Te;ue&&(Te=e.get("EXT_texture_norm16"),Te||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===n.RED&&(V===n.FLOAT&&(ne=n.R32F),V===n.HALF_FLOAT&&(ne=n.R16F),V===n.UNSIGNED_BYTE&&(ne=n.R8),V===n.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),V===n.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ne=n.R8UI),V===n.UNSIGNED_SHORT&&(ne=n.R16UI),V===n.UNSIGNED_INT&&(ne=n.R32UI),V===n.BYTE&&(ne=n.R8I),V===n.SHORT&&(ne=n.R16I),V===n.INT&&(ne=n.R32I)),b===n.RG&&(V===n.FLOAT&&(ne=n.RG32F),V===n.HALF_FLOAT&&(ne=n.RG16F),V===n.UNSIGNED_BYTE&&(ne=n.RG8),V===n.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),V===n.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ne=n.RG8UI),V===n.UNSIGNED_SHORT&&(ne=n.RG16UI),V===n.UNSIGNED_INT&&(ne=n.RG32UI),V===n.BYTE&&(ne=n.RG8I),V===n.SHORT&&(ne=n.RG16I),V===n.INT&&(ne=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),V===n.UNSIGNED_INT&&(ne=n.RGB32UI),V===n.BYTE&&(ne=n.RGB8I),V===n.SHORT&&(ne=n.RGB16I),V===n.INT&&(ne=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),V===n.UNSIGNED_INT&&(ne=n.RGBA32UI),V===n.BYTE&&(ne=n.RGBA8I),V===n.SHORT&&(ne=n.RGBA16I),V===n.INT&&(ne=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),V===n.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),b===n.RGBA){let ie=Se?va:yt.getTransfer(oe);V===n.FLOAT&&(ne=n.RGBA32F),V===n.HALF_FLOAT&&(ne=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ne=ie===Et?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),V===n.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(A,b){let V;return A?b===null||b===Ei||b===wr?V=n.DEPTH24_STENCIL8:b===ti?V=n.DEPTH32F_STENCIL8:b===Eo&&(V=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===wr?V=n.DEPTH_COMPONENT24:b===ti?V=n.DEPTH_COMPONENT32F:b===Eo&&(V=n.DEPTH_COMPONENT16),V}function _(A,b){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==$t&&A.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);i.get(A).__ref=b,p.add(b),y.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function U(A){k(A.target)}function B(A){I(A.target)}function k(A){A.removeEventListener("dispose",U),R(A),q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",B),R(A),ee(A)}function O(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):k(b))}p.clear(),d.clear()}function q(A){let b=i.get(A);if(b.__webglInit===void 0)return;let V=A.source,ue=f.get(V);if(ue){let oe=ue[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(A),Object.keys(ue).length===0&&f.delete(V)}i.remove(A)}function z(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let V=A.source,ue=f.get(V);delete ue[b.__cacheKey],o.memory.textures--}function ee(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&k(V),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let Se=0;Se<b.__webglFramebuffer[oe].length;Se++)n.deleteFramebuffer(b.__webglFramebuffer[oe][Se]);else n.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[oe]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ue=A.textures;for(let oe=0,Se=ue.length;oe<Se;oe++){let Te=i.get(ue[oe]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(ue[oe])}i.remove(A)}let G=0;function te(){G=0}function F(){return G}function Y(A){G=A}function le(){let A=G;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,A}function H(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function se(A,b){let V=i.get(A);if(A.isVideoTexture&&Zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ue=A.image;if(ue===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function fe(A,b){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){J(V,A,b);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function be(A,b){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){J(V,A,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function ce(A,b){let V=i.get(A);if(A.version>0&&V.__version!==A.version){xe(V,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Ne={[ho]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},K={[$t]:n.NEAREST,[hu]:n.NEAREST_MIPMAP_NEAREST,[of]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[L0]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},Q={[N0]:n.NEVER,[mf]:n.ALWAYS,[U0]:n.LESS,[ff]:n.LEQUAL,[F0]:n.EQUAL,[pf]:n.GEQUAL,[O0]:n.GREATER,[B0]:n.NOTEQUAL};function me(A,b){let V=b.magFilter,ue=b.minFilter;if(b.type===ti&&b.format!==Gi&&b.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((V!==$t||ue!==$t&&ue!==hu)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=$t,ue=ue!==$t&&ue!==kn&&b.mipmaps.length>0?hu:$t),n.texParameteri(A,n.TEXTURE_WRAP_S,Ne[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ne[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ne[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,K[V]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,K[ue]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==of&&b.minFilter!==Sr||b.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Le(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",U),P(b));let ue=b.source,oe=f.get(ue);oe===void 0&&(oe={},f.set(ue,oe));let Se=H(b);if(Se!==A.__cacheKey){oe[Se]===void 0&&(oe[Se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[Se].usedTimes++;let Te=oe[A.__cacheKey];Te!==void 0&&(oe[A.__cacheKey].usedTimes--,Te.usedTimes===0&&z(b)),A.__cacheKey=Se,A.__webglTexture=oe[Se].texture}return V}function $(A,b,V){return Math.floor(Math.floor(A/V)/b)}function ae(A,b,V,ue){let Se=A.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,ue,b.data);else{Se.sort((Be,L)=>Be.start-L.start);let Te=0;for(let Be=1;Be<Se.length;Be++){let L=Se[Te],j=Se[Be],he=L.start+L.count,ve=$(j.start,b.width,4),Ce=$(L.start,b.width,4);j.start<=he+1&&ve===Ce&&$(j.start+j.count-1,b.width,4)===ve?L.count=Math.max(L.count,j.start+j.count-L.start):(++Te,Se[Te]=j)}Se.length=Te+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Be=0,L=Se.length;Be<L;Be++){let j=Se[Be],he=Math.floor(j.start/4),ve=Math.ceil(j.count/4),Ce=he%b.width,Ie=Math.floor(he/b.width),et=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,Ce,Ie,et,de,V,ue,b.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function J(A,b,V){let ue=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=n.TEXTURE_3D);let oe=Le(A,b),Se=b.source;t.bindTexture(ue,A.__webglTexture,n.TEXTURE0+V);let Te=i.get(Se);if(Se.version!==Te.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=yt.getPrimaries(yt.workingColorSpace),ct=b.colorSpace===Ri?null:yt.getPrimaries(b.colorSpace),$e=b.colorSpace===Ri||de===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=v(b.image,!1,s.maxTextureSize);ie=Ze(b,ie);let we=r.convert(b.format,b.colorSpace),Be=r.convert(b.type),L=S(b.internalFormat,we,Be,b.normalized,b.colorSpace,b.isVideoTexture);me(ue,b);let j,he=b.mipmaps,ve=b.isVideoTexture!==!0,Ce=Te.__version===void 0||oe===!0,Ie=Se.dataReady,et=_(b,ie);if(b.isDepthTexture)L=x(b.format===Zi,b.type),Ce&&(ve?t.texStorage2D(n.TEXTURE_2D,1,L,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,L,ie.width,ie.height,0,we,Be,null));else if(b.isDataTexture)if(he.length>0){ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,he[0].width,he[0].height);for(let de=0,ct=he.length;de<ct;de++)j=he[de],ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,Be,j.data):t.texImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,we,Be,j.data);b.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,ie.width,ie.height),Ie&&ae(b,ie,we,Be)):t.texImage2D(n.TEXTURE_2D,0,L,ie.width,ie.height,0,we,Be,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,he[0].width,he[0].height,ie.depth);for(let de=0,ct=he.length;de<ct;de++)if(j=he[de],b.format!==Ai)if(we!==null)if(ve){if(Ie)if(b.layerUpdates.size>0){let $e=Mf(j.width,j.height,b.format,b.type);for(let ke of b.layerUpdates){let ht=j.data.subarray(ke*$e/j.data.BYTES_PER_ELEMENT,(ke+1)*$e/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,ke,j.width,j.height,1,we,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,ie.depth,we,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,L,j.width,j.height,ie.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,ie.depth,we,Be,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,L,j.width,j.height,ie.depth,0,we,Be,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,he[0].width,he[0].height);for(let de=0,ct=he.length;de<ct;de++)j=he[de],b.format!==Ai?we!==null?ve?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,j.data):t.compressedTexImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,Be,j.data):t.texImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,we,Be,j.data)}else if(b.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,ie.width,ie.height,ie.depth),Ie)if(b.layerUpdates.size>0){let de=Mf(ie.width,ie.height,b.format,b.type);for(let ct of b.layerUpdates){let $e=ie.data.subarray(ct*de/ie.data.BYTES_PER_ELEMENT,(ct+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ie.width,ie.height,1,we,Be,$e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,Be,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ie.width,ie.height,ie.depth,0,we,Be,ie.data);else if(b.isData3DTexture)ve?(Ce&&t.texStorage3D(n.TEXTURE_3D,et,L,ie.width,ie.height,ie.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,Be,ie.data)):t.texImage3D(n.TEXTURE_3D,0,L,ie.width,ie.height,ie.depth,0,we,Be,ie.data);else if(b.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(n.TEXTURE_2D,et,L,ie.width,ie.height);else{let de=ie.width,ct=ie.height;for(let $e=0;$e<et;$e++)t.texImage2D(n.TEXTURE_2D,$e,L,de,ct,0,we,Be,null),de>>=1,ct>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==de){de.appendChild(ie),d.add(b),de.onpaint=ht=>{let tn=ht.changedElements;for(let yi of d)tn.includes(yi.image)&&(yi.needsUpdate=!0)},de.requestPaint();return}let ct;try{ct=de.getElementImageDefaultSize(ie)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;de.requestPaint();return}let $e=Math.ceil(ct.width),ke=Math.ceil(ct.height);if($e===0||ke===0)return;(Ce||A.__width!==$e||A.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$e,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=$e,A.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ie,{width:$e,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Ce){let de=st(he[0]);t.texStorage2D(n.TEXTURE_2D,et,L,de.width,de.height)}for(let de=0,ct=he.length;de<ct;de++)j=he[de],ve?Ie&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,we,Be,j):t.texImage2D(n.TEXTURE_2D,de,L,we,Be,j);b.generateMipmaps=!1}else if(ve){if(Ce){let de=st(ie);t.texStorage2D(n.TEXTURE_2D,et,L,de.width,de.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Be,ie)}else t.texImage2D(n.TEXTURE_2D,0,L,we,Be,ie);T(b)&&b.mipmapsAutoUpdate===!0&&w(ue),Te.__version=Se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function xe(A,b,V){if(b.image.length!==6)return;let ue=Le(A,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let Se=i.get(oe);if(oe.version!==Se.__version||ue===!0){t.activeTexture(n.TEXTURE0+V);let Te=yt.getPrimaries(yt.workingColorSpace),ne=b.colorSpace===Ri?null:yt.getPrimaries(b.colorSpace),ie=b.colorSpace===Ri||Te===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,L=[];for(let ke=0;ke<6;ke++)!we&&!Be?L[ke]=v(b.image[ke],!0,s.maxCubemapSize):L[ke]=Be?b.image[ke].image:b.image[ke],L[ke]=Ze(b,L[ke]);let j=L[0],he=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Ce=S(b.internalFormat,he,ve,b.normalized,b.colorSpace),Ie=b.isVideoTexture!==!0,et=Se.__version===void 0||ue===!0,de=oe.dataReady,ct=_(b,j);me(n.TEXTURE_CUBE_MAP,b);let $e;if(b.isDepthTexture){if(Ce=x(b.format===Zi,b.type),et)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,j.width,j.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,j.width,j.height,0,he,ve,null)}else if(we){Ie&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ce,j.width,j.height);for(let ke=0;ke<6;ke++){$e=L[ke].mipmaps;for(let ht=0;ht<$e.length;ht++){let tn=$e[ht];b.format!==Ai?he!==null?Ie?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,0,0,tn.width,tn.height,he,tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,Ce,tn.width,tn.height,0,tn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,0,0,tn.width,tn.height,he,ve,tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,Ce,tn.width,tn.height,0,he,ve,tn.data)}}}else{if($e=b.mipmaps,Ie&&et){$e.length>0&&ct++;let ke=st(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Be){Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,L[ke].width,L[ke].height,he,ve,L[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,L[ke].width,L[ke].height,0,he,ve,L[ke].data);for(let ht=0;ht<$e.length;ht++){let yi=$e[ht].image[ke].image;Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,0,0,yi.width,yi.height,he,ve,yi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,Ce,yi.width,yi.height,0,he,ve,yi.data)}}else{Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,he,ve,L[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,he,ve,L[ke]);for(let ht=0;ht<$e.length;ht++){let tn=$e[ht];Ie?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,0,0,he,ve,tn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,Ce,he,ve,tn.image[ke])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Se.__version=oe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ye(A,b,V,ue,oe,Se){let Te=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),ie=S(V.internalFormat,Te,ne,V.normalized,V.colorSpace),we=i.get(b),Be=i.get(V);if(Be.__renderTarget=b,!we.__hasExternalTextures){let L=Math.max(1,b.width>>Se),j=Math.max(1,b.height>>Se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Se,ie,L,j,b.depth,0,Te,ne,null):t.texImage2D(oe,Se,ie,L,j,0,Te,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,Be.__webglTexture,0,kt(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,Be.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(A,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let ue=b.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,Se=x(b.stencilBuffer,oe),Te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(b),Se,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(b),Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,A)}else{let ue=b.textures;for(let oe=0;oe<ue.length;oe++){let Se=ue[oe],Te=r.convert(Se.format,Se.colorSpace),ne=r.convert(Se.type),ie=S(Se.internalFormat,Te,ne,Se.normalized,Se.colorSpace);Me(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(b),ie,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(b),ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ie,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(A,b,V){let ue=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(b.depthTexture);oe.__renderTarget=b;let Se=ue?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),ue?ce(b.depthTexture,0):se(b.depthTexture,0);let Te=oe.__webglTexture,ne=kt(b),ie=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,we=b.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Gi)Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ie,Te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,we,ie,Te,0);else if(b.depthTexture.format===Zi)Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ie,Te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,we,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(A){let b=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ue=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ue}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ue=0;ue<6;ue++)Ge(b.__webglFramebuffer[ue],A,ue);else A.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],A,0):Ge(b.__webglFramebuffer,A,0);else if(V){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=n.createRenderbuffer(),nt(b.__webglDepthbuffer[ue],A,!1);else{let oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),nt(b.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(A,b,V){let ue=i.get(A);b!==void 0&&ye(ue.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Xe(A)}function at(A){let b=A.texture,V=i.get(A),ue=i.get(b);A.addEventListener("dispose",B),P(A);let oe=A.textures,Se=A.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=b.version,o.memory.textures++),Se){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)V.__webglFramebuffer[ne][ie]=n.createFramebuffer()}else V.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)V.__webglFramebuffer[ne]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ne=0,ie=oe.length;ne<ie;ne++){let we=i.get(oe[ne]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Me(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let ie=oe[ne];V.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let we=r.convert(ie.format,ie.colorSpace),Be=r.convert(ie.type),L=S(ie.internalFormat,we,Be,ie.normalized,ie.colorSpace,A.isXRRenderTarget===!0),j=kt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),me(n.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ye(V.__webglFramebuffer[ne][ie],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else ye(V.__webglFramebuffer[ne],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=oe.length;ne<ie;ne++){let we=oe[ne],Be=i.get(we),L=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Be.__webglTexture),me(L,we),ye(V.__webglFramebuffer,A,we,n.COLOR_ATTACHMENT0+ne,L,0),T(we)&&w(L)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),me(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ye(V.__webglFramebuffer[ie],A,b,n.COLOR_ATTACHMENT0,ne,ie);else ye(V.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ne,0);T(b)?w(ne):b.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Xe(A)}function D(A){let b=A.textures;for(let V=0,ue=b.length;V<ue;V++){let oe=b[V];if(T(oe)&&oe.mipmapsAutoUpdate===!0){let Se=E(A),Te=i.get(oe).__webglTexture;t.bindTexture(Se,Te),w(Se),t.unbindTexture()}}}let Yt=[];function ut(A){if(A.samples>0){if(Me(A)===!1){let b=A.textures,V=A.width,ue=A.height,oe=n.COLOR_BUFFER_BIT,Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(A),ne=b.length>1;if(ne)for(let we=0;we<b.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<b.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Be=i.get(b[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,V,ue,0,0,V,ue,oe,n.NEAREST),l===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Yt.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let we=0;we<b.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Be=i.get(b[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function kt(A){return Math.min(s.maxSamples,A.samples)}function Me(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ze(A,b){let V=A.colorSpace,ue=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==xa&&V!==Ri&&(yt.getTransfer(V)===Et?(ue!==Ai||oe!==Xn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),b}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=te,this.getTextureUnits=F,this.setTextureUnits=Y,this.setTexture2D=se,this.setTexture2DArray=fe,this.setTexture3D=be,this.setTextureCube=ce,this.rebindTextures=Je,this.setupRenderTarget=at,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Me,this.dispose=O}function uS(n,e){function t(i,s=Ri){let r,o=yt.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===af)return n.BYTE;if(i===lf)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===df)return n.RGB;if(i===Ai)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===xu)return n.RGBA_INTEGER;if(i===Qa||i===Ka||i===Ja||i===ja)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vu||i===_u||i===bu||i===Mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Su||i===wu||i===Eu||i===Tu||i===Au||i===el||i===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Su||i===wu)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tu)return r.COMPRESSED_R11_EAC;if(i===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(i===el)return r.COMPRESSED_RG11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cu||i===Pu||i===Lu||i===Iu||i===ku||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===Bu||i===Hu||i===zu||i===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ku)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ou)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vu||i===Wu||i===$u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vu)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===qu||i===tl||i===Yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dS=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:hS,fragmentShader:dS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends Vi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Ff,g={},v=t.getContextAttributes(),T=null,w=null,E=[],S=[],x=new ge,_=null,P=null,R=new dn;R.viewport=new Rt;let U=new dn;U.viewport=new Rt;let B=[R,U],k=new au,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let se=E[H];return se===void 0&&(se=new yo,E[H]=se),se.getTargetRaySpace()},this.getControllerGrip=function(H){let se=E[H];return se===void 0&&(se=new yo,E[H]=se),se.getGripSpace()},this.getHand=function(H){let se=E[H];return se===void 0&&(se=new yo,E[H]=se),se.getHandSpace()};function q(H){let se=S.indexOf(H.inputSource);if(se===-1)return;let fe=E[se];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||o),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let H=0;H<E.length;H++){let se=S[H];se!==null&&(S[H]=null,E[H].disconnect(se))}I=null,O=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,w=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),P!==null){let H=P.camera;H.fov=P.fov,H.zoom=P.zoom,H.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,be=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Zi:Gi,be=v.stencil?wr:Ei);let Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Jn(h.textureWidth,h.textureHeight,{format:Ai,type:Xn,depthTexture:new ds(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(H){for(let se=0;se<H.removed.length;se++){let fe=H.removed[se],be=S.indexOf(fe);be>=0&&(S[be]=null,E[be].disconnect(fe))}for(let se=0;se<H.added.length;se++){let fe=H.added[se],be=S.indexOf(fe);if(be===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=S.length){S.push(fe),be=Ne;break}else if(S[Ne]===null){S[Ne]=fe,be=Ne;break}if(be===-1)break}let ce=E[be];ce&&ce.connect(fe)}}function G(H,se){se===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(se.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let se=H.near,fe=H.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),k.near=U.near=R.near=se,k.far=U.far=R.far=fe,(I!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,O=k.far),k.layers.mask=H.layers.mask|6,R.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let be=H.parent,ce=k.cameras;G(k,be);for(let Ne=0;Ne<ce.length;Ne++)G(ce[Ne],be);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&H.isPerspectiveCamera&&(P={camera:H,fov:H.fov,zoom:H.zoom}),te(H,k,be)};function te(H,se,fe){fe===null?H.matrix.copy(se.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(se.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(se.projectionMatrix),H.projectionMatrixInverse.copy(se.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Nc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(H){return g[H]};let F=null;function Y(H,se){if(u=se.getViewerPose(c||o),p=se,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let be=!1;fe.length!==k.cameras.length&&(k.cameras.length=0,be=!0);for(let Q=0;Q<fe.length;Q++){let me=fe[Q],Le=null;if(f!==null)Le=f.getViewport(me);else{let ae=d.getViewSubImage(h,me);Le=ae.viewport,Q===0&&(e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w))}let $=B[Q];$===void 0&&($=new dn,$.layers.enable(Q),$.viewport=new Rt,B[Q]=$),$.matrix.fromArray(me.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(me.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Le.x,Le.y,Le.width,Le.height),Q===0&&(k.matrix.copy($.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),be===!0&&k.cameras.push($)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Q=d.getDepthInformation(fe[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Q=0;Q<fe.length;Q++){let me=fe[Q].camera;if(me){let Le=g[me];Le||(Le=new La,g[me]=Le);let $=d.getCameraImage(me);Le.sourceTexture=$}}}}for(let fe=0;fe<E.length;fe++){let be=S[fe],ce=E[fe];be!==null&&ce!==void 0&&ce.update(be,se,c||o)}F&&F(H,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let le=new Mg;le.setAnimationLoop(Y),this.setAnimationLoop=function(H){F=H},this.dispose=function(){}}},fS=new _t,Ig=new ot;Ig.set(-1,0,0,0,1,0,0,0,1);function pS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,w=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(fS.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ig),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mS(n,e,t,i){let s={},r={};function o(v,T){let w=T.program;i.uniformBlockBinding(v,w,s[v.id])}function a(v,T){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=n.createBuffer(),w=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],w=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,x=w.length;S<x;S++){let _=w[S];if(Array.isArray(_))for(let P=0,R=_.length;P<R;P++)u(_[P],S,P,E);else u(_,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,T,w,E){if(h(v,T,w,E)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let _=0;for(let P=0;P<x.length;P++){let R=x[P],U=y(R,!0);d(R,v.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function d(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function h(v,T,w,E){let S=v.value,x=T+"_"+w;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let _=E[x],P=!1;for(let R=0;R<S.length;R++)f(S[R],_,R)===!0&&(P=!0);return P}return f(S,E,x)}function f(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let E=T[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let T=v.uniforms,w=0,E=16;for(let x=0,_=T.length;x<_;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,U=P.length;R<U;R++){let B=P[R],k=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(T[x])||Array.isArray(B.value),O=w;for(let z=0,ee=k.length;z<ee;z++){let G=k[z],te=y(G,I),F=w%E,Y=F%te.boundary,le=F+Y;w+=Y,le!==0&&E-le<te.storage&&(w+=E-le),z===0&&(O=w),w+=te.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((w-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let S=w%E;return S>0&&(w+=E-S),v.__size=w,v.__cache={},this}function y(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var gS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function yS(){return Qi===null&&(Qi=new Fs(gS,16,16,Xs,Ti),Qi.name="DFG_LUT",Qi.minFilter=kn,Qi.magFilter=kn,Qi.wrapS=Bi,Qi.wrapT=Bi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var th=class{constructor(e={}){let{canvas:t=H0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=f,m=new Set([xu,yu,gu]),g=new Set([Xn,Ei,Eo,wr,fu,pu]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,k=null,I=null,O=null;this._outputColorSpace=Tn;let q=0,z=0,ee=null,G=-1,te=null,F=new Rt,Y=new Rt,le=null,H=new Ke(0),se=0,fe=t.width,be=t.height,ce=1,Ne=null,K=null,Q=new Rt(0,0,fe,be),me=new Rt(0,0,fe,be),Le=!1,$=new Os,ae=new zc,J=!1,xe=!1,ye=new _t,nt=new C,Ge=new Rt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function at(){return ee===null?ce:1}let D=i;function Yt(M,N){return t.getContext(M,N)}let ut,kt,Me,Zt,Ze,st,A,b,V,ue,oe,Se,Te,ne,ie,we,Be,L,j,he,ve,Ce,Ie;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",ke,!1),D===null){let N="webgl2";if(D=Yt(N,M),D===null)throw Yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(M){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Qe("WebGLRenderer: "+M.message),M}function et(){ut=new RM(D),ut.init(),ve=new uS(D,ut),kt=new yM(D,ut,e,ve),Me=new lS(D,ut),kt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),k=D.createFramebuffer(),I=D.createFramebuffer(),O=D.createFramebuffer(),Zt=new LM(D),Ze=new Y2,st=new cS(D,ut,Me,Ze,kt,ve,Zt),A=new AM(R),b=new Pv(D),Ce=new mM(D,b),V=new CM(D,b,Zt,Ce),ue=new kM(D,V,b,Ce,Zt),L=new IM(D,kt,st),ie=new xM(Ze),oe=new q2(R,A,ut,kt,Ce,ie),Se=new pS(R,Ze),Te=new Q2,ne=new nS(ut),Be=new pM(R,A,Me,ue,p,l),we=new aS(R,ue,kt),Ie=new mS(D,Zt,kt,Me),j=new gM(D,ut,Zt),he=new PM(D,ut,Zt),Zt.programs=oe.programs,R.capabilities=kt,R.extensions=ut,R.properties=Ze,R.renderLists=Te,R.shadowMap=we,R.state=Me,R.info=Zt}y!==Xn&&(P=new NM(y,t.width,t.height,a,s,r));let de=new Of(R,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=ut.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ut.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(M){M===void 0||M===ce||(ce=M,this.setSize(fe,be,!1))},this.getSize=function(M){return M.set(fe,be)},this.setSize=function(M,N,Z=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=M,be=N,t.width=Math.floor(M*ce),t.height=Math.floor(N*ce),Z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(fe*ce,be*ce).floor()},this.setDrawingBufferSize=function(M,N,Z){fe=M,be=N,ce=Z,t.width=Math.floor(M*Z),t.height=Math.floor(N*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(y===Xn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(F)},this.getViewport=function(M){return M.copy(Q)},this.setViewport=function(M,N,Z,W){M.isVector4?Q.set(M.x,M.y,M.z,M.w):Q.set(M,N,Z,W),Me.viewport(F.copy(Q).multiplyScalar(at()).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,N,Z,W){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,N,Z,W),Me.scissor(Y.copy(me).multiplyScalar(at()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(M){Me.setScissorTest(Le=M)},this.setOpaqueSort=function(M){Ne=M},this.setTransparentSort=function(M){K=M},this.getClearColor=function(M){return M.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Z=!0){let W=0;if(M){let X=!1;if(ee!==null){let Ae=ee.texture.format;X=m.has(Ae)}if(X){let Ae=ee.texture.type,He=g.has(Ae),Re=Be.getClearColor(),Ue=Be.getClearAlpha(),Ye=Re.r,it=Re.g,gt=Re.b;He?(v[0]=Ye,v[1]=it,v[2]=gt,v[3]=Ue,D.clearBufferuiv(D.COLOR,0,v)):(T[0]=Ye,T[1]=it,T[2]=gt,T[3]=Ue,D.clearBufferiv(D.COLOR,0,T))}else W|=D.COLOR_BUFFER_BIT}N&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),P!==null&&P.dispose(),Be.dispose(),Te.dispose(),ne.dispose(),st.dispose(),Ze.dispose(),A.dispose(),ue.dispose(),V.dispose(),Ce.dispose(),Ie.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",fm),de.removeEventListener("sessionend",pm),rr.stop()};function ct(M){M.preventDefault(),_a("WebGLRenderer: Context Lost."),U=!0}function $e(){_a("WebGLRenderer: Context Restored."),U=!1;let M=Zt.autoReset,N=we.enabled,Z=we.autoUpdate,W=we.needsUpdate,X=we.type;et(),Zt.autoReset=M,we.enabled=N,we.autoUpdate=Z,we.needsUpdate=W,we.type=X}function ke(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ht(M){let N=M.target;N.removeEventListener("dispose",ht),tn(N)}function tn(M){yi(M),Ze.remove(M)}function yi(M){let N=Ze.get(M).programs;N!==void 0&&(N.forEach(function(Z){oe.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Z,W,X,Ae){N===null&&(N=Xe);let He=X.isMesh&&X.matrixWorld.determinantAffine()<0,Re=px(M,N,Z,W,X);Me.setMaterial(W,He);let Ue=Z.index,Ye=1;if(W.wireframe===!0){if(Ue=V.getWireframeAttribute(Z),Ue===void 0)return;Ye=2}let it=Z.drawRange,gt=Z.attributes.position,We=it.start*Ye,pt=(it.start+it.count)*Ye;Ae!==null&&(We=Math.max(We,Ae.start*Ye),pt=Math.min(pt,(Ae.start+Ae.count)*Ye)),Ue!==null?(We=Math.max(We,0),pt=Math.min(pt,Ue.count)):gt!=null&&(We=Math.max(We,0),pt=Math.min(pt,gt.count));let Qt=pt-We;if(Qt<0||Qt===1/0)return;Ce.setup(X,W,Re,Z,Ue);let Nt,Dt=j;if(Ue!==null&&(Nt=b.get(Ue),Dt=he,Dt.setIndex(Nt)),X.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*at()),Dt.setMode(D.LINES)):Dt.setMode(D.TRIANGLES);else if(X.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),Me.setLineWidth(Mn*at()),X.isLineSegments?Dt.setMode(D.LINES):X.isLineLoop?Dt.setMode(D.LINE_LOOP):Dt.setMode(D.LINE_STRIP)}else X.isPoints?Dt.setMode(D.POINTS):X.isSprite&&Dt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mn=X._multiDrawStarts,ze=X._multiDrawCounts,Ln=X._multiDrawCount,wt=Ue?b.get(Ue).bytesPerElement:1,or=Ze.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<Ln;Sn++)or.setValue(D,"_gl_DrawID",Sn),Dt.render(Mn[Sn]/wt,ze[Sn])}else if(X.isInstancedMesh)Dt.renderInstances(We,Qt,X.count);else if(Z.isInstancedBufferGeometry){let Mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ze=Math.min(Z.instanceCount,Mn);Dt.renderInstances(We,Qt,ze)}else Dt.render(We,Qt)};function dm(M,N,Z,W){B!==null&&M.isNodeMaterial&&B.setObject(W,M),J===!0&&ie.setState(M,Z,!1),M.transparent===!0&&M.side===Jt&&M.forceSinglePass===!1?(M.side=Nn,M.needsUpdate=!0,sa(M,N,W),M.side=Vs,M.needsUpdate=!0,sa(M,N,W),M.side=Jt):sa(M,N,W)}this.compile=function(M,N,Z=null){Z===null&&(Z=M),B!==null&&B.renderStart(M,N,Z),S=ne.get(Z),S.init(N),_.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==Z&&M.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,J=ie.init(this.clippingPlanes,xe),J===!0&&ie.setGlobalState(this.clippingPlanes,N),B!==null&&we.render(S.state.shadowsArray,Z,N);let W=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let He=0;He<Ae.length;He++){let Re=Ae[He];dm(Re,Z,N,X),W.add(Re)}else dm(Ae,Z,N,X),W.add(Ae)}),S=_.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(M,N,Z=null){let W=this.compile(M,N,Z);return new Promise(X=>{function Ae(){if(W.forEach(function(He){let Ue=Ze.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&W.delete(He)}),W.size===0){X(M);return}setTimeout(Ae,10)}ut.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let rd=null;function dx(M){rd&&rd(M)}function fm(){rr.stop()}function pm(){rr.start()}let rr=new Mg;rr.setAnimationLoop(dx),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(M){rd=M,de.setAnimationLoop(M),M===null?rr.stop():rr.start()},de.addEventListener("sessionstart",fm),de.addEventListener("sessionend",pm),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(M,N);let Z=de.enabled===!0&&de.isPresenting===!0,W=P!==null&&(ee===null||Z)&&P.begin(R,ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(N),N=de.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,ee),S=ne.get(M,_.length),S.init(N),S.state.textureUnits=st.getTextureUnits(),_.push(S),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ae.setFromArrayCamera(N):$.setFromProjectionMatrix(ye,di,N.reversedDepth),xe=this.localClippingEnabled,J=ie.init(this.clippingPlanes,xe),E=Te.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&od(He,N,-1/0,R.sortObjects)}od(M,N,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Ne,K),Je=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Je&&Be.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),J===!0&&ie.beginShadows();let X=S.state.shadowsArray;if(we.render(X,M,N),J===!0&&ie.endShadows(),(W&&P.hasRenderPass())===!1){let He=E.opaque,Re=E.transmissive;if(S.setupLights(),N.isArrayCamera){let Ue=N.cameras;if(Re.length>0)for(let Ye=0,it=Ue.length;Ye<it;Ye++){let gt=Ue[Ye];gm(He,Re,M,gt)}Je&&Be.render(M);for(let Ye=0,it=Ue.length;Ye<it;Ye++){let gt=Ue[Ye];mm(E,M,gt,gt.viewport)}}else Re.length>0&&gm(He,Re,M,N),Je&&Be.render(M),mm(E,M,N)}ee!==null&&z===0&&(st.updateMultisampleRenderTarget(ee),st.updateRenderTargetMipmap(ee)),W&&P.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),Ce.resetDefaultState(),G=-1,te=null,_.pop(),_.length>0?(S=_[_.length-1],st.setTextureUnits(S.state.textureUnits),J===!0&&ie.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,B!==null&&B.renderEnd()};function od(M,N,Z,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let He=N.isArrayCamera?ae:$;if(!M.frustumCulled||M.intersectsFrustum(He)){W&&Ge.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ye);let Re=ue.update(M),Ue=M.material;Ue.visible&&E.push(M,Re,Ue,Z,Ge.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let He=N.isArrayCamera?ae:$;if(!M.frustumCulled||M.intersectsFrustum(He)){let Re=ue.update(M),Ue=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ge.copy(M.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ge.copy(Re.boundingSphere.center)),Ge.applyMatrix4(M.matrixWorld).applyMatrix4(ye)),Array.isArray(Ue)){let Ye=Re.groups;for(let it=0,gt=Ye.length;it<gt;it++){let We=Ye[it],pt=Ue[We.materialIndex];pt&&pt.visible&&E.push(M,Re,pt,Z,Ge.z,We,N)}}else Ue.visible&&E.push(M,Re,Ue,Z,Ge.z,null,N)}}}let Ae=M.children;for(let He=0,Re=Ae.length;He<Re;He++)od(Ae[He],N,Z,W)}function mm(M,N,Z,W){let{opaque:X,transmissive:Ae,transparent:He}=M;S.setupLightsView(Z),J===!0&&ie.setGlobalState(R.clippingPlanes,Z),W&&Me.viewport(F.copy(W)),X.length>0&&Wl(X,N,Z),Ae.length>0&&Wl(Ae,N,Z),He.length>0&&Wl(He,N,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gm(M,N,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let We=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Jn(1,1,{generateMipmaps:!0,type:We?Ti:Xn,minFilter:Sr,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[W.id],He=W.viewport||F;Ae.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(H),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),Je&&Be.render(Z);let it=R.toneMapping;R.toneMapping=Yi;let gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),J===!0&&ie.setGlobalState(R.clippingPlanes,W),Wl(M,Z,W),st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae),ut.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let pt=0,Qt=N.length;pt<Qt;pt++){let Nt=N[pt],{object:Dt,geometry:Mn,material:ze,group:Ln}=Nt;if(ze.side===Jt&&Dt.layers.test(W.layers)){let wt=ze.side;ze.side=Nn,ze.needsUpdate=!0,ym(Dt,Z,W,Mn,ze,Ln),ze.side=wt,ze.needsUpdate=!0,We=!0}}We===!0&&(st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Re,Ue,Ye),R.setClearColor(H,se),gt!==void 0&&(W.viewport=gt),R.toneMapping=it}function Wl(M,N,Z){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,Ae=M.length;X<Ae;X++){let He=M[X],{object:Re,geometry:Ue,group:Ye}=He,it=He.material;it.allowOverride===!0&&W!==null&&(it=W),Re.layers.test(Z.layers)&&ym(Re,N,Z,Ue,it,Ye)}}function ym(M,N,Z,W,X,Ae){B!==null&&X.isNodeMaterial&&B.setObject(M,X),M.onBeforeRender(R,N,Z,W,X,Ae),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(R,N,Z,W,M,Ae),X.transparent===!0&&X.side===Jt&&X.forceSinglePass===!1?(X.side=Nn,X.needsUpdate=!0,R.renderBufferDirect(Z,N,W,X,M,Ae),X.side=Vs,X.needsUpdate=!0,R.renderBufferDirect(Z,N,W,X,M,Ae),X.side=Jt):R.renderBufferDirect(Z,N,W,X,M,Ae),M.onAfterRender(R,N,Z,W,X,Ae)}function xm(M){let N=0;for(let Z of M)Z.texture!==null&&N++;return N}function sa(M,N,Z){N.isScene!==!0&&(N=Xe);let W=Ze.get(M),X=S.state.lights,Ae=S.state.shadowsArray,He=X.state.version,Re=oe.getParameters(M,X.state,Ae,N,Z,S.state.lightProbeGridArray),Ue=oe.getProgramCacheKey(Re),Ye=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let it=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=A.get(M.envMap||W.environment,it),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",ht),Ye=new Map,W.programs=Ye,W.programVariants=new Map);let gt=Ye.get(Ue);if(gt!==void 0){if(W.currentProgram===gt&&W.lightsStateVersion===He)return _m(M,Re),gt}else Re.uniforms=oe.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,Z,Re),M.onBeforeCompile(Re,R),gt=oe.acquireProgram(Re,Ue),Ye.set(Ue,gt),W.uniforms=Re.uniforms;let We=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=ie.uniform),_m(M,Re),W.needsLights=gx(M),W.lightsStateVersion=He,W.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=xm(S.state.lightProbeGridArray),W.currentProgram=gt,W.uniformsList=null,gt}function fx(M,N,Z,W,X){let Ae=Ze.get(M),He=Ae.currentProgram.id+","+W+","+X,Re=Ae.programVariants.get(He);return Re===void 0?(Re=sa(M,N,Z),Ae.programVariants.set(He,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=W,Ae.toneMapping=X),Re}function vm(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=To.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function _m(M,N){let Z=Ze.get(M);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function px(M,N,Z,W,X){N.isScene!==!0&&(N=Xe),st.resetTextureUnits();let Ae=N.fog,He=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,Re=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yt.workingColorSpace,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ye=A.get(W.envMap||He,Ue),it=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),We=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,Qt=!!Z.morphAttributes.color,Nt=Yi;W.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mn=Dt!==void 0?Dt.length:0,ze=Ze.get(W),Ln=S.state.lights;if(J===!0&&(xe===!0||M!==te)){let Ot=M===te&&W.id===G;ie.setState(W,M,Ot)}let wt=!1,or=!1;W.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Ln.state.version||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Ye||W.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==gt||ze.morphTargets!==We||ze.morphNormals!==pt||ze.morphColors!==Qt||ze.morphTargetsCount!==Mn||ze.numLightProbeGrids!==xm(S.state.lightProbeGridArray)?wt=!0:(ze.outputColorSpace!==Re||ze.toneMapping!==Nt)&&(or=!0):(wt=!0,ze.__version=W.version);let Sn=ze.currentProgram;(wt===!0||or===!0)&&(Sn=or===!0?fx(W,N,X,Re,Nt):sa(W,N,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,Sn,ze));let $l=!1,Cs=!1,ar=!1,bt=Sn.getUniforms(),hn=ze.uniforms;if(Me.useProgram(Sn.program)&&($l=!0,Cs=!0,ar=!0),W.id!==G&&(G=W.id,Cs=!0),$l||te!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),bt.setValue(D,"projectionMatrix",M.projectionMatrix),bt.setValue(D,"viewMatrix",M.matrixWorldInverse);let rn=bt.map.cameraPosition;rn!==void 0&&rn.setValue(D,nt.setFromMatrixPosition(M.matrixWorld)),kt.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,Cs=!0,ar=!0)}if(ze.needsLights&&(Ln.state.sunShadowMap.length>0&&bt.setValue(D,"sunShadowMap",Ln.state.sunShadowMap,st),Ln.state.directionalShadowMap.length>0&&bt.setValue(D,"directionalShadowMap",Ln.state.directionalShadowMap,st),Ln.state.spotShadowMap.length>0&&bt.setValue(D,"spotShadowMap",Ln.state.spotShadowMap,st),Ln.state.pointShadowMap.length>0&&bt.setValue(D,"pointShadowMap",Ln.state.pointShadowMap,st)),X.isSkinnedMesh){bt.setOptional(D,X,"bindMatrix"),bt.setOptional(D,X,"bindMatrixInverse");let Ot=X.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),bt.setValue(D,"boneTexture",Ot.boneTexture,st))}X.isBatchedMesh&&(bt.setOptional(D,X,"batchingTexture"),bt.setValue(D,"batchingTexture",X._matricesTexture,st),bt.setOptional(D,X,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",X._indirectTexture,st),bt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",X._colorsTexture,st));let xi=Z.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&L.update(X,Z,Sn),(Cs||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,bt.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=yS()),Cs){if(bt.setValue(D,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&mx(hn,ar),Ae&&W.fog===!0&&Se.refreshFogUniforms(hn,Ae),Se.refreshMaterialUniforms(hn,W,ce,be,S.state.transmissionRenderTarget[M.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Ot=w,rn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Ot.textures[rn]=Ui.texture,Ot.min[rn]=Ui.boundingBox.min,Ot.max[rn]=Ui.boundingBox.max,Ot.resolution[rn]=Ui.resolution,Ot.intensity[rn]=Ui.intensity,rn++);for(let Ui in Ot)Ot[Ui].length=rn;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution,hn.probesIntensity.value=Ot.intensity}To.upload(D,vm(ze),hn,st)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(To.upload(D,vm(ze),hn,st),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(D,"center",X.center),bt.setValue(D,"modelViewMatrix",X.modelViewMatrix),bt.setValue(D,"normalMatrix",X.normalMatrix),bt.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ot=W.uniformsGroups;for(let rn=0,Ui=Ot.length;rn<Ui;rn++){let Mm=Ot[rn];Ie.update(Mm,Sn),Ie.bind(Mm,Sn)}}return Sn}function mx(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function gx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(M,N,Z){let W=Ze.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ze.get(M.texture).__webglTexture=N,Ze.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let Z=Ze.get(M);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Z=0){ee=M,q=N,z=Z;let W=null,X=!1,Ae=!1;if(M){let Re=Ze.get(M);if(Re.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(D.FRAMEBUFFER,Re.__webglFramebuffer),F.copy(M.viewport),Y.copy(M.scissor),le=M.scissorTest,Me.viewport(F),Me.scissor(Y),Me.setScissorTest(le),G=-1;return}else if(Re.__webglFramebuffer===void 0)st.setupRenderTarget(M);else if(Re.__hasExternalTextures)st.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let it=M.depthTexture;if(Re.__boundDepthTexture!==it){if(it!==null&&Ze.has(it)&&(M.width!==it.image.width||M.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(M)}}let Ue=M.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let Ye=Ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?W=Ye[N][Z]:W=Ye[N],X=!0):M.samples>0&&st.useMultisampledRTT(M)===!1?W=Ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Ye)?W=Ye[Z]:W=Ye,F.copy(M.viewport),Y.copy(M.scissor),le=M.scissorTest}else F.copy(Q).multiplyScalar(ce).round(),Y.copy(me).multiplyScalar(ce).round(),le=Le;if(Z!==0&&(W=k),Me.bindFramebuffer(D.FRAMEBUFFER,W)&&Me.drawBuffers(M,W),Me.viewport(F),Me.scissor(Y),Me.setScissorTest(le),X){let Re=Ze.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Re.__webglTexture,Z)}else if(Ae){let Re=N;for(let Ue=0;Ue<M.textures.length;Ue++){let Ye=Ze.get(M.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,Z,Re)}}else if(M!==null&&Z!==0){let Re=Ze.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,Z)}G=-1};function bm(M){let N=Ze.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=kt.textureFormatReadable(M.format),N.__typeReadable=kt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Z,W,X,Ae,He,Re=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ye=Me.getBoundFramebuffer(D.READ_FRAMEBUFFER);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);try{let it=M.textures[Re],gt=it.format,We=it.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let pt=bm(it);if(pt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&Z>=0&&Z<=M.height-X&&D.readPixels(N,Z,W,X,ve.convert(gt),ve.convert(We),Ae)}finally{Me.bindFramebuffer(D.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,N,Z,W,X,Ae,He,Re=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(N>=0&&N<=M.width-W&&Z>=0&&Z<=M.height-X){let Ye=Me.getBoundFramebuffer(D.READ_FRAMEBUFFER);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);let it=M.textures[Re],gt=it.format,We=it.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let pt=bm(it);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.bufferData(D.PIXEL_PACK_BUFFER,Ae.byteLength,D.STREAM_READ),D.readPixels(N,Z,W,X,ve.convert(gt),ve.convert(We),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(D.READ_FRAMEBUFFER,Ye);let Nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await G0(D,Nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ae),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Qt),D.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(M.image.width*W),Ae=Math.floor(M.image.height*W),He=N!==null?N.x:0,Re=N!==null?N.y:0;st.setTexture2D(M,0),Me.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,He,Re,X,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(M,N,Z=null,W=null,X=0,Ae=0){let He,Re,Ue,Ye,it,gt,We,pt,Qt,Nt=M.isCompressedTexture?M.mipmaps[Ae]:M.image;if(Z!==null)He=Z.max.x-Z.min.x,Re=Z.max.y-Z.min.y,Ue=Z.isBox3?Z.max.z-Z.min.z:1,Ye=Z.min.x,it=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let bt=Math.pow(2,-X);He=Math.floor(M.width*bt),Re=Math.floor(M.height*bt),M.isDataArrayTexture?Ue=Nt.depth:M.isData3DTexture?Ue=Math.floor(Nt.depth*bt):Ue=1,Ye=0,it=0,gt=0}W!==null?(We=W.x,pt=W.y,Qt=W.z):(We=0,pt=0,Qt=0);let Dt=ve.convert(N.format),Mn=ve.convert(N.type),ze;N.isData3DTexture?(st.setTexture3D(N,0),ze=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(st.setTexture2DArray(N,0),ze=D.TEXTURE_2D_ARRAY):(st.setTexture2D(N,0),ze=D.TEXTURE_2D),Me.activeTexture(D.TEXTURE0),Me.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),Me.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Me.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Ln=Me.getParameter(D.UNPACK_ROW_LENGTH),wt=Me.getParameter(D.UNPACK_IMAGE_HEIGHT),or=Me.getParameter(D.UNPACK_SKIP_PIXELS),Sn=Me.getParameter(D.UNPACK_SKIP_ROWS),$l=Me.getParameter(D.UNPACK_SKIP_IMAGES);Me.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),Me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),Me.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),Me.pixelStorei(D.UNPACK_SKIP_ROWS,it),Me.pixelStorei(D.UNPACK_SKIP_IMAGES,gt);let Cs=M.isDataArrayTexture||M.isData3DTexture,ar=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let bt=Ze.get(M),hn=Ze.get(N),xi=Ze.get(bt.__renderTarget),Ot=Ze.get(hn.__renderTarget);Me.bindFramebuffer(D.READ_FRAMEBUFFER,xi.__webglFramebuffer),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let rn=0;rn<Ue;rn++)Cs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,X,gt+rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.get(N).__webglTexture,Ae,Qt+rn)),D.blitFramebuffer(Ye,it,Ye+He,it+Re,We,pt,We+He,pt+Re,D.DEPTH_BUFFER_BIT,D.NEAREST);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ze.has(M)){let bt=Ze.get(M),hn=Ze.get(N);Me.bindFramebuffer(D.READ_FRAMEBUFFER,I),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,O);for(let xi=0;xi<Ue;xi++)Cs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,X,gt+xi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,X),ar?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,Ae,Qt+xi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,Ae),X!==0?D.blitFramebuffer(Ye,it,Ye+He,it+Re,We,pt,We+He,pt+Re,D.COLOR_BUFFER_BIT,D.NEAREST):ar?D.copyTexSubImage3D(ze,Ae,We,pt,Qt+xi,Ye,it,He,Re):D.copyTexSubImage2D(ze,Ae,We,pt,Ye,it,He,Re);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ar?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(ze,Ae,We,pt,Qt,He,Re,Ue,Dt,Mn,Nt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ze,Ae,We,pt,Qt,Nt.width,Nt.height,Ue,Dt,Nt.data):D.texSubImage3D(ze,Ae,We,pt,Qt,He,Re,Ue,Dt,Mn,Nt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ae,We,pt,He,Re,Dt,Mn,Nt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ae,We,pt,Nt.width,Nt.height,Dt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,Ae,We,pt,He,Re,Dt,Mn,Nt);Me.pixelStorei(D.UNPACK_ROW_LENGTH,Ln),Me.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt),Me.pixelStorei(D.UNPACK_SKIP_PIXELS,or),Me.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),Me.pixelStorei(D.UNPACK_SKIP_IMAGES,$l),Ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(ze),Me.unbindTexture()},this.initRenderTarget=function(M){Ze.get(M).__webglFramebuffer===void 0&&st.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?st.setTextureCube(M,0):M.isData3DTexture?st.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?st.setTexture2DArray(M,0):st.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){q=0,z=0,ee=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var kg={format:"dice_of_history.map.v1",id:"palbang_v3",name:"팔방 윷판",shape:"octagon",sides:8,side_len:4,spoke_len:3,start:0,goal:0,center:48,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:0,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:.3535,y:.8536,type:"event",name:"살수",ring:"outer",next:[3],shortcut:null,type_ko:"역사 이벤트",event_id:"1-1"},{id:3,x:.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:.7071,y:.7071,type:"fortress",name:"주작 동남성",ring:"outer",next:[5],shortcut:34,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:5,x:.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:.8536,y:.3535,type:"treasure",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"보물상자"},{id:7,x:.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:0,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:36,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"카드"},{id:11,x:.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:.7071,y:-.7071,type:"fortress",name:"청룡 동북성",ring:"outer",next:[13],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.3535,y:-.8536,type:"fwd",name:"귀주",ring:"outer",next:[15],shortcut:null,type_ko:"앞으로 3칸",event_id:"1-4",step:3,place:"귀주의 바람"},{id:15,x:.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:0,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:40,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-.3535,y:-.8536,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-.7071,y:-.7071,type:"fortress",name:"현무 서북성",ring:"outer",next:[21],shortcut:42,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:21,x:-.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:0,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:44,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.8536,y:.3535,type:"event",name:"처인성",ring:"outer",next:[27],shortcut:null,type_ko:"역사 이벤트",event_id:"1-5",defense_bonus:1},{id:27,x:-.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-.7071,y:.7071,type:"fortress",name:"백호 서남성",ring:"outer",next:[29],shortcut:46,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-.3535,y:.8536,type:"treasure",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"보물상자"},{id:31,x:-.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:0,y:.6667,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:0,y:.3333,type:"normal",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"일반"},{id:34,x:.4714,y:.4714,type:"normal",name:"",ring:"spoke1",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:.2357,y:.2357,type:"back",name:"진창",ring:"spoke1",next:[48],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:36,x:.6667,y:0,type:"fwd",name:"역참",ring:"spoke2",next:[37],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:37,x:.3333,y:0,type:"normal",name:"",ring:"spoke2",next:[48],shortcut:null,type_ko:"일반"},{id:38,x:.4714,y:-.4714,type:"back",name:"진창",ring:"spoke3",next:[39],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:39,x:.2357,y:-.2357,type:"normal",name:"",ring:"spoke3",next:[48],shortcut:null,type_ko:"일반"},{id:40,x:0,y:-.6667,type:"normal",name:"",ring:"spoke4",next:[41],shortcut:null,type_ko:"일반"},{id:41,x:0,y:-.3333,type:"normal",name:"",ring:"spoke4",next:[48],shortcut:null,type_ko:"일반"},{id:42,x:-.4714,y:-.4714,type:"fwd",name:"역참",ring:"spoke5",next:[43],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:43,x:-.2357,y:-.2357,type:"normal",name:"",ring:"spoke5",next:[48],shortcut:null,type_ko:"일반"},{id:44,x:-.6667,y:0,type:"normal",name:"",ring:"spoke6",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.3333,y:0,type:"normal",name:"",ring:"spoke6",next:[48],shortcut:null,type_ko:"일반"},{id:46,x:-.4714,y:.4714,type:"normal",name:"",ring:"spoke7",next:[47],shortcut:null,type_ko:"일반"},{id:47,x:-.2357,y:.2357,type:"normal",name:"",ring:"spoke7",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[33],shortcut:null,type_ko:"중앙 결전"}],map_version:3};var Dg={format:"dice_of_history.map.v1",id:"basic_v3",name:"기본 윷판",shape:"square",sides:4,side_len:8,spoke_len:4,start:0,goal:0,center:44,round_cap:8,warp:{gates:[14,45],mode:"random_other",rule:"이동으로 딱 멈추면 다른 문으로 순간이동. 도착 칸에 상대가 있으면 전투"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.75,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.25,type:"treasure",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"보물상자"},{id:4,x:1,y:0,type:"normal",name:"",ring:"outer",next:[5],shortcut:45,type_ko:"일반"},{id:5,x:1,y:-.25,type:"back",name:"진창",ring:"outer",next:[6],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:6,x:1,y:-.5,type:"card",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"카드"},{id:7,x:1,y:-.75,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:35,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.75,y:-1,type:"fwd",name:"역참",ring:"outer",next:[10],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:10,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:.25,y:-1,type:"event",name:"황산벌",ring:"outer",next:[12],shortcut:null,type_ko:"역사 이벤트",event_id:"1-3"},{id:12,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[13],shortcut:47,type_ko:"일반"},{id:13,x:-.25,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:-.5,y:-1,type:"warp",name:"봉수대 1",ring:"outer",next:[15],shortcut:null,type_ko:"워프 문"},{id:15,x:-.75,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-1,y:-.75,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-1,y:-.5,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-1,y:-.25,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[21],shortcut:49,type_ko:"일반"},{id:21,x:-1,y:.25,type:"fwd",name:"역참",ring:"outer",next:[22],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:22,x:-1,y:.5,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-1,y:.75,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:41,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.75,y:1,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.5,y:1,type:"treasure",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"보물상자"},{id:27,x:-.25,y:1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:0,y:1,type:"normal",name:"",ring:"outer",next:[29],shortcut:51,type_ko:"일반"},{id:29,x:.25,y:1,type:"back",name:"명량",ring:"outer",next:[30],shortcut:null,type_ko:"뒤로 2칸",event_id:"1-9",step:-2,place:"명량의 물살"},{id:30,x:.5,y:1,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:.75,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:.75,y:.75,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:.5,y:.5,type:"treasure",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"보물상자"},{id:34,x:.25,y:.25,type:"normal",name:"",ring:"spoke0",next:[33],shortcut:null,type_ko:"일반"},{id:35,x:.75,y:-.75,type:"normal",name:"",ring:"spoke1",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:.5,y:-.5,type:"normal",name:"",ring:"spoke1",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.25,y:-.25,type:"normal",name:"",ring:"spoke1",next:[44],shortcut:null,type_ko:"일반"},{id:38,x:-.75,y:-.75,type:"normal",name:"",ring:"spoke2",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:-.5,type:"card",name:"",ring:"spoke2",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-.25,y:-.25,type:"normal",name:"",ring:"spoke2",next:[44],shortcut:null,type_ko:"일반"},{id:41,x:-.75,y:.75,type:"normal",name:"",ring:"spoke3",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-.5,y:.5,type:"normal",name:"",ring:"spoke3",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.25,y:.25,type:"normal",name:"",ring:"spoke3",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[34],shortcut:null,type_ko:"중앙 결전"},{id:45,x:.6667,y:0,type:"warp",name:"봉수대 2",ring:"spoke0.5",next:[46],shortcut:null,type_ko:"워프 문"},{id:46,x:.3333,y:0,type:"normal",name:"",ring:"spoke0.5",next:[44],shortcut:null,type_ko:"일반"},{id:47,x:0,y:-.6667,type:"normal",name:"",ring:"spoke1.5",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:-.3333,type:"normal",name:"",ring:"spoke1.5",next:[44],shortcut:null,type_ko:"일반"},{id:49,x:-.6667,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[50],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:50,x:-.3333,y:0,type:"normal",name:"",ring:"spoke2.5",next:[44],shortcut:null,type_ko:"일반"},{id:51,x:0,y:.6667,type:"normal",name:"",ring:"spoke3.5",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:0,y:.3333,type:"normal",name:"",ring:"spoke3.5",next:[44],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:3};var Ng={format:"dice_of_history.map.v1",id:"warpgate_v3",name:"워프게이트 윷판",shape:"square",sides:4,side_len:12,spoke_len:6,start:0,goal:0,center:68,round_cap:9,warp:{gates:[4,8,16,21,28,32,40,46,55,65],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8333,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.6667,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.3333,type:"warp",name:"봉수대 1",ring:"outer",next:[5],shortcut:null,type_ko:"워프 문"},{id:5,x:1,y:.1667,type:"back",name:"진창",ring:"outer",next:[6],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:6,x:1,y:0,type:"normal",name:"",ring:"outer",next:[7],shortcut:69,type_ko:"일반"},{id:7,x:1,y:-.1667,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-.3333,type:"warp",name:"봉수대 7",ring:"outer",next:[9],shortcut:null,type_ko:"워프 문"},{id:9,x:1,y:-.5,type:"treasure",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"보물상자"},{id:10,x:1,y:-.6667,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:1,y:-.8333,type:"fwd",name:"역참",ring:"outer",next:[12],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:12,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[13],shortcut:53,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.8333,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.6667,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.3333,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[17],shortcut:null,type_ko:"워프 문"},{id:17,x:.1667,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[19],shortcut:72,type_ko:"일반"},{id:19,x:-.1667,y:-1,type:"fwd",name:"청해진",ring:"outer",next:[20],shortcut:null,type_ko:"앞으로 3칸",event_id:"1-10",step:3,place:"청해진 뱃길"},{id:20,x:-.3333,y:-1,type:"card",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"카드"},{id:21,x:-.5,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[22],shortcut:null,type_ko:"워프 문"},{id:22,x:-.6667,y:-1,type:"normal",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"일반"},{id:23,x:-.8333,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[25],shortcut:58,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-1,y:-.8333,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-1,y:-.6667,type:"normal",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"일반"},{id:27,x:-1,y:-.5,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-.3333,type:"warp",name:"봉수대 3",ring:"outer",next:[29],shortcut:null,type_ko:"워프 문"},{id:29,x:-1,y:-.1667,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[31],shortcut:75,type_ko:"일반"},{id:31,x:-1,y:.1667,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:.3333,type:"warp",name:"봉수대 9",ring:"outer",next:[33],shortcut:null,type_ko:"워프 문"},{id:33,x:-1,y:.5,type:"treasure",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"보물상자"},{id:34,x:-1,y:.6667,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:.8333,type:"back",name:"진창",ring:"outer",next:[36],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:36,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[37],shortcut:63,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:37,x:-.8333,y:1,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-.6667,y:1,type:"fwd",name:"역참",ring:"outer",next:[39],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:39,x:-.5,y:1,type:"normal",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"일반"},{id:40,x:-.3333,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-.1667,y:1,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:0,y:1,type:"normal",name:"",ring:"outer",next:[43],shortcut:78,type_ko:"일반"},{id:43,x:.1667,y:1,type:"event",name:"한산도",ring:"outer",next:[44],shortcut:null,type_ko:"역사 이벤트",event_id:"1-8"},{id:44,x:.3333,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:.5,y:1,type:"card",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"카드"},{id:46,x:.6667,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[47],shortcut:null,type_ko:"워프 문"},{id:47,x:.8333,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:48,x:.8333,y:.8333,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:49,x:.6667,y:.6667,type:"normal",name:"",ring:"spoke0",next:[48],shortcut:null,type_ko:"일반"},{id:50,x:.5,y:.5,type:"normal",name:"",ring:"spoke0",next:[49],shortcut:null,type_ko:"일반"},{id:51,x:.3333,y:.3333,type:"normal",name:"",ring:"spoke0",next:[50],shortcut:null,type_ko:"일반"},{id:52,x:.1667,y:.1667,type:"normal",name:"",ring:"spoke0",next:[51],shortcut:null,type_ko:"일반"},{id:53,x:.8333,y:-.8333,type:"normal",name:"",ring:"spoke1",next:[54],shortcut:null,type_ko:"일반"},{id:54,x:.6667,y:-.6667,type:"normal",name:"",ring:"spoke1",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.5,y:-.5,type:"warp",name:"봉수대 5",ring:"spoke1",next:[56],shortcut:null,type_ko:"워프 문"},{id:56,x:.3333,y:-.3333,type:"normal",name:"",ring:"spoke1",next:[57],shortcut:null,type_ko:"일반"},{id:57,x:.1667,y:-.1667,type:"normal",name:"",ring:"spoke1",next:[68],shortcut:null,type_ko:"일반"},{id:58,x:-.8333,y:-.8333,type:"normal",name:"",ring:"spoke2",next:[59],shortcut:null,type_ko:"일반"},{id:59,x:-.6667,y:-.6667,type:"normal",name:"",ring:"spoke2",next:[60],shortcut:null,type_ko:"일반"},{id:60,x:-.5,y:-.5,type:"treasure",name:"",ring:"spoke2",next:[61],shortcut:null,type_ko:"보물상자"},{id:61,x:-.3333,y:-.3333,type:"normal",name:"",ring:"spoke2",next:[62],shortcut:null,type_ko:"일반"},{id:62,x:-.1667,y:-.1667,type:"normal",name:"",ring:"spoke2",next:[68],shortcut:null,type_ko:"일반"},{id:63,x:-.8333,y:.8333,type:"normal",name:"",ring:"spoke3",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:-.6667,y:.6667,type:"normal",name:"",ring:"spoke3",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:-.5,y:.5,type:"warp",name:"봉수대 6",ring:"spoke3",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:-.3333,y:.3333,type:"normal",name:"",ring:"spoke3",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:-.1667,y:.1667,type:"normal",name:"",ring:"spoke3",next:[68],shortcut:null,type_ko:"일반"},{id:68,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[52],shortcut:null,type_ko:"중앙 결전"},{id:69,x:.75,y:0,type:"normal",name:"",ring:"spoke0.5",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:.5,y:0,type:"back",name:"진창",ring:"spoke0.5",next:[71],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:71,x:.25,y:0,type:"normal",name:"",ring:"spoke0.5",next:[68],shortcut:null,type_ko:"일반"},{id:72,x:0,y:-.75,type:"normal",name:"",ring:"spoke1.5",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:0,y:-.5,type:"normal",name:"",ring:"spoke1.5",next:[74],shortcut:null,type_ko:"일반"},{id:74,x:0,y:-.25,type:"normal",name:"",ring:"spoke1.5",next:[68],shortcut:null,type_ko:"일반"},{id:75,x:-.75,y:0,type:"normal",name:"",ring:"spoke2.5",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[77],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:77,x:-.25,y:0,type:"normal",name:"",ring:"spoke2.5",next:[68],shortcut:null,type_ko:"일반"},{id:78,x:0,y:.75,type:"normal",name:"",ring:"spoke3.5",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:0,y:.5,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:.25,type:"normal",name:"",ring:"spoke3.5",next:[68],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:4};var Ug={format:"dice_of_history.map.v1",id:"daejangjeong_v3",name:"대장정 윷판",shape:"square",sides:4,side_len:14,spoke_len:7,start:0,goal:0,center:80,round_cap:9,warp:{gates:[6,11,22,26,36,40,48,53,65,77],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8571,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.7143,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5714,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.4286,type:"treasure",name:"",ring:"outer",next:[5],shortcut:null,type_ko:"보물상자"},{id:5,x:1,y:.2857,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:.1429,type:"warp",name:"봉수대 1",ring:"outer",next:[7],shortcut:null,type_ko:"워프 문"},{id:7,x:1,y:0,type:"normal",name:"",ring:"outer",next:[8],shortcut:81,type_ko:"일반"},{id:8,x:1,y:-.1429,type:"fwd",name:"역참",ring:"outer",next:[9],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:9,x:1,y:-.2857,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:1,y:-.4286,type:"event",name:"안시성",ring:"outer",next:[11],shortcut:null,type_ko:"역사 이벤트",event_id:"1-2",defense_bonus:2},{id:11,x:1,y:-.5714,type:"warp",name:"봉수대 7",ring:"outer",next:[12],shortcut:null,type_ko:"워프 문"},{id:12,x:1,y:-.7143,type:"normal",name:"",ring:"outer",next:[13],shortcut:null,type_ko:"일반"},{id:13,x:1,y:-.8571,type:"back",name:"진창",ring:"outer",next:[14],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:14,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[15],shortcut:62,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:15,x:.8571,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.7143,y:-1,type:"fwd",name:"역참",ring:"outer",next:[17],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:17,x:.5714,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:.4286,y:-1,type:"card",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"카드"},{id:19,x:.2857,y:-1,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:.1429,y:-1,type:"normal",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"일반"},{id:21,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[22],shortcut:85,type_ko:"일반"},{id:22,x:-.1429,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[23],shortcut:null,type_ko:"워프 문"},{id:23,x:-.2857,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-.4286,y:-1,type:"normal",name:"",ring:"outer",next:[25],shortcut:null,type_ko:"일반"},{id:25,x:-.5714,y:-1,type:"treasure",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"보물상자"},{id:26,x:-.7143,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[27],shortcut:null,type_ko:"워프 문"},{id:27,x:-.8571,y:-1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[29],shortcut:68,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-1,y:-.8571,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:-.7143,type:"back",name:"진창",ring:"outer",next:[31],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:31,x:-1,y:-.5714,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:-.4286,type:"event",name:"진주성",ring:"outer",next:[33],shortcut:null,type_ko:"역사 이벤트",event_id:"1-7",defense_bonus:2},{id:33,x:-1,y:-.2857,type:"normal",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"일반"},{id:34,x:-1,y:-.1429,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[36],shortcut:89,type_ko:"일반"},{id:36,x:-1,y:.1429,type:"warp",name:"봉수대 3",ring:"outer",next:[37],shortcut:null,type_ko:"워프 문"},{id:37,x:-1,y:.2857,type:"fwd",name:"역참",ring:"outer",next:[38],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:38,x:-1,y:.4286,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-1,y:.5714,type:"card",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-1,y:.7143,type:"warp",name:"봉수대 9",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-1,y:.8571,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[43],shortcut:74,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:43,x:-.8571,y:1,type:"normal",name:"",ring:"outer",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:-.7143,y:1,type:"fwd",name:"역참",ring:"outer",next:[45],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:45,x:-.5714,y:1,type:"normal",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:-.4286,y:1,type:"treasure",name:"",ring:"outer",next:[47],shortcut:null,type_ko:"보물상자"},{id:47,x:-.2857,y:1,type:"normal",name:"",ring:"outer",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:-.1429,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[49],shortcut:null,type_ko:"워프 문"},{id:49,x:0,y:1,type:"normal",name:"",ring:"outer",next:[50],shortcut:93,type_ko:"일반"},{id:50,x:.1429,y:1,type:"back",name:"진창",ring:"outer",next:[51],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:51,x:.2857,y:1,type:"normal",name:"",ring:"outer",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:.4286,y:1,type:"event",name:"행주산성",ring:"outer",next:[53],shortcut:null,type_ko:"역사 이벤트",event_id:"1-6",defense_bonus:2},{id:53,x:.5714,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[54],shortcut:null,type_ko:"워프 문"},{id:54,x:.7143,y:1,type:"normal",name:"",ring:"outer",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.8571,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:56,x:.8571,y:.8571,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:57,x:.7143,y:.7143,type:"normal",name:"",ring:"spoke0",next:[56],shortcut:null,type_ko:"일반"},{id:58,x:.5714,y:.5714,type:"normal",name:"",ring:"spoke0",next:[57],shortcut:null,type_ko:"일반"},{id:59,x:.4286,y:.4286,type:"treasure",name:"",ring:"spoke0",next:[58],shortcut:null,type_ko:"보물상자"},{id:60,x:.2857,y:.2857,type:"normal",name:"",ring:"spoke0",next:[59],shortcut:null,type_ko:"일반"},{id:61,x:.1429,y:.1429,type:"normal",name:"",ring:"spoke0",next:[60],shortcut:null,type_ko:"일반"},{id:62,x:.8571,y:-.8571,type:"normal",name:"",ring:"spoke1",next:[63],shortcut:null,type_ko:"일반"},{id:63,x:.7143,y:-.7143,type:"normal",name:"",ring:"spoke1",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:.5714,y:-.5714,type:"normal",name:"",ring:"spoke1",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:.4286,y:-.4286,type:"warp",name:"봉수대 5",ring:"spoke1",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:.2857,y:-.2857,type:"normal",name:"",ring:"spoke1",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:.1429,y:-.1429,type:"normal",name:"",ring:"spoke1",next:[80],shortcut:null,type_ko:"일반"},{id:68,x:-.8571,y:-.8571,type:"normal",name:"",ring:"spoke2",next:[69],shortcut:null,type_ko:"일반"},{id:69,x:-.7143,y:-.7143,type:"normal",name:"",ring:"spoke2",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:-.5714,y:-.5714,type:"normal",name:"",ring:"spoke2",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:-.4286,y:-.4286,type:"card",name:"",ring:"spoke2",next:[72],shortcut:null,type_ko:"카드"},{id:72,x:-.2857,y:-.2857,type:"normal",name:"",ring:"spoke2",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:-.1429,y:-.1429,type:"normal",name:"",ring:"spoke2",next:[80],shortcut:null,type_ko:"일반"},{id:74,x:-.8571,y:.8571,type:"normal",name:"",ring:"spoke3",next:[75],shortcut:null,type_ko:"일반"},{id:75,x:-.7143,y:.7143,type:"normal",name:"",ring:"spoke3",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5714,y:.5714,type:"normal",name:"",ring:"spoke3",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.4286,y:.4286,type:"warp",name:"봉수대 6",ring:"spoke3",next:[78],shortcut:null,type_ko:"워프 문"},{id:78,x:-.2857,y:.2857,type:"normal",name:"",ring:"spoke3",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:-.1429,y:.1429,type:"normal",name:"",ring:"spoke3",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[61],shortcut:null,type_ko:"중앙 결전"},{id:81,x:.8,y:0,type:"normal",name:"",ring:"spoke0.5",next:[82],shortcut:null,type_ko:"일반"},{id:82,x:.6,y:0,type:"normal",name:"",ring:"spoke0.5",next:[83],shortcut:null,type_ko:"일반"},{id:83,x:.4,y:0,type:"back",name:"진창",ring:"spoke0.5",next:[84],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:84,x:.2,y:0,type:"normal",name:"",ring:"spoke0.5",next:[80],shortcut:null,type_ko:"일반"},{id:85,x:0,y:-.8,type:"normal",name:"",ring:"spoke1.5",next:[86],shortcut:null,type_ko:"일반"},{id:86,x:0,y:-.6,type:"normal",name:"",ring:"spoke1.5",next:[87],shortcut:null,type_ko:"일반"},{id:87,x:0,y:-.4,type:"normal",name:"",ring:"spoke1.5",next:[88],shortcut:null,type_ko:"일반"},{id:88,x:0,y:-.2,type:"normal",name:"",ring:"spoke1.5",next:[80],shortcut:null,type_ko:"일반"},{id:89,x:-.8,y:0,type:"normal",name:"",ring:"spoke2.5",next:[90],shortcut:null,type_ko:"일반"},{id:90,x:-.6,y:0,type:"normal",name:"",ring:"spoke2.5",next:[91],shortcut:null,type_ko:"일반"},{id:91,x:-.4,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[92],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:92,x:-.2,y:0,type:"normal",name:"",ring:"spoke2.5",next:[80],shortcut:null,type_ko:"일반"},{id:93,x:0,y:.8,type:"normal",name:"",ring:"spoke3.5",next:[94],shortcut:null,type_ko:"일반"},{id:94,x:0,y:.6,type:"normal",name:"",ring:"spoke3.5",next:[95],shortcut:null,type_ko:"일반"},{id:95,x:0,y:.4,type:"normal",name:"",ring:"spoke3.5",next:[96],shortcut:null,type_ko:"일반"},{id:96,x:0,y:.2,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:5};var Fg=`id,name,tier,role,move_dice,atk,def,int_min,int_max,stat_sum,nation,faction,release,motion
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
C14,세종대왕,전설,지능,2,2,2,4,5,8.5,조선,청룡,출시,붓`;function Un(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,die:i=>Math.floor(t()*i)+1,int:i=>Math.floor(t()*i),state:()=>e}}function Og(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var Tr=["일반","매직","레어","유니크","전설"];function SS(n){let e=n.replace(/^\uFEFF/,""),t=[],i=[],s="",r=!1;for(let l=0;l<e.length;l++){let c=e[l];r?c==='"'?e[l+1]==='"'?(s+='"',l++):r=!1:s+=c:c==='"'?r=!0:c===","?(i.push(s),s=""):c===`
`||c==="\r"?(c==="\r"&&e[l+1]===`
`&&l++,i.push(s),s="",i.some(u=>u!=="")&&t.push(i),i=[]):s+=c}i.push(s),i.some(l=>l!=="")&&t.push(i);let[o,...a]=t;return a.map(l=>Object.fromEntries(o.map((c,u)=>[c,l[u]??""])))}function Bg(n,e=!0){return SS(n).filter(t=>!e||t.release==="출시").map(t=>({id:t.id,name:t.name,tier:t.tier,role:t.role,move:Number(t.move_dice),atk:Number(t.atk),def:Number(t.def),intMin:Number(t.int_min),intMax:Number(t.int_max),statSum:Number(t.stat_sum),ability:t.ability,nation:t.nation,release:t.release,faction:t.faction||void 0,motion:t.motion||void 0}))}var sh=n=>`t${n}`,Bf=n=>n==="outer"?null:typeof n=="number"?n:Number(n.slice(1));function Hg(n,e="stop"){if(n.format!=="dice_of_history.map.v1")throw new Error(`map format: ${n.format}`);let t=new Map(n.cells.map(h=>[h.id,h])),i=n.start,s=[i],r=t.get(i).next[0];for(;r!==i;)s.push(r),r=t.get(r).next[0];s.push(i);let o=s.length-1;if(o!==n.sides*n.side_len)throw new Error(`outer length ${o} != ${n.sides}*${n.side_len}`);let a=new Map([["outer",s]]),l=new Set,c=new Map;s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;let y=[p];for(;y[y.length-1]!==n.center;)y.push(t.get(y[y.length-1]).next[0]);c.set(f,y.slice(0,-1))}),s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;if(2*f%n.side_len!==0||f===0)throw new Error(`shortcut must start at a corner or side middle (index ${f})`);let y=f/n.side_len,m=[p];for(;m[m.length-1]!==i;)m.push(t.get(m[m.length-1]).next[0]);let g=[...s.slice(0,f+1),...m],v=e==="stop"&&2*f<o?c.get(f+o/2):void 0;if(e==="always"||!v){a.set(y,g),g.length<s.length&&(e==="always"||2*f<=o)&&l.add(y);return}let T=[...s.slice(0,f+1),...c.get(f),n.center,...[...v].reverse(),...s.slice(f+o/2)];a.set(y,T),T.length<s.length&&l.add(y),g.length<T.length&&a.set(sh(y),g)});let u=new Set(n.cells.filter(h=>(h.defense_bonus??0)>=2).map(h=>h.id)),d=new Map;for(let h of n.warp?.gates??[]){let f=s.slice(0,-1).indexOf(h);if(f>=0)d.set(h,{route:"outer",idx:f});else{let p=v=>a.get(v).length-a.get(v).indexOf(h),y=[...a.keys()].filter(v=>typeof v=="number"&&a.get(v).includes(h));if(!y.length)throw new Error(`warp gate ${h} not on any route`);let m=e==="always"?y.slice(0,1):y.filter(v=>l.has(v)),g=(m.length?m:y).reduce((v,T)=>p(T)<p(v)?T:v);d.set(h,{route:g,idx:a.get(g).indexOf(h)})}}return{id:n.id,name:n.name,S:n.side_len,center:n.center,roundCap:n.round_cap,cells:t,routes:a,turn:l,fort:u,gatePos:d,gates:[...d.keys()]}}var ol=[{name:"삼도 수군",ids:["C21","C30"],kind:"martial",cond:"sea",dice:.2,intLo:1,intTop:0},{name:"안시성",ids:["C07","C18"],kind:"martial",cond:"fort",dice:.2,intLo:1,intTop:0},{name:"화랑의 맹세",ids:["C05","C29"],kind:"martial",cond:null,dice:.2,intLo:1,intTop:0},{name:"임진년의 바다와 땅",ids:["C21","C19"],kind:"martial",cond:"def",dice:.1,intLo:0,intTop:0},{name:"선덕의 장군",ids:["C10","C05"],kind:"intel",cond:null,dice:.1,intLo:1,intTop:0},{name:"세종의 정승",ids:["C14","C13"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"화포의 계보",ids:["C21","C11"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"거란을 막은 두 사람",ids:["C17","C20"],kind:"martial",cond:null,dice:.1,intLo:0,intTop:0},{name:"청야의 계보",ids:["C31","C26"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"바닷길",ids:["C25","C30"],kind:"martial",cond:"sea",dice:.1,intLo:0,intTop:0},{name:"나눔의 곳간",ids:["C23","C09"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1}],zg=["명량","한산도","살수","청해진"],Hf={enabled:!1,condStep:.05,cap:.2},Po={dice3up:0,intLo:0,intTop:0,partners:[]};function al(n){let e=new Set(n.map(t=>t.id));return ol.filter(t=>e.has(t.ids[0])&&e.has(t.ids[1]))}function fi(n,e,t,i,s=0){if(!i.enabled)return s?{...Po,dice3up:Math.min(i.cap,s)}:Po;let r=i.overrides??{},o=0,a="",l=0,c=0,u="";for(let h of al(n)){let f={dice:h.dice,intLo:h.intLo,intTop:h.intTop,...r[h.name]??{}};if(f.dice>0){let p=h.cond==="sea"&&t.sea||h.cond==="fort"&&t.fort&&e==="d"||h.cond==="def"&&e==="d",y=f.dice+(p?i.condStep:0);y>o&&(o=y,a=h.name)}f.intLo>l&&(l=Math.floor(f.intLo),u=h.name),f.intTop>c&&(c=f.intTop,u=u||h.name)}let d=[...new Set([a,u].filter(h=>h))];return{dice3up:Math.min(i.cap,s+o),intLo:l,intTop:c,partners:d}}function zf(n){let e=Math.min(n,.3333333323333333),t=[1/6-e/2,1/6-e/2,1/6+e/4,1/6+e/4,1/6+e/4,1/6+e/4],i=[];return t.reduce((s,r)=>(i.push(s+r),s+r),0),i}function Gf(n,e){let t=zf(e),i=n*t[5],s=1;for(;s<6&&i>t[s-1];)s++;return s}var Ar={move:"이동 전",battle:"전투 전",after:"결과 뒤"},Tt=(n,e,t,i,s={})=>({name:n,kind:e,when:t,text:i,...s}),Vf=[Tt("축지법","이동","move","주사위 대신 1~10칸을 무작위로 나아갑니다",{easy:!0,chase:!0}),Tt("역마","이동","move","주사위 대신 4칸 앞이나 뒤로 갑니다",{easy:!0,pick:"dir"}),Tt("천리 짚신","이동","move","2턴 동안 이동 +1",{easy:!0,chase:!0}),Tt("순풍","이동","move","이번 이동 주사위는 큰 눈만 나옵니다",{easy:!0,chase:!0}),Tt("길눈","이동","move","이번에는 지나가는 갈림길에서도 지름길로 꺾습니다",{chase:!0}),Tt("화친 서찰","이동","move","삼십육계 1장을 얻습니다"),Tt("새옹지마","이동","move","바로 앞 순위 파티와 자리를 바꿉니다. 3·4위일 때만 쓸 수 있습니다",{rare:!0,chase:!0}),Tt("함정","방해","move","지금 칸에 숨깁니다. 멈추는 파티는 누구든 6칸 뒤로",{easy:!0}),Tt("진흙탕","방해","move","상대 한 파티의 다음 이동 -2",{easy:!0,pick:"foe"}),Tt("헛소문","방해","move","나를 뺀 모두의 기세 -25%"),Tt("흉년","방해","move","1라운드 동안 모두 전투 주사위 -1개"),Tt("외적 침입","방해","move","고른 칸에 외적을 세웁니다",{off:"외적은 049에서 들어옵니다"}),Tt("도깨비 장난","방해","move","밟고 있는 칸을 꽝으로 바꿉니다"),Tt("소매치기","방해","move","상대 한 파티의 카드 1장을 무작위로 뺏습니다",{pick:"foe"}),Tt("함성","전투","battle","이번 전투 주사위 +1개",{easy:!0}),Tt("병법 베끼기","전투","battle","상대 주사위 개수의 절반을 더 굴립니다"),Tt("병법서","전투","battle","판이 끝날 때까지 지혜 합 +1. 한 판에 한 번"),Tt("홀수 부적","전투","battle","상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Tt("짝수 부적","전투","battle","상대 최종 점수가 짝수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Tt("홀수 도깨비","전투","battle","상대 주사위 합이 홀수면 절반이 됩니다",{rare:!0,secret:!0}),Tt("짝수 도깨비","전투","battle","상대 주사위 합이 짝수면 절반이 됩니다",{rare:!0,secret:!0}),Tt("모 아니면 도","전투","battle","내 주사위 합이 짝수면 1.5배, 홀수면 절반"),Tt("한 번 더","전투","battle","내 가장 낮은 주사위 1개를 다시 굴립니다"),Tt("방패막이","전투","battle","지면 밀리는 칸이 절반이 됩니다",{easy:!0}),Tt("구원병","전투","battle","순위에 따라 점수 +1~+3. 꼴찌가 +3",{chase:!0}),Tt("뒤바꾸기","결과","after","두 최종 점수를 맞바꿉니다",{rare:!0}),Tt("물귀신 작전","결과","after","이긴 쪽도 같은 칸만큼 밀려납니다"),Tt("다시 한 판","결과","after","진 전투를 없던 일로 하고 다시 싸웁니다",{easy:!0}),Tt("기세 북돋움","기세","move","내 파티 기세 +25%",{easy:!0}),Tt("큰 기세","기세","move","내 파티 기세 +50%",{rare:!0})],Ci=new Map(Vf.map(n=>[n.name,n])),At=Object.fromEntries([{id:"C29",name:"화랑의 기개",when:"after",text:"진 뒤에 씁니다. 다음에 공격할 때 주사위 +1개"},{id:"C30",name:"전라우수영",when:"battle",side:"d",text:"막을 때 주사위 +1개, 물길 칸이면 +2개"},{id:"C31",name:"청야 전술",when:"move",pick:"foe",text:"상대 한 파티의 다음 이동 -2"},{id:"C23",name:"구휼",when:"move",text:"곳간을 열어 카드 1장을 얻습니다"},{id:"C03",name:"결사대",when:"after",text:"진 뒤에 씁니다. 이긴 쪽도 같은 칸만큼 밀려납니다"},{id:"C18",name:"안시성",when:"battle",side:"d",text:"막을 때 주사위 +1개, 성 칸이면 +2개"},{id:"C17",name:"담판",when:"battle",text:"싸우지 않고 비깁니다. 아무도 밀려나지 않습니다"},{id:"C11",name:"진포의 불꽃",alt:"화통도감",when:"move",text:"지금 칸에 화약을 묻습니다. 멈추는 파티는 출발점으로"},{id:"C09",name:"광한전 백옥루",alt:"난설헌집",when:"move",text:"기세 25%가 남고, 다음 전투의 지혜 합 +2"},{id:"C25",name:"해상왕",when:"move",text:"주사위 대신 1~10칸을 무작위로 나아갑니다"},{id:"C05",name:"용화향도",when:"battle",text:"상대 주사위의 절반을 더 굴리고, 신라 위인이 둘 이상이면 지혜 합 +3"},{id:"C20",name:"귀주대첩",alt:"흥화진",when:"battle",text:"상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다"},{id:"C19",name:"행주대첩",when:"after",text:"진 전투를 없던 일로 하고 다시 싸웁니다"},{id:"C10",name:"첨성대",when:"move",text:"이번 이동 주사위는 큰 눈만 나옵니다"},{id:"C13",name:"네 말도 옳다",alt:"화친 서찰",when:"move",text:"삼십육계 1장을 얻습니다"},{id:"C26",name:"살수대첩",when:"battle",text:"상대 주사위 합이 짝수면 절반이 됩니다"},{id:"C07",name:"오도일섬",when:"battle",side:"a",text:"이번 차례와 다음 차례, 공격 주사위 +2개"},{id:"C21",name:"한산대첩",when:"after",text:"진 뒤에 씁니다. 두 최종 점수를 맞바꿉니다"},{id:"C14",name:"훈민정음",when:"battle",text:"이번 전투의 지혜 합 +5"}].map(n=>[n.id,n])),ll=n=>n.filter(e=>At[e.id]),Wf={skills:!1,cards:!1,ki:{lead:25,mind:15,tile:25,turn:0},cost:80,legend:100,start:3,max:5,dealBattle:!1,rare:.3,chase:[.4,2.5],relief:[1,3],safe:5,trap:6,easy:!1,ban:[],dolDice:.03,dolInt:.27},$f={...Wf,skills:!0,cards:!0,ki:{lead:35,mind:20,tile:25,turn:20}},Ys=()=>({dice:0,copy:0,reroll:0,gamble:0,halve:[],erase:[],wise:0,relief:0,shield:!1}),rh=(n,e)=>Math.abs(n)%2===1==(e==="odd");function Gg(n,e,t,i=0){let s=[];for(let o=0;o<n;o++)s.push(i>0?Gf(t.next(),i):t.die(6));let r=s;return e.mode==="keep"&&n>e.keep&&(r=[...s].sort((o,a)=>a-o).slice(0,e.keep)),{dice:s,kept:r,sum:r.reduce((o,a)=>o+a,0)}}function Vg(n,e,t=0,i=0){if(!t&&!i)return n.intMin+e.int(n.intMax-n.intMin+1);let s=Math.min(n.intMin+t,n.intMax),r=n.intMax-s+1;if(!i||r<=1)return s+e.int(r);let o=Math.min(1,1/r+i),a=e.next();return a<o?n.intMax:Math.min(n.intMax-1,s+Math.floor((a-o)/(1-o)*(r-1)))}function ln(n){return n.reduce((e,t)=>t.atk>e.atk?t:e)}function cn(n){return n.reduce((e,t)=>t.def>e.def?t:e)}function cl(n,e,t,i,s,r,o=Po){let a=e==="a"?ln(n):cn(n),l=e==="a"?a.atk:a.def,c=Gg(l,s,r,o.dice3up),u=n.filter(h=>h!==a).map(h=>({id:h.id,value:Vg(h,r,o.intLo,o.intTop)})),d=c.sum+u.reduce((h,f)=>h+f.value,0)+t+i;return{lead:a.id,stat:e==="a"?"atk":"def",statValue:l,roll:c,intRolls:u,terrain:t,comeback:i,bias:o,total:d}}function Xf(n){let{a:e,d:t}=n[n.length-1];return e.total===t.total?null:{rolls:n,attackerWins:e.total>t.total,diff:Math.ceil(Math.abs(e.total-t.total))}}function Wg(n,e,t,i,s,r,o,a=Po,l=Po){let c=[];for(let u=0;u<1e3;u++){let d=c.length===0,h=cl(n,"a",0,d?i:0,r,o,a),f=cl(e,"d",t,d?s:0,r,o,l);c.push({a:h,d:f});let p=Xf(c);if(p)return p}throw new Error("battle did not resolve")}function wS(n,e,t,i){if(!n.dol||n.role!=="지능")return{value:e};let s=t*n.dol,r=(n.intMax-n.intMin)/2;return s<=r?{value:i.next()<s/r?n.intMax:e}:i.next()<s-r?{value:n.intMax+1,open:1}:{value:n.intMax}}function oh(n,e,t,i,s=.27){let r={a:ln(n.men),d:cn(e.men)},o={a:n,d:e},a={a:r.a.atk,d:r.d.def},l=f=>Math.max(1,a[f]+o[f].boost.dice-o[f].less),c={a:l("a"),d:l("d")},u=f=>{let p=o[f],y=f==="a"?"d":"a",m=c[f]+p.boost.copy*Math.floor(c[y]/2),g=Gg(m,t,i,p.bias.dice3up),v=[];for(let w=0;w<p.boost.reroll;w++){let E=g.dice.indexOf(Math.min(...g.dice)),S=g.dice[E],x=p.bias.dice3up>0?Gf(i.next(),p.bias.dice3up):i.die(6);g.dice[E]=x,v.push({k:"reroll",i:E,from:S,to:x}),g.kept=t.mode==="keep"&&m>t.keep?[...g.dice].sort((_,P)=>P-_).slice(0,t.keep):g.dice,g.sum=g.kept.reduce((_,P)=>_+P,0)}let T=p.men.filter(w=>w!==r[f]).map(w=>({id:w.id,...wS(w,Vg(w,i,p.bias.intLo,p.bias.intTop),s,i)}));return{r:g,fx:v,intRolls:T}},d={a:u("a"),d:u("d")},h=f=>{let p=o[f],{r:y,fx:m,intRolls:g}=d[f],v=o[f==="a"?"d":"a"].boost,T=y.sum;for(let S=0;S<p.boost.gamble;S++){let x=rh(T,"even"),_=Math.ceil(x?T*1.5:T/2);m.push({k:"gamble",hit:x,from:T,to:_}),T=_}for(let S of v.halve){let x=rh(T,S),_=x?Math.ceil(T/2):T;m.push({k:"halve",p:S,hit:x,from:T,to:_}),T=_}let w=T,E=y.dice.map((S,x)=>x);T+=g.reduce((S,x)=>S+x.value,0)+p.boost.wise+p.boost.relief+p.terrain+p.token;for(let S of v.erase){let x=rh(T,S)&&E.length>0,_=x?E.pop():void 0,P=x?Math.max(0,T-y.dice[_]):T;m.push({k:"erase",p:S,hit:x,from:T,to:P,i:_}),T=P}return{lead:r[f].id,stat:f==="a"?"atk":"def",statValue:a[f],roll:y,intRolls:g,terrain:p.terrain,comeback:p.token,bias:p.bias,total:T,base:w,...m.length?{fx:m}:{},...p.boost.wise?{wise:p.boost.wise}:{},...p.boost.relief?{relief:p.boost.relief}:{}}};return{a:h("a"),d:h("d")}}var qg={start:0,max:0,earn:{evade:0,card:0},cards:!1,cardMax:5},qf={start:1,max:3,earn:{evade:.5,card:.3},cards:!1,cardMax:5},$g=(n,e)=>{let t=new Array(n.length+e.length-1).fill(0);return n.forEach((i,s)=>e.forEach((r,o)=>{t[s+o]+=i*r})),t};function Xg(n,e,t){let i=e==="a"?ln(n):cn(n),s=zf(t.dice3up),r=[0,...s.map((a,l)=>(a-(s[l-1]??0))/s[5])],o=[1];for(let a=0;a<(e==="a"?i.atk:i.def);a++)o=$g(o,r);for(let a of n)if(a!==i){let l=Math.min(a.intMin+t.intLo,a.intMax),c=a.intMax-l+1,u=c>1?Math.min(1,1/c+t.intTop):1;o=$g(o,Array.from({length:a.intMax+1},(d,h)=>h<l?0:h===a.intMax?u:(1-u)/(c-1)))}return o}function ES(n,e,t){let i=new Map,s=new Map,r=0,o=0;n.forEach((l,c)=>e.forEach((u,d)=>{let h=c-d-t,f=l*u;if(!f||!h)return;let p=Math.ceil(Math.abs(h)),y=h>0?s:i;y.set(p,(y.get(p)??0)+f),h>0?r+=f:o+=f}));let a=r+o||1;for(let l of[i,s])for(let[c,u]of l)l.set(c,u/a);return{win:r/a,lossA:i,lossD:s}}function Rr(n,e,t=1.5){let i=n.players[e.attacker].men,s=n.players[e.defender].men,r=n.rules,o=n.isFort(e.node),a=n.isSea(e.node),l=ES(Xg(i,"a",fi(i,"a",{fort:!1,sea:a},r.partner)),Xg(s,"d",fi(s,"d",{fort:o,sea:a},r.partner)),e.terrain);if((e.side==="a"?l.win:1-l.win)>=.5)return!1;let u=e.side==="a"?e.hit-1:n.players[e.defender].idx,d=0;for(let[h,f]of e.side==="a"?l.lossA:l.lossD)d+=f*(r.pushCap?Math.min(u,h,r.pushCap):h>=r.resetAt?u:Math.min(u,h));return d>=t}var ah={aim:2,push:.37-1/3,perfect:.4-1/3,edge:.06,mid:.3,period:1400,tap:220,aiPerfect:.12,aiLeast:.07},Xt="mid";function Yg(n,e){if(!(n>e.tap))return{at:.5,zone:Xt};let t=((n-e.tap)/e.period+.25)%1,i=t<.5?t*2:2-t*2;return{at:i,zone:i<=e.edge?"low!":i>=1-e.edge?"high!":Math.abs(i-.5)<=e.mid/2?Xt:i<.5?"low":"high"}}function lh(n,e,t){return e===Xt?[]:Array.from({length:t.aim},(i,s)=>(e.startsWith("high")?n-t.aim:0)+s+1)}function Zg(n,e,t){let i=e===Xt?0:e.endsWith("!")?t.perfect:t.push,s=lh(n,e,t);return Array.from({length:n},(r,o)=>1/n+(s.includes(o+1)?i/t.aim:-i/(n-t.aim)))}function Qg(n,e,t,i){if(e===Xt)return i.die(n);let s=i.next(),r=Zg(n,e,t);for(let o=0;o<n-1;o++)if(s-=r[o],s<0)return o+1;return n}function Lo(n,e,t,i){let s=[0,...Zg(n,t,i)],r=[1];for(let o=0;o<e;o++){let a=Array.from({length:r.length+n},()=>0);r.forEach((l,c)=>s.forEach((u,d)=>{a[c+d]+=l*u})),r=a}return r}function Cr(n,e,t){let i=n.route(e),s=t?1:n.moveDice(e),r=t?0:n.stepPlus(e),o=t??Math.max(1,(s===1?n.rules.moveFaces:s*n.rules.move2Faces)+r),a=Math.max(1,s+r),l=[];for(let c=1;c<=o&&e.idx+c<i.length;c++){let u=e.idx+c,d=i[u],h=u===i.length-1,f=h?null:n.occupant(e.index,d),p=n.board.cells.get(d).type,y=h?"goal":f!==null?"foe":n.turnsAt(e,u)!==null?d===n.board.center?"center":"shortcut":n.blank.has(d)?"plain":n.rules.warps&&n.board.gatePos.has(d)?"warp":p==="treasure"||p==="fwd"||p==="back"?p:"plain",m=h||f!==null;if((m||c>=a)&&l.push({node:d,idx:u,steps:Math.max(s,c-r),atLeast:m,kind:y,foe:f}),m)break}return l}var TS=n=>n.reduce((e,t)=>e+t,0)/n.length;function AS(n,e,t){let i=n.remaining(e);if(t.kind==="goal")return i+12;let s=t.idx-e.idx;if(t.foe!==null){let o=n.players[t.foe],a=ln(e.men),l=cn(o.men),c=(f,p)=>f.filter(y=>y!==p).reduce((y,m)=>y+(m.intMin+m.intMax)/2,0),u=a.atk*3.5+c(e.men,a)-l.def*3.5-c(o.men,l)-(n.isFort(t.node)?n.rules.combat.fortBonus:n.rules.combat.plainBonus),d=1/(1+Math.exp(-u/2.6)),h=4;return d*(s+h)+(1-d)*(s-1-h)}let r=n.turnsAt(e,t.idx);return r!==null?i-(n.board.routes.get(r).length-1-t.idx):t.kind==="warp"?i-TS([...n.board.gatePos].filter(([o])=>o!==t.node).map(([,o])=>n.board.routes.get(o.route).length-1-o.idx)):t.kind==="fwd"||t.kind==="back"?s+(n.board.cells.get(t.node).step??0):s}function Yf(n,e,t){let i=Cr(n,e),s=n.moveDice(e),r=Lo(s===1?n.rules.moveFaces:n.rules.move2Faces,s,t,n.rules.gauge);return ul(n,e,i,r,n.stepPlus(e))}function ul(n,e,t,i,s=0){let r=t[t.length-1],o=0;return i.forEach((a,l)=>{a>0&&l>0&&(o+=a*AS(n,e,t.find(c=>c.idx===e.idx+Math.max(1,l+s))??r))}),o}function Kg(n,e,t,i=n.rules.gauge.aiPerfect,s=n.rules.gauge.aiLeast){if(!n.gaugeOpen(e))return Xt;let r=Yf(n,e,Xt),o=Yf(n,e,"low")-r,a=Yf(n,e,"high")-r;if(Math.max(o,a)<s)return Xt;let l=a>=o?"high":"low";return t.next()<i?`${l}!`:l}var hl={combat:{mode:"count",keep:3,fortBonus:2,plainBonus:0},moveFaces:6,move2Faces:5,resetAt:7,pushCap:0,comeback:0,winContinue:!1,warps:!0,extraRoll:!1,bountyGp:0,bountyGauge:0,showdown:!1,showdownAdv:2,warpBattle:!1,defendAdvance:0,chainMax:4,rollGauge:!1,gauge:ah,evade:qg,power:Wf,partner:Hf},Jg={...hl,showdown:!0,warpBattle:!0,bountyGp:10,bountyGauge:20},RS={...hl,combat:{mode:"keep",keep:3,fortBonus:2,plainBonus:1},pushCap:4,comeback:1},jg={...Jg,partner:{...Hf,enabled:!0}},e1={...jg,defendAdvance:1,chainMax:4,rollGauge:!0,evade:qf},Zf={...e1,evade:{...qf,cards:!0},power:$f},CS={...Zf,evade:{...Zf.evade,onlyEmpty:!0},power:{...$f,dealBattle:!0}},dl={b016:{label:"",rules:Jg},current:{label:"",rules:hl},v2:{label:"",rules:RS},p021:{label:"",rules:jg},p047:{label:"",rules:e1},p048:{label:"",rules:Zf},p047e:{label:"",rules:CS}};function t1(n,e={}){return{...n,...e,combat:{...n.combat,...e.combat??{}},gauge:{...n.gauge,...e.gauge??{}},evade:{...n.evade,...e.evade??{}},power:{...n.power,...e.power??{}},partner:{...n.partner,...e.partner??{}}}}var n1=60,r1=n=>({...n,halve:[...n.halve],erase:[...n.erase]});function i1(n,e,t,i,s){let r=r1(n),o=t.players.length-1;switch(e){case"함성":r.dice++;break;case"병법 베끼기":r.copy++;break;case"병법서":r.wise++;break;case"홀수 부적":case"C20":r.erase.push("odd");break;case"짝수 부적":r.erase.push("even");break;case"홀수 도깨비":r.halve.push("odd");break;case"짝수 도깨비":case"C26":r.halve.push("even");break;case"모 아니면 도":r.gamble++;break;case"한 번 더":r.reroll++;break;case"방패막이":r.shield=!0;break;case"구원병":r.relief+=Math.round(1+2*(t.rank(i)-1)/Math.max(1,o));break;case"C30":r.dice+=t.isSea(s.node)?2:1;break;case"C18":r.dice+=t.isFort(s.node)?2:1;break;case"C05":r.copy++,i.men.filter(a=>a.nation==="신라").length>=2&&(r.wise+=3);break;case"C07":r.dice+=2;break;case"C14":r.wise+=5;break}return r}function Qf(n,e,t){let i=n.players[e.attacker],s=n.players[e.defender],r=n.rules,o=n.standing(i,"a",s),a=n.standing(s,"d",i),l=n.isSea(e.node),c=n.isFort(e.node),u=Un(18593+n.round*131+e.node*7),d=e.side==="a",h=n.famine>0?1:0,f=w=>({...r1(t),dice:t.dice+w.dice,wise:t.wise+w.wise}),p={men:i.men,terrain:0,token:i.token,bias:fi(i.men,"a",{fort:!1,sea:l},r.partner),boost:d?f(o):o,less:h},y={men:s.men,terrain:e.terrain,token:s.token,bias:fi(s.men,"d",{fort:c,sea:l},r.partner),boost:d?a:f(a),less:h},m=(w,E)=>E>=r.resetAt?w:Math.min(w,E),g=e.hit-1,v=s.idx,T=0;for(let w=0;w<n1;w++){let E=oh(p,y,r.combat,u,r.power.dolInt),S=E.a.total-E.d.total;if(!S)continue;let x=S>0===d,_=Math.abs(S);T+=x?2+Math.min(8,m(d?v:g,_))/2:-m(d?g:v,t.shield?Math.ceil(_/2):_)}return T/n1}var s1=(n,e,t)=>n.players.some(i=>{if(i===e||i.idx===0&&e.idx>t)return!1;let s=n.route(i).indexOf(n.nodeOf(e));return s>i.idx&&s-i.idx<=t}),PS=(n,e,t)=>t.reduce((i,s)=>n.remaining(n.players[s])<n.remaining(n.players[i])?s:i);function LS(n,e){let t=n.players[e.player],i=n.rules,s=n.moveDice(t),r=s===1?i.moveFaces:i.move2Faces,o=n.stepPlus(t),a=Cr(n,t),l=E=>ul(n,t,a,E,o),c=Lo(r,s,Xt,i.gauge),u=l(c),d=Math.floor(r/2),h=Array.from({length:r+1},(E,S)=>S>r-d?1/d:0),f=h;s===2&&(f=new Array(2*r+1).fill(0),h.forEach((E,S)=>h.forEach((x,_)=>{f[S+_]+=E*x})));let p=Cr(n,t,10),y=ul(n,t,p,Array.from({length:11},(E,S)=>S?.1:0),o),m=E=>kS.has(E)&&t.men.some(S=>IS.has(S.id))&&t.gauge<100,g=E=>ul(n,t,Cr(n,t,4),Array.from({length:5},(S,x)=>+(x===E)),0),v=[];for(let E of[...e.cards,...e.skills]){let S=e.skills.includes(E),x=(_,P={})=>v.push([_,S?{skill:E,foe:P.foe}:{card:E,...P}]);if(!(S&&m(E)))switch(E){case"축지법":case"C25":x(y-u-.8);break;case"역마":x(g(4)-u-.6,{dir:1});break;case"천리 짚신":x(1);break;case"순풍":case"C10":x(l(f)-u-.4);break;case"길눈":{let _=p.filter(P=>P.steps<6&&(P.kind==="shortcut"||P.kind==="center"));x(_.length?2:-1);break}case"화친 서찰":case"C13":x(t.evade<2?1:.1);break;case"새옹지마":x(n.remaining(t)-n.remaining(n.tradeWith(t))-2);break;case"함정":case"C11":x(s1(n,t,6)?2:-1);break;case"진흙탕":case"C31":{let _=PS(n,t,e.foes[E]);x(n.remaining(n.players[_])<n.remaining(t)||n.remaining(n.players[_])<14?1.5:.2,{foe:_});break}case"헛소문":x(n.players.reduce((_,P)=>_+(P===t?0:Math.min(25,P.gauge)),0)>=50?1.5:-1);break;case"흉년":{let _=P=>ln(P.men).atk+cn(P.men).def;x(_(t)*(n.players.length-1)<n.players.reduce((P,R)=>P+(R===t?0:_(R)),0)?1:-1);break}case"도깨비 장난":{let _=n.board.cells.get(n.nodeOf(t));x(["treasure","card","warp","fortress","fwd"].includes(_.type)&&s1(n,t,8)?1:-1);break}case"소매치기":x(1.5,{foe:e.foes[E].reduce((_,P)=>n.players[P].hand.length>n.players[_].hand.length?P:_)});break;case"기세 북돋움":x(t.gauge<=80?1:.1);break;case"큰 기세":x(t.gauge<=60?1.5:.1);break;case"C23":case"C09":x(1);break}}let[T,w]=v.sort((E,S)=>S[0]-E[0])[0]??[0,null];return T>=.6?w:null}var IS=new Set(["C21","C14","C07","C05","C26","C19","C03","C20","C17"]),kS=new Set(["C31","C23","C13","C09","C11"]);function DS(n,e){let t=n.players[e.player],i=Ys(),s=Qf(n,e,i),r=null,o=0;for(let a of e.cards){let l=a==="병법서"?1.2:Qf(n,e,i1(i,a,n,t,e))-s-.7;l>o&&(o=l,r={card:a})}for(let a of e.skills){let l=(a==="C17"?-s-.5:Qf(n,e,i1(i,a,n,t,e))-s-.9)+(a==="C07"?.5:0);l>o&&(o=l,r={skill:a})}return e.evade&&s+o<0&&Rr(n,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:r}function NS(n,e){let t=e.side==="a"?e.hit-1:n.players[e.defender].idx,i=e.diff,s=i>=n.rules.resetAt?t:Math.min(t,i);for(let r of["C21","C19","C03","C29"])if(e.skills.includes(r)&&s>=(r==="C29"?0:r==="C03"?3:2))return{skill:r};for(let r of["뒤바꾸기","다시 한 판","물귀신 작전"])if(e.cards.includes(r)&&s>=(r==="물귀신 작전"?3:2))return{card:r};return null}function ch(n,e){return n.players[e.player].level==="easy"?US(n,e):!e.cards.length&&!e.skills.length&&!e.evade?null:e.when==="move"?LS(n,e):e.when==="battle"?DS(n,e):NS(n,e)}function US(n,e){let t=Un(n.rngState()^n.round*977+e.player*31+e.when.length),i=[...e.cards.map(s=>({card:s,foe:e.foes[s]?.[0]})),...e.skills.map(s=>({skill:s,foe:e.foes[s]?.[0]}))];return i.length&&t.next()<.35?i[t.int(i.length)]:e.evade&&Rr(n,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:null}var uh=class{constructor(e,t,i,s=hl){re(this,"board");re(this,"rules");re(this,"seed");re(this,"players");re(this,"order");re(this,"roundCap");re(this,"round",1);re(this,"turnPos",0);re(this,"winner",null);re(this,"endedBy",null);re(this,"battles",0);re(this,"rng");re(this,"spoils");re(this,"chain",0);re(this,"traps",new Map);re(this,"blank",new Set);re(this,"famine",0);if(t.length<2)throw new Error("need 2+ players");for(let o of t)if(o.men.length<1||o.men.length>3)throw new Error("party must be 1~3 men");this.board=e,this.rules=s,this.seed=i>>>0,this.rng=Un(this.seed),this.spoils=Un(this.seed^918553724),this.players=t.map((o,a)=>({...o,men:[...o.men],index:a,route:"outer",idx:0,token:0,gp:0,gauge:0,fate:null,evade:s.evade.start,cards:0,hand:[],book:!1,muse:0,pluck:0,might:{dice:0,turns:0},shoes:0,mud:0,eye:!1}));let r=t.map((o,a)=>a);for(let o=r.length-1;o>0;o--){let a=this.rng.int(o+1);[r[o],r[a]]=[r[a],r[o]]}if(this.order=r,s.power.cards)for(let o of this.players){for(let a=0;a<s.power.start;a++)this.draw(o,void 0,s.power.dealBattle);s.power.skills&&!ll(o.men).length&&this.draw(o)}this.roundCap=s.roundCap??e.roundCap??15}get over(){return this.winner!==null}get current(){return this.order[this.turnPos]}route(e){return this.board.routes.get(e.route)}nodeOf(e){return this.route(e)[e.idx]}remaining(e){return this.route(e).length-1-e.idx}moveDice(e){return Math.min(...e.men.map(t=>t.move))}playTurn(e=Xt,t=(s,r)=>Rr(s,r),i=ch){let s=this.turnSteps(e,[]),r=s.next();for(;!r.done;)r=s.next("kind"in r.value?i(this,r.value):t(this,r.value));return r.value}*turnSteps(e,t){if(this.over)throw new Error("game over");let i=this.current,s=this.round;yield*this.turn(i,t,e);let r=this.players[i];return r.might.turns>0&&r.might.turns--,r.shoes>0&&r.shoes--,this.famine>0&&this.famine--,this.over||(this.turnPos++,this.turnPos>=this.order.length&&(this.turnPos=0,this.round++,this.round>this.roundCap&&this.capEnd(t))),{player:i,round:s,events:t}}playToEnd(){let e=[];for(;!this.over;)e.push(...this.playTurn().events);return e}gaugeOpen(e){return this.rules.rollGauge&&e.fate===null}rollMove(e,t){let i=this.moveDice(e)===1?1:2,s=i===1?this.rules.moveFaces:this.rules.move2Faces,r=e.fate,o=Math.floor(s/2);return e.fate=null,Array.from({length:i},()=>r?this.rng.die(o)+(r==="high"?s-o:0):Qg(s,t,this.rules.gauge,this.rng))}*turn(e,t,i){this.chain=0;let s=this.rules.power.skills||this.rules.power.cards?yield*this.prelude(e,t,i):{zone:i};(yield*this.moveOnce(e,t,s.zone,s.stride))&&this.rules.extraRoll&&!this.over&&(t.push({t:"extraRoll",player:e}),yield*this.moveOnce(e,t))}occupant(e,t){for(let i of this.players)if(i.index!==e&&i.idx>0&&this.nodeOf(i)===t)return i.index;return null}*moveOnce(e,t,i=Xt,s){let r=this.players[e];if(s&&s.steps<0)return yield*this.backUp(e,s,t);let o=!s&&this.gaugeOpen(r)?i:Xt,a=s?[]:this.rollMove(r,o),l=s?.by==="역마"?0:this.stepPlus(r),c=Math.max(1,(s?.steps??a.reduce((v,T)=>v+T,0))+l);s?.by!=="역마"&&(r.mud=0);let u=r.idx,d=!1;if(r.eye)for(let v=u+1;v<Math.min(u+c,this.route(r).length-1);v++){let T=this.turnAt(r.route,v);T!==null&&this.board.routes.get(T).length<this.route(r).length&&(r.route=T,d=!0)}r.eye=!1;let h=this.route(r),f=h.length-1,p=h[u],y={...l?{plus:l}:{},...s?{by:s.by}:{},...d?{eye:d}:{}},m=Math.min(u+c,f),g=new Map;this.players.forEach((v,T)=>{if(T!==e&&v.idx>0){let w=this.nodeOf(v);g.has(w)||g.set(w,T)}});for(let v=u+1;v<=Math.min(m,f-1);v++){let T=g.get(h[v]);if(T!==void 0)return t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,v+1),zone:o,...y}),yield*this.battle(e,T,v,m,"path",t)}return r.idx=m,t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,m+1),zone:o,...y}),yield*this.arrive(e,t)}*arrive(e,t,i=!1){let s=this.players[e],r=this.nodeOf(s),o=!this.rules.defendAdvance||this.chain<this.rules.chainMax;if(this.remaining(s)<=0)return this.finish(e,t),!1;if(this.springTrap(s,r,t))return!1;this.tile(s,r,t);let a=this.board.cells.get(r).step??0;if(a&&!i&&!this.blank.has(r))return yield*this.slide(e,a,t);let l=this.board.gatePos;if(this.rules.warps&&l.has(r)&&!this.blank.has(r)){let c=this.board.gates.filter(h=>h!==r),u=c[this.rng.int(c.length)],d=l.get(u);if(s.route=d.route,s.idx=d.idx,t.push({t:"warp",player:e,from:r,to:u}),this.rules.warpBattle&&o){let h=this.occupant(e,u);if(h!==null)return yield*this.battle(e,h,s.idx,null,"warp",t)}}if(this.corner(s,t),this.rules.showdown&&o&&s.route!=="outer"){let u=this.route(s).indexOf(this.board.center);if(u>s.idx){let d=this.occupant(e,this.board.center);if(d!==null)return yield*this.battle(e,d,u,null,"showdown",t)}}return!1}*slide(e,t,i){let s=this.players[e],r=this.route(s),o=s.idx,a=Math.max(1,Math.min(r.length-2,o+t)),l=this.board.cells.get(r[o]).place,c=this.occupant(e,r[a]);return a===o||c!==null&&this.chain>=this.rules.chainMax?!1:(i.push({t:"slide",player:e,from:r[o],to:r[a],path:a>o?r.slice(o+1,a+1):r.slice(a,o).reverse(),steps:a-o,...l?{place:l}:{}}),s.idx=a,this.reroute(s),c!==null?yield*this.battle(e,c,a,null,"slide",i):yield*this.arrive(e,i,!0))}*battle(e,t,i,s,r,o){let a=this.players[e],l=this.players[t],c=this.route(a),u=c.length-1,d=c[i],h=this.rules,f=h.combat,p=this.isFort(d)?f.fortBonus:f.plainBonus,y=h.power.skills||h.power.cards,m={a:Ys(),d:Ys()},g={attacker:e,defender:t,node:d,hit:i,terrain:p,cause:r};if(y){let G=yield*this.muster(g,m,o);if(G)return yield*this.slip(G.side,e,t,i,s,r,o,G.truce)}else{let G=yield*this.offer(g,!1);if(G)return yield*this.slip(G,e,t,i,s,r,o)}let v=!1;if(h.bountyGp||h.bountyGauge){let G=this.players.map(te=>this.remaining(te));v=G.every((te,F)=>F===t||G[t]<te)}let T=this.isFort(d),w=this.isSea(d),E=fi(a.men,"a",{fort:!1,sea:w},h.partner,this.dolBias(a.men,"a")),S=fi(l.men,"d",{fort:T,sea:w},h.partner,this.dolBias(l.men,"d")),x={a:this.standing(a,"a",l),d:this.standing(l,"d",a)},_={a:{card:!1,skill:!1},d:{card:!1,skill:!1}};y&&(a.muse=l.muse=a.pluck=0);let P=[],R=null,U={a:!1,d:!1},B=!1,k=Math.min(this.route(a).length-1-i,this.remaining(l));for(;!R;){if(P.length>=1e3)throw new Error("battle did not resolve");let G=this.famine>0?1:0,{a:te,d:F}=y?oh({men:a.men,terrain:0,token:a.token,bias:E,boost:o1(x.a,m.a),less:G},{men:l.men,terrain:p,token:l.token,bias:S,boost:o1(x.d,m.d),less:G},f,this.rng,h.power.dolInt):{a:cl(a.men,"a",0,a.token,f,this.rng,E),d:cl(l.men,"d",p,l.token,f,this.rng,S)};if(a.token=0,l.token=0,P.push({a:te,d:F}),R=Xf(P),R&&y){o.push({t:"clash",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain+1,left:k,again:B});let le=yield*this.aftermath(g,R,U,_,o);if(!le){R=null,P=[],B=!0,U={a:!1,d:!1},m.a=Ys(),m.d=Ys();continue}R=le}if(R||r==="showdown"||!(a.evade||l.evade))continue;o.push({t:"tie",attacker:e,defender:t,node:d,score:te.total});let Y=yield*this.offer(g,!0);if(Y)return yield*this.slip(Y,e,t,i,s,r,o)}this.battles++,this.chain++;let I=R.attackerWins?"d":"a",O=m[I].shield,q=O?Math.ceil(R.diff/2):R.diff,z=U[I];if(o.push({t:"battle",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain,left:k,...O?{cells:q}:{},...z?{grudge:!0}:{}}),this.loot(R.attackerWins?a:l,o),h.power.skills)for(let G of[a,l])this.stir(G,h.power.ki.lead+h.power.ki.mind*(G.men.length-1),"battle",o);let ee=h.comeback;if(z){a.idx=R.attackerWins?i:i-1;let[G,te]=R.attackerWins?[a,l]:[l,a];return this.push(te,q,o),this.push(G,q,o,!0),ee&&(te.token=ee),R.attackerWins}if(R.attackerWins){if(v&&(a.gp+=h.bountyGp,h.power.skills?this.stir(a,h.bountyGauge,"bounty",o):a.gauge+=h.bountyGauge,o.push({t:"bounty",player:e,target:t,gp:h.bountyGp,gauge:h.bountyGauge})),h.winContinue&&s!==null){if(a.idx=s,this.push(l,q,o),s>=u)return this.finish(e,o),!0}else a.idx=i,this.push(l,q,o);if(ee&&(l.token=ee),this.corner(a,o),h.showdown&&d===this.board.center&&h.showdownAdv){let G=this.nodeOf(a);if(a.idx=Math.min(a.idx+h.showdownAdv,this.route(a).length-1),o.push({t:"showdownWin",player:e,from:G,to:this.nodeOf(a)}),this.remaining(a)<=0)return this.finish(e,o),!0;this.corner(a,o)}return!0}return a.idx=i-1,this.push(a,q,o),ee&&(a.token=ee),h.defendAdvance&&(yield*this.advance(t,h.defendAdvance,o)),!1}*offer(e,t){if(e.cause==="showdown")return null;for(let i of["d","a"]){let s=i==="d"?e.defender:e.attacker;if(this.players[s].evade>0&&(yield{...e,player:s,side:i,tie:t})===!0)return this.players[s].evade--,i}return null}*slip(e,t,i,s,r,o,a,l=!1){let c=this.players[t],u=this.route(c),d=u.length-1,h={t:"evade",...l?{truce:l}:{},player:e==="a"?t:i,side:e,attacker:t,defender:i,node:u[s]};if(e==="a"||l){let p=o==="path"&&c.idx!==s-1;return c.idx=s-1,a.push({...h,path:[u[s-1]],to:u[s-1]}),p?yield*this.arrive(t,a):((o==="warp"||o==="card"||o==="slide")&&this.corner(c,a),!1)}let f=Math.min(d,Math.max(r??0,s+1));for(let p=s+1;p<=Math.min(f,d-1);p++){let y=this.occupant(t,u[p]);if(y!==null)return a.push({...h,path:u.slice(s+1,p+1),to:u[p]}),yield*this.battle(t,y,p,f,"path",a)}return c.idx=f,a.push({...h,path:u.slice(s+1,f+1),to:u[f]}),yield*this.arrive(t,a)}loot(e,t){let i=this.rules.evade;if(!i.max)return;let s=this.spoils.next(),r=i.onlyEmpty?e.evade===0:e.evade<i.max,o=i.cards&&e.cards<i.cardMax,a=s<i.earn.evade?"evade":s<i.earn.evade+i.earn.card&&i.cards?"card":null;a==="evade"&&!r?a=o?"card":null:a==="card"&&!o&&(a=r?"evade":null);let l=null;a==="evade"?e.evade++:a==="card"&&(this.rules.power.cards?l=this.draw(e):e.cards++),t.push({t:"loot",player:e.index,kind:a,...l?{card:l}:{}})}*advance(e,t,i){let s=this.players[e],r=this.nodeOf(s);for(let o=0;o<t&&this.remaining(s)>0;o++){let a=this.route(s)[s.idx+1],l=this.remaining(s)>1?this.occupant(e,a):null;if(l===null){s.idx++;continue}if(this.chain<this.rules.chainMax){o&&i.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.battle(e,l,s.idx+1,null,"advance",i);return}break}this.nodeOf(s)===r&&this.remaining(s)>0||(i.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.arrive(e,i))}shortcutsAhead(e,t=this.moveDice(e)===1?this.rules.moveFaces:2*this.rules.move2Faces){let i=this.route(e),s=[];for(let r=e.idx+1;r<=Math.min(e.idx+t,i.length-2);r++)this.turnAt(e.route,r)&&s.push(i[r]);return s}turnsAt(e,t){return this.turnAt(e.route,t)}turnAt(e,t){let i=this.board;return this.blank.size&&this.blank.has(i.routes.get(e)[t])?null:e==="outer"?t>0&&2*t%i.S===0&&i.turn.has(t/i.S)?t/i.S:null:typeof e=="number"&&i.routes.has(sh(e))&&i.routes.get(e)[t]===i.center?sh(e):null}push(e,t,i,s=!1){let r=this.nodeOf(e),o=this.rules,a=!1;o.pushCap?e.idx=Math.max(0,e.idx-Math.min(t,o.pushCap)):t>=o.resetAt&&!s?(e.idx=0,a=!0):e.idx=Math.max(0,e.idx-t),this.reroute(e),i.push({t:"push",player:e.index,from:r,to:this.nodeOf(e),steps:t,reset:a})}reroute(e){if(e.idx===0)e.route="outer";else if(e.route!=="outer"){let t=Bf(e.route);e.idx<t*this.board.S?e.route="outer":e.route!==t&&e.idx<this.board.routes.get(t).indexOf(this.board.center)&&(e.route=t)}}corner(e,t){let i=this.turnAt(e.route,e.idx);i!==null&&(e.route=i,t.push({t:"shortcut",player:e.index,node:this.nodeOf(e)}))}isFort(e){return this.board.fort.has(e)&&!this.blank.has(e)}isSea(e){return zg.includes(this.board.cells.get(e)?.name??"")&&!this.blank.has(e)}stepPlus(e){return(e.shoes>0?1:0)-e.mud}rank(e){let t=this.remaining(e);return 1+this.players.filter(i=>this.remaining(i)<t).length}tradeWith(e){let t=this.remaining(e);if(this.players.length<4||this.rank(e)<3)return null;let i=Math.max(...this.players.map(r=>this.remaining(r)).filter(r=>r<t)),s=this.players.find(r=>this.remaining(r)===i);return i>this.rules.power.safe?s:null}canBack(e){return e.idx>4}costOf(e){return this.players.some(t=>t.men.some(i=>i.id===e&&i.tier==="전설"))?this.rules.power.legend:this.rules.power.cost}lerpRank(e,[t,i]){return t+(i-t)*(this.rank(e)-1)/Math.max(1,this.players.length-1)}draw(e,t,i=!1){let s=this.rules.power;if(e.hand.length>=s.max)return null;if(!t){let r=s.skills&&ll(e.men).length>0,o=this.lerpRank(e,s.chase),a=Vf.filter(d=>!d.off&&!s.ban.includes(d.name)&&(!s.easy||d.easy)&&(r||d.kind!=="기세")&&!(d.name==="새옹지마"&&this.players.length<4)&&!(d.name==="병법서"&&(e.book||e.hand.includes(d.name)))&&!(i&&(d.when==="move"||e.hand.includes(d.name)))),l=a.map(d=>(d.rare?s.rare:1)*(d.chase?o:1));if(!a.length)return null;let c=this.spoils.next()*l.reduce((d,h)=>d+h,0),u=0;for(;u<a.length-1&&(c-=l[u])>=0;)u++;t=a[u].name}return e.hand.push(t),e.cards=e.hand.length,t}drop(e,t){let i=e.hand.indexOf(t);if(i<0)throw new Error(`no card: ${t}`);e.hand.splice(i,1),e.cards=e.hand.length}stir(e,t,i,s){if(!ll(e.men).length)return;let r=e.gauge;e.gauge=Math.min(100,Math.max(0,r+t)),e.gauge!==r&&s.push({t:"ki",player:e.index,from:r,to:e.gauge,why:i})}dolBias(e,t){let i=t==="a"?ln(e):cn(e);return i.dol&&i.role!=="지능"?this.rules.power.dolDice*i.dol:0}standing(e,t,i){let s=Ys();return!this.rules.power.skills&&!this.rules.power.cards||(s.wise=(e.book?1:0)+e.muse,t==="a"&&(s.dice=e.pluck+(e.might.turns>0?e.might.dice:0)+(this.rules.power.skills&&ln(e.men).id==="C03"&&cn(i.men).nation==="신라"?1:0))),s}usable(e,t){let i=this.nodeOf(e),s=this.rules.power.skills&&ll(e.men).length>0;switch(t){case"화친 서찰":return e.evade<this.rules.evade.max;case"새옹지마":return this.tradeWith(e)!==null;case"함정":return e.idx>0&&!this.traps.has(i);case"도깨비 장난":return e.idx>0&&i!==this.board.center&&!this.blank.has(i);case"헛소문":return this.players.some(r=>r!==e&&r.gauge>0);case"흉년":return this.famine===0;case"소매치기":return this.foesOf(e,t).length>0;case"병법서":return!e.book;case"기세 북돋움":case"큰 기세":return s&&e.gauge<100;default:return!Ci.get(t)?.off}}foesOf(e,t){return this.players.filter(i=>i!==e&&(t!=="소매치기"||i.hand.length>0)).map(i=>i.index)}skillReady(e,t,i,s){let r=At[t];return!r||r.when!==i||r.side&&r.side!==s||e.gauge<this.costOf(t)||this.rules.power.ban.includes(t)?!1:t==="C23"?this.rules.power.cards&&e.hand.length<this.rules.power.max:t==="C13"?e.evade<this.rules.evade.max:t==="C11"?e.idx>0&&!this.traps.has(this.nodeOf(e)):!0}askOf(e,t,i,s={}){let r=this.players[t],o=this.rules.power,a={},l=o.cards&&!i.card?[...new Set(r.hand)].filter(u=>Ci.get(u).when===e&&this.usable(r,u)):[],c=o.skills&&!i.skill?r.men.filter(u=>this.skillReady(r,u.id,e,s.side)).map(u=>u.id):[];for(let u of l)Ci.get(u).pick==="foe"&&(a[u]=this.foesOf(r,u));for(let u of c)At[u].pick==="foe"&&(a[u]=this.foesOf(r,u));return{kind:"play",when:e,player:t,cards:l,skills:c,foes:a,...s}}pay(e,t,i,s){if(typeof t!="object"||t===null||"roll"in t||"evade"in t)return null;let r=this.players[e.player],o="card"in t?t.card:t.skill;if(!("card"in t?e.cards:e.skills).includes(o))throw new Error(`cannot play now: ${o}`);let l=e.foes[o]?e.foes[o].includes(t.foe)?t.foe:e.foes[o][0]:void 0;if("card"in t){i.card=!0,this.drop(r,o);let c=Ci.get(o);return s.push({t:"play",player:e.player,when:e.when,card:o,name:o,...l!==void 0?{foe:l}:{},...c.secret?{secret:!0}:{}}),{id:o,foe:l,dir:t.dir}}return i.skill=!0,r.gauge=0,s.push({t:"play",player:e.player,when:e.when,skill:o,name:At[o].name,...l!==void 0?{foe:l}:{}}),{id:o,foe:l}}*prelude(e,t,i){let s=this.players[e],r={card:!1,skill:!1};for(this.rules.power.skills&&this.rules.power.ki.turn&&this.stir(s,this.rules.power.ki.turn,"turn",t);;){let o=this.askOf("move",e,r),a=yield o,l=this.pay(o,a,r,t);if(!l)return{zone:typeof a=="object"&&a!==null&&"roll"in a?a.roll:i};switch(l.id){case"축지법":case"C25":return{zone:Xt,stride:{by:l.id==="C25"?At.C25.name:l.id,steps:this.rng.int(10)+1}};case"역마":return{zone:Xt,stride:{by:l.id,steps:l.dir===-1&&this.canBack(s)?-4:4}};case"천리 짚신":s.shoes=2;break;case"순풍":case"C10":s.fate="high";break;case"길눈":s.eye=!0;break;case"화친 서찰":case"C13":s.evade++;break;case"새옹지마":{let c=this.tradeWith(s),[u,d]=[s.route,s.idx];s.route=c.route,s.idx=c.idx,c.route=u,c.idx=d,t.push({t:"trade",player:e,foe:c.index});break}case"함정":case"C11":this.traps.set(this.nodeOf(s),{owner:e,big:l.id==="C11"});break;case"진흙탕":case"C31":this.players[l.foe].mud=2;break;case"헛소문":for(let c of this.players)c!==s&&this.stir(c,-25,"rumor",t);break;case"흉년":this.famine=this.players.length;break;case"도깨비 장난":this.blank.add(this.nodeOf(s)),t.push({t:"blank",player:e,node:this.nodeOf(s)});break;case"소매치기":{let c=this.players[l.foe],u=c.hand[Math.floor(this.spoils.next()*c.hand.length)];this.drop(c,u),this.draw(s,u),t.push({t:"gain",player:e,card:u,why:"steal",from:c.index});break}case"기세 북돋움":this.stir(s,25,"play",t);break;case"큰 기세":this.stir(s,50,"play",t);break;case"C23":{let c=this.draw(s);c&&t.push({t:"gain",player:e,card:c,why:"skill"});break}case"C09":s.muse+=2,this.stir(s,25,"play",t);break;default:throw new Error(`no effect: ${l.id}`)}}}*muster(e,t,i){for(let s of["d","a"]){let r=s==="d"?e.defender:e.attacker,o=this.players[r],a=t[s],l={card:!1,skill:!1};for(;;){let c=this.askOf("battle",r,l,{side:s,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,evade:o.evade>0&&e.cause!=="showdown"&&!l.card&&!l.skill});if(e.cause==="showdown"&&(c.skills=c.skills.filter(h=>h!=="C17")),!c.cards.length&&!c.skills.length&&!c.evade)break;let u=yield c;if(typeof u=="object"&&u!==null&&"evade"in u){if(!c.evade)throw new Error("no evade now");return o.evade--,{side:s,truce:!1}}let d=this.pay(c,u,l,i);if(!d)break;switch(d.id){case"함성":a.dice++;break;case"병법 베끼기":a.copy++;break;case"병법서":o.book=!0;break;case"홀수 부적":case"C20":a.erase.push("odd");break;case"짝수 부적":a.erase.push("even");break;case"홀수 도깨비":a.halve.push("odd");break;case"짝수 도깨비":case"C26":a.halve.push("even");break;case"모 아니면 도":a.gamble++;break;case"한 번 더":a.reroll++;break;case"방패막이":a.shield=!0;break;case"구원병":a.relief+=Math.round(this.lerpRank(o,this.rules.power.relief));break;case"C30":a.dice+=this.isSea(e.node)?2:1;break;case"C18":a.dice+=this.isFort(e.node)?2:1;break;case"C05":a.copy++,o.men.filter(h=>h.nation==="신라").length>=2&&(a.wise+=3);break;case"C07":o.might={dice:2,turns:2};break;case"C14":a.wise+=5;break;case"C17":return{side:s,truce:!0};default:throw new Error(`no effect: ${d.id}`)}}}return null}*aftermath(e,t,i,s,r){for(;;){let o=t.attackerWins?"d":"a",a=o==="d"?e.defender:e.attacker,l=this.players[a],c=this.askOf("after",a,s[o],{side:o,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,diff:t.diff});if(!c.cards.length&&!c.skills.length)return t;let u=this.pay(c,yield c,s[o],r);if(!u)return t;switch(u.id){case"뒤바꾸기":case"C21":t={...t,attackerWins:!t.attackerWins,flips:(t.flips??0)+1},r.push({t:"flip",player:a,attackerWins:t.attackerWins});break;case"물귀신 작전":case"C03":i[o]=!0;break;case"다시 한 판":case"C19":return r.push({t:"void",player:a}),null;case"C29":l.pluck=1;break;default:throw new Error(`no effect: ${u.id}`)}}}*backUp(e,t,i){let s=this.players[e],r=this.route(s),o=s.idx,a=Math.max(1,o+t.steps),l=this.occupant(e,r[a]);return i.push({t:"move",player:e,dice:[],steps:a-o,from:r[o],path:r.slice(a,o).reverse(),zone:Xt,by:t.by}),s.idx=a,s.route!=="outer"&&a<Bf(s.route)*this.board.S&&(s.route="outer"),l!==null?yield*this.battle(e,l,a,null,"card",i):yield*this.arrive(e,i)}springTrap(e,t,i){let s=this.traps.get(t);return s?(this.traps.delete(t),i.push({t:"trap",player:e.index,owner:s.owner,node:t,big:s.big}),this.push(e,s.big?Math.max(this.rules.resetAt,e.idx):this.rules.power.trap,i,!s.big),!0):!1}tile(e,t,i){let s=this.rules.power,r=this.blank.has(t)?"":this.board.cells.get(t).type;if(r==="treasure"&&s.cards){let o=this.draw(e);o&&i.push({t:"gain",player:e.index,card:o,why:"treasure"})}r==="card"&&s.skills&&this.stir(e,s.ki.tile,"tile",i)}finish(e,t){this.winner=e,this.endedBy="goal",t.push({t:"finish",player:e,round:this.round})}capEnd(e){let t=this.players.map(r=>this.remaining(r)),i=Math.min(...t),s=t.map((r,o)=>[r,o]).filter(([r])=>r===i).map(([,r])=>r);this.winner=s.length===1?s[0]:s[this.rng.int(s.length)],this.endedBy="cap",this.round=this.roundCap,e.push({t:"roundCap",winner:this.winner,remaining:t})}place(e,t,i){let s=this.players[e];s.route=t,s.idx=i}setRng(e){this.rng=e}rngState(){return this.rng.state()}},o1=(n,e)=>({dice:n.dice+e.dice,copy:n.copy+e.copy,reroll:n.reroll+e.reroll,gamble:n.gamble+e.gamble,halve:[...n.halve,...e.halve],erase:[...n.erase,...e.erase],wise:n.wise+e.wise,relief:n.relief+e.relief,shield:n.shield||e.shield});function fl(n,e,t){let i=[],s=()=>n.filter(r=>!e.has(r.id)&&!i.includes(r));for(let r of["공격","방어","지능"]){let o=s().filter(a=>a.role===r);if(o.length||(o=s().filter(a=>a.role==="솔로")),o.length||(o=s()),!o.length)break;i.push(o[t.int(o.length)])}return i.forEach(r=>e.add(r.id)),i}var a1={freeze:100,slide:280,hold:1050,flash:220,perPlayer:2};var l1={idle:{length:2,loop:!0,tracks:{torso:{sy:[[0,1],[1,1.018],[2,1]],sx:[[0,1],[1,.995],[2,1]]},head:{r:[[0,0],[1,-1.2],[2,0]],y:[[0,0],[1,-3],[2,0]]},plume:{r:[[0,-3],[.55,7],[1.5,-8],[2,-3]]},armL_up:{r:[[0,0],[1,2.5],[2,0]]},armL_lo:{r:[[0,0],[1,-1.5],[2,0]]},armR_up:{r:[[0,0],[1,-2.5],[2,0]]},armR_lo:{r:[[0,0],[1,1.5],[2,0]]},hand_sword:{r:[[0,0],[1,1],[2,0]]}}},move:{length:1,loop:!0,tracks:{root:{y:[[0,0,"o"],[.25,-46,"i"],[.5,0,"o"],[.75,-46,"i"],[1,0]],sy:[[0,.93,"o"],[.08,1],[.25,1.03,"i"],[.45,1],[.5,.93,"o"],[.58,1],[.75,1.03,"i"],[.95,1],[1,.93]],sx:[[0,1.05,"o"],[.08,1],[.25,.98,"i"],[.45,1],[.5,1.05,"o"],[.58,1],[.75,.98,"i"],[.95,1],[1,1.05]],r:[[0,0],[.25,-3],[.5,0],[.75,3],[1,0]]},legL:{y:[[0,0],[.25,-22],[.5,0],[1,0]],r:[[0,0],[.25,6],[.5,0],[1,0]]},legR:{y:[[0,0],[.5,0],[.75,-22],[1,0]],r:[[0,0],[.5,0],[.75,-6],[1,0]]},head:{y:[[0,4],[.12,0],[.5,4],[.62,0],[1,4]],r:[[0,0],[.25,2],[.5,0],[.75,-2],[1,0]]},plume:{r:[[0,10],[.25,-8],[.5,10],[.75,-8],[1,10]]},armL_up:{r:[[0,0],[.25,12],[.5,0],[.75,-6],[1,0]]},armL_lo:{r:[[0,0],[.25,-8],[.5,0],[.75,4],[1,0]]},armR_up:{r:[[0,0],[.25,6],[.5,0],[.75,-12],[1,0]]},armR_lo:{r:[[0,0],[.25,-4],[.5,0],[.75,8],[1,0]]}}},attack:{length:.6,loop:!1,tracks:{root:{y:[[0,0],[.18,-8,"i"],[.3,4],[.45,2],[.6,0]],sx:[[0,1],[.18,.98,"i"],[.3,1.04],[.45,1.02],[.6,1]],sy:[[0,1],[.18,1.02,"i"],[.3,.96],[.45,.98],[.6,1]]},torso:{r:[[0,0],[.18,-5,"i"],[.3,6],[.45,5],[.6,0]]},head:{r:[[0,0],[.18,-4,"i"],[.3,3],[.45,2],[.6,0]]},plume:{r:[[0,0],[.18,12,"i"],[.3,-18],[.42,10],[.6,0]]},armR_up:{r:[[0,0],[.18,-150,"i"],[.24,-70,"l"],[.3,22],[.45,18],[.6,0]],sy:[[0,1],[.18,1,"i"],[.24,.75,"l"],[.3,1],[.6,1]]},armR_lo:{r:[[0,0],[.18,-25,"i"],[.3,12],[.45,10],[.6,0]]},hand_sword:{r:[[0,0],[.18,-20,"i"],[.3,38],[.45,32],[.6,0]]},armL_up:{r:[[0,0],[.18,10,"i"],[.3,-6],[.45,-4],[.6,0]]},legL:{r:[[0,0],[.18,3],[.3,-4],[.6,0]]},legR:{r:[[0,0],[.18,-3],[.3,5],[.6,0]]}},fx:{flash:[[0,0],[.26,0,"o"],[.3,.85,"i"],[.42,0],[.6,0]],slash:[[0,0],[.24,0,"o"],[.29,1],[.36,.8,"i"],[.46,0],[.6,0]]},slash_arc:{center:[400,520],radius:380,from_deg:-65,to_deg:115,width:46}}};var c1={slash:{label:"칼 내려치기",length:.8,loop:!1,tracks:{root:{y:[[0,0],[.22,-10,"i"],[.32,10,"o"],[.5,8],[.8,0]],sx:[[0,1],[.22,.97,"i"],[.32,1.05],[.5,1.03],[.8,1]],sy:[[0,1],[.22,1.03,"i"],[.32,.95],[.5,.97],[.8,1]]},torso:{r:[[0,0],[.22,-7,"i"],[.32,9,"o"],[.5,8],[.8,0]]},head:{r:[[0,0],[.22,-5,"i"],[.32,5],[.5,4],[.8,0]]},plume:{r:[[0,0],[.22,14,"i"],[.34,-22],[.48,12],[.8,0]]},armR_up:{r:[[0,0],[.22,-172,"i"],[.32,-25,"l"],[.5,-20],[.8,0]]},armR_lo:{r:[[0,0],[.22,-20,"i"],[.32,10],[.5,8],[.8,0]]},hand_sword:{r:[[0,0],[.22,-35,"i"],[.32,30],[.5,25],[.8,0]]},armL_up:{r:[[0,0],[.22,14,"i"],[.32,-8],[.8,0]]},legL:{r:[[0,0],[.22,3],[.32,-6],[.8,0]]},legR:{r:[[0,0],[.22,-3],[.32,6],[.8,0]]}},fx:{flash:[[0,0],[.3,0],[.33,.6],[.46,0]],slash:[[0,0],[.23,0],[.28,1],[.42,.6],[.58,0]]},slash_arc:{center:[360,470],radius:430,from_deg:-110,to_deg:55,width:62}},thrust:{label:"창 찌르기",length:.75,loop:!1,tracks:{root:{x:[[0,0],[.2,-30,"i"],[.3,50,"o"],[.48,44],[.75,0]],y:[[0,0],[.2,4],[.3,6],[.75,0]]},torso:{r:[[0,0],[.2,-8,"i"],[.3,10,"o"],[.48,9],[.75,0]]},head:{r:[[0,0],[.2,-4],[.3,4],[.75,0]]},plume:{r:[[0,0],[.2,16,"i"],[.32,-20],[.5,8],[.75,0]]},armR_up:{r:[[0,0],[.2,-35,"i"],[.3,-88,"o"],[.48,-85],[.75,0]],sy:[[0,1],[.2,.92],[.3,1.12],[.48,1.1],[.75,1]]},armR_lo:{r:[[0,0],[.2,55,"i"],[.3,-4,"o"],[.48,-2],[.75,0]]},hand_sword:{r:[[0,0],[.2,15,"i"],[.3,2,"o"],[.48,2],[.75,0]]},armL_up:{r:[[0,0],[.2,20],[.3,-10],[.75,0]]},legL:{r:[[0,0],[.2,-4],[.3,8],[.75,0]]},legR:{r:[[0,0],[.2,4],[.3,-10],[.75,0]]}},fx:{flash:[[0,0],[.28,0],[.31,.5],[.44,0]],slash:[[0,0],[.27,0],[.3,1],[.44,.5],[.56,0]]},slash_arc:{center:[760,3530],radius:3e3,from_deg:-96,to_deg:-84,width:34,color:"210,235,255"}},bow:{label:"활 쏘기",length:1,loop:!1,tracks:{root:{x:[[0,0],[.3,6],[.56,16,"o"],[.75,10],[1,0]]},torso:{r:[[0,0],[.3,-6],[.5,-7],[.56,-2,"o"],[1,0]]},head:{r:[[0,0],[.3,-8],[.5,-8],[1,0]]},plume:{r:[[0,0],[.3,8],[.58,-14],[.75,6],[1,0]]},armL_up:{r:[[0,0],[.3,86,"o"],[.5,88],[.56,92],[.8,86],[1,0]]},armL_lo:{r:[[0,0],[.3,4],[.8,4],[1,0]]},armR_up:{r:[[0,0],[.3,105,"o"],[.5,70,"i"],[.56,50,"o"],[.8,50],[1,0]]},armR_lo:{r:[[0,0],[.3,10],[.5,95,"i"],[.56,60,"o"],[.8,60],[1,0]]},hand_sword:{r:[[0,0],[.3,-100,"o"],[.5,-150,"i"],[.56,-110,"o"],[.8,-110],[1,0]]}},fx:{flash:[[0,0],[.54,0],[.57,.4],[.68,0]],arrow:[[0,0],[.55,0],[.56,.02,"l"],[.8,1]]}},fan:{label:"부채·붓 휘두르기",length:.9,loop:!1,tracks:{root:{y:[[0,0],[.18,4],[.42,-8,"o"],[.6,-4],[.9,0]]},torso:{r:[[0,0],[.18,5,"i"],[.42,-6,"o"],[.6,-4],[.9,0]]},head:{r:[[0,0],[.18,6],[.42,-6],[.9,0]]},plume:{r:[[0,0],[.18,-8],[.44,16],[.6,-6],[.9,0]]},armR_up:{r:[[0,0],[.18,25,"i"],[.42,-160,"o"],[.6,-150],[.9,0]]},armR_lo:{r:[[0,0],[.18,30,"i"],[.42,-15,"o"],[.9,0]]},hand_sword:{r:[[0,0],[.18,15],[.42,-30],[.9,0]]},armL_up:{r:[[0,0],[.18,-10],[.42,30,"o"],[.6,26],[.9,0]]},armL_lo:{r:[[0,0],[.42,40],[.9,0]]}},fx:{flash:[[0,0],[.4,0],[.44,.35],[.58,0]],slash:[[0,0],[.2,0],[.32,.9],[.46,1],[.66,0]]},slash_arc:{center:[276,470],radius:400,from_deg:60,to_deg:-205,width:54,color:"255,215,120"}}};var u1=n=>Object.fromEntries(Object.entries(n).filter(([e])=>!e.startsWith("_"))),BS={...u1(l1),...u1(c1)};var HS={C21:"assets/cutin/C21.webp"},Zs={현무:{band:"#26344d",edge:"#7fb3c8",ink:"#e8f2f7"},주작:{band:"#a9302a",edge:"#ffb36b",ink:"#fff4ea"},백호:{band:"#dfe3e8",edge:"#8a94a3",ink:"#1d232b"},청룡:{band:"#17685f",edge:"#7fe0c3",ink:"#effffa"}},zS=[["C03","C05","황산벌의 맞수"],["C07","C05","고구려와 신라의 맞수"]],GS={C21:{any:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",comeback:"신에게는 아직 열두 척의 배가 남아 있사옵니다"}},VS={rival:"맞수 대결",showdown:"결전 칸",sixes:"주사위가 모두 6!",comeback:"지략으로 뒤집다",ability:"어빌리티"},hh=()=>({perPlayer:new Map,lastMan:"",rivalsSeen:new Set});function WS(n){let e=n.filter(t=>t===6).length;return n.length>=2&&e===n.length||e>=3}function Kf(n,e,t){let i=n.result.rolls[n.result.rolls.length-1],s=u=>({player:u==="a"?n.attacker:n.defender,roll:u==="a"?i.a:i.d}),r=[],o=new Set(e[n.attacker].map(u=>u.id)),a=new Set(e[n.defender].map(u=>u.id));for(let[u,d,h]of zS){let f=o.has(u)&&a.has(d)?u:o.has(d)&&a.has(u)?d:null;if(!f)continue;let p=`${[u,d].sort().join("-")}:${[n.attacker,n.defender].sort().join("-")}`;t.rivalsSeen.has(p)||(t.rivalsSeen.add(p),r.push({kind:"rival",stage:"start",side:"a",prefer:f,sub:h}))}n.cause==="showdown"&&r.push({kind:"showdown",stage:"start",side:"a"});for(let u of["a","d"]){let d=s(u).roll.roll.dice;WS(d)&&r.push({kind:"sixes",stage:"dice",side:u,sub:d.every(h=>h===6)?"주사위가 모두 6!":`6이 ${d.filter(h=>h===6).length}개!`})}let l=n.result.attackerWins?"a":"d",c=l==="a"?"d":"a";s(l).roll.roll.sum<s(c).roll.roll.sum&&r.push({kind:"comeback",stage:"result",side:l});for(let u of r){let{player:d}=s(u.side);if((t.perPlayer.get(d)??0)>=a1.perPlayer)continue;let h=e[d],f=h.find(m=>m.id===s(u.side).roll.lead),p=h.find(m=>m.id===u.prefer)??h.find(m=>HS[m.id])??f;if(p.id===t.lastMan)continue;t.perPlayer.set(d,(t.perPlayer.get(d)??0)+1),t.lastMan=p.id;let y=GS[p.id];return{kind:u.kind,stage:u.stage,side:u.side,man:p,line:y?.[u.kind]??y?.any??`${p.name}!`,sub:u.sub??VS[u.kind]}}return null}var Ut=new URLSearchParams(location.search),sn=Ut.get("auto")==="1",_e={scale:Ut.get("fast")==="1"?.25:1,now:0,skip:!1,slow:1,fast:1},jf=new Set;function pe(n,e){return new Promise(t=>{e(0),jf.add({t:0,ms:Math.max(1,n*_e.slow),fn:e,done:t})})}var Ee=n=>pe(n,()=>{}),ep=new Set,Fn=n=>(ep.add(n),()=>ep.delete(n));function tp(n){let e=n/_e.scale*_e.fast;_e.now+=n/1e3;for(let t of[...jf]){t.t+=_e.skip?1e9:e;let i=Math.min(1,t.t/t.ms);t.fn(i),i>=1&&(jf.delete(t),t.done())}for(let t of ep)t(n/1e3,_e.now)}var Ve={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,in:n=>n*n*n,back:n=>1+2.7*(n-1)**3+1.7*(n-1)**2},Lt=(n,e,t)=>n+(e-n)*t,$S=new Ga,Jf=new Map;function Pi(n,e=!0,t=!1){return Jf.has(n)||Jf.set(n,$S.loadAsync(n).then(i=>(i.colorSpace=e?Tn:Ri,i.anisotropy=4,t&&(i.wrapS=i.wrapT=ho),i)).catch(()=>null)),Jf.get(n)}function xt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new Ca(i);return s.colorSpace=Tn,s.anisotropy=4,s}var en=["#3f8fe0","#d8483c","#4aa453","#e0a52c"],St=["나","상대 1","상대 2","상대 3"],dh={일반:"#e4e1d8",매직:"#56b063",레어:"#4a97ea",유니크:"#a465e0",전설:"#f0b93a"};var np={},Qs=(n,e)=>np[n]??(np[n]=e()),h1=()=>Qs("slash",()=>xt(256,256,n=>{let e=n.createRadialGradient(100,150,60,100,150,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.35)"),e.addColorStop(.9,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.beginPath(),n.arc(100,150,128,-1.75,.75),n.arc(128,128,78,.6,-1.6,!0),n.fill()})),XS=()=>Qs("burst",()=>xt(256,256,n=>{n.translate(128,128);let e=n.createRadialGradient(0,0,4,0,0,124);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,214,120,.95)"),e.addColorStop(.65,"rgba(238,92,60,.6)"),e.addColorStop(1,"rgba(180,30,40,0)"),n.fillStyle=e,n.beginPath();for(let t=0;t<28;t++){let i=t%2?40+t*7%16:96+t*37%30,s=t/28*Math.PI*2;n.lineTo(Math.cos(s)*i,Math.sin(s)*i)}n.fill()})),qS=()=>Qs("puff",()=>xt(128,128,n=>{for(let[e,t,i]of[[64,64,46],[40,74,30],[88,72,32],[62,40,30]]){let s=n.createRadialGradient(e,t,2,e,t,i);s.addColorStop(0,"rgba(236,230,220,.9)"),s.addColorStop(1,"rgba(180,172,166,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}})),fh=()=>Qs("line",()=>xt(256,32,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(255,250,225,1)"),e.addColorStop(1,"rgba(255,255,255,1)"),n.fillStyle=e,n.beginPath(),n.moveTo(0,16),n.lineTo(230,5),n.lineTo(256,16),n.lineTo(230,27),n.fill()})),YS=()=>Qs("arrow",()=>xt(256,48,n=>{n.fillStyle="#5b3a20",n.fillRect(24,21,196,6),n.fillStyle="#dfe5ec",n.beginPath(),n.moveTo(256,24),n.lineTo(212,10),n.lineTo(220,24),n.lineTo(212,38),n.fill(),n.fillStyle="#d8392f",n.beginPath(),n.moveTo(4,6),n.lineTo(58,22),n.lineTo(58,26),n.lineTo(4,42),n.lineTo(20,24),n.fill()})),d1=()=>Qs("ink",()=>xt(256,96,n=>{n.strokeStyle="rgba(16,14,22,.95)",n.lineCap="round";for(let e=0;e<26;e++)n.lineWidth=2+e%5*2,n.globalAlpha=.5+e%3*.2,n.beginPath(),n.moveTo(8+e*13%40,30+e*1.5),n.quadraticCurveTo(120,6+e*2.3,210+e*17%40,40+e*.9),n.stroke()})),ZS=()=>Qs("wind",()=>xt(128,256,n=>{n.strokeStyle="rgba(214,255,238,.9)",n.lineCap="round";for(let e=0;e<4;e++)n.lineWidth=12-e*2.4,n.globalAlpha=1-e*.2,n.beginPath(),n.arc(8-e*14,128,92,-1.05+e*.1,1.05-e*.1),n.stroke()}));function qn(n,e,t,i,s,r=!0,o="#fff"){let a=new qe(new yn(t,i),new Kt({map:e,color:o,transparent:!0,depthTest:!1,depthWrite:!1,side:Jt,blending:r?wi:Ws}));return a.position.copy(s),a.position.z+=.3,a.renderOrder=50,n.add(a),a}var On=n=>{n.removeFromParent(),n.geometry.dispose(),n.material.dispose()};function p1(n,e,t,i=.95){let r=new qe(new yn(e,e,9,1),new Kt({transparent:!0,opacity:0,depthWrite:!1,vertexColors:!0,blending:wi})),o=r.geometry.attributes.position.count,a=new Gn(new Float32Array(o*3),3);r.geometry.setAttribute("color",a),r.position.set(0,t,-.12),n.add(r);let l=0,c=!1,u=Fn(d=>{l+=d,r.position.y=t+.012*e*Math.sin(l*1.3);for(let h=0;h<o;h++){let f=h%10,p=h>9?.18:0,y=Math.min(1,Math.max(0,l*2.6-(9-f)*.16-p))*(.86+.14*Math.sin(l*2.2+f*.9));a.setXYZ(h,y,y,y)}a.needsUpdate=!0,r.material.map&&(r.material.opacity=i)});return Pi("assets/demo/hunmin_text.webp").then(d=>{d&&!c&&(r.material.map=d,r.material.needsUpdate=!0,l=0)}),()=>{c||(c=!0,u(),On(r))}}function QS(n,e,t=!1){let i=n.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,(e%5+(t?1-i.getX(s):i.getX(s)))/5,(1-Math.floor(e/5)+i.getY(s))/2)}var f1=n=>Qs(n?"bird1":"bird0",()=>xt(128,128,e=>{e.lineJoin="round",e.lineWidth=5,e.strokeStyle="#2b2730";let t=(i,...s)=>{e.fillStyle=i,e.beginPath(),e.moveTo(s[0],s[1]);for(let r=2;r<s.length;r+=4)e.quadraticCurveTo(s[r],s[r+1],s[r+2],s[r+3]);e.closePath(),e.stroke(),e.fill()};n?t("#dfe5ee",62,66,60,20,34,8,30,40,48,70):t("#dfe5ee",60,70,50,110,26,116,34,86,46,66),t("#ffffff",8,78,30,62,58,60,84,44,100,52,112,58,100,66,84,88,52,86,30,88,8,78),n?t("#ffffff",74,64,84,22,62,4,48,34,54,68):t("#ffffff",74,68,74,112,48,124,50,92,54,66),t("#e0a33a",105,55,114,56,118,60,110,62,105,61),e.fillStyle="#2b2730",e.beginPath(),e.arc(98,56,2.6,0,7),e.fill(),e.fillStyle="#f6efdc",e.lineWidth=3,e.strokeRect(84,74,20,11),e.fillRect(84,74,20,11),e.fillStyle="#b5342a",e.fillRect(92,74,4,11)})),zt={async letters(n,e,t,i){let s=await Pi("assets/demo/hunmin_line.webp"),r=Math.sign(t.x-e.x)||1,o=qn(n,h1(),i*1.35,i*1.35,e.clone().add(new C(r*i*.3,0,0)),!0,"#ffc94a");if(o.scale.x=r,pe(300,p=>{o.rotation.z=r*pl(1.1,-.9,Ve.out(p)),o.material.opacity=1-p*p}).then(()=>On(o)),!s)return;let a=10,l=Math.abs(t.x-e.x)*1.42,c=(e.x+t.x)/2-l/2,u=l/a*1.2,d=qn(n,d1(),l*1.12,u*2.1,new C((e.x+t.x)/2,(e.y+t.y)/2-i*.1,e.z),!1),h=Array.from({length:a},(p,y)=>{let m=qn(n,s,u,u,e);return QS(m.geometry,y),m.renderOrder=52,m.material.opacity=0,m});d.renderOrder=51,d.material.opacity=0;let f=p=>[c+l*(p+.5)/a,pl(e.y,t.y,(p+.5)/a)+i*(.05*Math.sin((p+.5)/a*Math.PI)-.1)];pe(260,p=>{d.material.opacity=.85*p,d.scale.x=r*(.4+.6*Ve.out(p))}),await pe(420,p=>h.forEach((y,m)=>{let g=Ve.out(Math.min(1,Math.max(0,p*1.9-m*.09))),[v,T]=f(m);y.position.set(v,T+(1-g)*.12*i,e.z+.35),y.scale.setScalar(.6+.4*g),y.material.opacity=g})),pe(300,p=>{d.material.opacity=.85*(1-p)}).then(()=>On(d)),await pe(330,p=>h.forEach((y,m)=>{let g=r>0?a-1-m:m,v=Ve.in(Math.min(1,Math.max(0,(p-.12)*1.9-g*.07))),[T,w]=f(m);y.position.set(pl(T,t.x,v),pl(w,t.y,v),e.z+.35),y.scale.setScalar(1-.35*v),y.material.opacity=v>=1?0:1})),h.forEach(On)},async dove(n,e,t,i,s=900,r=!1){let o=qn(n,f1(!0),i*.5,i*.5,e,!1);o.scale.x=t,await pe(s,a=>{o.material.map=f1(Math.floor(a*14)%2===0),o.position.set(e.x+t*i*(r?.14+.24*a:Ve.in(a)*1.5),e.y+i*(.1+1.15*a)+Math.sin(a*14)*.02*i,e.z+.4),o.rotation.z=t*.35*a,o.material.opacity=a>.8?(1-a)*5:1}),On(o)},slash(n,e,t,i,s="#fff"){let r=qn(n,h1(),i*1.5,i*1.5,e,!0,s);r.scale.x=t,pe(260,o=>{r.rotation.z=t*pl(.9,-.9,Ve.out(o)),r.material.opacity=1-o*o}).then(()=>On(r))},thrust(n,e,t,i){for(let s=0;s<3;s++){let r=e.clone();r.y+=(s-1)*.16*i;let o=qn(n,fh(),i*1.5,i*(s===1?.24:.12),r);o.scale.x=t,pe(240+s*40,a=>{o.position.x=e.x+t*(a-.6)*i*.7,o.material.opacity=1-a}).then(()=>On(o))}},burst(n,e,t){let i=qn(n,XS(),t,t,e);i.rotation.z=Math.random()*3,pe(420,s=>{i.scale.setScalar(.4+Ve.out(s)*1.1),i.material.opacity=1-s*s}).then(()=>On(i));for(let s=0;s<9;s++){let r=s/9*6.28+Math.random(),o=qn(n,fh(),t*.4,t*.05,e);o.rotation.z=r,pe(380,a=>{let l=Ve.out(a)*t*.85;o.position.x=e.x+Math.cos(r)*l,o.position.y=e.y+Math.sin(r)*l,o.material.opacity=1-a}).then(()=>On(o))}},smoke(n,e,t){for(let i=0;i<5;i++){let s=qn(n,qS(),t*.6,t*.6,e,!1),r=i*1.3;pe(620+i*60,o=>{s.position.x=e.x+Math.cos(r)*o*t*.4,s.position.y=e.y+o*t*(.2+i*.05),s.scale.setScalar(.5+o),s.material.opacity=.85*(1-o)}).then(()=>On(s))}},async arrow(n,e,t){let i=qn(n,YS(),.95,.18,e,!1),s=qn(n,fh(),1.2,.1,e),r=t.clone().sub(e),o=r.length();await pe(110+o*38,a=>{let l=Math.sin(a*Math.PI)*o*.06;i.position.set(e.x+r.x*a,e.y+r.y*a+l,e.z+.3),i.rotation.z=Math.atan2(r.y+Math.cos(a*Math.PI)*o*.19,r.x),s.position.copy(i.position),s.position.x-=Math.sign(r.x)*.6,s.rotation.z=i.rotation.z}),On(i),On(s)},async ball(n,e,t){let i=new qe(new gr(.13,14,10),new Dn({color:"#2a2628",roughness:.4,metalness:.6,emissive:"#7a2408"}));n.add(i),await pe(260,s=>{i.position.lerpVectors(e,t,s),i.position.y+=Math.sin(s*Math.PI)*.35,i.position.z+=.3}),i.removeFromParent()},async wind(n,e,t,i){let s=[0,1,2].map(()=>qn(n,ZS(),i*.5,i,e)),r=Math.sign(t.x-e.x)||1;await pe(330,o=>s.forEach((a,l)=>{let c=Math.max(0,Math.min(1,o*1.3-l*.15));a.position.lerpVectors(e,t,c),a.position.z+=.3,a.scale.set(r*(.6+c*.7),.6+c*.7,1),a.material.opacity=Math.sin(c*Math.PI)**.5})),s.forEach(On)},async ink(n,e,t,i){let s=qn(n,d1(),1,1,e,!1),r=qn(n,fh(),1,1,e,!0,"#ffd98a"),o=t.clone().sub(e);await pe(300,a=>{let l=Ve.out(a);for(let[c,u]of[[s,.62],[r,.1]])c.scale.set(o.x*l||.01,i*u,1),c.position.set(e.x+o.x*l*.5,e.y+o.y*l*.5,e.z+.3)}),pe(300,a=>{s.material.opacity=1-a,r.material.opacity=1-a}).then(()=>{On(s),On(r)})}},pl=(n,e,t)=>n+(e-n)*t;var m1={C01:{foot:377,chin:140,eye:107,head:24,top:7,scale:.9481,walk:{foot:310,eye:105.5}},C03:{foot:376.6,chin:165,eye:137.5,head:54,top:6.5,scale:1.0706,walk:{foot:308,eye:126.5}},C05:{foot:376.9,chin:171,eye:145,head:61,top:7.1,scale:1.104,walk:{foot:316,eye:134.5}},C07:{foot:376.6,chin:170,eye:135,head:63,top:7.4,scale:1.0595,walk:{foot:308,eye:125.7}},C08:{foot:377,chin:138,eye:104,head:23,top:7,scale:.9377,walk:{foot:308,eye:99}},C09:{foot:377,chin:138,eye:105.5,head:9,top:7,scale:.9429,walk:{foot:313,eye:106}},C10:{foot:378,chin:145,eye:112,head:54,top:6,scale:.9624,walk:{foot:312,eye:107.6}},C11:{foot:377,chin:135,eye:101,head:9,top:7,scale:.9275,walk:{foot:312,eye:99.8}},C13:{foot:377,chin:148,eye:117.5,head:9,top:7,scale:.9865,walk:{foot:307,eye:107}},C14:{foot:376.6,chin:162,eye:132,head:29,top:5.5,scale:1.0465,walk:{foot:313,eye:125}},C15:{foot:378,chin:145,eye:113.5,head:17,top:6,scale:.9679,walk:{foot:313,eye:112}},C17:{foot:377,chin:140,eye:108,head:9,top:7,scale:.9517,walk:{foot:311,eye:107}},C18:{foot:376.6,chin:166,eye:138,head:60,top:6.5,scale:1.0729,walk:{foot:314,eye:126.4}},C19:{foot:376.6,chin:168,eye:139,head:58,top:6.5,scale:1.0774,walk:{foot:314,eye:130.6}},C20:{foot:377.3,chin:155,eye:127.5,head:61,top:6.7,scale:1.0249,walk:{foot:308,eye:115}},C21:{foot:377.4,chin:200,eye:166,head:92,top:21.5,scale:1.2111,walk:{foot:317,eye:155.5}},C22:{foot:378,chin:140,eye:106.5,head:23,top:6,scale:.9429,walk:{foot:315,eye:105.5}},C23:{foot:378,chin:139,eye:104,head:12,top:6,scale:.9343,walk:{foot:313,eye:109}},C25:{foot:377.3,chin:165,eye:131,head:34,top:6.7,scale:1.0395,walk:{foot:314,eye:123.6}},C26:{foot:378,chin:145,eye:111.5,head:41,top:6,scale:.9606,walk:{foot:313,eye:108.3}},C29:{foot:377,chin:145,eye:110,head:34,top:7,scale:.9109,walk:{foot:307,eye:102}},C30:{foot:376.6,chin:168,eye:138,head:57,top:7.4,scale:1.0729,walk:{foot:307,eye:122.3}},C31:{foot:377,chin:132,eye:100,head:35,top:7,scale:.9242,walk:{foot:313,eye:101.4}}};var g1=m1,ip=n=>g1[n]?.scale??1,JS=Math.max(...Object.values(g1).map(n=>n.scale)),jS=n=>+(ip(n)/JS).toFixed(3),Bn=n=>`<img class="sdi" src="assets/demo/sd/${n}.webp" alt="" style="--k:${jS(n)}">`;var sp="doh.save.v1",x1=()=>({v:1,started:!1,name:"길손",hero:"",parties:[[],[],[]],cur:0,map:0,snd:{bgm:.7,sfx:.9,off:!1},tempo:"full",pace:"normal",cut:"always",help:!1,plays:0,light:0}),y1=(n,e)=>typeof n=="number"&&n>=0&&n<=1?n:e;function ew(){let n=x1();try{let e=JSON.parse(localStorage.getItem(sp)??"null");if(!e||e.v!==1)return n;let t=Array.isArray(e.parties)?e.parties:[];return{v:1,started:e.started===!0,name:typeof e.name=="string"&&e.name.trim()?e.name.slice(0,8):n.name,hero:typeof e.hero=="string"?e.hero:"",parties:[0,1,2].map(i=>Array.isArray(t[i])?t[i].filter(s=>typeof s=="string").slice(0,3):[]),cur:[0,1,2].includes(e.cur)?e.cur:0,map:Number.isInteger(e.map)&&e.map>=0?e.map:0,snd:{bgm:y1(e.snd?.bgm,n.snd.bgm),sfx:y1(e.snd?.sfx,n.snd.sfx),off:e.snd?.off===!0},tempo:e.tempo==="fast"?"fast":"full",pace:e.pace==="slow"||e.pace==="fast"?e.pace:"normal",cut:e.cut==="once"||e.cut==="off"?e.cut:"always",help:e.help===!0,plays:Number.isInteger(e.plays)&&e.plays>0?e.plays:0,light:e.light===1||e.light===2||e.light===3?e.light:0,m:e.m,s:e.s}}catch{return n}}var Pe=ew(),ml=!0;function qt(){try{localStorage.setItem(sp,JSON.stringify(Pe)),ml=!0}catch{ml=!1}}function v1(){for(let n of Object.keys(Pe))delete Pe[n];Object.assign(Pe,x1());try{localStorage.removeItem(sp)}catch{ml=!1}}var _1=[{file:"village1",theme:"shop",sec:162.1},{file:"village2",theme:"shop",sec:203.8},{file:"cards1",theme:"cards",sec:175.9},{file:"cards2",theme:"cards",sec:160.2},{file:"victory1",theme:"victory",sec:14.9,loop:11.4276,once:!0},{file:"victory2",theme:"victory",sec:13.8,loop:10.2848,once:!0},{file:"battle1_hwimori",theme:"battle",sec:46.5,loop:43.0336,strong:"battle1_hwimori_strong"},{file:"battle2_jajinmori",theme:"battle",sec:61.4,loop:57.8715,strong:"battle2_jajinmori_strong"},{file:"samul_byeoldalgeori",theme:"board",sec:101.2,loop:97.28},{file:"solemn1_daepiri",theme:"board",sec:101.8,loop:98.3118,strong:"solemn1_daepiri_strong"},{file:"lyric_gayageum_gutgeori",theme:"home",sec:87.8,loop:84.3227},{file:"lyric_gayageum_gutgeori_strong",theme:"home",sec:86.7,loop:84.3227,hot:!0},{file:"victory1_strong",theme:"victory",sec:15.1,loop:11.4276,once:!0,hot:!0},{file:"victory2_strong",theme:"victory",sec:14.2,loop:10.2848,once:!0,hot:!0},{file:"victory_samul_feast",theme:"result",sec:48.5,loop:45.0395,once:!0},{file:"victory_samul_short",theme:"victory",sec:17.4,loop:13.8912,once:!0,w:.3}];var b1={bounce:4,stop:3,grab:2,step:5,slash:2,metal:3,heavy:3,punch:3,thud:3,paper:3,cloth:3,card:3,tap:3};var ap={dice:Ut.get("dice")??"A",call:Ut.get("call")??"a",battleMusic:Ut.get("bm")??"all"},_h=_1,iw=b1,A1=Ut.get("turbo")==="1",sw={home:["home"],shop:["shop","home"],cards:["cards","home"],draw:["draw","home"],board:["board","home"],battle:["battle"],victory:["victory","home"],result:["result","home"]},R1={victory:"result",result:"home"},rt=null,gs,Do,xl,Ir,Li=()=>rt.currentTime,gp=()=>Pe.snd.off||document.hidden,Js=(n,e,t)=>{let i=n.gain,s=Li(),r=i.value;i.cancelScheduledValues(s),i.setValueAtTime(r,s),i.linearRampToValueAtTime(e,s+t)},vl=Math.PI*2,yl=44100;function rw(n,e){let t=rt.createBuffer(1,Math.ceil(n*yl),yl),i=t.getChannelData(0),s=i.length;for(let r=0;r<s;r++)i[r]=e(r/yl,r)*Math.min(1,(s-r)/400);return t}var No=()=>Math.random()*2-1;function C1(n,e=.5){let t=0,i=0;return s=>{let r=2*Math.sin(Math.PI*Math.min(9e3,n(s))/yl);return t+=r*i,i+=r*(No()-t-e*i),i}}var Lr=n=>e=>n.reduce((t,[i,s,r])=>t+s*Math.sin(vl*i*e)*Math.exp(-e*r),0),ys=(n,e,t)=>i=>t*(Math.sin(vl*(n*i+n*.9*(1-Math.exp(-i*28))/28))*Math.exp(-i*e)+.35*No()*Math.exp(-i*90)),ow=(n,e,t=1)=>Math.sin(Math.PI*Math.min(1,n/e))**t,Ji=(n,e,t,i)=>{let s=C1(r=>e+(t-e)*(r/n),.7);return[n,r=>i*s(r,0)*ow(r,n,1.6)]},aw=(n,e,t)=>{let i=Math.round(yl/n),s=Float32Array.from({length:i},No);return[e,(r,o)=>{let a=o%i,l=s[a];return s[a]=t*.5*(s[a]+s[(a+1)%i]),l*.8}]},Pr=(n,e)=>[.08,t=>e*(Math.sin(vl*n*t)*Math.exp(-t*70)+.5*No()*Math.exp(-t*160))],ph=(...n)=>(e,t)=>n.reduce((i,s)=>i+s(e,t),0),gl=n=>{let e=[392,440,523,659,784].slice(0,n),t=e.map((r,o)=>({at:o*.075,g:Lr([[r,.2,4.5],[r*2,.07,7],[r*3.01,.03,11]])})),i=ys(62,5,.8),s=Lr([[523,.22,1.5],[1052,.12,2.2],[1571,.07,3.2],[2210,.04,5]]);return[n>4?2.6:.8+n*.1,(r,o)=>t.reduce((a,l)=>a+(r>=l.at?l.g(r-l.at,o):0),0)+(n>4?i(r,o)+(r>.42?i(r-.42,o)+s(r-.42,o):0):0)]},M1={drum:()=>[.7,ys(74,7,.75)],bigdrum:()=>[1.1,ys(56,4.2,.95)],gong:()=>[2.6,ph(Lr([[147,.3,1.3],[222,.2,1.7],[311,.15,2.3],[438,.1,3],[597,.06,4.2]]),n=>.06*No()*Math.exp(-n*9))],bell:()=>[.8,Lr([[ap.dice==="C"?784:ap.dice==="B"?1047:988,.35,6],[1986,.15,9],[3850,.07,16]])],reel:()=>[.035,n=>.4*(Math.sin(vl*1450*n)*Math.exp(-n*190)+.5*No()*Math.exp(-n*330))],lock:()=>[.16,ph(Pr(880,.6)[1],ys(170,34,.35))],clack:()=>Pr(620,.5),whoosh:()=>Ji(.22,700,2600,.9),sweep:()=>Ji(.34,300,1300,1.2),wind:()=>Ji(.6,500,1700,1),brush:()=>Ji(.36,2400,900,.6),twang:()=>aw(196,.45,.985),arrow:()=>Ji(.2,3200,1500,.5),boom:()=>{let n=C1(()=>240,.6),e=ys(44,4.5,.9);return[1,(t,i)=>e(t,i)+.9*n(t,i)*Math.exp(-t*6)]},t1:()=>gl(1),t2:()=>gl(2),t3:()=>gl(3),t4:()=>gl(4),t5:()=>gl(5),bounce:()=>Pr(430,.5),stop:()=>Pr(620,.45),grab:()=>Pr(500,.3),step:()=>[.12,ys(95,45,.22)],slash:()=>Ji(.24,1200,4200,.9),metal:()=>[.4,Lr([[1240,.2,13],[2090,.14,17],[3310,.1,24]])],heavy:()=>[.6,ph(Lr([[520,.25,9],[911,.16,12],[1630,.08,18]]),ys(70,12,.5))],punch:()=>[.3,ys(88,16,.8)],thud:()=>[.25,ys(150,24,.6)],paper:()=>Ji(.2,2600,4200,.45),cloth:()=>Ji(.26,500,1100,.6),card:()=>Ji(.13,2400,3800,.35),coin:()=>[.5,ph(Lr([[2100,.16,12],[3170,.1,15]]),n=>n>.09?.16*Math.sin(vl*2640*n)*Math.exp(-(n-.09)*11):0)],tap:()=>Pr(900,.16),latch:()=>Pr(340,.6),lid:()=>Ji(.4,260,620,.7)},rp=new Map,lp=new Map,S1=new Map,w1=new Map,bl=[];function Oe(n,e={}){if(!rt||gp()||_e.skip)return;let t=Li()+(e.delay??0);if(t-(w1.get(n)??-1)<.028)return;w1.set(n,t);let i=lp.get(n),s,r=0;if(i?.length){let o=Math.floor(Math.random()*i.length);i.length>1&&o===S1.get(n)&&(o=(o+1)%i.length),S1.set(n,o),{b:s,at:r}=i[o]}else{if(!M1[n])return;if(!rp.has(n)){let o=rw(...M1[n]()),a=o.getChannelData(0),l=0;for(let c of a)l=Math.max(l,Math.abs(c));if(l>.6)for(let c=0;c<a.length;c++)a[c]*=.6/l;rp.set(n,o)}s=rp.get(n)}lw(s,t,(e.rate??1)*(e.flat?1:.94+Math.random()*.12),e.vol??1,r),Ut.has("sndlog")&&bl.push({n,at:t,p:performance.now()})}function lw(n,e,t,i,s=0){let r=rt.createBufferSource(),o=rt.createGain();return r.buffer=n,r.playbackRate.value=t,o.gain.value=i,r.connect(o).connect(Do),r.start(e,s),r}async function cw(){await Promise.all(Object.entries(iw).flatMap(([n,e])=>Array.from({length:e},async(t,i)=>{try{let s=await rt.decodeAudioData(await(await fetch(`assets/audio/sfx/${n}${i}.mp3`)).arrayBuffer()),r=s.getChannelData(0),o=0;for(;o<r.length&&Math.abs(r[o])<.012;)o++;lp.set(n,[...lp.get(n)??[],{b:s,at:o<r.length?o/s.sampleRate:0}])}catch{}})))}function P1(n=150){if(!rt||gp()||_e.skip)return{up(){},end(){}};let e=rt,t=e.createOscillator(),i=e.createOscillator(),s=e.createGain(),r=e.createGain(),o=e.createBiquadFilter();t.type="sawtooth",t.frequency.value=n,o.type="bandpass",o.frequency.value=620,o.Q.value=1.4,i.frequency.value=13,s.gain.value=.1,r.gain.value=.12,i.connect(s).connect(r.gain),t.connect(o).connect(r).connect(Do),t.start(),i.start();let a=!0,l=()=>{a&&(a=!1,s.gain.value=0,r.gain.setTargetAtTime(0,e.currentTime,.05),t.stop(e.currentTime+.3),i.stop(e.currentTime+.3))};return Ut.has("sndlog")&&bl.push({n:"whir",at:Li(),p:performance.now()}),{up(){a&&(n*=1.09,t.frequency.linearRampToValueAtTime(n,e.currentTime+.15),o.frequency.linearRampToValueAtTime(Math.min(1500,620*(n/150)),e.currentTime+.15))},end:l}}var bh=()=>rt?Math.min(120,Math.max(0,(rt.baseLatency+(rt.outputLatency||0))*1e3-45)):0,E1={칼:[["slash",.8,1]],대도:[["sweep",1,.8]],창:[["whoosh",.6,1.15]],활:[["twang",.5,1],["arrow",.4,1]],화포:[["boom",.8,1.1]],부채:[["wind",.9,1]],붓:[["brush",1.4,1]]},T1={칼:[["metal",.7,1],["punch",.7,1]],대도:[["heavy",1,.85],["bigdrum",.6,1]],창:[["metal",.6,1.25],["thud",.9,.9]],활:[["thud",1,1.2],["punch",.45,1.2]],화포:[["boom",1,.8],["heavy",.5,.8]],부채:[["cloth",1,.9],["punch",.5,.9]],붓:[["paper",1,1],["punch",.45,1]]},vs=n=>(E1[n]??E1.칼).forEach(([e,t,i])=>Oe(e,{vol:t,rate:i})),L1=n=>(T1[n]??T1.칼).forEach(([e,t,i])=>Oe(e,{vol:t,rate:i}));var op=new Map,Io=new Map,Uo=new Map;function yp(n){let e=Io.get(n);if(e)return e;let t=op.get(n);return t||(t=fetch(`assets/audio/bgm/${n}.mp3`).then(i=>{if(!i.ok)throw new Error(n);return i.arrayBuffer()}),op.set(n,t),t.catch(()=>op.delete(n))),e=t.then(i=>rt.decodeAudioData(i.slice(0))).then(i=>(Io.get(n)===e&&Uo.set(n,i),i)),Io.set(n,e),e.catch(()=>Io.delete(n)),e}function cp(){let n=new Set([Gt,un].flatMap(e=>e?[e.song.file,e.song.strong]:[]).concat(ii?.file,ii?.strong,ko?.file,Ks?.file));for(let e of[...Io.keys()])n.has(e)||(Io.delete(e),Uo.delete(e))}var yh=class{constructor(e,t,i){re(this,"song",e);re(this,"a",t);re(this,"end",i);re(this,"out",rt.createGain());re(this,"p",rt.createGain());re(this,"s",rt.createGain());re(this,"b",null);re(this,"src",new Set);re(this,"t0",0);re(this,"n",0);re(this,"timer",0);re(this,"at",0);re(this,"hot",!1);re(this,"on",!1);re(this,"want",!1);re(this,"L");this.L=e.loop,this.out.gain.value=0,this.s.gain.value=0,this.p.connect(this.out),this.s.connect(this.out),this.out.connect(Ir);let s=e.strong&&Uo.get(e.strong);s&&(this.b=s)}get pos(){if(!this.on)return this.at;let e=Li()-this.t0;return e<0?this.n?e+this.L:0:e}spawn(e,t,i,s){if(s>=e.duration)return;let r=rt.createBufferSource();r.buffer=e,r.connect(t),r.start(i,s),this.src.add(r),r.onended=()=>{this.src.delete(r),r.disconnect()}}pass(e,t){this.spawn(this.a,this.p,e,t),this.b&&this.spawn(this.b,this.s,e,t)}play(e=.02,t=1){if(this.on)return this;this.on=!0,this.n=0;let i=Li()+.03;return this.t0=i-this.at,this.pass(i,this.at),this.out.gain.cancelScheduledValues(0),this.out.gain.setValueAtTime(0,i),this.out.gain.linearRampToValueAtTime(t,i+e),this.timer=window.setInterval(()=>this.tick(),400),this}tick(){if(this.song.once){if(this.end&&Li()>=this.t0+this.L-.2){let e=this.end;this.end=void 0,e()}return}for(;this.t0+this.L<Li()+3;)this.t0+=this.L,this.n++,this.pass(this.t0,0)}pause(e){if(this.on){this.at=this.pos,this.on=!1,clearInterval(this.timer),Js(this.out,0,e);for(let t of this.src)try{t.stop(Li()+e+.05)}catch{}}}kill(e){this.pause(e),this.end=void 0,window.setTimeout(()=>this.out.disconnect(),e*1e3+300)}heat(e){if(this.want=e,!!this.song.strong){if(e&&!this.b){this.warm();return}e!==this.hot&&(this.hot=e,Js(this.p,e?0:1,.5),Js(this.s,e?1:0,.5))}}async warm(){let e=this.song.strong;if(!e||this.b)return;let t=await yp(e).catch(()=>null);if(!(!t||this.b||Gt!==this&&un!==this)){if(this.b=t,this.on)for(let i of this.n?[this.t0-this.L,this.t0]:[this.t0]){let s=Math.max(i,Li()+.05);this.spawn(t,this.s,s,s-i)}this.want&&this.heat(!0)}}},ni=[],xs=-1,xp="home",up="",kr=null,Gt=null,un=null,ii=null,ko=null,Ks=null,gh=0,_l=!1,xh=0,hp=new Map,uw="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",vh=n=>sw[n].flatMap(e=>up&&(e==="board"||e==="battle")?[`${e}:${up}`,e]:[e]).find(e=>_h.some(t=>t.theme===e))??null;function vp(n){let e=_h.filter(a=>a.theme===n),t=hp.get(n),i=e.find(a=>a.file===Ut.get("bgm"));if(i)return i;let s=e.filter(a=>a.file!==t?.file);if(s.length||(s=e),t){let a=s.filter(l=>!!l.hot!=!!t.hot);a.length&&e.some(l=>l.hot)&&(s=a)}let r=Math.random()*s.reduce((a,l)=>a+(l.w??1),0),o=s.find(a=>(r-=a.w??1)<0)??s[s.length-1];return hp.set(n,o),o}var Dr=()=>gp()||Pe.snd.bgm<=0,hw=()=>!!Gt||!!Ks||!!ni[xs]?.song;function dp(n){if(!rt||!kr||Dr())return;let e=++gh,t=kr,i=vp(t);if(Ks=null,i.loop){Ks=i,yp(i.file).then(r=>{e===gh&&(Ks=null,!Dr()&&(fp(n),Gt=new yh(i,r,i.once?()=>Ii(R1[t]??"home"):void 0).play(),t.startsWith("board")&&(N1(_l),U1()),cp()))}).catch(()=>{e===gh&&(Ks=null)});return}fp(n),xs=xs===0?1:0;let s=ni[xs];clearTimeout(s.stop),s.song=i,s.el.src=`assets/audio/bgm/${i.file}.mp3`,s.g.gain.cancelScheduledValues(0),s.g.gain.value=0,Js(s.g,1,n),s.el.play().catch(()=>{s.song=null}),cp()}function fp(n){Gt?.kill(n),Gt=null;let e=ni[xs];e&&dw(e,n)}function dw(n,e){n.song&&(Js(n.g,0,e),n.song=null,clearTimeout(n.stop),n.stop=window.setTimeout(()=>n.el.pause(),e*1e3+60))}function Ii(n,e){if(xp=n,e!==void 0&&(up=e),n!=="board"&&n!=="battle"&&(_l=!1,ii=null),!rt)return;Ml(!1),un?.kill(.25),un=null,clearTimeout(xh);let t=vh(n);if(t===kr&&hw()&&!R1[n]){Gt?.heat(t?.startsWith("board")?_l:!1),Gt&&!Gt.on&&!Dr()&&Gt.play(.4);return}kr=t,t?dp(.8):(gh++,Ks=null,fp(.8))}function Ml(n){pp=n?.32:1,rt&&!I1&&Js(Ir,pp,n?.25:.8)}var pp=1,I1=!1;function _p(n){I1=n,rt&&Js(Ir,n?0:pp,n?.2:1.2)}var mp=new Map,fw=.025;async function k1(n){if(!(!rt||mp.has(n)))try{mp.set(n,await rt.decodeAudioData(await(await fetch(`assets/audio/bgm/${n}.mp3`)).arrayBuffer()))}catch{}}function bp(n,e=0){let t=mp.get(n);if(!rt||rt.state!=="running"||!t||Pe.snd.off||A1){let a=performance.now();return{time:()=>e+(performance.now()-a)/1e3,stop(){}}}let i=rt,s=i.createBufferSource(),r=i.createGain(),o=i.currentTime+.06;return s.buffer=t,s.connect(r).connect(Pe.snd.bgm>0?xl:Do),r.gain.value=1,s.start(o,e+fw),Ut.has("sndlog")&&bl.push({n,at:o,p:performance.now()}),{time:()=>e+Math.max(0,i.currentTime-o-(i.outputLatency||0)),stop:(a=.6)=>{Js(r,0,a);try{s.stop(i.currentTime+a+.05)}catch{}}}}function D1(n){(un??Gt)?.heat(n)}function Mp(n){_l=n<=5,!(!rt||!kr?.startsWith("board")||!Gt)&&(n<=12&&Gt.warm(),N1(_l))}var N1=n=>Gt?.heat(n);async function U1(){let n=vh("battle"),e=vh("victory");n&&!ii&&(ii=vp(n)),ko??(ko=_h.find(t=>t.theme===e&&t.once&&!t.hot)??null),cp();for(let t of[ii?.file,ii?.strong,ko?.file])t&&await yp(t).catch(()=>null)}function F1(n){if(!rt)return;clearTimeout(xh);let e=_e.scale,t=ii&&Uo.get(ii.file),i=!1;t&&ii&&(n||ap.battleMusic==="all")&&!Dr()?(i=!0,Gt?.pause(.25),un=new yh(ii,t).play(),un.warm()):Ml(!0),(i?[0]:n?[0,.22,.44,.55,.66]:[0,.3,.45]).forEach((r,o)=>window.setTimeout(()=>Oe(o?"drum":"bigdrum",{vol:o?.55:.75,flat:!0}),r*1e3*e))}var mh=2.4;function O1(n){if(!rt||!un)return;un.kill(.25),un=null;let e=ko&&Uo.get(ko.file);if(!n||!e||Dr()||_e.skip)return;let t=rt.createBufferSource(),i=rt.createGain(),s=Li()+.42;t.buffer=e,i.gain.setValueAtTime(.9,s),i.gain.setValueAtTime(.9,s+mh-.9),i.gain.linearRampToValueAtTime(0,s+mh),t.connect(i).connect(xl),t.start(s),t.stop(s+mh),B1=s+mh,Ut.has("sndlog")&&bl.push({n:"sting",at:s,p:performance.now()})}var B1=0;function H1(){if(!rt)return;un?.kill(.25),un=null,Ml(!1);let n=Gt;clearTimeout(xh),xh=window.setTimeout(()=>{Gt===n&&n&&!un&&!Dr()&&n.play(.5)},Math.max(0,B1-Li()-.5)*1e3),kr?.startsWith("board")&&(ii&&(ii=null),U1())}function pw(){if(!A1){if(rt){rt.state!=="running"&&!document.hidden&&rt.resume();return}try{rt=new AudioContext,rt.resume(),gs=rt.createDynamicsCompressor(),gs.threshold.value=-8,gs.ratio.value=8,gs.attack.value=.002,gs.release.value=.12,gs.connect(rt.destination),[Do,xl,Ir]=[0,0,0].map(()=>rt.createGain()),Do.connect(gs),Ir.connect(xl).connect(gs),Fo(),ni=[0,1].map(()=>{let n=new Audio,e=rt.createGain(),t={el:n,g:e,song:null};return n.preload="auto",n.src=uw,e.gain.value=0,rt.createMediaElementSource(n).connect(e).connect(Ir),n.play().catch(()=>{}),n.addEventListener("timeupdate",()=>{t.song&&t===ni[xs]&&n.duration>10&&n.duration-n.currentTime<1.6&&dp(1.5)}),n.addEventListener("ended",()=>{t.song&&t===ni[xs]&&dp(.3)}),t}),cw(),window.setTimeout(()=>Ii(xp),250),Ut.has("sndlog")&&Object.assign(window,{__snd:{ac:rt,out:gs,log:bl,decks:ni,songs:_h,pick:vp,last:hp,near:Mp,now:()=>{let n=un??Gt;return{key:un?vh("battle"):kr,song:n?.song.file??ni[xs]?.song?.file??null,hot:n?.hot??!1,on:n?.on??!1,pos:n?.pos??0,held:un&&Gt?[Gt.song.file,Gt.pos]:null,duck:Ir.gain.value,mem:[...Uo.values()].reduce((e,t)=>e+t.length*t.numberOfChannels*4,0)/1e6}}}})}catch{rt=null}}}function Fo(){if(!rt)return;Do.gain.value=Pe.snd.off?0:Pe.snd.sfx**1.6*.85,xl.gain.value=Pe.snd.off?0:Pe.snd.bgm**1.6*.85;let n=ni[xs];Dr()?(ni.forEach(e=>e.el.pause()),document.hidden||(un?.kill(.05),un=null,Gt?.pause(.05))):Gt?!Gt.on&&!un&&Gt.play(.3):n?.song?n.el.play().catch(()=>{}):ni.length&&!Ks&&Ii(xp)}function z1(){return Pe.snd.off=!Pe.snd.off,qt(),Fo(),Pe.snd.off}var Sp=()=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="${Pe.snd.off?"M16 9l6 6M22 9l-6 6":"M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;for(let n of["pointerdown","pointerup","click","keydown"])addEventListener(n,pw,{capture:!0,passive:!0});var mw=()=>{rt&&(document.hidden?(ni.forEach(n=>n.el.pause()),rt.suspend()):rt.resume().then(Fo))};document.addEventListener("visibilitychange",mw);addEventListener("pagehide",()=>{ni.forEach(n=>n.el.pause())});addEventListener("click",n=>{let e=n.target.closest?.("button,.s-card,.seat,.st");e&&Oe(e.matches(".roll")?"grab":e.matches(".give")?"coin":e.matches(".s-card,.seat,.ptab button,.s-nav button,.sh-x")?"card":"tap",{vol:.8})},{capture:!0});var wp=`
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
}`,gw=`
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
}`,yw="uniform sampler2D map; uniform vec4 cell; uniform float op; varying vec2 vUv; void main(){ float a = texture2D(map, cell.xy + vUv * cell.zw).a; if (a < 0.3) discard; gl_FragColor = vec4(0.04, 0.03, 0.06, op * (1.0 - vUv.y * 0.65)); }",xw=`#include <packing>
uniform sampler2D map; uniform vec4 cell; varying vec2 vUv; void main(){ if (texture2D(map, cell.xy + vUv * cell.zw).a < 0.4) discard; gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }`,G1=new yn(1,1,10,18).translate(0,.5,0),W1=new Ha(.36,.47,40).rotateX(-Math.PI/2),vw=["atk","hit","win","lose"],V1=null,_w=()=>V1??(V1=fetch("assets/demo/sd/views.json").then(n=>n.json()).catch(()=>({}))),bw=new qi(.34,28).rotateX(-Math.PI/2),Sl=class{constructor(e,t,i={}){re(this,"man",e);re(this,"opt",i);re(this,"root",new Ht);re(this,"body",new Ht);re(this,"mesh");re(this,"shadow");re(this,"blob");re(this,"ring");re(this,"u");re(this,"dir",1);re(this,"v",{});re(this,"maps",{});re(this,"nrm",null);re(this,"blank");re(this,"away",!1);re(this,"mood","base");re(this,"shot",-1);re(this,"off");re(this,"size");let s=this.size=t*ip(e.id),r=new Fs(new Uint8Array([128,128,255,255]),1,1);r.needsUpdate=!0;let o=new Fs(new Uint8Array([0,0,0,0]),1,1);o.needsUpdate=!0,this.blank=r,this.u={rig:{value:1},cell:{value:new Rt(0,0,1,1)},face:{value:o},fr:{value:new Rt(0,0,1,1)},fk:{value:0},fi:{value:0},map:{value:o},nrm:{value:r},L:{value:new C(-.55,.62,.62)},rimC:{value:new Ke("#bfe0ff")},walk:{value:0},legs:{value:0},bend:{value:0},breath:{value:0},squash:{value:1},cloth:{value:1},flash:{value:0},gray:{value:0},flip:{value:1},dim:{value:1},op:{value:.34}},this.mesh=new qe(G1,new $n({uniforms:this.u,vertexShader:wp,fragmentShader:gw,side:Jt})),this.mesh.scale.setScalar(s),this.mesh.rotation.x=-(i.tilt??0),this.body.add(this.mesh),i.cast&&(this.mesh.castShadow=!0,this.mesh.customDepthMaterial=new $n({uniforms:this.u,vertexShader:wp,fragmentShader:xw,side:Jt})),this.shadow=new qe(G1,new $n({uniforms:this.u,vertexShader:wp,fragmentShader:yw,transparent:!0,depthWrite:!1,side:Jt,polygonOffset:!0,polygonOffsetFactor:-2})),this.shadow.matrixAutoUpdate=!1,this.shadow.matrix.set(s,.42*s,0,0,0,0,0,.02,0,-.3*s,s,0,0,0,0,1),this.blob=new qe(bw,new Kt({color:"#000",transparent:!0,opacity:.36,depthWrite:!1})),this.blob.scale.set(s*.75,1,s*.42),this.blob.position.y=.015,i.ground!==!1&&this.root.add(this.shadow),this.root.add(this.blob,this.body),i.ring&&(this.ring=new qe(W1,new Kt({color:i.ring,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(s*.62),this.ring.position.y=.012,this.root.add(this.ring)),Pi(`assets/demo/sd/${e.id}.webp`,!1).then(l=>{l&&(this.maps.front=l,this.show())}),Pi(`assets/demo/sd/${e.id}_n.webp`,!1).then(l=>{l&&(this.nrm=l,this.show())}),_w().then(l=>{let c=this.v=l[e.id]??{};c.face&&(this.u.fr.value.set(...c.face),Pi(`assets/demo/sd/${e.id}_f.webp`,!1).then(u=>{u&&(this.u.face.value=u)})),c.back&&Pi(`assets/demo/sd/${e.id}_b.webp`,!1).then(u=>{u&&(this.maps.back=u,this.show())}),c.sheet&&Pi(`assets/demo/sd/${e.id}_s.webp`,!1).then(u=>{u&&(this.maps.sheet=u,this.show())}),this.show()});let a=Math.random()*6;this.off=Fn((l,c)=>{this.u.breath.value=Math.sin(c*2.6+a),this.u.legs.value<.01&&(this.u.walk.value+=l*1.6),this.maps.sheet&&this.show();let u=this.body.position.y;this.blob.material.opacity=.36/(1+u*.9),this.u.op.value=.34/(1+u*.6)})}dispose(){this.off(),this.root.removeFromParent()}face(e){this.dir=e<0?-1:1,this.show()}heading(e,t){this.away=t<-.3*Math.hypot(e,t),Math.abs(e)>.15&&(this.dir=e<0?-1:1),this.show()}front(){this.away=!1,this.show()}feel(e){this.mood=e,this.show()}show(){let e=this.u,t=this.maps,i=this.v.sheet,s=e.legs.value>.01;if(!!t.sheet&&!!i&&(this.shot>=0||s||this.away||!t.front||this.opt.side||this.mood==="base")&&i&&t.sheet){let l=this.shot>=0?2:this.away?1:0,c=this.shot>=0?this.shot:s&&i.walk>1?1+Math.floor(e.walk.value/(Math.PI*2)*i.walk)%i.walk:0;e.map.value=t.sheet,e.cell.value.set(c/i.cols,1-(l+1)/i.rows,1/i.cols,1/i.rows),e.rig.value=i.walk>1?0:1,e.nrm.value=this.blank,e.fk.value=0;let u=this.size*(i.k??1);this.mesh.scale.set(-u*this.dir,u,u),this.mesh.position.y=this.size*(i.y??0),e.flip.value=-this.dir;return}let o=this.away&&!!t.back;e.map.value=(o?t.back:t.front)??e.map.value,e.cell.value.set(0,0,1,1),e.rig.value=1,e.nrm.value=o?this.blank:this.nrm??this.blank;let a=vw.indexOf(this.mood);e.fk.value=!o&&a>=0&&this.v.face?1:0,e.fi.value=Math.max(0,a),this.mesh.scale.set(this.size*this.dir,this.size,this.size),this.mesh.position.y=0,e.flip.value=this.dir}stride(e,t=0){this.u.legs.value=1,this.u.walk.value=(e+t)*Math.PI*2;let i=Math.abs(Math.sin((e+t)*Math.PI*2)),s=!!this.maps.sheet&&(this.v.sheet?.walk??0)>1;this.body.position.y=i*(s?.03:.1)*this.size,this.u.squash.value=s?1:.95+i*.09,this.u.bend.value=s?0:.05,this.show()}rest(){this.u.legs.value=0,this.u.squash.value=1,this.u.bend.value=0,this.body.position.set(0,0,0),this.body.rotation.set(0,0,0)}async land(){await pe(200,e=>{this.u.squash.value=1-.2*Math.sin(e*Math.PI)*(1-e*.5)}),this.u.squash.value=1}async hurt(e=1){await pe(380,t=>{this.u.flash.value=Math.max(0,1-t*2.4)*.95,this.body.position.x=Math.sin(t*46)*.09*(1-t)*e,this.u.bend.value=-.22*this.dir*this.dir*Math.sin(t*Math.PI)*e}),this.u.flash.value=0,this.rest()}async cheer(e=2){for(let t=0;t<e;t++)await pe(300,i=>{let s=Math.sin(i*Math.PI);this.body.position.y=s*.22*this.size,this.u.squash.value=1+.12*s-.14*Math.max(0,i-.82)*5});this.rest()}async attack(e,t,i,s=!0){let r=this.man.motion??"칼",o=()=>{l||L1(r),l=!0},a=()=>{o(),i()},l=!1,c=this.man.motion??"칼",u=Math.sign(t.x-this.root.position.x)||1;this.face(u);let d=t.clone();d.y+=this.size*.5;let h=this.root.position.clone();h.y+=this.size*.5;let f=this.size,p=c==="칼"||c==="대도"||c==="창",y=Math.max(0,Math.abs(t.x-this.root.position.x)-f*.62);if(await pe(c==="대도"?240:180,m=>{let g=Ve.out(m);this.u.bend.value=-.2*g,this.u.squash.value=1-.1*g,this.body.position.x=-u*.12*f*g}),p)vs(r),await pe(110,m=>{let g=Ve.in(m);this.body.position.x=Lt(-u*.12*f,u*y,g),this.u.bend.value=Lt(-.2,.28,g),this.u.squash.value=Lt(.9,1.06,g),this.body.rotation.z=-u*.12*g,m+bh()/_e.scale/(110*_e.slow)>=1&&o()}),c==="창"?zt.thrust(e,d,u,f):zt.slash(e,d,u,f*(c==="대도"?1.45:1.1),c==="대도"?"#ffd68a":"#ffffff"),a(),await Ee(s?110:60),await pe(230,m=>{let g=Ve.io(m);this.body.position.x=u*y*(1-g),this.body.position.y=Math.sin(m*Math.PI)*.12*f,this.u.bend.value=.28*(1-g),this.body.rotation.z=-u*.12*(1-g),this.u.squash.value=1});else{if(c==="활"){if(this.v.sheet?.shoot){let m=this.v.sheet.shoot;this.u.squash.value=1,this.u.bend.value=0,await pe(420,g=>{this.shot=Math.min(m-4,Math.floor(g*(m-3))),this.show()}),pe(420,g=>{this.shot=Math.min(m-1,m-3+Math.floor(g*3)),this.show()}).then(()=>{this.shot=-1,this.show()})}else await Ee(90);vs(r),this.recoil(u),await zt.arrow(e,h,d)}else c==="화포"?(vs(r),zt.smoke(e,h.clone().add(new C(u*f*.4,0,.1)),f),this.recoil(u,1.8),await zt.ball(e,h,d),zt.smoke(e,d,f*1.1)):c==="부채"?(vs(r),this.swing(u),await zt.wind(e,h,d,f)):this.man.id==="C14"?(vs(r),this.swing(u),await zt.letters(e,h,d,f)):(vs(r),this.swing(u),this.man.id==="C13"&&zt.dove(e,h,u,f),await zt.ink(e,h,d,f));a(),await Ee(s?160:60)}this.rest()}async recoil(e,t=1){await pe(240,i=>{let s=Math.sin(i*Math.PI);this.body.position.x=-e*.1*t*s*this.size,this.u.bend.value=Lt(-.2,.05,i)*t})}async swing(e){await pe(260,t=>{this.u.bend.value=Lt(-.2,.2,Ve.back(t)),this.body.position.x=e*.12*this.size*Math.sin(t*Math.PI)})}static clockNow(){return _e.now}},Mw=[[0,.42],[-.62,-.26],[.62,-.26]],Oo=class{constructor(e,t,i,s){re(this,"size",t);re(this,"root",new Ht);re(this,"men");re(this,"ring");re(this,"turn",0);re(this,"goal",0);re(this,"off");this.men=e.map((r,o)=>new Sl(r,t*(o?1:1.12),{tilt:s})),this.men.forEach(r=>this.root.add(r.root)),this.ring=new qe(W1,new Kt({color:i,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(2.35),this.ring.position.y=.012,this.root.add(this.ring),this.place(),this.off=Fn(r=>{let o=Math.atan2(Math.sin(this.goal-this.turn),Math.cos(this.goal-this.turn));Math.abs(o)>.002&&(this.turn+=o*Math.min(1,r*11),this.place())})}place(){let e=Math.cos(this.turn),t=Math.sin(this.turn);this.men.forEach((i,s)=>{let[r,o]=Mw[s];i.root.position.set(r*e+o*t,0,(o*e-r*t)*.9)})}dispose(){this.off(),this.men.forEach(e=>e.dispose()),this.root.removeFromParent()}async step(e,t){let i=this.root.position.clone(),s=e.x-i.x,r=e.z-i.z;Math.hypot(s,r)>.05&&(this.goal=Math.atan2(s,r),this.men.forEach(o=>o.heading(s,r))),await pe(t,o=>{this.root.position.lerpVectors(i,e,o),this.men.forEach((a,l)=>a.stride(o,l*.17))}),Oe("step",{vol:.8}),this.rest()}rest(){this.men.forEach(e=>e.rest())}front(){this.goal=0,this.men.forEach(e=>e.front())}feel(e){this.men.forEach(t=>t.feel(e))}hop(e,t=0,i=0){this.men.forEach(s=>{s.body.position.y=e,s.body.rotation.z=t,s.body.rotation.y=i})}async land(){await Promise.all(this.men.map(e=>e.land()))}async cheer(e=2){await Promise.all(this.men.map((t,i)=>Ee(i*70).then(()=>t.cheer(e))))}};var Sw={plain:["","#fff6df","#3a2413"],center:["가운데","#ffc93f","#4a2105"],shortcut:["지름길","#ffc93f","#4a2105"],treasure:["보물","#43b36b","#fff"],warp:["워프","#2aa9c4","#fff"],fwd:["역참","#f2c14a","#3a2005"],back:["진창","#4b3828","#ffe9c4"],foe:["상대","#d43c30","#fff"],goal:["도착","#7c2fb0","#fff"]},Mh=class{constructor(e,t,i,s,r,o=1){re(this,"faces",i);re(this,"dice",s);re(this,"cfg",r);re(this,"big",o);re(this,"group",new Ht);re(this,"marks",[]);for(let a of t){let[l,c,u]=Sw[a.kind],d=`${a.steps}${l?` ${l}`:""}`,h=l?92+l.length*50:96,f=xt(h,96,m=>{m.fillStyle=c,m.strokeStyle="#2a120a",m.lineWidth=7,m.beginPath(),m.roundRect(5,5,h-10,86,43),m.fill(),m.stroke(),m.fillStyle=u,m.font='700 60px "Demo Body", "Gowun Batang", serif',m.textAlign="center",m.textBaseline="middle",m.fillText(d,h/2,51)}),p=new Us(new us({map:f,transparent:!0,depthTest:!1,depthWrite:!1})),y=l?.98:.86;p.position.copy(e.pos(a.node)),p.position.y+=a.foe!==null?2.9:a.kind==="fwd"||a.kind==="back"?1.35:.35,p.renderOrder=8,this.group.add(p),this.marks.push({s:p,spot:a,w:y*h/96,h:y})}e.group.add(this.group),this.zone("mid")}zone(e){let t=Lo(this.faces,this.dice,e,this.cfg),i=Lo(this.faces,this.dice,"mid",this.cfg),s=(r,o)=>o.atLeast?r.slice(o.steps).reduce((a,l)=>a+l,0):r[o.steps]??0;for(let{s:r,spot:o,w:a,h:l}of this.marks){let c=s(t,o)-s(i,o),u=e==="mid"?1:c>1e-6?1.22:.86;r.material.opacity=e==="mid"||c>1e-6?1:.72,r.scale.set(a*u*this.big,l*u*this.big,1)}}dispose(){this.group.removeFromParent();for(let{s:e}of this.marks)e.material.map?.dispose(),e.material.dispose()}};var Q1='"Demo Brush","East Sea Dokdo",serif',ww="700 ",Ew='"Demo Body","Gowun Batang",serif',Ft="#241512",tt="#d23a2c",xn="#2f74a8",si="#e5a52c",Ep=n=>{let e={};e.l=(i,s=8,r=Ft)=>{n.strokeStyle=r,n.lineWidth=s,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(...i[0]);for(let o=1;o<i.length-1;o++){let a=[(i[o][0]+i[o+1][0])/2,(i[o][1]+i[o+1][1])/2];o==i.length-2?n.quadraticCurveTo(...i[o],...i[o+1]):n.quadraticCurveTo(...i[o],...a)}i.length==2&&n.lineTo(...i[1]),n.stroke()},e.k=(i,s=8,r=Ft)=>{n.strokeStyle=r,n.lineWidth=s,n.lineCap=n.lineJoin="round",n.beginPath(),i.forEach((o,a)=>a?n.lineTo(...o):n.moveTo(...o)),n.stroke()},e.f=(i,s,r=6)=>{n.beginPath(),i.forEach((o,a)=>a?n.lineTo(...o):n.moveTo(...o)),n.closePath(),n.fillStyle=s,n.fill(),r&&(n.strokeStyle=Ft,n.lineWidth=r,n.lineJoin="round",n.stroke())},e.o=(i,s,r,o="#fff",a=7,l=r)=>{n.beginPath(),n.ellipse(i,s,r,l,0,0,7),n.fillStyle=o,n.fill(),a&&(n.strokeStyle=Ft,n.lineWidth=a,n.stroke())},e.gat=(i,s,r=24,o=0,a=0)=>{n.save(),n.translate(i,s),n.rotate(o),a&&(e.l([[-r*.8,2],[-r*1.6,r*.5],[-r*2.1,r*.2]],3.5,tt),e.l([[r*.8,2],[r*.4,r*.8],[-r*.3,r*1.1]],3.5,tt)),n.beginPath(),n.ellipse(0,0,r*1.78,r*.3,0,0,7),n.fillStyle="#2b2220",n.fill(),n.strokeStyle=Ft,n.lineWidth=5,n.stroke(),n.strokeStyle="#8d7f78",n.lineWidth=2,n.beginPath(),n.ellipse(0,1,r*1.4,r*.18,0,.3,2.8),n.stroke(),e.f([[-r*.56,-1],[-r*.44,-r*1.12],[r*.44,-r*1.12],[r*.56,-1]],"#2b2220",5),n.beginPath(),n.ellipse(0,-1,r*.56,r*.12,0,0,Math.PI),n.fillStyle="#2b2220",n.fill(),e.k([[-r*.28,-r*.78],[-r*.33,-r*.42]],3,"#8d7f78"),n.restore()},e.head=(i,s,r=1,o="o",a=24,l=1)=>{e.o(i,s,a),l&&(e.l([[i-a*1.02,s-a*.6],[i-a*1.2,s+a*.9],[i-1,s+a*1.42]],3,tt),e.l([[i+a*1.02,s-a*.6],[i+a*1.2,s+a*.9],[i+1,s+a*1.42]],3,tt),e.o(i,s+a*1.45,4,si,2.5));let c=r*7;if(o=="x")for(let u of[-9,9])for(let d of[1,-1])e.k([[i+u+c-4,s-4*d-3],[i+u+c+4,s+4*d-3]],4);else if(o=="wide")for(let u of[-9,9])e.o(i+u+c,s-5,7,"#fff",3.5),e.o(i+u+c+r*2,s-5,2.4,Ft,0);else for(let u of[-8,8])e.o(i+u+c,s-4,3.4,Ft,0);o=="wide"||o=="shout"?e.o(i+c,s+11,o=="shout"?9:6,o=="shout"?tt:Ft,o=="shout"?4:0,o=="shout"?8:5):o=="smile"?e.l([[i+c-8,s+7],[i+c,s+14],[i+c+8,s+7]],4):o=="flat"?e.k([[i+c-7,s+10],[i+c+6,s+9]],4):e.l([[i+c-7,s+12],[i+c,s+7],[i+c+7,s+12]],4),l&&e.gat(i,s-a*.86,a,r*-.05)},e.puff=(i,s,r)=>{for(let[o,a,l]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])e.o(i+o*r,s+a*r,r*l,"#fff",5);e.o(i,s+r*.15,r*.85,"#fff",0)},e.drop=(i,s,r=1)=>{n.beginPath(),n.moveTo(i,s-9*r),n.quadraticCurveTo(i+8*r,s+4*r,i,s+7*r),n.quadraticCurveTo(i-8*r,s+4*r,i,s-9*r),n.fillStyle=xn,n.fill(),n.strokeStyle=Ft,n.lineWidth=3,n.stroke()},e.man=(i,s,r=1,o="o",a=[-22,22],l=[22,22],c=20,u=1,d=[[-15,34],[15,34]])=>{let h=s+c+5,f=h+36;e.l([[i,h],[i,(h+f)/2],[i,f]]);for(let p of[a,l])p&&e.k([[i,h+9],[i+p[0]*.6,h+9+p[1]*.35],[i+p[0],h+9+p[1]]]);for(let p of d)e.k([[i,f],[i+p[0],f+p[1]]]);e.head(i,s,r,o,c,u)};let t={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};return e.die=(i,s,r,o,a=0,l="#fff")=>{n.save(),n.translate(i,s),n.rotate(a),n.beginPath(),n.roundRect(-r/2,-r/2,r,r,r*.2),n.fillStyle=l,n.fill(),n.strokeStyle=Ft,n.lineWidth=6,n.stroke();for(let[c,u]of t[o])e.o(c*r*.25,u*r*.25,r*(o==1?.15:.085),o==1?tt:Ft,0);n.restore()},e.txt=(i,s,r,o,a=Ft,l=0)=>{n.save(),n.translate(s,r),n.rotate(l),n.font=o*1.18+"px "+Q1,n.textAlign="center",n.textBaseline="middle",n.lineWidth=7,n.lineJoin="round",n.strokeStyle=a=="#fff"?Ft:"#fff",n.strokeText(i,0,0),n.fillStyle=a,n.fillText(i,0,0),n.restore()},e.gob=(i,s,r,o=34)=>{e.f([[i-9,s-o+6],[i-2,s-o-30],[i+10,s-o+6]],si,6),e.o(i,s,o,r,7),e.o(i-12,s-7,9,"#fff",4),e.o(i+13,s-7,9,"#fff",4),e.o(i-9,s-6,3.4,Ft,0),e.o(i+16,s-6,3.4,Ft,0),e.f([[i-18,s+8],[i+20,s+8],[i+12,s+22],[i-10,s+22]],Ft,3),e.f([[i-12,s+9],[i-4,s+9],[i-8,s+17]],"#fff",0),e.f([[i+6,s+9],[i+14,s+9],[i+10,s+17]],"#fff",0),e.k([[i-28,s-20],[i-6,s-15]],5),e.k([[i+28,s-20],[i+8,s-15]],5),e.gat(i-1,s-o-13,24,.12)},e.scroll=(i,s,r,o,a="#fff8e6")=>{e.f([[i-r/2,s-o/2],[i+r/2,s-o/2],[i+r/2,s+o/2],[i-r/2,s+o/2]],a,6);for(let l of[-1,1])e.k([[i-r/2-8,s+l*o/2],[i+r/2+8,s+l*o/2]],11,"#8a4a24")},e.flag=(i,s,r,o=1)=>{e.k([[i,s],[i,s+76]],6),e.f([[i,s],[i+o*44,s+10],[i,s+28]],r,5)},e.book=(i,s,r,o)=>{e.f([[i-r/2,s-r*.62],[i+r/2,s-r*.62],[i+r/2,s+r*.62],[i-r/2,s+r*.62]],o,7);for(let a of[-.4,-.13,.13,.4])e.k([[i+r/2,s+a*r*1.1],[i+r/2-9,s+a*r*1.1]],4,"#fff");e.f([[i-r*.36,s-r*.5],[i-r*.08,s-r*.5],[i-r*.08,s+r*.22],[i-r*.36,s+r*.22]],"#fff8e6",3)},e},$1=n=>e=>{e.gob(66,60,n?"#e0735f":"#6f9fd8"),e.l([[66,96],[66,112],[66,126]],9),e.k([[66,126],[50,164]],9),e.k([[66,126],[84,164]],9),e.k([[66,104],[96,98],[112,66]],9),e.f([[104,70],[118,74],[140,10],[112,2]],"#a66a35",7);for(let[t,i]of[[116,22],[128,34],[112,42]])e.o(t,i,3.5,Ft,0);e.f([[132,96],[158,88],[152,108],[162,120],[152,146],[128,146]],"#fff",6),e.f([[172,86],[198,92],[198,142],[170,148],[180,122],[168,108]],"#fff",6),e.k([[164,70],[160,84]],5,tt),e.k([[180,66],[178,78]],5,tt),e.txt(n?"홀":"짝",164,40,40,tt,.1)},X1=n=>e=>{e.man(44,46,1,"flat",[-20,24],[44,-12]),e.f([[92,20],[140,14],[146,112],[98,118]],"#f7d774",7),e.txt(n?"홀":"짝",119,46,38,tt,-.06),e.l([[108,72],[134,74],[112,86],[136,90],[118,102]],5,tt),e.die(172,134,38,n?5:6,.3),e.k([[154,112],[190,156]],8,tt),e.k([[192,114],[152,156]],8,tt)},q1=n=>e=>{let t=n?[[0,1.25]]:[[0,1]],i=t[0][1];e.f([[42,150],[34,96],[52,104],[58,44-10*i],[82,70],[100,14-12*i],[122,66],[146,40-10*i],[148,102],[168,92],[158,150]],si,7),e.f([[66,150],[64,112],[80,118],[100,76],[120,116],[136,110],[134,150]],tt,0),e.man(100,62,1,"shout",[-34,-26],[34,-26]),e.txt(n?"+50":"+25",166,16,30,tt)},Tw={삼십육계(n){n.k([[8,52],[40,52]],6),n.k([[2,78],[30,78]],6),n.k([[14,104],[36,104]],6),n.puff(40,142,17),n.puff(74,152,10),n.l([[124,66],[112,88],[98,106]]),n.k([[118,80],[142,92],[160,76]]),n.k([[118,80],[92,78],[76,94]]),n.k([[98,106],[130,116],[126,146],[142,148]]),n.k([[98,106],[84,130],[56,122],[50,132]]),n.head(134,42,1,"wide",26,0),n.l([[126,14],[132,7],[137,15]],5),n.gat(80,0,24,-.42,1),n.drop(98,38),n.drop(82,52,.8),n.k([[158,10],[166,0]],5,tt),n.k([[168,26],[180,20]],5,tt)},축지법(n){let e=(t,i,s)=>{n.f([[t,i],[t-s*50,i-40],[t-s*38,i-20],[t-s*54,i-14],[t-s*36,i-4],[t-s*44,i+8],[t-s*6,i+16]],"#fff",6)};n.l([[112,58],[108,80],[100,100]]),n.k([[109,74],[136,62],[154,42]]),n.k([[109,74],[84,70],[66,52]]),n.k([[100,100],[134,104],[146,126]]),n.k([[100,100],[88,122],[60,130]]),e(142,128,1),e(58,130,1),n.f([[132,122],[156,120],[176,134],[172,144],[138,144]],si),n.f([[46,124],[68,122],[88,136],[84,146],[50,146]],si),n.head(116,34,1,"smile",24),n.l([[14,164],[60,158],[100,166],[150,158],[190,164]],5,"#8b6a4a")},순풍(n){n.l([[6,40],[60,28],[84,44],[70,60],[54,48]],6,xn),n.l([[2,78],[54,70],[78,80]],6,xn),n.l([[8,112],[54,104],[74,122],[58,136],[46,122]],6,xn),n.f([[112,60],[62,58],[48,84],[72,82],[60,108],[106,86]],tt),n.l([[118,58],[112,84],[106,106]]),n.k([[115,72],[142,84],[166,72]]),n.k([[115,72],[132,96],[156,100]]),n.k([[106,106],[136,122],[164,116]]),n.k([[106,106],[98,132],[72,146]]),n.head(126,34,1,"smile",24)},함정(n){n.o(100,140,82,"#3a231d",7,22),n.k([[18,132],[4,112]],6),n.k([[182,132],[196,112]],6),n.k([[34,124],[26,104]],6),n.k([[166,124],[176,104]],6),n.f([[62,86],[138,86],[134,124],[66,124]],"#fff",7),n.o(100,58,52,"#fff",8,46),n.f([[72,94],[128,94],[124,120],[76,120]],"#fff",0),n.o(80,62,13,Ft,0,15),n.o(120,62,13,Ft,0,15),n.o(83,58,4,tt,0),n.o(117,58,4,tt,0),n.f([[100,78],[92,92],[108,92]],Ft,0);for(let e of[84,100,116])n.k([[e,104],[e,122]],5);n.l([[50,34],[40,90],[58,130]],3.5,tt),n.l([[150,34],[160,90],[142,130]],3.5,tt),n.gat(100,16,44,.06)},함성(n){n.l([[58,78],[60,102],[58,124]]),n.k([[59,92],[84,96],[92,70]]),n.k([[59,92],[36,84],[24,62],[34,48]]),n.k([[58,124],[42,146],[30,164]]),n.k([[58,124],[74,144],[88,162]]),n.head(62,50,1,"shout",27);for(let[e,t,i]of[[108,22,0],[122,8,0],[0,0,0]])e&&n.l([[e,t+22],[e+16,58],[e,94-t+12]],7,tt);n.l([[142,2],[166,56],[142,112]],7,tt),n.f([[172,30],[196,24],[186,46],[199,52],[176,84],[182,60],[168,56]],si,5)},방패막이(n,e){n.l([[58,84],[64,106],[56,124]]),n.k([[62,98],[88,98],[104,92]]),n.k([[62,98],[82,116],[104,114]]),n.k([[56,124],[34,134],[30,160],[16,162]]),n.k([[56,124],[72,140],[66,162],[80,162]]),n.head(56,56,1,"o",25),n.f([[98,48],[128,38],[156,50],[154,108],[127,142],[100,110]],xn,8),n.o(127,84,19,tt,5),e.beginPath(),e.arc(127,84,16.5,0,Math.PI),e.fillStyle="#1d3f7c",e.fill(),n.o(118.8,84,8.2,tt,0),n.o(135.2,84,8.2,"#1d3f7c",0);for(let t of[52,84,116])n.k([[198,t-10],[162,t]],5),n.k([[172,t-10],[162,t],[174,t+8]],5);n.drop(24,34)},뒤바꾸기(n){for(let[e,t,i]of[[38,1,"wide"],[162,-1,"smile"]])n.l([[e,82],[e,104],[e,122]]),n.k([[e-24,84],[e,98],[e+24,84]]),n.k([[e-16,152],[e,122],[e+16,152]]),n.head(e,56,t,i,24);n.l([[66,8],[100,-26],[132,2]],8,tt),n.k([[134,-18],[135,6],[112,4]],8,tt),n.l([[138,136],[100,166],[66,142]],8,xn),n.k([[66,162],[62,138],[86,138]],8,xn)},"물귀신 작전"(n){n.l([[110,56],[108,76],[100,94]]),n.k([[109,70],[138,60],[152,38]]),n.k([[109,70],[84,56],[72,34]]),n.k([[100,94],[134,96],[144,74]]),n.k([[100,94],[88,116],[84,132]]),n.head(114,32,1,"wide",23),n.f([[0,136],[24,126],[48,138],[74,126],[100,138],[126,126],[152,138],[178,126],[200,136],[200,170],[0,170]],xn,6),n.k([[82,164],[84,136]],15,"#7fb77e");for(let e of[-13,-4,5,14])n.l([[84,138],[84+e,126],[84+e*.8,112]],6,"#7fb77e");n.o(136,150,11,"#e9fff0",4),n.o(158,152,11,"#e9fff0",4),n.o(134,149,3.5,Ft,0),n.o(156,151,3.5,Ft,0),n.drop(164,30),n.drop(56,24)},역마(n){n.f([[52,74],[128,70],[142,96],[128,112],[58,112],[42,96]],"#b98045",7),n.f([[128,74],[150,34],[178,44],[186,60],[164,66],[146,96]],"#b98045",7),n.o(164,50,3.5,Ft,0),n.k([[150,34],[152,22],[160,36]],6),n.l([[46,82],[20,86],[14,112]],8);for(let[e,t,i,s]of[[62,110,34,146],[74,112,60,150],[118,112,146,140],[126,110,164,150]])n.k([[e,t],[(e+i)/2+6,(t+s)/2-2],[i,s]]);n.k([[96,72],[94,40]]),n.k([[95,52],[124,60],[142,66]]),n.k([[95,52],[72,58],[70,40]]),n.head(94,16,1,"smile",20),n.k([[4,60],[24,60]],6),n.k([[0,136],[20,136]],6)},"천리 짚신"(n){n.man(62,34,1,"smile",[-22,-22],[26,-24],20,1,[[-26,30],[32,20]]);for(let[e,t,i]of[[128,96,-.2],[138,138,.05]]){n.l([[e-34,t+6],[e-38,t-10],[e,t-14],[e+40,t-8],[e+42,t+10],[e,t+14],[e-34,t+8]],15,"#d9a94e");for(let s of[-18,0,18])n.k([[e+s,t-9],[e+s+6,t+9]],4,"#8a5a24");n.l([[e-20,t-10],[e+6,t-26],[e+26,t-8]],5,"#8a5a24")}n.txt("+1",172,44,44,tt,.1),n.l([[6,162],[60,156],[100,164]],5,"#8b6a4a")},길눈(n){n.k([[100,168],[100,104]],8,"#8b6a4a"),n.f([[106,40],[172,32],[190,48],[172,64],[106,60]],si,6),n.f([[94,72],[34,66],[16,82],[34,98],[94,94]],xn,6),n.k([[100,28],[100,168]],9,"#8a4a24"),n.txt("?",60,82,24,"#fff"),n.txt("!",146,48,26,tt),n.man(150,98,-1,"smile",[-26,-6],[18,20],19,1,[[-14,30],[14,30]]),n.man(48,122,1,"wide",null,null,14,1,[])},"화친 서찰"(n){n.man(36,48,1,"smile",[-16,24],[34,4]),n.man(164,48,-1,"smile",[-34,4],[16,24]),n.f([[72,72],[128,72],[128,110],[72,110]],"#fff8e6",6),n.k([[72,72],[100,94],[128,72]],5),n.o(100,96,9,tt,4),n.f([[84,30],[100,14],[116,30],[100,48]],tt,0),n.o(91,22,11,tt,0),n.o(109,22,11,tt,0)},"기세 북돋움":q1(0),"큰 기세":q1(1),헛소문(n){n.man(40,56,1,"o",[-14,24],[26,-14],20),n.man(150,58,-1,"wide",[-14,24],[24,-34],20),n.o(98,16,42,"#fff",6,26),n.f([[70,34],[58,50],[86,40]],"#fff",5),n.k([[70,33],[84,38]],8,"#fff"),n.txt("뒷담",98,17,30,Ft),n.txt("-25",176,18,24,xn,.1),n.k([[76,74],[90,70]],5),n.k([[78,84],[94,86]],5)},진흙탕(n){n.man(92,40,1,"x",[-40,-14],[42,-22],22,1,[]),n.f([[8,122],[40,108],[84,112],[130,106],[176,112],[194,130],[182,158],[120,166],[54,164],[14,152]],"#7a5230",7),n.k([[78,118],[74,100]],8,"#7a5230"),n.k([[108,116],[112,98]],8,"#7a5230"),n.o(44,136,9,"#94683f",4),n.o(150,140,12,"#94683f",4),n.o(24,90,6,"#7a5230",3),n.o(166,86,7,"#7a5230",3),n.txt("-2",168,40,36,xn)},흉년(n){n.o(160,28,24,si,6);for(let e=0;e<8;e++){let t=e*.785;n.k([[160+Math.cos(t)*31,28+Math.sin(t)*31],[160+Math.cos(t)*41,28+Math.sin(t)*41]],5,si)}n.man(58,52,1,"x",[-18,30],[20,30],20,1,[[-24,30],[26,30]]),n.o(116,134,24,"#fff",6,10),n.f([[92,134],[140,134],[128,158],[104,158]],"#fff",6),n.txt("텅",116,118,18,Ft);for(let e of[160,182])n.l([[e,160],[e+3,136],[e-6,116]],5,"#a98b45"),n.l([[e-6,116],[e-16,114],[e-18,124]],5,"#a98b45");n.l([[4,164],[100,166],[198,164]],5,"#8b6a4a")},"외적 침입"(n){for(let[e,t,i]of[[142,26,tt],[166,44,"#4b2f4f"],[112,44,"#4b2f4f"]])n.flag(e,t-22,i);n.f([[100,162],[104,100],[128,84],[148,96],[170,84],[194,100],[198,162]],"#4a4248",7);for(let e of[122,150,178])n.o(e,112,15,"#6b6068",5),n.f([[e-15,108],[e,88],[e+15,108]],"#322b30",5),n.k([[e-7,113],[e-2,116]],4,tt),n.k([[e+7,113],[e+2,116]],4,tt);n.man(40,60,1,"wide",[-26,-20],[-14,-26],20,1,[[-24,28],[8,34]]),n.drop(70,44)},"도깨비 장난"(n){n.f([[20,132],[60,112],[140,112],[180,132],[140,154],[60,154]],"#5b3a68",7),n.txt("꽝",100,133,34,"#fff"),n.gob(100,54,"#8dbb6a",32),n.k([[72,72],[44,92],[52,112]],8),n.k([[128,72],[158,90],[150,110]],8),n.f([[178,30],[184,44],[198,46],[187,56],[191,70],[178,62],[165,70],[169,56],[158,46],[172,44]],si,5)},소매치기(n){n.man(148,46,1,"smile",[-14,26],[24,16],20),n.f([[126,84],[146,84],[146,106],[126,106]],"#8a4a24",5),n.k([[58,80],[84,82],[120,94]],8),n.l([[60,72],[50,92],[44,112]]),n.k([[44,112],[68,126],[62,156]]),n.k([[44,112],[26,132],[8,138]]),n.head(66,52,1,"smile",20),n.k([[52,46],[90,46]],11),n.o(66,46,3,"#fff",0),n.o(80,46,3,"#fff",0),n.f([[104,58],[128,52],[136,84],[112,90]],tt,5),n.k([[113,66],[126,78]],4,si),n.k([[126,64],[114,80]],4,si)},새옹지마(n){n.o(100,84,70,"#eef4e6",7,68),n.l([[56,30],[22,84],[56,138]],8,xn),n.k([[36,130],[58,140],[62,116]],8,xn),n.l([[144,138],[178,84],[144,30]],8,tt),n.k([[164,38],[142,28],[138,52]],8,tt),n.head(100,46,1,"smile",20),n.l([[100,72],[100,82],[100,88]]),n.k([[84,130],[116,130]],5),n.head(100,112,-1,"x",17,0)},"병법 베끼기"(n){n.man(38,48,1,"smile",[-14,26],[40,20],20),n.k([[74,108],[90,84]],7,"#8a4a24"),n.f([[70,116],[80,104],[72,102]],Ft,2),n.scroll(116,112,56,64),n.die(116,98,22,3),n.die(116,126,22,5),n.man(174,46,1,"flat",[-14,20],[14,22],18),n.die(172,136,30,6,.1),n.l([[92,28],[116,10],[140,26]],6,tt),n.k([[98,12],[90,30],[108,32]],6,tt)},병법서(n){n.man(58,52,1,"smile",[-6,20],[34,12],22),n.book(136,92,64,xn),n.o(100,-2,17,"#ffe27a",6),n.k([[93,20],[107,20]],6);for(let[e,t]of[[74,-8],[128,-8],[82,-24],[118,-24]])n.k([[e,t],[e+(100-e)*.2,t+4]],5,si);n.txt("+1",176,30,38,tt,.1)},"홀수 부적":X1(1),"짝수 부적":X1(0),"홀수 도깨비":$1(1),"짝수 도깨비":$1(0),구원병(n){n.flag(22,20,tt);for(let[e,t]of[[62,64],[142,64]])n.man(e,t,1,"o",[-14,22],[18,-14],16);for(let e of[80,160])n.k([[e,30],[e,140]],5,"#8a4a24");n.f([[74,30],[80,12],[86,30]],"#d9dde2",4),n.f([[154,30],[160,12],[166,30]],"#d9dde2",4),n.man(102,56,1,"shout",[-20,18],[32,-40],22),n.txt("돌격!",164,2,28,tt,.1)},"모 아니면 도"(n){n.man(40,56,1,"shout",[-22,-28],[24,-34],20);for(let[e,t,i,s]of[[96,30,-.7,1],[130,16,-.1,1],[164,36,.5,1],[142,66,1.1,0]]){let r=Math.cos(i)*27,o=Math.sin(i)*27;n.k([[e-r,t-o],[e+r,t+o]],21),n.k([[e-r,t-o],[e+r,t+o]],12,s?"#f0d6a0":"#a66a35"),s&&n.k([[e-6,t-4],[e+6,t+4]],4)}n.txt("모!",112,120,46,tt,-.1),n.txt("도…",170,134,30,xn,.1)},"한 번 더"(n){n.man(46,48,1,"shout",[-22,20],[36,-20],20),n.die(126,96,56,6,.18),n.l([[86,60],[122,30],[168,60]],8,tt),n.k([[172,34],[170,64],[142,60]],8,tt),n.die(182,142,26,1,-.2,"#e8ddcc")},"다시 한 판"(n){n.man(46,80,1,"x",[-20,-26],[26,-26],20,1,[[-26,16],[30,10]]),n.flag(98,20,"#fff",1),n.man(156,50,-1,"flat",[-20,26],[20,-24],20),n.txt("무효!",80,8,36,tt,-.08),n.l([[120,146],[146,166],[178,146]],7,xn),n.k([[126,164],[118,144],[138,142]],7,xn)}},Y1={삼십육계:"전투를 한 번 피해요",축지법:"1~10칸 랜덤 이동",역마:"4칸 앞이나 뒤로","천리 짚신":"2턴 동안 이동 +1",길눈:"지나가며 꺾어요","화친 서찰":"삼십육계 1장 얻기","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%",헛소문:"상대들 기세 -25%",진흙탕:"상대 이동 -2칸",흉년:"모두 주사위 -1개","외적 침입":"길에 외적을 세워요","도깨비 장난":"밟은 칸을 꽝으로",소매치기:"상대 카드 1장 뺏기",새옹지마:"앞사람과 자리 바꿈","병법 베끼기":"상대 주사위 절반 추가",병법서:"끝까지 지혜 +1","홀수 부적":"홀수면 1개 지워요","짝수 부적":"짝수면 1개 지워요","홀수 도깨비":"상대 합이 홀수면 절반","짝수 도깨비":"상대 합이 짝수면 절반",구원병:"꼴찌일수록 +1~3","모 아니면 도":"짝수 1.5배, 홀수 절반","한 번 더":"낮은 눈 다시 굴려요","다시 한 판":"지면 다시 싸워요",순풍:"다음 이동이 커져요",함정:"밟으면 뒤로 가요",함성:"전투 주사위 +1개",방패막이:"밀리는 칸이 절반",뒤바꾸기:"두 점수를 맞바꿔요","물귀신 작전":"지면 같이 밀려요"},Z1={이동:["축지법","역마","천리 짚신","순풍","길눈","화친 서찰","새옹지마"],방해:["함정","진흙탕","헛소문","흉년","외적 침입","도깨비 장난","소매치기"],전투:["삼십육계","함성","병법 베끼기","병법서","홀수 부적","짝수 부적","홀수 도깨비","짝수 도깨비","모 아니면 도","한 번 더","방패막이","구원병"],결과:["뒤바꾸기","물귀신 작전","다시 한 판"],기세:["기세 북돋움","큰 기세"]},Aw={이동:"#2c6fa3",방해:"#57355c",전투:"#c5322a",결과:"#2f7d5b",기세:"#d08a1e"},K1={};for(let n in Z1)for(let e of Z1[n])K1[e]=Aw[n];function Tp(n,e,t){let i=e*1.4,s=e/250;n.save(),n.fillStyle=K1[t],n.beginPath(),n.roundRect(0,0,e,i,e*.06),n.fill(),n.clip(),n.scale(s,s),n.strokeStyle="#ffcf5c",n.lineWidth=7,n.strokeRect(9,9,232,332),n.fillStyle="#fbf1da",n.beginPath(),n.moveTo(22,24),n.lineTo(228,21),n.lineTo(229,222),n.lineTo(23,224),n.closePath(),n.fill(),n.save(),n.clip(),n.translate(40,74),n.scale(.85,.86),Tw[t](Ep(n),n),n.restore(),n.textAlign="center",n.fillStyle="#fff3d2",n.font=`${t.length>5?44:54}px ${Q1}`,n.fillText(t,125,274),n.font=`${ww}${Y1[t].length>11?19:21}px ${Ew}`,n.fillText(Y1[t],125,314),n.restore()}function Ap(n,e){let t=e*1.4,i=e/250;n.save();let s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#5e1512"),s.addColorStop(.5,"#8a241c"),s.addColorStop(1,"#430d0b"),n.fillStyle=s,n.beginPath(),n.roundRect(0,0,e,t,e*.06),n.fill(),n.clip(),n.scale(i,i),n.strokeStyle="#e0a83c66",n.lineWidth=3;for(let r=28;r<340;r+=42)for(let o=28;o<240;o+=42)n.strokeRect(o,r,26,26),n.beginPath(),n.moveTo(o+13,r),n.lineTo(o+13,r+26),n.moveTo(o,r+13),n.lineTo(o+26,r+13),n.stroke();n.strokeStyle="#ffcf5c",n.lineWidth=7,n.strokeRect(9,9,232,332),n.lineWidth=3,n.strokeRect(19,19,212,312),Rp(n,125,175,52),n.restore()}function Rp(n,e,t,i){n.save(),n.translate(e,t),n.rotate(-.5),n.beginPath(),n.arc(0,0,i*1.16,0,7),n.fillStyle="#ffcf5c",n.fill();let s=(r,o)=>{n.beginPath(),n.arc(0,0,i,r,r+Math.PI),n.fillStyle=o,n.fill()};s(Math.PI,"#d23a2c"),s(0,"#2f63a8"),n.beginPath(),n.arc(-i/2,0,i/2,0,7),n.fillStyle="#d23a2c",n.fill(),n.beginPath(),n.arc(i/2,0,i/2,0,7),n.fillStyle="#2f63a8",n.fill(),n.restore()}function ki(n,e){let t=document.createElement("canvas"),i=Math.min(3,devicePixelRatio||1);t.width=Math.round(e*i),t.height=Math.round(e*1.4*i),t.style.width=`${e}px`,t.style.height=`${e*1.4}px`;let s=t.getContext("2d");return n?Tp(s,t.width,n):Ap(s,t.width),t}var wl=new C;function pi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;wl.copy(e),wl[i]=0,wl.normalize();let c=.5*o/(o+a),u=1-wl.angleTo(n)/l;return Math.sign(wl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Sh=class n extends Vn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new C,m=.5/o;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),f[v+0]=pi(y,c,"z","y",r,i),f[v+1]=1-pi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[v+0]=1-pi(y,c,"z","y",r,i),f[v+1]=1-pi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[v+0]=1-pi(y,c,"x","z",r,e),f[v+1]=pi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[v+0]=1-pi(y,c,"x","z",r,e),f[v+1]=1-pi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[v+0]=1-pi(y,c,"x","y",r,e),f[v+1]=1-pi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[v+0]=pi(y,c,"x","y",r,e),f[v+1]=1-pi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var J1={"0":"M33 313Q33 390 42 450Q52 511 81 553Q110 595 162 618Q215 640 301 640Q388 640 440 618Q493 595 522 553Q550 511 559 450Q568 389 568 312Q568 236 558 175Q549 114 520 72Q492 30 440 8Q387 -15 301 -15Q215 -15 162 8Q110 30 81 72Q52 115 42 176Q33 237 33 313M239 426L239 146L281 146Q326 146 344 156Q362 165 362 199L362 479L315 479Q271 479 255 470Q239 461 239 426","1":"M566 160L454 160L454 625L296 625L66 573L66 413L244 425L244 160L66 160L66 0L566 0","2":"M75 453L49 602Q177 640 300 640Q358 640 406 634Q453 627 487 606Q521 586 540 547Q558 508 558 442Q558 393 546 358Q534 324 502 296Q470 268 413 243Q356 218 266 188L266 160L548 160L548 0L35 0L35 125Q35 153 38 176Q42 200 52 221Q61 242 78 262Q94 281 119 302Q133 314 152 325Q170 336 192 346Q213 357 236 367Q258 377 278 386Q298 395 314 402Q330 410 343 416L343 470Q320 472 300 474Q279 475 260 475Q166 475 75 453","3":"M177 385L349 405L349 470Q334 472 310 474Q286 475 252 475Q186 475 85 454L59 602Q182 640 295 640Q341 640 386 637Q432 634 468 618Q504 603 526 571Q548 539 548 481Q548 381 465 337L465 332Q564 292 564 183Q564 113 538 74Q513 34 471 14Q429 -6 376 -10Q323 -15 269 -15Q160 -15 47 11L75 176Q172 153 236 153Q303 153 349 159L349 223L177 240","4":"M524 0L524 100L589 100L589 272L524 272L524 625L170 625L16 225L16 100L324 100L324 0M324 475L324 272L225 272L314 475","5":"M42 11L70 176Q167 153 237 153Q308 153 354 159L354 209L279 217Q217 223 176 233Q135 243 110 260Q86 276 76 302Q66 327 66 365Q66 370 68 435Q71 500 76 625L531 625L516 453L279 467L279 416L338 409Q404 401 448 385Q492 369 519 344Q546 320 558 286Q569 253 569 209Q569 146 552 103Q535 60 512 37Q492 19 464 8Q436 -2 404 -8Q373 -13 341 -14Q309 -15 283 -15Q155 -15 42 11","6":"M565 200Q565 133 546 92Q526 50 491 26Q456 2 407 -6Q358 -15 300 -15Q225 -15 174 4Q123 23 92 63Q61 103 48 165Q35 227 35 312Q35 399 50 461Q65 523 101 563Q137 603 198 622Q258 640 349 640Q368 640 395 638Q422 635 450 632Q477 628 502 624Q527 619 542 614L512 461Q471 468 433 472Q395 475 358 475Q285 475 250 466L250 415L300 415Q358 415 407 406Q456 398 491 374Q526 350 546 308Q565 267 565 200M350 178L350 257L309 257Q276 257 263 250Q250 242 250 215L250 136L291 136Q324 136 337 144Q350 151 350 178","7":"M554 625L59 625L74 448L314 451L135 0L361 0L554 500","8":"M180 625Q233 640 300 640Q346 640 390 632Q433 623 468 602Q502 581 523 546Q544 512 544 459Q544 364 477 315L477 308Q515 290 540 252Q565 214 565 171Q565 -15 300 -15Q35 -15 35 171Q35 214 60 252Q85 290 123 308L123 315Q56 361 56 459Q56 525 92 567Q128 609 180 625M350 178L350 201L281 234Q268 240 261 240Q250 240 250 223L250 136L291 136Q324 136 337 144Q350 151 350 178M250 442L250 423L315 389Q322 385 330 385Q350 385 350 403L350 484L309 484Q276 484 263 476Q250 469 250 442","9":"M349 159L349 217L299 218Q219 220 168 233Q116 246 86 272Q57 298 46 336Q34 374 34 425Q34 492 54 534Q73 576 108 600Q143 623 192 632Q241 640 299 640Q374 640 425 621Q476 602 507 562Q538 522 551 460Q564 399 564 313Q564 227 550 165Q537 103 507 63Q477 23 428 4Q379 -15 307 -15Q166 -15 53 11L81 176Q178 153 239 153Q303 153 349 159M249 447L249 376L290 376Q323 376 336 384Q349 391 349 418L349 489L308 489Q275 489 262 482Q249 474 249 447",전:"M567 265L567 452L501 452L501 602L567 602L567 760L754 760L754 265M269 413Q229 373 178 352Q126 330 70 330L40 480Q91 480 126 508Q160 537 171 602L55 602L55 752L481 752L481 602L366 602Q377 537 412 508Q446 480 497 480L467 330Q411 330 360 352Q308 373 269 413M263 150L755 150L755 0L75 0L75 285L263 285",투:"M760 414L760 282L80 282L80 750L760 750L760 618L268 618L268 582L750 582L750 450L268 450L268 414M780 246L780 104L514 104L514 0L326 0L326 104L60 104L60 246",대:"M622 760L800 760L800 0L622 0L622 310L591 310L591 10L413 10L413 760L591 760L591 460L622 460M247 600L247 190L377 190L377 40L60 40L60 750L358 750L358 600",승:"M420 575Q365 529 282 504Q200 479 100 479L70 599Q142 599 198 619Q255 639 288 676Q322 712 326 759L514 759Q518 712 552 676Q585 639 642 619Q698 599 770 599L740 479Q640 479 558 504Q475 529 420 575M60 449L779 449L779 319L60 319M603 288Q672 288 716 249Q760 210 760 144Q760 78 716 39Q672 0 603 0L237 0Q168 0 124 39Q80 78 80 144Q80 210 124 249Q168 288 237 288M553 125Q561 125 566 130Q572 136 572 144Q572 152 566 158Q561 163 553 163L287 163Q279 163 274 158Q268 152 268 144Q268 136 274 130Q279 125 287 125",리:"M760 760L572 760L572 0L760 0M485 750L60 750L60 600L298 600L298 470L60 470L60 30L505 30L505 180L248 180L248 320L485 320",패:"M632 760L800 760L800 0L632 0L632 311L602 311L602 10L435 10L435 760L602 760L602 461L632 461M60 603L60 754L405 754L405 603M390 573L379 181L405 181L405 30L60 30L60 181L86 181L75 573L216 573L220 181L245 181L249 573",배:"M800 770L632 770L632 460L602 460L602 760L434 760L434 10L602 10L602 310L632 310L632 0L800 0M394 30L394 750L247 750L247 525L207 525L207 750L60 750L60 30M247 385L247 170L207 170L207 385",연:"M762 760L762 236L574 236L574 342L489 342L489 390Q441 280 285 280Q174 280 117 337Q60 394 60 505L60 535Q60 646 117 703Q174 760 285 760Q441 760 489 650L489 685L574 685L574 760M320 575Q320 610 285 610Q250 610 250 575L250 465Q250 430 285 430Q320 430 320 465M574 485L574 542L510 542L510 535L510 505L510 485M268 256L268 151L762 151L762 1L80 0L80 256","!":"M65 400L60 750L248 750L243 400L233 228L75 228M154 178Q194 178 220 152Q247 126 247 84Q247 42 220 16Q194 -10 154 -10Q114 -10 87 17Q60 44 60 84Q60 126 87 152Q114 178 154 178"};var Cp=J1,j1=new Map,Pp=n=>[...n.matchAll(/([MLQC])([^MLQC]+)/g)].map(e=>[e[1],e[2].trim().split(" ").map(Number)]);function ey(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s/1e3,-s/1e3);let r=Cw(e);n.translate(-(r[0]+r[2])/2,-(r[1]+r[3])/2),n.beginPath();for(let[o,a]of Pp(Cp[e]))o==="M"?n.moveTo(a[0],a[1]):o==="L"?n.lineTo(a[0],a[1]):o==="Q"?n.quadraticCurveTo(a[0],a[1],a[2],a[3]):n.bezierCurveTo(a[0],a[1],a[2],a[3],a[4],a[5]);n.fill("evenodd"),n.restore()}function Cw(n){let e=[1e9,1e9,-1e9,-1e9];for(let[,t]of Pp(Cp[n]))for(let i=0;i<t.length;i+=2)e[0]=Math.min(e[0],t[i]),e[2]=Math.max(e[2],t[i]),e[1]=Math.min(e[1],t[i+1]),e[3]=Math.max(e[3],t[i+1]);return e}function Pw(n){let e=zi,t=n.subPaths.map(r=>{let o=[];for(let a of r.getPoints(6))(!o.length||o[o.length-1].distanceTo(a)>.002)&&o.push(a);return o.length>1&&o[0].distanceTo(o[o.length-1])<.002&&o.pop(),o}).filter(r=>r.length>2).sort((r,o)=>Math.abs(e.area(o))-Math.abs(e.area(r))),i=(r,o)=>{let a=!1;for(let l=0,c=o.length-1;l<o.length;c=l++)o[l].y>r.y!=o[c].y>r.y&&r.x<(o[c].x-o[l].x)*(r.y-o[l].y)/(o[c].y-o[l].y)+o[l].x&&(a=!a);return a},s=[];for(let r of t){let o=s.find(a=>i(r[0],a.pts));o?(e.area(r)>0&&r.reverse(),o.s.holes.push(new fs(r))):(e.area(r)<0&&r.reverse(),s.push({pts:[...r],s:new pr(r)}))}return s.map(r=>r.s)}function Bo(n){let e=j1.get(n);if(e)return e;let t=new Xa,i=1/1e3;for(let[a,l]of Pp(Cp[n])){let c=l.map(u=>u*i);a==="M"?t.moveTo(c[0],c[1]):a==="L"?t.lineTo(c[0],c[1]):a==="Q"?t.quadraticCurveTo(c[0],c[1],c[2],c[3]):t.bezierCurveTo(c[0],c[1],c[2],c[3],c[4],c[5])}let s=new Ba(Pw(t),{depth:.16,curveSegments:6,bevelEnabled:!0,bevelThickness:.045,bevelSize:.018,bevelSegments:3});s.computeBoundingBox();let r=s.boundingBox;s.translate(-(r.min.x+r.max.x)/2,-(r.min.y+r.max.y)/2,-.1);let o={g:s,w:r.max.x-r.min.x};return j1.set(n,o),o}function wh(n,e,t,i=.06){let s=new Ht,r=[...n].map(l=>Bo(l).w),o=r.reduce((l,c)=>l+c,0)+i*(r.length-1),a=0;return[...n].forEach((l,c)=>{let u=new qe(Bo(l).g,t);u.position.x=a+r[c]/2-o/2,a+=r[c]+i,u.castShadow=!0,s.add(u)}),s.scale.setScalar(e),s}var ny=new C(0,1,0),ty={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},Lp=new Map,kp=[[3,new C(1,0,0)],[4,new C(-1,0,0)],[1,new C(0,1,0)],[6,new C(0,-1,0)],[2,new C(0,0,1)],[5,new C(0,0,-1)]];function Lw(n){return Lp.has(n)||Lp.set(n,kp.map(([e])=>new Dn({roughness:.24,metalness:.02,bumpScale:2.2,bumpMap:xt(128,128,t=>{t.fillStyle="#fff",t.fillRect(0,0,128,128);for(let[i,s]of ty[e]){let r=e===1?21:14.5,o=64+i*30,a=64+s*30,l=t.createRadialGradient(o,a,r*.2,o,a,r);l.addColorStop(0,"#000"),l.addColorStop(.7,"#333"),l.addColorStop(1,"#fff"),t.fillStyle=l,t.beginPath(),t.arc(o,a,r,0,7),t.fill()}}),map:xt(128,128,t=>{t.fillStyle=n,t.fillRect(0,0,128,128);let i=t.createLinearGradient(0,0,128,128);i.addColorStop(0,"#fffaf0"),i.addColorStop(1,"#ecdcc0"),t.fillStyle=i,t.beginPath(),t.roundRect(7,7,114,114,20),t.fill();for(let[s,r]of ty[e]){let o=e===1?19:12.5,a=64+s*30,l=64+r*30,c=e===1||e===4,u=t.createRadialGradient(a-o*.3,l-o*.4,1,a,l,o);u.addColorStop(0,c?"#7e0f12":"#0a0a0c"),u.addColorStop(1,c?"#d0302a":"#33303a"),t.fillStyle=u,t.beginPath(),t.arc(a,l,o,0,7),t.fill()}})}))),Lp.get(n)}var Iw=new Sh(1,1,1,4,.15),Eh=(()=>{let t=[0,1,2].map(d=>{let h=Math.PI/2+d*Math.PI*2/3;return[Math.cos(h)*.62,Math.sin(h)*.62]}),i=[],s=[],r=[],o=new gn,a={},l=0,c=(d,h,f,p)=>{for(let m of d.length===4?[0,1,2,0,2,3]:[0,1,2])i.push(...d[m]),s.push(...h[m]),r.push(f.x,f.y,f.z);let y=d.length===4?6:3;o.addGroup(l,y,p),l+=y},u=new C(0,0,-1);for(let[d,h]of[[1,1],[-1,2]])c((d>0?t:[t[0],t[2],t[1]]).map(f=>[f[0],f[1],d*.5]),(d>0?t:[t[0],t[2],t[1]]).map(f=>[.5+d*f[0]/1.5,.44+f[1]/1.5]),new C(0,0,d),h-1),a[h]=new jt().setFromAxisAngle(new C(0,1,0),d>0?0:Math.PI);for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3],p=new C(h[0]+f[0],h[1]+f[1],0).normalize();c([[h[0],h[1],.5],[h[0],h[1],-.5],[f[0],f[1],-.5],[f[0],f[1],.5]],[[0,0],[1,0],[1,1],[0,1]],p,2+d),a[3+d]=new jt().setFromRotationMatrix(new _t().makeBasis(u,p.clone().cross(u),p)).invert()}return o.setAttribute("position",new Mt(i,3)),o.setAttribute("uv",new Mt(s,2)),o.setAttribute("normal",new Mt(r,3)),{geo:o,face:a}})(),Ip=new Map;function kw(n,e){let t=`${n}${e}`;if(Ip.has(t))return Ip.get(t);let i=r=>xt(160,160,o=>{o.fillStyle=r?"#000":e?"#0f3f3a":"#26262c",o.fillRect(0,0,160,160),!r&&n>2&&(o.strokeStyle=e?"#e8b64a":"#55555c",o.lineWidth=8,o.strokeRect(5,5,150,150)),o.fillStyle=e?r?"#a87220":"#ffe08a":r?"#000":"#5a5a64",ey(o,String(n),80,n>2?80:90,n>2?150:92)}),s=new Dn({roughness:.75,metalness:0,envMapIntensity:.3,map:i(!1),emissiveMap:i(!0),emissive:e?"#ffffff":"#000000",side:Jt});return Ip.set(t,s),s}function Dp(n=1,e=5){let t=new qe(Eh.geo,[1,2,3,4,5].map(i=>kw(i,i>=n&&i<=e)));return t.castShadow=t.receiveShadow=!0,t}function Np(n="#b98a3e"){let e=new qe(Iw,Lw(n));return e.castShadow=e.receiveShadow=!0,e}var Up=n=>new jt().setFromUnitVectors(kp.find(([e])=>e===n)[1],new C(0,0,1));function iy(n,e,t,i="#b98a3e"){let s=e===5?Dp():Np(i);s.scale.setScalar(t);let r=e===5?Eh.face[n].clone().premultiply(new jt().setFromAxisAngle(new C(1,0,0),n>2?-Math.PI/6:-Math.PI/2)):new jt().setFromUnitVectors(kp.find(([o])=>o===n)[1],ny);return{mesh:s,final:r,size:t}}async function sy(n,e,t,i,s={}){let r=new C(Math.random()-.3,.25,Math.random()-.5).normalize(),o=(s.turns??4)*Math.PI*2,a=s.height??2.4,l=new jt().setFromAxisAngle(ny,s.yaw??(Math.random()-.5)*.9).multiply(n.final);s.tilt&&l.premultiply(s.tilt);let c=new jt,u=[0,.42,.68,.86,1],d=1,h=bh()/_e.scale/i;await pe(i,f=>{let p=1-(1-f)**1.7;n.mesh.position.lerpVectors(e,t,p);let y=0;for(;y<3&&f>u[y+1];)y++;let m=Math.min(1,(f-u[y])/(u[y+1]-u[y])),g=a*[1,.38,.14,.04][y];for(n.mesh.position.y=t.y+(y===0?(e.y-t.y)*(1-m)+4*g*m*(1-m)*.6:4*g*m*(1-m));d<5&&f+h>=u[d];)(d++<4?s.onBounce:s.onStop)?.();c.setFromAxisAngle(r,o*(1-Ve.out(f))),n.mesh.quaternion.copy(c).multiply(l)})}var Ho={C21:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",C14:"사람마다 쉽게 익혀 날마다 쓰기에 편하게 하고자 할 따름이다",C10:"망설이지 마라, 이 길이 옳다",C07:"이 땅은 한 치도 내주지 않는다",C05:"물러설 곳은 없다, 나아가라!",C03:"저마다 힘써 싸워 이겨 나라의 은혜에 보답하라",C18:"성은 무너지지 않는다",C26:"만족할 줄 알거든 그만두기를 바라노라",C20:"서두르지 마라, 때가 왔다",C19:"한 사람도 물러서지 마라!",C25:"이 바닷길은 내가 지킨다",C17:"우리나라는 곧 고구려의 옛 터전을 이은 나라다",C11:"불을 당겨라!",C13:"양쪽 말을 다 들어 보았소",C09:"붓 끝에도 힘이 있습니다",C23:"쌓아 둔 것은 나누어야 빛납니다",C31:"저들은 한 달을 넘기지 못하고 굶주리고 지쳐 돌아갈 것이다",C30:"배를 앞으로! 뒤를 맡기겠소",C29:"다시 들어가면 반드시 이룰 것이다",C01:"벗과 함께라면 두렵지 않다",C08:"배운 것을 보여 드리겠습니다",C22:"적의 움직임이 보입니다",C15:"가야의 쇠는 단단하다"},zo={C21:"『난중일기』 1597년 9월 15일",C14:"『훈민정음』 어제 서문",C03:"『삼국사기』 권47 계백",C29:"『삼국사기』 권47 관창",C26:"『삼국사기』 권44 을지문덕, 우중문에게 준 시",C31:"『삼국사기』 권45 명림답부",C17:"『고려사』 서희 열전"},ry=(n,e=Ho[n]??"함께 갑시다",t=zo[n])=>t?`“${e}”<small>${t}</small>`:`${e}<small>게임 속 대사</small>`;var Nr="#241512",oy="#d23a2c";function Dw(n){let e=(s,r=8,o=Nr,a=!1)=>{if(n.strokeStyle=o,n.lineWidth=r,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(s[0][0],s[0][1]),a&&s.length===3)n.quadraticCurveTo(s[1][0],s[1][1],s[2][0],s[2][1]);else for(let l of s.slice(1))n.lineTo(l[0],l[1]);n.stroke()},t=(s,r,o,a="#fff",l=7)=>{n.beginPath(),n.arc(s,r,o,0,7),n.fillStyle=a,n.fill(),l&&(n.strokeStyle=Nr,n.lineWidth=l,n.stroke())},i=(s,r,o)=>{for(let[a,l,c]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])t(s+a*o,r+l*o,o*c,"#fff",5);t(s,r+o*.15,o*.85,"#fff",0)};e([[8,52],[40,52]],6),e([[2,78],[30,78]],6),e([[14,104],[36,104]],6),i(40,142,17),i(74,152,10),e([[124,66],[112,88],[98,106]],8,Nr,!0),e([[118,80],[142,92],[160,76]]),e([[118,80],[92,78],[76,94]]),e([[98,106],[130,116],[126,146],[142,148]]),e([[98,106],[84,130],[56,122],[50,132]]),t(134,42,26);for(let s of[-8,8])t(143+s,38,3.4,Nr,0);e([[134,54],[142,57],[150,53]],4,Nr,!0),e([[126,14],[132,7],[137,15]],5,Nr,!0),n.save(),n.translate(80,0),n.rotate(-.42),e([[-19,2],[-38,12],[-50,5]],3.5,oy,!0),e([[19,2],[10,19],[-7,26]],3.5,oy,!0),n.beginPath(),n.ellipse(0,0,43,7,0,0,7),n.fillStyle="#2b2220",n.fill(),n.strokeStyle=Nr,n.lineWidth=5,n.stroke(),n.beginPath(),n.moveTo(-13,-1),n.lineTo(-11,-27),n.lineTo(11,-27),n.lineTo(13,-1),n.closePath(),n.fill(),n.stroke(),n.restore()}var Go=new Map;function Th(n,e){if(n==="card"){let t=e??"back";return Go.has(t)||Go.set(t,xt(400,560,i=>{e?Tp(i,400,e):Ap(i,400)})),Go.get(t)}return Go.has(n)||Go.set(n,xt(400,560,t=>{t.scale(1.6,1.6),t.fillStyle="#2f5d50",t.fillRect(0,0,250,350),t.strokeStyle="#ffcf5c",t.lineWidth=7,t.strokeRect(9,9,232,332),t.fillStyle="#fbf1da",t.beginPath(),t.moveTo(22,24),t.lineTo(228,21),t.lineTo(229,222),t.lineTo(23,224),t.closePath(),t.fill(),t.save(),t.translate(40,60),t.scale(.85,.86),Dw(t),t.restore(),t.textAlign="center",t.fillStyle="#fff3d2",t.font='56px "Demo Brush", "East Sea Dokdo", serif',t.fillText("삼십육계",125,280),t.font='700 18px "Demo Body", "Gowun Batang", serif',t.fillText("전투를 한 번 피해요",125,316)})),Go.get(n)}var Ur='<svg class="tk" viewBox="0 0 24 30" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="27" rx="3" fill="#2f5d50" stroke="#ffcf5c" stroke-width="2"/><path d="M5 12h7M4 17h6M6 22h5" stroke="#fbf1da" stroke-width="2" stroke-linecap="round"/><path d="M12 12l7 5-7 5z" fill="#fbf1da"/></svg>';function Nw(n,e){return[Math.min(n.intMin+e.bias.intLo,n.intMax),n.intMax]}function Ah(n,e){let t=i=>(i.intMin+i.intMax)*10+(i.role==="지능"?1:0);return n.intRolls.map(i=>{let s=e.find(a=>a.id===i.id),[r,o]=Nw(s,n);return{man:s,value:i.value,lo:r,hi:o,top:i.value>=o,...i.open?{open:i.open}:{}}}).sort((i,s)=>t(s.man)-t(i.man))}var ay=n=>n.total-n.intRolls.reduce((e,t)=>e+t.value,0),Rh=(n,e)=>ay(n)<ay(e);function ly(n){return[...n].sort((e,t)=>t.turned-e.turned||t.points-e.points||e.player-t.player)[0]??null}var cy=n=>`오늘의 지략: ${n.name} (${n.turned?`지능으로 뒤집은 전투 ${n.turned}번`:`지능으로 더한 점수 ${n.points}`})`;var Fr=n=>n==="a"?"d":"a",El=n=>n.terrain+n.comeback,Uw=n=>[0,1,3,6,7,8].includes(n%10),uy=(n,e,t)=>`${n}${Uw(n)?e:t}`,Fw=n=>{let e=n.charCodeAt(n.length-1);return e>=44032&&e<=55203&&(e-44032)%28>0},Ch=(n,e,t)=>n+(Fw(n)?e:t);function Fp(n){return n<0?{text:"이미 앞섰어요! 더 벌려라",slow:!1}:n===0?{text:"지금은 동점! 이 주사위로 앞질러요",slow:!1}:n===5?{text:"마지막 하나! 6이면 앞질러요",slow:!0}:n<5?{text:`마지막 하나! ${n+1} 이상이면 앞질러요`,slow:!0}:{text:n===6?"6이 나오면 동점! 나머지는 지혜로":`${n}점 차! 남은 건 지혜뿐`,slow:!1}}function hy(n,e){let t=Math.min(n,e),i=Math.abs(n-e);return[...Array(i).fill(n>e?"a":"d"),...Array.from({length:t*2},(s,r)=>r%2?"d":"a")]}var Ow=(n,e)=>n>=e?["a","d"]:["d","a"];function Op(n,e,t,i){let s={a:(n.base??n.roll.sum)+El(n),d:(e.base??e.roll.sum)+El(e)},r=[];for(let o of Ow(s.a,s.d))for(let a of Ah(o==="a"?n:e,o==="a"?t:i)){let l=Math.sign(s.a-s.d);s[o]+=a.value;let c=Math.sign(s.a-s.d);r.push({...a,side:o,turn:l!==0&&c!==0&&l!==c,...s})}return r}var dy=(n,e)=>!n&&e>5;var fy=Ut.get("battle")==="C"?"C":"A",vn=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},Cn=(n,e,t)=>new C(n,e,t),py=1.6,Bp=matchMedia("(prefers-reduced-motion: reduce)").matches,vt={a:-1,d:1},Hp=n=>[Cn(vt[n]*.9,.22,.5),Cn(vt[n]*1.98,.22,.1),Cn(vt[n]*1.98,1.45,-.95)],my=[1,.84,.84],Bw=2.34,Tl={x:0,y:4.5,z:13.6,tx:0,ty:1.95,tz:0},ji=(n,e=.5,t=0,i={})=>new Dn({color:n,roughness:e,metalness:t,envMapIntensity:t>.5?1.25:.55,...i}),Ph=class{constructor(){re(this,"scene",new Ds);re(this,"cam",new dn(32,1,.1,60));re(this,"active",!1);re(this,"times",[]);re(this,"eye",{...Tl});re(this,"look0",0);re(this,"shake",0);re(this,"clk",0);re(this,"rush",!1);re(this,"strikes",0);re(this,"key");re(this,"glow");re(this,"R",null);re(this,"set",null);re(this,"M");re(this,"junk",[]);re(this,"spinning",new Set);re(this,"offs",[]);re(this,"T",null);re(this,"slow",{t:0,n:0});re(this,"bad",null)}resize(e){this.cam.aspect=e,this.cam.fov=e<.8?32*Math.min(1.5,.8/e):42,this.cam.updateProjectionMatrix()}init(e,t=!0){if(this.set)return;this.R=e;let i=this.scene;if(i.background=new Ke("#1a0c10"),i.fog=new Sa("#1a0c10",13,24),t){let a=new Ds,l=(u,d,h,f,p,y)=>{let m=new qe(new gr(y,16,12),new Kt({color:new Ke(u).multiplyScalar(d)}));m.position.set(h,f,p),a.add(m)};a.background=new Ke("#2a1512"),l("#fff1d0",9,3,7,5,2.2),l("#ff9a55",5,-8,3,2,2),l("#7fb0ff",4,8,2,-1,1.8),l("#ffffff",3,0,-1,9,1.5);let c=new Ao(e);i.environment=c.fromScene(a,.03).texture,c.dispose()}let s=this.key=new vr("#ffe9c8",4.4);s.position.set(-3.5,9,7),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:24}),s.shadow.bias=-8e-4,s.shadow.normalBias=.02,s.shadow.radius=4,this.glow=new xr("#ff6a3a",26,16),this.glow.position.set(0,2.5,-3.5),i.add(s,new yr("#ffdcb4","#3a1518",1.3),this.glow),this.M={gold:ji("#ffb52e",.26,.9),goldS:ji("#8a4a10",.4,.9),ivo:ji("#fff2dd",.35,.1),ivoS:ji("#8c5a4a",.5,.3),red:ji("#e8382e",.35,.25),redS:ji("#5c0f0c",.5,.3)};{let a=new hs(new Wn(.98,1.02,.5,6),ji("#4b1d19",.92,0,{envMapIntensity:.2}),240),l=new mn,c=0;for(let u=-7;u<5;u++)for(let d=-10;d<10;d++)l.position.set(d*1.74+(u&1)*.87,-.3-(Math.abs(d)>2||u<-2?Math.random()*.16:0),u*1.5-.5),l.updateMatrix(),a.setMatrixAt(c,l.matrix),a.setColorAt(c++,new Ke("#fff").multiplyScalar(.7+Math.random()*.3));a.receiveShadow=!0,i.add(a)}let r=a=>{let l=new Ht;l.position.x=vt[a]*1.3;let c=ji("#b32a22",.4,.15),u=ji("#8a1f1a",.45,.15),d=new qe(new Wn(1.2,1.3,.26,48),c),h=new qe(new Bs(1.2,.045,12,64),this.M.gold),f=new qe(new Wn(.6,.7,1.36,32),u),p=new qe(new Bs(.6,.03,10,48),this.M.gold);d.position.y=.1,h.rotation.x=p.rotation.x=Math.PI/2,h.position.y=.23,f.position.set(vt[a]*.72,.75,-.98),p.position.set(vt[a]*.72,1.43,-.98);for(let g of[d,h,f])g.receiveShadow=g.castShadow=!0;l.add(d,h,f,p),i.add(l);let y=new Ht;y.position.set(vt[a]*1.13,.22,2.75),y.scale.setScalar(.88),y.rotation.x=-.72;let m=new qe(new Vn(2.14,1.36,.12),new fn({color:"#3b1512",envMapIntensity:0}));m.position.z=-.1,m.receiveShadow=m.castShadow=!0,y.add(m);for(let[g,v,T,w]of[[2.24,.07,0,.7],[2.24,.07,0,-.7],[.07,1.46,-1.09,0],[.07,1.46,1.09,0]]){let E=new qe(new Vn(g,v,.2),this.M.gold);E.position.set(T,w,-.04),E.castShadow=!0,y.add(E)}return i.add(y),{tray:y,disc:c,step:u}};this.set={a:r("a"),d:r("d")};let o=wh("대",.46,[this.M.red,this.M.redS]);o.position.set(0,4.42,-.4),i.add(o),t&&(this.update(),this.render())}render(){let e=this.R;if(!e)return;let t=e.toneMapping,i=e.toneMappingExposure,s=e.shadowMap.autoUpdate;e.toneMapping=qa,e.toneMappingExposure=1.05,e.shadowMap.autoUpdate=!0,e.clear(),e.render(this.scene,this.cam),e.toneMapping=t,e.toneMappingExposure=i,e.shadowMap.autoUpdate=s}update(e=.016){e<.09&&(this.slow.t+=e,++this.slow.n>=45&&(this.slow.t/this.slow.n>1/32&&this.key.shadow.mapSize.x>256&&(this.key.shadow.mapSize.multiplyScalar(.5),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.slow={t:0,n:0})),this.clk+=e;for(let s of this.spinning)s.rotateX(e*17*_e.fast*s.vx),s.rotateY(e*12*_e.fast*s.vy);this.shake=Math.max(0,this.shake-e/.38);let t=Bp?0:this.shake**2*.28,i=Bp?Tl:this.eye;if(this.cam.position.set(i.x+(Bp?0:Math.sin(this.clk*.5)*.12)+(Math.random()-.5)*t,i.y+(Math.random()-.5)*t,i.z),this.cam.lookAt(i.tx,i.ty,i.tz),this.cam.updateMatrixWorld(),this.glow.intensity=24+Math.sin(this.clk*9)*2.2+Math.sin(this.clk*5.3)*2.2,this.T)for(let s of[this.T.a,this.T.d]){let[r,o]=this.px(Cn(vt[s.s]*1.27,5.12,-.5));s.who.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%)`}}px(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}look(e,t){let i={...this.eye},s=++this.look0;pe(t,r=>{if(s===this.look0)for(let o in e){let a=o;this.eye[a]=i[a]+(e[a]-i[a])*Ve.io(r)}})}add(e,t=this.scene){return t.add(e),this.junk.push(e),e}flash(e,t,i,s="#fff",r=1.8){let o=this.add(new Us(new us({map:gy(),color:s,blending:wi,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));o.position.copy(e),pe(i,a=>{o.scale.setScalar(t+Ve.out(a)*r),o.material.opacity=1-a*a,a>=1&&o.removeFromParent()})}paint(e,t=!1){let i=String(Math.min(99,Math.max(0,Math.round(e.score)))).padStart(2,"0");if(e.dig.forEach((s,r)=>{let o=i[r];if(s.v===o)return;if(s.v=o,t){s.m.geometry=Bo(o).g;return}let a=!1;pe(260,l=>{s.m.rotation.x=-Math.PI*2*Ve.out(l),l>.35&&!a&&(a=!0,s.m.geometry=Bo(s.v).g)})}),this.T)for(let s of[this.T.a,this.T.d]){let r=s.score>this.T[Fr(s.s)].score;s.dig.forEach(o=>{o.m.material=r?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS]}),s.who.classList.toggle("lead",r)}e.num.userData.label=i}plus(e,t,i=!1){e.score+=t,this.paint(e),_e.skip||Oe(i?"lock":"reel",{vol:i?.9:.6}),pe(i?460:260,s=>{let r=Math.sin(s*Math.PI);e.num.scale.setScalar(1+r*(i?.42:.2)),e.num.position.z=-.5+r*(i?1:.4)})}bone(e,t,i,s,r){let o=Object.assign(e,{home:t,s:i,face:s,spin:0,vx:1,vy:1});return o.position.copy(t),o.scale.setScalar(i),this.add(o,r)}spin(e){e.vx=.8+Math.random()*.5,e.vy=.7+Math.random()*.5,this.spinning.add(e),pe(200,t=>{e.position.z=e.home.z+.42*Ve.out(t)})}land(e,t,i,s){this.spinning.delete(e);let r=e.quaternion.clone(),o=e.face(t),a=e.position.z,l=e.home.z;if(_e.skip||Oe("stop",{rate:1+s*.06,flat:!0}),pe(300,c=>{e.quaternion.copy(r).slerp(o,Ve.out(Math.min(1,c*1.7)));let u=c<.45?1-(c/.45)**2:c<.8?.28*Math.sin((c-.45)/.35*Math.PI):0;e.position.z=l+(a-l)*u}),i){let c=Cn(0,0,0);e.getWorldPosition(c),this.flash(c,.4,420,"#ffcf5c",1)}}at(e,t){return e.acts[e.slot.indexOf(t)]}brandish(e){let t=this.at(e,0),i=t.root.position.clone(),s=-vt[e.s],r=t.man.motion??"칼",o=t.size,a=!1;t.face(s),pe(700,l=>{let c=l<.32?-.22*Ve.out(l/.32):l<.5?-.22+.9*Ve.out((l-.32)/.18):.68*(1-Ve.io((l-.5)/.5));if(t.stride(l*2),t.root.position.x=i.x+s*c,t.body.rotation.z=-s*c*.2,l>=1&&t.rest(),l>.4&&!a){if(a=!0,_e.skip)return;let u=Cn(i.x+s*.5,i.y+o*.5,1),d=Cn(i.x+s*1.5,i.y+o*.5,1);vs(r==="활"?"칼":r),r==="창"?zt.thrust(this.scene,d,s,o*.8):r==="부채"?zt.wind(this.scene,u,d,o*.7):r==="붓"?zt.ink(this.scene,u,d,o*.7):r==="화포"?zt.smoke(this.scene,u,o*.7):zt.slash(this.scene,u,s,o*.9,r==="대도"?"#ffd68a":"#ffeebb")}})}turn(e,t,i){let s=Hp(e.s);_e.skip||Oe("metal",{vol:.35,rate:.8}),e.acts.forEach((r,o)=>{let a=(o-t+e.acts.length)%e.acts.length,l=r.root.position.clone(),c=s[a],u=r.root.scale.x,d=my[a],h=l.clone().add(c).multiplyScalar(.5);e.slot[o]=a,a===0?(h.x-=vt[e.s]*.25,h.z+=.55):h.x+=vt[e.s]*.35,pe(i,f=>{let p=Ve.io(f),y=1-p;r.root.position.set(y*y*l.x+2*y*p*h.x+p*p*c.x,y*y*l.y+2*y*p*h.y+p*p*c.y+Math.sin(f*Math.PI)*.18,y*y*l.z+2*y*p*h.z+p*p*c.z),r.root.scale.setScalar(Lt(u,d,p)),f<1?r.stride(f):r.rest()})})}async play(e,t,i){let s=e.result.rolls,r=s[s.length-1],o=i.full??!dy(e.attacker===0||e.defender===0,e.left),a=_e.now,l=i.plays??[],c=e.result.attackerWins?"a":"d",u=0,d=0;this.active=!0,this.rush=!1,_e.fast=1,_e.slow=(e.chain>1?1/py:1)*(i.quick?1/py:1),Object.assign(this.eye,Tl),this.look0++,this.slow={t:0,n:0},F1(!!i.cut||i.close);let h=vn("battle solid","",document.body),f=vn(`b-title${e.chain>1?" chain":""}`,e.chain>1?"연전!":"전투",h),p=e.chain>1?`${e.chain}번째 전투`:e.cause==="showdown"?"중앙 결전":e.cause==="warp"?"워프 도착 전투":"";p&&vn("b-cause",p,h);let y=vn("b-say","",h),m=(F,Y="")=>{y.className=`b-say ${Y}`,y.innerHTML=F,y.offsetWidth,y.classList.add("in")};y.setAttribute("aria-live","polite");let g=0,v=()=>{_e.fast=Math.min(4,_e.fast*2),T.textContent=`▶▶ ${_e.fast}배`,T.classList.add("on")},T=vn("b-ff","",h);h.addEventListener("pointerdown",()=>{clearTimeout(g),g=window.setTimeout(()=>{g=0,this.rush=_e.skip=!0,w?.end(),T.textContent="▶▶ 끝까지"},450)}),h.addEventListener("pointerup",()=>{g&&(clearTimeout(g),g=0,v())}),h.addEventListener("pointercancel",()=>clearTimeout(g)),h.addEventListener("contextmenu",F=>F.preventDefault());let w=null,E=F=>(w?.end(),w=P1(F)),S=F=>{let Y=F==="a"?e.attacker:e.defender,le=r[F],H=t[Y].find(Xe=>Xe.id===le.lead)??t[Y][0],se=Op(r.a,r.d,t[e.attacker],t[e.defender]).filter(Xe=>Xe.side===F).map(Xe=>Xe.man),fe=[H,...se,...t[Y].filter(Xe=>Xe!==H&&!se.includes(Xe))],be=Hp(F),ce=Zs[H.faction??""]??Zs.청룡,Ne=fe.map((Xe,Je)=>{let at=new Sl(Xe,Bw,{ground:!1,side:!0,cast:!0});return at.face(-vt[F]),at.root.position.copy(be[Je]),at.root.position.x+=vt[F]*2.6,at.root.scale.setScalar(my[Je]),this.scene.add(at.root),at}),K=this.set?.[F];K?.disc.color.set(ce.band),K?.step.color.set(ce.band).multiplyScalar(.7),H.id==="C14"&&this.offs.push(p1(Ne[0].root,2.9,1.3,.4));let Q=this.add(new Ht);Q.position.set(vt[F]*1.27,4.35,-.5),Q.rotation.set(-.1,-vt[F]*.2,0);let me=[-1,1].map(Xe=>{let Je=new qe(Bo("0").g,[this.M.ivo,this.M.ivoS]);return Je.scale.setScalar(1.36),Je.position.x=Xe*.42,Je.castShadow=!0,Q.add(Je),{m:Je,v:"0"}});Q.userData.home=Q.position.clone();let Le=vn("b-name",`<i>${St[Y]} · ${F==="a"?"공격":"방어"}</i><b style="--pc:${en[Y]}">${H.name}</b>`,h),$=vn("b-plates");Le.prepend($);let ae=K?.tray??new Ht,J=le.roll.dice.length,xe=J>8?5:J>6?4:J>4?3:J>3?2:3,ye=[0,0,.62,.62,.5,.41][xe],nt=[0,0,.5,.5,.41,.34][xe],Ge=le.roll.dice.map((Xe,Je)=>{let at=xe,D=Math.floor(Je/at),Yt=Math.min(at,J-D*at),ut=Math.ceil(J/at);return this.bone(Np(ce.band==="#dfe3e8"?"#8a94a3":ce.band),Cn((Je-D*at-(Yt-1)/2)*ye,((ut-1)/2-D)*ye,.22),nt,Up,ae)});return Ge.forEach(Xe=>Xe.quaternion.copy(Up(1))),{s:F,pl:Y,r:le,men:fe,acts:Ne,slot:fe.map((Xe,Je)=>Je),dice:Ge,tray:ae,num:Q,dig:me,who:Le,adds:$,score:0}},x=S("a"),_=S("d"),P=this.T={a:x,d:_},R=[x,_];R.forEach(F=>this.paint(F,!0));let U=async F=>{if(i.cut?.stage!==F||this.rush)return;let Y=_e.now;await Gw(i.cut),_e.skip=this.rush,u+=_e.now-Y},B=(F,Y,le)=>vn(`b-plate stuck${le?" luck":""}`,Y,F.adds,"span"),k=F=>{for(let Y of l)Y.side===F.s&&B(F,Y.hide?"숨긴 카드":Y.name,!0);{let Y=F.dice.length-F.r.statValue;Y&&B(F,`주사위 ${Y>0?"+":"-"}${Math.abs(Y)}`,Y>0)}for(let Y of F.r.bias.partners)B(F,`짝 ${Y}`,!0);F.r.terrain&&B(F,`${F.s==="a"?"지형":F.r.terrain>1?"성문 수비":"지키는 자리"} +${F.r.terrain}`,!1),F.r.comeback&&B(F,`설욕 +${F.r.comeback}`,!1),El(F.r)&&this.plus(F,El(F.r))},I=async F=>{if(i.hand!==F||this.rush)return;let Y=vn("b-roll","굴리기!",h,"button"),le=!1,H=_e.now;await new Promise(se=>{let fe=()=>{le||(le=!0,Y.remove(),se())};for(let ce of["pointerdown","pointerup"])Y.addEventListener(ce,Ne=>Ne.stopPropagation());Y.addEventListener("pointerdown",()=>{Oe("grab"),fe()}),Y.addEventListener("click",fe);let be=1500*_e.fast/_e.slow;pe(be,ce=>Y.style.setProperty("--k",String(1-ce))).then(fe)}),u+=_e.now-H},O=F=>{let Y=[...F.r.roll.dice];for(let le of[...F.r.fx??[]].reverse())le.k==="reroll"&&(Y[le.i]=le.from);return Y},q=async F=>{for(let Y of F.r.fx??[]){if(Y.k==="reroll"){m("<b>한 번 더!</b> 가장 낮은 눈을 다시");let le=F.dice[Y.i];this.spin(le);let H=E();await Ee(430),this.land(le,Y.to,Y.to===6,Y.i),H.end(),await Ee(120),this.plus(F,Y.to-Y.from,!0),await Ee(300)}Y.k==="gamble"&&(m(Y.hit?"합이 짝수, <b>모!</b> 1.5배":"합이 홀수, <b>도…</b> 절반",Y.hit?"hot":""),await this.stamp(F,Y.hit?"모!":"도…",Y.hit,h,260),await this.count(F,F.score-Y.from+Y.to),await Ee(240))}},z=async F=>{for(let Y of R){let le=l.filter(se=>se.side!==Y.s&&(F==="halve"?/도깨비$/.test(se.name)||se.id==="C26":/부적$/.test(se.name)||se.id==="C20")),H=0;for(let se of Y.r.fx??[])se.k===F&&await this.omen(Y,se,le[H++],h,m,B)}},ee=async F=>{let Y=Fr(F.s),le=vt[F.s];this.look({x:le*.35,tx:le*.12,ty:1.9,z:12.7,y:4.7},650),await I(F.s),this.brandish(F),await Ee(380),F.dice.forEach(se=>this.spin(se));let H=E();await Ee(430);for(let[se,fe]of F.dice.entries()){let be=O(F)[se],ce=se===F.dice.length-1,Ne=ce;if(ce){if(F.s==="d"){let K=Fp(P[Y].score-F.score);Ne=K.slow,m(K.text,K.slow?"hot":"")}else m("마지막 하나!");H.up(),Ne&&this.look({z:12.1,x:le*.4,tx:le*.26,ty:1.8,y:4.7},420),await Ee(Ne?600:220)}this.land(fe,be,be===6,se),H.up(),await Ee(100),this.plus(F,be,ce),ce&&(H.end(),this.shake=.6,Oe("metal",{vol:.6}),this.look({x:le*.3,tx:le*.12,ty:1.95,z:13.1,y:4.6},380)),await Ee(ce?340:230)}},G=async()=>{this.look({z:13},400),await I(i.hand??"a"),this.brandish(x),this.brandish(_),await Ee(380),R.forEach(H=>H.dice.forEach(se=>this.spin(se)));let F=E(),Y=hy(x.dice.length,_.dice.length),le={a:0,d:0};await Ee(420);for(let[H,se]of Y.entries()){let fe=P[se],be=le[se]++,ce=O(fe)[be],Ne=H===Y.length-1;if(Ne){let K=Fp(x.score-_.score);m(K.text,K.slow?"hot":""),F.up(),K.slow&&this.look({z:12.2,x:vt[se]*.35,tx:vt[se]*.24},380),await Ee(K.slow?480:160)}this.land(fe.dice[be],ce,ce===6,be),F.up(),await Ee(80),this.plus(fe,ce,Ne),await Ee(Ne?300:130)}F.end(),this.shake=.6},te=async(F,Y)=>{let le=P[F.side],H=vt[le.s],se=le.men.indexOf(F.man),fe=le.acts[se];m(`<b>${F.man.name}</b>, 지혜 ${F.lo===F.hi?F.lo:`${F.lo}~${F.hi}`}`),this.turn(le,se,270),await Ee(250),pe(420,J=>{fe.body.position.x=-H*(J<.35?-.16*Ve.out(J/.35):-.16+.42*Ve.out(Math.min(1,(J-.35)/.25)))*(J>.75?(1-J)*4:1),fe.body.rotation.z=H*Math.sin(J*Math.PI)*.12,fe.body.position.y=Math.sin(J*Math.PI)*.22});let be=this.bone(Dp(F.lo,F.hi),Cn(0,-.22,.34),.84,J=>Eh.face[J],le.tray);le.dice.push(be),le.tray.updateWorldMatrix(!0,!1);let ce=le.tray.worldToLocal(Cn(fe.root.position.x-H*.35,fe.root.position.y+1.25,fe.root.position.z+.4)),Ne=Cn(0,-.22,.8);be.position.copy(ce),be.scale.setScalar(.01),await Ee(70),_e.skip||Oe("whoosh",{vol:.4}),be.vx=1,be.vy=.7,this.spinning.add(be);let K=E(190);await pe(310,J=>{be.scale.setScalar(Math.max(.01,.84*Math.min(1,J*2.2))),be.position.lerpVectors(ce,Ne,Ve.out(J)),be.position.z+=Math.sin(J*Math.PI)*.5}),K.up(),await Ee(100),this.land(be,F.value-(F.open??0),F.top,Y),K.end(),await Ee(150),m(`<b>${F.man.name}</b>의 지혜 +${F.value}${F.open?" (한계 너머 +1)":""}`),this.flash(fe.root.position.clone().setY(1.6),1,520,"#7fffe0",2.4);let Q=this.add(wh(String(F.value),.85,[this.M.gold,this.M.goldS])),me=Cn(0,0,0);be.getWorldPosition(me),_e.skip||Oe("coin",{vol:.6,rate:1+Y*.15,flat:!0}),await pe(240,J=>{Q.position.lerpVectors(me,le.num.position,Ve.io(J)),Q.position.z+=Math.sin(J*Math.PI)*1.2,Q.rotation.y=J*Math.PI*2}),Q.visible=!1,this.plus(le,F.value,!0),F.turn&&(m(`<b>${F.man.name}</b>의 지략으로 역전!`,"turn"),this.shake=1,Oe("bigdrum",{vol:.8,flat:!0}),await Ee(520));let Le=be.position.clone(),$=be.scale.x,ae=Cn(H*(Y?-.62:.62),-.38,.2);pe(260,J=>{be.position.lerpVectors(Le,ae,Ve.io(J)),be.scale.setScalar(Lt($,.4,Ve.io(J)))}),await Ee(70)};try{if(e.chain===1&&o&&m(p?`<b>${p}</b>`:""),await pe(o?400:300,le=>R.forEach(H=>H.acts.forEach((se,fe)=>{se.root.position.x=Hp(H.s)[fe].x+vt[H.s]*2.6*(1-Ve.out(le)),le<1?se.stride(le*1.5,fe*.2):se.rest()}))),await U("start"),o){this.shake=.4;let le=Q=>Q.dice.length,H=x.men[0].name,se=_.men[0].name,fe=s.length>1?"비겨서 다시! ":"";fy==="A"?(m(`${fe}<b>${H}</b>의 공격! 주사위 ${le(x)}개`),k(x),await Ee(280),await ee(x),await q(x),this.look(Tl,420),m(`${zw(x.score)} 막아라! <b>${se}</b>, 주사위 ${le(_)}개`),k(_),await Ee(320),await ee(_),await q(_),await Ee(160)):(m(`${fe}<b>${H}</b> 대 <b>${se}</b>!`),k(x),k(_),await Ee(420),await G(),await q(x),await q(_),await Ee(160)),await z("halve"),await U("dice"),D1(!0);let be=Op(r.a,r.d,x.men,_.men),ce=null,Ne=0,K=_e.slow;fy==="C"&&(_e.slow*=.66);for(let Q of be){let me=P[Q.side];if(Q.side!==ce){ce&&this.turn(P[ce],0,340),ce=Q.side,Ne=0,this.look({x:vt[ce]*.28,tx:vt[ce]*.1,ty:1.85,z:12.6,y:4.7},420);let Le=[...me.dice];pe(300,$=>Le.forEach((ae,J)=>{let xe=Ve.io($);ae.position.set(Lt(ae.home.x,(J-(Le.length-1)/2)*Math.min(.4,1.9/Le.length),xe),Lt(ae.home.y,.44,xe),ae.home.z),ae.scale.setScalar(ae.s*(1-(Le.length>6?.5:.36)*xe))}))}await te(Q,Ne++)}ce&&(this.turn(P[ce],0,340),await Ee(240)),_e.slow=K;for(let Q of R){if(Q.r.wise){let me=l.some($=>$.side===Q.s&&$.id==="C14"),Le=l.some($=>$.side===Q.s&&$.id==="C05");me&&await this.letters(Q,h),m(`${me?"<b>훈민정음!</b> ":Le?"<b>용화향도!</b> ":""}지혜 +${Q.r.wise}`,me?"hot":""),B(Q,`지혜 +${Q.r.wise}`,!0),this.plus(Q,Q.r.wise,!0),await Ee(420)}Q.r.relief&&(m(`<b>구원병</b> 도착! +${Q.r.relief}`),B(Q,`구원병 +${Q.r.relief}`,!0),this.plus(Q,Q.r.relief,!0),await Ee(420))}await z("erase")}else{R.forEach(H=>{k(H),H.dice.forEach(se=>this.spin(se))}),m(`${St[x.pl]} : ${St[_.pl]}`);let le=E();await Ee(420),R.forEach(H=>{H.dice.forEach((se,fe)=>this.land(se,H.r.roll.dice[fe],!1,fe)),H.score=0,this.plus(H,H.r.total,!0)}),le.end(),this.shake=.5,await Ee(520)}R.forEach(le=>{Math.round(le.r.total)!==le.score&&(le.score=Math.round(le.r.total),this.paint(le))});let Y={attackerWins:c==="a",push:i.push,loot:i.loot};if(i.gate){let le=_e.now;_e.skip=!1;let H=await i.gate();if(u+=_e.now-le,!H){m("<b>무효!</b> 다시 한 판","hot"),await this.stamp(P[Fr(c)],"무효",!1,h,420),await pe(200,se=>{h.style.opacity=String(1-se)}),d=_e.now;return}Y=H,c=H.attackerWins?"a":"d",_e.skip=this.rush}await U("result"),await this.finish(P,c,e,Y,h,m,o),d=_e.now,Y.loot!==void 0?await this.prize(P,c,Y.loot,o,h,m,Y.card):await Ee(o?500:250),await pe(170,le=>{h.style.opacity=String(1-le)})}finally{clearTimeout(g),w?.end(),H1(),this.offs.splice(0).forEach(F=>F()),_e.skip=!1,_e.slow=1,_e.fast=1,h.remove(),this.active=!1,this.T=null,this.spinning.clear(),R.forEach(F=>F.acts.forEach(Y=>Y.dispose())),this.junk.splice(0).forEach(F=>F.removeFromParent()),this.shake=0,this.times.push({sec:_e.now-a-u,win:d-a-u,kind:o?e.chain>1?"chain":"full":"brief",cut:!!i.cut})}}async finish(e,t,i,s,r,o,a){let l=e[t],c=e[Fr(t)],u=this.at(l,0),d=u.root.position.clone(),h=-vt[t],f=this.at(c,0).root.position.clone(),p=i.result.diff,y=a?this.strikes=(this.strikes+1+Math.floor(Math.random()*2))%3:0;o(""),this.look({...Tl,z:13,ty:2},420),await Ee(a?300:60);let m=l.acts.filter(E=>E!==u),g=m.map(E=>E.root.position.clone());y===1&&pe(760,E=>{u.root.position.y=d.y+Math.sin(Math.min(1,E*1.15)*Math.PI)*1.3}),y===2&&pe(620,E=>m.forEach((S,x)=>{let _=Math.sin(Math.min(1,E*1.1)*Math.PI);S.root.position.set(g[x].x+h*1.5*_,Lt(g[x].y,.22,_),g[x].z+(x?.9:.5)*_),E<1?S.stride(E*2,x*.3):S.rest()}));let v=()=>{},T=new Promise(E=>{v=E}),w=u.attack(this.scene,f,()=>{let E=Cn(vt[c.s]*1.05,1.5,1);this.shake=1.25,this.flash(E,1.5,520,"#fff",5.5),zt.burst(this.scene,E,p>=7?3.4:2.6),_e.skip||Oe("heavy",{vol:1}),O1(l.pl===0),Oe(l.pl===0||c.pl!==0?"bigdrum":"gong",{vol:.9,delay:.16,flat:!0});for(let S=0;S<14;S++){let x=this.add(new Us(new us({map:gy(),color:"#ffb347",blending:wi,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}))),_=Math.random()*6.3,P=1+Math.random()*2.4;pe(560,R=>{x.position.set(E.x+Math.cos(_)*P*R*1.4,E.y+Math.sin(_)*P*R*1.2-R*R*1.4,1),x.scale.setScalar(.34*(1-R)+.01)})}for(let[S,x]of[["승리",l],["패배",c]]){let _=x===l,P=this.add(wh(S,1,_?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS])),R=_?.85:.7;P.position.set(vt[x.s]*1.2,_?3.3:1.7,_?.7:1.2),P.rotation.y=-vt[x.s]*.25,pe(300,U=>P.scale.setScalar(R*(.1+.9*Ve.back(U)))),_||(this.bad=P)}v()},!1);await T,c.acts.forEach(E=>{let S=E.root.position.clone();E.u.flash.value=.9,pe(720,x=>{E.u.flash.value=Math.max(0,.9-x*3),E.root.position.set(S.x+vt[c.s]*x*3.6,S.y+Math.sin(x*Math.PI*.8)*1.5,S.z),E.body.rotation.z=-vt[c.s]*x*2.2,E.u.gray.value=x*.6,x>=1&&(E.root.visible=!1)})}),w.then(()=>pe(200,E=>{u.root.position.y=Lt(u.root.position.y,d.y,E)})),await Ee(a?420:260),s.grudge&&l.acts.forEach(E=>{let S=E.root.position.clone();E.u.flash.value=.9,pe(620,x=>{E.u.flash.value=Math.max(0,.9-x*3),E.root.position.set(S.x+vt[l.s]*Ve.out(x)*1.9,S.y+Math.sin(x*Math.PI)*.9,S.z),E.body.rotation.z=-vt[l.s]*Math.sin(x*Math.PI)*.6})}),vn("b-push",s.grudge?`혼자 가지 않는다! <b>${s.push}</b>`:t==="d"?`막아 냈다! <b>한 칸 전진</b><small>${p}점 차이 = ${s.push}</small>`:`${p}점 차이 = <b>${s.push}</b>`,r),s.grudge||Promise.all(l.acts.map((E,S)=>Ee(S*70).then(()=>E.cheer(2)))),await Ee(a?600:620)}async count(e,t,i=360){let s=e.score;_e.skip||Oe("reel",{vol:.8}),await pe(i,r=>{e.score=Math.round(Lt(s,t,r)),this.paint(e,!0)})}spotOf(e){return e.num.updateWorldMatrix(!0,!1),this.px(e.num.getWorldPosition(Cn(0,0,0)))}async stamp(e,t,i,s,r){let[o,a]=this.spotOf(e),l=vn(`b-st${i?"":" miss"}`,t,s);l.style.left=`${Math.max(74,Math.min(innerWidth-74,o))}px`,l.style.top=`${a+86}px`,_e.skip||Oe("drum",{vol:.9,flat:!0}),this.shake=Math.max(this.shake,.6),await Ee(240+r),pe(200,c=>{l.style.opacity=String(1-c)}).then(()=>l.remove())}async omen(e,t,i,s,r,o){let a=t.p==="odd",l=i?.name??"",c=i?.id==="C26",u=/도깨비$/.test(l),d=this.T[Fr(e.s)];if(i?.hide){let y=[...d.adds.children].find(m=>m.textContent==="숨긴 카드");y&&(y.textContent=l)}r(`<b>${l}!</b> ${t.k==="halve"?"합":"점수"} ${t.from}은 ${t.from%2?"홀수":"짝수"}`,t.hit?"hot":"");let[h,f]=this.spotOf(e),p=null;if(u){p=Hw(a),s.append(p),p.style.left=`${Math.max(2,Math.min(innerWidth-152,h-vt[e.s]*96-75))}px`,p.style.top=`${f-96}px`;let y=p;await pe(180,m=>{y.style.transform=`scale(${Ve.back(m)})`})}if(await this.stamp(e,a?"홀!":"짝!",t.hit,s,t.hit?200:90),!t.hit){if(p){let y=p;await pe(320,m=>{y.style.transform=`rotate(${Math.sin(m*26)*6}deg)`,y.style.opacity=String(Math.min(1,(1-m)*2))}),y.remove()}r("빗나갔어요","low"),await Ee(160);return}if(t.k==="halve"){if(p){let g=p;await pe(170,v=>{g.style.transform=`rotate(${(-26*Math.sin(v*Math.PI*.5)).toFixed(1)}deg)`}),await pe(90,v=>{g.style.transform=`rotate(${Lt(-26,34,v).toFixed(1)}deg)`})}if(c){_e.skip||Oe("whoosh",{vol:.9});let g=vn("b-wave","",s);await pe(420,v=>{g.style.transform=`translateX(${Lt(-vt[e.s]*110,0,v)}%)`}),pe(420,v=>{g.style.transform=`translateX(${Lt(0,vt[e.s]*110,v)}%)`}).then(()=>g.remove())}this.shake=1.1,_e.skip||Oe("heavy",{vol:.9}),e.num.visible=!1;let y=String(e.score).padStart(2,"0"),m=[-1,1].map(g=>{let v=vn("b-half",y,s);return v.style.left=`${h}px`,v.style.top=`${f}px`,v.style.clipPath=g<0?"polygon(0 0,56% 0,44% 100%,0 100%)":"polygon(56% 0,100% 0,100% 100%,44% 100%)",[v,g]});await pe(440,g=>m.forEach(([v,T])=>{v.style.transform=`translate(-50%,-50%) translate(${T*46*Ve.out(g)}px,${120*g*g}px) rotate(${T*24*g}deg)`,v.style.opacity=String(Math.min(1,(1-g)*2.2))})),m.forEach(([g])=>g.remove()),e.score+=t.to-t.from,this.paint(e,!0),e.num.visible=!0,this.plus(e,0,!0),o(e,"합이 절반",!1)}else{let y=t.i===void 0?null:e.dice[t.i];if(_e.skip||Oe("slash",{vol:.7}),y){let m=y.position.clone(),g=y.scale.x;pe(420,v=>{y.position.set(m.x+vt[e.s]*v*2.4,m.y+Math.sin(v*2.4)*1.2,m.z+v),y.scale.setScalar(Math.max(.001,g*(1-v))),y.rotation.z+=.2})}r(`마지막 주사위 ${t.from-t.to}점이 지워졌다!`,"hot"),await this.count(e,e.score+t.to-t.from),o(e,`주사위 지움 -${t.from-t.to}`,!1)}if(p){let y=p;pe(220,m=>{y.style.opacity=String(1-m)}).then(()=>y.remove())}await Ee(260)}async letters(e,t){let[i,s]=this.spotOf(e),r=vn("b-hun","",t);r.style.left=`${i}px`,r.style.top=`${s}px`,_e.skip||Oe("gong",{vol:.5,flat:!0}),await pe(620,o=>{r.style.clipPath=`inset(0 0 0 ${((1-Ve.out(o))*100).toFixed(0)}%)`,r.style.opacity=String(Math.min(1,o*3))}),pe(900,o=>{r.style.opacity=String(1-o),r.style.transform=`translate(-50%,-50%) scale(${1+o*.25})`}).then(()=>r.remove())}async swap(e){let t=this.T,i=document.querySelector(".battle");if(!t||!i)return;let s=vn(`b-wave${e?"":" card"}`,"",i),r=t.a.num,o=t.d.num,a=r.userData.home,l=o.userData.home,c=r.rotation.y,u=o.rotation.y;Oe("whoosh",{vol:1}),e&&Oe("bigdrum",{vol:.8,flat:!0}),this.shake=.9,pe(1150,d=>{s.style.transform=`translateX(${Lt(-105,105,d)}%)`}).then(()=>s.remove()),await Ee(260),await pe(620,d=>{let h=Ve.io(d),f=Math.sin(d*Math.PI);r.position.lerpVectors(a,l,h),o.position.lerpVectors(l,a,h),r.position.y+=f*.5,r.position.z+=f*1.4,o.position.y-=f*.5,r.rotation.y=Lt(c,u,h),o.rotation.y=Lt(u,c,h)}),[t.a.num,t.d.num]=[o,r],[t.a.dig,t.d.dig]=[t.d.dig,t.a.dig],[t.a.score,t.d.score]=[t.d.score,t.a.score],r.userData.home=l,o.userData.home=a,this.paint(t.a,!0),this.paint(t.d,!0),Oe("lock",{vol:.9}),await Ee(320)}async prize(e,t,i,s,r,o,a){let l=vt[Fr(t)];if(!i){s&&(o("이번에는 전리품이 없어요","low"),await Ee(500));return}let c=e[t].pl===0,u=i==="evade"?"삼십육계":c&&a?a:"카드 한 장";if(!s){vn("b-get",`${Ur}<b>${St[e[t].pl]}</b> ${i==="evade"?"삼십육계":"카드"} +1`,r),await Ee(350);return}let d=this.M.gold,h=this.add(new qe(new Vn(1.42,1.99,.07),[d,d,d,d,new Dn({map:Th(i,c?a:void 0),roughness:.6,envMapIntensity:.35}),ji("#3a1512",.5,.2)]));h.castShadow=!0,_e.skip||Oe("coin",{rate:.8,flat:!0}),o(`전리품! <b>${Ch(u,"을","를")}</b> 얻었어요`,"low"),this.flash(Cn(l*1.2,2.25,1.7),1,700,"#ffe9a8",5),await pe(620,f=>{let p=Ve.out(f);h.position.set(l*1.2,1.2+1.05*p,1+.9*p),h.rotation.y=(1-p)*Math.PI*5,h.scale.setScalar(.2+.8*p),this.bad&&(this.bad.visible=p<.35)}),await pe(850,f=>{h.rotation.y=Math.sin(f*5)*.22})}};function Hw(n){let e=document.createElement("canvas"),t=e.getContext("2d"),i=Ep(t),s="#241512";e.className="b-gob",e.width=e.height=300,t.translate(20,40),t.scale(1.5,1.5),i.gob(66,60,n?"#e0735f":"#6f9fd8"),i.l([[66,96],[66,112],[66,126]],9),i.k([[66,126],[50,160]],9),i.k([[66,126],[84,160]],9),i.k([[66,104],[96,98],[112,66]],9),i.f([[104,70],[118,74],[140,10],[112,2]],"#a66a35",7);for(let[r,o]of[[116,22],[128,34],[112,42]])i.o(r,o,3.5,s,0);return e}var zw=n=>`${n}점을`,gy=(()=>{let n=null;return()=>n??(n=xt(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffe9a8"),t.addColorStop(.55,"#ff7a3a55"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,128,128)}))})();async function Gw(n){if(_e.skip)return;Oe("gong",{vol:.8,flat:!0});let e=_e.slow;_e.slow=1;let t=Zs[n.man.faction??""]??Zs.청룡,i=n.man.id==="C21"&&n.kind==="comeback"?"1597년 장계 『이충무공전서』":zo[n.man.id],s=n.man.id==="C21"?n.line:Ho[n.man.id]??n.line,r=vn("cut",`<div class="cut-band"></div><div class="cut-art" style="background-image:url(assets/demo/full/${n.man.id}.webp)"></div><div class="cut-txt"><i>${n.sub}</i><b>${n.man.name}</b><p>${ry(n.man.id,s,i)}</p></div>`,document.body);r.style.setProperty("--band",t.band),r.style.setProperty("--edge",t.edge),r.style.setProperty("--ink",t.ink),r.addEventListener("pointerdown",()=>{_e.skip=!0}),await pe(260,o=>r.style.setProperty("--k",String(Ve.out(o)))),await Ee(1250),await pe(180,o=>{r.style.opacity=String(1-o)}),r.remove(),_e.skip=!1,_e.slow=e}var Vo=new Set(["C21","C14","C05","C07"]),Ih=[],Lh=!1,Al={long:10.82,short:1.95},Vw={long:17.4,short:4.05},yy=()=>window.DOH_CINEMA,Ww=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,zp=null;function $w(){return zp??(zp=new Promise(n=>{let e=document.createElement("script");e.src="cinema.js",e.onload=()=>n(yy()??null),e.onerror=()=>{e.remove(),zp=null,n(null)},document.head.append(e)}))}async function Rl(n,e){let t=await $w();if(!t)return!1;document.fonts?.load('62px "Demo Brush"',"가").catch(()=>{});let[i]=await Promise.all([t.ready(n),k1(`legend_${e}`)]);return i}var Xw=(n,e)=>Promise.race([n,new Promise(t=>setTimeout(()=>t(!1),e))]);async function Cl(n,e,t,i,s={}){if(!Vo.has(e.id)||!await Xw(Rl(e.id,t),s.patience??8e3).catch(()=>!1))return!1;let r=yy(),o=`legend_${t}`,a=t==="short",l=Ww(),c=document.createElement("div");c.className="cn",c.innerHTML=`<div class="cn-s" role="img" aria-label="${e.name}, ${i}"></div>${a?"":'<button class="btn sm cn-x">건너뛰기</button>'}`,n.append(c);let u=c.firstElementChild,d=c.querySelector(".cn-x");_p(!0),Lh=!0;let h=bp(o,s.atReveal?Al[t]-.3:l?a?1.42:8.22:0),f=!1,p=performance.now(),y=h.time(),m=document.createElement("i");m.style.cssText="position:absolute;height:env(safe-area-inset-top)",c.append(m);let g=r.play(u,{id:e.id,short:a,name:i,time:()=>h.time(),calm:l,safe:m.offsetHeight});return m.remove(),c.addEventListener("pointerdown",v=>{v.stopPropagation();let T=h.time();a?performance.now()-p>150&&(f=!0):v.target.closest(".cn-x")?T<Al.long-.3&&(h.stop(.05),h=bp(o,Al.long-.3)):T>Al.long+1.5&&(f=!0)}),c.addEventListener("click",v=>v.stopPropagation()),await new Promise(v=>{let T=()=>{let w=h.time();d?.classList.toggle("gone",w>Al.long-.3),f||w>=Vw[t]||!c.isConnected?v():setTimeout(T,40)};T()}),Ih.push({...g.stats(),id:e.id,mode:t,late:Math.round((h.time()-y)*1e3-(performance.now()-p))}),Lh=!1,_p(!1),h.stop(a?.5:1),c.classList.add("bye"),await new Promise(v=>setTimeout(v,240)),g.stop(),c.remove(),!0}var _s=(n,e="",t)=>{let i=document.createElement("div");return i.className=n,i.innerHTML=e,t?.append(i),i};async function kh(n,e){let t={skip:_e.skip,slow:_e.slow,fast:_e.fast};_e.skip=!1,_e.slow=_e.fast=1,n.addEventListener("pointerdown",i=>{i.stopPropagation(),_e.skip=!0});try{await e()}finally{n.remove(),Object.assign(_e,t)}}var Gp=new Set,xy=()=>Gp.clear();async function Vp(n,e){if(Vo.has(n.id)&&Pe.cut!=="off"&&!(Pe.cut==="once"&&Gp.has(n.id))&&Ut.get("turbo")!=="1"&&await Cl(document.body,n,"short",At[n.id].name,{patience:2500})){Gp.add(n.id);return}await qw(n,e)}async function qw(n,e){let t=Zs[n.faction??""]??Zs.청룡,i=_s("sk",`<div class="sk-b"><i class="sk-f" style="background-image:url(assets/demo/full/${n.id}.webp)"></i><b>${At[n.id].name}</b></div><small style="--pc:${en[e]}">${St[e]} · ${n.name}</small>`,document.body);i.style.setProperty("--band",t.band),i.style.setProperty("--edge",t.edge),Oe("bigdrum",{flat:!0}),Oe("whoosh",{vol:.6}),await kh(i,async()=>{await pe(170,s=>i.style.setProperty("--k",String(Ve.out(s)))),Oe("gong",{vol:.5,flat:!0}),await Ee(620),await pe(130,s=>{i.style.opacity=String(1-s)})})}async function Dh(n,e,t,i=1e3,s=""){let r=_s("cs","",document.body),o=ki(n,Math.min(230,innerWidth*.56));r.append(o),_s("cs-t",`<b style="--pc:${en[e]}">${St[e]}</b> ${t}${s?`<span class="cs-so">${s}</span>`:""}`,r),Oe("card",{vol:.9}),await kh(r,async()=>{await pe(200,a=>{o.style.transform=`translateY(${((1-Ve.out(a))*90).toFixed(0)}px) rotate(${((1-a)*-9).toFixed(1)}deg) scale(${(.6+.4*Ve.back(a)).toFixed(3)})`,r.style.opacity=String(Math.min(1,a*2))}),await Ee(Math.max(100,i-350)),await pe(150,a=>{r.style.opacity=String(1-a),o.style.transform=`translateY(${(-40*a).toFixed(0)}px)`})})}async function vy(n,e,t=1500){let i=_s("cs deal",'<h2>받은 카드</h2><div class="dl-r"></div>',document.body),s=i.querySelector(".dl-r"),r=Math.min(150,(Math.min(innerWidth,560)-44)/Math.min(4,n.length)-8),o=n.map(a=>{let l=_s("dl-c","",s);return l.style.width=`${r}px`,l.append(ki(a,r)),_s("dl-t",Ci.get(a).text,l),l});_s("cs-t",`<small>${e?`삼십육계 ${e}장도 함께 · `:""}누르면 바로 시작</small>`,i),Oe("card",{vol:.9}),await kh(i,async()=>{await pe(320,a=>o.forEach((l,c)=>{let u=Ve.back(Math.min(1,Math.max(0,a*1.6-c*.2)));l.style.transform=`translateY(${((1-u)*80).toFixed(0)}px) rotate(${((1-u)*-8).toFixed(1)}deg)`,l.style.opacity=String(Math.min(1,Math.max(0,u)))})),await Ee(t),await pe(180,a=>{i.style.opacity=String(1-a)})})}async function _y(n,e,t,i,s=1100){let r=_s("cs tkt","",document.body),o=document.createElement("canvas"),a=Math.min(200,innerWidth*.48),l=Th("evade").image;o.width=l.width,o.height=l.height,o.style.width=`${a}px`,o.getContext("2d").drawImage(l,0,0),r.append(o),r.style.setProperty("--pc",en[n]),_s("cs-t",`<strong>${e}</strong><span class="cs-so">${t}</span><small>${i}</small>`,r),Oe("card",{vol:.9}),await kh(r,async()=>{await pe(180,c=>{o.style.transform=`rotate(${((1-c)*-12).toFixed(1)}deg) scale(${(.5+.5*Ve.back(c)).toFixed(3)})`,r.style.opacity=String(Math.min(1,c*2))}),await Ee(Math.max(100,s-180)),await pe(130,c=>{r.style.opacity=String(1-c)})})}var Wo=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},by=n=>`background-image:url(assets/demo/full/${n}.webp)`;function My(n,e,t,i){let s=n,r=performance.now(),o=setInterval(()=>{let a=performance.now();e()||(s-=Math.min(200,a-r)),r=a,t(Math.max(0,s/n)),s<=0&&(clearInterval(o),i())},50);return()=>clearInterval(o)}var Sy=(n,e)=>n.foes[e]?.length?n.foes[e]:null,wy=(n,e)=>`<p class="pk-q">누구에게 쓸까요?</p><div class="pk-foe">${e.map(t=>`<button data-foe="${t}" style="--pc:${en[t]}">${Bn(n.players[t].men[0].id)}<b>${St[t]}</b><small>${n.rank(n.players[t])}등 · ${n.remaining(n.players[t])}칸<br>카드 ${n.players[t].hand.length}장</small></button>`).join("")}</div>`;function Ey(n,e,t){document.querySelector(".cpk")?.remove();let i=!!e?.cards.includes(t),s=Ci.get(t),r=i&&e?Sy(e,t):null,o=i&&s.pick==="dir",a=e?n.canBack(n.players[e.player]):!1,l=Wo("cpk",`<div class="pk-in"><div class="pk-c"></div><p class="pk-t">${s.text}</p>${r?wy(n,r):o?`<div class="pk-foe two"><button data-dir="-1" ${a?"":"disabled"}><b>뒤로 4칸</b></button><button data-dir="1"><b>앞으로 4칸</b></button></div>`:`<p class="pk-q">${i?"카드를 한 번 더 누르면 씁니다":`지금은 쓸 수 없어요 · ${Ar[s.when]}에 쓰는 카드`}</p>`}</div>`,document.body),c=ki(t,Math.min(236,innerWidth*.6));return l.querySelector(".pk-c").append(c),i&&!r&&!o&&l.classList.add("go"),Oe("card",{vol:.6}),new Promise(u=>{let d=h=>{l.remove(),u(h)};l.onclick=h=>{let f=h.target,p=f.closest("button");if(p){p.disabled||d({card:t,...p.dataset.foe?{foe:+p.dataset.foe}:{},...p.dataset.dir?{dir:+p.dataset.dir}:{}});return}f===c&&i&&!r&&!o?d({card:t}):f.closest(".pk-foe")||d(null)}})}function Ty(n,e,t=5){document.querySelector(".ps")?.remove();let i=n.players[e.player],s=o=>{let a=At[o.id];if(!a)return["능력 없음",!1];if(e.skills.includes(o.id))return["지금 쓸 수 있어요",!0];let l=n.costOf(o.id);return[i.gauge<l?`기세 ${l}%부터`:a.when!==e.when?`${Ar[a.when]}에 씁니다`:a.side&&a.side!==e.side?a.side==="a"?"공격할 때 씁니다":"막을 때 씁니다":"지금은 쓸 데가 없어요",!1]},r=Wo("ps",`<div class="ps-in"><h2>누구의 필살기를 쓸까요?</h2><div class="ps-l">${i.men.map(o=>{let a=At[o.id],[l,c]=s(o);return`<button data-id="${o.id}" class="${c?"on":""}${a?"":" no"}" ${c?"":"disabled"}><i style="${by(o.id)}"></i><u>${o.name}</u><b>${a?.name??"-"}</b><small>${a?.text??"일반 병사에게는 필살기가 없습니다"}</small><em>${l}</em></button>`}).join("")}</div><div class="ps-f"></div><button class="btn sm ps-x">안 쓴다</button></div>`,document.body);return Oe("t1",{vol:.5}),new Promise(o=>{let a="",l=u=>{c(),r.remove(),o(u)},c=My(t*1e3,()=>!1,u=>r.style.setProperty("--k",String(u)),()=>l(null));r.onclick=u=>{let d=u.target.closest("button");if(!d)return;if(d.classList.contains("ps-x"))return l(null);if(d.dataset.foe)return l({skill:a,foe:+d.dataset.foe});if(!d.dataset.id||d.disabled)return;a=d.dataset.id;let h=Sy(e,a);if(!h)return l({skill:a});r.querySelectorAll(".ps-l button").forEach(f=>f.classList.toggle("sel",f===d)),r.querySelector(".ps-f").innerHTML=wy(n,h)}})}var Nh=class{constructor(e,t,i=0){re(this,"g",t);re(this,"me",i);re(this,"box");re(this,"q",null);re(this,"done",null);re(this,"key","");this.box=Wo("pw",'<div class="fan"></div><button class="ki" aria-label="필살기"><i></i><span></span><b>필살기</b></button>',e),e.prepend(this.box),this.box.onclick=s=>{let r=s.target,o=r.closest("[data-card]");o?this.card(o.dataset.card):r.closest(".ki")&&this.skill()},this.paint()}paint(){let e=this.g.players[this.me],t=e.men.some(c=>At[c.id])&&this.g.rules.power.skills,i=new Set(this.q?.cards??[]),s=this.box.querySelector(".ki"),r=e.hand.join()+"|"+[...i].join(),o=e.men.some(c=>At[c.id]&&e.gauge>=this.g.costOf(c.id));if(s.hidden=!t,s.style.setProperty("--g",`${e.gauge}%`),s.querySelector("span").textContent=`${Math.round(e.gauge)}%`,s.classList.toggle("full",o),s.classList.toggle("now",!!this.q?.skills.length),r===this.key)return;this.key=r;let a=this.box.querySelector(".fan"),l=e.hand.length;a.innerHTML="",e.hand.forEach((c,u)=>{let d=Wo(`fc${i.has(c)?" on":""}`,"",a,"button");d.dataset.card=c,d.setAttribute("aria-label",c),d.style.setProperty("--r",`${((u-(l-1)/2)*6).toFixed(1)}deg`),d.style.setProperty("--y",`${(Math.abs(u-(l-1)/2)*4).toFixed(1)}px`),d.append(ki(c,62))})}open(e){return this.q=e,this.paint(),new Promise(t=>{this.done=t})}close(){this.q=null,this.done=null,document.querySelectorAll(".cpk,.ps").forEach(e=>e.remove()),this.paint()}async card(e){let t=this.q,i=await Ey(this.g,t,e);i&&this.q===t&&this.done?.(i)}async skill(){let e=this.q;if(!e)return;let t=await Ty(this.g,e);t&&this.q===e&&this.done?.(t)}};function Wp(n,e){let t=n.players[e.player],i=e.when==="after",s=ln(n.players[e.attacker].men),r=cn(n.players[e.defender].men),o=(u,d,h)=>Math.max(1,h+n.standing(n.players[u],d,n.players[d==="a"?e.defender:e.attacker]).dice-(n.famine>0?1:0)),a=(u,d,h,f)=>`<div style="--pc:${en[d]}"><i>${St[d]} · ${u}</i>${Bn(h.id)}<b>${h.name}</b><u>주사위 ${f}개</u></div>`,l=Wo(`ev-ask${i?" aft":""}`,`<h2>${i?`${e.diff}점 차로 졌어요. 뒤집을까요?`:"싸울까요?"}</h2>${i?"":`<div class="ev-two">${a("공격",e.attacker,s,o(e.attacker,"a",s.atk))}<em>대</em>${a("방어",e.defender,r,o(e.defender,"d",r.def))}</div>`}<div class="ev-c">${e.skills.length?`<button class="ev-k"><i style="${by(e.skills[0])}"></i><b>필살기</b></button>`:""}</div><div class="ev-b${e.evade?"":" one"}"><button class="btn ev-go"><span>${i?"그대로 둔다":"싸운다"}</span></button>${e.evade?`<button class="btn ev-no">${Ur}<span>삼십육계<small>남은 ${t.evade}장</small></span></button>`:""}</div>`,document.body),c=l.querySelector(".ev-c");for(let u of e.cards){let d=Wo("fc on","",c,"button");d.dataset.card=u,d.setAttribute("aria-label",u),d.append(ki(u,66))}return c.children.length||c.remove(),Oe("t1",{vol:.5}),new Promise(u=>{let d=!1,h=p=>{f(),l.remove(),document.querySelectorAll(".cpk,.ps").forEach(y=>y.remove()),u(p)},f=My(3e3,()=>d,p=>l.style.setProperty("--k",String(p)),()=>h(null));l.onclick=async p=>{let y=p.target.closest("button");if(!y||d)return;if(y.classList.contains("ev-go"))return h(null);if(y.classList.contains("ev-no"))return h({evade:!0});d=!0;let m=y.dataset.card?await Ey(n,e,y.dataset.card):await Ty(n,e);d=!1,m&&h(m)}})}var $p={ga:{id:"ga",name:"수묵 담채",bg:"#e6dcc4",sun:"#fff3dc",sunI:1.9,amb:"#e8e4da",ambI:1.7,side:"#8d8371",road:"#d8cdb4",sky:["#cfc3a6","#bfae8a"]},na:{id:"na",name:"동화풍 채색",bg:"#a9d3e4",sun:"#fff0cf",sunI:2.3,amb:"#dcecff",ambI:1.5,side:"#8a7a64",road:"#e2cfa6",sky:["#6fb1d6","#5e8f63"]},da:{id:"da",name:"어두운 판타지",bg:"#121324",sun:"#ffd9a0",sunI:2,amb:"#7d88c0",ambI:1.5,side:"#3e3a46",road:"#8d8494",sky:["#06070f","#1c1a2c"]}},Ay=[["현무","#2f4a78"],["주작","#c23a2c"],["백호","#e9e6dc"],["청룡","#1f7a68"]],Yw={card:"#4fae62",treasure:"#e2b13a",event:"#a45bd0",warp:"#39c2dc",fwd:"#ffd257",back:"#3b2a1d",center:"#e88b2e",start_goal:"#c8402f"},Uh=new Set(["명량","한산도","살수","청해진"]),Di=.36,Ry={gate:[2.9,2.9],altar:[3.3,3.3],portal:[2.3,2.3],pine:[2.3,2.3],house:[2.6,2.6],mountain:[6,6],chest:[1.05,1.05]};function Zw(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Qw=n=>xt(128,384,e=>{let t=e.createLinearGradient(20,0,110,0);t.addColorStop(0,"#b9854e"),t.addColorStop(.45,"#a06a3a"),t.addColorStop(1,"#5a3519"),e.fillStyle=t,e.beginPath(),e.roundRect(24,40,80,344,12),e.fill(),e.strokeStyle="rgba(60,32,14,.5)",e.lineWidth=2;for(let i=0;i<7;i++)e.beginPath(),e.moveTo(32+i*11,210),e.bezierCurveTo(28+i*12,270,36+i*10,320,32+i*11,384),e.stroke();e.fillStyle=n?"#2b1c14":"#241711",e.beginPath(),n?e.ellipse(64,40,48,26,0,0,7):(e.moveTo(14,58),e.lineTo(24,14),e.lineTo(104,14),e.lineTo(114,58),e.closePath()),e.fill(),n||e.fillRect(6,48,116,12);for(let i of[44,84])e.fillStyle="#f6ecd6",e.beginPath(),e.ellipse(i,96,17,15,0,0,7),e.fill(),e.strokeStyle="#2a1509",e.lineWidth=4,e.stroke(),e.fillStyle="#17100c",e.beginPath(),e.arc(i,97,7,0,7),e.fill(),e.beginPath(),e.lineWidth=8,e.moveTo(i-18,i<64?70:78),e.lineTo(i+18,i<64?78:70),e.stroke();e.fillStyle="#8a5228",e.beginPath(),e.moveTo(64,96),e.lineTo(84,138),e.quadraticCurveTo(64,152,44,138),e.fill(),e.strokeStyle="#3b1f0d",e.lineWidth=3,e.stroke(),e.fillStyle="#7c1712",e.beginPath(),e.roundRect(34,156,60,26,12),e.fill(),e.fillStyle="#f6ecd6";for(let i=0;i<5;i++)e.fillRect(39+i*10.5,158,8,9);if(!n){e.strokeStyle="#1c130e",e.lineWidth=3;for(let i=0;i<6;i++)e.beginPath(),e.moveTo(48+i*6,184),e.lineTo(50+i*5.5,206),e.stroke()}e.fillStyle="#f0e2c0",e.fillRect(46,214,36,150),e.fillStyle="#1a120d",e.font="bold 27px serif",e.textAlign="center",[...n?"지하여장군":"천하대장군"].forEach((i,s)=>e.fillText(i,64,241+s*28))}),Kw=n=>xt(160,160,e=>{let t=e.createRadialGradient(80,80,10,80,80,78);if(n?(t.addColorStop(0,"#fff3bd"),t.addColorStop(1,"#f0b92f")):(t.addColorStop(0,"#5d4633"),t.addColorStop(1,"#2e2118")),e.fillStyle=t,e.beginPath(),e.arc(80,80,76,0,7),e.fill(),!n){e.fillStyle="rgba(20,12,7,.55)";for(let[i,s,r]of[[42,60,13],[118,74,10],[58,118,11],[108,122,14]])e.beginPath(),e.ellipse(i,s,r*1.4,r,.3,0,7),e.fill()}e.lineJoin=e.lineCap="round";for(let i of n?[36,66,96]:[48,84])e.beginPath(),e.moveTo(42,i+30),e.lineTo(80,i),e.lineTo(118,i+30),e.strokeStyle=n?"#5a2b06":"#120a06",e.lineWidth=21,e.stroke(),e.strokeStyle=n?"#e2452c":"#c9b08c",e.lineWidth=12,e.stroke()}),Fh=class{constructor(e,t,i,s=7){re(this,"map",e);re(this,"board",t);re(this,"th",i);re(this,"group",new Ht);re(this,"R");re(this,"offs",[]);re(this,"art",(e,t=!0,i=!1)=>Pi(`assets/board/${this.th.id}/${e}.webp`,t,i));re(this,"lamps",[]);re(this,"dots",[]);re(this,"leg",0);re(this,"offLamp",()=>{});re(this,"marks",new Map);let r=9;for(let o of e.cells)for(let a of[...o.next,...o.shortcut!=null?[o.shortcut]:[]]){let l=t.cells.get(a);r=Math.min(r,Math.hypot(l.x-o.x,l.y-o.y))}this.R=2.02/r,this.build(s)}pos(e){let t=this.board.cells.get(e);return new C(t.x*this.R,Di,t.y*this.R)}heading(e){let{routes:t,turn:i}=this.board,s=[t.get("outer"),...[...i].map(o=>t.get(o))].find(o=>o.slice(0,-1).includes(e)),r=s?s[s.indexOf(e)+1]:this.board.cells.get(e).next[0];return this.pos(r).sub(this.pos(e)).setY(0).normalize()}dispose(){this.glow([]),this.trail([]),this.offs.forEach(e=>e()),this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}stand(e,t,i,s,r=!1){let o=new Ht,a=new yn(t,i).translate(0,i/2,0),l=new qe(a,new Kt({map:e,alphaTest:.45,side:Jt,color:this.th.id==="da"?"#c9c6d8":"#ffffff"}));l.rotation.x=-.42,r&&(l.scale.x=-1);let c=new qe(a,new Kt({map:e,alphaTest:.3,transparent:!0,opacity:.3,color:"#000",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:Jt}));return c.matrixAutoUpdate=!1,c.matrix.set(r?-1:1,.45,0,0,0,0,0,.03,0,-.34,1,0,0,0,0,1),o.add(c,l),o.position.copy(s),this.group.add(o),o}async build(e){let{group:t,map:i,th:s,R:r}=this,o=Zw(e+i.cells.length),a=r*3.5,l=new vr(s.sun,s.sunI);l.position.set(-r*.9,r*1.7,r*.35),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:1,far:r*5}),l.shadow.bias=-8e-4,l.shadow.normalBias=.04,t.add(l,new yr(s.amb,"#6b5a48",s.ambI));let c=new fn({color:"#888",transparent:!0,alphaMap:xt(256,256,K=>{let Q=K.createImageData(256,256);for(let me=0;me<256;me++)for(let Le=0;Le<256;Le++){let $=Math.abs(Le/127.5-1),ae=Math.abs(me/127.5-1),J=($**5+ae**5)**.2+Math.sin(Le*.11)*.018+Math.sin(me*.13+1)*.018,xe=255*Math.min(1,Math.max(0,(.97-J)/.24));Q.data.set([xe,xe,xe,255],(me*256+Le)*4)}K.putImageData(Q,0,0)})}),u=new qe(new yn(a,a).rotateX(-Math.PI/2),c);u.receiveShadow=!0,u.position.y=-.02,u.renderOrder=-5,t.add(u),this.art(`g_${i.id.replace(/_v\d+$/,"")}`).then(async K=>{c.map=K??await this.art("g_basic"),c.color.set("#fff"),c.needsUpdate=!0});let[d,h,f]=await Promise.all([this.art("stone"),this.art("road",!0,!0),this.art("dirt",!0,!0)]),p=new Set,y=[];for(let K of i.cells)for(let Q of[...K.next,...K.shortcut!=null?[K.shortcut]:[]]){let me=[K.id,Q].sort(($,ae)=>$-ae).join();if(p.has(me))continue;p.add(me);let Le=this.board.cells.get(Q);y.push({a:this.pos(K.id),b:this.pos(Q),outer:K.ring==="outer"&&Le.ring==="outer",sea:Uh.has(K.name)||Uh.has(Le.name)})}let m=new Vn(1,.2,1),g=new fn({color:s.side}),v=(K,Q,me)=>{if(!K.length)return;let Le=new hs(m,[g,g,me,g,g,g],K.length),$=new _t;K.forEach((ae,J)=>{let xe=ae.b.clone().sub(ae.a),ye=xe.length();$.compose(ae.a.clone().add(ae.b).multiplyScalar(.5).setY(.08),new jt().setFromAxisAngle(new C(0,1,0),Math.atan2(xe.x,xe.z)),new C(Q,1,ye)),Le.setMatrixAt(J,$)}),Le.receiveShadow=!0,Le.castShadow=!0,t.add(Le)},T=xt(128,256,K=>{for(let Q=0;Q<8;Q++)K.fillStyle=["#a9763f","#95642f","#b2814b"][Q%3],K.fillRect(0,Q*32,128,30),K.fillStyle="rgba(40,20,8,.7)",K.fillRect(0,Q*32+30,128,2),K.fillStyle="#3a2413",K.fillRect(10,Q*32+13,5,5),K.fillRect(112,Q*32+13,5,5)}),w=new fn({map:h,color:h?"#fff":s.road}),E=new fn({map:f,color:f?"#fff":s.road});v(y.filter(K=>K.sea),.95,new fn({map:T})),v(y.filter(K=>K.outer&&!K.sea),.95,w),v(y.filter(K=>!K.outer&&!K.sea),.72,E);let S=K=>K.type==="center"?1.75:K.type==="start_goal"?1.35:K.type==="fortress"?1.2:1,x=new Wn(.78,.84,Di,36),_=new fn({map:d,color:d?"#fff":"#bbb"}),P=new hs(x,[g,_,g],i.cells.length),R=new _t,U=new Bs(.79,.055,8,40).rotateX(-Math.PI/2),B=new hs(U,new Dn({roughness:.4,metalness:.35}),i.cells.length);i.cells.forEach((K,Q)=>{let me=this.pos(K.id),Le=S(K),$=new jt().setFromAxisAngle(new C(0,1,0),o()*6);R.compose(me.clone().setY(Di/2),$,new C(Le,1,Le)),P.setMatrixAt(Q,R),R.compose(me.clone().setY(Di-.01),$,new C(Le,1,Le)),B.setMatrixAt(Q,R);let ae=Ay.find(([J])=>K.name.startsWith(J));B.setColorAt(Q,new Ke(ae?ae[1]:Yw[K.type]??"#8c8069"))}),P.castShadow=P.receiveShadow=!0,B.castShadow=!0,t.add(P,B);let[k,I,O,q,z,ee,G,te]=await Promise.all(["gate","altar","portal","chest","whirl","pine","house","mountain"].map(K=>this.art(K))),F=(K,Q,me,Le=1,$=!1)=>{K&&this.stand(K,Ry[Q][0]*Le,Ry[Q][1]*Le,me,$)},Y=(K,Q)=>xt(128,128,me=>{me.fillStyle=Q,me.beginPath(),me.arc(64,64,50,0,7),me.fill(),me.strokeStyle="rgba(255,240,200,.9)",me.lineWidth=5,me.stroke(),me.fillStyle="#fff6df",me.font="bold 62px serif",me.textAlign="center",me.textBaseline="middle",me.fillText(K,64,68)}),le=(K,Q,me,Le=Di+.012)=>{let $=new qe(new qi(me,40).rotateX(-Math.PI/2),new fn({map:K,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));return $.position.copy(Q).setY(Le),$.receiveShadow=!0,t.add($),$},H=xt(128,128,K=>Rp(K,64,64,50)),se=(K,Q)=>K.clone().setY(0).normalize().multiplyScalar(Q);for(let K of i.cells){let Q=this.pos(K.id),me=Q.clone().setY(0),Le=se(Q,1.75);if(K.type==="fortress")F(k,"gate",me.clone().add(new C(-Math.sign(Math.round(Q.x))*.15,0,-1))),this.flag(me.clone().add(new C(Math.sign(Q.x||1)*1.15,0,-.35)),Ay.find(([$])=>K.name.startsWith($))?.[1]??"#c23a2c",2.7);else if(K.type==="center"){F(I,"altar",me.clone().add(new C(0,Di,-.75)),.72);let $=new xr("#ff9a3c",14,9);$.position.set(Q.x,2.4,Q.z-.4),t.add($),this.offs.push(Fn((ae,J)=>{$.intensity=14+Math.sin(J*13)*2.5+Math.sin(J*7.3)*2}))}else if(K.type==="warp")F(O,"portal",me.clone().add(new C(0,Di-.05,-.5)),.86);else if(K.type==="start_goal"){for(let $ of[-1,1])this.stand(Qw($>0),.92,2.75,me.clone().add(new C($*1.28,0,-.75)));le(Y("출","#a83226"),Q,.72)}else if(K.type==="treasure")F(q,"chest",me.clone().add(new C(0,Di,-.12)),.95);else if(K.type==="card")le(H,Q,.52);else if(K.type==="fwd"||K.type==="back"){let $=this.heading(K.id),ae=le(Kw(K.type==="fwd"),Q,.7);if(ae.rotation.y=Math.atan2(-$.x,-$.z)+(K.type==="back"?Math.PI:0),Uh.has(K.name)&&z){let J=le(z,Q,1.75,.022);this.offs.push(Fn(xe=>{J.rotation.y+=xe*.9}))}}else if(K.type==="event")if(Uh.has(K.name)&&z){let $=le(z,Q,1.75,.022);this.offs.push(Fn(ae=>{$.rotation.y+=ae*.9}))}else this.flag(me.clone().add(new C(-.75,0,-.75)),"#b3332a",2.3),this.flag(me.clone().add(new C(.6,0,-.95)),"#28518f",2),this.spears(me.clone().add(new C(.05,0,-1)));K.name&&this.label(K.place??K.name,Q,K.type==="center"?1.6:K.type==="start_goal"?1.25:.95)}let fe=[];for(let K of y)for(let Q=0;Q<=4;Q++)fe.push(K.a.clone().lerp(K.b,Q/4));let be=(K,Q,me)=>fe.every(Le=>Math.hypot(Le.x-K,(Le.z-Q)*(Le.z<Q?.42:1))>me),ce=[],Ne=(K,Q,me,Le,$)=>{for(let ae=0,J=0;ae<K&&J<500;J++){let xe=(o()-.5)*r*2.75,ye=(o()-.5)*r*2.75;!be(xe,ye,Le)||ce.some(([nt,Ge])=>Math.hypot(nt-xe,Ge-ye)<Le*.8)||(ce.push([xe,ye]),F(Q,me,new C(xe,0,ye),$[0]+o()*($[1]-$[0]),o()<.5),ae++)}};for(let K=-2;K<=2;K++)F(te,"mountain",new C(K*r*.52+o()*1.5,-.1,-r*1.24-Math.abs(K)*.3),1+o()*.35,K%2===0);Ne(5,G,"house",2.2,[.8,1]),this.beacon(ce,be,o),Ne(26,ee,"pine",1.75,[.7,1.15])}flag(e,t,i){let s=new qe(new Wn(.035,.045,i,8),new fn({color:"#5a3a20"}));s.position.copy(e).setY(i/2),s.castShadow=!0;let r=new qe(new fr(.07,.24,8),new Dn({color:"#e2bd62",metalness:.5,roughness:.35}));r.position.copy(e).setY(i+.1);let o=new yn(.95,.62,10,3).translate(.475,0,0),a=new qe(o,new fn({side:Jt,map:xt(96,64,u=>{u.fillStyle=t,u.fillRect(0,0,96,64),u.strokeStyle="#e8c56a",u.lineWidth=6,u.strokeRect(3,3,90,58),u.beginPath(),u.arc(48,32,12,0,7),u.stroke()})}));a.position.copy(e).setY(i-.36),a.castShadow=!0;let l=o.attributes.position,c=Float32Array.from(l.array);this.offs.push(Fn((u,d)=>{for(let h=0;h<l.count;h++)l.setZ(h,Math.sin(d*4+c[h*3]*5+e.x)*.1*c[h*3]);l.needsUpdate=!0})),this.group.add(s,r,a)}spears(e){for(let t=0;t<4;t++){let i=new Ht,s=new qe(new Wn(.025,.03,1.5,6),new fn({color:"#6b4526"})),r=new qe(new fr(.055,.26,6),new Dn({color:"#cfd6de",metalness:.7,roughness:.3}));s.position.y=.7,r.position.y=1.56,s.castShadow=!0,i.add(s,r),i.position.copy(e).add(new C((t-1.5)*.2,0,t%2*.16)),i.rotation.set((t%2-.5)*.25,0,(t-1.5)*-.17),this.group.add(i)}}beacon(e,t,i){for(let s=0,r=0;s<2&&r<300;r++){let o=(i()-.5)*this.R*2.4,a=(i()-.7)*this.R*1.8;if(!t(o,a,1.9)||e.some(([h,f])=>Math.hypot(h-o,f-a)<2))continue;e.push([o,a]),s++;let l=new fn({map:xt(256,128,h=>{h.fillStyle="#6e675c",h.fillRect(0,0,256,128);for(let f=0;f<5;f++)for(let p=0;p<9;p++){let y=125+(p*37+f*53)%46;h.fillStyle=`rgb(${y},${y-6},${y-18})`,h.beginPath(),h.roundRect(p*30-f%2*15+1,f*26+1,28,24,6),h.fill()}})}),c=new qe(new Wn(.62,.86,1.15,20),l),u=new qe(new Wn(.34,.5,.62,16),l);c.position.set(o,.57,a),u.position.set(o,1.45,a),c.castShadow=u.castShadow=c.receiveShadow=!0;let d=new qe(new fr(.24,.62,10),new Kt({color:"#ff9b38",transparent:!0,opacity:.92}));d.position.set(o,2.02,a),this.offs.push(Fn((h,f)=>{d.scale.set(1+Math.sin(f*11)*.12,1+Math.sin(f*9+1)*.2,1)})),this.group.add(c,u,d)}}mark(e,t){let i=xt(128,128,o=>{o.fillStyle=t==="blank"?"#5b3a68":t==="trap"?"#3a2413":"#8a1f18",o.beginPath(),o.arc(64,64,60,0,7),o.fill(),o.strokeStyle="#ffcf5c",o.lineWidth=6,o.setLineDash(t==="blank"?[]:[14,9]),o.stroke(),o.fillStyle="#fff3d2",o.textAlign="center",o.textBaseline="middle",o.font=`${t==="trap"?50:72}px "Demo Brush", "East Sea Dokdo", serif`,o.fillText({trap:"함정",blast:"화약",blank:"꽝"}[t],64,66)}),s=new qe(new qi(.6,40).rotateX(-Math.PI/2),new fn({map:i,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4})),r=t==="blank"?`b${e}`:`t${e}`;s.position.copy(this.pos(e)).setY(Di+(t==="blank"?.02:.03)),this.group.add(s),this.marks.set(r,s)}sprung(e){let t=this.marks.get(`t${e}`);t&&(t.removeFromParent(),t.geometry.dispose(),this.marks.delete(`t${e}`))}glow(e){if(this.offLamp(),this.lamps.splice(0).forEach(i=>{i.removeFromParent(),i.traverse(s=>{let r=s;r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})}),!e.length)return;let t=[];for(let i of e){let s=this.pos(i),r=this.board.center===i?1.75:1,o=new Ht,a=new Kt({transparent:!0,depthWrite:!1,blending:wi,map:xt(128,128,h=>{let f=h.createRadialGradient(64,64,20,64,64,63);f.addColorStop(0,"rgba(255,214,110,.35)"),f.addColorStop(.62,"rgba(255,205,90,.95)"),f.addColorStop(1,"rgba(255,190,60,0)"),h.fillStyle=f,h.fillRect(0,0,128,128)})}),l=new qe(new yn(2.5*r,2.5*r).rotateX(-Math.PI/2),a);l.position.copy(s).setY(Di+.03),l.renderOrder=2,t.push(a);let c=xt(330,64,h=>{h.fillStyle="rgba(88,42,6,.9)",h.beginPath(),h.roundRect(3,5,324,54,26),h.fill(),h.strokeStyle="#ffd76a",h.lineWidth=4,h.stroke(),h.fillStyle="#fff1c4",h.font='700 35px "Demo Body", "Gowun Batang", serif',h.textAlign="center",h.textBaseline="middle",h.fillText("딱 멈추면 지름길",165,34)}),u=new qe(new yn(3.1,.6),new Kt({map:c,transparent:!0,depthTest:!1}));u.rotation.x=-.75;let d=this.map.cells.some(h=>{if(h.type!=="fwd"&&h.type!=="back")return!1;let f=this.pos(h.id).sub(s);return Math.abs(f.x)<1.2&&f.z<0&&f.z>-3});u.position.copy(s).add(new C(0,d?.4:1,(d?1:-1.15)*r)),u.renderOrder=6,o.add(l,u),this.group.add(o),this.lamps.push(o)}this.offLamp=Fn((i,s)=>t.forEach(r=>{r.opacity=.36+.2*Math.sin(s*2.8)}))}trail(e){if(this.dots.splice(0).forEach(({m:o},a)=>{o.removeFromParent(),a<2&&(o.geometry.dispose(),o.material.dispose())}),this.leg=0,e.length<2)return;let t=new qi(.15,18).rotateX(-Math.PI/2),i=new Kt({color:"#fff6d2",transparent:!0,opacity:.95,depthWrite:!1}),s=new qi(.21,18).rotateX(-Math.PI/2),r=new Kt({color:"#4a2208",transparent:!0,opacity:.8,depthWrite:!1});for(let o=1;o<e.length;o++){let a=this.pos(e[o-1]),l=this.pos(e[o]),c=Math.max(3,Math.round(a.distanceTo(l)/.62));for(let u=1;u<=c;u++){let d=a.clone().lerp(l,u/c),h=o===e.length-1&&u===c;for(let[f,p,y]of[[s,r,.05],[t,i,.06]]){let m=new qe(f,p);m.position.copy(d).setY(Di+y),m.scale.setScalar(h?2.4:1),m.renderOrder=4,this.group.add(m),this.dots.push({m,leg:o})}}}}passed(){this.leg++,this.dots.forEach(e=>{e.leg<=this.leg&&(e.m.visible=!1)})}label(e,t,i){let s=40+e.length*34,r=xt(s,60,a=>{a.fillStyle="rgba(30,18,12,.86)",a.beginPath(),a.roundRect(2,4,s-4,52,12),a.fill(),a.strokeStyle="#d9b35c",a.lineWidth=3,a.stroke(),a.fillStyle="#fbeecb",a.font='700 32px "Demo Body", "Gowun Batang", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,s/2,32)}),o=new qe(new yn(s/96,60/96),new Kt({map:r,transparent:!0,depthWrite:!1}));o.rotation.x=-.75,o.position.copy(t).add(new C(0,.3,i)),o.renderOrder=3,this.group.add(o)}};var Cy=n=>[1,3,6].includes(n)?"이":"가";function Py(n,e,t,i){let s=lh(e,n,i);return s.length?`${n.endsWith("!")?"딱! ":""}${t>1?"주사위마다 ":""}${s.join("·")}${Cy(s[s.length-1])} ${n.endsWith("!")?"더":"조금 더"} 잘 나와요`:"보통으로 굴려요"}function qp(n,e,t){let i=lh(e,n,t);return`${n.endsWith("!")?"딱! ":""}${i.join("·")}${Cy(i[i.length-1])==="이"?"을":"를"} 노려요`}var Xp=n=>`${(n*100).toFixed(2)}%`;function Yp(n){let e=.5-n.mid/2,t=(i,s,r,o="")=>`<i class="${i}" style="left:${Xp(s)};width:${Xp(r-s)}">${o}</i>`;return`<div class="g-bar">${t("lo",0,e,"낮게")}${t("mi",e,1-e,"보통")}${t("hi",1-e,1,"높게")}${t("ed",0,n.edge)}${t("ed",1-n.edge,1)}<u class="g-pin"></u></div>`}function Ly(n,e,t,i){return n.classList.add("ready"),new Promise(s=>{let r=-1,o=0,a=null,l="mid",c=0,u=()=>{if(cancelAnimationFrame(c),r=-1,!a)return;let p=a;a=null,e.classList.remove("aiming"),p.classList.add("out"),setTimeout(()=>p.remove(),180),i.close()},d=p=>{n.onpointerdown=n.onpointerup=n.onpointercancel=n.onclick=n.oncontextmenu=null,n.classList.remove("ready","held"),s(p)},h=()=>{if(!n.isConnected){u();return}let p=Yg(performance.now()-o,t);if(c=requestAnimationFrame(h),!a){if(performance.now()-o<=t.tap)return;a=document.createElement("div"),a.className="gauge",a.innerHTML=`<b></b>${Yp(t)}`,e.append(a),e.classList.add("aiming"),l="mid",f(),i.open()}a.querySelector(".g-pin").style.left=Xp(p.at),p.zone!==l&&(l=p.zone,f(),i.zone(l),l.endsWith("!")&&Oe("tap",{vol:.35}))},f=()=>{a.dataset.z=l,a.querySelector("b").textContent=i.say(l)};n.oncontextmenu=p=>p.preventDefault(),n.onpointerdown=p=>{if(!(!t||r>=0||p.button)){r=p.pointerId,o=performance.now(),l="mid",n.classList.add("held");try{n.setPointerCapture(r)}catch{}c=requestAnimationFrame(h)}},n.onpointercancel=p=>{p.pointerId===r&&(n.classList.remove("held"),u())},n.onpointerup=p=>{if(p.pointerId!==r)return;let y=a,m=y?l:"mid";if(!y){u(),d("mid");return}cancelAnimationFrame(c),n.onpointerdown=null,y.classList.add(m.endsWith("!")?"hit":"set"),m.endsWith("!")&&Oe("lock",{vol:.9}),setTimeout(()=>{u(),n.isConnected&&d(m)},m.endsWith("!")?520:240)},n.onclick=()=>{r<0&&d("mid")}})}var Yn=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},bs=n=>new Promise(e=>setTimeout(e,n)),Or={일반:1,매직:2,레어:3,유니크:4,전설:5},Br=n=>`assets/demo/full/${n}.webp`,Oh=n=>`assets/demo/sd/${n}.webp`,ky=(n,e="0 0 48 48")=>`<svg viewBox="${e}" aria-hidden="true">${n}</svg>`,Jw=ky('<circle cx="24" cy="24" r="20" fill="#c9973a" stroke="#6b4413" stroke-width="2.5"/><circle cx="24" cy="24" r="15.5" fill="none" stroke="#f3d587" stroke-width="2"/><path d="M17 17h14v14H17z" fill="#3a2210" stroke="#f3d587" stroke-width="2"/><path d="M24 7.5v5M24 35.500v5M7.5 24h5M35.5 24h5" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/>'),O5=ky('<path d="M8 14 26 6l14 10-4 12 4 8-14 6-6-8-10 2z" fill="#3f8a86" stroke="#173b3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 17 26 12l8 7-3 8-8-3-8 2z" fill="none" stroke="#a9e0d6" stroke-width="2" stroke-linejoin="round"/>'),jw={home:'<path d="M2 11c4-1 7-3.5 10-7 3 3.5 6 6 10 7"/><path d="M5 11v9h14v-9M10 20v-5h4v5"/>',draw:'<path d="M2 7c6 0 7-2 10-3 3 1 4 3 10 3M4.5 7v13M19.5 7v13M4.5 10h15M12 10v10"/><circle cx="10" cy="15" r=".8"/><circle cx="14" cy="15" r=".8"/>',card:'<path d="M6 4h12v16H6z"/><path d="M4 4h16M4 20h16M9.5 9h5M9.5 12.500h5M9.5 16h3"/>',shop:'<path d="M3 9 5 4h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 12v8h14v-8"/>',mail:'<path d="M3 7.5 12 3l9 4.500v11.500H3z"/><path d="m3 7.5 9 6 9-6"/>',diary:'<path d="M5 3.500h13v17H5z"/><path d="M8.5 3.500v17M5 7h3.500M5 12h3.500M5 17h3.500M12 8h3M12 11.500h3"/>',bond:'<path d="M12 9c-3-6-9-3-6 1 2 2.5 10 2 12 0 3-4-3-7-6-1z"/><path d="M12 9c-1 3-1 4-1 5M12 9c1 3 1 4 1 5M9 14h6l-1 7M10 21l-1-7M12 14v7"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M18.4 5.600l-2.1 2.100M7.7 16.300l-2.1 2.1"/>',back:'<path d="M14.5 5 8 12l6.5 7"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',star:'<path d="M12 3 14.5 9l6.5.5-5 4.2 1.6 6.3-5.6-3.500L6.4 20 8 13.7 3 9.5 9.5 9z"/>',hat:'<circle cx="12" cy="4" r="1.6"/><path d="M9.5 8.5c0-3 5-3 5 0z"/><path d="M9.8 8.5C9 13 8 17 6.5 20.500M14.2 8.5c.8 4.5 1.8 8.5 3.3 12M12 8.5v12.500M10.9 8.5c-.4 4.5-.9 8.5-1.7 12.300M13.1 8.5c.4 4.5.9 8.5 1.7 12.3"/>',sword:'<path d="m5 19 3-3M6.5 14.500l3 3M8.5 15.5 20 4l-.5 3.500L10.5 16.5"/>',talk:'<path d="M4 5h16v11h-9l-4 4v-4H4z"/>'},Pl=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${jw[n]}</svg>`,Zp=n=>`<i class="s-coins" aria-label="${n}">${Jw.repeat(Or[n])}</i>`;function Dy(n,e={}){return`<button class="s-card t${Or[n.tier]}${e.on?" on":""}${e.off?" off":""}${e.brush&&n.tier==="전설"?" br":""}" data-id="${n.id}" style="--tc:${dh[n.tier]}"><span class="s-art"><i style="background-image:url(${e.off?Oh(n.id):Br(n.id)})"></i></span>${e.brush&&n.tier==="전설"?'<b class="jeon" aria-label="전설"></b>':`<b class="s-tier">${n.tier}</b>`}${e.dol?`<b class="s-dol">${"◆".repeat(e.dol)}</b>`:""}${e.tag?`<b class="s-tag">${e.tag}</b>`:""}<span class="s-cap">${Zp(n.tier)}<b class="s-name">${e.off?"아직 못 만남":n.name}</b><small><em class="r-${n.role}">${n.role}</em>${n.nation}</small></span></button>`}var Iy=0;function Ll(n){document.querySelector(".s-note")?.remove();let e=Yn("s-note",n,document.body),t=++Iy;bs(1900).then(()=>{t===Iy&&e.remove()})}function js(n,e,t=""){document.querySelector(".s-sheet")?.remove();let i=Yn(`s-sheet ${t}`,`<div class="sh-box" role="dialog" aria-label="${n}"><div class="sh-h"><h2>${n}</h2><button class="sh-x" aria-label="닫기">✕</button></div><div class="sh-b">${e}</div></div>`,document.body),s=()=>i.remove();return i.onclick=r=>{(r.target===i||r.target.closest(".sh-x"))&&s()},{el:i,close:s}}var Ny=(n,e,t)=>{let i=n.charCodeAt(n.length-1)-44032;return i>=0&&i<11172&&i%28?e:t},Qp=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);async function er(n){if(matchMedia("(prefers-reduced-motion: reduce)").matches){await n();return}document.querySelector(".ink-wipe")?.remove();let e=Yn("ink-wipe","",document.body);e.offsetWidth,e.classList.add("in"),await bs(430);try{await n()}finally{await bs(60),e.classList.replace("in","out"),bs(540).then(()=>e.remove())}}var eE=n=>`<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" fill="#fffaf0" stroke="#5b3a1c" stroke-width="2"/>${{1:[[15,15]],3:[[8,8],[15,15],[22,22]],4:[[9,9],[21,9],[9,21],[21,21]],5:[[8,8],[22,8],[15,15],[8,22],[22,22]]}[n].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.7" fill="${n===1?"#c42a26":"#24202a"}"/>`).join("")}</svg>`,Uy=(n,e,t,i,s,r)=>`<div class="hp-s ${e}"><b>${n}</b>${Bn(t)}<span class="hp-d">${i.map(eE).join("")}</span><span class="hp-w">${s.map(([o,a])=>`<i>${Bn(o)}+${a}</i>`).join("")}</span><strong>${r}</strong></div>`,Il=(n,e,t=7,i="#efe3c8")=>`<circle cx="${n}" cy="${e}" r="${t}" fill="${i}" stroke="#5b3a1c" stroke-width="2"/>`,tE=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs><marker id="hg" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#c8402f"/></marker><marker id="hb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#6d7f93"/></marker></defs>
<path d="M26 84H274M150 84V166" stroke="#cdb78a" stroke-width="13" stroke-linecap="round"/><path d="M168 84H262" stroke="#6d7f93" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#hb)"/><path d="M150 100V146" stroke="#c8402f" stroke-width="6" stroke-linecap="round" marker-end="url(#hg)"/>
${[26,67,108,192,233,274].map(n=>Il(n,84)).join("")}${Il(150,125)}${Il(150,84,17,"#ffc93f")}${Il(150,168,13,"#c8402f")}<g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14"><text x="150" y="56">가운데</text><text x="236" y="62" fill="#4d5f73">지나가면 곧장</text><text x="70" y="128" fill="#a3261d">딱 멈추면</text><text x="70" y="147" fill="#a3261d">꺾어서 지름길</text><text x="186" y="174">도착</text></g></svg>`,Fy=(n,e,t,i,s,r)=>`<path d="M26 ${n}H274" stroke="#cdb78a" stroke-width="11" stroke-linecap="round"/>${[26,76,125,175,224,274].map(o=>Il(o,n,o===e?15:8,o===e?i:o===t?"#ffc93f":"#efe3c8")).join("")}<path d="${e<t?`M${e-5} ${n-6}l7 6-7 6`:`M${e+5} ${n-6}l-7 6 7 6`}" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e} ${n-20}Q${(e+t)/2} ${n-52} ${t} ${n-14}" fill="none" stroke="${e<t?"#c8402f":"#5a4632"}" stroke-width="5" stroke-linecap="round" marker-end="url(#${e<t?"hr":"hm"})"/><text x="${e}" y="${n+34}">${r}</text>`,nE=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs>${[["hr","#c8402f"],["hm","#5a4632"]].map(([n,e])=>`<marker id="${n}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="${e}"/></marker>`).join("")}</defs><g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14">${Fy(56,76,224,"#f2c14a","#a3261d","역참 +3")}${Fy(146,224,125,"#4b3828","#e8d3ae","진창 -2")}</g></svg>`,Bh=[["길게 눌러 굴리기",()=>`<div class="hp-g">${Yp(ah)}</div>`,"'굴리기'를 <b>길게 누르면</b> 게이지가 오갑니다. 낮게 놓으면 1·2, 높게 놓으면 5·6처럼 끝의 두 눈이 조금 더 잘 나와요. 양 끝 반짝이는 자리는 조금 더! <b>짧게</b> 누르면 보통 주사위입니다."],["전투하는 법",()=>`<div class="hp-b">${Uy("공격","a","C21",[5,4,3],[["C30",2],["C11",3]],17)}<em>:</em>${Uy("방어","d","C19",[4,5,1],[["C14",3],["C13",1]],14)}</div>`,"길에서 만나면 싸웁니다. 나선 사람의 <b>주사위 합</b>에 함께 있는 두 사람의 <b>지능</b>을 더해 높은 쪽이 이겨요. 진 쪽은 <b>차이만큼 뒤로</b>, 많이 지면 출발점까지 밀립니다. 불리하면 <b>삼십육계</b> 한 장으로 비켜설 수 있고, 이기면 <b>전리품</b>을 얻기도 해요."],["가운데 칸을 노려요",()=>tE,"가운데에 <b>딱 멈추면</b> 다음 차례에 도착 쪽으로 꺾어 빨리 갑니다. 지나치면 곧장 건너편으로 가요. 굴리기를 누르고 있으면 <b>몇 칸이 필요한지</b> 보입니다."],["역참과 진창",()=>nE,"화살표 칸에 <b>딱 멈추면</b> 한 번 더 움직입니다. 밝은 <b>역참</b>은 말을 갈아타고 앞으로 3칸, 어두운 <b>진창</b>은 발이 빠져 뒤로 2칸. 옮겨 간 칸의 보물이나 지름길도 그대로 쓸 수 있고, 상대가 있으면 싸워요."],["카드와 필살기",()=>'<div class="hp-c" data-cards="축지법,함성,한 번 더"></div>',"아래의 손패에서 <b>솟아오른 카드</b>만 지금 쓸 수 있어요. 한 번 누르면 크게 보고, 한 번 더 누르면 씁니다. 싸우고 걷다 보면 <b>기세</b>가 차고, 다 차면 <b>필살기</b> 단추가 빛납니다. 안 쓰고 그냥 굴려도 괜찮아요."]];function Hh(){return document.querySelector(".help")?.remove(),Pe.help=!0,qt(),new Promise(n=>{let e=Yn("help",'<div class="hp-box" role="dialog" aria-label="도움말"><div class="hp-pg"></div><div class="hp-f"><button class="hp-skip">건너뛰기</button><span class="hp-n"></span><button class="btn sm hp-next">다음</button></div></div>',document.body),t=0,i=()=>{e.remove(),n()},s=()=>{let[r,o,a]=Bh[t],l=t===Bh.length-1;e.querySelector(".hp-pg").innerHTML=`<h2>${r}</h2>${o()}<p>${a}</p>`,e.querySelectorAll("[data-cards]").forEach(c=>c.dataset.cards.split(",").forEach(u=>c.append(ki(u,92)))),e.querySelector(".hp-n").innerHTML=Bh.map((c,u)=>`<i class="${u===t?"on":""}"></i>`).join(""),e.querySelector(".hp-next").textContent=l?"알겠어요":"다음",e.querySelector(".hp-skip").style.visibility=l?"hidden":""};e.querySelector(".hp-next").onclick=()=>{++t<Bh.length?s():i()},e.querySelector(".hp-skip").onclick=i,s()})}var Oy={C21:{line:"바다를 지킨 장수",home:["오늘도 바다가 고르지 않소.","적어 두시오. 잊지 않도록.","배는 늘 물때를 보고 띄우는 법이오."],night:"밤이 깊었소. 그만 붓을 놓으시오."},C14:{line:"글자를 만든 임금",home:["밤새 무엇을 그리 적었느냐.","모르는 것은 부끄러운 일이 아니다.","백성이 읽을 수 있어야 글이지."]},C05:{line:"별빛이 칼에 내린 장군",home:["칼은 뽑기 전이 더 무겁다.","함께 가면 먼 길도 짧다.","별이 밝은 밤이로군."]},C07:{line:"칼 다섯 자루를 찬 대막리지",home:["망설일 거면 물러서라.","성은 높을수록 외로운 법이다.","비가 오겠군. 좋다."]},C19:{line:"행주산성의 도원수"},C13:{line:"오래 자리를 지킨 재상"},C09:{line:"이름을 남긴 시인"},C23:{line:"굶주린 제주를 살린 상인"},C30:{line:"이순신과 함께 싸운 수사"},C20:{line:"귀주에서 이긴 노장"},C17:{line:"말로 땅을 되찾은 이"},C11:{line:"화약을 만들어 낸 이"},C22:{line:"먼저 가서 보는 사람"},C10:{line:"신라의 첫 여왕"},C25:{line:"청해진의 바닷길"},C29:{line:"황산벌의 화랑"},C01:{line:"산천을 다니며 익힌 무예"},C26:{line:"살수에서 돌려보낸 대군"},C18:{line:"안시성의 성주로 전해지는 이"},C31:{line:"굶겨서 이긴 국상"},C08:{line:"나라의 첫 학교에서"},C03:{line:"황산벌의 마지막 장군"},C15:{line:"쇠의 나라에서 온 병사"}};var By={C21:["1545~1598 · 조선","임진왜란 때 조선 수군을 이끈 장수. 한산도와 명량에서 크게 이겼고, 노량에서 마지막까지 싸웠다. 싸움터에서 쓴 『난중일기』가 남아 있다."],C14:["1397~1450 · 조선 제4대 왕","백성이 쉽게 쓸 글자인 훈민정음을 만들었다. 집현전 학자들과 함께 과학, 농사, 음악을 두루 가꾸었다."],C07:["?~665년쯤 · 고구려","고구려 끝 무렵 나라의 군사와 정치를 이끈 대막리지. 당나라의 거듭된 침입에 맞섰다. 칼을 여러 자루 차고 다녔다고 전한다."],C05:["595~673 · 신라","가야 왕족의 후손으로 화랑을 거쳐 신라의 대장군이 되었다. 김춘추와 뜻을 모아 삼국 통일의 길을 열었다."],C10:["?~647 · 신라 제27대 왕","우리 역사에 처음으로 기록된 여왕. 첨성대와 황룡사 9층 목탑이 이때 세워졌다고 전한다."],C13:["1363~1452 · 조선","세종을 도와 오랫동안 영의정을 지낸 재상. 너그럽고 여러 사람의 말을 고루 들었다는 이야기가 많이 전한다."],C20:["948~1031 · 고려","문과에 급제한 문신이면서 일흔이 넘은 나이에 군사를 이끌었다. 1019년 귀주에서 거란군을 크게 물리쳤다."],C19:["1537~1599 · 조선","임진왜란 때 육지에서 싸운 장수. 1593년 행주산성에서 훨씬 많은 적을 막아 냈다."],C03:["?~660 · 백제","백제의 마지막을 지킨 장군. 황산벌에서 결사대 5천 명으로 신라군과 맞서 네 번을 이겼다고 전한다."],C26:["6~7세기 · 고구려","612년 수나라 대군을 깊숙이 끌어들인 뒤 살수에서 크게 이겼다. 적장에게 지어 보낸 시가 전한다."],C25:["?~846년쯤 · 통일신라","완도에 청해진을 세워 해적을 몰아내고, 당나라와 일본을 잇는 바닷길 무역을 이끌었다."],C18:["7세기 · 고구려","645년 안시성 싸움에서 당 태종의 군대를 막아 낸 성주로 전한다. 이름은 훨씬 뒤의 책에 처음 나온다."],C17:["942~998 · 고려","993년 거란의 장수 소손녕과 만나 말로써 군사를 물리고 강동 6주를 얻는 길을 열었다."],C11:["1325~1395 · 고려 말","화약 만드는 법을 알아내고 화통도감을 세우게 했다. 진포 싸움에서 화포로 왜구의 배를 물리쳤다."],C09:["1563~1589 · 조선","뛰어난 시를 남긴 시인. 세상을 떠난 뒤 동생 허균이 시를 모았고, 중국과 일본에서도 널리 읽혔다."],C29:["645~660 · 신라","열여섯 살의 화랑. 황산벌에서 홀로 적진에 거듭 뛰어들어 신라군의 마음을 일으켰다고 전한다."],C30:["1561~1597 · 조선","임진왜란 때 전라우수사로서 이순신과 함께 한산도를 비롯한 여러 바다 싸움에서 싸웠다."],C31:["2세기 · 고구려","고구려의 첫 국상으로 전한다. 들판을 비워 적을 지치게 하는 청야 전술로 좌원에서 한나라 군대를 이겼다."],C23:["1739~1812 · 조선 제주","객주를 열어 큰 상인이 되었다. 제주에 심한 흉년이 들자 재산을 내어 곡식을 사서 굶주린 이웃을 살렸다."],C01:["신라의 젊은이들","산과 들을 다니며 몸과 마음을 닦던 화랑의 무리. 이름은 남지 않았지만 나라의 큰일마다 함께했다."],C15:["가야의 병사","쇠를 잘 다루던 가야의 무사. 무덤에서 나온 판갑옷과 투구가 그 솜씨를 보여 준다."],C08:["고구려의 학생","372년에 세워진 고구려의 학교 태학에서 배우는 젊은이. 책과 붓으로 앞날을 준비한다."],C22:["고려의 병사","국경의 산길을 오가며 적의 움직임을 먼저 알아내던 병사. 활과 빠른 발이 자랑이다."]};var sE=`precision highp float;uniform vec2 R,P;uniform float T,K,A,H,BT,LT,IN;uniform sampler2D F,M,X;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.5;}return s;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float mk(vec2 u){return u.x<0.||u.x>1.||u.y<0.||u.y>1.?0.:texture2D(M,u).a;}
float j1(float y,float s){float i=floor(y);return mix(h1(vec2(i,s)),h1(vec2(i+1.,s)),y-i);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y*2.;float e=1.-exp(-IN*2.2);vec2 v=u*mix(.90,1.,e);
 /* 그림 한 장이 통째로 살아 있다: 사람 자리만 조금 덜 움직이고, 망토와 구름이 흔들린다 */
 float br=sin(T*1.25)*.0030;vec2 hu=vec2(v.x/H+.5,(v.y-BT)/(H*A));float mb=0.;for(int i=0;i<6;i++){float a=float(i)*1.047;mb+=mk(hu+vec2(cos(a),sin(a))*.035);}mb/=6.;
 vec2 pu=hu+vec2(P.x*mix(.030,-.012,mb),-P.y*mix(.012,-.004,mb));pu.y=(pu.y-.1)/(1.+br*mb)+.1;
 vec2 w=pu;float ed=ss(.10,.42,abs(w.x-.5))*ss(.80,.10,w.y)*mb;w.x+=(sin(w.y*11.-T*2.1)+.6*sin(w.y*23.-T*3.4))*.0050*ed;w.y+=sin(w.x*13.+T*1.7)*.003*ed;
 float cl=(1.-mb)*ss(.45,.75,w.y);w.x+=(sin(T*.11)*.012+(fbm(w*3.+T*.05)-.47)*.012)*cl;
 vec2 e2=clamp(w,.003,.997);float ov=max(w.y-.985,0.);if(ov>0.){e2.y=.985-ov*.55;e2.x=clamp(w.x+(fbm(vec2(w.x*4.,w.y*7.+T*.02))-.47)*.10*ss(0.,.12,ov),.003,.997);}
 vec3 pc=pow(texture2D(F,e2).rgb,vec3(2.2));if(ov>0.){vec3 q=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.047;q+=pow(texture2D(F,clamp(e2+vec2(cos(a),sin(a))*.045,.003,.985)).rgb,vec3(2.2));}pc=mix(pc,q/6.,ss(0.,.06,ov));}
 vec3 nightc=vec3(.25,.34,.62),dusk=vec3(1.10,.84,.66);vec3 tint=LT<1.?mix(vec3(1.),dusk,LT):mix(dusk,nightc,LT-1.);float nt=max(LT-1.,0.);vec3 b=pc*tint;
 float mist=fbm(vec2(v.x*1.6+T*.05,v.y*3.2-T*.01));b=mix(b,b*.6+vec3(.20,.20,.20)*tint*.30,ss(.46,.9,mist)*ss(.25,-.7,v.y)*(1.-mb*.75)*.6);
 float fl=0.;if(K>2.5){float c=floor(T/6.5),q=T-c*6.5-1.2-3.*h1(vec2(c,2.));if(q>0.){fl=exp(-q*4.)*.72*ss(0.,.05,q);if(q<.22){float x=0.,w=1.,s=c*1.7;for(int i=0;i<5;i++){float f=float(i);x+=(j1(v.y*(2.6+f*f*4.+f*3.)+s*17.,f*9.+s)-.5)*.44*w;w*=.55;}float d=abs(v.x-.24+.5*h1(vec2(c,5.))-x);b+=vec3(.85,.90,1.)*(.0022/(d+.0012)+.012/(d+.06))*ss(-.1,.3,v.y)*exp(-q*5.)*1.6;}b+=vec3(.55,.64,.85)*fl*.16*(.4+fbm(v*3.));}}
 if(K>.5&&K<1.5){for(int i=0;i<2;i++){float f=float(i),z=1.+f*.6;vec2 tx=vec2(v.x*.62*z+.5+f*.3,(v.y*.50*z+.5+T*(.010+.006*f)));tx=fract(tx);b+=vec3(1.,.72,.30)*texture2D(X,tx).a*(1.-mb)*(.07-.03*f)*(.55+.45*sin(v.y*5.-T*1.3+f*2.));}}
 vec3 c=b;c+=c*vec3(1.,.55,.22)*nt*1.5*exp(-length(v-vec2(-.35,-.35))*1.3)*(1.+.08*sin(T*9.)+.05*sin(T*23.));c+=c*fl*.55*(.5+mb);float sw=exp(-pow((w.x+w.y*.5-(IN-.35)*.9)*7.,2.));c+=c*sw*.45*mb;c*=ss(0.,.45,IN);
 for(int L=0;L<2;L++){float l=float(L);if(K>2.5){vec2 q=vec2((v.x+v.y*.09)*(24.+l*18.),v.y*(1.5+l*.5)+T*(4.6+l*1.2));vec2 id=floor(q);c+=vec3(.62,.68,.78)*step(.86,h1(id+l*13.))*ss(.09,.0,abs(fract(q.x)-.5))*ss(0.,.3,fract(q.y))*ss(1.,.7,fract(q.y))*(.05+.16*fl);}
  else{vec2 q=v*(3.4+l*2.6)+vec2(sin(T*.4+l)*.3-(K>1.5?T*.24:0.),-T*(K>1.5?.05:.20+.12*l));vec2 id=floor(q);float h=h1(id+l*17.);vec2 o=fract(q)-.5-(vec2(h1(id+3.),h1(id+8.))-.5)*.7;float z=mix(.014,.052,h*h);c+=(K<.5?vec3(1.,.50,.16):K<1.5?vec3(1.,.74,.34):vec3(1.,.80,.52))*step(.82,h)*ss(z,z*.2,length(o))*(.35+.4*sin(T*1.7+h*40.));}}
 c*=1.-.55*ss(.62,1.,v.y);c*=1.-.93*ss(-.20,-.74,v.y-.10*ss(.1,-.4,v.x));c*=1.-.25*dot(v*vec2(1.3,.5),v*vec2(1.3,.5));
 c=c*1.10;c=c/(1.+c*.12);c=clamp(c,0.,1.);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c+(h1(gl_FragCoord.xy+fract(T))-.5)*.018,1.);}`,Kp={C21:[0,1.12,-.8],C14:[1,1.17,-.8],C05:[2,1,-.86],C07:[3,1.12,-.8]},rE=n=>Kp[n]??[Number(n.slice(1))%2?0:2,1.06,-.82],Gh=n=>Kp[n]?`assets/frame/f_${n}.webp`:Br(n),oE=n=>Kp[n]?`assets/frame/m_${n}.webp`:`assets/gate/m/${n}.webp`,zh;function Vh(){if(zh===void 0)try{zh=aE()}catch{zh=null}return zh}function aE(){let n=document.createElement("canvas"),e=n.getContext("webgl",{alpha:!1,powerPreference:"low-power"});if(!e)return null;n.className="hm-gl",n.setAttribute("aria-hidden","true");let t=(I,O)=>{let q=e.createShader(I);if(e.shaderSource(q,O),e.compileShader(q),!e.getShaderParameter(q,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(q)??"shader");return q},i=e.createProgram();if(e.attachShader(i,t(e.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")),e.attachShader(i,t(e.FRAGMENT_SHADER,sE)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error("link");e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.bindAttribLocation(i,0,"a"),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let s=new Map,r=I=>(s.has(I)||s.set(I,e.getUniformLocation(i,I)),s.get(I));for(let[I,O]of[["F",0],["M",1],["X",3]])e.uniform1i(r(I),O);let o=async I=>{let O=new Image;O.src=I,await O.decode();let q=e.createTexture();e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,q),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,O);for(let[z,ee]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,z,ee);return{t:q,r:O.naturalHeight/O.naturalWidth}},a=new Map,l=new Map,c=null,u="",d="",h=0,f=!0,p=!1,y=1,m=0,g=0,v=0,T=0,w=0,E=0,S=0,x=0,_=[],P=async I=>{a.has(I)||a.set(I,Promise.all([o(Gh(I)),o(oE(I))]));try{l.set(I,await a.get(I))}catch(O){throw a.delete(I),O}for(let O of l.keys()){if(l.size<=5)break;O===I||O===u||(l.get(O).forEach(q=>e.deleteTexture(q.t)),l.delete(O),a.delete(O))}},R=()=>{let I=Math.min(devicePixelRatio||1,1.6)*y;n.width=Math.max(2,Math.round(n.clientWidth*I)),n.height=Math.max(2,Math.round(n.clientHeight*I)),e.viewport(0,0,n.width,n.height)};new ResizeObserver(()=>{n.isConnected&&!p&&R()}).observe(n);let U=matchMedia("(prefers-reduced-motion: reduce)").matches,B=(I,O)=>{let[q,z,ee]=rE(u),[G,te]=l.get(u);[G,te,c].forEach((F,Y)=>{e.activeTexture(e.TEXTURE0+(Y===2?3:Y)),e.bindTexture(e.TEXTURE_2D,F.t)}),e.uniform2f(r("R"),n.width,n.height),e.uniform2f(r("P"),v,T);for(let[F,Y]of[["T",I],["IN",O],["K",q],["A",G.r],["H",z],["BT",ee],["LT",S]])e.uniform1f(r(F),Y);e.drawArrays(e.TRIANGLES,0,3)},k=I=>{requestAnimationFrame(k);let O=I-g;if(g=I,!f||p||!u||!c||!n.isConnected||document.hidden){_.length=0;return}O>0&&O<250&&(_.push(O),_.length>90&&_.shift()),m=Math.max(0,m+(O>34&&O<250?1:-2)),m>16&&y>.4&&(y*=.8,m=0,R()),v+=(w-v)*.05,T+=(E-T)*.05,!(U&&I-x<900)&&(x=I,B(U?9:I/1e3%3600,U?9:(I-h)/1e3),n.classList.add("on"))};return n.addEventListener("webglcontextlost",I=>{I.preventDefault(),p=!0,n.classList.remove("on")}),requestAnimationFrame(k),{cv:n,load:P,run:I=>{f=I},tilt:(I,O)=>{w=I,E=O},light:I=>{S=I},perf:()=>({fps:_.length?Math.round(1e3/(_.reduce((I,O)=>I+O,0)/_.length)):0,q:y}),async set(I){d=I,c??(c=await o("assets/frame/text.webp")),await P(I),d===I&&(u!==I&&(h=performance.now()),u=I)}}}function Hy(n=new Date){let e=n.getHours()+n.getMinutes()/60;return e<5?2:e<7?2-(e-5)/2*1.4:e<9?.6-(e-7)*.3:e<16.5?0:e<18.5?(e-16.5)/2:e<20?1+(e-18.5)/1.5:2}var kl=["임금도 사관이 적은 사초를 함부로 볼 수 없었어요.","『조선왕조실록』은 사관의 사초를 바탕으로 엮었어요.","훈민정음은 1443년에 만들고 1446년에 반포했어요.","거북선 이야기는 1413년 『태종실록』에도 나와요."];var zy=()=>document.getElementById("load"),Dl=n=>new Promise(e=>{let t=new Image;t.onload=t.onerror=()=>e(),t.src=n}),Nl=()=>{zy().hidden=!0};async function Gy(n){let e=zy(),t=[...e.querySelectorAll(".f")],i=e.querySelector(".tip"),s=n.reduce((d,[h])=>d+h,0),r=0,o=1,a=Math.floor(Math.random()*kl.length);e.hidden=!1,e.classList.remove("go"),e.querySelector(".st-tap").classList.remove("w"),t.forEach((d,h)=>d.classList.toggle("lit",h<1)),e.setAttribute("aria-label","불러오는 중"),i.textContent=kl[a],e.offsetWidth,e.querySelector(".logo").classList.add("w");let l=setInterval(()=>{i.style.opacity="0",setTimeout(()=>{i.textContent=kl[++a%kl.length],i.style.opacity="1"},400)},4200),c=!1,u=Promise.race([Promise.all(n.map(([d,h])=>h().catch(()=>{}).then(()=>{r+=d}))),bs(15e3)]).then(()=>{c=!0});for(;o<6;)await bs(240),(c||r/s>=o/6)&&t[o++].classList.add("lit");await u,await bs(320),e.querySelector(".st-tap").classList.add("w"),e.setAttribute("aria-label","눌러서 시작해요"),await new Promise(d=>{e.onclick=()=>d(),e.onkeydown=h=>{(h.key==="Enter"||h.key===" ")&&d()}}),e.onclick=e.onkeydown=null,clearInterval(l),Oe("bounce",{vol:.9}),e.classList.add("go"),await bs(620)}var Ct={init:()=>{},dol:()=>0,has:()=>!0,top:()=>"",firstRun:null,earn:()=>({gp:0,sk:0}),give:()=>{},dolInfo:()=>"",names:{},tabs:[],pages:{}};var ri={init:()=>{},side:()=>[],days:()=>0,hello:()=>null,names:{},pages:{},bond:null,result:()=>({rows:[],next:null})};var _n,oi,$o=["공격","방어","지능"],$h=Oy,cE={home:"",card:"도감",game:"출전",party:"파티 짜기",...Ct.names,...ri.names},Wh={game:"home",party:"game",mail:"home",diary:"home",bond:"home"},uE=()=>[["home","홈"],...Ct.tabs.slice(0,1),["card","도감"],...Ct.tabs.slice(1)],qo=()=>_n.men.filter(n=>Ct.has(n.id)),Ni=n=>_n.byId.get(n),Xo=()=>Pe.parties[Pe.cur],Ms=()=>Pe.hero&&Ct.has(Pe.hero)&&Ni(Pe.hero)?Pe.hero:qo()[0]?.id??_n.men[0].id;function Wy(n){_n=n,oi=document.getElementById("app"),Ct.init(_n,Hn),ri.init(_n,Hn),Pe.map>=_n.maps.length&&(Pe.map=0),im()}function im(){Pe.parties=Pe.parties.map(n=>[...new Set(n)].filter(e=>Ni(e)&&Ct.has(e))),!Pe.parties[0].length&&qo().length>=3&&(Pe.parties[0]=sm())}function sm(){let n=[],e=qo();for(let t of $o){let i=e.filter(r=>!n.includes(r)),s=i.find(r=>r.role===t)??i.find(r=>r.role==="솔로")??i[0];s&&n.push(s)}return n.map(t=>t.id)}function rm(){Ii("home"),Xh(),oi.className="",oi.innerHTML="";let n=!!Ct.firstRun&&!Pe.started,e=Ms(),t=Vh();(async()=>(await Gy([[1,()=>document.fonts.load('40px "Demo Brush"',"역사속의 주사위")],[1,()=>document.fonts.load('16px "Demo Body"',"눌러서")],[1,()=>document.fonts.load('400 16px "Frame Body"',"눌러서")],[1,()=>Dl("assets/frame/stroke.webp")],[1,()=>Dl("assets/demo/hanji.webp")],...n?["gate","l","r","yard"].map(i=>[2,()=>Dl(`assets/gate/${i}.webp`)]):[[4,()=>Dl(Gh(e))],[3,()=>t?.set(e)??Promise.resolve()]]]),await er(()=>{Nl(),n?$y():(Pe.started=!0,qt(),Hn("home"))})))()}function $y(){Ii("draw"),Xh(),oi.className="sg pg-draw",oi.innerHTML="",Ct.firstRun(oi,()=>{Pe.parties[0]=sm(),Pe.hero=qo()[0].id,qt(),er(()=>{Hn("home"),ml||Ll("이 기기에 저장이 안 되지만 놀이는 됩니다")})})}function Xh(){document.body.classList.remove("playing"),document.querySelectorAll(".s-sheet,.s-note,.ov").forEach(n=>n.remove()),oi.onclick=null,oi.style.cssText=""}var Ul=null;function Hn(n){if(Ul?.(),Ul=null,Nl(),Xh(),Ct.firstRun&&!Pe.started)return $y();im();let e={home:fE,card:yE,game:bE,party:_E,...Ct.pages,...ri.pages};e[n]||(n="home"),Ii(n==="draw"||n==="shop"?n:n==="card"||n==="party"?"cards":"home"),oi.className=`sg pg-${n}${Wh[n]?" sub":""}`,oi.innerHTML="";let t=Yn("s-top","",oi,"header"),i=Yn("s-body","",oi),s=uE();if(!Wh[n]){let o=Yn("s-nav",s.map(([a,l])=>`<button data-go="${a}" class="${a===n?"on":""}"${a===n?' aria-current="page"':""}>${Pl(a)}<span>${l}</span></button>`).join(""),oi,"nav");o.style.setProperty("--n",String(s.length)),o.addEventListener("click",tm)}let r=()=>{let o=ri.days();t.innerHTML=n==="home"?`<button class="tp-me" aria-label="이름과 설정"><i>史</i><span>${Qp(Pe.name)}<small>사관${o?` · 기록 ${o}일`:""}</small></span></button>${Ct.top()}<button class="tp-set" aria-label="설정">${Pl("gear")}</button>`:`${Wh[n]?`<button class="tp-back" data-go="${Wh[n]}" aria-label="돌아가기">${Pl("back")}</button>`:""}<h1>${cE[n]??""}</h1>${n==="draw"||n==="shop"?Ct.top(!0):""}`,n==="home"&&(t.querySelector(".tp-me").onclick=t.querySelector(".tp-set").onclick=hE)};r(),t.addEventListener("refresh",r),t.addEventListener("click",tm),e[n](i)}function tm(n){let e=n.target.closest("[data-go]")?.dataset.go;e&&Hn(e)}function hE(){let n=js("설정",`<label class="set-n">이름<input maxlength="8" value="${Qp(Pe.name)}"></label><button class="btn ok">이름 저장</button><hr><div class="set-v"><label>배경음악<input type="range" min="0" max="100" data-v="bgm" value="${Math.round(Pe.snd.bgm*100)}"></label><label>효과음<input type="range" min="0" max="100" data-v="sfx" value="${Math.round(Pe.snd.sfx*100)}"></label><label class="set-o"><input type="checkbox"${Pe.snd.off?" checked":""}>소리 모두 끄기</label></div><hr><div class="set-t"><span>전투 보기</span><button data-t="full">원작 박자</button><button data-t="fast">빠르게</button></div><div class="set-t"><span>컴퓨터 차례</span><button data-p="slow">느긋하게</button><button data-p="normal">보통</button><button data-p="fast">빠르게</button></div><div class="set-t"><span>전설 컷신</span><button data-c="once">처음 한 번만</button><button data-c="always">늘</button><button data-c="off">끔</button></div><div class="set-t"><span>홈의 빛</span><button data-l="0">지금 시각</button><button data-l="1">낮</button><button data-l="2">노을</button><button data-l="3">밤</button></div><hr><button class="btn sm how">놀이 도움말 보기</button><hr><h3>만든 사람들</h3><p class="set-c">기획·음악: shingum08<br>개발: Claude와 Claude Code<br><b>국악기 음원: 국립국악원, 공공누리 제1유형(출처표시)</b><br>상점·내 카드 곡의 악기 소리: GeneralUser GS (S. Christian Collins)<br>효과음: Kenney (CC0)<br>전투 숫자 글꼴: Black Han Sans (SIL OFL 1.1)</p><hr><p>모든 기록은 이 기기 안에만 있습니다.</p><button class="btn sm wipe">처음부터 다시</button>`),e=n.el.querySelector("input"),t=n.el.querySelector(".wipe"),i=!1;n.el.querySelectorAll("[data-v]").forEach(f=>{f.oninput=()=>{Pe.snd[f.dataset.v]=+f.value/100,Fo()},f.onchange=()=>{qt(),f.dataset.v==="sfx"&&Oe("stop")}});let s=n.el.querySelector(".set-o input");s.onchange=()=>{Pe.snd.off=s.checked,qt(),Fo()};let r=n.el.querySelectorAll("[data-t]"),o=()=>r.forEach(f=>{let p=f.dataset.t===Pe.tempo;f.classList.toggle("on",p),f.setAttribute("aria-pressed",String(p))});o(),r.forEach(f=>{f.onclick=()=>{Pe.tempo=f.dataset.t,qt(),o()}});let a=n.el.querySelectorAll("[data-p]"),l=()=>a.forEach(f=>{let p=f.dataset.p===Pe.pace;f.classList.toggle("on",p),f.setAttribute("aria-pressed",String(p))});l(),a.forEach(f=>{f.onclick=()=>{Pe.pace=f.dataset.p,qt(),l()}});let c=n.el.querySelectorAll("[data-c]"),u=()=>c.forEach(f=>{let p=f.dataset.c===Pe.cut;f.classList.toggle("on",p),f.setAttribute("aria-pressed",String(p))});u(),c.forEach(f=>{f.onclick=()=>{Pe.cut=f.dataset.c,qt(),u()}});let d=n.el.querySelectorAll("[data-l]"),h=()=>d.forEach(f=>{let p=+f.dataset.l===Pe.light;f.classList.toggle("on",p),f.setAttribute("aria-pressed",String(p))});h(),d.forEach(f=>{f.onclick=()=>{Pe.light=+f.dataset.l,qt(),h(),nm()}}),n.el.querySelector(".how").onclick=()=>{n.close(),Hh()},n.el.querySelector(".ok").onclick=()=>{Pe.name=e.value.trim().slice(0,8)||"길손",qt(),n.close(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh"))},t.onclick=()=>{if(!i){i=!0,t.textContent="정말 다 지울까요? 한 번 더 누르면 지웁니다";return}v1(),Ct.init(_n,Hn),ri.init(_n,Hn),im(),n.close(),rm()}}var nm=()=>Vh()?.light(Pe.light?Pe.light-1:Hy()),Jp=()=>{let n=qo().filter(t=>t.tier==="전설").map(t=>t.id),e=Ms();return n.includes(e)?n:[e,...n]},dE=0;function fE(n){let e=Vh(),t=Yn("hm-pic","",n);e&&n.append(e.cv);let i=Yn("hm-hero","",n,"button"),s=Yn("hm-dots","",n),r=Yn("hm-side",ri.side().map(p=>`<button data-go="${p.p}">${Pl(p.ic)}<span>${p.t}</span>${p.n?`<b class="dot" aria-label="받을 것 ${p.n}개">${p.n}</b>`:""}</button>`).join(""),n,"nav");r.setAttribute("aria-label","알림"),r.onclick=tm;let o=_n.maps[Pe.map],a=Yn("hm-go",`<b>출전</b><small>${o.name} · 네 명</small>`,n,"button");a.onclick=()=>Hn("game");let l=0,c=(p=!1)=>{let y=Ms(),m=i.querySelector("p"),g=$h[y],v=ri.hello(y),T=[...v?[[v,"게임 속 대사"]]:[],...(g?.home??[]).map(R=>[R,"게임 속 대사"]),[zo[y]?`“${Ho[y]}”`:Ho[y]??"함께 갑시다",zo[y]??"게임 속 대사"]],w=p&&g?.night&&new Date().getHours()>=22,[E,S]=w?[g.night,"게임 속 대사"]:T[dE++%T.length],x=0;clearInterval(l),m.innerHTML="<span></span><small></small>";let[_,P]=[m.children[0],m.children[1]];l=window.setInterval(()=>{_.textContent=E.slice(0,++x),x>=E.length&&(clearInterval(l),P.textContent=S)},45)},u=(p=!1)=>{let y=Ms(),m=Ni(y),g=Jp();t.style.backgroundImage=`url(${Gh(y)})`,i.innerHTML=`<em>${m.tier} · ${m.nation}</em><h2>${m.name}</h2><p></p>`,s.innerHTML=g.length>1?g.map(v=>`<button data-h="${v}" class="${v===y?"on":""}" aria-label="${Ni(v).name} 세우기"><i></i></button>`).join(""):"",c(p)},d=async p=>{p!==Ms()&&(Pe.hero=p,qt(),u(),await e?.set(p).catch(()=>{}))};i.onclick=()=>c(),s.onclick=p=>{let y=p.target.closest("[data-h]")?.dataset.h;y&&d(y)};let h=null;n.onpointerdown=p=>{h=p.target.closest("button")?null:p.clientX},n.onpointermove=p=>{let y=n.getBoundingClientRect();e?.tilt((p.clientX-y.left)/y.width-.5,(p.clientY-y.top)/y.height-.5)},n.onpointerup=p=>{if(h===null)return;let y=p.clientX-h,m=Jp();h=null,Math.abs(y)>45&&m.length>1?d(m[(m.indexOf(Ms())+(y<0?1:m.length-1))%m.length]):Math.abs(y)<12&&c()},nm();let f=setInterval(nm,6e4);e?.set(Ms()).then(()=>{let p=0;for(let y of Jp().slice(0,4))setTimeout(()=>{n.isConnected&&e.load(y).catch(()=>{})},1500+700*p++)}).catch(()=>{}),u(!0),Ul=()=>{clearInterval(f),clearInterval(l)}}var es={tier:"",role:"",nation:"",sort:"tier"},Xy={tier:["등급",(n,e)=>Tr.indexOf(e.tier)-Tr.indexOf(n.tier)],sum:["능력치",(n,e)=>e.statSum-n.statSum],name:["이름",(n,e)=>n.name.localeCompare(e.name,"ko")]},jp=(n,e,t)=>`<label class="fl">${t}<select data-f="${n}"><option value="">모두</option>${e.map(i=>`<option${es[n]===i?" selected":""}>${i}</option>`).join("")}</select></label>`,pE=()=>`<div class="fls">${jp("tier",[...Tr].reverse(),"등급")}${jp("role",[...$o,"솔로"],"역할")}${jp("nation",[...new Set(_n.men.map(n=>n.nation))],"나라")}<label class="fl">정렬<select data-f="sort">${Object.entries(Xy).map(([n,[e]])=>`<option value="${n}"${es.sort===n?" selected":""}>${e}</option>`).join("")}</select></label></div>`,mE=()=>_n.men.filter(n=>(!es.tier||n.tier===es.tier)&&(!es.role||n.role===es.role)&&(!es.nation||n.nation===es.nation)).sort((n,e)=>+Ct.has(e.id)-+Ct.has(n.id)||Xy[es.sort][1](n,e)||e.statSum-n.statSum);function gE(n,e){n.addEventListener("change",t=>{let i=t.target,s=i.dataset.f;s&&(es[s]=i.value,e())})}var Vy=["조선","고려","신라","고구려","백제","가야"];function yE(n){let e=[...Vy,...new Set(_n.men.map(i=>i.nation).filter(i=>!Vy.includes(i)))],t=()=>{let i=n.scrollTop;n.innerHTML=`<div class="bd"><p class="sub">${_n.men.length}명 가운데 <b>${qo().length}명</b>을 만났어요.</p>${e.map(s=>{let r=_n.men.filter(o=>o.nation===s);return r.length?`<div class="era"><h2>${s}</h2><span class="sub">${r.filter(o=>Ct.has(o.id)).length}/${r.length}</span></div><div class="gr">${r.map(o=>Ct.has(o.id)?`<button class="cd t${Or[o.tier]}" data-id="${o.id}"><img loading="lazy" src="${Br(o.id)}" alt=""><span>${o.name}<small>${o.tier}${Ct.dol(o.id)?` ${"◆".repeat(Ct.dol(o.id))}`:""}</small></span></button>`:`<button class="cd no" data-id="${o.id}" aria-label="아직 못 만난 위인: ${$h[o.id]?.line??""}"><img loading="lazy" src="${Oh(o.id)}" alt=""><span>${$h[o.id]?.line??"아직 못 만남"}</span></button>`).join("")}</div>`:""}).join("")}</div>`,n.scrollTop=i};t(),n.onclick=i=>{let s=i.target.closest("[data-id]")?.dataset.id;s&&xE(s,t)}}var em=(n,e)=>`<i class="dots ${e}">${Array.from({length:5},(t,i)=>`<u class="${i<n?"f":""}"></u>`).join("")}</i>`;function qy(n,e){let t=Ni(n),i=!!e||Ct.has(n),[s,r]=By[n]??["",""],o=ol.filter(a=>a.ids.includes(n));return js(i?t.name:"아직 못 만난 위인",`<div class="dt-art t${Or[t.tier]}${i?"":" off"}${i&&t.tier==="전설"?" br":""}">${i&&t.tier==="전설"?`<i class="bk" style="background-image:url(${Br(n)})"></i>`:""}<i style="background-image:url(${i?Br(n):Oh(n)})"></i>${i&&t.tier==="전설"?'<b class="jeon" aria-hidden="true"></b>':""}<div class="dt-cap">${Zp(t.tier)}<b>${t.tier}</b><span class="r-${t.role}">${t.role}</span><span>${t.nation}</span></div></div>
  ${i&&!e?`<p class="dt-l">${$h[n]?.line??""}</p><button class="btn hero">${Ms()===n?"홈에 서 있어요":"홈에 세우기"}</button><div class="g-two">${ri.bond&&t.tier==="전설"?`<button class="btn sm bd-go">${ri.names.bond} 보기</button>`:""}<button class="btn sm put">${Xo().includes(n)?"파티에서 빼기":"파티에 넣기"}</button></div>`:""}
  <section class="dt-st"><div><b>공격</b>${em(t.atk,"a")}<em>${t.atk}</em></div><div><b>방어</b>${em(t.def,"d")}<em>${t.def}</em></div><div><b>지능</b>${em(t.intMax,"i")}<em>${t.intMin===t.intMax?t.intMin:`${t.intMin}~${t.intMax}`}</em></div><div><b>이동</b><span>주사위 ${t.move}개</span></div></section>
  ${At[n]?`<section><h3>필살기 <b class="sk-n">${At[n].name}</b></h3><p>${At[n].text} <small>${Ar[At[n].when]}에 씁니다.</small></p></section>`:""}${i&&!e?Ct.dolInfo(t):""}
  ${o.length?`<section><h3>짝</h3>${o.map(a=>{let l=Ni(a.ids.find(c=>c!==n));return l?`<p class="pr">${Bn(l.id)}<b>${a.name}</b> ${l.name}${Ny(l.name,"과","와")} 함께</p>`:""}).join("")}</section>`:""}
  ${i?`<section><h3>인물</h3><p class="when">${s}</p><p>${r}</p></section>${e?`<button class="btn sm ok back">${e} 정보로 돌아가기</button>`:""}`:'<p class="none">만나면 이야기가 열립니다</p>'}`,e?"dt fig":"dt")}function Yy(n,e,t){qy(n,e).el.querySelector(".back").onclick=t}function xE(n,e){let t=Ni(n),i=qy(n);if(!Ct.has(n))return;let s=i.el.querySelector(".btn.hero");s.disabled=Ms()===n,s.onclick=()=>{Pe.hero=n,qt(),i.close(),er(()=>Hn("home"))};let r=i.el.querySelector(".bd-go");r&&(r.onclick=()=>{i.close(),ri.bond(n)}),i.el.querySelector(".put").onclick=()=>{let o=Xo();if(o.includes(n))o.splice(o.indexOf(n),1);else if(o.length<3)o.push(n);else return i.close(),Hn("party"),Ll("자리가 찼습니다. 한 명을 먼저 빼 주세요");qt(),i.close(),e(),Ll(`파티 ${Pe.cur+1}: ${o.map(a=>Ni(a).name).join(", ")||"비었음"}`)}}function vE(n){let e=n.map(i=>Ni(i));return $o.map(i=>{let s=e.findIndex(r=>r.role===i);return s<0?null:e.splice(s,1)[0]}).map(i=>i??e.shift()??null)}var Zy=n=>{let e=n.map(s=>Ni(s)),t=al(e);if(t.length)return`<p class="bo on">${t.map(s=>`<b>${s.name}</b>`).join("")}<small>${t.some(s=>s.dice)?"전투 주사위":""}${t.some(s=>s.dice)&&t.some(s=>s.intLo||s.intTop)?"와 ":""}${t.some(s=>s.intLo||s.intTop)?"지능 굴림":""}${t.some(s=>s.intLo||s.intTop)?"이":"가"} 좋아집니다</small></p>`;let i=ol.filter(s=>s.ids.some(r=>n.includes(r))&&s.ids.every(r=>n.includes(r)||Ct.has(r))).slice(0,2);return`<p class="bo">${i.length?i.map(s=>`<span>${Ni(s.ids.find(r=>!n.includes(r))).name} → 짝 <b>${s.name}</b></span>`).join(""):"함께 고르면 힘이 나는 짝이 있습니다"}</p>`},Qy=n=>`<div class="seats">${vE(n).map((e,t)=>`<button class="seat${e?"":" empty"}${e&&e.role===$o[t]?" fit":""}" data-id="${e?.id??""}"><span class="r-${$o[t]}">${$o[t]}</span>${e?`${Bn(e.id)}<b>${e.name}</b>`:"<em>＋</em><b>빈자리</b>"}</button>`).join("")}</div>`,Ky=()=>`<div class="pk">${Pe.parties.map((n,e)=>`<button data-n="${e}" class="${e===Pe.cur?"on":""}">파티 ${e+1}<small>${n.length}명</small></button>`).join("")}</div>`;function _E(n){n.innerHTML=`<div class="pt"></div>${pE()}<div class="cg"></div>`;let e=n.querySelector(".pt"),t=n.querySelector(".cg"),i=()=>{let r=Xo();e.innerHTML=`${Ky()}${Qy(r)}${Zy(r)}<div class="g-two"><button class="btn sm auto">알아서 짜기</button><button class="btn sm play" ${r.length===3?"":"disabled"}>이 파티로 게임</button></div>`;let o=l=>ol.find(c=>c.ids.includes(l.id)&&c.ids.some(u=>u!==l.id&&r.includes(u)))?.name,a=mE().filter(l=>Ct.has(l.id));t.innerHTML=a.length?a.map(l=>Dy(l,{on:r.includes(l.id),dol:Ct.dol(l.id),tag:o(l)?`짝 ${o(l)}`:""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>',e.querySelector(".auto").onclick=()=>{Pe.parties[Pe.cur]=sm(),qt(),i()},e.querySelector(".play").onclick=()=>Hn("game")},s=r=>{let o=Xo();if(o.includes(r))o.splice(o.indexOf(r),1);else if(o.length<3)o.push(r);else return Ll("세 명이 다 찼습니다. 한 명을 먼저 빼 주세요");qt();let a=n.scrollTop;i(),n.scrollTop=a};e.addEventListener("click",r=>{let o=r.target.closest("[data-n],[data-id]");o&&(o.dataset.n?(Pe.cur=+o.dataset.n,qt(),i()):o.dataset.id&&s(o.dataset.id))}),t.onclick=r=>{let o=r.target.closest("[data-id]")?.dataset.id;o&&s(o)},gE(n,i),i()}function bE(n){let e=()=>{let t=Xo();n.innerHTML=`<div class="gm">${Ky()}${Qy(t)}${Zy(t)}<h2>어느 판에서 겨룰까요</h2><div class="mg">${_n.maps.map((i,s)=>`<button class="mp${s===Pe.map?" on":""}" data-m="${s}"><span class="m-art" style="background-image:url(${i.art})">${i.svg}</span><b>${i.name}</b><small>${i.cells}칸 · ${i.note}</small></button>`).join("")}</div></div><div class="gm-go"><button class="btn big" ${t.length===3?"":"disabled"}>${t.length===3?"출발":"세 명을 골라 주세요"}</button></div>`,n.querySelector(".gm-go .btn").onclick=()=>{er(()=>{Ul?.(),Ul=null,Xh(),_n.start(Pe.map,[...Xo()])})}};n.addEventListener("click",t=>{let i=t.target.closest("[data-n],[data-m],.seat");if(!i)return;if(i.dataset.n)Pe.cur=+i.dataset.n;else if(i.dataset.m)Pe.map=+i.dataset.m;else return Hn("party");qt();let s=n.scrollTop;e(),n.scrollTop=s}),e()}var Yo=null,Jy=(n,e)=>{let t=n.players.map(s=>n.remaining(s));return`지금 <b>${t.filter(s=>s<t[e]).length+1}등</b>${t.filter(s=>s===t[e]).length>1?"(함께)":""} · 도착까지 <b>${t[e]}칸</b>`};function qh(n,e){let t=n.players[e].men,i=ln(t),s=cn(t),r=al(t),o=n.moveDice(n.players[e]),a=t.filter(c=>At[c.id]),l=js(St[e],`<p class="if-now">${Jy(n,e)}</p><div class="if-men">${t.map(c=>`<button class="if-m t${Or[c.tier]}" data-id="${c.id}" style="--tc:${dh[c.tier]}"><span class="if-face">${Bn(c.id)}</span><b>${c.name}</b><small>${c.tier} · ${c.role}</small>
    <span class="if-st"><i><u>공격</u>주사위 ${c.atk}</i><i><u>방어</u>주사위 ${c.def}</i><i><u>지능</u>${c.intMin===c.intMax?c.intMin:`${c.intMin}~${c.intMax}`}</i></span>${c===i?'<em class="a">공격할 때 나섬</em>':""}${c===s?'<em class="d">막을 때 나섬</em>':""}</button>`).join("")}</div>
  <p class="if-tip">싸울 때 한 사람이 나서고, 나머지 두 사람은 지능을 보탭니다. 위인을 누르면 크게 볼 수 있습니다.</p>
  <dl class="if-dl"><dt>이동</dt><dd>주사위 ${o}개 (${o===1?`1~${n.rules.moveFaces}`:`2~${2*n.rules.move2Faces}`}칸)</dd><dt>짝</dt><dd>${r.length?r.map(c=>`<b>${c.name}</b> ${c.dice?"전투 주사위":""}${c.dice&&(c.intLo||c.intTop)?"와 ":""}${c.intLo||c.intTop?"지능이":"가"} 조금 더 잘 나옵니다`).join("<br>"):"걸린 짝이 없습니다"}</dd><dt>삼십육계</dt><dd>${n.players[e].evade}장 (전투를 한 번 피합니다)</dd><dt>카드</dt><dd>${n.players[e].hand.length}장${e?"":n.players[e].hand.length?` (${n.players[e].hand.join(", ")})`:""}</dd><dt>필살기</dt><dd>${a.length?`기세 <b>${Math.round(n.players[e].gauge)}%</b><br>${a.map(c=>`<b>${At[c.id].name}</b> ${c.name} · ${Ar[At[c.id].when]}`).join("<br>")}`:"필살기가 있는 위인이 없어 카드를 한 장 더 받았습니다"}</dd></dl>`,"info");l.el.style.setProperty("--pc",en[e]),Yo={el:l.el,g:n,i:e},l.el.querySelector(".if-men").onclick=c=>{let u=c.target.closest("[data-id]")?.dataset.id;u&&Yy(u,St[e],()=>qh(n,e))}}function jy(){if(Yo?.el.isConnected){let n=Yo.el.querySelector(".if-now");n&&(n.innerHTML=Jy(Yo.g,Yo.i))}else Yo=null}var Yh=()=>document.querySelectorAll(".s-sheet.info,.s-sheet.fig").forEach(n=>n.remove());function Zh(n,e,t){let i=/^(.*?)(\d+)$/.exec(n);return i?i[1]+uy(Number(i[2]),e,t):Ch(n,e,t)}var Fl=n=>n==="나"?"내가":Zh(n,"이","가"),ex={축지법:"주사위 대신 1~10칸",역마:"주사위 대신 4칸","천리 짚신":"두 턴 동안 한 칸씩 더",순풍:"이번에는 큰 눈만 나옴",길눈:"지나가는 갈림길에서도 꺾음","화친 서찰":"삼십육계 +1장",새옹지마:"앞 순위와 자리를 바꿈",함정:"이 칸에 함정을 숨김",흉년:"한 바퀴 동안 모두 전투 주사위 -1개","외적 침입":"칸에 외적을 세움","도깨비 장난":"이 칸의 효과가 사라져 꽝이 됨",함성:"전투 주사위 +1개","병법 베끼기":"상대 주사위의 절반을 더 굴림",병법서:"이번 판 내내 지혜 +1","홀수 부적":"상대 점수가 홀수면 마지막 주사위를 지움","짝수 부적":"상대 점수가 짝수면 마지막 주사위를 지움","홀수 도깨비":"상대 주사위 합이 홀수면 절반","짝수 도깨비":"상대 주사위 합이 짝수면 절반","모 아니면 도":"주사위 합이 짝수면 1.5배, 홀수면 절반","한 번 더":"가장 낮은 주사위를 다시 굴림",방패막이:"지면 절반만 밀림",구원병:"순위에 따라 점수 +1~+3",뒤바꾸기:"두 점수를 맞바꿔 이김","물귀신 작전":"이긴 쪽도 함께 밀려남","다시 한 판":"진 전투를 없던 일로","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%",C29:"다음 공격의 주사위 +1개",C30:"막는 주사위가 늘어남",C23:"카드 1장을 얻음",C03:"이긴 쪽도 함께 밀려남",C18:"막는 주사위가 늘어남",C17:"싸우지 않고 비김",C11:"이 칸에 화약을 묻음",C09:"다음 전투의 지혜 +2",C25:"주사위 대신 1~10칸",C05:"상대 주사위의 절반을 더 굴림",C20:"상대 점수가 홀수면 마지막 주사위를 지움",C19:"진 전투를 없던 일로",C10:"이번에는 큰 눈만 나옴",C13:"삼십육계 +1장",C26:"상대 주사위 합이 짝수면 절반",C07:"두 차례 동안 공격 주사위 +2개",C21:"두 점수를 맞바꿔 이김",C14:"이번 전투의 지혜 +5"},tx={"화친 서찰":"삼십육계 +1",C13:"삼십육계 +1","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%"};function nx(n,e){let t=e.name,i=Array.from({length:e.n},(r,o)=>o),s=r=>i.filter(o=>o!==r);switch(n.t){case"move":return n.by?{who:n.player,what:n.by,so:`${n.steps<0?"뒤로":"앞으로"} ${Math.abs(n.steps)}칸`,amend:!0}:null;case"shortcut":return{who:n.player,what:"지름길",so:"도착 쪽으로 꺾음"};case"warp":return{who:n.player,what:"워프 문",so:"다른 문으로 순간이동"};case"slide":{let r=Math.abs(n.steps);return{who:n.player,what:n.place??(n.steps>0?"역참":"진창"),so:n.steps>0?`${n.place?n.place.includes("바람")?"바람을 타고":"물길을 타고":"말을 갈아타고"} 앞으로 ${r}칸`:`${n.place?"물살에 밀려":"발이 빠져"} 뒤로 ${r}칸`,hits:[[n.player,`${n.steps>0?"+":"-"}${r}칸`]]}}case"play":{let r=n.skill??n.card,o=n.foe;if(r==="헛소문")return{who:n.player,what:n.name,so:`${t(n.player)} 빼고 모두 기세 -25%`,hits:s(n.player).map(l=>[l,"기세 -25%"])};if(r==="흉년")return{who:n.player,what:n.name,so:ex[r],hits:i.map(l=>[l,"주사위 -1"])};if(r==="진흙탕"||r==="C31")return{who:n.player,what:n.name,so:`${t(o)}의 다음 이동 -2칸`,hits:[[o,"이동 -2"]]};if(r==="소매치기")return{who:n.player,what:n.name,so:`${t(o)}의 카드 1장을 가져옴`};let a=ex[r]??Ci.get(r)?.text??At[r]?.text??"";return n.secret&&n.player!==e.me?{who:n.player,what:"숨긴 카드",so:"전투에서 밝혀짐",hidden:{what:n.name,so:a}}:{who:n.player,what:n.name,so:a,...tx[r]?{hits:[[n.player,tx[r]]]}:{}}}case"evade":{if(!n.truce)return{who:n.player,what:"삼십육계",so:"싸움을 피함",hits:[[n.player,"삼십육계 -1"]]};let r=n.player===n.attacker?n.defender:n.attacker;return{who:n.player,what:"담판",so:`${Zh(t(r),"과","와")} 싸우지 않고 비김`,amend:!0,hits:[[n.attacker,"비김"],[n.defender,"비김"]]}}case"battle":{let r=n.result.attackerWins?n.attacker:n.defender,o=r===n.attacker?n.defender:n.attacker,a=n.cells??n.result.diff;return{who:r,what:"전투",so:`${t(o)}에게 이김${n.grudge?`, 둘 다 ${a}칸 뒤로`:a>=e.reset?", 출발점으로 보냄":`, ${a}칸 밀어냄`}`}}case"push":return{who:n.player,what:"밀려남",so:n.reset?"출발점으로":`${n.steps}칸 뒤로`,hits:[[n.player,n.reset?"출발점으로":`-${n.steps}칸`]],quiet:!0};case"void":return{who:n.player,what:"무효",so:"처음부터 다시 싸움"};case"tie":return{who:-1,what:"비김",so:`${n.score} 대 ${n.score}, 다시 굴림`};case"loot":return n.kind?{who:n.player,what:"전리품",so:n.kind==="evade"?"삼십육계 +1장":"카드 +1장",hits:[[n.player,n.kind==="evade"?"삼십육계 +1":"카드 +1"]]}:null;case"advance":return{who:n.player,what:"막아 냄",so:"한 칸 앞으로"};case"showdownWin":return{who:n.player,what:"결전 승리",so:"도착 쪽으로 더 나아감"};case"extraRoll":return{who:n.player,what:"승리",so:"한 번 더 굴림"};case"bounty":return{who:n.player,what:"현상금",so:`1등 ${Zh(t(n.target),"을","를")} 잡아 기세 +${n.gauge}%`,hits:[[n.player,`기세 +${n.gauge}%`]]};case"ki":return n.why==="tile"?{who:n.player,what:"태극 발판",so:`기세 +${e.tile}%`,hits:[[n.player,`기세 +${e.tile}%`]]}:null;case"gain":return n.why==="treasure"?{who:n.player,what:"보물상자",so:"카드 +1장",hits:[[n.player,"카드 +1"]]}:n.why==="steal"?{who:n.player,what:"소매치기",so:`${t(n.from)}의 카드 1장을 가져옴`,amend:!0,hits:[[n.player,"카드 +1"],[n.from,"카드 -1"]]}:{who:n.player,what:At.C23.name,so:"카드 1장을 얻음",amend:!0,hits:[[n.player,"카드 +1"]]};case"trap":return{who:n.player,what:n.big?"화약":"함정",so:`${n.owner===n.player?"제가 놓은 것에":`${Fl(t(n.owner))} 숨긴 것에`} 걸려 ${n.big?"출발점으로":`${e.trap}칸 뒤로`}`};case"trade":return{who:n.player,what:"새옹지마",so:`${Zh(t(n.foe),"과","와")} 자리를 바꿈`,amend:!0,hits:[[n.player,"자리 바꿈"],[n.foe,"자리 바꿈"]]};case"finish":return{who:n.player,what:"도착",so:"판이 끝남"};case"roundCap":return{who:n.winner,what:"시간 끝",so:"도착에 가장 가까워 승리"};default:return null}}var Qh=class{constructor(e=12){re(this,"keep",e);re(this,"list",[])}add(e){let t=this.list[this.list.length-1];e.amend&&t&&t.who===e.who&&t.what===e.what?t.so=e.so:(this.list.push({...e}),this.list.length>this.keep&&this.list.shift())}reveal(){for(let e of this.list)e.hidden&&(Object.assign(e,e.hidden),delete e.hidden)}clear(){this.list.length=0}},Kh=class{constructor(e=.7,t=3){re(this,"min",e);re(this,"most",t);re(this,"cur",[]);re(this,"wait",[]);re(this,"t",0);re(this,"stay",0)}push(e,t){this.wait.push({x:e,s:t})}tick(e){this.t+=e;let t=!this.cur.length||this.t>=this.min*(1+(this.cur.length-1)*.5);if(this.wait.length&&t){let i=this.wait.splice(0,this.most);return this.cur=i.map(s=>s.x),this.stay=Math.max(this.min*(1+(i.length-1)*.5),...i.map(s=>s.s)),this.t=0,!0}return this.cur.length&&!this.wait.length&&this.t>=this.stay?(this.cur=[],!0):!1}get calm(){return!this.wait.length&&(!this.cur.length||this.t>=this.min)}clear(){this.cur=[],this.wait=[],this.t=0}};var sr=[Dg,kg,Ng,Ug],sx=n=>n.name.replace(/ v\d+$/,""),ME=["처음이라면 여기부터","길이 짧고 자주 부딪힘","워프 문 열 개","가장 넓은 판"],Hl=Bg(Fg).sort((n,e)=>Tr.indexOf(e.tier)-Tr.indexOf(n.tier)||e.statSum-n.statSum),ns=new Map(Hl.map(n=>[n.id,n])),Ol=$p[Ut.get("board")??""]??$p.na,Es=document.getElementById("app"),Rs=document.getElementById("gl"),Gl=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},nr=(Ut.get("party")??"").split(",").filter(n=>ns.has(n)).slice(0,3),Gr=Math.max(0,sr.findIndex(n=>n.id===Ut.get("map")));function SE(n){return Es.innerHTML="",Es.className=n,document.body.classList.remove("playing"),Es}function wE(n){let e=new Map(n.cells.map(t=>[t.id,t]));return`<svg viewBox="-1.15 -1.15 2.3 2.3">${n.cells.flatMap(t=>[...t.next,...t.shortcut!=null?[t.shortcut]:[]].map(i=>`<path d="M${t.x} ${t.y}L${e.get(i).x} ${e.get(i).y}"/>`)).join("")}${n.cells.map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.type==="normal"?.035:.055}" class="${t.type}"/>`).join("")}</svg>`}var ts=new th({canvas:Rs,antialias:!0,powerPreference:"high-performance"});ts.setPixelRatio(Math.min(devicePixelRatio,2));ts.shadowMap.enabled=!0;ts.shadowMap.type=_r;ts.autoClear=!1;var ci=new Ds;ci.background=xt(8,256,n=>{let e=n.createLinearGradient(0,0,0,256);e.addColorStop(0,Ol.sky[0]),e.addColorStop(.5,Ol.bg),e.addColorStop(1,Ol.sky[1]),n.fillStyle=e,n.fillRect(0,0,8,256)});var Zn=new dn(34,1,.5,400),bn=new Ph,Pn=new C,Pt={x:0,z:0,d:16,whole:!1},ir=0,ws=0,ft=null,Ts=0;function rx(){ir=innerWidth,ws=innerHeight,ts.setSize(ir,ws,!1),Zn.aspect=ir/ws,Zn.updateProjectionMatrix(),bn.resize(ir/ws)}addEventListener("resize",rx);rx();var is=()=>ft?ft.R*2.5/(2*Math.tan(Zn.fov*Math.PI/360)*Math.min(Zn.aspect,.8)):40;function EE(){let n=Lt(.9,1.16,Math.min(1,Math.max(0,(Pt.d-gi)/Math.max(1,is()-gi))));Zn.position.set(Pn.x,Math.sin(n)*Pt.d,Pn.z+Math.cos(n)*Pt.d),Zn.lookAt(Pn.x,0,Pn.z)}async function mi(n,e,t,i=420){let s={x:Pn.x,z:Pn.z,d:Pt.d};await pe(i,r=>{let o=Ve.io(r);Pn.x=Lt(s.x,n,o),Pn.z=Lt(s.z,e,o),Pt.d=Lt(s.d,t,o)})}var gi=21,Jo=(n,e=420)=>{let t=lt[n].root.position;return Pt.whole?mi(0,ft.R*.06,is(),e):mi(t.x,t.z-.4,gi,e)},tr=new Map,Bl=0,Hr=null,td=-1;Rs.addEventListener("pointerdown",n=>{td=-1,Hr=tr.size?null:{id:n.pointerId,x:n.clientX,y:n.clientY,t:n.timeStamp}});Rs.addEventListener("pointermove",n=>{Hr&&Math.hypot(n.clientX-Hr.x,n.clientY-Hr.y)>=10&&(Hr=null)});Rs.addEventListener("pointerup",n=>{let e=Hr;Hr=null,!(!e||e.id!==n.pointerId||n.timeStamp-e.t>300||!ta||bn.active)&&(td=TE(n.clientX,n.clientY))});Rs.addEventListener("click",()=>{let n=td;td=-1,n>=0&&ta&&!bn.active&&qh(Fe,n)});function TE(n,e){let t=-1,i=1e9;return lt.forEach((s,r)=>{let o=s.root.scale.x,a=y=>{let m=s.root.position.clone();return m.y+=y,m.project(Zn),[(m.x+1)/2*ir,(1-m.y)/2*ws]},[l,c]=a(0),[,u]=a(2.5*o),d=Math.max(44,c-u),h=Math.max(44,d*.95),f=Math.abs(n-l),p=Math.abs(e-(c-d*.45));f<h/2&&p<d*.62&&Math.hypot(f,p)<i&&(i=Math.hypot(f,p),t=r)}),t}Rs.addEventListener("pointerdown",n=>{tr.set(n.pointerId,[n.clientX,n.clientY]),Bl=0});Rs.addEventListener("pointermove",n=>{let e=tr.get(n.pointerId);if(!e||!ft)return;let t=Pt.d*.62/ws;if(tr.size===1){Pn.x-=(n.clientX-e[0])*t,Pn.z-=(n.clientY-e[1])*t*1.25;let i=ft.R*1.15;Pn.x=Math.max(-i,Math.min(i,Pn.x)),Pn.z=Math.max(-i,Math.min(i,Pn.z))}if(tr.set(n.pointerId,[n.clientX,n.clientY]),tr.size===2){let[i,s]=[...tr.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Bl&&(Pt.d=Math.max(9,Math.min(is()*1.1,Pt.d*Bl/r))),Bl=r}});for(let n of["pointerup","pointercancel","pointerleave"])Rs.addEventListener(n,e=>{tr.delete(e.pointerId),Bl=0});Rs.addEventListener("wheel",n=>{Pt.d=Math.max(9,Math.min(is()*1.1,Pt.d*(1+n.deltaY*.001)))},{passive:!0});var Jh={frames:0,slow:0,t:0},ix=performance.now(),Vr=Ut.get("turbo")==="1",ta=!1;function AE(n){if(bn.active){bn.update(n/1e3),bn.render(),Ts=Math.max(Ts,2);return}EE(),ts.shadowMap.autoUpdate=Ts-- >0,ts.clear(),ts.render(ci,Zn)}function ox(n){let e=Math.min(100,n-ix);ix=n,Vr||(tp(e),ta&&!Lh&&(AE(e),Jh.frames++,Jh.t+=e,e>34&&Jh.slow++)),requestAnimationFrame(ox)}requestAnimationFrame(ox);if(Vr){let n=new MessageChannel;n.port1.onmessage=()=>{tp(33),n.port2.postMessage(0)},n.port2.postMessage(0)}var Zo=!1,ax=Un(1),Fe,lt=[],It=[],lx=hh(),Vt,pn=0,Qo=null,jo=[],ea=null,na=new Kh,nd=new Qh,As=[],RE={slow:1.55,normal:1,fast:.6},zl=n=>n===0&&!sn?1:RE[Pe.pace],id=0;Fn(n=>{bn.active||!Vt?.isConnected||na.tick(n)&&CE()});function CE(){let n=Vt.querySelector(".toast"),e=na.cur;n.classList.toggle("on",e.length>0),e.length&&(n.innerHTML=e.map(t=>t.who===-2?`<div class="n1">${t.what}</div>`:`<div class="n2${e.length>1?" sm":""}"><b>${t.who<0?"":`<i style="--pc:${en[t.who]}">${St[t.who]}</i>`}${t.what}</b><span>${t.so}</span></div>`).join(""))}async function PE(){for(;!na.calm&&Vt?.isConnected;)await new Promise(n=>{let e=Fn(()=>{e(),n()})})}var LE=()=>({me:sn?-1:0,n:Fe.players.length,name:n=>St[n],trap:Fe.rules.power.trap,tile:Fe.rules.power.ki.tile,reset:Fe.rules.resetAt});function IE(n){(n.t==="battle"||n.t==="evade"||n.t==="void")&&nd.reveal();let e=nx(n,LE());return e?(e.quiet||nd.add(e),e.hits&&!(n.t==="evade"&&!n.truce)&&cx(e.hits),e):null}function cx(n){for(let[e,t]of n){let i=Vt.querySelector(`.chip[data-i="${e}"]`);if(!i)continue;let s=i.getBoundingClientRect(),r=Vt.querySelectorAll(`.hit[data-i="${e}"]`).length,o=Gl("hit",t,Vt);o.dataset.i=String(e),o.style.left=`${s.left+s.width/2}px`,o.style.top=`${s.bottom+4+r*24}px`,o.style.setProperty("--pc",en[e]),setTimeout(()=>o.remove(),1700)}}var ai=(n,e=1100)=>{n&&na.push(n,e/1e3)};function kE(){let n=nd.list;js("지난 일",n.length?`<ol class="past">${n.map((e,t)=>`<li${t===n.length-1?' class="last"':""}><i style="--pc:${e.who<0?"#7a5f42":en[e.who]}">${e.who<0?"모두":St[e.who]}</i><b>${e.what}</b><span>${e.so}</span></li>`).join("")}</ol><p class="past-n">맨 아래가 방금 일어난 일입니다.</p>`:"<p>아직 일어난 일이 없습니다.</p>","info past-s").el.style.setProperty("--pc","#8d2b24")}var li={battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:0},jh=[],Ko=new Map,lm=[],ed=0;function DE(n){let e=n.result.rolls[n.result.rolls.length-1],t=n.result.attackerWins,[i,s]=t?[e.a,e.d]:[e.d,e.a];for(let[r,o]of[[e.a,n.attacker],[e.d,n.defender]])Ah(r,Fe.players[o].men).forEach((a,l)=>{let c=Ko.get(a.man.id)??{name:a.man.name,player:o,turned:0,points:0};c.points+=a.value,!l&&r===i&&Rh(i,s)&&c.turned++,Ko.set(a.man.id,c)})}async function ia(n){bn.init(ts,!Vr);let e=++pn;Yh(),na.clear(),nd.clear(),lt.forEach(f=>f.dispose()),lt=[],ft?.dispose(),nr.length<3&&(nr=fl(Hl,new Set,Un(Date.now()>>>0)).map(f=>f.id));let t=sr[Gr],i=Hg(t),s=n??(Ut.get("seed")?Number(Ut.get("seed")):Og(String(Date.now()))),r=Un(s^2654435769),o=new Set(nr),a=Zo&&!sn&&Pe.plays<5;jo=[],ea=null,Fe=new uh(i,St.map((f,p)=>({name:f,human:p===0&&!sn,...a?{level:"easy"}:{},men:p?fl(Hl,o,r):nr.map(y=>({...ns.get(y),dol:Ct.dol(y)}))})),s,t1(dl.p047e.rules,{power:{easy:a}})),As=Fe.players.map(f=>f.evade),ax=Un(s^1370162299),ft=new Fh(t,i,Ol,s),ci.add(ft.group),Ts=240,Object.assign(li,{battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:_e.now}),Ko.clear(),lm=[],ed=0,lx=hh(),xy(),It=Fe.players.map(()=>t.start),lt=Fe.players.map(f=>new Oo(f.men,1.85,en[f.index],.38)),lt.forEach((f,p)=>{ci.add(f.root),f.root.position.copy(Vl(p,t.start)),f.root.scale.setScalar(sd(p))}),Ii("board",t.id.replace(/_v\d+$/,""));let l=SE("play");document.body.classList.add("playing"),ta=!0,Pt.whole=!1,Pn.set(0,0,0),Pt.d=is(),Vt=Gl("hud",`<div class="chips"></div><div class="toast"></div><div class="panel"><button class="now" aria-label="지난 일 보기"></button><button class="roll" aria-label="주사위 굴리기">${UE}<span>굴리기</span></button><button class="btn sm zoom">전체 보기</button></div><button class="btn sm quit">나가기</button><button class="btn sm mute" aria-label="소리 켜기·끄기">${Sp()}</button>`,l);let c=Vt.querySelector(".mute");c.onclick=()=>{z1(),c.innerHTML=Sp()},Qo=sn?null:new Nh(Vt,Fe);let u=Vt.querySelector(".quit"),d=0;if(u.onclick=()=>{if(performance.now()-d<3e3){am();return}d=performance.now(),u.textContent="정말 나갈까요?",setTimeout(()=>{u.textContent="나가기"},3e3)},Vt.querySelector(".zoom").onclick=f=>{Pt.whole=!Pt.whole,f.target.textContent=Pt.whole?"확대":"전체 보기",Jo(Fe.over?0:Fe.current,380)},Vt.querySelector(".now").onclick=kE,Vt.querySelector(".chips").onclick=f=>{let p=f.target.closest(".chip");p&&qh(Fe,Number(p.dataset.i))},zn(),zr(sx(t),1200),await Ee(750),e!==pn||(await mi(lt[0].root.position.x,lt[0].root.position.z,gi,800),Zo&&!Pe.help&&!sn&&(await Hh(),e!==pn))||!sn&&(await vy(Fe.players[0].hand,Fe.players[0].evade),e!==pn))return;let h=!0;for(;!Fe.over&&e===pn;){let f=Fe.current;if(id=f,_e.slow=zl(f),As=Fe.players.map(p=>p.evade),zn(f),Jo(f),await Ee(300),ui(f,f===0&&!sn?"내 차례입니다":"주사위를 굴립니다"),ft.glow(Fe.shortcutsAhead(Fe.players[f])),f===0&&!sn&&(h&&Fe.gaugeOpen(Fe.players[0])&&zr("길게 누르면 노릴 수 있어요",1800),h=!1),await cm(Xt,e),e!==pn)return;{let p=Fe.players.map(y=>Fe.remaining(y));ed=Math.max(ed,p[0]-Math.min(...p))}if(As=Fe.players.map(p=>p.evade),zn(f),await PE(),await Ee(180),_e.slow=1,e!==pn)return}e===pn&&await WE()}async function cm(n,e=pn,t){let i=[],s=Fe.turnSteps(n,i),r=0,o=s.next();for(;;){let a=o.done?void 0:o.value;for(;r<i.length;r++)if(await FE(i[r],i[r+1]??a),e!==pn)return i;if(!a)return i;let l=t?.(a);if(l===void 0&&(l=a.player===0&&!sn?await NE(a):"kind"in a?ch(Fe,a)??(a.when==="move"?{roll:Kg(Fe,Fe.players[a.player],ax)}:null):Rr(Fe,a)),e!==pn)return i;typeof l=="object"&&l&&"roll"in l&&l.roll!==Xt&&ui(a.player,qp(l.roll,um(a.player),Fe.rules.gauge)),o=s.next(l)}}async function NE(n){if(bn.active||(_e.slow=1),!("kind"in n))return ux(n);if(n.when!=="move")return Wp(Fe,n);let e=Vt.querySelector(".roll"),t=await Promise.race([hm().then(i=>({roll:i})),...Qo?[Qo.open(n)]:[]]);return Qo?.close(),t&&"roll"in t||(e.onpointerdown=e.onpointerup=e.onpointercancel=e.onclick=null,e.classList.remove("ready","held")),t}async function ux(n){let e=ln(Fe.players[n.attacker].men),t=cn(Fe.players[n.defender].men),i=(o,a,l,c)=>`<div style="--pc:${en[a]}"><i>${St[a]} · ${o}</i>${Bn(l.id)}<b>${l.name}</b><u>주사위 ${c}개</u></div>`,s=Gl("ev-ask",`<h2>${n.tie?"비겼어요! 다시 싸울까요?":"싸울까요?"}</h2><div class="ev-two">${i("공격",n.attacker,e,e.atk)}<em>대</em>${i("방어",n.defender,t,t.def)}</div><div class="ev-b"><button class="btn ev-go"><span>싸운다</span></button><button class="btn ev-no">${Ur}<span>삼십육계<small>남은 ${Fe.players[0].evade}장</small></span></button></div>`,document.body);Oe("t1",{vol:.5});let r=await new Promise(o=>{s.querySelector(".ev-go").onclick=()=>o(!1),s.querySelector(".ev-no").onclick=()=>o(!0),pe(3e3,a=>s.style.setProperty("--k",String(1-a))).then(()=>o(!1))});return s.remove(),r}var UE='<svg viewBox="0 0 100 100"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><path d="M50 8 90 28 50 50 10 28Z" fill="url(#dg)"/><path d="M10 28 50 50V94L12 72Z" fill="#e2cfab"/><path d="M90 28 50 50V94L88 72Z" fill="#c5ab80"/><path d="M50 8 90 28V72L50 94 10 72V28Z M10 28 50 50 90 28M50 50V94" fill="none" stroke="#7a5a2c" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="50" cy="29" rx="9" ry="5.4" fill="#c42a26"/><g fill="#24202a"><ellipse cx="22" cy="46" rx="4" ry="5.6"/><ellipse cx="38" cy="75" rx="4" ry="5.6"/><ellipse cx="62" cy="62" rx="4" ry="5.6"/><ellipse cx="70" cy="66" rx="0" ry="0"/><ellipse cx="78" cy="46" rx="4" ry="5.6"/><ellipse cx="62" cy="80" rx="4" ry="5.6"/><ellipse cx="78" cy="68" rx="4" ry="5.6"/></g></svg>',um=n=>Fe.moveDice(Fe.players[n])===1?Fe.rules.moveFaces:Fe.rules.move2Faces;function hm(n=!1){let e=Fe.players[0],t=Fe.rules,i=Fe.moveDice(e),s=null;return Ly(Vt.querySelector(".roll"),Vt,!n&&Fe.gaugeOpen(e)?t.gauge:null,{say:r=>Py(r,um(0),i,t.gauge),open:()=>{let r=Cr(Fe,e),a=[lt[0].root.position,...r.map(g=>ft.pos(g.node))],l=a.map(g=>g.x),c=a.map(g=>g.z),u=Math.min(...l),d=Math.max(...l),h=Math.min(...c),f=Math.max(...c),p=2*Math.tan(Zn.fov*Math.PI/360),y=Math.min(is()*1.1,Math.max(gi,(d-u+5.4)/(p*Zn.aspect),(f-h+4)/(p*.55))),m=Pt.whole?is():y;s=new Mh(ft,r,i===1?t.moveFaces:t.move2Faces,i,t.gauge,Math.min(1.5,Math.max(1,m/27))),Pt.whole||mi((u+d)/2,(h+f)/2+y*p*.1,y,260)},zone:r=>s?.zone(r),close:()=>{s?.dispose(),s=null}})}function ui(n,e){Vt.querySelector(".now").innerHTML=`<b style="--pc:${en[n]}">${St[n]}</b><span>${e}</span><small>라운드 ${Fe.round}/${Fe.roundCap} · <u>지난 일</u></small>`}function zr(n,e=900){na.push({who:-2,what:n,so:""},e/1e3)}function zn(n=-1){if(!Vr&&Pe.cut!=="off"){for(let i of Fe.players)if(i.gauge>=60)for(let s of i.men)Vo.has(s.id)&&Rl(s.id,"short")}let e=Fe.players.map(i=>Fe.remaining(i)),t=Math.min(...e);Mp(t),jy(),Qo?.paint(),Vt.querySelector(".chips").innerHTML=Fe.players.map((i,s)=>`<button class="chip${s===n?" cur":""}" data-i="${s}" aria-label="${St[s]} 정보" style="--pc:${en[s]}"><span class="trio">${i.men.map(r=>Bn(r.id)).join("")}</span>${e[s]===t&&e.some(r=>r>t)?'<em class="top">1등</em>':""}<div><b>${St[s]}</b><span>${e[s]}칸</span></div><s class="tks" aria-label="삼십육계 ${As[s]??i.evade}장">${Ur}${As[s]??i.evade}</s><u class="hc" aria-label="카드 ${i.hand.length}장">${i.hand.length}</u>${i.men.some(r=>At[r.id])?`<i class="kb${i.gauge>=Fe.rules.power.cost?" full":""}" style="--g:${i.gauge}%" aria-label="기세 ${Math.round(i.gauge)}%"></i>`:""}</button>`).join("")}function Vl(n,e){let t=ft.pos(e),i=It.map((o,a)=>[o,a]).filter(([o])=>o===e).map(([,o])=>o),s=i.indexOf(n),r=i.length;if(r>1&&s>=0){let o=r>2?.85:.8;t.x+=r>2?s%2?o:-o:s?o:-o,t.z+=r>2?s>1?.75:-.45:s?.2:-.1}return t}function sd(n){let e=It.filter(t=>t===It[n]).length;return e>2?.66:e>1?.74:1}var Ss=()=>Promise.all(lt.map((n,e)=>{let t=Vl(e,It[e]),i=n.root.position.clone(),s=n.root.scale.x,r=sd(e);return n.front(),i.distanceTo(t)>.02||Math.abs(r-s)>.01?pe(140,o=>{n.root.position.lerpVectors(i,t,Ve.io(o)),n.root.scale.setScalar(Lt(s,r,Ve.io(o)))}):null}));async function FE(n,e){let t=e&&"attacker"in e&&e.node!==void 0?{attacker:e.attacker,node:e.node}:null;bn.active||(_e.slow=zl(id));let i=IE(n);switch(n.t){case"move":{let s=lt[n.player],r=s.root.position.clone(),o=n.dice.length>1?5:6,a=[It[n.player],...n.path];t?.attacker===n.player&&t.node!==a[a.length-1]&&a.push(t.node),Ts=120;let l=n.dice.map(c=>iy(c,o,o===5?1.5:1.3));if(l.forEach(c=>ci.add(c.mesh)),await Promise.all(l.map((c,u)=>sy(c,new C(r.x-3.6,3.2,r.z+3.2),new C(r.x+.5+u*1.9-(l.length-1)*.95,1.05,r.z+2.35+u*.2),900+u*90,{height:2.6,turns:4,onBounce:()=>Oe("bounce",{rate:.9}),onStop:()=>Oe("stop",{vol:.9})}))),n.by&&ai(i,1e3),ui(n.player,`${n.steps<0?"뒤로 ":""}<em>${Math.abs(n.steps)}</em>칸${n.dice.length>1||n.plus?` (${[...n.dice,...n.by&&n.plus?[n.steps-n.plus]:[]].join(" + ")}${n.plus?`${n.plus>0?" +":" -"} ${Math.abs(n.plus)}`:""})`:""}`),n.eye&&zr("길눈! 갈림길에서 꺾습니다",900),ft.trail(a),!Pt.whole){let c=ft.pos(a[a.length-1]),u=Math.hypot(c.x-r.x,c.z-r.z);mi((r.x+c.x)/2,(r.z+c.z)/2,Math.min(is(),Math.max(gi,(u+5)/(2*Math.tan(Zn.fov*Math.PI/360)*Math.min(Zn.aspect,1)))),300)}await Ee(560),pe(220,c=>l.forEach(u=>u.mesh.scale.setScalar(u.size*(1-c)))).then(()=>l.forEach(c=>c.mesh.removeFromParent()));for(let c of n.path){It[n.player]=c;let u=ft.pos(c);Pt.whole||mi(u.x,u.z-.4,gi,250),await s.step(u,250),ft.passed()}ft.trail([]),ft.glow([]),s.land(),await Ss();break}case"shortcut":{let s=lt[n.player];ai(i),await s.cheer(1);break}case"advance":{Oe("t1",{vol:.6}),ai(i),ui(n.player,"방어에 성공해 한 칸 전진"),It[n.player]=n.to;let s=ft.pos(n.to);Pt.whole||mi(s.x,s.z-.4,gi,300),await lt[n.player].step(s,340),await Ss(),await Ee(220);break}case"warp":{Oe("t3",{vol:.6});let s=lt[n.player],r=ft.pos(n.to);ai(i),await pe(380,o=>{let a=1-Ve.in(o);s.root.scale.setScalar(Math.max(.01,a)),s.hop(0,0,o*12)}),It[n.player]=n.to,s.root.position.copy(r),s.front(),Pt.whole||await mi(r.x,r.z,gi,380),await pe(340,o=>{s.root.scale.setScalar(Math.max(.01,Ve.back(o))),s.hop(0,0,(1-o)*8)}),s.root.scale.setScalar(1),s.rest(),await Ss();break}case"slide":await OE(n,i);break;case"clash":await GE(n);break;case"battle":await VE(n,e&&"t"in e&&e.t==="loot"?e:void 0);break;case"flip":await bn.swap(hx==="C21");break;case"void":{let s=ea;ea=null,s?.go(null),await s?.done;break}case"play":await zE(n,i);break;case"ki":zn(Fe.current),n.why==="tile"&&(Oe("t3",{vol:.4}),ai(i),await Ee(350));break;case"gain":{let s=n.why==="steal"?`${St[n.from]}에게서 한 장 가져왔습니다`:n.why==="skill"?"곳간에서 카드를 얻었습니다":"보물상자에서 카드를 얻었습니다";await Dh(n.player===0&&!sn?n.card:null,n.player,s,(n.player===0?1100:900)*zl(n.player),"카드 +1장"),zn(Fe.current);break}case"trap":{ft.sprung(n.node);let s=ft.pos(n.node);Oe(n.big?"bigdrum":"heavy",{vol:.9});for(let r of[-.6,0,.6])zt.smoke(ci,new C(s.x+r,.5,s.z+.4),n.big?2.6:1.7);n.big&&zt.burst(ci,new C(s.x,1.1,s.z+.4),2.6),ai(i,1400),await Ee(420);break}case"trade":{let[s,r]=[n.player,n.foe],[o,a]=[lt[s].root.position.clone(),lt[r].root.position.clone()];ai(i,1500),Oe("whoosh",{vol:.8}),[It[s],It[r]]=[It[r],It[s]],await pe(720,l=>{let c=Ve.io(l),u=Math.sin(l*Math.PI)*2.2;lt[s].root.position.lerpVectors(o,a,c),lt[r].root.position.lerpVectors(a,o,c),lt[s].hop(u),lt[r].hop(u*.6)});for(let l of[s,r])lt[l].rest();await Ss(),zn(Fe.current),await Jo(s,260);break}case"blank":ft.mark(n.node,"blank");break;case"loot":n.kind&&(n.kind==="evade"&&As[n.player]++,zn(Fe.current));break;case"tie":zr(`${n.score} 대 ${n.score}, 비겼어요!`),await Ee(500);break;case"evade":await HE(n);break;case"extraRoll":ai(i),ui(n.player,"한 번 더 굴립니다"),await Jo(n.player,300),n.player===0&&!sn&&await hm(!0);break;case"bounty":n.player===0&&li.bounty++,ai(i),await Ee(600);break;case"showdownWin":ai(i),It[n.player]=n.to,await lt[n.player].step(ft.pos(n.to),380),await Ss();break;case"push":{let s=lt[n.player],r=s.root.position.clone();It[n.player]=n.to;let o=Vl(n.player,n.to);s.feel("hit");let a=await BE(n.steps,s),l=Math.min(1e3,480+n.steps*45);mi(o.x,o.z,Pt.whole?is():gi,l),await pe(l,c=>{s.root.position.lerpVectors(r,o,Ve.out(c)),a(c),s.hop(Math.sin(c*Math.PI)*1.9,c*Math.PI*2*(o.x<r.x?1:-1))}),s.rest(),await s.land(),s.feel("lose"),Ee(900).then(()=>s.feel("base")),await Ss();break}case"finish":Oe("bigdrum",{flat:!0}),Oe("bigdrum",{delay:.32,flat:!0}),Oe("t5",{vol:.7,delay:.5}),zr(`${St[n.player]} 도착!`,1500),lt[n.player].feel("win"),await lt[n.player].cheer(3);break;case"roundCap":zr("시간이 다 되었습니다",1200),await Ee(900);break}}async function OE(n,e){let t=lt[n.player],i=n.steps>0,s=r=>{let o=ft.pos(r);for(let a of[-.5,.5])zt.smoke(ci,new C(o.x+a,.35,o.z+.4),i?1.3:1.8)};ai(e,1300),ui(n.player,`${i?"앞으로":"뒤로"} <em>${Math.abs(n.steps)}</em>칸 더`),Oe(i?"t3":"heavy",{vol:.6}),Ts=Math.max(Ts,150),ft.trail([n.from,...n.path]),s(n.from),i||t.feel("hit"),await Ee(520),Oe("whoosh",{vol:.5});for(let r of n.path){It[n.player]=r;let o=ft.pos(r);if(Pt.whole||mi(o.x,o.z-.4,gi,200),i)await t.step(o,170);else{let a=t.root.position.clone();await pe(260,l=>t.root.position.lerpVectors(a,o,Ve.io(l)))}ft.passed()}s(n.to),ft.trail([]),t.land(),await Ss(),i||Ee(700).then(()=>t.feel("base")),zn(Fe.current),await Ee(220)}async function BE(n,e){let t=Gl("gap",String(n),Vt),i=()=>{let r=e.root.position.clone();return r.y+=3*e.root.scale.x,r.project(Zn),[(r.x+1)/2*ir,(1-r.y)/2*ws]},s=(r,o,a)=>{t.style.transform=`translate(${r}px,${o}px) translate(-50%,-50%) scale(${a})`};return Oe("whoosh",{vol:.4}),await pe(300,r=>{let[o,a]=i(),l=Ve.io(r);s(Lt(ir/2,o,l),Lt(ws*.62,a,l)-Math.sin(r*Math.PI)*60,1.7-l*.7)}),r=>{let[o,a]=i(),l=Math.max(0,Math.ceil(n*(1-Ve.out(r))-.05));s(o,a,1),t.textContent!==String(l)&&(t.textContent=String(l)),r>=1&&t.remove()}}async function HE(n){if(n.truce){jo=[],ai({who:n.player,what:"담판",so:"싸우지 않고 비김. 아무도 밀려나지 않음"},1500),It[n.attacker]!==n.to&&(It[n.attacker]=n.to,await lt[n.attacker].step(ft.pos(n.to),340)),await Ss(),await Ee(500);return}jo=[];let e=Fe.players[n.player],t=lt[n.player],i=n.side==="a"?ln(e.men):cn(e.men),s=t.root.position.clone(),r=c=>{for(let u of[-.7,0,.7])zt.smoke(ci,new C(c.x+u,.35,c.z+.5),1.7)},o=n.player===0&&!sn,a=St[n.player],l=n.side==="d"?n.attacker:n.defender;if(As[n.player]--,zn(id),Vt.querySelector(`.chip[data-i="${n.player}"] .tks`)?.classList.add("used"),cx([[n.player,"삼십육계 -1"]]),ui(n.player,'<strong class="pn">삼십육계</strong>'),await _y(n.player,"삼십육계 사용!",o?"내가 싸움을 피합니다":`${a}(${i.name})${Fl(a).slice(a.length)} 싸움을 피합니다`,`남은 ${As[n.player]}장`,1100*zl(n.player)),ui(n.player,n.side==="d"?`${Fl(St[l])} 지나갑니다`:`${St[l]} 앞에서 멈춥니다`),Oe("whoosh",{vol:.7}),Ts=Math.max(Ts,150),r(s),await pe(240,c=>{t.root.position.set(s.x+1.15*Ve.out(c),s.y,s.z-.75*Ve.out(c)),t.hop(Math.sin(c*Math.PI)*.4)}),n.side==="d"){let c=lt[n.attacker];It[n.attacker]=n.node,await c.step(ft.pos(n.node),260),r(c.root.position);for(let u of n.path){It[n.attacker]=u;let d=ft.pos(u);Pt.whole||mi(d.x,d.z-.4,gi,260),await c.step(d,260)}}else{let c=ft.pos(n.node);await Ee(260),r(c),It[n.player]=n.to,await Ee(260)}t.rest(),await Ss(),await Ee(260)}var hx="";async function zE(n,e){let t=n.player===0&&!sn,i=n.skill??n.card,s=n.foe!==void 0?` → ${St[n.foe]}`:"";hx=i,n.when==="battle"&&jo.push({player:n.player,id:i,name:n.name,hide:!!n.secret&&!t}),zn(Fe.current);let r=_e.skip;if(_e.skip=!1,n.skill?await Vp(ns.get(n.skill),n.player):t?Oe("card",{vol:.8}):await Dh(n.secret?null:n.name,n.player,n.secret?"숨긴 카드 사용!":`${n.name} 사용!${s}`,1100*zl(n.player),e?.so),_e.skip=r,n.when!=="move")return;ui(n.player,`<strong class="pn">${n.name}</strong>${s}`);let o=At[i]?.id,a=It[n.player];if((i==="화친 서찰"||o==="C13")&&(As[n.player]++,zn(id)),(t||n.skill)&&ai(e,1200),i==="함정"||o==="C11")n.player===0&&ft.mark(a,o?"blast":"trap"),zt.smoke(ci,ft.pos(a).setY(.5),1.8);else if(n.foe!==void 0&&(i==="진흙탕"||o==="C31")){let l=lt[n.foe].root.position;for(let c of[-.6,.6])zt.smoke(ci,new C(l.x+c,.4,l.z+.5),1.7)}else n.skill||lt[n.player].cheer(1);await Ee(Pe.tempo==="fast"?250:480)}async function GE(n){let e={...n,t:"battle"};n.cause==="advance"&&!n.again&&(zr("앞에 적이! 연전!"),ui(n.attacker,"방어에 성공해 전진하다 다시 전투"),await Ee(320)),It[n.attacker]!==n.node&&(It[n.attacker]=n.node,await lt[n.attacker].step(ft.pos(n.node),380));let t=ft.pos(n.node);await mi(t.x,t.z-.3,Pt.whole?is()*.75:17,240);let i=Kf(e,Fe.players.map(d=>d.men),lx),s=jo.map(d=>({...d,side:d.player===n.attacker?"a":"d"}));jo=[],Vt.classList.add("hide");let r,o,a,l=new Promise(d=>{r=d}),c=new Promise((d,h)=>{o=d,a=h}),u=bn.play(e,Fe.players.map(d=>d.men),{cut:i,close:n.left<=5,quick:Pe.tempo==="fast",hand:sn?null:n.attacker===0?"a":n.defender===0?"d":null,push:"",plays:s,gate:()=>(o(),l)}).finally(()=>Vt.classList.remove("hide"));u.catch(a),ea={go:r,done:u},await c}async function VE(n,e){let t=e?.kind;li.battles++,DE(n);let i=n.result.rolls[n.result.rolls.length-1],s=n.result.attackerWins,r=s?n.attacker:n.defender,[o,a]=s?[i.a,i.d]:[i.d,i.a];if((n.attacker===0||n.defender===0)&&(li.myBattles++,r===0)){let l=Fe.players[0].men,c=s?"a":"d",u=s?ln(l):cn(l),d=Fe.board.cells.get(n.node);lm.push({side:c,lead:u.id,dice:s?u.atk:u.def,place:d?.name||d?.place||""}),li.myWins++,o.roll.sum<a.roll.sum&&li.comeback++}{let l=ea,c=Fe.rules,u=n.cells??n.result.diff,d=St[s?n.defender:n.attacker],h=!c.pushCap&&u>=c.resetAt;ea=null,l.go({attackerWins:s,loot:t,...e?.card?{card:e.card}:{},...n.grudge?{grudge:!0}:{},push:n.grudge?`둘 다 ${u}칸 밀려나요`:`${d} ${h?"출발점으로!":n.cells?`방패막이로 ${u}칸만 밀려나요`:`${u}칸 밀려나요`}`}),await l.done}}function am(){Yh(),Ml(!1),pn++,ta=!1,Hn("home")}async function WE(){let n=Fe.winner,e=(_e.now-li.start)/60;if(jh.push({map:sr[Gr].id,winner:n,by:Fe.endedBy,rounds:Fe.round,battles:li.battles,min:e}),Zo&&(Pe.plays++,qt()),Vr)return;await Ee(700),Yh(),n===0||sn?Ii("victory"):(Ii("home"),Oe("gong",{vol:.8,flat:!0})),Zo&&Oe("coin",{delay:.6}),Vt.remove();let t=sn?n:0,i=Fe.players[t].men,s=[...Ko].filter(([,u])=>u.player===0),r=n===t,o=Zo&&!sn?ri.result({win:n===0,map:sr[Gr].id.replace(/_v\d+$/,""),men:i.map(u=>({id:u.id,nation:u.nation})),wins:lm,points:Object.fromEntries(s.map(([u,d])=>[u,d.points])),turned:Object.fromEntries(s.map(([u,d])=>[u,d.turned])),behind:ed}):{rows:[],next:null},a=[["전투",`${li.myBattles}전 ${li.myWins}승${li.comeback?` · 역전 ${li.comeback}번`:""}`],...o.rows],l=Gl("end",`<div class="fin"><div class="fin-m">${i.map(u=>Bn(u.id)).join("")}</div><h1>${r?"이기다":"지다"}</h1><p>${r?`${i.map(u=>u.name).join(" · ")}`:`${St[n]}${Fl(St[n]).slice(St[n].length)} 먼저 도착했어요. 진 날도 그대로 적어 둡니다.`}</p><i class="brush-l"></i>${a.map(([u,d],h)=>`<div class="row" style="--i:${h}"><span>${u}</span><b>${d}</b></div>`).join("")}${Ko.size?`<p class="e-wit">${cy(ly(Ko.values()))}</p>`:""}</div><div class="ft">${o.next?`<button class="btn next">${o.next.t}</button><div class="g-two"><button class="btn sm home">홈으로</button><button class="btn sm again">한 판 더</button></div>`:'<button class="btn home">홈으로</button><button class="btn sm again">한 판 더</button>'}</div>`,Es);l.querySelector(".again").onclick=()=>{er(()=>{ia()})},l.querySelector(".home").onclick=()=>{er(am)};let c=l.querySelector(".next");c&&(c.onclick=async()=>{c.disabled=!0,await o.next.open(),l.isConnected&&am()})}async function $E(n,e,t=1,i,s=!1,r={}){let o=[n,e].map(f=>f.map(p=>ns.get(p))),a=dl.p047.rules.combat,l=f=>Wg(o[0],o[1],r.terrain??0,r.token??0,r.token??0,a,Un(f),fi(o[0],"a",{fort:!1,sea:!1},dl.p047.rules.partner),fi(o[1],"d",{fort:!1,sea:!1},dl.p047.rules.partner)),c=l(t),u=()=>{let f=c.rolls[c.rolls.length-1];return c.attackerWins?Rh(f.a,f.d):Rh(f.d,f.a)};if(i!==void 0)for(;c.rolls.length>1||u()!==i||i&&!c.attackerWins||r.win&&c.attackerWins!==(r.win==="a");)c=l(++t);let d={t:"battle",attacker:0,defender:1,node:0,terrain:r.terrain??0,result:c,chain:r.chain??1,left:r.left??20},h=s?Kf({...d,cause:"showdown"},o,hh()):null;return Vt?.classList.add("hide"),ta=!0,bn.init(ts,!Vr),await bn.play(d,o,{cut:h,push:`${c.diff}칸 밀려나요`,close:!1,loot:r.loot,hand:r.hand??null,quick:r.quick??!1,full:r.full}),Vt?.classList.remove("hide"),{seed:t,times:bn.times.at(-1)}}async function XE(n,e,t,i,s=1,r,o={}){Es.onclick=null;let a=++pn;await Ee(50),Gr=sr.findIndex(p=>p.id===n),nr=i?.[0]??["C21","C30","C11"],ia(s),await Ee(30);let l=Fe;pn=a+2,i&&i.forEach((p,y)=>{l.players[y].men=p.map(m=>ns.get(m))}),lt.forEach(p=>p.dispose()),lt=l.players.map(p=>new Oo(p.men,1.85,en[p.index],.38)),lt.forEach(p=>ci.add(p.root)),e.forEach((p,y)=>{p&&l.place(y,p[0],p[1])}),It=l.players.map(p=>l.nodeOf(p)),lt.forEach((p,y)=>{p.root.position.copy(Vl(y,It[y])),p.root.scale.setScalar(sd(y))});let c=Un(s),u=[...t];l.setRng({next:()=>c.next(),state:()=>0,die:p=>Math.min(p,u.shift()??c.die(p)),int:p=>Math.min(p-1,u.shift()??c.int(p))}),l.order.splice(0,4,0,1,2,3),l.players.forEach((p,y)=>{p.hand=[...o.hand?.[y]??[]],p.cards=p.hand.length,p.gauge=o.gauge?.[y]??0}),zn(0),Pt.whole=!1,await Jo(0,400),ft.glow(l.shortcutsAhead(l.players[0])),ui(0,"내 차례입니다"),await Ee(o.idle?300:900);let d=[...o.plan??[]],f=await cm(Xt,pn,p=>{if(!("kind"in p))return r?.(p)??!1;let y=d.findIndex(m=>m.when===p.when&&m.player===p.player);return y>=0?d.splice(y,1)[0].use:p.when==="move"?{roll:Xt}:null});return zn(0),ft.glow(l.shortcutsAhead(l.players[0])),await Ee(700),f.map(p=>p.t)}async function qE(n,e,t,i=1){Es.onclick=null;let s=++pn;await Ee(50),Gr=sr.findIndex(a=>a.id===n),nr=t?.[0]??["C21","C30","C11"],ia(i),await Ee(30);let r=Fe;pn=s+2,t&&t.forEach((a,l)=>{r.players[l].men=a.map(c=>ns.get(c))}),lt.forEach(a=>a.dispose()),lt=r.players.map(a=>new Oo(a.men,1.85,en[a.index],.38)),lt.forEach(a=>ci.add(a.root)),e.forEach((a,l)=>{a&&r.place(l,a[0],a[1])}),It=r.players.map(a=>r.nodeOf(a)),lt.forEach((a,l)=>{a.root.position.copy(Vl(l,It[l])),a.root.scale.setScalar(sd(l))}),r.order.splice(0,4,0,1,2,3),zn(0),Pt.whole=!1,await Jo(0,400),ft.glow(r.shortcutsAhead(r.players[0])),ui(0,"내 차례입니다");let o=await hm();return Qo?.close(),Object.assign(window,{__zone:o}),o!==Xt&&ui(0,qp(o,um(0),r.rules.gauge)),await cm(o,pn,a=>"kind"in a&&a.when==="move"?{roll:o}:void 0),zn(0),o}window.__demo={game:()=>Fe,cinePerf:Ih,cinema:Cl,warm:Rl,byId:ns,aim47b:qE,where:n=>{let e=lt[n].root.position.clone();return e.y+=1.1*lt[n].root.scale.x,e.project(Zn),[(e.x+1)/2*ir,(1-e.y)/2*ws]},scene47:XE,stat:Jh,results:jh,clock:_e,times:bn.times,stage:bn,askEvade:ux,askPlay:Wp,skillCut:Vp,cardShow:Dh,cardEl:ki,bout:$E,run:async(n,e)=>(Gr=sr.findIndex(t=>t.id===n),nr=fl(Hl,new Set,Un(e)).map(t=>t.id),await ia(e),jh[jh.length-1]),view:Pt,tally:li,look:Pn};for(let n of['40px "Demo Brush"','20px "Demo Body"','40px "East Sea Dokdo"','700 20px "Gowun Batang"'])document.fonts?.load(n,"가").catch(()=>{});Wy({men:Hl,byId:ns,maps:sr.map((n,e)=>({name:sx(n),note:ME[e],cells:n.cells.length,art:`assets/board/${Ol.id}/g_${n.id.replace(/_v\d+$/,"")}.webp`,svg:wE(n)})),start:(n,e)=>{Gr=n,nr=e,Zo=!0,ia()},random:n=>fl(n,new Set,Un(Date.now()>>>0)).map(e=>e.id)});var om=Ut.get("screen");sn&&!Vr?(Nl(),ia()):om&&["home","draw","card","shop","game","party","mail","diary","bond"].includes(om)?Hn(om):rm();Ut.has("cinetest")&&(Es.onclick=null,Es.innerHTML='<button class="btn big" style="margin:40vh auto 0;display:block">컷신 재기</button>',Es.querySelector("button").onclick=async()=>{for(let n of Vo)await Rl(n,"short"),await Cl(document.body,ns.get(n),"short",At[n].name);js("컷신 재기",`<table class="od"><tr><th>위인</th><th>평균</th><th>느린 5%</th><th>해상도</th></tr>${Ih.map(n=>`<tr><td>${ns.get(n.id).name}</td><td>${n.fps}</td><td>${n.low}</td><td>${Math.round(n.q*100)}%</td></tr>`).join("")}</table>`)});})();
