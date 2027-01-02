(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Qo="188",Gu=0,Bl=1,Vu=2,Hr=1,_d=2,Us=3,Li=0,cn=1,St=2,ds=0,Bs=1,kl=2,zl=3,Hl=4,Wu=5,rs=100,Xu=101,Yu=102,$u=103,qu=104,Ku=200,Ju=201,Zu=202,Qu=203,xd=204,vd=205,ju=206,eh=207,th=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,ao=0,oo=1,lo=2,Ws=3,co=4,uo=5,ho=6,fo=7,jo=0,lh=1,ch=2,ei=0,Sd=1,Md=2,yd=3,el=4,bd=5,Ed=6,Td=7,wd=300,xi=301,Ii=302,Gr=303,Vr=304,hs=1e3,Qn=1001,po=1002,Nt=1003,xa=1004,Gl=1005,Ut=1006,dh=1007,fn=1008,_n=1009,Ad=1010,Rd=1011,Xs=1012,tl=1013,kn=1014,Mn=1015,zn=1016,nl=1017,il=1018,fs=1020,Cd=35902,Pd=35899,Ld=1021,Id=1022,Fn=1023,ii=1026,Jn=1027,sl=1028,rl=1029,Di=1030,al=1031,ol=1033,Wr=33776,Xr=33777,Yr=33778,$r=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,So=37492,Mo=37496,yo=37488,bo=37489,Qr=37490,Eo=37491,To=37808,wo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Lo=37814,Io=37815,Do=37816,No=37817,Uo=37818,Oo=37819,Fo=37820,Bo=37821,ko=36492,zo=36494,Ho=36495,Go=36283,Vo=36284,jr=36285,Wo=36286,uh=3200,ea=0,hh=1,mi="",Pt="srgb",ta="srgb-linear",na="linear",bt="srgb",va=7680,fh=519,ph=512,mh=513,gh=514,Dd=515,_h=516,xh=517,Nd=518,Ud=519,Od=35044,rr=35048,Vl="300 es",Pn=2e3,Ys=2001;function vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){const i=$s("canvas");return i.style.display="block",i}const Wl={};function ia(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function jn(...i){const e=i.join(" ");e in Wl||(Wl[e]=!0,je(...i))}function Mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const yh={[ao]:ao,[lo]:ho,[co]:co,[Ws]:uo,[oo]:oo,[ho]:lo,[fo]:fo,[uo]:Ws};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const ks=Math.PI/180,qs=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function bh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Eh(i,e,t){return i!==e?(t-i)/(e-i):0}function zs(i,e,t){return(1-t)*i+t*e}function Th(i,e,t,n){return zs(i,e,1-Math.exp(-t*n))}function wh(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function Ah(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ch(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ph(i,e){return i+Math.random()*(e-i)}function Lh(i){return i*(.5-Math.random())}function Ih(i){i!==void 0&&(Xl=i);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dh(i){return i*ks}function Nh(i){return i*qs}function Uh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Oh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*_,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*_,o*c);break;case"ZYZ":i.set(l*_,l*p,o*d,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function da(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=da(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=da(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ar={DEG2RAD:ks,RAD2DEG:qs,generateUUID:ai,clamp:dt,euclideanModulo:ll,mapLinear:bh,inverseLerp:Eh,lerp:zs,damp:Th,pingpong:wh,smoothstep:Ah,smootherstep:Rh,randInt:Ch,randFloat:Ph,randFloatSpread:Lh,seededRandom:Ih,degToRad:Dh,radToDeg:Nh,isPowerOfTwo:Uh,ceilPowerOfTwo:Oh,floorPowerOfTwo:sa,setQuaternionFromProperEuler:Fh,normalize:dl,denormalize:cl};class me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _s{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==p||d!==_){let g=l*h+c*p+d*_+u*x;g<0&&(h=-h,p=-p,_=-_,x=-x,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+h*o,c=c*m+p*o,d=d*m+_*o,u=u*m+x*o}else{l=l*m+h*o,c=c*m+p*o,d=d*m+_*o,u=u*m+x*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+d*u+l*p-c*h,e[t+1]=l*_+d*h+c*u-o*p,e[t+2]=c*_+d*p+o*h-l*u,e[t+3]=d*_-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*_,this._y=c*p*u-h*d*_,this._z=c*d*_+h*p*u,this._w=c*d*u-h*p*_;break;case"YXZ":this._x=h*d*u+c*p*_,this._y=c*p*u-h*d*_,this._z=c*d*_-h*p*u,this._w=c*d*u+h*p*_;break;case"ZXY":this._x=h*d*u-c*p*_,this._y=c*p*u+h*d*_,this._z=c*d*_+h*p*u,this._w=c*d*u-h*p*_;break;case"ZYX":this._x=h*d*u-c*p*_,this._y=c*p*u+h*d*_,this._z=c*d*_-h*p*u,this._w=c*d*u+h*p*_;break;case"YZX":this._x=h*d*u+c*p*_,this._y=c*p*u+h*d*_,this._z=c*d*_-h*p*u,this._w=c*d*u-h*p*_;break;case"XZY":this._x=h*d*u-c*p*_,this._y=c*p*u-h*d*_,this._z=c*d*_+h*p*u,this._w=c*d*u+h*p*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new N,Yl=new _s;class it{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],_=n[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],w=s[2],E=s[5],f=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*y+l*E,r[6]=a*m+o*M+l*f,r[1]=c*x+d*v+u*w,r[4]=c*g+d*y+u*E,r[7]=c*m+d*M+u*f,r[2]=h*x+p*v+_*w,r[5]=h*g+p*y+_*E,r[8]=h*m+p*M+_*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,_=t*u+n*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new it,$l=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bh(){const i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:e,whitePoint:n,transfer:na,toXYZ:$l,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:$l,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const pt=Bh();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class kh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=$s("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zh=0;class ul{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ya(s[a].image)):r.push(ya(s[a]))}else r=ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Hh=0;const ba=new N;class Kt extends Oi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Qn,s=Qn,r=Ut,a=fn,o=Fn,l=_n,c=Kt.DEFAULT_ANISOTROPY,d=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=ai(),this.name="",this.source=new ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=wd;Kt.DEFAULT_ANISOTROPY=1;class Lt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=dt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,w=(m+1)/2,E=(d+h)/4,f=(u+x)/4,S=(_+g)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=f/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(u-x)/v,this.z=(h-d)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gh extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ul(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Gh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bd extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Et{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,h,p,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,p,_,x,g)}set(e,t,n,s,r,a,o,l,c,d,u,h,p,_,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*u,_=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,_=c*d,x=c*u;t[0]=h+x*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-_,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,_=c*d,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*d,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,_=o*d,x=o*u;t[0]=l*d,t[4]=_*c-p,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=_*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+_,t[10]=h-x*u}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=a*d,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wh,e,Xh)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),di.crossVectors(n,pn),di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),di.crossVectors(n,pn)),di.normalize(),or.crossVectors(pn,di),s[0]=di.x,s[4]=or.x,s[8]=pn.x,s[1]=di.y,s[5]=or.y,s[9]=pn.y,s[2]=di.z,s[6]=or.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],_=n[2],x=n[6],g=n[10],m=n[14],v=n[3],y=n[7],M=n[11],w=n[15],E=s[0],f=s[4],S=s[8],R=s[12],A=s[1],D=s[5],k=s[9],L=s[13],U=s[2],z=s[6],Y=s[10],H=s[14],X=s[3],F=s[7],O=s[11],j=s[15];return r[0]=a*E+o*A+l*U+c*X,r[4]=a*f+o*D+l*z+c*F,r[8]=a*S+o*k+l*Y+c*O,r[12]=a*R+o*L+l*H+c*j,r[1]=d*E+u*A+h*U+p*X,r[5]=d*f+u*D+h*z+p*F,r[9]=d*S+u*k+h*Y+p*O,r[13]=d*R+u*L+h*H+p*j,r[2]=_*E+x*A+g*U+m*X,r[6]=_*f+x*D+g*z+m*F,r[10]=_*S+x*k+g*Y+m*O,r[14]=_*R+x*L+g*H+m*j,r[3]=v*E+y*A+M*U+w*X,r[7]=v*f+y*D+M*z+w*F,r[11]=v*S+y*k+M*Y+w*O,r[15]=v*R+y*L+M*H+w*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],_=e[3],x=e[7],g=e[11],m=e[15],v=l*p-c*h,y=o*p-c*u,M=o*h-l*u,w=a*p-c*d,E=a*h-l*d,f=a*u-o*d;return t*(x*v-g*y+m*M)-n*(_*v-g*w+m*E)+s*(_*y-x*w+m*f)-r*(_*M-x*E+g*f)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],_=e[12],x=e[13],g=e[14],m=e[15],v=t*o-n*a,y=t*l-s*a,M=t*c-r*a,w=n*l-s*o,E=n*c-r*o,f=s*c-r*l,S=d*x-u*_,R=d*g-h*_,A=d*m-p*_,D=u*g-h*x,k=u*m-p*x,L=h*m-p*g,U=v*L-y*k+M*D+w*A-E*R+f*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=(o*L-l*k+c*D)*z,e[1]=(s*k-n*L-r*D)*z,e[2]=(x*f-g*E+m*w)*z,e[3]=(h*E-u*f-p*w)*z,e[4]=(l*A-a*L-c*R)*z,e[5]=(t*L-s*A+r*R)*z,e[6]=(g*M-_*f-m*y)*z,e[7]=(d*f-h*M+p*y)*z,e[8]=(a*k-o*A+c*S)*z,e[9]=(n*A-t*k-r*S)*z,e[10]=(_*E-x*M+m*v)*z,e[11]=(u*M-d*E-p*v)*z,e[12]=(o*R-a*D-l*S)*z,e[13]=(t*D-n*R+s*S)*z,e[14]=(x*y-_*w-g*v)*z,e[15]=(d*w-u*y+h*v)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,_=r*u,x=a*d,g=a*u,m=o*u,v=l*c,y=l*d,M=l*u,w=n.x,E=n.y,f=n.z;return s[0]=(1-(x+m))*w,s[1]=(p+M)*w,s[2]=(_-y)*w,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(h+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(_+y)*f,s[9]=(g-v)*f,s[10]=(1-(h+x))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const c=1/a,d=1/o,u=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=d,Tn.elements[5]*=d,Tn.elements[6]*=d,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Pn,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let _,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===Pn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ys)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===Pn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ys)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new N,Tn=new Et,Wh=new N(0,0,0),Xh=new N(1,1,1),di=new N,or=new N,pn=new N,Kl=new Et,Jl=new _s;class si{constructor(e=0,t=0,n=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yh=0;const Zl=new N,Hi=new _s,Gn=new Et,lr=new N,ys=new N,$h=new N,qh=new _s,Ql=new N(1,0,0),jl=new N(0,1,0),ec=new N(0,0,1),tc={type:"added"},Kh={type:"removed"},Gi={type:"childadded",child:null},Ea={type:"childremoved",child:null};let Ta=!0,wa=!0;class Wt extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new N,t=new si,n=new _s,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new it}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Ta,this.matrixWorldAutoUpdate=wa,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ys,lr,this.up):Gn.lookAt(lr,ys,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,$h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ta}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ta=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wa=e}}Wt.DEFAULT_UP=new N(0,1,0);class st extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jh={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Ra(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=ll(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ra(a,r,e+1/3),this.g=Ra(a,r,e),this.b=Ra(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return pt.workingToColorSpace(jt.copy(this),e),Math.round(dt(jt.r*255,0,255))*65536+Math.round(dt(jt.g*255,0,255))*256+Math.round(dt(jt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Pt){pt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(bi),wn.s===0&&(wn.h=bi.h),bi.s===0&&(bi.h=wn.h);const n=zs(wn.h,bi.h,t),s=zs(wn.s,bi.s,t),r=zs(wn.l,bi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new rt;rt.NAMES=kd;class fl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zd extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new N,Vn=new N,Ca=new N,Wn=new N,Vi=new N,Wi=new N,nc=new N,Pa=new N,La=new N,Ia=new N,Da=new Lt,Na=new Lt,Ua=new Lt;class Zn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Vn.subVectors(n,t),Ca.subVectors(e,t);const a=An.dot(An),o=An.dot(Vn),l=An.dot(Ca),c=Vn.dot(Vn),d=Vn.dot(Ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,_=(a*d-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Da.setScalar(0),Na.setScalar(0),Ua.setScalar(0),Da.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,n),Ua.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Ua,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Vn.subVectors(e,t),An.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),An.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Zn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,n),Wi.subVectors(r,n),Pa.subVectors(e,n);const l=Vi.dot(Pa),c=Wi.dot(Pa);if(l<=0&&c<=0)return t.copy(n);La.subVectors(e,s);const d=Vi.dot(La),u=Wi.dot(La);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Vi,a);Ia.subVectors(e,r);const p=Vi.dot(Ia),_=Wi.dot(Ia);if(_>=0&&p<=_)return t.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Wi,o);const g=d*_-p*u;if(g<=0&&u-d>=0&&p-_>=0)return nc.subVectors(r,s),o=(u-d)/(u-d+(p-_)),t.copy(s).addScaledVector(nc,o);const m=1/(g+x+h);return a=x*m,o=h*m,t.copy(n).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bs),dr.subVectors(this.max,bs),Xi.subVectors(e.a,bs),Yi.subVectors(e.b,bs),$i.subVectors(e.c,bs),!Oa(Zh,Xi,Yi,$i,dr)))return!1;ui.subVectors(Yi,Xi),hi.subVectors($i,Yi),Ei.subVectors(Xi,$i);let t=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-Ei.z,Ei.y,ui.z,0,-ui.x,hi.z,0,-hi.x,Ei.z,0,-Ei.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-Ei.y,Ei.x,0];return Oa(t,Xi,Yi,$i,dr)?(ur.crossVectors(ui,hi),t=[ur.x,ur.y,ur.z],Oa(t,Xi,Yi,$i,dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new N,new N,new N,new N,new N,new N,new N,new N],Rn=new N,cr=new Fi,Xi=new N,Yi=new N,$i=new N,ui=new N,hi=new N,Ei=new N,bs=new N,dr=new N,ur=new N,Ti=new N,Zh=[1,0,0,0,1,0,0,0,1];function Oa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),d=n.dot(Ti);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const zt=new N,hr=new me;let Qh=0;class ni extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Od,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?da(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dl(e,this.array)}}class Hd extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gd extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const jh=new Fi,Es=new N,Fa=new N;class tr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Fa)),this.expandByPoint(Es.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ef=0;const vn=new Et,Ba=new Wt,qi=new N,mn=new Fi,Ts=new Fi,In=new N,fr=new N,pr=new N;class sn extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vh(e)?Gd:Hd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,mn.min),pr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(fr),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(fr.addVectors(mn.min,Ts.min),pr.addVectors(mn.max,Ts.max),mn.expandByPoint(fr),mn.expandByPoint(pr)):(mn.expandByPoint(Ts.min),mn.expandByPoint(Ts.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)In.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),In.add(qi)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const d=new N,u=new N,h=new N,p=new me,_=new me,x=new me,g=new N,m=new N;function v(R,A,D){c[R]=c[A]=c[D]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,D),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(d),h.sub(d),_.sub(p),x.sub(p);const k=1/(_.x*x.y-x.x*_.y);isFinite(k)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(k),m.copy(h).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(k),o[R].add(g),o[A].add(g),o[D].add(g),l[R].add(m),l[A].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const D=y[R],k=D.start,L=D.count;for(let U=k,z=Math.min(e.count,k+L);U<z;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new N,w=new N,E=new N,f=new N;function S(R){E.fromBufferAttribute(s,R),f.copy(E);const A=o[R];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),w.crossVectors(f,A);const k=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,u=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let m=0;m<d;m++)h[_++]=c[p++]}return new ni(h,d,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Od,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ic(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new N;class ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?da(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dl(e,this.data.array)}}const ka=new N,nf=new N,sf=new it;class pi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ka.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ka),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sf.getNormalMatrix(e),s=this.coplanarPoint(ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rf=0;class Bi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Bs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=vd,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vd extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ki;const ws=new N,Ji=new N,Zi=new N,Qi=new me,As=new me,Wd=new Et,mr=new N,Rs=new N,gr=new N,sc=new me,za=new me,rc=new me;class af extends Wt{constructor(e=new Vd){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tf(t,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new ra(n,3,0,!1)),Ki.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Ki,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;_r(mr.set(-.5,-.5,0),Zi,a,Ji,s,r),_r(Rs.set(.5,-.5,0),Zi,a,Ji,s,r),_r(gr.set(.5,.5,0),Zi,a,Ji,s,r),sc.set(0,0),za.set(1,0),rc.set(1,1);let o=e.ray.intersectTriangle(mr,Rs,gr,!1,ws);if(o===null&&(_r(Rs.set(-.5,.5,0),Zi,a,Ji,s,r),za.set(0,1),o=e.ray.intersectTriangle(mr,gr,Rs,!1,ws),o===null))return;const l=e.ray.origin.distanceTo(ws);l<e.near||l>e.far||t.push({distance:l,point:ws.clone(),uv:Zn.getInterpolation(ws,mr,Rs,gr,sc,za,rc,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function _r(i,e,t,n,s,r){Qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(As.x=r*Qi.x-s*Qi.y,As.y=s*Qi.x+r*Qi.y):As.copy(Qi),i.copy(e),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Wd)}const Yn=new N,Ha=new N,xr=new N,vr=new N;class Xd{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ha.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(xr),o=vr.dot(this.direction),l=-vr.dot(xr),c=vr.lengthSq(),d=Math.abs(1-a*a);let u,h,p,_;if(d>0)if(u=a*l-o,h=a*o-l,_=r*d,u>=0)if(h>=-_)if(h<=_){const x=1/d;u*=x,h*=x,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ha).addScaledVector(xr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,_=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(d);let f,S,R,A,D,k,L,U,z,Y,H,X;if(M>=w&&M>=E?(R=l,k=u,z=_,X=m,l>=0?(f=c,S=d,A=h,D=p,L=x,U=g,Y=v,H=y):(f=d,S=c,A=p,D=h,L=g,U=x,Y=y,H=v)):w>=E?(R=c,k=h,z=x,X=v,c>=0?(f=d,S=l,A=p,D=u,L=g,U=_,Y=y,H=m):(f=l,S=d,A=u,D=p,L=_,U=g,Y=m,H=y)):(R=d,k=p,z=g,X=y,d>=0?(f=l,S=c,A=u,D=h,L=_,U=x,Y=m,H=v):(f=c,S=l,A=h,D=u,L=x,U=_,Y=v,H=m)),R===0)return null;const F=f/R,O=S/R,j=1/R,re=A-F*k,Ue=D-O*k,q=L-F*z,ge=U-O*z,Ne=Y-F*X,We=H-O*X,xe=Ne*ge-We*q,se=re*We-Ue*Ne,ue=q*Ue-ge*re;if(s){if(xe<0||se<0||ue<0)return null}else if((xe<0||se<0||ue<0)&&(xe>0||se>0||ue>0))return null;const Ie=xe+se+ue;if(Ie===0)return null;const Ye=j*(xe*k+se*z+ue*X);return(Ie>0?Ye<0:Ye>0)?null:this.at(Ye/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ac=new Et,wi=new Xd,Sr=new tr,oc=new N,Mr=new N,yr=new N,br=new N,lc=new N,cc=new N,dc=new N,Er=new me,Tr=new me,wr=new me,Ga=new Lt,Ar=new Lt,uc=new N,Rr=new N;class te extends Wt{constructor(e=new sn,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Ar.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Ga.fromBufferAttribute(a[c],t),o?Ar.addScaledVector(Ga,u):Ar.addScaledVector(Ga.sub(n),u))}n.add(Ar)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Sr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Sr,oc)===null||wi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),wi.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=y;M<w;M+=3){const E=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=Cr(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const v=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Cr(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=y;M<w;M+=3){const E=M,f=M+1,S=M+2;s=Cr(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const v=g,y=g+1,M=g+2;s=Cr(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function of(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:i}}function Cr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Mr),i.getVertexAttribute("position",l,yr),i.getVertexAttribute("position",c,br);const d=of(i,e,t,n,Mr,yr,br,uc);if(d){const u=new N;Zn.getBarycoord(uc,Mr,yr,br,u),s&&(i.getVertexAttribute("uv",o,Er),i.getVertexAttribute("uv",l,Tr),i.getVertexAttribute("uv",c,wr),d.uv=new me().addScaledVector(Er,u.x).addScaledVector(Tr,u.y).addScaledVector(wr,u.z)),r&&(i.getVertexAttribute("uv1",o,Er),i.getVertexAttribute("uv1",l,Tr),i.getVertexAttribute("uv1",c,wr),d.uv1=new me().addScaledVector(Er,u.x).addScaledVector(Tr,u.y).addScaledVector(wr,u.z)),a&&(i.getVertexAttribute("normal",o,lc),i.getVertexAttribute("normal",l,cc),i.getVertexAttribute("normal",c,dc),d.normal=new N().addScaledVector(lc,u.x).addScaledVector(cc,u.y).addScaledVector(dc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};Zn.getNormal(Mr,yr,br,h.normal),d.face=h,d.barycoord=u}return d}class Yd extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,d=Nt,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hc extends ni{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new Et,fc=new Et,Pr=[],pc=new Fi,lf=new Et,Cs=new te,Ps=new tr;class gi extends te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),pc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Ps.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),fc.multiplyMatrices(n,ji),Cs.matrixWorld=fc,Cs.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=r,l.object=this,t.push(l)}Pr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yd(new Float32Array(s*this.count),s,this.count,sl,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ai=new tr,cf=new me(.5,.5),Lr=new N;class Ks{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],_=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-d,m-_,w-v).normalize(),s[1].setComponents(c+a,p+d,m+_,w+v).normalize(),s[2].setComponents(c+o,p+u,m+x,w+y).normalize(),s[3].setComponents(c-o,p-u,m-x,w-y).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,p-h,m-g,w-M).normalize();else if(s[4].setComponents(c-l,p-h,m-g,w-M).normalize(),t===Pn)s[5].setComponents(c+l,p+h,m+g,w+M).normalize();else if(t===Ys)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=cf.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new Et;class pl{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new pl().copy(this)}}class $d extends Kt{constructor(e=[],t=xi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oi extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends Kt{constructor(e,t,n=kn,s,r,a,o=Nt,l=Nt,c,d=ii,u=1){if(d!==ii&&d!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ul(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qd extends ps{constructor(e,t=kn,n=xi,s,r,a=Nt,o=Nt,l,c=ii){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kd extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ct extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(u,2));function _(x,g,m,v,y,M,w,E,f,S,R){const A=M/f,D=w/S,k=M/2,L=w/2,U=E/2,z=f+1,Y=S+1;let H=0,X=0;const F=new N;for(let O=0;O<Y;O++){const j=O*D-L;for(let re=0;re<z;re++){const Ue=re*A-k;F[x]=Ue*v,F[g]=j*y,F[m]=U,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=E>0?1:-1,d.push(F.x,F.y,F.z),u.push(re/f),u.push(1-O/S),H+=1}}for(let O=0;O<S;O++)for(let j=0;j<f;j++){const re=h+j+z*O,Ue=h+j+z*(O+1),q=h+(j+1)+z*(O+1),ge=h+(j+1)+z*O;l.push(re,Ue,ge),l.push(Ue,q,ge),X+=6}o.addGroup(p,X,R),p+=X,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ua extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,_=n*2+r,x=s+1,g=new N,m=new N;for(let v=0;v<=_;v++){let y=0,M=0,w=0,E=0;if(v<=n){const R=v/n,A=R*Math.PI/2;M=-d-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),y=R*u}else if(v<=n+r){const R=(v-n)/r;M=-d+R*t,w=e,E=0,y=u+R*h}else{const R=(v-n-r)/n,A=R*Math.PI/2;M=d+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),y=u+h+R*u}const f=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=-.5/s:v===_&&(S=.5/s);for(let R=0;R<=s;R++){const A=R/s,D=A*Math.PI*2,k=Math.sin(D),L=Math.cos(D);m.x=-w*L,m.y=M,m.z=w*k,o.push(m.x,m.y,m.z),g.set(-w*L,E,w*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,f)}if(v>0){const R=(v-1)*x;for(let A=0;A<s;A++){const D=R+A,k=R+A+1,L=v*x+A,U=v*x+A+1;a.push(D,k,L),a.push(k,U,L)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ot extends sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],p=[];let _=0;const x=[],g=n/2;let m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(p,2));function v(){const M=new N,w=new N;let E=0;const f=(t-e)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,D=A*(t-e)+e;for(let k=0;k<=s;k++){const L=k/s,U=L*l+o,z=Math.sin(U),Y=Math.cos(U);w.x=D*z,w.y=-A*n+g,w.z=D*Y,u.push(w.x,w.y,w.z),M.set(z,f,Y).normalize(),h.push(M.x,M.y,M.z),p.push(L,1-A),R.push(_++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=x[R][S],D=x[R+1][S],k=x[R+1][S+1],L=x[R][S+1];(e>0||R!==0)&&(d.push(A,D,L),E+=3),(t>0||R!==r-1)&&(d.push(D,k,L),E+=3)}c.addGroup(m,E,0),m+=E}function y(M){const w=_,E=new me,f=new N;let S=0;const R=M===!0?e:t,A=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*A,0),h.push(0,A,0),p.push(.5,.5),_++;const D=_;for(let k=0;k<=s;k++){const U=k/s*l+o,z=Math.cos(U),Y=Math.sin(U);f.x=R*Y,f.y=g*A,f.z=R*z,u.push(f.x,f.y,f.z),h.push(0,A,0),E.x=z*.5+.5,E.y=Y*.5*A+.5,p.push(E.x,E.y),_++}for(let k=0;k<s;k++){const L=w+k,U=D+k;M===!0?d.push(U,U+1,L):d.push(U+1,U,L),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xn extends Ot{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new xn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ha extends sn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new N,M=new N,w=new N;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],M),p(t[E+2],w),l(y,M,w,v)}function l(v,y,M,w){const E=w+1,f=[];for(let S=0;S<=E;S++){f[S]=[];const R=v.clone().lerp(M,S/E),A=y.clone().lerp(M,S/E),D=E-S;for(let k=0;k<=D;k++)k===0&&S===E?f[S][k]=R:f[S][k]=R.clone().lerp(A,k/D)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(h(f[S][A+1]),h(f[S+1][A]),h(f[S][A])):(h(f[S][A+1]),h(f[S+1][A+1]),h(f[S+1][A]))}}function c(v){const y=new N;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function d(){const v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(M,1-w)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],w=a[v+4],E=Math.max(y,M,w),f=Math.min(y,M,w);E>.9&&f<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function _(){const v=new N,y=new N,M=new N,w=new N,E=new me,f=new me,S=new me;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),E.set(a[A+0],a[A+1]),f.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(v).add(y).add(M).divideScalar(3);const D=g(w);x(E,A+0,v,D),x(f,A+2,y,D),x(S,A+4,M,D)}}function x(v,y,M,w){w<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.vertices,e.indices,e.radius,e.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],h=n[s+1]-d,p=(a-d)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new Et;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ml extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class df extends ml{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,p*=d,s(a,o,h,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const gc=new N,_c=new N,Va=new gl,Wa=new gl,Xa=new gl;class Jd extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(_c.subVectors(s[0],s[1]).add(s[0]),c=_c);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=gc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Va.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,_,x,g),Wa.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,_,x,g),Xa.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,_,x,g)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Wa.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Xa.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(Va.calc(l),Wa.calc(l),Xa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function uf(i,e){const t=1-i;return t*t*e}function hf(i,e){return 2*(1-i)*i*e}function ff(i,e){return i*i*e}function Hs(i,e,t,n){return uf(i,e)+hf(i,t)+ff(i,n)}function pf(i,e){const t=1-i;return t*t*t*e}function mf(i,e){const t=1-i;return 3*t*t*i*e}function gf(i,e){return 3*(1-i)*i*i*e}function _f(i,e){return i*i*i*e}function Gs(i,e,t,n,s){return pf(i,e)+mf(i,t)+gf(i,n)+_f(i,s)}class Zd extends Hn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xf extends Hn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(e,s.x,r.x,a.x,o.x),Gs(e,s.y,r.y,a.y,o.y),Gs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qd extends Hn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vf extends Hn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jd extends Hn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends Hn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y),Hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(xc(o,l.x,c.x,d.x,u.x),xc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var aa=Object.freeze({__proto__:null,ArcCurve:df,CatmullRomCurve3:Jd,CubicBezierCurve:Zd,CubicBezierCurve3:xf,EllipseCurve:ml,LineCurve:Qd,LineCurve3:vf,QuadraticBezierCurve:jd,QuadraticBezierCurve3:eu,SplineCurve:tu});class Sf extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new aa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Xo extends Sf{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qd(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new jd(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Zd(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new tu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ml(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nu extends Xo{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Xo().fromJSON(s))}return this}}function Mf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=iu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<s;h+=t){const p=i[h],_=i[h+1];p<o&&(o=p),_<l&&(l=_),p>d&&(d=p),_>u&&(u=_)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Js(r,a,t,o,l,c,0),a}function iu(i,e,t,n,s){let r;if(s===Ff(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=vc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vc(a/n|0,i[a],i[a+1],r);return r&&ms(r,r.next)&&(Qs(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ms(t,t.next)||It(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Js(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?bf(i,n,s,r):yf(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ef(Ni(i),e),Js(i,e,t,n,s,r,2)):a===2&&Tf(i,e,t,n,s,r):Js(Ni(i),e,t,n,s,r,1);break}}}function yf(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=d&&_.x<=h&&_.y>=u&&_.y<=p&&Os(s,o,r,l,a,c,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function bf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,p=Math.min(o,l,c),_=Math.min(d,u,h),x=Math.max(o,l,c),g=Math.max(d,u,h),m=Yo(p,_,e,t,n),v=Yo(x,g,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Os(o,d,l,u,c,h,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&Os(o,d,l,u,c,h,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Os(o,d,l,u,c,h,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&Os(o,d,l,u,c,h,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ef(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ms(n,s)&&ru(n,t,t.next,s)&&Zs(n,s)&&Zs(s,n)&&(e.push(n.i,t.i,s.i),Qs(t),Qs(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function Tf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nf(a,o)){let l=au(a,o);a=Ni(a,a.next),l=Ni(l,l.next),Js(a,e,t,n,s,r,0),Js(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=iu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Df(c))}s.sort(Af);for(let r=0;r<s.length;r++)t=Rf(s[r],t);return t}function Af(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Rf(i,e){const t=Cf(i,e);if(!t)return e;const n=au(t,i);return Ni(n,n.next),Ni(t,t.next)}function Cf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ms(i,t))return t;do{if(ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&su(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Zs(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Pf(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Pf(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Lf(i,e,t,n){let s=i;do s.z===0&&(s.z=Yo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,If(s)}function If(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Df(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function su(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Os(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&su(i,e,t,n,s,r,a,o)}function Nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Uf(i,e)&&(Zs(i,e)&&Zs(e,i)&&Of(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||ms(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ms(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){const s=Dr(It(i,e,t)),r=Dr(It(i,e,n)),a=Dr(It(t,n,i)),o=Dr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Ir(i,t,e)||r===0&&Ir(i,n,e)||a===0&&Ir(t,i,n)||o===0&&Ir(t,e,n))}function Ir(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dr(i){return i>0?1:i<0?-1:0}function Uf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Of(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function au(i,e){const t=$o(i.i,i.x,i.y),n=$o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vc(i,e,t,n){const s=$o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ff(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Bf{static triangulate(e,t,n=2){return Mf(e,t,n)}}class ls{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ls.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Sc(e),Mc(n,e);let a=e.length;t.forEach(Sc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Mc(n,t[l]);const o=Bf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Sc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class _l extends sn{constructor(e=new nu([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:kf;let y,M=!1,w,E,f,S;if(m){y=m.getSpacedPoints(d),M=!0,h=!1;const K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(d,K),E=new N,f=new N,S=new N}h||(g=0,p=0,_=0,x=0);const R=o.extractPoints(c);let A=R.shape;const D=R.holes;!ls.isClockWise(A)&&(A=A.reverse());for(let K=0,fe=D.length;K<fe;K++){const de=D[K];ls.isClockWise(de)&&(D[K]=de.reverse())}function L(K){const de=10000000000000001e-36;let pe=K[0];for(let he=1;he<=K.length;he++){const Xe=he%K.length,Fe=K[Xe],ot=Fe.x-pe.x,ut=Fe.y-pe.y,ae=ot*ot+ut*ut,P=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),Ke=de*P*P;if(ae<=Ke){K.splice(Xe,1),he--;continue}pe=Fe}}L(A),D.forEach(L);const U=D.length,z=A;for(let K=0;K<U;K++){const fe=D[K];A=A.concat(fe)}function Y(K,fe,de){return fe||mt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(fe,de)}const H=A.length;function X(K,fe,de){let pe,he,Xe;const Fe=K.x-fe.x,ot=K.y-fe.y,ut=de.x-K.x,ae=de.y-K.y,P=Fe*Fe+ot*ot,Ke=Fe*ae-ot*ut;if(Math.abs(Ke)>Number.EPSILON){const Pe=Math.sqrt(P),De=Math.sqrt(ut*ut+ae*ae),ee=fe.x-ot/Pe,yt=fe.y+Fe/Pe,Oe=de.x-ae/De,qe=de.y+ut/De,C=((Oe-ee)*ae-(qe-yt)*ut)/(Fe*ae-ot*ut);pe=ee+Fe*C-K.x,he=yt+ot*C-K.y;const b=pe*pe+he*he;if(b<=2)return new me(pe,he);Xe=Math.sqrt(b/2)}else{let Pe=!1;Fe>Number.EPSILON?ut>Number.EPSILON&&(Pe=!0):Fe<-Number.EPSILON?ut<-Number.EPSILON&&(Pe=!0):Math.sign(ot)===Math.sign(ae)&&(Pe=!0),Pe?(pe=-ot,he=Fe,Xe=Math.sqrt(P)):(pe=Fe,he=ot,Xe=Math.sqrt(P/2))}return new me(pe/Xe,he/Xe)}const F=[];for(let K=0,fe=z.length,de=fe-1,pe=K+1;K<fe;K++,de++,pe++)de===fe&&(de=0),pe===fe&&(pe=0),F[K]=X(z[K],z[de],z[pe]);const O=[];let j,re=F.concat();for(let K=0,fe=U;K<fe;K++){const de=D[K];j=[];for(let pe=0,he=de.length,Xe=he-1,Fe=pe+1;pe<he;pe++,Xe++,Fe++)Xe===he&&(Xe=0),Fe===he&&(Fe=0),j[pe]=X(de[pe],de[Xe],de[Fe]);O.push(j),re=re.concat(j)}let Ue;if(g===0)Ue=ls.triangulateShape(z,D);else{const K=[],fe=[];for(let de=0;de<g;de++){const pe=de/g,he=p*Math.cos(pe*Math.PI/2),Xe=_*Math.sin(pe*Math.PI/2)+x;for(let Fe=0,ot=z.length;Fe<ot;Fe++){const ut=Y(z[Fe],F[Fe],Xe);se(ut.x,ut.y,-he),pe===0&&K.push(ut)}for(let Fe=0,ot=U;Fe<ot;Fe++){const ut=D[Fe];j=O[Fe];const ae=[];for(let P=0,Ke=ut.length;P<Ke;P++){const Pe=Y(ut[P],j[P],Xe);se(Pe.x,Pe.y,-he),pe===0&&ae.push(Pe)}pe===0&&fe.push(ae)}}Ue=ls.triangulateShape(K,fe)}const q=Ue.length,ge=_+x;for(let K=0;K<H;K++){const fe=h?Y(A[K],re[K],ge):A[K];M?(f.copy(w.normals[0]).multiplyScalar(fe.x),E.copy(w.binormals[0]).multiplyScalar(fe.y),S.copy(y[0]).add(f).add(E),se(S.x,S.y,S.z)):se(fe.x,fe.y,0)}for(let K=1;K<=d;K++)for(let fe=0;fe<H;fe++){const de=h?Y(A[fe],re[fe],ge):A[fe];M?(f.copy(w.normals[K]).multiplyScalar(de.x),E.copy(w.binormals[K]).multiplyScalar(de.y),S.copy(y[K]).add(f).add(E),se(S.x,S.y,S.z)):se(de.x,de.y,u/d*K)}for(let K=g-1;K>=0;K--){const fe=K/g,de=p*Math.cos(fe*Math.PI/2),pe=_*Math.sin(fe*Math.PI/2)+x;for(let he=0,Xe=z.length;he<Xe;he++){const Fe=Y(z[he],F[he],pe);se(Fe.x,Fe.y,u+de)}for(let he=0,Xe=D.length;he<Xe;he++){const Fe=D[he];j=O[he];for(let ot=0,ut=Fe.length;ot<ut;ot++){const ae=Y(Fe[ot],j[ot],pe);M?se(ae.x,ae.y+y[d-1].y,y[d-1].x+de):se(ae.x,ae.y,u+de)}}}Ne(),We();function Ne(){const K=s.length/3;if(h){let fe=0,de=H*fe;for(let pe=0;pe<q;pe++){const he=Ue[pe];ue(he[2]+de,he[1]+de,he[0]+de)}fe=d+g*2,de=H*fe;for(let pe=0;pe<q;pe++){const he=Ue[pe];ue(he[0]+de,he[1]+de,he[2]+de)}}else{for(let fe=0;fe<q;fe++){const de=Ue[fe];ue(de[2],de[1],de[0])}for(let fe=0;fe<q;fe++){const de=Ue[fe];ue(de[0]+H*d,de[1]+H*d,de[2]+H*d)}}n.addGroup(K,s.length/3-K,0)}function We(){const K=s.length/3;let fe=0;xe(z,fe),fe+=z.length;for(let de=0,pe=D.length;de<pe;de++){const he=D[de];xe(he,fe),fe+=he.length}n.addGroup(K,s.length/3-K,1)}function xe(K,fe){let de=K.length;for(;--de>=0;){const pe=de;let he=de-1;he<0&&(he=K.length-1);for(let Xe=0,Fe=d+g*2;Xe<Fe;Xe++){const ot=H*Xe,ut=H*(Xe+1),ae=fe+pe+ot,P=fe+he+ot,Ke=fe+he+ut,Pe=fe+pe+ut;Ie(ae,P,Ke,Pe)}}}function se(K,fe,de){l.push(K),l.push(fe),l.push(de)}function ue(K,fe,de){Ye(K),Ye(fe),Ye(de);const pe=s.length/3,he=v.generateTopUV(n,s,pe-3,pe-2,pe-1);Ze(he[0]),Ze(he[1]),Ze(he[2])}function Ie(K,fe,de,pe){Ye(K),Ye(fe),Ye(pe),Ye(fe),Ye(de),Ye(pe);const he=s.length/3,Xe=v.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ze(Xe[0]),Ze(Xe[1]),Ze(Xe[3]),Ze(Xe[1]),Ze(Xe[2]),Ze(Xe[3])}function Ye(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ze(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new aa[s.type]().fromJSON(s)),new _l(n,e.options)}}const kf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],p=e[s*3+1],_=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(h,1-_),new me(x,1-m)]:[new me(o,1-l),new me(d,1-u),new me(p,1-_),new me(g,1-m)]}};function zf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xs extends ha{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xs(e.radius,e.detail)}}class xl extends ha{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xl(e.radius,e.detail)}}class Bt extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],_=[],x=[],g=[];for(let m=0;m<d;m++){const v=m*h-a;for(let y=0;y<c;y++){const M=y*u-r;_.push(M,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),E=v+1+c*m;p.push(y,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pi extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,p=new N,_=new me;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,d.push(_.x,_.y)}u+=h}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const v=m+g,y=v,M=v+n+1,w=v+n+2,E=v+1;o.push(y,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _t extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new N,h=new N,p=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],y=m/n,M=a+y*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let f=0;m===0&&a===0?f=.5/t:m===n&&l===Math.PI&&(f=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=s+R*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),_.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(R+f,1-y),v.push(c++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=d[m][v+1],M=d[m][v],w=d[m+1][v],E=d[m+1][v+1];(m!==0||a>0)&&p.push(y,M,E),(m!==n-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new xt(_,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ri extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new N,p=new N,_=new N;for(let x=0;x<=n;x++){const g=a+x/n*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),_.subVectors(p,h).normalize(),d.push(_.x,_.y,_.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class vl extends sn{constructor(e=new eu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new me;let d=new N;const u=[],h=[],p=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(p,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),m()}function g(y){d=e.getPointAt(y/t,d);const M=a.normals[y],w=a.binormals[y];for(let E=0;E<=s;E++){const f=E/s*Math.PI*2,S=Math.sin(f),R=-Math.cos(f);l.x=R*M.x+S*w.x,l.y=R*M.y+S*w.y,l.z=R*M.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),f=(s+1)*y+M,S=(s+1)*(y-1)+M;_.push(w,E,S),_.push(E,f,S)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vl(new aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(yc(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=gs(i[t]);for(const s in n)e[s]=n[s]}return e}function yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Gf={clone:gs,merge:on};var Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ui extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xf extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yf extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $f extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qf extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Kf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jf=new Kf;class Sl{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";const es=new WeakMap;class Zf extends Sl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=es.get(a);u===void 0&&(u=[],es.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=$s("img");function l(){d(),t&&t(this);const u=es.get(this)||[];for(let h=0;h<u.length;h++){const p=u[h];p.onLoad&&p.onLoad(this)}es.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Ya.remove(`image:${e}`);const h=es.get(this)||[];for(let p=0;p<h.length;p++){const _=h[p];_.onError&&_.onError(u)}es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class lu extends Sl{constructor(e){super(e)}load(e,t,n,s){const r=new Kt,a=new Zf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ml extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qf extends Ml{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $a=new Et,Ec=new N,Tc=new N;class cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nr=new N,Ur=new _s,Dn=new N;class du extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Ur,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Nr,Ur,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const fi=new N,wc=new me,Ac=new me;class Sn extends du{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,wc,Ac),t.subVectors(Ac,wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jf extends cu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class uu extends Ml{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hu extends du{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ep extends cu{constructor(){super(new hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tp extends Ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ts=-90,ns=1;class yl extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new Sn(ts,ns,e,t);r.layers=this.layers,this.add(r);const a=new Sn(ts,ns,e,t);a.layers=this.layers,this.add(a);const o=new Sn(ts,ns,e,t);o.layers=this.layers,this.add(o);const l=new Sn(ts,ns,e,t);l.layers=this.layers,this.add(l);const c=new Sn(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class np extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Rc=new Et;class ip{constructor(e,t,n=0,s=1/0){this.ray=new Xd(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,n=[]){return qo(e,this,n,t),n.sort(Cc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)qo(e[s],this,n,t);return n.sort(Cc),n}}function Cc(i,e){return i.distance-e.distance}function qo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)qo(r[a],e,t,!0)}}class sp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Pc(i,e,t,n){const s=rp(n);switch(t){case Ld:return i*e;case sl:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case Id:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(e,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case vo:case So:case yo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case Qr:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case zo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Go:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jr:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(i){switch(i){case _n:case Ad:return{byteLength:1,components:1};case Xs:case Rd:case zn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case kn:case tl:case Mn:return{byteLength:4,components:1};case Cd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);function fu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ap(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let p=0;for(let _=1;_<h.length;_++){const x=h[p],g=h[_];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,h[p]=g)}h.length=p+1;for(let _=0,x=h.length;_<x;_++){const g=h[_];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ANISOTROPY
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform float backgroundBlurriness;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:dp,alphatest_fragment:up,alphatest_pars_fragment:hp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:Sp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Tp,color_fragment:wp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Op,colorspace_pars_fragment:Fp,envmap_fragment:Bp,envmap_common_pars_fragment:kp,envmap_pars_fragment:zp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:Yp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:qp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Zp,lights_toon_fragment:jp,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:h0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:S0,morphnormal_vertex:M0,morphtarget_pars_vertex:y0,morphtarget_vertex:b0,normal_fragment_begin:E0,normal_fragment_maps:T0,normal_pars_fragment:w0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:D0,opaque_fragment:N0,packing:U0,premultiplied_alpha_fragment:O0,project_vertex:F0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:Y0,skinning_pars_vertex:$0,skinning_vertex:q0,skinnormal_vertex:K0,specularmap_fragment:J0,specularmap_pars_fragment:Z0,tonemapping_fragment:Q0,tonemapping_pars_fragment:j0,transmission_fragment:em,transmission_pars_fragment:tm,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:dm,cube_frag:um,depth_vert:hm,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:_m,linedashed_vert:xm,linedashed_frag:vm,meshbasic_vert:Sm,meshbasic_frag:Mm,meshlambert_vert:ym,meshlambert_frag:bm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:wm,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Im,meshtoon_frag:Dm,points_vert:Nm,points_frag:Um,shadow_vert:Om,shadow_frag:Fm,sprite_vert:Bm,sprite_frag:km};class bl extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $d(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ds});r.uniforms.tEquirect.value=t;const a=new te(s,r),o=t.minFilter;return t.minFilter===fn&&(t.minFilter=Ut),new yl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class pu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yl(1,10,null),this._boxMesh=new te(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xi||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function oa(i,e,t){return new bl(i,{minFilter:fn,generateMipmaps:e,type:zn,colorSpace:ta,depthBuffer:t})}function vs(i,e,t){return new Ui({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:cn,blending:ds,depthTest:!1,depthWrite:!1})}function Lc(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ic(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const zm=256,Dc=256,Hm=512;class Gm{constructor(e){this._cubeMapGenerator=new pu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sa(6/r),16),zm),o=Math.min(2*a,Dc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oa(a,!1,!1),n.texture.minFilter=Ut);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vm());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===xi||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sa(s),Dc),Hm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Vm(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Re={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},On={basic:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:on([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:on([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:on([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new rt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:on([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:on([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:on([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:on([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:on([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:on([Re.common,Re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:on([Re.lights,Re.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};On.physical={uniforms:on([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Or={r:0,b:0,g:0},Wm=new Et,mu=new it;mu.set(-1,0,0,0,1,0,0,0,1);function Xm(i,e,t,n,s,r){const a=new rt(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,p=new WeakMap,_=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const f=E.mapping;(f===xi||f===Ii||f===Gr||f===Vr)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(w):E=e.get(E)}return E}function g(w){const E=w.background;let f=p.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(w,f));const S=w.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==S){const R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new Gm(i)),f.renderTarget=_.fromTexture(E,S,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function m(w){let E=!1;const f=x(w);f===null?y(a,o):f&&f.isColor&&(y(f,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,E){const f=x(E);f&&f.isCubeTexture?(c===void 0&&(c=new te(new Ct(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:gs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mu),c.material.toneMapped=pt.getTransfer(f.colorSpace)!==bt,(d!==f||u!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new te(new Bt(2,2),new Ui({name:"BackgroundMaterial",uniforms:gs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pt.getTransfer(f.colorSpace)!==bt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,E){w.getRGB(Or,ou(i)),t.buffers.color.setClear(Or.r,Or.g,Or.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:v,dispose:M}}function Ym(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(D,k,L,U,z){let Y=!1;const H=u(D,U,L,k);r!==H&&(r=H,c(r.object)),Y=p(D,U,L,z),Y&&_(D,U,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(D,k,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function u(D,k,L,U){const z=U.wireframe===!0;let Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);const H=D.isInstancedMesh===!0?D.id:0;let X=Y[H];X===void 0&&(X={},Y[H]=X);let F=X[L.id];F===void 0&&(F={},X[L.id]=F);let O=F[z];return O===void 0&&(O=h(l()),F[z]=O),O}function h(D){const k=[],L=[],U=[];for(let z=0;z<t;z++)k[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:U,object:D,attributes:{},index:null}}function p(D,k,L,U){const z=r.attributes,Y=k.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){const j=z[F];let re=Y[F];if(re===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),j===void 0||j.attribute!==re||re&&j.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function _(D,k,L,U){const z={},Y=k.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){let j=Y[F];j===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));const re={};re.attribute=j,j&&j.data&&(re.data=j.data),z[F]=re,H++}r.attributes=z,r.attributesNum=H,r.index=U}function x(){const D=r.newAttributes;for(let k=0,L=D.length;k<L;k++)D[k]=0}function g(D){m(D,0)}function m(D,k){const L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),z[D]!==k&&(i.vertexAttribDivisor(D,k),z[D]=k)}function v(){const D=r.newAttributes,k=r.enabledAttributes;for(let L=0,U=k.length;L<U;L++)k[L]!==D[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function y(D,k,L,U,z,Y,H){H===!0?i.vertexAttribIPointer(D,k,L,z,Y):i.vertexAttribPointer(D,k,L,U,z,Y)}function M(D,k,L,U){x();const z=U.attributes,Y=L.getAttributes(),H=k.defaultAttributeValues;for(const X in Y){const F=Y[X];if(F.location>=0){let O=z[X];if(O===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){const j=O.normalized,re=O.itemSize,Ue=e.get(O);if(Ue===void 0)continue;const q=Ue.buffer,ge=Ue.type,Ne=Ue.bytesPerElement,We=ge===i.INT||ge===i.UNSIGNED_INT||O.gpuType===tl;if(O.isInterleavedBufferAttribute){const xe=O.data,se=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ue=O.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie,xe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)g(F.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ie=0;Ie<F.locationSize;Ie++)y(F.location+Ie,re/F.locationSize,ge,j,se*Ne,(ue+re/F.locationSize*Ie)*Ne,We)}else{if(O.isInstancedBufferAttribute){for(let xe=0;xe<F.locationSize;xe++)m(F.location+xe,O.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let xe=0;xe<F.locationSize;xe++)g(F.location+xe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xe=0;xe<F.locationSize;xe++)y(F.location+xe,re/F.locationSize,ge,j,re*Ne,re/F.locationSize*xe*Ne,We)}}else if(H!==void 0){const j=H[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}v()}function w(){R();for(const D in n){const k=n[D];for(const L in k){const U=k[L];for(const z in U){const Y=U[z];for(const H in Y)d(Y[H].object),delete Y[H];delete U[z]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const k=n[D.id];for(const L in k){const U=k[L];for(const z in U){const Y=U[z];for(const H in Y)d(Y[H].object),delete Y[H];delete U[z]}}delete n[D.id]}function f(D){for(const k in n){const L=n[k];for(const U in L){const z=L[U];if(z[D.id]===void 0)continue;const Y=z[D.id];for(const H in Y)d(Y[H].object),delete Y[H];delete z[D.id]}}}function S(D){for(const k in n){const L=n[k],U=D.isInstancedMesh===!0?D.id:0,z=L[U];if(z!==void 0){for(const Y in z){const H=z[Y];for(const X in H)d(H[X].object),delete H[X];delete z[Y]}delete L[U],Object.keys(L).length===0&&delete n[k]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function $m(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Fn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const S=f===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==_n&&f!==Mn&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:E}}function Km(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new pi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{const v=r?0:n,y=v*4;let M=m.clippingState||null;l.value=M,M=d(_,h,y,p);for(let w=0;w!==y;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const m=p+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=p;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const Nc=256,Jm=3,Zm=20,gu=256,_u=16,Qm=3,jm=new N,eg=new rt;class js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=jm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(eg));const g=new yl(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=_,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nc,sa(e))}_fromTexture(e,t){e.mapping===xi||e.mapping===Ii?this._setSize(e.image.length===0?Nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=oa(e,!1,!1),n=Math.log2(e)-Jm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_u);for(let a=0;a<=n;a++){const o=js.lodToRoughness(a,n);if(a>n-Qm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function tg(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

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
	`)}function ng(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function ig(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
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
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Gr||p===Vr)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const x=new bl(_.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,_=p===Gr||p===Vr,x=p===xi||p===Ii;if(_||x){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new js(i)),g=_?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new js(i)),g=_?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===Gr?h.mapping=xi:p===Vr&&(h.mapping=Ii),h}function l(h){let p=0;const _=6;for(let x=0;x<_;x++)h[x]!==void 0&&p++;return p===_}function c(h){const p=h.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const x=r.get(_);x&&(e.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(_){const x=_.attributes;for(const g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(_){const x=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.count:g.count-1,y=g.count>=65535?Gd:Hd,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){const f=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){const A=f[S+0],D=f[S+1],k=f[S+2];w[R++]=A,w[R++]=D,w[R++]=D,w[R++]=k,w[R++]=k,w[R++]=A}}else{m=g.version;for(let f=0,S=0;f<v;f+=3){const R=f+0,A=f+1,D=f+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=D,w[S++]=D,w[S++]=R}}M.version=m;const E=r.get(_);E&&e.remove(E),r.set(_,M)}function h(_){const x=r.get(_);if(x){const g=_.index;g!==null&&x.version<g.version&&u(_)}else u(_);return r.get(_)}function p(){for(const _ in s){const x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function og(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=h[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){const n=new WeakMap,s=new Lt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let R=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*u),f=new Bd(E,M,w,u);f.type=Mn,f.needsUpdate=!0;const S=y*4;for(let A=0;A<u;A++){const D=g[A],k=m[A],L=v[A],U=M*w*4*A;for(let z=0;z<D.count;z++){const Y=z*S;p===!0&&(s.fromBufferAttribute(D,z),E[U+Y+0]=s.x,E[U+Y+1]=s.y,E[U+Y+2]=s.z,E[U+Y+3]=0),_===!0&&(s.fromBufferAttribute(k,z),E[U+Y+4]=s.x,E[U+Y+5]=s.y,E[U+Y+6]=s.z,E[U+Y+7]=0),x===!0&&(s.fromBufferAttribute(L,z),E[U+Y+8]=s.x,E[U+Y+9]=s.y,E[U+Y+10]=s.z,E[U+Y+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:f,size:new me(M,w)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function dg(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const ug={[Sd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function hg(i,e,t,n,s,r){const a=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new sn;d.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new xt([0,2,0,0,2,0],2));const u=new Xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new te(d,u),p=new hu(-1,1,1,-1,0,1);let _=null,x=null,g=!1,m,v=null,y=[],M=!1,w=performance.now();this.setSize=function(E,f){a.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let S=0;S<y.length;S++){const R=y[S];R.setSize&&R.setSize(E,f)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const f=a.width,S=a.height;y.length>0&&o===null&&(o=new Bn(f,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(f,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&y.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ps(f,S),r===!0&&(c.format=Jn,c.type=fs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<y.length;A++){const D=y[A];D.setSize&&D.setSize(f,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,f){if(g||E.toneMapping===ei&&y.length===0)return!1;if(v=f,f!==null){const S=f.width,R=f.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=ei,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;const f=performance.now(),S=(f-w)/1e3;w=f;let R=a,A=o;for(let D=0;D<y.length;D++){const k=y[D];k.enabled!==!1&&(k.render(E,A,R,S),k.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(_!==E.outputColorSpace||x!==E.toneMapping){_=E.outputColorSpace,x=E.toneMapping,u.defines={},pt.getTransfer(_)===bt&&(u.defines.SRGB_TRANSFER="");const D=ug[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(v),E.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const xu=new Kt,vu=new ps(1,1),Su=new qd(1),Mu=new Bd,yu=new Vh,bu=new $d,Uc=[],Oc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),kc=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fa(i,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;kc.set(n),i.uniformMatrix2fv(this.addr,!1,kc),Yt(t,n)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Bc.set(n),i.uniformMatrix3fv(this.addr,!1,Bc),Yt(t,n)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Fc.set(n),i.uniformMatrix4fv(this.addr,!1,Fc),Yt(t,n)}}function Sg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function pa(i){return i.version===0&&(i.compareFunction=Ud,i.needsUpdate=!0),i}function Rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pa(vu):r=xu,t.setTexture2D(e||r,s)}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yu,s)}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pa(Su):r=bu,t.setTextureCube(e||r,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mu,s)}function Ig(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return Sg;case 35667:case 35671:return Mg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Fg(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function qg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pa(vu):a=xu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yu,r[a])}function Jg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pa(Su):a=bu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Zg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mu,r[a])}function Qg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Og;case 35674:return Fg;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return Yg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Zg}}class jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}}class e_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}}class t_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function zc(i,e){i.seq.push(e),i.map[e.id]=e}function n_(i,e,t){const n=i.name,s=n.length;for(qa.lastIndex=0;;){const r=qa.exec(n),a=qa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zc(t,c===void 0?new jg(o,i,e):new e_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new t_(o),zc(t,u)),t=u}}}class qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);n_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Hc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const i_=37297;let s_=0;function r_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gc=new it;function a_(i){pt._getMatrix(Gc,pt.workingColorSpace,i);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(e),o)}else return r}function o_(i,e){const t=a_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const l_={[Sd]:"Linear",[Md]:"Reinhard",[yd]:"Cineon",[el]:"ACESFilmic",[Ed]:"AgX",[Td]:"Neutral",[bd]:"Custom"};function c_(i,e){const t=l_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new N;function d_(){pt.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function h_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fs(i){return i!==""}function Wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(i){return i.replace(p_,m_)}function m_(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ko(t)}const g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(i){return i.replace(g_,__)}function __(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $c(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const x_={[Hr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function v_(i){return x_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const S_={[Ii]:"ENVMAP_MODE_REFRACTION"};function M_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const y_={[jo]:"ENVMAP_BLENDING_MULTIPLY",[lh]:"ENVMAP_BLENDING_MIX",[ch]:"ENVMAP_BLENDING_ADD"};function b_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y_[i.combine]||"ENVMAP_BLENDING_NONE"}function E_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=v_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=M_(t),u=b_(t),h=u_(t),p=h_(r),_=s.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fs).join(`
`),g.length>0&&(g+=`
`)):(x=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),g=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?ct.tonemapping_pars_fragment:"",t.toneMapping!==ei?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Ko(a),a=Wc(a,t),a=Xc(a,t),o=Ko(o),o=Wc(o,t),o=Xc(o,t),a=Yc(a),o=Yc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+a,y=m+g+o,M=Hc(s,s.VERTEX_SHADER,v),w=Hc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,M),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(A){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",U=D.trim(),z=k.trim(),Y=L.trim();let H=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,w);else{const F=Vc(s,M,"vertex"),O=Vc(s,w,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+F+`
`+O)}else U!==""?je("WebGLProgram: Program Info Log:",U):(z===""||Y==="")&&(X=!1);X&&(A.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(M),s.deleteShader(w),f=new qr(s,_),S=f_(s,_)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,i_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let T_=0;class w_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new A_(e),t.set(e,n)),n}}class A_{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}}function R_(i){return i===Di||i===Qr||i===jr}function C_(i,e,t,n,s,r){const a=new hl,o=new w_,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,S,R,A,D,k){const L=A.fog,U=D.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=e.get(f.envMap||z,Y),X=h[f.type];let F=n.precision;f.precision!==null&&(F=n.getMaxPrecision(f.precision),F!==f.precision&&je("WebGLProgram.getParameters:",f.precision,"not supported, using",F,"instead."));const O=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=O!==void 0?O.length:0;let re=0;U.morphAttributes.position!==void 0&&(re=1),U.morphAttributes.normal!==void 0&&(re=2),U.morphAttributes.color!==void 0&&(re=3);let Ue,q,ge,Ne;if(X){const we=On[X];Ue=we.vertexShader,q=we.fragmentShader}else{Ue=f.vertexShader,q=f.fragmentShader;const we=o.getVertexShaderStage(f),lt=o.getFragmentShaderStage(f);o.update(f,we,lt),ge=we.id,Ne=lt.id}const We=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),se=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,Ie=!!f.map,Ye=!!f.matcap,Ze=!!H,K=Ze&&H.isPMREMTexture===!0,fe=!!f.aoMap,de=!!f.lightMap,pe=!!f.bumpMap&&f.wireframe===!1,he=!!f.normalMap,Xe=!!f.displacementMap,Fe=!!f.emissiveMap,ot=!!f.metalnessMap,ut=!!f.roughnessMap,ae=f.anisotropy>0,P=f.clearcoat>0,Ke=f.diffuseRoughness>0,Pe=f.dispersion>0,De=f.retroreflectivity>0,ee=f.iridescence>0,yt=f.sheen>0,Oe=f.transmission>0,qe=ae&&!!f.anisotropyMap,C=P&&!!f.clearcoatMap,b=P&&!!f.clearcoatNormalMap,G=P&&!!f.clearcoatRoughnessMap,oe=Ke&&!!f.diffuseRoughnessMap,ne=ee&&!!f.iridescenceMap,ve=ee&&!!f.iridescenceThicknessMap,Me=yt&&!!f.sheenColorMap,Z=yt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,Se=!!f.specularColorMap,Be=!!f.specularIntensityMap,I=Oe&&!!f.transmissionMap,J=Oe&&!!f.thicknessMap,le=!!f.gradientMap,_e=!!f.alphaMap,Ee=f.alphaTest>0,Te=!!f.alphaHash,Je=!!f.extensions;let ce=ei;f.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ce=i.toneMapping);const at=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ve={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:Ue,fragmentShader:q,defines:f.defines,customVertexShaderID:ge,customFragmentShaderID:Ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:F,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:se,instancingColor:se&&D.instanceColor!==null,instancingMorph:se&&D.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ie,matcap:Ye,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:K,envMapMaxLod:K?at.length-1:null,envMapSize:K?at[0].width:null,aoMap:fe,lightMap:de,bumpMap:pe,normalMap:he,displacementMap:Xe,emissiveMap:Fe,normalMapObjectSpace:he&&f.normalMapType===hh,normalMapTangentSpace:he&&f.normalMapType===ea,packedNormalMap:he&&f.normalMapType===ea&&R_(f.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:ae,anisotropyMap:qe,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ke,diffuseRoughnessMap:oe,dispersion:Pe,retroreflection:De,iridescence:ee,iridescenceMap:ne,iridescenceThicknessMap:ve,sheen:yt,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:Se,specularIntensityMap:Be,transmission:Oe,transmissionMap:I,thicknessMap:J,gradientMap:le,opaque:f.transparent===!1&&f.blending===Bs&&f.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:Te,combine:f.combine,mapUv:Ie&&p(f.map.channel),aoMapUv:fe&&p(f.aoMap.channel),lightMapUv:de&&p(f.lightMap.channel),bumpMapUv:pe&&p(f.bumpMap.channel),normalMapUv:he&&p(f.normalMap.channel),displacementMapUv:Xe&&p(f.displacementMap.channel),emissiveMapUv:Fe&&p(f.emissiveMap.channel),metalnessMapUv:ot&&p(f.metalnessMap.channel),roughnessMapUv:ut&&p(f.roughnessMap.channel),anisotropyMapUv:qe&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(f.sheenRoughnessMap.channel),specularMapUv:Q&&p(f.specularMap.channel),specularColorMapUv:Se&&p(f.specularColorMap.channel),specularIntensityMapUv:Be&&p(f.specularIntensityMap.channel),transmissionMapUv:I&&p(f.transmissionMap.channel),thicknessMapUv:J&&p(f.thicknessMap.channel),alphaMapUv:_e&&p(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(he||ae),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ie||_e),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&he===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ie&&f.map.isVideoTexture===!0&&pt.getTransfer(f.map.colorSpace)===bt,decodeVideoTextureEmissive:Fe&&f.emissiveMap.isVideoTexture===!0&&pt.getTransfer(f.emissiveMap.colorSpace)===bt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===St,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Je&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&f.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(f){const S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(const R in f.defines)S.push(R),S.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){const S=h[f.type];let R;if(S){const A=On[S];R=Gf.clone(A.uniforms)}else R=f.uniforms;return R}function y(f,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new E_(i,S,f,s),c.push(R),d.set(S,R)),R}function M(f){if(--f.usedTimes===0){const S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function P_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,x,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=_,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,p,_,x,g,m,v){v.reversedDepth===!0&&(g=-g);const y=o(h,p,_,x,g,m);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function c(h,p,_,x,g,m){const v=o(h,p,_,x,g,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,p){t.length>1&&t.sort(h||L_),n.length>1&&n.sort(p||qc),s.length>1&&s.sort(p||qc)}function u(){for(let h=e,p=i.length;h<p;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function I_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Kc,i.set(n,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new rt};break;case"SpotLight":t={position:new N,direction:new N,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function N_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let U_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F_(i){const e=new D_,t=N_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Et,a=new Et;function o(c){let d=0,u=0,h=0,p=0,_=0,x=0,g=0,m=0,v=0,y=0,M=0,w=0,E=0,f=0,S=0,R=0;c.sort(O_);for(let D=0,k=c.length;D<k;D++){const L=c[D],U=L.color,z=L.intensity,Y=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Di?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*z,u+=U.g*z,h+=U.b*z;else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[_]=O,n.sunShadowMap[_]=H;const j=F.getViewportCount();for(let re=0;re<j;re++)n.sunShadowMatrix[x+re]=F.getMatrix(re),n.sunShadowCascade[x+re]=F._cascadeData[re];x+=j,_++}n.sun[p]=X,p++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=X,g++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=Y,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;const F=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,F.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=H,f++}v++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=X,y++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,E++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const A=n.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==_||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==f||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=_,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=f,A.numSpotMaps=S,n.version=U_++)}function l(c,d){let u=0,h=0,p=0,_=0,x=0,g=0;const m=d.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(M.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Jc(i){const e=new F_(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Jc(i),e.set(s,[o])):r>=a.length?(o=new Jc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,H_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],G_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Zc=new Et,Ls=new N,Ka=new N;function V_(i,e,t){let n=new Ks;const s=new me,r=new me,a=new Lt,o=new $f,l=new qf,c={},d=t.maxTextureSize,u={[Li]:cn,[cn]:Li,[St]:St},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:k_,fragmentShader:z_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new sn;_.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new te(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let m=this.type;this.render=function(E,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===_d&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ds),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const L=m!==this.type;L&&f.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=E.length;U<z;U++){const Y=E[U],H=Y.shadow;if(H===void 0){je("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const X=H.getFrameExtents();s.multiply(X),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,H.mapSize.y=r.y));const F=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=F,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Us){if(Y.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Bn(s.x,s.y,{format:Di,type:zn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new ps(s.x,s.y,Mn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else Y.isPointLight?(H.map=new bl(s.x),H.map.depthTexture=new qd(s.x,kn)):(H.map=new Bn(s.x,s.y),H.map.depthTexture=new ps(s.x,s.y,kn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=ii,this.type===Hr?(H.map.depthTexture.compareFunction=F?Nd:Dd,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,S);const j=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let re=0;re<O;re++){const Ue=H.getCamera(re);if(Y.isPointLight){const q=H.camera,ge=H.matrix,Ne=Y.distance||q.far;Ne!==q.far&&(q.far=Ne,q.updateProjectionMatrix()),Ls.setFromMatrixPosition(Y.matrixWorld),q.position.copy(Ls),Ka.copy(q.position),Ka.add(H_[re]),q.up.copy(G_[re]),q.lookAt(Ka),q.updateMatrixWorld(),ge.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Zc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Zc,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,re),i.clear();else{re===0&&(i.setRenderTarget(H.map),i.clear());const q=H.getViewport(re);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(a)}n=H.getFrustum(re),M(f,S,Ue,Y,j,this.type)}H.isPointLightShadow!==!0&&this.type===Us&&v(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,D)};function v(E,f){const S=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Bn(s.x,s.y,{format:Di,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(f,null,S,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(f,null,S,p,x,null)}function y(E,f,S,R){let A=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const k=A.uuid,L=f.uuid;let U=c[k];U===void 0&&(U={},c[k]=U);let z=U[L];z===void 0&&(z=A.clone(),U[L]=z,f.addEventListener("dispose",w)),A=z}if(A.visible=f.visible,A.wireframe=f.wireframe,R===Us?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:u[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=i.properties.get(A);k.light=S}return A}function M(E,f,S,R,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Us)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const U=e.update(E),z=E.material;if(Array.isArray(z)){const Y=U.groups;for(let H=0,X=Y.length;H<X;H++){const F=Y[H],O=z[F.materialIndex];if(O&&O.visible){const j=y(E,O,R,D);E.onBeforeShadow(i,E,f,S,U,j,F),i.renderBufferDirect(S,null,U,j,E,F),E.onAfterShadow(i,E,f,S,U,j,F)}}}else if(z.visible){const Y=y(E,z,R,D);E.onBeforeShadow(i,E,f,S,U,Y,null),i.renderBufferDirect(S,null,U,Y,E,null),E.onAfterShadow(i,E,f,S,U,Y,null)}}const L=E.children;for(let U=0,z=L.length;U<z;U++)M(L[U],f,S,R,A,D)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function W_(i,e){function t(){let I=!1;const J=new Lt;let le=null;const _e=new Lt(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!I&&(i.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){I=Ee},setClear:function(Ee,Te,Je,ce,at){at===!0&&(Ee*=ce,Te*=ce,Je*=ce),J.set(Ee,Te,Je,ce),_e.equals(J)===!1&&(i.clearColor(Ee,Te,Je,ce),_e.copy(J))},reset:function(){I=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,le=null,_e=null,Ee=null;return{setReversed:function(Te){if(J!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),J=Te;const ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Te){Te?xe(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Te){le!==Te&&!I&&(i.depthMask(Te),le=Te)},setFunc:function(Te){if(J&&(Te=yh[Te]),_e!==Te){switch(Te){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Te}},setLocked:function(Te){I=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,J&&(Te=1-Te),i.clearDepth(Te))},reset:function(){I=!1,le=null,_e=null,Ee=null,J=!1}}}function s(){let I=!1,J=null,le=null,_e=null,Ee=null,Te=null,Je=null,ce=null,at=null;return{setTest:function(Ve){I||(Ve?xe(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ve){J!==Ve&&!I&&(i.stencilMask(Ve),J=Ve)},setFunc:function(Ve,we,lt){(le!==Ve||_e!==we||Ee!==lt)&&(i.stencilFunc(Ve,we,lt),le=Ve,_e=we,Ee=lt)},setOp:function(Ve,we,lt){(Te!==Ve||Je!==we||ce!==lt)&&(i.stencilOp(Ve,we,lt),Te=Ve,Je=we,ce=lt)},setLocked:function(Ve){I=Ve},setClear:function(Ve){at!==Ve&&(i.clearStencil(Ve),at=Ve)},reset:function(){I=!1,J=null,le=null,_e=null,Ee=null,Te=null,Je=null,ce=null,at=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},p=new WeakMap,_=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,D=null,k=null,L=null,U=null,z=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=X>=2);let O=null,j={};const re=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),q=new Lt().fromArray(re),ge=new Lt().fromArray(Ue);function Ne(I,J,le,_e){const Ee=new Uint8Array(4),Te=i.createTexture();i.bindTexture(I,Te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<le;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(J+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Te}const We={};We[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Ws),he(!1),Xe(Bl),xe(i.CULL_FACE),de(ds);function xe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function se(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function ue(I,J){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[I]===J?!1:(i.bindFramebuffer(I,J),h[I]=J,!0)}function Ie(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function Ye(I,J){let le=_,_e=!1;if(I){le=p.get(J),le===void 0&&(le=[],p.set(J,le));const Ee=I.textures;if(le.length!==Ee.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)le[Te]=i.COLOR_ATTACHMENT0+Te;le.length=Ee.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function Ze(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const K={[rs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};K[$u]=i.MIN,K[qu]=i.MAX;const fe={[Ku]:i.ZERO,[Ju]:i.ONE,[Zu]:i.SRC_COLOR,[xd]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[vd]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[eh]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(I,J,le,_e,Ee,Te,Je,ce,at,Ve){if(I===ds){g===!0&&(se(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),I!==Wu){if(I!==m||Ve!==A){if((v!==rs||w!==rs)&&(i.blendEquation(i.FUNC_ADD),v=rs,w=rs),Ve)switch(I){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",I);break}else switch(I){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",I);break}y=null,M=null,E=null,f=null,S.set(0,0,0),R=0,m=I,A=Ve}return}Ee=Ee||J,Te=Te||le,Je=Je||_e,(J!==v||Ee!==w)&&(i.blendEquationSeparate(K[J],K[Ee]),v=J,w=Ee),(le!==y||_e!==M||Te!==E||Je!==f)&&(i.blendFuncSeparate(fe[le],fe[_e],fe[Te],fe[Je]),y=le,M=_e,E=Te,f=Je),(ce.equals(S)===!1||at!==R)&&(i.blendColor(ce.r,ce.g,ce.b,at),S.copy(ce),R=at),m=I,A=!1}function pe(I,J){I.side===St?se(i.CULL_FACE):xe(i.CULL_FACE);let le=I.side===cn;J&&(le=!le),he(le),I.blending===Bs&&I.transparent===!1?de(ds):de(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Xe(I){I!==Gu?(xe(i.CULL_FACE),I!==k&&(I===Bl?i.cullFace(i.BACK):I===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),k=I}function Fe(I){I!==L&&(H&&i.lineWidth(I),L=I)}function ot(I,J,le){I?(xe(i.POLYGON_OFFSET_FILL),(U!==J||z!==le)&&(U=J,z=le,a.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):se(i.POLYGON_OFFSET_FILL)}function ut(I){I?xe(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ae(I){I===void 0&&(I=i.TEXTURE0+Y-1),O!==I&&(i.activeTexture(I),O=I)}function P(I,J,le){le===void 0&&(O===null?le=i.TEXTURE0+Y-1:le=O);let _e=j[le];_e===void 0&&(_e={type:void 0,texture:void 0},j[le]=_e),(_e.type!==I||_e.texture!==J)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(I,J||We[I]),_e.type=I,_e.texture=J)}function Ke(){const I=j[O];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function ee(){try{i.texSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function yt(){try{i.texSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function oe(){try{i.texImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function ne(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ve(I,J){u[I]!==J&&(i.pixelStorei(I,J),u[I]=J)}function Me(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function Z(I){ge.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ge.copy(I))}function Q(I,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let _e=le.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,_e,_e),le.set(I,_e))}function Se(I,J,le){const Ee=c.get(J).get(I);l[Ee]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,le),l[Ee]=le)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},O=null,j={},h={},l={},p=new WeakMap,_=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,D=null,k=null,L=null,U=null,z=null,q.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:se,bindFramebuffer:ue,getBoundFramebuffer:Ie,drawBuffers:Ye,useProgram:Ze,setBlending:de,setMaterial:pe,setFlipSided:he,setCullFace:Xe,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ut,activeTexture:ae,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:Pe,compressedTexImage3D:De,texImage2D:G,texImage3D:oe,pixelStorei:ve,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:b,texSubImage2D:ee,texSubImage3D:yt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qe,scissor:Me,viewport:Z,reset:Be}}function X_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,d=new WeakMap,u=new Set;let h;const p=new WeakMap,_=new Set,x=new FinalizationRegistry(C=>_.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):$s("canvas")}function v(C,b,G){let oe=1;const ne=qe(C);if((ne.width>G||ne.height>G)&&(oe=G/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ve=Math.floor(oe*ne.width),Me=Math.floor(oe*ne.height);h===void 0&&(h=m(ve,Me));const Z=b?m(ve,Me):h;return Z.width=ve,Z.height=Me,Z.getContext("2d").drawImage(C,0,0,ve,Me),je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ve+"x"+Me+")."),Z}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function y(C){return C.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,G,oe,ne,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.R16_EXT),G===i.SHORT&&Me&&(Z=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RG16_EXT),G===i.SHORT&&Me&&(Z=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGB16_EXT),G===i.SHORT&&Me&&(Z=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const Q=ve?na:pt.getTransfer(ne);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Q===bt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGBA16_EXT),G===i.SHORT&&Me&&(Z=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function f(C,b){let G;return C?b===null||b===kn||b===fs?G=i.DEPTH24_STENCIL8:b===Mn?G=i.DEPTH32F_STENCIL8:b===Xs&&(G=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===kn||b===fs?G=i.DEPTH_COMPONENT24:b===Mn?G=i.DEPTH_COMPONENT32F:b===Xs&&(G=i.DEPTH_COMPONENT16),G}function S(C,b){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==Ut?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=new WeakRef(C);n.get(C).__ref=b,_.add(b),x.register(C,b,b)}function A(C){const b=n.get(C).__ref;b!==void 0&&(_.delete(b),x.unregister(b))}function D(C){L(C.target)}function k(C){U(C.target)}function L(C){C.removeEventListener("dispose",D),A(C),Y(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",k),A(C),X(C)}function z(){for(const C of _){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):L(b))}_.clear(),u.clear()}function Y(C){const b=n.get(C);if(b.__webglInit===void 0)return;const G=C.source,oe=p.get(G);if(oe){const ne=oe[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(C),Object.keys(oe).length===0&&p.delete(G)}n.remove(C)}function H(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const G=C.source,oe=p.get(G);delete oe[b.__cacheKey],a.memory.textures--}function X(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ve=0;ve<b.__webglFramebuffer[ne].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const oe=C.textures;for(let ne=0,ve=oe.length;ne<ve;ne++){const Me=n.get(oe[ne]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(oe[ne])}n.remove(C)}let F=0;function O(){F=0}function j(){return F}function re(C){F=C}function Ue(){const C=F;return C>=s.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function q(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ge(C,b){const G=n.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const oe=C.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Ne(C,b){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function We(C,b){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function xe(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){pe(G,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const se={[hs]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},ue={[Nt]:i.NEAREST,[xa]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},Ie={[ph]:i.NEVER,[Ud]:i.ALWAYS,[mh]:i.LESS,[Dd]:i.LEQUAL,[gh]:i.EQUAL,[Nd]:i.GEQUAL,[_h]:i.GREATER,[xh]:i.NOTEQUAL};function Ye(C,b){let G=b.magFilter,oe=b.minFilter;if(b.type===Mn&&b.format!==ii&&b.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((G!==Nt||oe!==Nt&&oe!==xa)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Nt,oe=oe!==Nt&&oe!==Ut&&b.mipmaps.length>0?xa:Nt),i.texParameteri(C,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,se[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ue[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ue[oe]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Nt||b.minFilter!==Gl&&b.minFilter!==fn||b.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),R(b));const oe=b.source;let ne=p.get(oe);ne===void 0&&(ne={},p.set(oe,ne));const ve=q(b);if(ve!==C.__cacheKey){ne[ve]===void 0&&(ne[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[ve].usedTimes++;const Me=ne[C.__cacheKey];Me!==void 0&&(ne[C.__cacheKey].usedTimes--,Me.usedTimes===0&&H(b)),C.__cacheKey=ve,C.__webglTexture=ne[ve].texture}return G}function K(C,b,G){return Math.floor(Math.floor(C/G)/b)}function fe(C,b,G,oe){const ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,oe,b.data);else{ve.sort((Be,I)=>Be.start-I.start);let Me=0;for(let Be=1;Be<ve.length;Be++){const I=ve[Me],J=ve[Be],le=I.start+I.count,_e=K(J.start,b.width,4),Ee=K(I.start,b.width,4);J.start<=le+1&&_e===Ee&&K(J.start+J.count-1,b.width,4)===_e?I.count=Math.max(I.count,J.start+J.count-I.start):(++Me,ve[Me]=J)}ve.length=Me+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Be=0,I=ve.length;Be<I;Be++){const J=ve[Be],le=Math.floor(J.start/4),_e=Math.ceil(J.count/4),Ee=le%b.width,Te=Math.floor(le/b.width),Je=_e,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Te,Je,ce,G,oe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function de(C,b,G){let oe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=i.TEXTURE_3D);const ne=Ze(C,b),ve=b.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+G);const Me=n.get(ve);if(ve.version!==Me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ce=pt.getPrimaries(pt.workingColorSpace),at=b.colorSpace===mi?null:pt.getPrimaries(b.colorSpace),Ve=b.colorSpace===mi||ce===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=Oe(b,Q);const Se=r.convert(b.format,b.colorSpace),Be=r.convert(b.type);let I=E(b.internalFormat,Se,Be,b.normalized,b.colorSpace,b.isVideoTexture);Ye(oe,b);let J;const le=b.mipmaps,_e=b.isVideoTexture!==!0,Ee=Me.__version===void 0||ne===!0,Te=ve.dataReady,Je=S(b,Q);if(b.isDepthTexture)I=f(b.format===Jn,b.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,Se,Be,null));else if(b.isDataTexture)if(le.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,Se,Be,J.data);b.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,Q.width,Q.height),Te&&fe(b,Q,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,Se,Be,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,le[0].width,le[0].height,Q.depth);for(let ce=0,at=le.length;ce<at;ce++)if(J=le[ce],b.format!==Fn)if(Se!==null)if(_e){if(Te)if(b.layerUpdates.size>0){const Ve=Pc(J.width,J.height,b.format,b.type);for(const we of b.layerUpdates){const lt=J.data.subarray(we*Ve/J.data.BYTES_PER_ELEMENT,(we+1)*Ve/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,we,J.width,J.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,Q.depth,0,J.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,Be,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,Q.depth,0,Se,Be,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],b.format!==Fn?Se!==null?_e?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,J.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,Se,Be,J.data)}else if(b.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,Q.width,Q.height,Q.depth),Te)if(b.layerUpdates.size>0){const ce=Pc(Q.width,Q.height,b.format,b.type);for(const at of b.layerUpdates){const Ve=Q.data.subarray(at*ce/Q.data.BYTES_PER_ELEMENT,(at+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Q.width,Q.height,1,Se,Be,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(b.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,Je,I,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(b.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,Je,I,Q.width,Q.height);else{let ce=Q.width,at=Q.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,I,ce,at,0,Se,Be,null),ce>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),u.add(b),ce.onpaint=lt=>{const kt=lt.changedElements;for(const bn of u)kt.includes(bn.image)&&(bn.needsUpdate=!0)},ce.requestPaint();return}let at;try{at=ce.getElementImageDefaultSize(Q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}const Ve=Math.ceil(at.width),we=Math.ceil(at.height);if(Ve===0||we===0)return;(Ee||C.__width!==Ve||C.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,we,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ve,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(_e&&Ee){const ce=qe(le[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,ce.width,ce.height)}for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se,Be,J):t.texImage2D(i.TEXTURE_2D,ce,I,Se,Be,J);b.generateMipmaps=!1}else if(_e){if(Ee){const ce=qe(Q);t.texStorage2D(i.TEXTURE_2D,Je,I,ce.width,ce.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,Se,Be,Q);y(b)&&b.mipmapsAutoUpdate===!0&&M(oe),Me.__version=ve.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pe(C,b,G){if(b.image.length!==6)return;const oe=Ze(C,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const ve=n.get(ne);if(ne.version!==ve.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);const Me=pt.getPrimaries(pt.workingColorSpace),Z=b.colorSpace===mi?null:pt.getPrimaries(b.colorSpace),Q=b.colorSpace===mi||Me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,I=[];for(let we=0;we<6;we++)!Se&&!Be?I[we]=v(b.image[we],!0,s.maxCubemapSize):I[we]=Be?b.image[we].image:b.image[we],I[we]=Oe(b,I[we]);const J=I[0],le=r.convert(b.format,b.colorSpace),_e=r.convert(b.type);let Ee=E(b.internalFormat,le,_e,b.normalized,b.colorSpace);const Te=b.isVideoTexture!==!0,Je=ve.__version===void 0||oe===!0,ce=ne.dataReady;let at=S(b,J);Ye(i.TEXTURE_CUBE_MAP,b);let Ve;if(b.isDepthTexture){if(Ee=f(b.format===Jn,b.type),Je)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,J.width,J.height,0,le,_e,null)}else if(Se){Te&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,J.width,J.height);for(let we=0;we<6;we++){Ve=I[we].mipmaps;for(let lt=0;lt<Ve.length;lt++){const kt=Ve[lt];b.format!==Fn?le!==null?Te?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,kt.width,kt.height,le,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,kt.width,kt.height,0,kt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,kt.width,kt.height,le,_e,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,kt.width,kt.height,0,le,_e,kt.data)}}}else{if(Ve=b.mipmaps,Te&&Je){Ve.length>0&&at++;const we=qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,we.width,we.height)}for(let we=0;we<6;we++)if(Be){Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,I[we].width,I[we].height,le,_e,I[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,I[we].width,I[we].height,0,le,_e,I[we].data);for(let lt=0;lt<Ve.length;lt++){const bn=Ve[lt].image[we].image;Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,bn.width,bn.height,le,_e,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,bn.width,bn.height,0,le,_e,bn.data)}}else{Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le,_e,I[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,le,_e,I[we]);for(let lt=0;lt<Ve.length;lt++){const kt=Ve[lt];Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,le,_e,kt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,le,_e,kt.image[we])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function he(C,b,G,oe,ne,ve){const Me=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),Q=E(G.internalFormat,Me,Z,G.normalized,G.colorSpace),Se=n.get(b),Be=n.get(G);if(Be.__renderTarget=b,!Se.__hasExternalTextures){const I=Math.max(1,b.width>>ve),J=Math.max(1,b.height>>ve);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ve,Q,I,J,b.depth,0,Me,Z,null):t.texImage2D(ne,ve,Q,I,J,0,Me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ne,Be.__webglTexture,0,De(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ne,Be.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const oe=b.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,ve=f(b.stencilBuffer,ne),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(b),ve,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const oe=b.textures;for(let ne=0;ne<oe.length;ne++){const ve=oe[ne],Me=r.convert(ve.format,ve.colorSpace),Z=r.convert(ve.type),Q=E(ve.internalFormat,Me,Z,ve.normalized,ve.colorSpace);ee(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(b),Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,b,G){const oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(b.depthTexture);ne.__renderTarget=b;const ve=oe?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),oe?xe(b.depthTexture,0):ge(b.depthTexture,0);const Me=ne.__webglTexture,Z=De(b),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Se=b.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ii)ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else if(b.depthTexture.format===Jn)ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){const b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=oe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Fe(b.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=i.createRenderbuffer(),Xe(b.__webglDepthbuffer[oe],C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xe(b.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,G){const oe=n.get(C);b!==void 0&&he(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(C)}function ae(C){const b=C.texture,G=n.get(C),oe=n.get(b);C.addEventListener("dispose",k),R(C);const ne=C.textures,ve=C.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=b.version,a.memory.textures++),ve){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Z=0,Q=ne.length;Z<Q;Z++){const Se=n.get(ne[Z]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ee(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ne.length;Z++){const Q=ne[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const Se=r.convert(Q.format,Q.colorSpace),Be=r.convert(Q.type),I=E(Q.internalFormat,Se,Be,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Z][Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else he(G.__webglFramebuffer[Z],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Z=0,Q=ne.length;Z<Q;Z++){const Se=ne[Z],Be=n.get(Se);let I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Be.__webglTexture),Ye(I,Se),he(G.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+Z,I,0),y(Se)&&M(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),Ye(Z,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,Z,Q);else he(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Z,0);y(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function P(C){const b=C.textures;for(let G=0,oe=b.length;G<oe;G++){const ne=b[G];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const ve=w(C),Me=n.get(ne).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}const Ke=[];function Pe(C){if(C.samples>0){if(ee(C)===!1){const b=C.textures,G=C.width,oe=C.height;let ne=i.COLOR_BUFFER_BIT;const ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),Z=b.length>1;if(Z)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,ne,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function ee(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(C){const b=a.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Oe(C,b){const G=C.colorSpace,oe=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ta&&G!==mi&&(pt.getTransfer(G)===bt?(oe!==Fn||ne!==_n)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",G)),b}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=O,this.getTextureUnits=j,this.setTextureUnits=re,this.setTexture2D=ge,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=xe,this.rebindTextures=ut,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ee,this.dispose=z}function Y_(i,e){function t(n,s=mi){let r;const a=pt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Ld)return i.ALPHA;if(n===Id)return i.RGB;if(n===Fn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===Yr||n===$r)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===So||n===Mo||n===yo||n===bo||n===Qr||n===Eo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===So)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Oo||n===Fo||n===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===zo||n===Ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Vo||n===jr||n===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`;class K_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ui({vertexShader:$_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J_ extends Oi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",g=new K_,m={},v=t.getContextAttributes();let y=null,M=null;const w=[],E=[],f=new me;let S=null,R=null;const A=new Sn;A.viewport=new Lt;const D=new Sn;D.viewport=new Lt;const k=[A,D],L=new np;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ge=w[q];return ge===void 0&&(ge=new Aa,w[q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(q){let ge=w[q];return ge===void 0&&(ge=new Aa,w[q]=ge),ge.getGripSpace()},this.getHand=function(q){let ge=w[q];return ge===void 0&&(ge=new Aa,w[q]=ge),ge.getHandSpace()};function Y(q){const ge=E.indexOf(q.inputSource);if(ge===-1)return;const Ne=w[ge];Ne!==void 0&&(Ne.update(q.inputSource,q.frame,c||a),Ne.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let q=0;q<w.length;q++){const ge=E[q];ge!==null&&(E[q]=null,w[q].disconnect(ge))}U=null,z=null,g.reset();for(const q in m)delete m[q];if(e.setRenderTarget(y),p=null,h=null,u=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=v.stencil?Jn:ii,We=v.stencil?fs:kn);const se={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(se),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Bn(h.textureWidth,h.textureHeight,{format:Fn,type:_n,depthTexture:new ps(h.textureWidth,h.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Bn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let ge=0;ge<q.removed.length;ge++){const Ne=q.removed[ge],We=E.indexOf(Ne);We>=0&&(E[We]=null,w[We].disconnect(Ne))}for(let ge=0;ge<q.added.length;ge++){const Ne=q.added[ge];let We=E.indexOf(Ne);if(We===-1){for(let se=0;se<w.length;se++)if(se>=E.length){E.push(Ne),We=se;break}else if(E[se]===null){E[se]=Ne,We=se;break}if(We===-1)break}const xe=w[We];xe&&xe.connect(Ne)}}function F(q,ge){ge===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ge.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ge=q.near,Ne=q.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),L.near=D.near=A.near=ge,L.far=D.far=A.far=Ne,(U!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=q.layers.mask|6,A.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const We=q.parent,xe=L.cameras;F(L,We);for(let se=0;se<xe.length;se++)F(xe[se],We);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),O(q,L,We)};function O(q,ge,Ne){Ne===null?q.matrix.copy(ge.matrixWorld):(q.matrix.copy(Ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(ge.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ge.projectionMatrix),q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(q){return m[q]};let j=null;function re(q,ge){if(d=ge.getViewerPose(c||a),_=ge,d!==null){const Ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let We=!1;Ne.length!==L.cameras.length&&(L.cameras.length=0,We=!0);for(let Ie=0;Ie<Ne.length;Ie++){const Ye=Ne[Ie];let Ze=null;if(p!==null)Ze=p.getViewport(Ye);else{const fe=u.getViewSubImage(h,Ye);Ze=fe.viewport,Ie===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let K=k[Ie];K===void 0&&(K=new Sn,K.layers.enable(Ie),K.viewport=new Lt,k[Ie]=K),K.matrix.fromArray(Ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ie===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),We===!0&&L.cameras.push(K)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Ie=u.getDepthInformation(Ne[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<Ne.length;Ie++){const Ye=Ne[Ie].camera;if(Ye){let Ze=m[Ye];Ze||(Ze=new Kd,m[Ye]=Ze);const K=u.getCameraImage(Ye);Ze.sourceTexture=K}}}}for(let Ne=0;Ne<w.length;Ne++){const We=E[Ne],xe=w[Ne];We!==null&&xe!==void 0&&xe.update(We,ge,c||a)}j&&j(q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),_=null}const Ue=new fu;Ue.setAnimationLoop(re),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}}const Z_=new Et,Eu=new it;Eu.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ou(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Eu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={};function a(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(v,w);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const y=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,f=M.length;E<f;E++){const S=M[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)d(S[R],E,R,w);else d(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,M,w){if(h(v,y,M,w)===!0){const E=v.__offset,f=v.value;if(Array.isArray(f)){let S=0;for(let R=0;R<f.length;R++){const A=f[R],D=x(A,!0);u(A,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,w){const E=v.value,f=y+"_"+M;if(Array.isArray(E)){w[f]===void 0&&(w[f]=[]);const S=w[f];let R=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(R=!0);return R}return p(E,w,f)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function _(v){const y=v.uniforms;let M=0;const w=16;for(let f=0,S=y.length;f<S;f++){const R=Array.isArray(y[f])?y[f]:[y[f]];for(let A=0,D=R.length;A<D;A++){const k=R[A],L=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(y[f])||Array.isArray(k.value);let z=M;for(let H=0,X=L.length;H<X;H++){const F=L[H],O=x(F,U),j=M%w,re=j%O.boundary,Ue=j+re;M+=re,Ue!==0&&w-Ue<O.storage&&(M+=w-Ue),H===0&&(z=M),M+=O.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((M-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function tx(){return Nn===null&&(Nn=new Yd(ex,16,16,Di,zn),Nn.name="DFG_LUT",Nn.minFilter=Ut,Nn.magFilter=Ut,Nn.wrapS=Qn,Nn.wrapT=Qn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class nx{constructor(e={}){const{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=p,g=new Set([ol,al,rl]),m=new Set([_n,kn,Xs,fs,nl,il]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,E=null;const f=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,k=null,L=null,U=null,z=null;this._outputColorSpace=Pt;let Y=0,H=0,X=null,F=-1,O=null;const j=new Lt,re=new Lt;let Ue=null;const q=new rt(0);let ge=0,Ne=t.width,We=t.height,xe=1,se=null,ue=null;const Ie=new Lt(0,0,Ne,We),Ye=new Lt(0,0,Ne,We);let Ze=!1;const K=new Ks,fe=new pl;let de=!1,pe=!1;const he=new Et,Xe=new N,Fe=new Lt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function ae(){return X===null?xe:1}let P=n;function Ke(T,B){return t.getContext(T,B)}let Pe,De,ee,yt,Oe,qe,C,b,G,oe,ne,ve,Me,Z,Q,Se,Be,I,J,le,_e,Ee,Te;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qo}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",we,!1),P===null){const B="webgl2";if(P=Ke(B,T),P===null)throw Ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),mt("WebGLRenderer: "+T.message),T}function Je(){Pe=new rg(P),Pe.init(),_e=new Y_(P,Pe),De=new qm(P,Pe,e,_e),ee=new W_(P,Pe),De.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),L=P.createFramebuffer(),U=P.createFramebuffer(),z=P.createFramebuffer(),yt=new lg(P),Oe=new P_,qe=new X_(P,Pe,ee,Oe,De,_e,yt),C=new sg(A),b=new ap(P),Ee=new Ym(P,b),G=new ag(P,b,yt,Ee),oe=new dg(P,G,b,Ee,yt),I=new cg(P,De,qe),Q=new Km(Oe),ne=new C_(A,C,Pe,De,Ee,Q),ve=new Q_(A,Oe),Me=new I_,Z=new B_(Pe),Be=new Xm(A,C,ee,oe,_,l),Se=new V_(A,oe,De),Te=new j_(P,yt,De,ee),J=new $m(P,Pe,yt),le=new og(P,Pe,yt),yt.programs=ne.programs,A.capabilities=De,A.extensions=Pe,A.properties=Oe,A.renderLists=Me,A.shadowMap=Se,A.state=ee,A.info=yt}x!==_n&&(R=new hg(x,t.width,t.height,o,s,r));const ce=new J_(A,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(Ne,We,!1))},this.getSize=function(T){return T.set(Ne,We)},this.setSize=function(T,B,$=!0){if(ce.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=T,We=B,t.width=Math.floor(T*xe),t.height=Math.floor(B*xe),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Ne*xe,We*xe).floor()},this.setDrawingBufferSize=function(T,B,$){Ne=T,We=B,xe=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===_n){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,B,$,V){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,B,$,V),ee.viewport(j.copy(Ie).multiplyScalar(ae()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,B,$,V){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,B,$,V),ee.scissor(re.copy(Ye).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(T){ee.setScissorTest(Ze=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let V=0;if(T){let W=!1;if(X!==null){const ye=X.texture.format;W=g.has(ye)}if(W){const ye=X.texture.type,ze=m.has(ye),be=Be.getClearColor(),Le=Be.getClearAlpha(),$e=be.r,Qe=be.g,ft=be.b;ze?(v[0]=$e,v[1]=Qe,v[2]=ft,v[3]=Le,P.clearBufferuiv(P.COLOR,0,v)):(y[0]=$e,y[1]=Qe,y[2]=ft,y[3]=Le,P.clearBufferiv(P.COLOR,0,y))}else V|=P.COLOR_BUFFER_BIT}B&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),R!==null&&R.dispose(),Be.dispose(),Me.dispose(),Z.dispose(),qe.dispose(),Oe.dispose(),C.dispose(),oe.dispose(),G.dispose(),Ee.dispose(),Te.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Rl),ce.removeEventListener("sessionend",Cl),Si.stop()};function at(T){T.preventDefault(),ia("WebGLRenderer: Context Lost."),D=!0}function Ve(){ia("WebGLRenderer: Context Restored."),D=!1;const T=yt.autoReset,B=Se.enabled,$=Se.autoUpdate,V=Se.needsUpdate,W=Se.type;Je(),yt.autoReset=T,Se.enabled=B,Se.autoUpdate=$,Se.needsUpdate=V,Se.type=W}function we(T){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){const B=T.target;B.removeEventListener("dispose",lt),kt(B)}function kt(T){bn(T),Oe.remove(T)}function bn(T){const B=Oe.get(T).programs;B!==void 0&&(B.forEach(function($){ne.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,V,W,ye){B===null&&(B=ot);const ze=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=ku(T,B,$,V,W);ee.setMaterial(V,ze);let Le=$.index,$e=1;if(V.wireframe===!0){if(Le=G.getWireframeAttribute($),Le===void 0)return;$e=2}const Qe=$.drawRange,ft=$.attributes.position;let Ge=Qe.start*$e,ht=(Qe.start+Qe.count)*$e;ye!==null&&(Ge=Math.max(Ge,ye.start*$e),ht=Math.min(ht,(ye.start+ye.count)*$e)),Le!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,Le.count)):ft!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,ft.count));const Dt=ht-Ge;if(Dt<0||Dt===1/0)return;Ee.setup(W,V,be,$,Le);let At,wt=J;if(Le!==null&&(At=b.get(Le),wt=le,wt.setIndex(At)),W.isMesh)V.wireframe===!0?(ee.setLineWidth(V.wireframeLinewidth*ae()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(W.isLine){let Jt=V.linewidth;Jt===void 0&&(Jt=1),ee.setLineWidth(Jt*ae()),W.isLineSegments?wt.setMode(P.LINES):W.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else W.isPoints?wt.setMode(P.POINTS):W.isSprite&&wt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Jt=W._multiDrawStarts,He=W._multiDrawCounts,rn=W._multiDrawCount,vt=Le?b.get(Le).bytesPerElement:1,Mi=Oe.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<rn;Zt++)Mi.setValue(P,"_gl_DrawID",Zt),wt.render(Jt[Zt]/vt,He[Zt])}else if(W.isInstancedMesh)wt.renderInstances(Ge,Dt,W.count);else if($.isInstancedBufferGeometry){const Jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,Jt);wt.renderInstances(Ge,Dt,He)}else wt.render(Ge,Dt)};function Al(T,B,$,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),de===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===St&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,Ms(T,B,V),T.side=Li,T.needsUpdate=!0,Ms(T,B,V),T.side=St):Ms(T,B,V)}this.compile=function(T,B,$=null){$===null&&($=T),k!==null&&k.renderStart(T,B,$),E=Z.get($),E.init(B),S.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),de===!0&&Q.setGlobalState(this.clippingPlanes,B),k!==null&&Se.render(E.state.shadowsArray,$,B);const V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){const be=ye[ze];Al(be,$,B,W),V.add(be)}else Al(ye,$,B,W),V.add(ye)}),E=S.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,B,$=null){const V=this.compile(T,B,$);return new Promise(W=>{function ye(){if(V.forEach(function(ze){const Le=Oe.get(ze).currentProgram;(Le===void 0||Le.isReady())&&V.delete(ze)}),V.size===0){W(T);return}setTimeout(ye,10)}Pe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ga=null;function Fu(T){ga&&ga(T)}function Rl(){Si.stop()}function Cl(){Si.start()}const Si=new fu;Si.setAnimationLoop(Fu),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){ga=T,ce.setAnimationLoop(T),T===null?Si.stop():Si.start()},ce.addEventListener("sessionstart",Rl),ce.addEventListener("sessionend",Cl),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,B);const $=ce.enabled===!0&&ce.isPresenting===!0,V=R!==null&&(X===null||$)&&R.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,X),E=Z.get(T,S.length),E.init(B),E.state.textureUnits=qe.getTextureUnits(),S.push(E),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?fe.setFromArrayCamera(B):K.setFromProjectionMatrix(he,Pn,B.reversedDepth),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),w=Me.get(T,f.length),w.init(),f.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ze=A.xr.getDepthSensingMesh();ze!==null&&_a(ze,B,-1/0,A.sortObjects)}_a(T,B,0,A.sortObjects),w.finish(),k!==null&&k.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(se,ue),ut=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ut&&Be.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(Se.render(W,T,B),de===!0&&Q.endShadows(),(V&&R.hasRenderPass())===!1){const ze=w.opaque,be=w.transmissive;if(E.setupLights(),B.isArrayCamera){const Le=B.cameras;if(be.length>0)for(let $e=0,Qe=Le.length;$e<Qe;$e++){const ft=Le[$e];Ll(ze,be,T,ft)}ut&&Be.render(T);for(let $e=0,Qe=Le.length;$e<Qe;$e++){const ft=Le[$e];Pl(w,T,ft,ft.viewport)}}else be.length>0&&Ll(ze,be,T,B),ut&&Be.render(T),Pl(w,T,B)}X!==null&&H===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),V&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),Ee.resetDefaultState(),F=-1,O=null,S.pop(),S.length>0?(E=S[S.length-1],qe.setTextureUnits(E.state.textureUnits),de===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,k!==null&&k.renderEnd()};function _a(T,B,$,V){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const ze=B.isArrayCamera?fe:K;if(!T.frustumCulled||T.intersectsFrustum(ze)){V&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);const be=oe.update(T),Le=T.material;Le.visible&&w.push(T,be,Le,$,Fe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const ze=B.isArrayCamera?fe:K;if(!T.frustumCulled||T.intersectsFrustum(ze)){const be=oe.update(T),Le=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(Le)){const $e=be.groups;for(let Qe=0,ft=$e.length;Qe<ft;Qe++){const Ge=$e[Qe],ht=Le[Ge.materialIndex];ht&&ht.visible&&w.push(T,be,ht,$,Fe.z,Ge,B)}}else Le.visible&&w.push(T,be,Le,$,Fe.z,null,B)}}}const ye=T.children;for(let ze=0,be=ye.length;ze<be;ze++)_a(ye[ze],B,$,V)}function Pl(T,B,$,V){const{opaque:W,transmissive:ye,transparent:ze}=T;E.setupLightsView($),de===!0&&Q.setGlobalState(A.clippingPlanes,$),V&&ee.viewport(j.copy(V)),W.length>0&&ir(W,B,$),ye.length>0&&ir(ye,B,$),ze.length>0&&ir(ze,B,$),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Ll(T,B,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Ge=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Ge?zn:_n,minFilter:fn,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[V.id],ze=V.viewport||j;ye.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);const be=A.getRenderTarget(),Le=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(q),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),ut&&Be.render($);const Qe=A.toneMapping;A.toneMapping=ei;const ft=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),de===!0&&Q.setGlobalState(A.clippingPlanes,V),ir(T,$,V),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ht=0,Dt=B.length;ht<Dt;ht++){const At=B[ht],{object:wt,geometry:Jt,material:He,group:rn}=At;if(He.side===St&&wt.layers.test(V.layers)){const vt=He.side;He.side=cn,He.needsUpdate=!0,Il(wt,$,V,Jt,He,rn),He.side=vt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}A.setRenderTarget(be,Le,$e),A.setClearColor(q,ge),ft!==void 0&&(V.viewport=ft),A.toneMapping=Qe}function ir(T,B,$){const V=B.isScene===!0?B.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){const ze=T[W],{object:be,geometry:Le,group:$e}=ze;let Qe=ze.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),be.layers.test($.layers)&&Il(be,B,$,Le,Qe,$e)}}function Il(T,B,$,V,W,ye){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(A,B,$,V,W,ye),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,B,$,V,T,ye),W.transparent===!0&&W.side===St&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,A.renderBufferDirect($,B,V,W,T,ye),W.side=Li,W.needsUpdate=!0,A.renderBufferDirect($,B,V,W,T,ye),W.side=St):A.renderBufferDirect($,B,V,W,T,ye),T.onAfterRender(A,B,$,V,W,ye)}function Dl(T){let B=0;for(const $ of T)$.texture!==null&&B++;return B}function Ms(T,B,$){B.isScene!==!0&&(B=ot);const V=Oe.get(T),W=E.state.lights,ye=E.state.shadowsArray,ze=W.state.version,be=ne.getParameters(T,W.state,ye,B,$,E.state.lightProbeGridArray),Le=ne.getProgramCacheKey(be);let $e=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",lt),$e=new Map,V.programs=$e,V.programVariants=new Map);let ft=$e.get(Le);if(ft!==void 0){if(V.currentProgram===ft&&V.lightsStateVersion===ze)return Ul(T,be),ft}else be.uniforms=ne.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,be),T.onBeforeCompile(be,A),ft=ne.acquireProgram(be,Le),$e.set(Le,ft),V.uniforms=be.uniforms;const Ge=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),Ul(T,be),V.needsLights=Hu(T),V.lightsStateVersion=ze,V.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.sunLights.value=W.state.sun,Ge.sunLightShadows.value=W.state.sunShadow,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.sunShadowMatrix.value=W.state.sunShadowMatrix,Ge.sunShadowCascade.value=W.state.sunShadowCascade,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Dl(E.state.lightProbeGridArray),V.currentProgram=ft,V.uniformsList=null,ft}function Bu(T,B,$,V,W){const ye=Oe.get(T),ze=ye.currentProgram.id+","+V+","+W;let be=ye.programVariants.get(ze);return be===void 0?(be=Ms(T,B,$),ye.programVariants.set(ze,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),be}function Nl(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Ul(T,B){const $=Oe.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ku(T,B,$,V,W){B.isScene!==!0&&(B=ot),qe.resetTextureUnits();const ye=B.fog,ze=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,be=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$e=C.get(V.envMap||ze,Le),Qe=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ft=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ge=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Dt=!!$.morphAttributes.color;let At=ei;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(At=A.toneMapping);const wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Jt=wt!==void 0?wt.length:0,He=Oe.get(V),rn=E.state.lights;if(de===!0&&(pe===!0||T!==O)){const Rt=T===O&&V.id===F;Q.setState(V,T,Rt)}let vt=!1,Mi=!1;V.version===He.__version?He.needsLights&&He.lightsStateVersion!==rn.state.version||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==$e||V.fog===!0&&He.fog!==ye||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Q.numPlanes||He.numIntersection!==Q.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==ft||He.morphTargets!==Ge||He.morphNormals!==ht||He.morphColors!==Dt||He.morphTargetsCount!==Jt||He.numLightProbeGrids!==Dl(E.state.lightProbeGridArray)?vt=!0:(He.outputColorSpace!==be||He.toneMapping!==At)&&(Mi=!0):(vt=!0,He.__version=V.version);let Zt=He.currentProgram;(vt===!0||Mi===!0)&&(Zt=Mi===!0?Bu(V,B,W,be,At):Ms(V,B,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Zt,He));let sr=!1,ci=!1,yi=!1;const gt=Zt.getUniforms(),$t=He.uniforms;if(ee.useProgram(Zt.program)&&(sr=!0,ci=!0,yi=!0),V.id!==F&&(F=V.id,ci=!0),sr||O!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(P,"projectionMatrix",T.projectionMatrix),gt.setValue(P,"viewMatrix",T.matrixWorldInverse);const Vt=gt.map.cameraPosition;Vt!==void 0&&Vt.setValue(P,Xe.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&gt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,ci=!0,yi=!0)}if(He.needsLights&&(rn.state.sunShadowMap.length>0&&gt.setValue(P,"sunShadowMap",rn.state.sunShadowMap,qe),rn.state.directionalShadowMap.length>0&&gt.setValue(P,"directionalShadowMap",rn.state.directionalShadowMap,qe),rn.state.spotShadowMap.length>0&&gt.setValue(P,"spotShadowMap",rn.state.spotShadowMap,qe),rn.state.pointShadowMap.length>0&&gt.setValue(P,"pointShadowMap",rn.state.pointShadowMap,qe)),W.isSkinnedMesh){gt.setOptional(P,W,"bindMatrix"),gt.setOptional(P,W,"bindMatrixInverse");const Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),gt.setValue(P,"boneTexture",Rt.boneTexture,qe))}W.isBatchedMesh&&(gt.setOptional(P,W,"batchingTexture"),gt.setValue(P,"batchingTexture",W._matricesTexture,qe),gt.setOptional(P,W,"batchingIdTexture"),gt.setValue(P,"batchingIdTexture",W._indirectTexture,qe),gt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(P,"batchingColorTexture",W._colorsTexture,qe));const En=$.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&I.update(W,$,Zt),(ci||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,gt.setValue(P,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=tx()),ci){if(gt.setValue(P,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&zu($t,yi),ye&&V.fog===!0&&ve.refreshFogUniforms($t,ye),ve.refreshMaterialUniforms($t,V,xe,We,E.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Rt=M;let Vt=0;for(const Ln of E.state.lightProbeGridArray)Ln.texture!==null&&(Rt.textures[Vt]=Ln.texture,Rt.min[Vt]=Ln.boundingBox.min,Rt.max[Vt]=Ln.boundingBox.max,Rt.resolution[Vt]=Ln.resolution,Rt.intensity[Vt]=Ln.intensity,Vt++);for(const Ln in Rt)Rt[Ln].length=Vt;$t.probesSH.value=Rt.textures,$t.probesMin.value=Rt.min,$t.probesMax.value=Rt.max,$t.probesResolution.value=Rt.resolution,$t.probesIntensity.value=Rt.intensity}qr.upload(P,Nl(He),$t,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qr.upload(P,Nl(He),$t,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(P,"center",W.center),gt.setValue(P,"modelViewMatrix",W.modelViewMatrix),gt.setValue(P,"normalMatrix",W.normalMatrix),gt.setValue(P,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Rt=V.uniformsGroups;for(let Vt=0,Ln=Rt.length;Vt<Ln;Vt++){const Fl=Rt[Vt];Te.update(Fl,Zt),Te.bind(Fl,Zt)}}return Zt}function zu(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Hu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,B,$){const V=Oe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=B,Oe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const $=Oe.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){X=T,Y=B,H=$;let V=null,W=!1,ye=!1;if(T){const be=Oe.get(T);if(be.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(P.FRAMEBUFFER,be.__webglFramebuffer),j.copy(T.viewport),re.copy(T.scissor),Ue=T.scissorTest,ee.viewport(j),ee.scissor(re),ee.setScissorTest(Ue),F=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(be.__hasExternalTextures)qe.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Qe=T.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Oe.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const $e=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[B])?V=$e[B][$]:V=$e[B],W=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[$]:V=$e,j.copy(T.viewport),re.copy(T.scissor),Ue=T.scissorTest}else j.copy(Ie).multiplyScalar(xe).round(),re.copy(Ye).multiplyScalar(xe).round(),Ue=Ze;if($!==0&&(V=L),ee.bindFramebuffer(P.FRAMEBUFFER,V)&&ee.drawBuffers(T,V),ee.viewport(j),ee.scissor(re),ee.setScissorTest(Ue),W){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,$)}else if(ye){const be=B;for(let Le=0;Le<T.textures.length;Le++){const $e=Oe.get(T.textures[Le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Le,$e.__webglTexture,$,be)}}else if(T!==null&&$!==0){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,$)}F=-1};function Ol(T){const B=Oe.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=De.textureFormatReadable(T.format),B.__typeReadable=De.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,V,W,ye,ze,be=0){if(!(T&&T.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le){const $e=ee.getBoundFramebuffer(P.READ_FRAMEBUFFER);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Le);try{const Qe=T.textures[be],ft=Qe.format,Ge=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=Ol(Qe);if(ht.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-V&&$>=0&&$<=T.height-W&&P.readPixels(B,$,V,W,_e.convert(ft),_e.convert(Ge),ye)}finally{ee.bindFramebuffer(P.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,V,W,ye,ze,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le)if(B>=0&&B<=T.width-V&&$>=0&&$<=T.height-W){const $e=ee.getBoundFramebuffer(P.READ_FRAMEBUFFER);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Le);const Qe=T.textures[be],ft=Qe.format,Ge=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=Ol(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.bufferData(P.PIXEL_PACK_BUFFER,ye.byteLength,P.STREAM_READ),P.readPixels(B,$,V,W,_e.convert(ft),_e.convert(Ge),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(P.READ_FRAMEBUFFER,$e);const At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mh(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ye),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Dt),P.deleteSync(At),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){const V=Math.pow(2,-$),W=Math.floor(T.image.width*V),ye=Math.floor(T.image.height*V),ze=B!==null?B.x:0,be=B!==null?B.y:0;qe.setTexture2D(T,0),ee.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,ze,be,W,ye),ee.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,V=null,W=0,ye=0){let ze,be,Le,$e,Qe,ft,Ge,ht,Dt;const At=T.isCompressedTexture?T.mipmaps[ye]:T.image;if($!==null)ze=$.max.x-$.min.x,be=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,$e=$.min.x,Qe=$.min.y,ft=$.isBox3?$.min.z:0;else{const gt=Math.pow(2,-W);ze=Math.floor(T.width*gt),be=Math.floor(T.height*gt),T.isDataArrayTexture?Le=At.depth:T.isData3DTexture?Le=Math.floor(At.depth*gt):Le=1,$e=0,Qe=0,ft=0}V!==null?(Ge=V.x,ht=V.y,Dt=V.z):(Ge=0,ht=0,Dt=0);const wt=_e.convert(B.format),Jt=_e.convert(B.type);let He;B.isData3DTexture?(qe.setTexture3D(B,0),He=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),He=P.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),He=P.TEXTURE_2D),ee.activeTexture(P.TEXTURE0),ee.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),ee.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ee.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const rn=ee.getParameter(P.UNPACK_ROW_LENGTH),vt=ee.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=ee.getParameter(P.UNPACK_SKIP_PIXELS),Zt=ee.getParameter(P.UNPACK_SKIP_ROWS),sr=ee.getParameter(P.UNPACK_SKIP_IMAGES);ee.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),ee.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),ee.pixelStorei(P.UNPACK_SKIP_PIXELS,$e),ee.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),ee.pixelStorei(P.UNPACK_SKIP_IMAGES,ft);const ci=T.isDataArrayTexture||T.isData3DTexture,yi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const gt=Oe.get(T),$t=Oe.get(B),En=Oe.get(gt.__renderTarget),Rt=Oe.get($t.__renderTarget);ee.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Vt=0;Vt<Le;Vt++)ci&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,W,ft+Vt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,ye,Dt+Vt)),P.blitFramebuffer($e,Qe,$e+ze,Qe+be,Ge,ht,Ge+ze,ht+be,P.DEPTH_BUFFER_BIT,P.NEAREST);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Oe.has(T)){const gt=Oe.get(T),$t=Oe.get(B);ee.bindFramebuffer(P.READ_FRAMEBUFFER,U),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let En=0;En<Le;En++)ci?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,W,ft+En):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gt.__webglTexture,W),yi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$t.__webglTexture,ye,Dt+En):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$t.__webglTexture,ye),W!==0?P.blitFramebuffer($e,Qe,$e+ze,Qe+be,Ge,ht,Ge+ze,ht+be,P.COLOR_BUFFER_BIT,P.NEAREST):yi?P.copyTexSubImage3D(He,ye,Ge,ht,Dt+En,$e,Qe,ze,be):P.copyTexSubImage2D(He,ye,Ge,ht,$e,Qe,ze,be);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yi?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(He,ye,Ge,ht,Dt,ze,be,Le,wt,Jt,At.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(He,ye,Ge,ht,Dt,At.width,At.height,Le,wt,At.data):P.texSubImage3D(He,ye,Ge,ht,Dt,ze,be,Le,wt,Jt,At):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ye,Ge,ht,ze,be,wt,Jt,At.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ye,Ge,ht,At.width,At.height,wt,At.data):P.texSubImage2D(P.TEXTURE_2D,ye,Ge,ht,ze,be,wt,Jt,At);ee.pixelStorei(P.UNPACK_ROW_LENGTH,rn),ee.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt),ee.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),ee.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),ee.pixelStorei(P.UNPACK_SKIP_IMAGES,sr),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(He),ee.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){Y=0,H=0,X=null,ee.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class ix extends zd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Ct;e.deleteAttribute("uv");const t=new tt({side:cn}),n=new tt,s=new uu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new te(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new gi(e,n,6),o=new Wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new te(e,is(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new te(e,is(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new te(e,is(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new te(e,is(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new te(e,is(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const p=new te(e,is(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function is(i){return new Yf({color:0,emissive:16777215,emissiveIntensity:i})}const sx=JSON.parse(`[{"id":"vv_001","type":"lifestyle","text":"Become a Highly-Respected Doctor","points":25},{"id":"vv_002","type":"lifestyle","text":"Create Cutting-Edge Software","points":20},{"id":"vv_003","type":"lifestyle","text":"Become an Inspirational Teacher","points":25},{"id":"vv_004","type":"lifestyle","text":"Design Architectural Masterpieces","points":20},{"id":"vv_005","type":"lifestyle","text":"Join the Thriving Gig Economy","points":10},{"id":"vv_006","type":"lifestyle","text":"Build a Profitable Online Business","points":15},{"id":"vv_007","type":"lifestyle","text":"Create Innovative Mobile Apps","points":20},{"id":"vv_008","type":"lifestyle","text":"Develop and Sell Engaging Online Courses","points":20},{"id":"vv_009","type":"lifestyle","text":"Write a Best-Selling Novel or Memoir","points":15},{"id":"vv_010","type":"lifestyle","text":"Launch a Popular Podcast","points":15},{"id":"vv_011","type":"lifestyle","text":"Master Homebrewing and Share Your Craft","points":10},{"id":"vv_012","type":"lifestyle","text":"Become a Talented Amateur Photographer","points":10},{"id":"vv_013","type":"lifestyle","text":"Teach and Perform Salsa Dancing","points":10},{"id":"vv_014","type":"lifestyle","text":"Create and Sell Urban Gardening Kits","points":15},{"id":"vv_015","type":"lifestyle","text":"Design and Market Unique Board Games","points":15},{"id":"vv_016","type":"lifestyle","text":"Learn Calligraphy and Sell Custom Artwork","points":10},{"id":"vv_017","type":"lifestyle","text":"Become a Skilled Chef and Sell Recipe Books","points":15},{"id":"vv_018","type":"lifestyle","text":"Travel, Blog, and Sell Travel Guides","points":15},{"id":"vv_019","type":"lifestyle","text":"Restore and Sell Vintage Cars","points":10},{"id":"vv_020","type":"lifestyle","text":"Teach and Sell Scuba Diving Experiences","points":10},{"id":"vv_021","type":"lifestyle","text":"Own and Operate a Luxury Vineyard","points":10},{"id":"vv_022","type":"lifestyle","text":"Explore the World on a Private Yacht","points":10},{"id":"vv_023","type":"lifestyle","text":"Invest in and Restore Historic Properties","points":20},{"id":"vv_024","type":"lifestyle","text":"Establish a High-end Art Gallery and Collection","points":15},{"id":"vv_025","type":"lifestyle","text":"Host Exclusive Charity Galas and Events","points":20},{"id":"vv_026","type":"lifestyle","text":"Enjoy a World Tour of Prestigious Golf Courses","points":10},{"id":"vv_027","type":"lifestyle","text":"Indulge in Gourmet Culinary Tours Around the Globe","points":10},{"id":"vv_028","type":"lifestyle","text":"Start a Creative Writing Circle and Share Stories","points":10},{"id":"vv_029","type":"lifestyle","text":"Engage in Daily Meditation and Mindfulness Practices","points":10},{"id":"vv_030","type":"lifestyle","text":"Explore Hiking Trails and Discover Nature's Beauty","points":10},{"id":"vv_031","type":"lifestyle","text":"Join a Local Community Service Group and Volunteer","points":15},{"id":"vv_032","type":"lifestyle","text":"Learn and Practice Origami with Recycled Paper","points":10},{"id":"vv_033","type":"lifestyle","text":"Attend Exclusive Film Premieres and Red Carpet Events","points":10},{"id":"vv_034","type":"lifestyle","text":"Embark on a Luxury African Safari Adventure","points":10},{"id":"vv_035","type":"lifestyle","text":"Learn to Fly a Private Plane","points":10},{"id":"vv_036","type":"lifestyle","text":"Enjoy Private Ski Chalet Getaways in Exclusive Resorts","points":10},{"id":"vv_037","type":"lifestyle","text":"Become a Professional Meme Creator","points":5},{"id":"vv_038","type":"lifestyle","text":"Open an Art Gallery for Paintings by Animals","points":5},{"id":"vv_039","type":"lifestyle","text":"Start a Disco Dance Club for Robots","points":5},{"id":"vv_040","type":"lifestyle","text":"Launch a Detective Agency for Lost Socks","points":5},{"id":"vv_041","type":"lifestyle","text":"Participate in Illegal Street Racing","points":-15},{"id":"vv_042","type":"lifestyle","text":"Quit Your Job to Become a Full-Time Conspiracy Theorist","points":-20},{"id":"vv_043","type":"lifestyle","text":"Start a Collection of Exotic, Venomous Pets","points":-10},{"id":"vv_044","type":"lifestyle","text":"Putting Your Entire Fortune in a Shady Cryptocurrency","points":-20},{"id":"vv_045","type":"lifestyle","text":"Attempt to Break World Records for Unhealthy Food Consumption","points":-10},{"id":"vv_046","type":"lifestyle","text":"Pursue a Career as a Professional Couch Potato","points":-15},{"id":"vv_047","type":"lifestyle","text":"Being a Self-Proclaimed Vampire Hunter","points":-15},{"id":"vv_048","type":"lifestyle","text":"Doing World Tours of Haunted Dollhouses","points":-20},{"id":"vv_049","type":"lifestyle","text":"Having a Collection of Over 10,000 Socks with Faces","points":-10},{"id":"vv_050","type":"lifestyle","text":"Training a Team of Squirrels to Become Your Personal Assistants","points":-15},{"id":"vv_051","type":"lifestyle","text":"Investing Your Life Savings in Inflatable Bouncy Castles","points":-20},{"id":"vv_052","type":"lifestyle","text":"Attempting to Set a World Record for Most Expired Food Consumed","points":-10},{"id":"vv_053","type":"lifestyle","text":"Organizing Spontaneous Karaoke Flash Mobs at Random Public Spaces","points":-15},{"id":"vv_054","type":"vice","text":"Procrastinate Like There's No Tomorrow","points":-20},{"id":"vv_055","type":"vice","text":"Get Involved in High-stakes Gambling","points":-20},{"id":"vv_056","type":"vice","text":"Gossip Like You're a Tabloid Reporter","points":-20},{"id":"vv_057","type":"vice","text":"Neglect Personal Relationships Like a Hermit","points":-20},{"id":"vv_058","type":"vice","text":"Spend Money Like It's Going Out of Style","points":-20},{"id":"vv_059","type":"vice","text":"Work So Much You Forget Your Own Name","points":-10},{"id":"vv_060","type":"vice","text":"Take on So Many Projects, You Need a Project Manager for Your Life","points":-10},{"id":"vv_061","type":"vice","text":"Be So Competitive, You'd Race Your Own Shadow","points":-10},{"id":"vv_062","type":"vice","text":"Obsess Over Social Media Like a Digital Sherlock Holmes","points":-10},{"id":"vv_063","type":"vice","text":"Develop an Unhealthy Obsession with Garden Gnomes","points":-10},{"id":"vv_064","type":"vice","text":"Start a Spontaneous Dance Party Everywhere You Go","points":-10},{"id":"vv_065","type":"vice","text":"Attempt to Pet Every Squirrel You See","points":-10},{"id":"vv_066","type":"vice","text":"Dress Like a Superhero and Fight Imaginary Villains in Public","points":-10},{"id":"vv_067","type":"vice","text":"Become a Mime and Trap Yourself in an Invisible Box","points":-10},{"id":"vv_068","type":"vice","text":"Pretend to Be a Time Traveler and Give Ridiculous Predictions","points":-10},{"id":"vv_069","type":"vice","text":"Collect Bottle Caps, But Only from 1998","points":-5},{"id":"vv_070","type":"vice","text":"Insist on Communicating Exclusively Through Limericks","points":-5},{"id":"vv_071","type":"vice","text":"Become a Diehard Fan of an Obscure Sport","points":-5},{"id":"vv_072","type":"vice","text":"Sing Karaoke in the Middle of the Grocery Store","points":-5},{"id":"vv_073","type":"vice","text":"Obsess Over Elvish Language and Insist on Speaking It Exclusively","points":-5},{"id":"vv_074","type":"vice","text":"Napping as a Competitive Sport","points":-10},{"id":"vv_075","type":"vice","text":"Developing an Unhealthy Obsession with Cat Memes","points":-5},{"id":"vv_076","type":"vice","text":"Becoming a Professional Whistler in a Quiet Library","points":-15},{"id":"vv_077","type":"vice","text":"Collecting Every Edition of the Same Self-help Book","points":-10},{"id":"vv_078","type":"vice","text":"Hiding Dozens of Rubber Ducks in Public Fountains","points":-5},{"id":"vv_079","type":"fortune","text":"Inherit a Fortune From a Relative","points":30},{"id":"vv_080","type":"fortune","text":"Win the Lottery","points":30},{"id":"vv_081","type":"fortune","text":"Find a Rare Collectible Worth a Small Fortune","points":20},{"id":"vv_082","type":"fortune","text":"Get Promoted at Work","points":10},{"id":"vv_083","type":"fortune","text":"Land a High-paying Job","points":10},{"id":"vv_084","type":"fortune","text":"Invest in a Booming Business","points":10},{"id":"vv_085","type":"fortune","text":"Receive a Generous Gift from a Friend","points":10},{"id":"vv_086","type":"fortune","text":"Go on a Luxury Vacation Courtesy of a Sweepstakes Win","points":5},{"id":"vv_087","type":"fortune","text":"Find a $100 Bill on the Street","points":5},{"id":"vv_088","type":"fortune","text":"Get a Scholarship for an Educational Program","points":5},{"id":"vv_089","type":"fortune","text":"Discover a Hidden Talent","points":10},{"id":"vv_090","type":"fortune","text":"Receive a Lucrative Freelance Gig","points":10},{"id":"vv_091","type":"fortune","text":"Create a Viral Social Media Post","points":5},{"id":"vv_092","type":"fortune","text":"Win a Valuable Prize in a Contest","points":5},{"id":"vv_093","type":"fortune","text":"Find a Long-lost Valuable Heirloom","points":25},{"id":"vv_094","type":"badbreak","text":"Your Car Was Stolen","points":-10},{"id":"vv_095","type":"badbreak","text":"Unexpectedly Owe Back Taxes","points":-10},{"id":"vv_096","type":"badbreak","text":"You Cracked Your Smartphone Screen","points":-5},{"id":"vv_097","type":"badbreak","text":"Had Minor Fender Bender","points":-10},{"id":"vv_098","type":"badbreak","text":"Lost an Important Document","points":-5},{"id":"vv_099","type":"badbreak","text":"Bitten by an Exotic Spider","points":-10},{"id":"vv_100","type":"badbreak","text":"Fell into a Manhole","points":-10},{"id":"vv_101","type":"badbreak","text":"Accidentally Deleted Important Files","points":-5},{"id":"vv_102","type":"badbreak","text":"Locked Out of Your House","points":-5},{"id":"vv_103","type":"badbreak","text":"Spilled Coffee on Your Digital Device","points":-5},{"id":"vv_104","type":"badbreak","text":"Got Lost in a New City","points":-5},{"id":"vv_105","type":"badbreak","text":"Accidentally Dyed Hair Green","points":-5},{"id":"vv_106","type":"badbreak","text":"Lost Your Wedding Ring","points":-10},{"id":"vv_107","type":"badbreak","text":"Forgotten Anniversary","points":-5},{"id":"vv_108","type":"badbreak","text":"Stubbed Your Toe on a Solid Oak Table","points":-5},{"id":"vv_109","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_110","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_111","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_112","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_113","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_114","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_115","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_116","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_117","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0},{"id":"vv_118","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0}]`),rx=[{id:"d1_001",type:"vice",text:"Procrastinate Like There's No Tomorrow",points:-20},{id:"d1_002",type:"vice",text:"Spend Money Like It's Going Out of Style",points:-20},{id:"d1_003",type:"vice",text:"Work So Much That You Sleep Under Your Desk",points:-20},{id:"d1_004",type:"vice",text:"Be So Competitive, You'd Race Your Own Shadow",points:-10},{id:"d1_005",type:"vice",text:"Game So Much That You Treat Real People Like NPCs (Game Characters)",points:-10},{id:"d1_006",type:"vice",text:"You Howl Obscure Karaoke Songs Every Ten Minutes",points:-10},{id:"d1_007",type:"vice",text:"You Attempt to Pet Every Squirrel That You See",points:-10},{id:"d1_008",type:"vice",text:"Dress Like a Superhero and Fight Imaginary Villains in Public",points:-10},{id:"d1_009",type:"vice",text:"Pretend to Be a Time Traveler and Give Ridiculous Predictions",points:-10},{id:"d1_010",type:"vice",text:"You Wish That Napping Was A Competitive Sport",points:-10},{id:"d1_011",type:"badbreak",text:"Your Car Was Stolen",points:-10},{id:"d1_012",type:"badbreak",text:"Unexpectedly Owe Back Taxes",points:-10},{id:"d1_013",type:"badbreak",text:"You Cracked Your Smartphone Screen",points:-5},{id:"d1_014",type:"badbreak",text:"Had Minor Fender Bender",points:-10},{id:"d1_015",type:"badbreak",text:"Lost An Important Document",points:-5},{id:"d1_016",type:"badbreak",text:"You Lost Your Keys",points:-5},{id:"d1_017",type:"badbreak",text:"Spilled Coffee On Your Digital Device",points:-5},{id:"d1_018",type:"badbreak",text:"Stubbed Your Toe",points:-5},{id:"d1_019",type:"fortune",text:"Receive An Inheritance From A Distant Relative",points:25},{id:"d1_020",type:"fortune",text:"Win The Lottery",points:25},{id:"d1_021",type:"fortune",text:"Go on a Luxury Vacation Courtesy of a Sweepstakes Win",points:15},{id:"d1_022",type:"fortune",text:"You Become A Local Celebrity",points:15},{id:"d1_023",type:"fortune",text:"Receive Multiple Scholarships For An Educational Program",points:15},{id:"d1_024",type:"fortune",text:"Land A High-Paying Job",points:15},{id:"d1_025",type:"fortune",text:"Invest In A Booming Business",points:15},{id:"d1_026",type:"fortune",text:"Receive A Generous Gift From Your Best Friend",points:5},{id:"d1_027",type:"fortune",text:"Discover A Hidden Talent",points:5},{id:"d1_028",type:"fortune",text:"Start A Lucrative Side Hustle",points:5},{id:"d1_029",type:"lifestyle",text:"You Host Charity Galas For Non-Profit Organizations",points:25},{id:"d1_030",type:"lifestyle",text:"Become A World Renown Artist",points:25},{id:"d1_031",type:"lifestyle",text:"Become A Highly-Respected Doctor",points:25},{id:"d1_032",type:"lifestyle",text:"Create Cutting-Edge Software",points:20},{id:"d1_033",type:"lifestyle",text:"Design Architectural Masterpieces",points:20},{id:"d1_034",type:"lifestyle",text:"Become A Popular Content Creator",points:20},{id:"d1_035",type:"lifestyle",text:"Write A Best-Selling Novel Or Memoir",points:15},{id:"d1_036",type:"lifestyle",text:"Launch A Popular Podcast",points:15},{id:"d1_037",type:"lifestyle",text:"Travel The World And Share Your Experiences",points:10},{id:"d1_038",type:"lifestyle",text:"Create And Sell Urban Gardening Kits",points:15},{id:"d1_039",type:"lifestyle",text:"Design And Market Unique Board Games",points:15},{id:"d1_040",type:"lifestyle",text:"Explore The Seven Seas On A Private Yacht",points:10},{id:"d1_041",type:"lifestyle",text:"Master Homebrewing And Share Your Craft",points:10},{id:"d1_042",type:"lifestyle",text:"Restore And Sell Vintage Cars",points:10},{id:"d1_043",type:"lifestyle",text:"Teach And Sell Scuba Diving Experiences",points:10},{id:"d1_044",type:"lifestyle",text:"Learn Calligraphy And Sell Custom Artwork",points:10},{id:"d1_045",type:"lifestyle",text:"Become A Talented Amateur Photographer",points:10},{id:"d1_046",type:"lifestyle",text:"Indulge In Gourmet Culinary Tours Around The Globe",points:10},{id:"d1_047",type:"lifestyle",text:"Quit Your Job To Become A Full-Time Conspiracy Theorist",points:-20},{id:"d1_048",type:"lifestyle",text:"Launch a Detective Agency for Lost Socks",points:10},{id:"d1_049",type:"lifestyle",text:"Doing World Tours Of Haunted Dollhouses",points:-20},{id:"d1_050",type:"lifestyle",text:"Participate In Illegal Street Racing",points:-15},{id:"d1_051",type:"lifestyle",text:"Pursue A Career As A Professional Couch Potato",points:-15},{id:"d1_052",type:"lifestyle",text:"Start A Collection Of Bizzare And Venomous Pets",points:-10},{id:"d1_053",type:"lifestyle",text:"Set a World Record for Most Expired Food Consumed",points:-15},{id:"d1_054",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_055",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_056",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_057",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_058",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0}],ax=["fortune","vice","badbreak","lifestyle","action"],Qc={master:sx,deck1:rx,callCycle:ax},ox=new lu,cs={},Ja=new Map,lx={fortune:"./assets/templates/fortune_blank_clean.png",vice:"./assets/templates/vice_blank_clean.png",vice_n10:"./assets/templates/vice_n10_clean.png",badbreak:"./assets/templates/badbreak_blank_clean.png",life_p25:"./assets/templates/lifestyle_p25_clean.png",life_p20:"./assets/templates/lifestyle_p20_clean.png",life_p10:"./assets/templates/lifestyle_p10_clean.png",life_n10:"./assets/templates/lifestyle_n10_clean.png",life_n15:"./assets/templates/lifestyle_n15_clean.png",wild_trade:"./assets/templates/wild_trade.png",wild_hijack:"./assets/templates/wild_hijack.png",wild_pass:"./assets/templates/wild_pass.png",wild_virtue:"./assets/templates/wild_virtue.png",wild_bury:"./assets/templates/wild_bury.png",back:"./assets/templates/docx_image3.png"};function cx(){return Promise.all(Object.entries(lx).map(([i,e])=>new Promise(t=>{ox.load(e,n=>{n.colorSpace=Pt,cs[i]=n.image,t()},void 0,()=>t())})))}function dx(i){return i>=25?"life_p25":i>=18?"life_p20":i>=5?"life_p10":i>=-12?"life_n10":"life_n15"}function ux(i=""){const e=i.toLowerCase();return e.includes("swap")?"wild_trade":e.includes("hijack")?"wild_hijack":e.includes("pass")?"wild_pass":e.includes("virtue")?"wild_virtue":e.includes("bury")?"wild_bury":"wild_trade"}function jc(i,e,t){const n=document.createElement("canvas");n.width=1,n.height=1;const s=n.getContext("2d");s.drawImage(i,Math.floor(e),Math.floor(t),1,1,0,0,1,1);const r=s.getImageData(0,0,1,1).data;return`rgb(${r[0]},${r[1]},${r[2]})`}function Tu(i,e,t,n,s,r,a){const o=e.toUpperCase().split(/\s+/),l=[];let c="";for(const d of o){const u=c?`${c} ${d}`:d;i.measureText(u).width>t&&c?(l.push(c),c=d):c=u}if(c&&l.push(c),l.length>n){const d=l.slice(0,n);let u=d[n-1];for(;i.measureText(u+"…").width>t&&u.length>4;)u=u.slice(0,-1);d[n-1]=u+"…",l.length=0,l.push(...d)}l.forEach((d,u)=>i.fillText(d,a,s+u*r))}function wu(i,e,t,n,s,r="#253b3a"){const[a,o,l,c]=s;i.save(),i.font=`900 ${Math.round(e*.082)}px 'Trebuchet MS', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=e*.01,i.strokeStyle=r,i.strokeText(n,a+l/2,o+c/2),i.fillStyle="#f7e8c8",i.fillText(n,a+l/2,o+c/2),i.restore()}function hx(i){const e=cs.fortune;if(!e)return null;const t=e.width,n=e.height,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.drawImage(e,0,0);const a=jc(e,t*.5,n*.53),o=jc(e,t*.2,n*.1);r.fillStyle=a,r.fillRect(t*.14,n*.54,t*.72,n*.2);for(let c=0;c<500;c++)r.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,r.fillRect(t*.14+Math.random()*t*.72,n*.54+Math.random()*n*.2,3,3);r.fillStyle=o,r.fillRect(t*.05,n*.055,t*.38,n*.115);const l=`${i.points>=0?"+":""}${i.points} pts`;return wu(r,t,n,l,[t*.05,n*.055,t*.38,n*.115]),r.fillStyle="#1b2222",r.font=`800 ${Math.round(t*.052)}px 'Trebuchet MS', sans-serif`,r.textAlign="center",Tu(r,i.text,t*.66,4,n*.6,n*.05,t/2),s}function fx(i){if(i.type==="action"){const u=ux(i.text);if(cs[u])return cs[u]}let e="fortune";i.type==="lifestyle"?e=dx(i.points):i.type==="vice"?e=i.points>=-10?"vice_n10":"vice":i.type==="badbreak"&&(e="badbreak");const t=cs[e]||cs.fortune;if(!t)return hx(i);const n=t.width,s=t.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(t,0,0);let o,l,c;i.type==="fortune"||i.type==="badbreak"?(o=[n*.04,s*.05,n*.4,s*.13],l=[s*.6,s*.052],c="#1b2222"):i.type==="lifestyle"?(o=[n*.26,s*.85,n*.48,s*.105],l=[s*.6,s*.054],c="#1b2222"):(o=[n*.54,s*.855,n*.42,s*.115],l=[s*.6,s*.054],c="#f7f3ea");const d=`${i.points>=0?"+":""}${i.points} pts`;return wu(a,n,s,d,o,i.type==="vice"?"#1b2222":"#253b3a"),a.fillStyle=c,a.font=`800 ${Math.round(n*.052)}px 'Trebuchet MS', sans-serif`,a.textAlign="center",Tu(a,i.text,n*.68,4,l[0],l[1],n/2),r}function Au(i){if(Ja.has(i.id))return Ja.get(i.id);const e=fx(i);let t;return e instanceof HTMLCanvasElement?t=new oi(e):(t=new Kt(e),t.needsUpdate=!0),t.colorSpace=Pt,t.minFilter=fn,t.magFilter=Ut,t.anisotropy=16,t.needsUpdate=!0,Ja.set(i.id,t),t}function px(i){const e=Au(i);return e.image instanceof HTMLCanvasElement?e.image.toDataURL("image/jpeg",.86):e.image.src}const Za=new Map;function mx(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new oi(n);return s.colorSpace=Pt,s.minFilter=fn,s.magFilter=Ut,s.generateMipmaps=!0,s.anisotropy=16,s.needsUpdate=!0,s}function li(i,e,t,n){return Za.has(i)||Za.set(i,mx(e,t,n)),Za.get(i)}function nr(i="#f0e2c6",e="#d8c8a6",t="#c4b392"){return li("tile_"+i+e,512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);const a=4,o=s/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){n.fillStyle=(c+l)%2?i:e,n.fillRect(c*o+3,l*o+3,o-6,o-6);for(let d=0;d<60;d++)n.fillStyle=`rgba(90,70,40,${Math.random()*.04})`,n.fillRect(c*o+4+Math.random()*(o-8),l*o+4+Math.random()*(o-8),2,2)}})}const ed=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function er(i,e="#253b3a",t="#f3e7d0",n=2048,s=384,r=108){const a=ed(e),o=ed(t);return li("chalk_"+i+a+o,n,s,(l,c,d)=>{l.fillStyle=a,l.fillRect(0,0,c,d);for(let m=0;m<800;m++)l.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,l.fillRect(Math.random()*c,Math.random()*d,2,2);for(let m=0;m<8;m++)l.fillStyle=`rgba(255,255,255,${.006+Math.random()*.012})`,l.beginPath(),l.ellipse(Math.random()*c,Math.random()*d,50+Math.random()*120,14,Math.random(),0,Math.PI*2),l.fill();let u=r;for(l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;l.measureText(i).width>c-90&&u>22;)u-=3,l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;const h=i.split(/\s+/),p=h.map(m=>l.measureText(m).width),_=p.reduce((m,v)=>m+v,0)+(h.length-1)*u*.26;let x=c/2-_/2;l.textAlign="center",l.textBaseline="middle",h.forEach((m,v)=>{l.save(),l.translate(x+p[v]/2,d/2+(Math.random()-.5)*u*.12),l.rotate((Math.random()-.5)*.09),l.lineWidth=Math.max(3,u*.1),l.lineJoin="round",l.strokeStyle=o,l.strokeText(m,0,0),l.fillStyle=o,l.fillText(m,0,0),l.restore(),x+=p[v]+u*.26}),l.strokeStyle="#f4cd68",l.lineWidth=6,l.lineCap="round",l.beginPath();const g=d*.78;l.moveTo(c*.18,g);for(let m=c*.18;m<=c*.82;m+=24)l.lineTo(m,g+Math.sin(m*.045)*4);l.stroke()})}function gx(i,e,t,n,s="stars"){return li("cereal_"+i,512,640,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=n,r.fillRect(0,0,a,110),r.strokeStyle="#253b3a",r.lineWidth=10,r.strokeRect(6,6,a-12,o-12),r.fillStyle="#f3e7d0",r.fillRect(0,100,a,12),r.fillRect(0,o-40,a,12),r.save(),r.fillStyle="#ead9b8",r.strokeStyle="#253b3a",r.lineWidth=5;for(let c=0;c<11;c++){const d=60+Math.random()*(a-120),u=160+Math.random()*(o-260),h=10+Math.random()*16;if(s==="o")r.beginPath(),r.arc(d,u,h,0,Math.PI*2),r.stroke();else if(s==="wedges")r.beginPath(),r.moveTo(d-h,u+h),r.lineTo(d+h,u+h),r.lineTo(d,u-h),r.closePath(),r.fill(),r.stroke();else{r.beginPath();for(let p=0;p<10;p++){const _=p*Math.PI/5,x=p%2?h*.45:h;p?r.lineTo(d+Math.cos(_)*x,u+Math.sin(_)*x):r.moveTo(d+Math.cos(_)*x,u+Math.sin(_)*x)}r.closePath(),r.fill(),r.stroke()}}r.restore(),r.textAlign="center",r.fillStyle="#f7e8c8",r.strokeStyle="#253b3a",r.lineWidth=8;let l=74;for(r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.measureText(i).width>a-40&&l>30;)l-=3,r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.strokeText(i,a/2,78),r.fillText(i,a/2,78),r.fillStyle="#253b3a",r.beginPath(),r.moveTo(a*.22,o*.63),r.quadraticCurveTo(a*.5,o*.78,a*.78,o*.63),r.lineTo(a*.72,o*.72),r.quadraticCurveTo(a*.5,o*.8,a*.28,o*.72),r.closePath(),r.fill(),r.fillStyle="#253b3a",r.font='900 32px "Trebuchet MS", sans-serif',r.fillText(e,a/2,o*.88)})}function Ci(i,e,t="#f3e7d0",n="#2f7d79"){return li("label_"+i,256,256,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.fillRect(0,0,r,54),s.fillRect(0,a-34,r,34),s.strokeStyle="#253b3a",s.lineWidth=7,s.strokeRect(5,5,r-10,a-10),s.fillStyle="#f7e8c8",s.textAlign="center",s.font='900 28px "Trebuchet MS", sans-serif',s.fillText(i,r/2,38),s.fillStyle="#253b3a",s.font='800 26px "Trebuchet MS", sans-serif',s.fillText(e,r/2,a*.58)})}function hn(i="#c69a62"){return li("wood_"+i,256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let s=0;s<50;s++){e.strokeStyle=`rgba(80,50,20,${.03+Math.random()*.06})`,e.lineWidth=1+Math.random()*3,e.beginPath();const r=Math.random()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+6,t*.6,r-6,t,r+2),e.stroke()}})}function _x(i="#c99a68"){return li("woodpanel_"+i,512,512,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);const s=12,r=t/s;for(let a=0;a<s;a++){const o=.92+a*7%5*.035;e.fillStyle=`rgba(${Math.round(201*o)},${Math.round(154*o)},${Math.round(104*o)},1)`,e.fillRect(a*r+2,0,r-4,n),e.fillStyle="rgba(60,38,20,.45)",e.fillRect(a*r,0,2,n),e.fillRect(a*r+r-2,0,2,n);for(let l=0;l<10;l++){e.strokeStyle=`rgba(80,48,22,${.03+Math.random()*.05})`,e.lineWidth=1+Math.random()*2;const c=a*r+6+Math.random()*(r-12);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+5,n*.3,c-5,n*.7,c+2,n),e.stroke()}e.fillStyle="rgba(50,34,20,.5)";for(const l of[12,n-12])e.beginPath(),e.arc(a*r+r/2,l,2.5,0,Math.PI*2),e.fill()}})}function td(i="#2d3a4a",e="#6a7686"){return li("pin_"+i+e,256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.strokeStyle=e,t.lineWidth=3;for(let r=10;r<n;r+=26)t.beginPath(),t.moveTo(r,0),t.lineTo(r,s),t.stroke()})}function la(i="#d97a6c",e="#f3e7d0"){return li("awning_"+i+e,512,256,(t,n,s)=>{for(let r=0;r<n;r+=64)t.fillStyle=r/64%2?i:e,t.fillRect(r,0,64,s);t.strokeStyle="#253b3a",t.lineWidth=6,t.beginPath(),t.moveTo(0,s-10),t.lineTo(n,s-10),t.stroke()})}function xx(){return li("rind",512,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#f7c85c"),n.addColorStop(.5,"#efb03b"),n.addColorStop(1,"#d99224"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<900;s++)i.fillStyle=`rgba(140,80,10,${Math.random()*.05})`,i.fillRect(Math.random()*e,Math.random()*t,3,3)})}let Qa=null;function vx(){if(Qa)return Qa;const e=new lu().load("./assets/textures/floor_stone.jpg");return e.colorSpace=Pt,e.wrapS=e.wrapT=hs,e.repeat.set(5,5),e.minFilter=fn,e.magFilter=Ut,e.anisotropy=16,Qa=e,e}function Ru(i=15917256,e=.78){return new tt({map:vx(),color:i,roughness:e})}function Ce(i,e={}){return new tt({color:i,roughness:e.roughness??.8,metalness:e.metalness??.04,...e})}function et(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new te(new Ct(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function qt(i,e,t,n,s=0,r=0,a=0,o=16){const l=new te(new Ot(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function yn(i,e,t,n,s,r,a,o,l=70){const c=new te(new Bt(e,t),new Gt({toneMapped:!1,map:er(i,n,s,1024,192,l),side:St}));return c.position.set(r,a,o),c}function ma(i,e,t,n,s,r=6.2){i.add(et(20,.2,22,Ru(15785156,.8),0,-.1,0,!1));const a=Ce(t);i.add(et(20,r,.3,a,0,r/2,-10.8,!1)),i.add(et(.3,r,22,a,-9.9,r/2,0,!1)),i.add(et(.3,r,22,a,9.9,r/2,0,!1)),i.add(et(20,.28,.34,Ce(s),0,2.3,-10.6)),i.add(yn(n,7.4,1.25,2439994,15984592,0,r-.85,-10.58,64))}function Cu(i,e,t,n,s,r,a){const o=Ce(2439994),l=Ce(hn(r));for(const c of[-s/2+.2,0,s/2-.2])i.add(et(.1,n*.98+.3,.1,o,e-.55,(n*.98+.3)/2,c+t)),i.add(et(.1,n*.98+.1,.1,o,e+.55,(n*.98+.3)/2,c+t));for(let c=0;c<n;c++){const d=.42+c*.98;i.add(et(1.24,.09,s,l,e,d,t)),a&&a(i,e,d+.09,t,s,c)}}function Pu(i,e,t){for(const[n,s]of t){i.add(qt(.02,.02,.9,Ce(2439994),n,5,s));const r=new te(new _t(.24,16,12),Ce(e,{emissive:e,emissiveIntensity:.55}));r.position.set(n,4.5,s),i.add(r)}}function Lu(i,e=16043368){for(let t=0;t<13;t++){const n=new te(new _t(.06,8,6),Ce(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-6.4+t*1.05,4.5-Math.sin(t/12*Math.PI)*.45,-7.2),i.add(n)}}function Sx(i){ma(i,null,15784160,"SCOOP & SMILE · ICE CREAM",16033469),i.add(yn("SAMPLE THE SCOOPS",2.6,.5,16033469,"#253b3a",-4.6,3.6,-10.57)),i.add(yn("WAFFLE CONES!",2.6,.5,10148296,"#253b3a",4.6,3.6,-10.57));const e=[16172738,15971008,15378120,14133464,12039908];for(let s=0;s<5;s++)i.add(et(.92,.95,1.5,Ce(e[s],{roughness:.55}),-2.1+s*1.05,.48,-6.3));i.add(et(5.3,.12,1.65,Ce(15258808,{roughness:.4}),0,1.02,-6.3));const t=[16377766,16167108,11985097,14136296,15976074,15262680];for(let s=0;s<6;s++){const r=qt(.3,.28,.14,Ce(12568780,{metalness:.5}),-2+s%3*1.35,1.1,-6.5+Math.floor(s/3)*.55,18);i.add(r);for(let a=0;a<3;a++){const o=new te(new _t(.16,12,10),Ce(t[s],{roughness:.7}));o.position.set(r.position.x+(a-1)*.16,1.24,r.position.z),o.castShadow=!0,i.add(o)}}for(let s=0;s<8;s++){const r=new te(new xn(.1,.3,12),Ce(14197598));r.position.set(2.6+s%4*.22,1.18,-6.7+Math.floor(s/4)*.3),r.rotation.x=Math.PI,i.add(r)}const n=[16033469,10148296,16043368,9260467];for(let s=0;s<4;s++){i.add(qt(.16,.16,.34,Ce(15398644,{transparent:!0,opacity:.55,roughness:.1}),3.1+s*.4,1.2,-5.4));for(let r=0;r<5;r++){const a=et(.05,.05,.05,Ce(n[s]),3.1+(s-2)*.04+(Math.random()-.5)*.2,1.08+r*.05,-5.4,!1);i.add(a)}}for(const[s,r]of[[-4.2,3.2],[4.4,4],[-5,-2.5]])i.add(qt(.06,.06,.78,Ce(16033469),s,.39,r)),i.add(qt(.62,.62,.08,Ce(15258808,{roughness:.4}),s,.8,r,20));i.add(et(14,.5,.06,Ce(16043368),0,3.3,-10.55,!1)),Pu(i,16769712,[[-3.5,-4],[0,-4],[3.5,-4]])}function Mx(i){ma(i,null,15260911,"MOON & MANTLE · CRYSTALS & REIKI",9260467,6.6),i.add(yn("AMETHYST · ROSE QUARTZ · CITRINE",3,.5,9260467,"#f7e8c8",-4.4,3.6,-10.57,46)),i.add(yn("REIKI SESSIONS",2.4,.5,16043368,"#253b3a",4.4,3.6,-10.57,56));const e=[10186179,15181764,16044938,8376772,9680866,14275302];for(const n of[-6.4,-8.2,6.4,8.2])Cu(i,n,-1,4,13,"#6b5b6e",(s,r,a,o,l,c)=>{for(let d=0;d<11;d++){const u=o-l/2+.7+d*1.2,h=e[(d+c+n)%e.length];if((d+c)%3===0){const p=new te(new xn(.16,.55,6),Ce(h,{roughness:.2,metalness:.1,transparent:!0,opacity:.9}));p.position.set(r,a+.28,u),p.castShadow=!0,s.add(p)}else{const p=new te(new xs(.14+d%3*.03,0),Ce(h,{roughness:.25}));p.position.set(r,a+.12,u),p.castShadow=!0,s.add(p)}}});for(let n=0;n<12;n++){const s=.2+n%4*.11;i.add(qt(.09,.09,s,Ce(16181200),-3+n*.55,1+s/2,-9.9));const r=new te(new _t(.035,8,6),Ce(16765286,{emissive:16756794,emissiveIntensity:1.2}));r.position.set(-3+n*.55,1.02+s,-9.9),i.add(r)}i.add(qt(.42,.3,.22,Ce(13214537,{metalness:.6,roughness:.3}),-2.6,1.18,-5.2,20)),i.add(et(2,.12,1.4,Ce(hn("#7a6758")),2.4,.86,-5.2));for(let n=0;n<5;n++){const s=et(.3,.02,.46,Ce(15984592),1.9+n*.28,.94,-5.2,!1);s.rotation.y=(n-2)*.12,i.add(s)}const t=new te(new ri(.7,.09,10,28,Math.PI*1.3),Ce(16043368,{metalness:.5}));t.position.set(0,4.6,-10.5),t.rotation.z=-.4,i.add(t);for(const[n,s]of[[-5.6,4.2],[-4.2,4.8]]){const r=qt(.55,.55,.16,Ce(11967188),n,.1,s,20);i.add(r)}}function yx(i){ma(i,null,15785186,"SWEET PEACH · CAKES & PASTRIES",14913445);const e=new te(new ri(2.2,.22,10,32,Math.PI),Ce(15976916));e.position.set(0,2.6,-10.4),i.add(e),i.add(et(4.8,1,1.2,Ce(16445931),0,.5,-6.4)),i.add(et(4.9,.9,1.25,Ce(13625060,{transparent:!0,opacity:.35,roughness:.1}),0,1.45,-6.4));const t=[16176864,16049072,14084304,15061742];for(let n=0;n<4;n++){const s=-1.8+n*1.2;i.add(qt(.38,.42,.22,Ce(15128248),s,1.06,-6.4,18)),i.add(qt(.32,.36,.2,Ce(t[n]),s,1.25,-6.4,18)),i.add(qt(.2,.24,.18,Ce(t[n]),s,1.44,-6.4,18));const r=new te(new _t(.07,10,8),Ce(14241628));r.position.set(s,1.58,-6.4),i.add(r)}for(let n=0;n<3;n++){const s=new te(new xn(.12,.36,12),Ce(15984592));s.position.set(-3.2+n*.3,1.2,-5.2),s.rotation.x=Math.PI,i.add(s)}i.add(qt(.5,.5,.08,Ce(16043368,{metalness:.4}),3,1,-5,20)),i.add(et(3.4,.12,.7,Ce(hn("#c69a62")),4.2,.92,2.6)),i.add(yn("SWEET PEACH",3.2,.6,14913445,"#f7e8c8",0,4.5,-10.5,76)),Pu(i,16767392,[[-3,-4],[3,-4]])}function Iu(i,e){const t=new te(new Bt(60,26),new Gt({color:1846342,side:St}));t.position.set(0,11,-19),i.add(t),i.add(et(40,2.6,.6,Ce(3104074),0,1.3,-13.5)),i.add(et(40,.45,.7,Ce(e),0,2.35,-13.4));for(const s of[-1,1])for(let r=0;r<4;r++){const a=s*(7.5+r*1.15),o=.55+r*.62;i.add(et(1.15,.22,17,Ce(r%2?9133628:10316613),a,o,0));for(let l=0;l<9;l++){const c=new te(new ua(.16,.22,4,8),Ce([16043368,14252652,4038347,15984592][l%4]));c.position.set(a,o+.36,-7+l*1.7),i.add(c)}}for(let s=0;s<3;s++)i.add(et(20,.22,1.1,Ce(9133628),0,.55+s*.62,-11-s*1.1));const n=et(5.2,2.4,.3,Ce(1909284),0,4.6,-13.1);i.add(n),i.add(et(4.6,.35,.06,Ce(e,{emissive:e,emissiveIntensity:.4}),0,5.1,-12.92,!1));for(let s=0;s<6;s++)i.add(et(.45,.45,.06,Ce(16043368,{emissive:16043368,emissiveIntensity:.35}),-1.7+s*.7,4.3,-12.92,!1));for(const s of[-11,11]){i.add(qt(.12,.16,8,Ce(5989480),s,4,-9));const r=et(2.4,.7,.4,Ce(15266047,{emissive:14215423,emissiveIntensity:.7}),s,8.1,-9);i.add(r)}}function bx(i){i.add(et(20,.2,22,new tt({map:nr("#6f7375","#666a6c","#585c5e"),roughness:.95}),0,-.1,0,!1)),Iu(i,14241597);const e=Ce(15909198,{roughness:.55});i.add(et(6.4,3.2,2.6,e,0,1.7,-7.6)),i.add(et(6.6,.18,2.8,Ce(15246636),0,3.35,-7.6)),i.add(et(4.2,1.6,.1,Ce(1911852),0,2.1,-6.27,!1));const t=new te(new Ct(5,.1,1.3),new tt({map:la("#d94f3d","#f6e7c8")}));t.position.set(0,3,-5.6),t.rotation.x=.28,t.castShadow=!0,i.add(t),i.add(yn("TACOS · 3 FOR $5 · FRESH DAILY",4,.7,2439994,16043368,0,4.1,-6.2,48)),i.add(et(4.6,.12,.7,Ce(hn("#b88953")),0,1.28,-5.9));for(let n=0;n<5;n++)i.add(qt(.11,.11,.24,Ce([14241597,15246636,8368233,12597547,16043368][n]),-1.7+n*.85,1.46,-5.9));i.add(et(1.6,.1,.6,Ce(4869970,{metalness:.5}),1.5,1.42,-6));for(let n=0;n<12;n++){const s=new te(new _t(.09,8,6),Ce(15895595));s.position.set(-2.6+n*.48,3.2-Math.sin(n/11*Math.PI)*.25,-5.55),i.add(s)}for(const n of[1.5,4]){i.add(et(3,.12,1,Ce(hn("#a87c4c")),-3.6,.8,n)),i.add(et(3,.12,1,Ce(hn("#a87c4c")),3.6,.8,n));for(const s of[-4.6,-2.6,2.6,4.6])i.add(et(.12,.8,.12,Ce(7032628),s,.4,n))}Lu(i,16764006),i.add(yn("THE WHEEL & WRAP · STREET KITCHEN",7,1,2439994,16043368,0,5.3,-10.6,50))}function Ex(i){i.add(et(20,.2,22,new tt({map:nr("#dfe8d8","#d0dcc9","#b8c6b0"),roughness:.9}),0,-.1,0,!1)),Iu(i,9425077);const e=Ce(9425077,{roughness:.5});i.add(et(6,3,2.5,e,0,1.6,-7.6)),i.add(et(6.2,.18,2.7,Ce(7059096),0,3.15,-7.6)),i.add(et(4,1.5,.1,Ce(1911852),0,2.05,-6.32,!1));const t=new te(new Ct(4.8,.1,1.2),new tt({map:la("#f2a65a","#f7f1df")}));t.position.set(0,2.9,-5.6),t.rotation.x=.3,i.add(t),i.add(yn("SQUEEZE · BLEND · SMILE",4.2,.65,3112313,"#f7e8c8",0,3.9,-6.2,54)),i.add(et(4.4,.12,.65,Ce(hn("#c69a62")),0,1.25,-5.9));for(let s=0;s<3;s++)i.add(qt(.18,.16,.3,Ce(15398644,{transparent:!0,opacity:.6}),-1.4+s*1.4,1.48,-5.9)),i.add(et(.16,.12,.16,Ce(12568780,{metalness:.4}),-1.4+s*1.4,1.7,-5.9));const n=[15902298,14241628,10212203,15909198];for(let s=0;s<4;s++){const r=-4.5+s*3;i.add(et(1.3,.42,.9,Ce(hn("#b88953")),r,.32,-4.4));for(let a=0;a<7;a++){const o=new te(new _t(.13,10,8),Ce(n[s]));o.position.set(r-.45+a%4*.28,.58+Math.floor(a/4)*.16,-4.6+Math.floor(a/4)*.3),o.castShadow=!0,i.add(o)}}for(let s=0;s<6;s++)i.add(qt(.08,.06,.24,Ce(16249311),2.2,1.5+s*.02,-5.7,10));Lu(i,11069135),i.add(yn("FRESH SQUEEZE CORNER",6.6,.9,2439994,9425077,0,5.1,-10.6,56))}function Tx(i){ma(i,null,15326406,"THE READING NOOK · BOOKS & RECORDS",10185546),i.add(yn("STAFF PICKS · USED & NEW",3,.5,10185546,"#f7e8c8",-4.4,3.6,-10.57,48)),i.add(yn("LISTENING CORNER",2.6,.5,4038347,"#f7e8c8",4.4,3.6,-10.57,54));const e=[12872538,6130294,13738570,7045032,10185626,11903367];for(const n of[-6.2,-8.2,6.2,8.2])Cu(i,n,-1,4,13,"#8b6547",(s,r,a,o,l,c)=>{for(let d=0;d<15;d++){const u=o-l/2+.5+d*.82,h=.3+(d*3+c)%4*.07,p=et(.22,h,.5,Ce(e[(d+c+n)%e.length]),r,a+h/2,u);p.rotation.z=d%7===0?.12:0,s.add(p)}});i.add(et(3.2,.12,1.8,Ce(hn("#a87c4c")),0,.92,0));for(let n=0;n<6;n++){const s=et(.7,.04,.5,Ce(e[n]),-1.1+n%3*1.1,1,-.4+Math.floor(n/3)*.8,!1);s.rotation.y=(n-2)*.08,i.add(s)}i.add(et(1.1,.5,1.1,Ce(8084108,{roughness:.95}),-5.4,.35,3.8)),i.add(et(1,.7,.2,Ce(8084108),-5.4,.75,4.3)),i.add(et(.9,.12,.7,Ce(5981750),5,1.1,-5));const t=qt(.32,.32,.02,Ce(1909284),5,1.18,-5,24);i.add(t);for(const[n,s]of[[-3.5,-4],[0,-4],[3.5,-4]]){i.add(qt(.02,.02,.8,Ce(2439994),n,5,s));const r=new te(new xn(.36,.28,14),Ce(15255946,{emissive:15255946,emissiveIntensity:.35}));r.position.set(n,4.5,s),r.rotation.x=Math.PI,i.add(r)}}const wx={ice:Sx,crystal:Mx,cake:yx,taco:bx,juice:Ex,books:Tx};function Ax(i,e){const t=wx[i];t&&t(e)}function Rx(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Is="#253b3a";function Cx(i,e,t,n=1024,s=288){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.fillStyle=e,a.beginPath(),a.moveTo(8,14),a.lineTo(n-14,6),a.lineTo(n-6,s-14),a.lineTo(n*.62,s-5),a.lineTo(n*.3,s-8),a.lineTo(6,s-10),a.closePath(),a.fill();for(let c=0;c<500;c++)a.fillStyle=`rgba(90,65,35,${Math.random()*.035})`,a.fillRect(Math.random()*n,Math.random()*s,2,2);a.save(),a.translate(52,8),a.rotate(-.35),a.fillStyle="rgba(244,237,214,.7)",a.fillRect(-28,-7,56,14),a.restore(),a.save(),a.translate(n-52,s-8),a.rotate(.3),a.fillStyle="rgba(244,237,214,.65)",a.fillRect(-28,-7,56,14),a.restore();let o=92;for(a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.measureText(i).width>n-54&&o>22;)o-=3,a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.textAlign="center",a.textBaseline="middle",a.lineWidth=Math.max(3,o*.1),a.lineJoin="round",a.strokeStyle=t,a.strokeText(i,n/2,s/2),a.fillStyle=t,a.fillText(i,n/2,s/2),a.strokeStyle="#d97a6c",a.lineWidth=4,a.beginPath();for(let c=0;c<8;c++){const d=c*Math.PI/4,u=c%2?4:10,h=n-40,p=22;c?a.lineTo(h+Math.cos(d)*u,p+Math.sin(d)*u):a.moveTo(h+Math.cos(d)*u,p+Math.sin(d)*u)}a.closePath(),a.stroke();const l=new oi(r);return l.colorSpace=Pt,l}function Br(i,e,t,n,s,r,a,o,l,c=0){const d=new te(new Bt(o,l),new Gt({toneMapped:!1,map:Cx(e,t,n),side:St}));return d.position.set(s,r,a),d.rotation.y=c,i.add(d),d}const nd=[["LOST SOCKS DETECTIVE AGENCY","NO BAD DECISIONS","PROFESSIONAL COUCH POTATO"],["SHADY CRYPTO NOT ACCEPTED","EVERYTHING MUST GO","EMPLOYEES ONLY"],["BURNING BONUSES","ASK ABOUT OUR GNOMES","CAFFEINE IS A VIRTUE"],["BALANCED LIFE IN PROGRESS","JACKPOT TUESDAY","WIN A LUXURY VACATION"],["ONE SCOOP = ONE CHOICE","FREE SPRINKLES FRIDAY","CONE-SEQUENCE: DELICIOUS"],["AURA PHOTOS WHILE YOU WAIT","SAGE SALE TODAY","NO REFUNDS ON VIRTUES"],["CAKE +25 PTS","FROSTING IS A LIFESTYLE","EAT THE RIND, GAIN WISDOM"],["FRESH TORTILLAS 24/7","ELOTE IS A LIFESTYLE","TIP YOUR BANKER"],["SQUEEZE THE DAY","BLEND RESPONSIBLY","NO ADDED SUGAR, HONEST"],["BOOKS: 3 FOR $5","PLEASE RETURN ON TIME","SILENCE IS A VIRTUE"]],id=["#f4cd68","#8d4db3","#d97a6c","#3d9ecb","#f4a6bd","#9ad9c8","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function ja(i,e,t,n,s){if(!n.length)return;const r=new gi(e,t,n.length),a=new Wt,o=new rt;n.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.sx??l.s??1,l.sy??l.s??1,l.sz??l.s??1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),s&&(o.setHex(s[c]),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,i.add(r)}function Px(i,e,t=1){const n=Rx(t*7919+13),s=nd[e%nd.length],r=id[e%id.length],a=e===7||e===8;a||s.forEach((v,y)=>{Br(i,v,y===1?r:y===0?Is:"#f6f0e0",y===0?"#f4cd68":y===1?"#f7e8c8":Is,-5.6+y*5.6,4.24,-10.52,3.3,.52)}),a||Br(i,["TODAY ONLY · 25% OFF","BUY 2 GET 1","SPECIAL: 99¢","FRESH DAILY","ALL SALES FINAL","DOUBLE POINTS","FREE SAMPLE","CASH ONLY","OPEN 24 HR","MEMBER DEAL"][e%10],"#f4cd68",Is,7,2.45,-10.51,2.8,.52);const o=[16043368,9260467,14252652,4038347,16033469,10148296,14913445,15909198,8376772,12872538],l=o[e%o.length],c=new st;c.position.set(-3.9,0,-4.6);const d=new te(new Ct(1.1,1.55,.8),new tt({color:l,roughness:.55}));d.position.y=.78,d.castShadow=!0,c.add(d);const u=new te(new Ct(.78,.55,.06),new tt({color:1911852,emissive:3112313,emissiveIntensity:.35}));u.position.set(0,1.14,.43),c.add(u);for(let v=0;v<3;v++){const y=new te(new _t(.09,12,10),new tt({color:[14241597,8368233,16043368][v],roughness:.4}));y.position.set(-.27+v*.27,.62,.43),c.add(y)}Br(c,["SLUSH-E","REIKI","JUMBO","SLAM-O-MATIC","SCOOP-O-MATIC","AURA-CAM","FROST-O-MATIC","SALSA-O-MATIC","BLEND-O-MATIC","STAMP-O-MATIC"][e%10],Is,"#f4cd68",0,1.56,0,1,.32),i.add(c);const h=[],p=[];for(let v=0;v<6;v++){const y=v%2?1:-1;h.push({x:y*(1.75+n()*.5),y:1.16,z:-1.3+n()*2.6,s:.14+n()*.05}),p.push([16183520,16043368,4038347,14252652][v%4])}ja(i,new Ot(.5,.5,1,12),new tt({color:15261640,roughness:.5}),h,p);const _=[],x=[];for(let v=0;v<5;v++)_.push({x:-2.2+v*1.1,y:1.06,z:-.5+n()*1.5,ry:(n()-.5)*.5}),x.push(v%2?16183520:16043368);ja(i,new Ct(.34,.014,.5),new tt({color:15261640,roughness:.9}),_,x);const g=[],m=[];for(let v=0;v<4;v++){const y=v%2?1:-1;g.push({x:y*(4.2+n()*3),y:.25,z:3+n()*4.5,s:.42,ry:(n()-.5)*.4}),m.push([13146986,12093270,14264428,13146986][v])}ja(i,new Ct(1,1,1),new tt({color:15261640,roughness:.95}),g,m),Br(i,"ORDER UP!",Is,"#f4cd68",3.1,2.15,-4.55,1.3,.44)}const eo=new Map,Du=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),sd='"Patrick Hand", "Comic Sans MS", cursive',Lx='"Special Elite", "Courier New", monospace';function El(i,e,t,n){if(eo.has(i))return eo.get(i);const s=document.createElement("canvas");s.width=e,s.height=t,n(s.getContext("2d"),e,t);const r=new oi(s);return r.colorSpace=Pt,r.minFilter=fn,r.magFilter=Ut,r.generateMipmaps=!0,r.anisotropy=16,r.needsUpdate=!0,eo.set(i,r),r}function Ix(i,e,t,n=!1){for(let s=0;s<900;s++)i.fillStyle=`rgba(${n?"255,255,255":"90,65,35"},${Math.random()*.035})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}function Tl(i,e,t,n,s,r,a,o=1){const l=Du(o+e.length*31),c=e.split(/\s+/);for(i.font=`${r}px ${sd}`;i.measureText(e).width>s&&r>26;)r-=3,i.font=`${r}px ${sd}`;i.textAlign="center",i.textBaseline="middle";const d=c.map(p=>i.measureText(p).width),u=d.reduce((p,_)=>p+_,0)+(c.length-1)*r*.28;let h=t-u/2;return c.forEach((p,_)=>{i.save(),i.translate(h+d[_]/2,n+(l()-.5)*r*.13),i.rotate((l()-.5)*.1),i.lineWidth=Math.max(3,r*.1),i.strokeStyle=a,i.lineJoin="round",i.strokeText(p,0,0),i.fillStyle=a,i.fillText(p,0,0),i.restore(),h+=d[_]+r*.28}),r}function Nu(i,e,t,n,s=3){const r=Du(s),a=5;for(let o=0;o<a;o++){const l=30+r()*(e-60),c=o%2?20+r()*22:t-22-r()*20;if(i.strokeStyle=n[o%n.length],i.lineWidth=4,i.lineCap="round",o%3===0)i.beginPath(),i.moveTo(l-14,c),i.quadraticCurveTo(l-7,c-8,l,c),i.quadraticCurveTo(l+7,c+8,l+14,c),i.stroke();else if(o%3===1)i.beginPath(),i.arc(l,c,8,.4,Math.PI*1.7),i.stroke();else{i.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:10;d?i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h):i.moveTo(l+Math.cos(u)*h,c+Math.sin(u)*h)}i.closePath(),i.stroke()}}}function Dx(i,e={}){const{bg:t="#e8d6b2",ink:n="#253b3a",accent:s="#d97a6c",sub:r="",w:a=640,h:o=180}=e;return El(`paper_${i}_${r}_${t}`,a,o,l=>{l.fillStyle=t,l.beginPath(),l.moveTo(8,14),l.lineTo(a-16,7),l.lineTo(a-6,o-18),l.lineTo(a*.6,o-5),l.lineTo(a*.3,o-9),l.lineTo(6,o-12),l.closePath(),l.fill(),Ix(l,a,o),l.save(),l.translate(58,10),l.rotate(-.35),l.fillStyle="rgba(244,237,214,.65)",l.fillRect(-30,-8,60,16),l.restore(),l.save(),l.translate(a-60,o-10),l.rotate(.3),l.fillStyle="rgba(244,237,214,.6)",l.fillRect(-30,-8,60,16),l.restore();const c=Tl(l,i,a/2,o*(r?.42:.5),a-70,Math.min(72,o*.42),n,i.length+2);return r&&(l.font=`26px ${Lx}`,l.fillStyle=s,l.textAlign="center",l.fillText(r,a/2,o*.78)),Nu(l,a,o,[s,n],i.length+11),c})}function Nx(i,e={}){const{bg:t="#d97a6c",ink:n="#f7e8c8",accent:s="#f4cd68",w:r=1024,h:a=256}=e;return El(`ribbon_${i}_${t}`,r,a,o=>{o.clearRect(0,0,r,a);const l=34;o.fillStyle=t,o.beginPath(),o.moveTo(l,20),o.lineTo(r-l,20),o.lineTo(r-l,a-20),o.lineTo(l,a-20),o.closePath(),o.fill(),o.fillStyle="#a84f56",o.beginPath(),o.moveTo(l,20),o.lineTo(4,52),o.lineTo(38,80),o.lineTo(l,70),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r-l,20),o.lineTo(r-4,52),o.lineTo(r-38,80),o.lineTo(r-l,70),o.closePath(),o.fill(),o.strokeStyle="rgba(255,253,240,.5)",o.lineWidth=3,o.setLineDash([10,8]),o.strokeRect(l+12,32,r-(l+12)*2,a-64),o.setLineDash([]),Tl(o,i,r/2,a/2+4,r-140,Math.min(74,a*.42),n,i.length+5),o.strokeStyle=s,o.lineWidth=4;for(const c of[70,r-70]){o.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:11;d?o.lineTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h):o.moveTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h)}o.closePath(),o.stroke()}})}function Ux(i="SLAP HERE · MATCH WINS THE PILE"){return El("tablemat_"+i,1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle="rgba(243,231,208,.85)",e.lineWidth=10,e.setLineDash([26,18]),e.beginPath(),e.ellipse(t/2,n/2,t*.45,n*.42,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),Tl(e,i,t/2,n/2,t*.78,76,"#f4cd68",i.length),Nu(e,t,n,["#f4cd68","#f3e7d0","#d97a6c"],21)})}const rd=[{key:"fortune",label:"FORTUNE",color:16043368,ink:"#253b3a",accent:"#d97a6c"},{key:"vice",label:"VICE",color:9260467,ink:"#f7e8c8",accent:"#f4cd68"},{key:"badbreak",label:"BAD BREAK",color:13222596,ink:"#253b3a",accent:"#3d9ecb"},{key:"lifestyle",label:"LIFESTYLE",color:14252652,ink:"#f7e8c8",accent:"#f4cd68"},{key:"action",label:"WILD",color:4038347,ink:"#f7e8c8",accent:"#f4cd68"}],Kn=1.07,Kr=1.62,Jr=.8;function Cn(i,e={}){return new tt({color:i,roughness:.65,...e})}function to(i,e,t,n,s=0,r=0,a=0){const o=new te(new Ct(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}const ca=i=>-Math.PI/2+i*(2*Math.PI/5),Ox=i=>new N(Math.cos(ca(i))*Kr,Kn+.04,Math.sin(ca(i))*Jr);function Fx(i){const e=new st;i.add(e);const t=[],n=[],s=new te(new Pi(.72,.82,48),new Gt({color:14930868,side:St,transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.scale.set(Kr/.77,Jr/.77,1),s.position.y=Kn,e.add(s);const r=new te(new Pi(.7,.72,48),new Gt({color:2439994,side:St,transparent:!0,opacity:.35}));r.rotation.x=-Math.PI/2,r.scale.set(Kr/.77,Jr/.77,1),r.position.y=Kn+.002,e.add(r),rd.forEach((w,E)=>{const f=Ox(E);n.push(f.clone());const S=new st;S.position.set(f.x,Kn,f.z),S.rotation.y=-ca(E)-Math.PI/2,e.add(S);const R=to(.46,.022,.3,Cn(w.color,{roughness:.5}),0,.014,0);S.add(R),S.add(to(.48,.008,.32,Cn(2439994),0,.003,0));const A=new te(new Bt(.42,.12),new Gt({toneMapped:!1,map:Dx(w.label,{bg:"#f6f0e0",ink:w.ink,accent:w.accent,w:512,h:144}),side:St,transparent:!0}));A.position.set(0,.03,-.01),A.rotation.x=-Math.PI/2+.3,S.add(A);const D=E===0?new te(new xl(.045),Cn(15259832,{emissive:16043368,emissiveIntensity:.2})):E===4?new te(new ri(.045,.015,8,14),Cn(15259832)):new te(new xs(.045,0),Cn(15259832));D.position.set(0,.065,.09),D.castShadow=!0,S.add(D);const k=new te(new Pi(.22,.28,20),new Gt({color:w.color,side:St,transparent:!0,opacity:0}));k.rotation.x=-Math.PI/2,k.position.set(f.x,Kn+.006,f.z),e.add(k),t.push({def:w,tile:S,top:R,icon:D,halo:k,glow:0})});const a=new st,o=new te(new Ot(.045,.065,.11,10),Cn(16043368,{metalness:.45,roughness:.3}));o.position.y=.055,o.castShadow=!0,a.add(o);const l=new te(new _t(.048,10,8),Cn(16249311,{emissive:16043368,emissiveIntensity:.3}));l.position.y=.14,l.castShadow=!0,a.add(l),a.position.copy(n[0]),e.add(a);const c=[];function d(w,E){const f=w%t.length,S=Math.floor(E/2)%3;if(c[f*3+S])return;const R=new st;R.add(to(.055,.045,.055,Cn(8368233),0,.022,0));const A=new te(new xn(.042,.035,4),Cn(14252652));A.position.y=.06,A.rotation.y=Math.PI/4,R.add(A);const D=n[f];R.position.set(D.x-.15+S*.15,Kn+.028,D.z+.11),e.add(R),c[f*3+S]=R}let u=0,h=a.position.clone(),p=a.position.clone(),_=1;function x(w){const E=rd.findIndex(f=>f.key===w);E<0||E===u||(u=E,h=a.position.clone(),p=n[E].clone(),_=0)}function g(w,E){_<1?(_=Math.min(1,_+w*3.2),a.position.lerpVectors(h,p,_),a.position.y=Kn+.03+Math.sin(_*Math.PI)*.16):a.position.y=Kn+.03+Math.sin(E*3)*.012,a.rotation.y+=w*1.1,t.forEach((f,S)=>{const R=S===u?1:0;f.glow+=(R-f.glow)*Math.min(1,w*7),f.halo.material.opacity=f.glow*.85,f.top.material.emissive.setHex(f.def.color),f.top.material.emissiveIntensity=f.glow*.35,f.icon.rotation.y+=w*(.6+f.glow*2.5),f.icon.position.y=.065+f.glow*.02+Math.sin(E*2+S)*.005})}function m(w,E){const f=new st,S=new te(new Ot(.045,.07,.1,10),Cn(w,{roughness:.5}));S.position.y=.05,S.castShadow=!0,f.add(S);const R=new te(new _t(.048,10,8),Cn(E,{roughness:.5}));return R.position.y=.14,R.castShadow=!0,f.add(R),f.visible=!1,e.add(f),f}const v={player:m(14252652,16043368),banker:m(9260467,16043368)};function y(w){v.player.visible=!!w,v.banker.visible=!!w}function M(w,E){const f=(S,R,A)=>{const D=ca(R%5)+A*.14;S.position.set(Math.cos(D)*(Kr+A),Kn+.03,Math.sin(D)*(Jr+A*.4))};f(v.player,w,-.12),f(v.banker,E,.12)}return{group:e,tiles:t,tilePositions:n,setActive:x,update:g,houseFor:d,setRaceMode:y,setRacePositions:M}}const ad=["WEDGE & WHIM MARKET","THE BACKROOM","MARKET STREET","THE BALANCED LIFE","SCOOP & SMILE","MOON & MANTLE","SWEET PEACH","THE WHEEL & WRAP","FRESH SQUEEZE","THE READING NOOK"],od=["#d97a6c","#3d9ecb","#8d4db3","#f4cd68","#f4a6bd","#9b6dc3","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function Bx(i,e){const t=ad[e]||ad[0],n=od[e%od.length],s=`SHOP ${String(e+1).padStart(2,"0")} · ${t}`;i.children.forEach(d=>{!d.isMesh||!d.geometry?.parameters?.width||d.geometry.parameters.width>=6&&d.position.y>4.5&&(d.visible=!1)});const r=new st;r.position.set(0,5.35,-10.3),r.rotation.z=e%2?.012:-.012,i.add(r);const a=Nx(s,{bg:n,ink:"#f7e8c8",accent:"#f4cd68"}),o=new te(new Bt(6.2,1.3),new Gt({toneMapped:!1,map:a,transparent:!0,side:St,depthWrite:!1}));o.castShadow=!1,r.add(o);const l=new tt({color:3811868,roughness:.9});for(const d of[-1.7,1.7]){const u=new te(new Ot(.022,.022,.55,6),l);u.position.set(d,.9,0),r.add(u)}const c=new te(new _t(.07,10,8),new tt({color:16043368,metalness:.6,roughness:.3}));return c.position.set(0,.75,.03),r.add(c),{group:r,banner:o}}const ld=[0,1,2,3,4,5,6,9],cd=[{bg:"#2f7d79",fg:"#f4cd68",label:"FRESH AISLE",accent:16043368,tile:"#ddd0b6",grid:"#ab9a7e"},{bg:"#3d4a52",fg:"#f4cd68",label:"RECEIVING",accent:10135464,tile:"#c8cecc",grid:"#98a29f"},{bg:"#253b3a",fg:"#f4cd68",label:"MAIN STREET",accent:14252652,tile:"#dfd0b4",grid:"#b5a184"},{bg:"#5a3d68",fg:"#ffe9a8",label:"LIFE BALANCE",accent:15255946,tile:"#d6c4d2",grid:"#ae97ab"},{bg:"#f4a6bd",fg:"#253b3a",label:"SCOOP LINE",accent:10148296,tile:"#e6cbd6",grid:"#c6a4b4"},{bg:"#8d4db3",fg:"#f4cd68",label:"MOON HOURS",accent:16043368,tile:"#cec2dc",grid:"#a694bb"},{bg:"#e38fa5",fg:"#f7e8c8",label:"FROSTING",accent:16043368,tile:"#e8cdd5",grid:"#c5a5b1"},{bg:"#9b6b4a",fg:"#f7e8c8",label:"LISTEN UP",accent:4038347,tile:"#d6c3a2",grid:"#ad9774"}];function ln(i,e={}){return new tt({color:i,roughness:.82,metalness:.04,...e})}function gn(i,e,t,n,s=0,r=0,a=0,o=!1){const l=new te(new Ct(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}const no=new Map;function kx(i,e){const t=i+e;if(no.has(t))return no.get(t);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.fillStyle=i,s.fillRect(5,5,118,118),s.fillStyle="rgba(90,80,65,.12)";for(let a=0;a<40;a++)s.fillRect(10+a*37%108,10+a*53%108,2,2);const r=new oi(n);return r.colorSpace=Pt,r.wrapS=r.wrapT=hs,r.repeat.set(16,18),r.minFilter=fn,r.magFilter=Ut,r.anisotropy=8,r.needsUpdate=!0,no.set(t,r),r}function zx(i,e,t){const n=ln(2439994),s=ln(e.accent,{emissive:e.accent,emissiveIntensity:.18}),r=3.85,a=-6.6,o=new st;o.position.set(0,r,a),i.add(o);for(const d of[-1.9,1.9])o.add(gn(.035,1.27,.035,n,d,1.295,0));o.add(gn(4.35,.1,.14,n,0,.66,0)),o.add(gn(4.05,.06,.1,s,0,-.5,0));const l=new te(new Bt(3.7,.72),new Gt({toneMapped:!1,map:er(e.label,e.bg,e.fg,1024,192,76),side:St}));l.position.set(0,.06,.03),o.add(l);const c=(d,u,h,p=0)=>{const _=new te(new xn(.18,.38,12),ln(d));_.position.set(u,h,.02),_.rotation.z=p,o.add(_)};switch(t){case 0:o.add(gn(.54,.42,.03,ln(16183520),-2.35,.05,0)),o.add(gn(.54,.42,.03,ln(16183520),2.35,.05,0));break;case 1:o.add(gn(.5,.62,.04,ln(14264428),-2.35,.02,0)),o.add(gn(.42,.12,.02,ln(2439994),-2.35,.24,.03));break;case 2:for(const d of[-2.35,2.35])o.add(gn(.05,.7,.05,n,d,.05,0)),o.add(new te(new _t(.12,10,8),s.clone())),o.children[o.children.length-1].position.set(d,.42,0);break;case 3:o.add(gn(.9,.035,.035,n,0,-.72,0));for(const d of[-.34,.34])o.add(gn(.18,.18,.02,ln(d<0?16043368:14252652),d,-.9,0));break;case 4:c(15909198,-2.35,0,Math.PI),c(16033469,2.35,0,Math.PI);break;case 5:for(const d of[-2.35,2.35]){const u=new te(new xs(.2,0),ln(10186179,{roughness:.3}));u.position.set(d,0,0),o.add(u)}break;case 6:for(const d of[-2.35,2.35])o.add(new te(new Ot(.2,.14,.25,12),ln(14913445))),o.children[o.children.length-1].position.set(d,0,0);break;case 9:for(const d of[-2.35,2.35])o.add(gn(.44,.05,.3,ln(15984592),d,0,0));break}}function Hx(i,e){const t=cd[e]||cd[0],n=new st;n.name="ceilingKit",n.userData.ceilingKit=!0,i.add(n);const s=new te(new Bt(19.4,21.4),new tt({map:kx(t.tile,t.grid),roughness:.95,side:St}));s.rotation.x=Math.PI/2,s.position.set(0,5.78,0),s.receiveShadow=!0,n.add(s);function r(x,g,m,v,y){const M=new gi(new Ct(x,g,m),v,y.length),w=new Wt;return y.forEach(([E,f,S],R)=>{w.position.set(E,f,S),w.updateMatrix(),M.setMatrixAt(R,w.matrix)}),M.instanceMatrix.needsUpdate=!0,M.receiveShadow=!0,n.add(M),M}const a=ln(7301728),o=[],l=[];for(let x=-8;x<=8;x+=2)l.push([x,5.72,0]);for(let x=-9;x<=9;x+=2)o.push([0,5.715,x]);r(.035,.06,21,a,l),r(19,.06,.035,a,o);const c=ln(8161418,{metalness:.35,roughness:.45}),d=new tt({color:15982494,emissive:15255400,emissiveIntensity:.55,roughness:.5}),u=[],h=[];for(const x of[-7,-3.5,0,3.5,7])for(const g of[-8,-4.5,-1,2.5,6])u.push([x,5.62,g]),h.push([x,5.56,g]);r(1.5,.08,.56,c,u),r(1.36,.025,.44,d,h);const p=ln(5594462),_=ln(3094842);for(const[x,g]of[[-5.2,-6],[5.2,.5]]){n.add(gn(.62,.03,.62,p,x,5.6,g));for(let m=-2;m<=2;m++)n.add(gn(.56,.015,.03,_,x,5.585,g+m*.11))}zx(n,t,e)}const dd=[[{kind:"cheese",color:15906107,accent:14252652},{kind:"box",color:16043368,accent:4038347},{kind:"carton",color:16183520,accent:4038347},{kind:"loaf",color:14264428,accent:8368233}],[{kind:"crate",color:13146986,accent:2439994},{kind:"jar",color:14252652,accent:16043368},{kind:"box",color:4038347,accent:16043368},{kind:"cheese",color:15906107,accent:9260467}],[{kind:"fruit",color:14252652,accent:8368233},{kind:"cheese",color:15906107,accent:2439994},{kind:"cup",color:4038347,accent:16043368},{kind:"loaf",color:14264428,accent:14252652}],[{kind:"cheese",color:16043368,accent:9260467},{kind:"fruit",color:8368233,accent:14252652},{kind:"jar",color:9260467,accent:16043368},{kind:"cup",color:16183520,accent:4038347}],[{kind:"cone",color:14197598,accent:16033469},{kind:"cup",color:10148296,accent:16043368},{kind:"fruit",color:16033469,accent:8368233},{kind:"carton",color:15256020,accent:16033469}],[{kind:"gem",color:10186179,accent:16043368},{kind:"jar",color:15181764,accent:8376772},{kind:"gem",color:8376772,accent:16043368},{kind:"cup",color:16181200,accent:16765286}],[{kind:"cupcake",color:14913445,accent:16043368},{kind:"carton",color:15321294,accent:14913445},{kind:"fruit",color:14241628,accent:8368233},{kind:"cup",color:16049072,accent:14252652}],[{kind:"taco",color:15909198,accent:8368233},{kind:"jar",color:14241597,accent:16043368},{kind:"fruit",color:15895595,accent:8368233},{kind:"cup",color:16183520,accent:14241597}],[{kind:"fruit",color:15902298,accent:8368233},{kind:"cup",color:9425077,accent:16043368},{kind:"carton",color:16249311,accent:15902298},{kind:"fruit",color:10212203,accent:14241628}],[{kind:"book",color:12872538,accent:16043368},{kind:"cup",color:15984592,accent:10185546},{kind:"book",color:7045032,accent:16043368},{kind:"cheese",color:16043368,accent:9260467}]];function _i(i,e={}){return new tt({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function Ft(i,e,t,n,s=0,r=0,a=0){const o=new te(new Ct(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function as(i,e,t,n,s=0,r=0,a=0,o=12){const l=new te(new Ot(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Gx(i,e,t){const n=new st,s=_i(e),r=_i(t);switch(i){case"cheese":{const c=as(.02,.17,.28,s,0,.24,0,3);c.rotation.y=Math.PI/6,n.add(c);for(const[d,u]of[[.05,.22],[-.06,.3]]){const h=new te(new _t(.025,8,6),r);h.position.set(d,u,.08),n.add(h)}break}case"box":n.add(Ft(.22,.32,.14,s,0,.26,0)),n.add(Ft(.18,.07,.012,r,0,.34,.075));break;case"carton":n.add(Ft(.17,.26,.16,s,0,.23,0));const a=new te(new xn(.12,.1,4),r);a.position.set(0,.41,0),a.rotation.y=Math.PI/4,n.add(a);break;case"cone":n.add(new te(new xn(.1,.26,12),s)),n.children[0].position.y=.2;const o=new te(new _t(.11,12,10),r);o.position.y=.36,o.castShadow=!0,n.add(o);break;case"cup":n.add(as(.11,.08,.28,s,0,.24,0)),n.add(Ft(.02,.14,.02,r,.04,.42,0));break;case"loaf":n.add(Ft(.24,.2,.16,s,0,.22,0)),n.add(Ft(.25,.05,.17,r,0,.33,0));break;case"jar":n.add(as(.11,.11,.26,s,0,.22,0)),n.add(as(.115,.115,.05,r,0,.37,0));break;case"gem":{const c=new te(new xs(.16,0),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Ft(.08,.04,.08,r,0,.44,0));break}case"cupcake":n.add(as(.09,.12,.17,r,0,.16,0));const l=new te(new _t(.13,12,10),s);l.position.y=.3,l.castShadow=!0,n.add(l);break;case"taco":{const c=new te(new Ot(.15,.15,.2,12,1,!1,0,Math.PI),s);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,c.position.y=.22,c.castShadow=!0,n.add(c),n.add(Ft(.22,.04,.1,r,0,.24,.04));break}case"book":n.add(Ft(.22,.32,.07,s,0,.26,0)),n.add(Ft(.18,.24,.012,_i(16183520),0,.26,.042)),n.add(Ft(.05,.02,.08,r,.04,.12,0));break;default:{const c=new te(new _t(.14,12,10),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Ft(.07,.02,.04,r,.03,.41,0))}}return n}function Vx(){const i=new st;i.position.set(0,0,.36);const e=_i(10135464,{metalness:.35,roughness:.45}),t=_i(2439994);i.add(Ft(.26,.018,.32,e,0,.07,0));for(const n of[-.12,.12])for(const s of[-.15,.15]){i.add(Ft(.014,.18,.014,e,n,.16,s));const r=as(.035,.035,.02,t,n,.035,s,8);r.rotation.z=Math.PI/2,i.add(r)}i.add(Ft(.26,.014,.014,e,0,.25,-.15)),i.add(Ft(.26,.014,.014,e,0,.25,.15));for(const n of[-.12,.12])i.add(Ft(.014,.014,.32,e,n,.25,0)),i.add(Ft(.014,.16,.014,e,n,.32,-.16));return i.add(Ft(.26,.02,.02,_i(14252652),0,.4,-.16)),i}function Wx(i){const e=new st;e.userData.aisleShopper=!0;const t=new st;e.add(t),t.add(Gx(i.kind,i.color,i.accent));const n=_i(15786952),s=_i(2439994);for(const r of[-.045,.045]){const a=new te(new _t(.026,8,6),n);a.position.set(r,.29,.11),t.add(a);const o=new te(new _t(.012,6,5),s);o.position.set(r,.29,.132),t.add(o)}for(const r of[-.07,.07]){t.add(Ft(.05,.1,.05,s,r,.05,0));const a=Ft(.04,.04,.16,n,r*2.1,.26,.1);t.add(a)}return t.add(Vx()),e}function Xx(i,e){const t=dd[e%dd.length],n=[];return[-4.25,4.25].forEach((r,a)=>{for(let o=0;o<2;o++){const l=t[(a*2+o)%t.length],c=Wx(l),d=(a+o)%2?1:-1,u=a===0?o?3.2:-3.4:o?-4:1.8;c.position.set(r+(o?.16:-.16),0,u),c.rotation.y=d>0?0:Math.PI,i.add(c),n.push({root:c,walk:c.children[0],dir:d,speed:.85+(a+o)%3*.22,pause:0,phase:a*2.1+o*1.3})}}),{update(r,a){for(const o of n)o.pause>0?o.pause-=r:(o.root.position.z+=o.dir*o.speed*r,o.root.position.z>4.8&&(o.root.position.z=4.8,o.dir=-1,o.pause=.65),o.root.position.z<-6&&(o.root.position.z=-6,o.dir=1,o.pause=.65),o.root.rotation.y=o.dir>0?0:Math.PI),o.walk.position.y=Math.abs(Math.sin(a*6+o.phase))*.022,o.walk.rotation.z=Math.sin(a*6+o.phase)*.03}}}const ud=[["#e3cfa6","#c4a87a"],["#bcc6c4","#94a2a0"],["#e0c49c","#bc9b72"],["#cfb6cc","#ab8fa8"],["#e7bfd0","#cc9bb0"],["#c6b3d8","#9d87b6"],["#e8c0cb","#c99aa8"],["#d7bc96","#b3956c"]],hd=[["CHEESE →","PRODUCE ↑"],["RECEIVING →","RETURNS ↑"],["MAIN ST →","DELIVERIES ↑"],["BALANCE →","SAVINGS ↑"],["SCOOPS →","CONES ↑"],["CRYSTALS →","REIKI ↑"],["CAKES →","FROSTING ↑"],["BOOKS →","RECORDS ↑"]],io=new Map;function Yx(i,e){const t=i+e;if(io.has(t))return io.get(t);const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.strokeStyle=e,s.lineWidth=1.5,s.globalAlpha=.55;for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)s.beginPath(),s.moveTo(o+16,a+4),s.lineTo(o+28,a+16),s.lineTo(o+16,a+28),s.lineTo(o+4,a+16),s.closePath(),s.stroke();s.globalAlpha=1,s.fillStyle=e;for(let a=0;a<900;a++)s.globalAlpha=.08+a%5*.02,s.fillRect(a*73%256,a*137%256,2,2);s.globalAlpha=1;const r=new oi(n);return r.colorSpace=Pt,r.wrapS=r.wrapT=hs,r.repeat.set(20,5),r.minFilter=fn,r.magFilter=Ut,r.anisotropy=8,r.needsUpdate=!0,io.set(t,r),r}let $n=null;function $x(){if($n)return $n;const i=document.createElement("canvas");i.width=1024,i.height=320;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,220);t.addColorStop(0,"#9ccbd6"),t.addColorStop(1,"#e7cda0"),e.fillStyle=t,e.fillRect(0,0,1024,320),e.fillStyle="#f4cd68",e.beginPath(),e.arc(790,96,58,0,Math.PI*2),e.fill(),e.fillStyle="#d9a03b";for(const[n,s,r]of[[772,80,9],[808,92,12],[786,116,7],[818,68,6]])e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.fill();e.fillStyle="#7fb069",e.beginPath(),e.moveTo(0,230),e.quadraticCurveTo(220,150,470,225),e.quadraticCurveTo(740,290,1024,200),e.lineTo(1024,320),e.lineTo(0,320),e.fill(),e.fillStyle="#5c8c64",e.beginPath(),e.moveTo(0,275),e.quadraticCurveTo(340,215,660,275),e.quadraticCurveTo(840,305,1024,260),e.lineTo(1024,320),e.lineTo(0,320),e.fill();for(let n=0;n<6;n++){const s=60+n*160;e.fillStyle=["#d97a6c","#f4cd68","#3d9ecb","#8d4db3","#7fb069","#e38fa5"][n],e.fillRect(s,255,110,22),e.fillStyle="#e8d8b8";for(let r=0;r<4;r++)e.fillRect(s+8+r*26,250,18,5)}e.strokeStyle="#253b3a",e.lineWidth=3;for(let n=0;n<9;n++){const s=40+n*115,r=30+n%3*18;e.beginPath(),e.moveTo(s,r),e.lineTo(s+10,r-8),e.lineTo(s+20,r),e.stroke()}return $n=new oi(i),$n.colorSpace=Pt,$n.minFilter=fn,$n.magFilter=Ut,$n.anisotropy=8,$n.needsUpdate=!0,$n}function ss(i,e={}){return new tt({color:i,roughness:e.roughness??.85,...e})}function qn(i,e,t,n,s=0,r=0,a=0){const o=new te(new Ct(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function qx(i,e){const[t,n]=ud[e%ud.length],s=new tt({map:Yx(t,n),roughness:.95}),r=ss(9068342,{roughness:.92}),a=ss(e===0?3112313:5980456),o=new te(new Bt(19.6,3.75),s);o.position.set(0,4.22,-10.62),i.add(o);for(const x of[-1,1]){const g=new te(new Bt(21.4,3.75),s);g.position.set(x*9.72,4.22,0),g.rotation.y=-x*Math.PI/2,i.add(g),i.add(qn(.12,.12,21.6,a,x*9.72,2.38,0))}if(i.add(qn(19.6,.12,.12,a,0,2.38,-10.6)),e===0){const x=[];for(let v=-9.4;v<=9.4;v+=.75)x.push([v,1.18,-10.64,.018,2.36,.02]);for(const v of[-1,1])for(let y=-10.4;y<=10.4;y+=.75)x.push([v*9.74,1.18,y,.02,2.36,.018]);const g=new gi(new Ct(1,1,1),r,x.length),m=new Wt;x.forEach(([v,y,M,w,E,f],S)=>{m.position.set(v,y,M),m.scale.set(w,E,f),m.updateMatrix(),g.setMatrixAt(S,m.matrix)}),g.instanceMatrix.needsUpdate=!0,i.add(g)}const l=new Gt({toneMapped:!1,map:$x(),side:St});for(const x of[-1,1]){const g=new te(new Bt(3.8,1.18),l);g.position.set(x*9.69,3.9,-3.6),g.rotation.y=-x*Math.PI/2,i.add(g);for(const m of[-.61,.61]){const v=qn(.06,.05,3.9,r,x*9.68,3.9+m,-3.6);i.add(v)}}const[c,d]=hd[e%hd.length],u=ss(3811868);[[-4.25,c],[4.25,d]].forEach(([x,g])=>{const m=new te(new Bt(.96,.28),new Gt({toneMapped:!1,map:er(g,"#253b3a","#f4cd68",512,144,62),side:St}));m.position.set(x,3.78,-2.9),i.add(m),i.add(qn(1.02,.05,.05,r,x,3.94,-2.9));for(const v of[-.4,.4])i.add(qn(.018,1.65,.018,u,x+v,4.78,-2.9))});const h=ss(13146986),p=ss(15259314);for(const x of[-1,1]){const g=x*5.6,m=new te(new Bt(.92,.46),new Gt({toneMapped:!1,map:er("$2.99 · FRESH","#253b3a","#f4cd68",512,256,58),side:St}));m.position.set(g,2.35,-6.15),i.add(m),i.add(qn(1,.06,.06,r,g,2.6,-6.15));for(let v=0;v<3;v++){const y=g+(v%2?.42:-.42),M=-5.7+Math.floor(v/2)*.42;i.add(qn(.38,.28,.36,h,y,.14+(v===2?.28:0),M)),i.add(qn(.39,.03,.07,p,y,.29+(v===2?.28:0),M))}}const _=ss(14930868);for(const x of[-7.9,-5.6,5.6,7.9])for(const g of[0,1,2]){const m=.47+g*.98;i.add(qn(.16,.06,12.8,_,x+(x<0?-.34:.34),m+.12,-1.2))}}const ie={ink:2439994,cream:15984592,kraft:14264428,yellow:16043368,salmon:14252652,teal:3112313,cheddar:15906107,blue:4038347,green:8368233,concrete:12105133},Kx=["Tier 1 · Wedge & Whim Market","Tier 2 · The Backroom","Tier 3 · Market Street","Tier 4 · The Balanced Life","Shop 5 · Scoop & Smile Ice Cream","Shop 6 · Moon & Mantle Crystals","Shop 7 · Sweet Peach Cake Shop","Cart 8 · The Wheel & Wrap Taco Truck","Cart 9 · Fresh Squeeze Juice Van","Shop 10 · The Reading Nook"],Jx=[1911852,2304815,8828879,3810376,16178148,2366003,15982566,13227997,14084825,3812384];function ke(i,e={}){return new tt({color:i,roughness:e.roughness??.85,metalness:e.metalness??.04,...e})}function Ae(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new te(new Ct(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function nn(i,e,t,n,s=0,r=0,a=0,o=14){const l=new te(new Ot(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function dn(i,e,t,n,s,r,a,o,l=0){const c=new te(new Bt(e,t),new Gt({toneMapped:!1,map:er(i,n,s),side:St}));return c.position.set(r,a,o),c.rotation.y=l,c}const Zx=[["CRUNCH WEDGES","AGED & CRISPY","#e8a52c","#253b3a","wedges"],["OAT WHIMS","BREAKFAST DELIGHT","#3d9ecb","#f4cd68","stars"],["CHEDDAR POP","SHARP & PUFFY","#d97a6c","#253b3a","wedges"],["HOLEY O'S","GOLDEN RINGS","#f4cd68","#2f7d79","o"],["BRIE BITS","SOFT & SAVORY","#8d4db3","#f4cd68","stars"],["SUNNY CRISP","MORNING CHEER","#7fb069","#253b3a","stars"]];function Qx(){return Zx.map(([i,e,t,n,s])=>new tt({map:gx(i,e,t,n,s),roughness:.55}))}function wl(i,e,t,n,s,r){const a=new st;a.position.set(i,0,e);for(const o of[-n/2+.2,0,n/2-.2])a.add(Ae(.1,t*.98+.3,.1,s,-.55,(t*.98+.3)/2,o)),a.add(Ae(.1,t*.98+.3,.1,s,.55,(t*.98+.3)/2,o));for(let o=0;o<t;o++){const l=.42+o*.98;a.add(Ae(1.24,.09,n,r,0,l,0)),a.add(Ae(.03,.07,n,ke(ie.cream),i<0?.62:-.62,l-.06,0,!1))}return a}function jx(i,e){return .47+Math.floor(i/2)*.9+e/2}function ev(i,e){const t=ke(hn("#c69a62")),n=ke(ie.ink),s=[{w:.23,h:.58},{w:.28,h:.7},{w:.33,h:.82},{w:.39,h:.96}],r=[0,3,1,4,2,5];for(const a of[-5.6,-7.9]){const o=wl(a,-1.2,3,13.5,n,t);i.add(o);for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<16;u++){const h=-7.2+u*.92,p=r[Math.floor(u/4)%r.length],_=c===0?3-u%2:u%4,x=s[_];for(const g of[-1,1]){for(let m=0;m<2;m++){const v=Ae(x.w,x.h,.16,e[p],a+g*.28,d+x.h/2,h+(m-.5)*.22);v.rotation.y=(m?-.04:.04)*g,i.add(v)}c===0&&u%3===0&&i.add(Ae(x.w*.9,x.h*.9,.14,e[p],a+g*.28,d+x.h/2+.02,h-.26))}if(u%4===2)for(const g of[-1,1]){const m=new te(new Bt(.64,.18),new Gt({toneMapped:!1,map:Ci(["$3.49","$4.29","$2.99","$5.99"][p%4],"#f4cd68","#253b3a"),side:St}));m.position.set(a+g*.64,d+.06,h),m.rotation.y=g*Math.PI/2,i.add(m)}}}const l=5.7;for(let c=0;c<6;c++){const d=r[c%3+1],u=s[c<2?3:1];i.add(Ae(u.w,u.h,.3,e[d],a-.34+c%2*.6,jx(c,u.h),l))}i.add(dn("SALE!",1.2,.4,ie.salmon,"#f7e8c8",a,3.4,l+.2,0))}i.add(dn("AISLE 1 · BREAKFAST & CEREAL",3.2,.56,ie.ink,ie.yellow,-6.7,4.25,-1.2,Math.PI/2))}function tv(i){const e=ke(hn("#c69a62")),t=ke(ie.ink),n=["#d97a6c","#3d9ecb","#7fb069","#f4cd68"].map((o,l)=>new tt({map:Ci(["TOMATO","BEANS","PEAS","CORN"][l],"WEDGE & WHIM","#f6f0e0",o),roughness:.45})),s=["#e8a52c","#8d4db3","#d97a6c"].map((o,l)=>new tt({map:Ci(["JAM","PICKLES","HONEY"][l],"SMALL BATCH","#f6f0e0",o),roughness:.35})),r=ke(14131290),a=new tt({map:Ci("MILK","FRESH","#e6dcc4","#3d9ecb")});for(const o of[5.6,7.9]){i.add(wl(o,-1.2,3,13.5,t,e));const l=[[2,4,2,4,2,4],[0,0,0,1,1,1],[3,3,3,3,3,3]];for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<18;u++){const h=-7.2+u*.86,p=l[c][Math.floor(u/3)%6];for(const _ of[-1,1]){const x=o+_*.28;for(let g=0;g<3;g++){const m=h+(g-1)*.19;if(p===0)i.add(nn(.14,.14,.44,n[Math.floor(u/3)%4],x,d+.22,m));else if(p===1)i.add(nn(.13,.13,.3,s[Math.floor(u/3)%3],x,d+.15,m)),i.add(nn(.14,.14,.05,ke(ie.ink),x,d+.32,m));else if(p===2){i.add(Ae(.22,.52,.22,a,x,d+.26,m));const v=new te(new xn(.16,.14,4),a);v.position.set(x,d+.59,m),v.rotation.y=Math.PI/4,i.add(v)}else p===3?(i.add(Ae(.3,.24,.42,r,x,d+.12,m)),i.add(Ae(.32,.05,.44,ke(8368233),x,d+.25,m))):(i.add(nn(.08,.1,.56,ke(3894090,{roughness:.25,metalness:.1}),x,d+.28,m)),i.add(nn(.04,.04,.14,ke(ie.ink),x,d+.62,m)))}if(u%6===0){const g=new te(new Bt(.7,.2),new Gt({toneMapped:!1,map:Ci(["$2.49","$3.99","$1.99","$4.49"][u%4],"#f4cd68","#253b3a"),side:St}));g.position.set(o+_*.64,d+.05,h),g.rotation.y=_*Math.PI/2,i.add(g)}}}}}i.add(dn("AISLE 2 · PANTRY & PRESERVES",3.2,.56,ie.ink,ie.yellow,6.7,4.25,-1.2,-Math.PI/2))}function nv(i,e){const t=Ru(15917256,.78);i.add(Ae(20,.2,22,t,0,-.1,0,!1));const n=new tt({map:_x("#c99a68"),roughness:.92});i.add(Ae(20,6.2,.3,n,0,3.1,-10.8,!1)),i.add(Ae(.3,6.2,22,n,-9.9,3.1,0,!1)),i.add(Ae(.3,6.2,22,n,9.9,3.1,0,!1)),i.add(Ae(20,.28,.34,ke(ie.teal),0,2.3,-10.6)),i.add(dn("WEDGE & WHIM · FRESH DAILY",7.4,1.25,ie.ink,ie.cream,0,5.35,-10.58)),i.add(dn("SAMPLE THE CHEESE",2.5,.52,ie.yellow,ie.ink,-4.5,3.6,-10.57)),i.add(dn("NO BAD DECISIONS",2.5,.52,ie.salmon,"#f7e8c8",4.5,3.6,-10.57)),ev(i,e),tv(i);const s=[{x:-3.3,color:14241597,r:.16},{x:-2,color:15901242,r:.17},{x:2,color:8368233,r:.2},{x:3.3,color:12597547,r:.15}];for(const r of s){i.add(Ae(1.2,.35,1.5,ke(hn("#b88953")),r.x,.55,-8.3)),i.add(Ae(1.1,.08,1.4,ke(ie.green),r.x,.74,-8.3));for(let a=0;a<12;a++){const o=new te(new _t(r.r,12,10),ke(r.color,{roughness:.55}));o.position.set(r.x-.4+a%4*.26,.84+Math.floor(a/4)*.16,-8.8+Math.floor(a/4)*.45),o.castShadow=!0,i.add(o)}}i.add(Ae(3.2,1,1.1,ke(ie.teal),0,.5,-6.4)),i.add(Ae(3.4,.12,1.25,ke(ie.cream),0,1.06,-6.4)),i.add(Ae(3.2,.55,.06,new tt({color:14676720,transparent:!0,opacity:.32,roughness:.1}),0,1.38,-6.05,!1)),i.add(Ae(.06,.55,1.1,new tt({color:14676720,transparent:!0,opacity:.32}),-1.6,1.38,-6.4,!1)),i.add(Ae(.06,.55,1.1,new tt({color:14676720,transparent:!0,opacity:.32}),1.6,1.38,-6.4,!1));for(let r=0;r<3;r++){const a=nn(.32,.32,.22,ke(ie.cheddar,{roughness:.55}),-.9+r*.9,1.22,-6.4);i.add(a)}i.add(dn("DELI · AGED WEDGES",2.8,.5,ie.ink,ie.yellow,0,3.5,-10.56)),i.add(Ae(2.6,.88,.9,ke(ie.kraft),6.2,.44,-9)),i.add(Ae(2.6,.1,.85,ke(4871509,{roughness:.5}),6.2,.92,-9)),i.add(Ae(.9,.55,.6,ke(13214537,{metalness:.6,roughness:.3}),7.1,1.25,-9)),i.add(Ae(.6,.22,.04,ke(1652526,{emissive:3112313,emissiveIntensity:.5}),7.1,1.42,-8.68)),i.add(dn("CHECKOUT · NO CHEATING",2.5,.48,ie.salmon,"#f7e8c8",6.2,3.5,-10.56));for(const[r,a,o]of[[4.2,3.4,-.4],[-4.5,5,.3]]){const l=new st,c=ke(12568520,{metalness:.45,roughness:.4});l.add(Ae(1,.08,.7,c,0,.45,0)),l.add(Ae(1,.58,.06,c,0,.76,-.33)),l.add(Ae(.06,.58,.7,c,-.48,.76,0)),l.add(Ae(.06,.58,.7,c,.48,.76,0));for(const d of[-.38,.38])for(const u of[-.26,.26]){const h=nn(.11,.11,.07,ke(ie.ink),d,.12,u);h.rotation.z=Math.PI/2,l.add(h)}l.position.set(r,0,a),l.rotation.y=o,i.add(l)}for(const r of[-6.5,-1.5,3.5])i.add(Ae(.7,.14,.7,ke(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.6}),0,5.5,r,!1))}function iv(i){const e=new tt({map:nr("#a9ada8","#969b96","#7d827d"),roughness:.95});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=ke(ie.concrete,{roughness:.98});i.add(Ae(20,6.2,.3,t,0,3.1,-10.8,!1)),i.add(Ae(.3,6.2,22,t,-9.9,3.1,0,!1)),i.add(Ae(.3,6.2,22,t,9.9,3.1,0,!1)),i.add(dn("THE BACKROOM · MIDNIGHT RESTOCK",7.4,1.25,ie.ink,ie.salmon,0,5.35,-10.58)),i.add(dn("EMPLOYEES ONLY",2.4,.55,ie.yellow,ie.ink,-4.6,3.6,-10.57)),i.add(dn("SCAN EVERYTHING",2.4,.55,ie.salmon,"#f7e8c8",4.6,3.6,-10.57));const n=ke(6911610,{metalness:.4,roughness:.55}),s=ke(13146986,{roughness:.95}),r=ke(12093270,{roughness:.95});for(const a of[-6.2,-8.2,6.2,8.2]){i.add(wl(a,-1,4,14,n,n));for(let o=0;o<4;o++){const l=.47+o*.98;for(let c=0;c<8;c++){const d=-6.8+c*1.7;for(const u of[-1,1]){const h=.4+(c+o)%3*.1,p=.45+(c*2+o)%3*.14;i.add(Ae(h,p,.7,(c+o)%2?s:r,a+u*.28,l+p/2,d))}}}}i.add(Ae(9.5,.85,1.2,n,0,.42,-8.4)),i.add(Ae(9.4,.1,1,ke(3160122,{roughness:.6}),0,.9,-8.4));for(let a=0;a<5;a++)i.add(Ae(.55,.45,.55,s,-3.6+a*1.8,1.18,-8.4));i.add(Ae(3.6,4,.15,ke(7240832,{metalness:.3}),0,2,-10.62));for(let a=0;a<8;a++)i.add(Ae(3.6,.06,.18,n,0,.3+a*.5,-10.52));for(const a of[-6,-1,4])i.add(Ae(4.2,.12,.28,ke(15267583,{emissive:14217471,emissiveIntensity:.9}),0,5.6,a,!1))}function sv(i){const e=new tt({map:nr("#cfc3ad","#bfb29c","#9c917e"),roughness:.95});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=[{x:-6.5,w:6,color:15120296,label:"THE CHEESE SHOP"},{x:0,w:6,color:15980448,label:"WEDGE & WHIM"},{x:6.5,w:6,color:11127234,label:"CORNER CAFÉ"}];for(const s of t){i.add(Ae(s.w,5.6,.4,ke(s.color),s.x,2.8,-10.4)),i.add(Ae(s.w+.3,.3,.9,ke(ie.ink),s.x,5.7,-10.2));const r=new te(new Ct(s.w+.4,.08,1.6),new tt({map:la(s.color===11127234?"#3d9ecb":"#d97a6c","#f3e7d0"),roughness:.85}));r.position.set(s.x,3.6,-9.5),r.rotation.x=.22,r.castShadow=!0,i.add(r),i.add(dn(s.label,s.w-.6,.65,ie.ink,ie.yellow,s.x,4.6,-10.18)),i.add(Ae(s.w-1.4,1.8,.06,ke(10407892,{transparent:!0,opacity:.5}),s.x,1.7,-10.15)),i.add(Ae(s.w-1.2,.12,.16,ke(ie.ink),s.x,.85,-10.12))}i.add(dn("MARKET STREET · RUSH HOUR",7.4,1.25,ie.ink,ie.yellow,0,6,-10.15));for(const s of[-8.2,8.2]){i.add(nn(.09,.11,4.4,ke(ie.ink,{metalness:.4}),s,2.2,-4.5));const r=new te(new _t(.28,14,12),ke(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.8}));r.position.set(s,4.5,-4.5),i.add(r)}const n=new st;n.add(Ae(1.5,.55,.9,ke(hn("#c69a62")),0,.45,0));for(let s=0;s<12;s++){const r=new te(new _t(.13,10,8),ke([14252652,16043368,9260467,8368233][s%4]));r.position.set(-.55+s%4*.36,.85,-.25+Math.floor(s/4)*.25),n.add(r)}n.position.set(-7.2,0,2.5),i.add(n);for(const[s,r]of[[6.8,2.2],[-6.8,-3.2]]){i.add(nn(.06,.06,.9,ke(ie.ink),s,.45,r)),i.add(nn(.55,.55,.08,ke(ie.cream),s,.92,r,20));const a=new te(new xn(.95,.42,12),new tt({map:la("#d97a6c","#f3e7d0")}));a.position.set(s,2.05,r),i.add(a)}for(let s=0;s<14;s++){const r=Ae(.24,.3,.02,ke([ie.yellow,ie.salmon,ie.blue,ie.green][s%4]),-6.5+s*1,4.3-Math.sin(s/13*Math.PI)*.4,-7,!1);r.rotation.z=s%2?.15:-.15,i.add(r)}}function rv(i){const e=new tt({map:nr("#efe5f2","#dcd0e4","#b8a6c4"),roughness:.45,metalness:.08});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=ke(15260911,{roughness:.7});i.add(Ae(20,7,.3,t,0,3.5,-10.8,!1)),i.add(Ae(.3,7,22,t,-9.9,3.5,0,!1)),i.add(Ae(.3,7,22,t,9.9,3.5,0,!1)),i.add(dn("THE BALANCED LIFE · JACKPOT",7.8,1.35,"#4b2768",ie.yellow,0,5.8,-10.58));for(const r of[-7.4,-4.2,4.2,7.4])i.add(nn(.34,.38,5.6,ke(15984592,{roughness:.4}),r,2.8,-9.6,16)),i.add(Ae(.95,.24,.95,ke(ie.yellow,{metalness:.5,roughness:.3}),r,5.65,-9.6)),i.add(Ae(.95,.24,.95,ke(ie.yellow,{metalness:.5,roughness:.3}),r,.12,-9.6));const n=ke(ie.yellow,{metalness:.7,roughness:.25});i.add(nn(.14,.22,3.2,n,0,1.6,-8.6)),i.add(Ae(3.4,.12,.12,n,0,3.2,-8.6));for(const r of[-1.5,1.5]){i.add(nn(.02,.02,1,n,r,2.65,-8.6));const a=nn(.55,.45,.08,n,r,2.1,-8.6,20);i.add(a)}const s=[ie.yellow,ie.salmon,ie.blue,ie.purple||9260467];for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=Ae(.7,1.05,.04,ke(s[r%4],{roughness:.4}),Math.cos(a)*6.2,3.2+Math.sin(r*1.7)*.5,-5+Math.sin(a)*2.2);o.rotation.set(.1,a,Math.sin(r)*.2),i.add(o)}for(let r=0;r<40;r++){const a=Ae(.06,.06,.02,ke([ie.yellow,ie.salmon,ie.blue,9260467][r%4]),(Math.random()-.5)*16,1.5+Math.random()*4.5,-9+Math.random()*12,!1);i.add(a)}}const av=[[{id:"jar_0",station:"stock",color:ie.salmon,from:[-1.85,1.22,-.55],to:[-.42,1.56,-1.65],shape:"jar"},{id:"jar_1",station:"stock",color:ie.yellow,from:[-1.3,1.22,-.55],to:[0,1.56,-1.65],shape:"jar"},{id:"jar_2",station:"stock",color:ie.green,from:[-.75,1.22,-.55],to:[.42,1.56,-1.65],shape:"jar"},{id:"bag_0",station:"bag",color:ie.blue,from:[-2.7,1.16,.75],to:[-2.03,1.72,.55],shape:"box"},{id:"bag_1",station:"bag",color:ie.cheddar,from:[-2.25,1.16,.75],to:[-1.85,1.72,.55],shape:"box"},{id:"bag_2",station:"bag",color:ie.salmon,from:[-1.8,1.16,.75],to:[-1.67,1.72,.55],shape:"box"},{id:"sample_0",station:"sample",color:ie.cheddar,from:[1.55,1.22,.35],to:[2.5,1.22,.35],shape:"cube"},{id:"sample_1",station:"sample",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"cube"},{id:"sample_2",station:"sample",color:ie.cheddar,from:[2.25,1.22,.35],to:[2.9,1.22,.35],shape:"cube"}],[{id:"crate_0",station:"sort",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"crate"},{id:"crate_1",station:"sort",color:ie.kraft,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"crate"},{id:"crate_2",station:"sort",color:ie.kraft,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"crate"},{id:"scan_0",station:"scan",color:ie.cream,from:[-2.6,1.2,.7],to:[-1.9,1.48,.55],shape:"box"},{id:"scan_1",station:"scan",color:ie.cream,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"box"},{id:"scan_2",station:"scan",color:ie.cream,from:[-1.6,1.2,.7],to:[-1.8,1.48,.55],shape:"box"},{id:"pkg_0",station:"conveyor",color:ie.blue,from:[1.5,1.22,.35],to:[2.5,1.22,.35],shape:"crate"},{id:"pkg_1",station:"conveyor",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"crate"},{id:"pkg_2",station:"conveyor",color:ie.salmon,from:[2.3,1.22,.35],to:[2.9,1.22,.35],shape:"crate"}],[{id:"bagA_0",station:"deliver",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"box"},{id:"bagA_1",station:"deliver",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"box"},{id:"bagA_2",station:"deliver",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"box"},{id:"coin_0",station:"tips",color:ie.yellow,from:[-2.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_1",station:"tips",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_2",station:"tips",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"flyer_0",station:"flyers",color:ie.cream,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"flyer_1",station:"flyers",color:ie.cream,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"flyer_2",station:"flyers",color:ie.cream,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"token_0",station:"weigh",color:ie.yellow,from:[-2.2,1.22,-.5],to:[-.4,1.56,-1.6],shape:"coin"},{id:"token_1",station:"weigh",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.56,-1.6],shape:"coin"},{id:"token_2",station:"weigh",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.56,-1.6],shape:"coin"},{id:"weight_0",station:"balance",color:ie.yellow,from:[-2.6,1.2,.7],to:[-2.03,1.7,.55],shape:"cube"},{id:"weight_1",station:"balance",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.7,.55],shape:"cube"},{id:"weight_2",station:"balance",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.67,1.7,.55],shape:"cube"},{id:"jack_0",station:"jackpot",color:ie.yellow,from:[1.5,1.22,.35],to:[2.5,1.45,.35],shape:"coin"},{id:"jack_1",station:"jackpot",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.45,.35],shape:"coin"},{id:"jack_2",station:"jackpot",color:ie.yellow,from:[2.3,1.22,.35],to:[2.9,1.45,.35],shape:"coin"}],[{id:"scoop_0",station:"scoop",color:16167108,from:[-2.2,1.22,-.5],to:[-.4,1.6,-1.6],shape:"cube"},{id:"scoop_1",station:"scoop",color:11985097,from:[-1.6,1.22,-.5],to:[0,1.6,-1.6],shape:"cube"},{id:"scoop_2",station:"scoop",color:16043368,from:[-1,1.22,-.5],to:[.4,1.6,-1.6],shape:"cube"},{id:"top_0",station:"toppings",color:16033469,from:[-2.6,1.2,.7],to:[-2.03,1.55,.55],shape:"jar"},{id:"top_1",station:"toppings",color:10148296,from:[-2.1,1.2,.7],to:[-1.85,1.55,.55],shape:"jar"},{id:"top_2",station:"toppings",color:9260467,from:[-1.6,1.2,.7],to:[-1.67,1.55,.55],shape:"jar"},{id:"wipe_0",station:"counter",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"wipe_1",station:"counter",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"wipe_2",station:"counter",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"chakra_0",station:"chakra",color:10186179,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"chakra_1",station:"chakra",color:15181764,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"chakra_2",station:"chakra",color:16044938,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"candle_0",station:"candles",color:16181200,from:[-2.6,1.2,.7],to:[-2.03,1.52,.55],shape:"jar"},{id:"candle_1",station:"candles",color:16181200,from:[-2.1,1.2,.7],to:[-1.85,1.52,.55],shape:"jar"},{id:"candle_2",station:"candles",color:16181200,from:[-1.6,1.2,.7],to:[-1.67,1.52,.55],shape:"jar"},{id:"tarot_0",station:"tarot",color:15984592,from:[1.5,1.22,.35],to:[2.5,1.32,.35],shape:"cube"},{id:"tarot_1",station:"tarot",color:15984592,from:[1.9,1.22,.35],to:[2.7,1.32,.35],shape:"cube"},{id:"tarot_2",station:"tarot",color:15984592,from:[2.3,1.22,.35],to:[2.9,1.32,.35],shape:"cube"}],[{id:"dec_0",station:"decorate",color:16176864,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"dec_1",station:"decorate",color:16049072,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"dec_2",station:"decorate",color:14084304,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"case_0",station:"case",color:16176864,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"cube"},{id:"case_1",station:"case",color:14084304,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"cube"},{id:"case_2",station:"case",color:15061742,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"cube"},{id:"box_0",station:"box",color:16043368,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"box_1",station:"box",color:16043368,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"box_2",station:"box",color:16043368,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"taco_0",station:"taco",color:15909198,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"cube"},{id:"taco_1",station:"taco",color:15246636,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"cube"},{id:"taco_2",station:"taco",color:16181192,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"cube"},{id:"salsa_0",station:"salsa",color:14241597,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"jar"},{id:"salsa_1",station:"salsa",color:15246636,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"jar"},{id:"salsa_2",station:"salsa",color:8368233,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"jar"},{id:"order_0",station:"order",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"order_1",station:"order",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"order_2",station:"order",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"blend_0",station:"blend",color:15902298,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"jar"},{id:"blend_1",station:"blend",color:10212203,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"jar"},{id:"blend_2",station:"blend",color:14241628,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"jar"},{id:"fruit_0",station:"fruit",color:15902298,from:[-2.6,1.2,.7],to:[-2.03,1.45,.55],shape:"cube"},{id:"fruit_1",station:"fruit",color:10212203,from:[-2.1,1.2,.7],to:[-1.85,1.45,.55],shape:"cube"},{id:"fruit_2",station:"fruit",color:15909198,from:[-1.6,1.2,.7],to:[-1.67,1.45,.55],shape:"cube"},{id:"cup_0",station:"cups",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.36,.35],shape:"jar"},{id:"cup_1",station:"cups",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.36,.35],shape:"jar"},{id:"cup_2",station:"cups",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.36,.35],shape:"jar"}],[{id:"shelve_0",station:"shelve",color:12872538,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"book"},{id:"shelve_1",station:"shelve",color:6130294,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"book"},{id:"shelve_2",station:"shelve",color:13738570,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"book"},{id:"display_0",station:"display",color:7045032,from:[-2.6,1.2,.7],to:[-2.03,1.42,.55],shape:"book"},{id:"display_1",station:"display",color:10185626,from:[-2.1,1.2,.7],to:[-1.85,1.42,.55],shape:"book"},{id:"display_2",station:"display",color:11903367,from:[-1.6,1.2,.7],to:[-1.67,1.42,.55],shape:"book"},{id:"stamp_0",station:"stamp",color:2439994,from:[1.5,1.22,.35],to:[2.5,1.33,.35],shape:"cube"},{id:"stamp_1",station:"stamp",color:2439994,from:[1.9,1.22,.35],to:[2.7,1.33,.35],shape:"cube"},{id:"stamp_2",station:"stamp",color:2439994,from:[2.3,1.22,.35],to:[2.9,1.33,.35],shape:"cube"}]],ov={stock:"STOCK THE SHELF — click the 3 jars",bag:"PACK THE BAG — click the 3 groceries",sample:"SERVE SAMPLES — click the 3 cheese cubes",sort:"SORT THE CRATES — click the 3 crates",scan:"SCAN THE BOXES — click the 3 packages",conveyor:"LOAD THE CONVEYOR — click the 3 parcels",deliver:"DELIVER THE ORDER — click the 3 bags",tips:"COLLECT THE TIPS — click the 3 coins",flyers:"HAND OUT FLYERS — click the 3 flyers",weigh:"WEIGH THE CHOICES — click the 3 tokens",balance:"BALANCE THE SCALES — click the 3 weights",jackpot:"CLAIM THE JACKPOT — click the 3 gold coins",scoop:"SCOOP THE FLAVORS — click the 3 scoops",toppings:"FILL THE TOPPING BAR — click the 3 jars",counter:"WIPE THE COUNTER — click the 3 cloths",chakra:"SORT BY CHAKRA — click the 3 stones",candles:"LIGHT THE CANDLES — click the 3 candles",tarot:"LAY THE TAROT — click the 3 cards",decorate:"DECORATE THE CAKE — click the 3 tiers",case:"STOCK THE CASE — click the 3 cakes",box:"BOX THE PASTRY — click the 3 boxes",taco:"ASSEMBLE THE TACOS — click the 3 shells",salsa:"STOCK THE SALSA — click the 3 jars",order:"HAND OFF THE ORDER — click the 3 trays",blend:"BLEND THE SMOOTHIE — click the 3 blenders",fruit:"STACK THE FRUIT — click the 3 crates",cups:"CUP THE JUICE — click the 3 cups",shelve:"SHELVE THE BOOKS — click the 3 books",display:"BUILD THE DISPLAY — click the 3 feature books",stamp:"STAMP THE COVER — click the 3 stamps"};function lv(i){let e;const t=ke(i.color,{roughness:.55,metalness:i.shape==="coin"?.65:.05});return i.shape==="coin"?(e=nn(.14,.14,.05,t,0,0,0,16),e.rotation.x=Math.PI/2):i.shape==="jar"?e=nn(.13,.13,.32,t):i.shape==="crate"?e=Ae(.34,.32,.34,ke(hn("#c69a62"))):i.shape==="book"?(e=Ae(.26,.38,.1,t),e.add(Ae(.2,.32,.012,ke(15984592),0,0,.056,!1))):i.shape==="cube"?e=Ae(.22,.22,.22,t):e=Ae(.28,.34,.28,t),e}function cv(i){const e=new st;i.add(e);const t=Qx(),n=[];for(let L=0;L<10;L++){const U=new st;U.visible=L===0,e.add(U),n.push(U)}nv(n[0],t),iv(n[1]),sv(n[2]),rv(n[3]),["ice","crystal","cake","taco","juice","books"].forEach((L,U)=>Ax(L,n[4+U])),ld.forEach(L=>Hx(n[L],L));const r=[];n.forEach((L,U)=>{Px(L,U,U+1),ld.includes(U)&&qx(L,U),Bx(L,U),r.push(Xx(L,U))});function a(){}const o=new st;e.add(o),o.add(Ae(4.8,.9,2.7,ke(13808780),0,.45,0));const l=Ae(5.1,.13,3,ke(ie.teal),0,.88,0);o.add(l),o.add(Ae(5,.14,2.9,ke(ie.cream),0,.97,0));const c=new te(new Bt(3.2,1.55),new Gt({toneMapped:!1,map:Ux("SLAP HERE · MATCH WINS THE PILE"),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(0,1.046,.1),o.add(c);const d=new te(new Pi(.48,.58,36),new Gt({color:ie.yellow,side:St}));d.rotation.x=-Math.PI/2,d.position.set(0,1.055,.15),o.add(d);const u=new st;e.add(u),u.add(Ae(1.5,.1,.45,ke(ie.ink),0,1.32,-1.65)),u.add(Ae(.1,.32,.1,ke(ie.ink),-.65,1.16,-1.65)),u.add(Ae(.1,.32,.1,ke(ie.ink),.65,1.16,-1.65));const h=Ae(.75,.85,.45,ke(13146986),-1.85,1.42,.55);h.material.transparent=!0,h.material.opacity=.72,u.add(h),u.add(Ae(1.1,.08,.65,ke(ie.ink),1.9,1.08,.35)),u.add(Ae(.75,.05,.45,ke(ie.cream),2.7,1.08,.35));const p=new st;p.position.set(0,1,-1.68),u.add(p),p.add(Ae(1.05,.44,.38,ke(ie.ink),0,.22,0)),p.add(Ae(1.15,.06,.46,ke(ie.kraft),0,.46,0)),p.add(Ae(.3,.16,.3,ke(5989480),0,.55,-.05));const _=new tt({color:ie.yellow,emissive:ie.yellow,emissiveIntensity:.35,roughness:.45}),x=new tt({color:16043368,emissive:14723132,emissiveIntensity:.55,roughness:.3}),g=Ae(.92,.07,.04,_,0,.3,.21);p.add(g);for(const L of[-.42,.42]){const U=new te(new _t(.055,10,8),x);U.position.set(L,.3,.22),p.add(U)}const m=new N(0,1.58,-1.68);let v=0;const y=av.map(L=>L.map(U=>{const z=lv(U);z.position.set(...U.from),z.userData={id:U.id,station:U.station},u.add(z);const Y=new te(new Pi(.17,.23,24),new Gt({color:ie.yellow,side:St,transparent:!0,opacity:.9}));return Y.rotation.x=-Math.PI/2,Y.position.set(...U.from),Y.position.y+=.02,Y.visible=!1,u.add(Y),{id:U.id,station:U.station,mesh:z,glow:Y,restPos:new N(...U.from),targetPos:new N(...U.to),done:!1}})),M=Fx(e),w=new uu(16178344,14,22,1.6);w.position.set(0,5.3,0),e.add(w);let E=0;function f(){return y[E]}function S(L){E=Math.max(0,Math.min(9,L)),n.forEach((U,z)=>{U.visible=z===E}),l.material.color.setHex([ie.teal,14252652,4038347,9260467,16033469,10186179,14913445,15909198,9425077,10185546][E]),w.color.setHex([16178344,13162720,15782560,14993628,15256786,12626136,15255760,15517846,13032648,15256736][E]),k()}function R(L){for(const U of f())U.glow.visible=!!L&&U.station===L&&!U.done,U.mesh.material.emissive?.setHex(U.glow.visible?5981453:0);_.emissive.setHex(L?4038347:ie.yellow),_.color.setHex(L?4038347:ie.yellow)}function A(){v=1.15,_.emissive.setHex(8368233),_.color.setHex(8368233)}function D(L){return L.done=!0,L.glow.visible=!1,L.mesh.material.emissive?.setHex(0),L.mesh.position.copy(L.targetPos),f().filter(U=>U.station===L.station&&U.done).length>=3}function k(){for(const L of f())L.done=!1,L.mesh.position.copy(L.restPos),L.mesh.rotation.set(0,0,0),L.glow.visible=!1,L.mesh.material.emissive?.setHex(0)}return{root:e,island:o,lamp:w,boardLoop:M,setLandmarkLevels:a,setTier:S,setJobActive:R,completeProp:D,resetProps:k,celebrateJob:A,heroPos:m,update(L,U){if(r[E]?.update(L,U),v>0){v=Math.max(0,v-L);const z=v/1.15,Y=.35+Math.abs(Math.sin(U*14))*2.4*z;_.emissiveIntensity=Y,x.emissiveIntensity=.55+Y,g.scale.y=1+z*.7,v===0&&(_.emissive.setHex(ie.yellow),_.color.setHex(ie.yellow),x.emissiveIntensity=.55,g.scale.y=1)}},get props(){return f()},get tierName(){return Kx[E]},get tierSky(){return Jx[E]},jobLabel(L){return ov[L]||L},pilePos:new N(0,1.09,.15),bankerPos:new N(0,0,-2.55)}}const dv="modulepreload",uv=function(i,e){return new URL(i,e).href},fd={},hv=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=uv(d,n),d in fd)return;fd[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(n)for(let _=a.length-1;_>=0;_--){const x=a[_];if(x.href===d&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":dv,u||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((_,x)=>{p.addEventListener("load",_),p.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function fv(i){let e=null,t=null;const n=[],s=[],r=[];let a=!1;try{e=await(await hv(()=>import("./box3d-C2U5aAU0.js"),[],import.meta.url)).default({locateFile:()=>"./assets/box3d.wasm"}),t=new e.World({gravity:{x:0,y:-9.81,z:0},enableSleep:!0,enableContinuous:!0}),a=!0,t.createBody({type:"static",position:{x:0,y:-.1,z:0}}).createBox({halfExtents:{x:10,y:.1,z:11},friction:.7}),t.createBody({type:"static",position:{x:0,y:.52,z:0}}).createBox({halfExtents:{x:2.45,y:.45,z:1.45},friction:.6});const g=t.createBody({type:"dynamic",position:{x:3.9,y:.45,z:3.4},linearDamping:.6,angularDamping:.6});g.createBox({halfExtents:{x:.55,y:.35,z:.38},density:.5,friction:.5,restitution:.2}),n.push({body:g,mesh:i.cart,offset:new N(0,-.35,0)})}catch(p){console.warn("[physics] Box3D WASM unavailable, using custom solver fallback:",p),window.__physicsError=String(p&&p.stack||p),t=null}function o(p,_){const x=i.pilePos;s.push({mesh:p,from:_.clone(),to:x.clone(),t:0,delay:.24,spin:(Math.random()-.5)*6,body:null}),p.userData.pendingBody=!0}function l(p){if(a&&t)try{const _=t.createBody({type:"dynamic",position:{x:p.to.x,y:p.to.y+.5+Math.random()*.12,z:p.to.z},rotation:{x:0,y:0,z:0,w:1},linearDamping:.35,angularDamping:.55});_.createBox({halfExtents:{x:.34,y:.015,z:.5},density:.25,friction:.55,restitution:.12}),n.push({body:_,mesh:p.mesh})}catch(_){console.warn("[physics] card body failed",_)}}function c(){if(!(!a||!t)){for(const p of n)try{p.mesh.userData.isCard&&p.body.applyLinearImpulseToCenter({x:(Math.random()-.5)*.25,y:.35,z:(Math.random()-.5)*.25},!0)}catch{}d(.55)}}function d(p=1){if(!a||!t)return;const _=n.find(x=>x.mesh===i.cart);if(_)try{_.body.applyLinearImpulseToCenter({x:-.4*p,y:.15*p,z:.25*p},!0),_.body.applyTorque({x:0,y:.4*p,z:0},!0)}catch{}}function u(p){r.push({prop:p,t:0,from:p.mesh.position.clone(),to:p.targetPos.clone()}),a&&t&&d(.25)}function h(p){for(let _=s.length-1;_>=0;_--){const x=s[_];if(x.t+=p,x.t<x.delay)continue;const g=Math.min(1,(x.t-x.delay)/.22);x.mesh.position.lerpVectors(x.from,x.to,g),x.mesh.position.y+=Math.sin(g*Math.PI)*.55,x.mesh.rotation.z=(1-g)*x.spin,x.mesh.rotation.x=(1-g)*.4,g>=1&&(x.mesh.rotation.set(-Math.PI/2,0,(Math.random()-.5)*.16),l(x),s.splice(_,1))}for(let _=r.length-1;_>=0;_--){const x=r[_];x.t+=p*4.5;const g=Math.min(1,x.t);x.prop.mesh.position.lerpVectors(x.from,x.to,g),x.prop.mesh.position.y+=Math.sin(g*Math.PI)*.35,x.prop.mesh.rotation.y+=p*4,g>=1&&(x.prop.mesh.position.copy(x.to),r.splice(_,1))}if(a&&t){try{t.step(1/60,2)}catch(_){console.warn("[physics] step error",_)}for(const _ of n)try{const x=_.body.getPosition(),g=_.body.getRotation();_.mesh.position.set(x.x,x.y,x.z),_.offset&&_.mesh.position.add(_.offset),_.mesh.quaternion.set(g.x,g.y,g.z,g.w)}catch{}}}return{step:h,addCardBody:o,slapPile:c,nudgeCart:d,placeProp:u,get engine(){return a?"Box3D WASM":"Custom solver"}}}const so=["I only charge what the market will bear.","Aged, not outdated. There is a difference.","Fine goods, fair price. The price is what I say it is.","Step right up. I sell quality, not discounts.","That card is pasteurized. Mine is aged. We are not the same.","I would never overcharge a friend. We are not friends yet.","A happy customer pays twice. It is basic arithmetic.","Mind the rind, and the bottom line.","I built this counter one honest wedge at a time.","You look like a negotiator. I love negotiators."],pv=["Beautiful play. I applaud the craftsmanship.","A sharp mind. I respect that.","Well played — almost worth the discount."],mv=["Nobody slam? Then nobody gets a deal.","Fine. I will wipe the counter and rebuild my margins.","That was a strategic pause. Do not call it hesitation."];function nt(i,e={}){return new tt({color:i,roughness:e.roughness??.65,metalness:e.metalness??.05,...e})}function Mt(i,e,t,n,s=0,r=0,a=0){const o=new te(new Ct(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function gv(){const e=new nu;e.absarc(0,0,1.06,0,Math.PI*2,!1);const t=[[-.7,.36,.18],[.72,.3,.16],[-.78,-.18,.17],[.78,-.22,.16],[-.46,-.56,.17],[.46,-.58,.16],[0,-.74,.14],[-.56,.72,.13],[.56,.72,.12]];for(const[l,c,d]of t){const u=new Xo;u.absarc(l,c,d,0,Math.PI*2,!0),e.holes.push(u)}const n=new _l(e,{depth:.82,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.07,bevelThickness:.07,curveSegments:36});n.center();const s=new te(n,nt(15906107,{map:xx(),roughness:.58,metalness:.02}));s.castShadow=!0,s.receiveShadow=!0;const r=nt(13206556,{roughness:.85});for(const l of[-.42,.42]){const c=new te(new ri(1.04,.065,10,48),r);c.position.z=l,c.castShadow=!0,s.add(c)}const a=new te(new Ot(1.06-.01,1.06-.01,.8,48,1,!0),nt(14257186,{roughness:.82,side:St}));a.rotation.x=Math.PI/2,a.castShadow=!0,s.add(a);const o=nt(11037202,{roughness:1,side:St});for(const[l,c,d]of t){const u=new te(new ri(d,.028,8,20),o);u.position.set(l,c,.43),s.add(u)}return s}function _v(){const i=new st,e=nt(3351579,{roughness:.92}),t=new te(new _t(.1,14,10),e);t.scale.set(1.5,.62,.7),t.position.set(0,-.01,.02),t.castShadow=!0,i.add(t);for(const n of[-1,1]){const s=new Jd([new N(n*.06,.01,.02),new N(n*.2,-.03,.05),new N(n*.36,.02,.06),new N(n*.49,.14,.05),new N(n*.52,.25,.02),new N(n*.44,.31,0)]),r=new te(new vl(s,26,.052,9,!1),e);r.castShadow=!0,i.add(r);const a=new te(new _t(.05,10,8),e);a.position.set(n*.44,.31,0),i.add(a)}return i}function pd(i){const e=new st,t=nt(3811871,{roughness:.95}),n=new te(new ua(.038,.2,4,10),t);return n.rotation.z=i*.34-.18,n.castShadow=!0,e.add(n),e}function xv(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=16;for(let a=0;a<128;a+=t)for(let o=0;o<128;o+=t)e.fillStyle=(o/t+a/t)%2?"#d9534f":"#ead9b8",e.fillRect(o,a,t,t);const n=new oi(i);n.colorSpace=Pt;const s=new st,r=new te(new Bt(.44,.34),new tt({map:n,side:St,roughness:.95}));return r.castShadow=!0,s.add(r),s.visible=!1,s}function vv(i){const e=new st,t=nt(16447210,{roughness:.7}),n=nt(2439994,{roughness:.8});e.add(Mt(.28,.3,.17,t,0,0,0)),e.add(Mt(.3,.1,.19,n,0,-.18,0)),e.add(Mt(.08,.32,.09,t,-i*.06,.26,.03));for(let s=0;s<3;s++)e.add(Mt(.07,.17-s*.02,.08,t,i*(.04+s*.06),.16-s*.02,.02));return e}function md(i,e,t=null){const n=new st;n.add(Mt(.56,.18,.18,e,i*.28,0,0));const s=Mt(.09,.2,.2,nt(15984592),i*.56,0,0);n.add(s);const r=vv(i);return r.position.set(i*.72,-.02,.06),n.add(r),t&&(t.position.set(i*.72,-.05,.22),n.add(t)),{arm:n,glove:r}}function Sv(){const i=new st,e=nt(16513002),t=nt(14252652),n=new te(new Ot(.44,.4,.22,20),e);n.position.y=.11,n.castShadow=!0,i.add(n);const s=new te(new Ot(.52,.52,.04,22),t);return s.castShadow=!0,i.add(s),i}function Mv(){const i=new st,e=nt(2828851,{roughness:.85}),t=new te(new _t(.4,20,14,0,Math.PI*2,0,Math.PI/2),e);t.scale.y=1.15,t.position.y=.04,t.castShadow=!0,i.add(t);const n=new te(new Ot(.54,.54,.05,24),e);n.castShadow=!0,i.add(n);const s=new te(new Ot(.1,.1,.06,8),nt(15906107,{metalness:.4}));return s.rotation.x=Math.PI/2,s.position.set(0,.2,.37),i.add(s),i}function yv(){const i=new st;i.add(Mt(.52,.1,.1,nt(2439994),0,0,0));const e=new te(new Ot(.11,.11,.12,14),nt(16043368,{emissive:16043368,emissiveIntensity:.6}));return e.rotation.x=Math.PI/2,e.position.set(0,0,.08),i.add(e),i}function bv(){const i=new st,e=nt(16043368,{metalness:.6,roughness:.3}),t=new te(new Ot(.36,.38,.1,16),e);i.add(t);for(let n=0;n<3;n++){const s=new te(new xn(.16,.3,4),nt(15906107));s.position.set((n-1)*.22,.18,0),s.rotation.y=Math.PI/4,i.add(s)}return i}function Ev(){const i=new st;return i.add(Mt(.34,.44,.04,nt(10185534),0,0,0)),i.add(Mt(.28,.36,.02,nt(16183778),0,0,.03)),i.add(Mt(.12,.05,.05,nt(13214537,{metalness:.6}),0,.2,.04)),i}function Tv(){const i=new st,e=new te(new Ot(.025,.025,1.3,10),nt(3811352));e.position.y=-.55,i.add(e);const t=new te(new _t(.075,14,10),nt(16043368,{metalness:.7,roughness:.25}));return t.position.y=.1,i.add(t),i}function wv(i,e){const t=new st;t.position.copy(e),i.add(t);const n=nt(2964042,{map:td()}),s=nt(1909284,{roughness:.35,metalness:.15});for(const se of[-.36,.36]){t.add(Mt(.28,.52,.28,n,se,.28,0));const ue=Mt(.34,.14,.48,s,se,.07,.09);t.add(ue)}const r=new st;r.position.set(0,1.48,0),t.add(r);const a=gv();a.scale.setScalar(1.02),r.add(a);const o=new st;o.position.set(0,.3,.5),r.add(o);const l=nt(16579055),c=nt(1780266),d=[];for(const se of[-.24,.24]){const ue=new st;ue.position.set(se,.18,0);const Ie=new te(new _t(.13,16,12),l);Ie.scale.set(1,1.15,.45),ue.add(Ie);const Ye=new te(new _t(.055,12,10),c);Ye.position.set(0,0,.055),ue.add(Ye),o.add(ue),d.push({eye:ue,pupil:Ye})}const u=pd(-1),h=pd(1);u.position.set(-.25,.38,.035),h.position.set(.25,.38,.035),o.add(u,h);const p=_v();p.position.set(0,-.02,.05),p.scale.setScalar(1.22),o.add(p);const _=[];for(let se=0;se<6;se++){const ue=new te(new _t(.045,8,6),nt(16043368,{roughness:.25,emissive:15246636,emissiveIntensity:.25}));ue.position.set(-.62+se%3*.62,.14+Math.floor(se/3)*.28,.42),ue.visible=!1,ue.userData.phase=se*.7,o.add(ue),_.push(ue)}const x=Mt(.14,.03,.03,c,0,-.16,.02);o.add(x);const g=nt(13214537,{metalness:.65,roughness:.3}),m=new st;m.position.set(0,-.6,.58),r.add(m),m.add(Mt(.64,.34,.14,g,0,0,0));const v=new tt({map:Ci("BARON","AGED CHEDDAR","#19372e","#c9a349"),roughness:.4});m.add(Mt(.52,.24,.03,v,0,0,.08));for(let se=0;se<3;se++){const ue=new te(new Ot(.045,.045,.03,12),g);ue.rotation.x=Math.PI/2,ue.position.set(.44,.15-se*.22,.42),r.add(ue)}const y=[],M=[];let w,E;const f=[{sleeve:nt(15984592),vest:nt(16513002,{roughness:.85})},{sleeve:nt(2964042),vest:nt(15105570,{roughness:.6})},{sleeve:nt(7021620,{roughness:.6}),vest:nt(2964042,{map:td()})},{sleeve:nt(6171256,{roughness:.5}),vest:nt(16043368,{metalness:.4,roughness:.35})}];for(let se=0;se<4;se++){const ue=new st;ue.visible=se===0,r.add(ue),y.push(ue);const Ie=f[se];if(se===0){const K=Mt(1.24,.64,.07,Ie.vest,0,-.56,.5);ue.add(K);for(const pe of[-.46,-.24,.24,.46])ue.add(Mt(.06,.64,.08,nt(14252652),pe,-.56,.52));const fe=Mt(.32,.14,.04,new tt({map:Ci("BARON","DELI","#faf6ea","#d97a6c")}),0,-.4,.55);ue.add(fe);const de=Sv();de.position.set(.36,1.06,-.05),de.rotation.z=-.16,ue.add(de),ue.add(Mt(.2,.12,.06,nt(14252652),-.12,-.12,.53)),ue.add(Mt(.2,.12,.06,nt(14252652),.12,-.12,.53))}else if(se===1){ue.add(Mt(1.26,.88,.07,Ie.vest,0,-.34,.5)),ue.add(Mt(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.18,.52)),ue.add(Mt(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.58,.52));const K=yv();K.position.set(0,.82,.42),ue.add(K)}else if(se===2){ue.add(Mt(1.28,.96,.08,Ie.vest,0,-.3,.49)),ue.add(Mt(.2,.6,.09,nt(7021620),-.72,-.42,.16)),ue.add(Mt(.2,.6,.09,nt(7021620),.72,-.42,.16)),ue.add(Mt(.16,.26,.06,nt(15984592),0,-.24,.53));const K=Mv();K.position.set(.36,.94,-.04),K.rotation.z=-.12,ue.add(K);const fe=new te(new ri(.15,.022,10,24),g);fe.position.set(.24,.34,.54),ue.add(fe)}else{ue.add(Mt(1.34,1.02,.08,Ie.vest,0,-.28,.49));const K=Mt(.18,1.1,.1,nt(9260467),0,-.26,.54);K.rotation.z=.52,ue.add(K);for(const pe of[-.72,.72])ue.add(Mt(.3,.12,.3,g,pe,.55,0));const fe=bv();fe.position.set(0,1.02,0),ue.add(fe);const de=new te(new ri(.28,.015,8,24,Math.PI),g);de.position.set(.3,-.3,.56),de.rotation.z=-.3,ue.add(de)}const Ye=se===1?Ev():se===2?Tv():null;w=md(-1,Ie.sleeve,Ye),E=md(1,Ie.sleeve,null),w.arm.position.set(-.94,-.06,.12),E.arm.position.set(.94,-.06,.12);const Ze=xv();Ze.position.set(-.72,-.16,.18),Ze.rotation.x=-.35,w.arm.add(Ze),ue.add(w.arm,E.arm),M.push({leftArm:w,rightArm:E,towel:Ze})}let S=0,R=0,A=0,D=-1,k=0,L="idle",U=0,z=!1,Y=()=>{};function H(se){Y=se}function X(se){k=(se%y.length+y.length)%y.length,y.forEach((ue,Ie)=>{ue.visible=Ie===k})}function F(){let se=Math.floor(Math.random()*so.length);se===D&&(se=(se+1)%so.length),D=se,Y(so[se]),A=2.4,R=1.4}function O(){S=.45}function j(se){z=!!se,z&&L!=="clap"&&L!=="angry"&&(L="impatient",U=0)}function re(se){return se[Math.floor(Math.random()*se.length)]}function Ue(){L="clap",U=0,z=!1,Y(re(pv)),A=2.2,R=1.4}function q(){L="angry",U=0,z=!1,Y(re(mv)),A=2.4}function ge(){L="celebrate",U=0,z=!1,Y(re(["MATCH! Mind the rind!","Exactly the price I had in mind.","A deal beautifully aged."])),A=2,R=1.2}function Ne(se){const ue=se==="vice"||se==="action";r.scale.setScalar(ue?1.05:1),d.forEach(Ie=>Ie.pupil.scale.setScalar(ue?1.35:1))}function We(se){const ue=((se??k)%4+4)%4;return([.95,.82,.68,.55][ue]??.95)+Math.random()*.32}function xe(se,ue,Ie){U+=se,r.position.y=1.48+Math.sin(ue*1.7)*.045+Math.sin(ue*.45)*.02,r.rotation.y=Math.sin(ue*.55)*.1,r.rotation.z=Math.sin(ue*.38+1.2)*.045,r.rotation.x=Math.sin(ue*.31)*.02;const Ye=L==="angry"?Math.max(0,1-U/1.6):0,Ze=L==="clap"?Math.max(0,1-U/1.1):0,K=L==="celebrate"?Math.max(0,1-U/1.2):0,fe=z?.2:Ye?-.24:0;u.rotation.z=-.18+fe+Math.sin(ue*.9)*.02,h.rotation.z=.34-fe+Math.sin(ue*.8+1)*.02;for(const pe of M){const he=pe.leftArm.arm,Xe=pe.rightArm.arm;if(he.rotation.set(Math.sin(ue*.9)*.05,Math.sin(ue*.6)*.06,Math.sin(ue*1.4)*.1),Xe.rotation.set(Math.sin(ue*1.25+1)*.07,Math.sin(ue*.8+2)*.05,Math.sin(ue*1.05+.5)*.06),he.position.set(-.94,-.06,.12),Xe.position.set(.94,-.06,.12),pe.leftArm.glove.rotation.z=Math.sin(ue*2.1)*.12,pe.rightArm.glove.rotation.x=Math.sin(ue*1.7+1)*.1,pe.towel&&(pe.towel.visible=Ye>0),z&&(he.rotation.x-=.28,he.rotation.z+=Math.sin(ue*7)*.12,Xe.rotation.z-=.2,Xe.rotation.x+=Math.sin(ue*9)*.08),Ze>0){const Fe=Ze*Math.abs(Math.sin(U*13));he.position.x=-.94+.46*Ze,Xe.position.x=.94-.46*Ze,he.rotation.y+=.85*Ze+Fe*.15,Xe.rotation.y-=.85*Ze+Fe*.15,he.rotation.z+=Fe*.25,Xe.rotation.z-=Fe*.25}K>0&&(Xe.rotation.x-=.9*K,he.rotation.y+=.6*K),Ye>0&&(he.rotation.x-=1*Ye,he.position.z+=.34*Ye,Xe.rotation.z-=.55*Ye)}const de=M[k];if(S>0){S-=se;const pe=Math.max(0,S/.45);de.rightArm.arm.rotation.x-=1.25*pe,de.rightArm.arm.position.z+=(1-pe)*.55}_.forEach((pe,he)=>{pe.visible=z||Ye>0,pe.visible&&(pe.position.y=.14+Math.floor(he/3)*.28+Math.sin(ue*3+pe.userData.phase)*.03)}),R>0?(R-=se,p.rotation.z=Math.sin(R*16)*.22*Math.min(1,R)):p.rotation.z*=.9,d.forEach((pe,he)=>{pe.pupil.position.x=Math.sin(ue*(1+he*.2))*.025,pe.pupil.position.y=Math.sin(ue*.8+he)*.012,pe.pupil.scale.lerp(new N(1,1,1),se*4)}),r.scale.lerp(new N(1,1,1),se*4),A>0&&(A-=se),Ie&&A<=0&&Math.random()<se*.05&&F()}return{root:t,onSay:H,setTier:X,taunt:F,slap:O,celebrate:ge,clap:Ue,angry:q,setImpatient:j,reactToCall:Ne,reactionDelay:We,update:xe}}const Av={market:"./assets/audio/market_loop.ogg",upbeat:"./assets/audio/upbeat_loop.ogg",vice:"./assets/audio/vice_tension.ogg",vendor:"./assets/audio/vendor_sting.mp3",march:"./assets/audio/march.mp3",victories:"./assets/audio/victories.mp3"};function Rv(){let i=null,e=!1,t=null;const n={};for(const[d,u]of Object.entries(Av)){const h=new Audio(u);h.loop=!0,h.volume=d==="market"?.28:.25,n[d]=h}function s(){if(!i){const d=window.AudioContext||window.webkitAudioContext;d&&(i=new d)}i&&i.state==="suspended"&&i.resume()}function r(d){if(e&&(s(),!(t===d&&n[d].paused===!1))){for(const[u,h]of Object.entries(n))u!==d&&(h.pause(),h.currentTime=0);t=d,n[d].play().catch(()=>{})}}function a(){for(const d of Object.values(n))d.pause();t=null}function o(){return e=!e,e?t&&n[t].play().catch(()=>{}):a(),e}function l(d,u,h="triangle",p=.12,_=0){if(!e&&p>0||(s(),!i))return;const x=i.createOscillator(),g=i.createGain();x.type=h,x.frequency.setValueAtTime(d,i.currentTime),_&&x.frequency.exponentialRampToValueAtTime(Math.max(40,d+_),i.currentTime+u),g.gain.setValueAtTime(p,i.currentTime),g.gain.exponentialRampToValueAtTime(.001,i.currentTime+u),x.connect(g),g.connect(i.destination),x.start(),x.stop(i.currentTime+u)}function c(d=.08,u=.16){if(s(),!i)return;const h=i.createBuffer(1,Math.floor(i.sampleRate*d),i.sampleRate),p=h.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=(Math.random()*2-1)*(1-g/p.length);const _=i.createBufferSource(),x=i.createGain();x.gain.value=u,_.buffer=h,_.connect(x),x.connect(i.destination),_.start()}return{play:r,stop:a,toggle:o,get enabled(){return e},sfx:{card:()=>{c(.06,.12),l(280,.07,"triangle",.07,-80)},slap:()=>{c(.12,.28),l(160,.12,"square",.09,-90)},match:()=>{l(523,.14,"triangle",.14),setTimeout(()=>l(784,.22,"triangle",.14),90)},win:()=>{[523,659,784,1046].forEach((d,u)=>setTimeout(()=>l(d,.24,"triangle",.13),u*85))},fail:()=>{l(220,.22,"sawtooth",.09,-90)},register:()=>{l(1046,.1,"sine",.12),setTimeout(()=>l(1318,.14,"sine",.1),70)},job:()=>{l(440,.1,"triangle",.12),setTimeout(()=>l(660,.16,"triangle",.12),70)},wheel:()=>{for(let d=0;d<6;d++)setTimeout(()=>l(360+d*55,.05,"square",.05),d*60)},jobStart:()=>{l(330,.09,"square",.07),setTimeout(()=>l(494,.14,"triangle",.09),85)},tension:()=>{l(880,.04,"square",.045)},taunt:()=>{l(196,.18,"sawtooth",.06,40)}}}}function Cv(i,e){const r=new Ot(.09,.09,.02,12),a=new tt({color:16043368,metalness:.65,roughness:.28,emissive:7031301,emissiveIntensity:.25}),o=new Ct(.09,.09,.012),l=new tt({color:15261640,roughness:.7}),c=new gi(new Ct(.22,.32,.012),new tt({color:15984592,roughness:.6}),16);c.instanceMatrix.setUsage(rr),i.add(c);const d=new gi(r,a,48),u=new gi(o,l,64),h=new gi(new _t(.075,8,6),new Gt({color:15261640,transparent:!0,opacity:.48,depthWrite:!1}),28);d.instanceMatrix.setUsage(rr),u.instanceMatrix.setUsage(rr),h.instanceMatrix.setUsage(rr),i.add(d,u,h);const p=[],_=[],x=[],g=[],m=new Wt,v=new rt;let y=0,M=0;const w=document.createElement("div");w.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;",document.getElementById("app").appendChild(w);function E(){return new N(.88,.94,.6).unproject(e)}function f(X,F=12,O=16043368){const j=E();for(let re=0;re<F&&p.length<48;re++){const Ue=j.clone().sub(X).multiplyScalar(.55+Math.random()*.35);Ue.x+=(Math.random()-.5)*3.2,Ue.y+=2.5+Math.random()*2.2,Ue.z+=(Math.random()-.5)*2,p.push({p:X.clone().add(new N((Math.random()-.5)*.5,.1,(Math.random()-.5)*.4)),v:Ue,life:0,max:.85+Math.random()*.3,spin:Math.random()*8,color:O})}}function S(X,F=4){for(let O=0;O<F&&x.length<16;O++)x.push({p:X.clone(),v:new N((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*2.5),life:0,max:1+Math.random()*.4,spin:(Math.random()-.5)*10})}function R(X,F=12){for(let O=0;O<F&&g.length<28;O++)g.push({p:X.clone().add(new N((Math.random()-.5)*.5,Math.random()*.08,(Math.random()-.5)*.3)),v:new N((Math.random()-.5)*.35,.6+Math.random()*.5,(Math.random()-.5)*.3),life:0,max:1.1+Math.random()*.5})}function A(X,F=28){const O=[16043368,14252652,4038347,8368233,9260467,15984592];for(let j=0;j<F&&_.length<64;j++)_.push({p:X.clone().add(new N((Math.random()-.5)*3,2.6+Math.random(),(Math.random()-.5)*2)),v:new N((Math.random()-.5)*1.6,-.6-Math.random(),(Math.random()-.5)*1.2),life:0,max:2+Math.random(),spin:Math.random()*10,color:O[j%O.length]})}const D=new Map,k=[];function L(X,F){const O=X+(F?"g":"b");if(D.has(O))return D.get(O);const j=document.createElement("canvas");j.width=512,j.height=256;const re=j.getContext("2d"),Ue=F?"#f4cd68":"#d97a6c",q="#253b3a";re.textAlign="center",re.textBaseline="middle",re.font='700 34px "Special Elite", monospace',re.fillStyle="#f6f0e0",re.fillText(F?"BALANCE +":"BALANCE −",256,52),re.font='900 132px "Bowlby One SC", "Trebuchet MS", sans-serif',re.lineWidth=14,re.lineJoin="round",re.strokeStyle=q,re.strokeText(X,256,148),re.fillStyle=Ue,re.fillText(X,256,148);const ge=new oi(j);return ge.colorSpace=Pt,ge.minFilter=fn,ge.magFilter=Ut,ge.anisotropy=16,ge.needsUpdate=!0,D.set(O,ge),ge}function U(X,F,O=!0){const j=`${F>=0?"+":"−"}${Math.abs(F)}`,re=new Vd({map:L(j,O),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ue=new af(re);Ue.scale.set(2,1,1),Ue.position.copy(X).add(new N(1.6,1.25,.4)),Ue.renderOrder=30,i.add(Ue),k.push({sprite:Ue,life:0,max:1.6,baseY:Ue.position.y,drift:(Math.random()-.5)*.5})}function z(X="rgba(244,205,104,.32)"){w.style.background=X,w.style.opacity="1",setTimeout(()=>{w.style.opacity="0"},90)}function Y(X=.08){y=Math.max(y,X),M=.28}function H(X){for(let F=p.length-1;F>=0;F--){const O=p[F];if(O.life+=X,O.v.y-=9*X,O.p.addScaledVector(O.v,X),O.life>=O.max){p.splice(F,1);continue}}for(let F=0;F<48;F++)if(F<p.length){const O=p[F];m.position.copy(O.p),m.rotation.set(Math.PI/2+O.spin*O.life,O.spin*O.life*.6,0),m.scale.setScalar(1),m.updateMatrix(),d.setMatrixAt(F,m.matrix),v.setHex(O.color),d.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),d.setMatrixAt(F,m.matrix);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);for(let F=x.length-1;F>=0;F--){const O=x[F];O.life+=X,O.v.y-=7*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&x.splice(F,1)}for(let F=0;F<16;F++){if(F<x.length){const O=x[F];m.position.copy(O.p),m.rotation.set(.2,O.spin*O.life,O.spin*O.life*.4),m.scale.setScalar(1)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),c.setMatrixAt(F,m.matrix)}c.instanceMatrix.needsUpdate=!0;for(let F=_.length-1;F>=0;F--){const O=_[F];O.life+=X,O.v.y-=2.2*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&_.splice(F,1)}for(let F=0;F<64;F++)if(F<_.length){const O=_[F];m.position.copy(O.p),m.rotation.set(O.spin*O.life,O.spin*O.life,0),m.scale.setScalar(1),m.updateMatrix(),u.setMatrixAt(F,m.matrix),v.setHex(O.color),u.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),u.setMatrixAt(F,m.matrix);u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);for(let F=g.length-1;F>=0;F--){const O=g[F];O.life+=X,O.v.y-=.12*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&g.splice(F,1)}for(let F=0;F<28;F++){if(F<g.length){const O=g[F],j=O.life/O.max,re=(.45+j*1.5)*(j>.72?Math.max(0,(1-j)/.28):1);m.position.copy(O.p),m.rotation.set(0,O.life*.8,0),m.scale.setScalar(re)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),h.setMatrixAt(F,m.matrix)}h.instanceMatrix.needsUpdate=!0;for(let F=k.length-1;F>=0;F--){const O=k[F];O.life+=X;const j=O.life/O.max;if(j>=1){i.remove(O.sprite),O.sprite.material.dispose(),k.splice(F,1);continue}O.sprite.position.y=O.baseY+j*.9,O.sprite.position.x+=O.drift*X;const re=j<.18?.6+j/.18*.55:1.15-(j-.18)*.12;O.sprite.scale.set(2*re,1*re,1),O.sprite.material.opacity=j>.6?Math.max(0,(1-j)/.4):1}y>0&&(y-=X/M*y,y<.002&&(y=0),e.position.x+=(Math.random()-.5)*y,e.position.y+=(Math.random()-.5)*y)}return{spawnCoins:f,spawnCards:S,spawnConfetti:A,spawnSteam:R,spawnRewardNumber:U,flash:z,shakeScreen:Y,update:H}}const Uu="vv_meta_v1",Pv=[["fortune","FORTUNE","FORTUNE cards",15,16043368],["vice","VICE","VICE cards",25,9260467],["badbreak","BAD BREAK","BAD BREAK cards",15,13222596],["lifestyle","LIFESTYLE","LIFESTYLE cards",53,14252652],["action","WILD","WILD cards",10,4038347]],Lv=[["SHOP SIGN",120],["DISPLAY CASE",180],["COOLER",260],["CHECKOUT",380],["REGISTER",520]],Iv=["Neighborhood Grocery","Discount Market","Corner Bodega","Farmers Market","Butcher Shop","Fishmonger","Cheese Shop","Health Co-op","Asian Grocery","Gas-Station Convenience","Pastel Ice Cream","Gelateria","Bubble Tea Parlour","Cookie Store","Cake Boutique","Macaron Shop","Donut Shop","Chocolate Shop","Crystal & Reiki","Apothecary","Bath & Body","Fragrance Counter","Yoga Studio Shop","Tea Shop","Barbershop","Bookstore","Vinyl Shop","Comics","Toy Store","Art Supply","Fabric & Craft","Hardware","Flower Shop","Pet Store","Post Office","Bank Branch","Laundromat","Pharmacy","Museum Gift Shop","Airport Kiosk","Taco Truck","Juice Van","Coffee Cart","Night Market","Street Bazaar","Stadium Concession","Holiday Pop-Up","Flea Market"];function Dv(){try{return JSON.parse(localStorage.getItem(Uu))||{}}catch{return{}}}function kr(i){try{localStorage.setItem(Uu,JSON.stringify(i))}catch{}}function Nv({scene:i,market:e,game:t,audio:n,onTierPick:s}){const r=Object.assign({album:{},maxTier:0,landmarks:[0,0,0,0,0],lastSpin:"",rolls:0,spent:0},Dv()),a=document.createElement("div");a.className="meta-panel hidden",a.innerHTML=`
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`,document.getElementById("app").appendChild(a);function o(){r.landmarks.forEach((_,x)=>{for(let g=0;g<Math.min(_,6);g++)e.boardLoop.houseFor(x,g)}),e.setLandmarkLevels(r.landmarks)}function l(){const _=document.getElementById("meta-body");_.innerHTML=Pv.map(([x,g,m,v,y])=>{const M=Math.min(v,r.album[x]||0),w=Math.round(M/v*100),E=Array.from({length:Math.min(9,v)},(f,S)=>`<span class="slot ${S<Math.round(M/v*9)?"filled":""}" style="--c:#${y.toString(16).padStart(6,"0")}"></span>`).join("");return`<div class="set-row"><div class="set-title">${g} <small>${m}</small></div>
        <div class="slots">${E}</div><div class="set-prog">${M} / ${v} · ${w}%</div></div>`}).join("")+'<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>'}function c(){const _=document.getElementById("meta-body");_.innerHTML=`<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${Iv.map((x,g)=>{const m=[0,1,2,3,10,14,18,40,41,25].includes(g),v=m&&g<=r.maxTier;return`<div class="shop-cell ${v?"open":""}" ${v?`data-shop="${g}"`:""}>
          <b>${g+1}. ${x}</b><small>${v?"PLAYABLE":m?"LOCKED":"SPEC ONLY"}</small></div>`}).join("")}</div>`,_.querySelectorAll("[data-shop]").forEach(x=>x.addEventListener("click",()=>{const g=+x.dataset.shop,m=[0,1,2,3,4,6,5,7,8,9][g]??0;s(m),a.classList.add("hidden")}))}function d(){const _=document.getElementById("meta-body"),x=Math.max(0,t.state.score.player);_.innerHTML=Lv.map(([g,m],v)=>{const y=r.landmarks[v],M=m*(y+1);return`<div class="set-row"><div class="set-title">${g} <small>Lv ${y}/6</small></div>
        <div class="set-prog">${"■".repeat(y)}${"□".repeat(6-y)}</div>
        <button class="buy-land" data-i="${v}" data-price="${M}" ${x<M||y>=6?"disabled":""}>UPGRADE · ${M} pts</button></div>`}).join("")+`<p class="meta-note">Balance: ${x} pts · each upgrade drops a house on the table.</p>`,_.querySelectorAll(".buy-land").forEach(g=>g.addEventListener("click",()=>{const m=+g.dataset.i,v=+g.dataset.price;r.landmarks[m]>=6||(t.spendPoints(v),r.landmarks[m]++,r.spent+=v,kr(r),o(),d(),n.sfx.register())}))}function u(){const _=document.getElementById("meta-body"),x=new Date().toISOString().slice(0,10),g=r.lastSpin!==x;_.innerHTML=`<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${g?"One free spin per day.":"Come back tomorrow for another spin."}</p>
      <button id="spin-btn" ${g?"":"disabled"}>SPIN</button>
      <div id="wheel-result">${r.lastResult||""}</div></div>`;const m=document.getElementById("spin-btn");m&&m.addEventListener("click",()=>{r.lastSpin=x;const v=["SHIELD +1","BONUS SLAM +1","DRAW 3 CARDS","+25 BALANCE","ROLLS +5"],y=v[Math.floor(Math.random()*v.length)];r.lastResult="YOU WON: "+y,y.startsWith("SHIELD")?t.reward("shield"):y.startsWith("BONUS")?t.reward("bonus"):y.startsWith("DRAW")?t.reward("draw"):y.startsWith("+25")?t.reward("points"):r.rolls+=5,kr(r),n.sfx.wheel(),u()})}const h={album:l,map:c,upgrades:d,wheel:u};a.querySelectorAll(".meta-tab").forEach(_=>_.addEventListener("click",()=>{a.querySelectorAll(".meta-tab").forEach(x=>x.classList.remove("active")),_.classList.add("active"),h[_.dataset.tab]()})),a.querySelector("#meta-close").addEventListener("click",()=>a.classList.add("hidden"));const p=document.createElement("button");return p.className="btn meta-open",p.textContent="🏆 TYCOON FILES",p.addEventListener("click",()=>{a.classList.toggle("hidden"),h[a.querySelector(".meta-tab.active").dataset.tab]()}),document.querySelector("#left").appendChild(p),o(),{onCardWon(_){r.album[_.type]=(r.album[_.type]||0)+1,kr(r)},onTierComplete(_){r.maxTier=Math.max(r.maxTier,_),kr(r)},refresh(){a.classList.contains("hidden")||h[a.querySelector(".meta-tab.active").dataset.tab]()},panel:a}}const zr=["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"];function gd(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function Uv({decks:i,market:e,physics:t,banker:n,audio:s,ui:r,vfx:a}){let o=i.master,l=[],c=[];const d={player:[],banker:[]},u=[],h=[],p=new Ct(.62,.014,.93),_={player:0,banker:0},x={player:0,banker:0},g={player:0,banker:0};let m=0,v=0,y="player",M="idle",w=!1,E=0,f=null,S=null,R=0,A=0,D=0,k=null,L=0,U=null,z="",Y="hand";const H={player:0,banker:0,laps:3,steps:15},X=i.callCycle;function F(){return X[v%X.length]}function O(ae){r.log(ae)}function j(ae,P=!1){r.banner(ae,P)}function re(){r.stats({deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,score:_.player,bankerScore:_.banker,shield:R,bonusSlam:A,tier:m,mode:Y,race:{...H},tableInfo:{lastPlay:U,pile:u.length,pilePoints:u.reduce((ae,P)=>ae+(P.points||0),0),score:_.player,bankerScore:_.banker},why:z}),r.hand(d.player),r.call(F()),r.slapHot(!!f),r.job(S)}function Ue(ae=!1){for(l=gd(o.map(P=>({...P}))),d.player=[],d.banker=[],c=[],u.length=0;h.length;){const P=h.pop();P.parent?.remove(P),P.material?.dispose()}ae&&(_.player=_.banker=0,x.player=x.banker=0,g.player=g.banker=0),v=0,y="player",M="choose",f=null,S=null,R=0,A=0,D=0,k=null,U=null,z=`Tier ${m+1} begins. Call starts with ${F().toUpperCase()} — slap a matching card.`;for(let P=0;P<5;P++)d.player.push(l.pop()),d.banker.push(l.pop());Y==="racer"?(H.player=0,H.banker=0,e.boardLoop.setRaceMode(!0),e.boardLoop.setRacePositions(0,0)):e.boardLoop.setRaceMode(!1),e.resetProps(),e.setJobActive(null),n.setTier(m),s.play(zr[m%zr.length]),j("Your turn — slap a card down!"),O(`Tier ${m+1} begins. Call starts with ${F().toUpperCase()}.`),n.taunt(),re()}function q(){w=!0,Ue(!0)}function ge(ae){o=ae==="deck1"?i.deck1:i.master,Ue(!0),r.log(`Deck switched to ${o.length} cards.`)}function Ne(ae){m=Math.max(0,Math.min(9,ae)),e.setTier(m),n.setTier(m),Ue(!1)}function We(ae,P){const Ke=Au(ae),Pe=new tt({map:Ke,roughness:.6,side:St}),De=new te(p,Pe);De.userData.isCard=!0,De.castShadow=!0;const ee=P==="player"?new N(0,1.15,2.2):new N(0,1.6,-1.9);return De.position.copy(ee),e.root.parent.add(De),h.push(De),t.addCardBody(De,ee),De}function xe(ae,P=1){for(let Ke=0;Ke<P;Ke++){if(!l.length){if(!c.length)break;l=gd(c.splice(0))}const Pe=l.pop();Pe&&d[ae].push(Pe)}}const se=[["stock","bag","sample"],["sort","scan","conveyor"],["deliver","tips","flyers"],["weigh","balance","jackpot"],["scoop","toppings","counter"],["chakra","candles","tarot"],["decorate","case","box"],["taco","salsa","order"],["blend","fruit","cups"],["shelve","display","stamp"]],ue=[3,4,4,3,3,4,3,3,4,3];function Ie(){if(S||(D++,D<ue[m]))return;D=0;const ae=se[m][Math.floor(Math.random()*3)],P=Math.random()<.55?"shield":"bonus";e.resetProps(),e.setJobActive(ae),S={station:ae,reward:P,until:performance.now()+12e3,done:0};const Ke=e.jobLabel(ae);O(`JOB: ${Ke} → +${P==="shield"?"Shield":"Bonus Slam"}`),j(`JOB! ${Ke}`,!1),s.sfx.jobStart(),re()}function Ye(ae){return!S||S.station!==ae.station||ae.done?!1:(e.completeProp(ae),t.placeProp(ae),s.sfx.job(),S.done++,S.done>=3&&(S.reward==="shield"?(R++,O("Job complete! +1 Shield (cancels next penalty draw).")):(A++,O("Job complete! +1 Bonus Slam (auto-wins next match).")),z=S.reward==="shield"?"Job complete! +1 Shield — cancels your next penalty draw.":"Job complete! +1 Bonus Slam — auto-wins your next match.",j(S.reward==="shield"?"SHIELD EARNED!":"BONUS SLAM EARNED!",!0),s.sfx.register(),e.setJobActive(null),e.celebrateJob(),a.spawnSteam(e.heroPos,14),a.spawnConfetti(new N(0,1.4,0),24),a.flash("rgba(127,176,105,.24)"),r.pulse(),S=null),re(),!0)}function Ze(ae,P){const Ke=P==="player"?"banker":"player",Pe=(ae.text||"").toLowerCase();if(Pe.includes("swap lives"))[d[P],d[Ke]]=[d[Ke],d[P]],O(`WILD · SWAP LIVES! ${P==="player"?"You":"The Banker"} swapped entire hands.`),j("SWAP LIVES!",!0);else if(Pe.includes("fortune hijack")){const De=d[Ke].findIndex(ee=>ee.type==="fortune");if(De>=0){const[ee]=d[Ke].splice(De,1);d[P].push(ee),O(`WILD · FORTUNE HIJACK! Stole "${ee.text}".`)}else O("WILD · FORTUNE HIJACK! No fortune to steal.");j("FORTUNE HIJACK!",!0)}else if(Pe.includes("pass misfortune")){const De=d[P].findIndex(ee=>ee.type==="vice"||ee.type==="badbreak");if(De>=0){const[ee]=d[P].splice(De,1);d[Ke].push(ee),O(`WILD · PASS MISFORTUNE! Passed "${ee.text}".`)}else O("WILD · PASS MISFORTUNE! Nothing to pass.");j("PASS MISFORTUNE!",!0)}else if(Pe.includes("bury the past")){const De=d[P].findIndex(ee=>ee.type==="vice");if(De>=0){const[ee]=d[P].splice(De,1);ee.points=Math.abs(ee.points),ee.type="fortune",ee.text="Virtue Restored: "+ee.text,l.unshift(ee),O("WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.")}else O("WILD · BURY THE PAST! No vice to bury.");j("BURY THE PAST!",!0)}else if(Pe.includes("virtue signal")){const De=d[P].findIndex(ee=>ee.type==="vice");if(De>=0){const ee=d[P][De];ee.type="fortune",ee.points=Math.abs(ee.points),ee.text="Virtue Signal: "+ee.text,O("WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue."),j("VICE → VIRTUE!",!0)}else O("WILD · VIRTUE SIGNAL! No vice to flip.")}else O(`WILD · ${ae.text}!`),j("WILD CARD!",!0);s.sfx.wheel()}function K(ae,P="player"){if(!w||M==="tierEnd"||y!==P||M==="slapWindow")return!1;const Ke=d[P],Pe=Ke.findIndex(b=>b.id===ae);if(Pe<0)return!1;const[De]=Ke.splice(Pe,1);u.push(De),We(De,P),s.sfx.card(),n.reactToCall(De.type);const ee=F(),yt=De.type==="action",Oe=De.type===ee||yt,qe=P==="player"?"You":"The Banker",C=De.points>=0?`+${De.points}`:`${De.points}`;return U={who:P,card:De},r.focusPulse?.(),z=Oe?`${qe} played ${De.type.toUpperCase()} ${C} — matches ${ee.toUpperCase()}! Slam the pile to take ${u.length} cards.`:`${qe} played ${De.type.toUpperCase()} ${C} — no match for ${ee.toUpperCase()}. Call rotates.`,O(`${qe} slap "${De.text}" (${De.points>=0?"+":""}${De.points}) · called ${ee.toUpperCase()}`),yt&&Ze(De,P),Oe?(M="slapWindow",f={until:performance.now()+1350,bankerAt:performance.now()+n.reactionDelay(m),card:De,actor:P},n.setImpatient(!0),j(yt?"WILD! SLAM THE PILE!":"MATCH! SLAM THE PILE!",!0),s.sfx.match(),s.play(zr[(m+1)%zr.length])):(v=(v+1)%X.length,y=P==="player"?"banker":"player",j(P==="player"?"No match — Banker’s turn":"No match — your turn!"),Ie(),he(P)),re(),!0}function fe(ae){f=null,M="choose";const P=u.splice(0);for(const Oe of h)Oe.parent?.remove(Oe),Oe.material?.dispose();h.length=0;const Ke=ae==="player"?"banker":"player";let Pe=0,De=0;for(const Oe of P)Pe+=Oe.points||0,Oe.points<0&&De++,c.push(Oe);U=null;const ee=Pe>=0?"+":"";z=ae==="player"?`You won ${P.length} cards (${ee}${Pe} pts) → ${ee}${Pe} added to YOUR BALANCE. Banker draws ${P.length>4?2:1}.`:`Banker won ${P.length} cards (${ee}${Pe} pts) → ${ee}${Pe} added to BANKER BALANCE. You draw ${P.length>4?2:1}.`,R>0&&Ke==="player"&&(z+=" Shield blocked the draw!"),_[ae]+=Pe,x[ae]+=De,g[ae]+=1,ae==="player"&&P.forEach(Oe=>r.onCardWon?.(Oe));let yt=P.length>4?2:1;if(R>0&&Ke==="player"&&(R--,yt=0,O("Shield blocked the penalty draw!")),xe(Ke,yt),s.sfx.slap(),s.sfx.win(),t.slapPile(),a.spawnCoins(e.pilePos,Math.min(20,8+P.length),ae==="player"?16043368:13214537),a.spawnCards(e.pilePos,3),a.spawnRewardNumber(e.pilePos,Pe,ae==="player"),a.flash(ae==="player"?"rgba(244,205,104,.32)":"rgba(141,77,179,.28)"),a.shakeScreen(ae==="player"?.07:.045),r.pulse(),n.setImpatient(!1),Y==="racer"){const Oe=P.some(qe=>qe.type==="action")?2:1;if(H[ae]=Math.min(H.steps,H[ae]+Oe),e.boardLoop.setRacePositions(H.player,H.banker),O(`RACE: ${ae==="player"?"You":"The Banker"} advance ${Oe} — ${H.player}/${H.steps} to ${H.banker}/${H.steps}.`),H.player>=H.steps||H.banker>=H.steps){pe(H.player>=H.steps,"RACE FINISH");return}}ae==="player"?(n.clap(),j(`YOU WIN THE PILE! +${Pe} pts`,!0),O(`You won ${P.length} cards (${Pe>=0?"+":""}${Pe} pts).`)):(n.celebrate(),j(`BANKER WINS THE PILE! ${Pe} pts`,!0),O(`The Banker won ${P.length} cards (${Pe} pts).`)),v=(v+1)%X.length,y=ae,Ie(),he(ae),re()}function de(ae="player"){return!f||M!=="slapWindow"?!1:ae==="player"&&A>0?(A--,O("Bonus Slam used — instant pile victory!"),fe("player"),!0):(fe(ae),!0)}function pe(ae,P="LIFE BALANCE"){M="tierEnd";const Ke=_.player,Pe=_.banker;k=ae?"player":"banker",r.onTierComplete?.(m),j(ae?`${P}! YOU WIN!`:`THE BANKER WINS — ${P}`,!0),s.sfx.win(),a.spawnConfetti(new N(0,2,0),56),a.flash("rgba(244,205,104,.4)"),a.shakeScreen(.1),r.pulse(),r.tierEnd({tier:m,winner:k,playerScore:Ke,bankerScore:Pe,playerNeg:x.player,bankerNeg:x.banker,hasNext:m<9,reason:P})}function he(ae){if(Y!=="racer"&&!(d[ae].length>0)&&(xe(ae,Math.min(5,l.length)),d[ae].length===0)){const P=_.player>_.banker||_.player===_.banker&&x.player<=x.banker;pe(P)}}function Xe(ae,P){if(!(!w||M==="tierEnd")){if(S&&P>S.until&&(e.setJobActive(null),O("Job expired — the market moves on."),S=null),f){if(f.until-P<420&&P-L>140&&(L=P,s.sfx.tension()),P>=f.bankerAt){n.slap(),de("banker");return}if(P>=f.until){const Ke=f.actor;n.setImpatient(!1),n.angry(),s.sfx.fail(),j("Too slow! Both players draw."),O("Nobody slammed — both draw 1."),xe("player",1),xe("banker",1),f=null,M="choose",v=(v+1)%X.length,y=Ke==="banker"?"player":"banker",re()}return}if(y==="banker"&&M==="choose"){if(E-=ae,E<=0){E=1.15+Math.random()*.45;const Ke=F();let Pe=d.banker.find(De=>De.type===Ke)||d.banker.find(De=>De.type==="action");(!Pe||Math.random()<.35)&&(Pe=d.banker[Math.floor(Math.random()*d.banker.length)]),Pe?K(Pe.id,"banker"):(y="player",re())}}else y==="player"&&(E=1.15+Math.random()*.45)}}function Fe(ae){_.player=Math.max(0,_.player-ae),re()}function ot(ae){ae==="shield"?R++:ae==="bonus"?A++:ae==="draw"?xe("player",3):ae==="points"&&(_.player+=25),re()}function ut(ae){const P=ae||se[m][0],Ke="shield";e.resetProps(),e.setJobActive(P),S={station:P,reward:Ke,until:performance.now()+12e3,done:0},O(`JOB: ${e.jobLabel(P)} → +Shield`),re()}return{start:q,sync:re,playCard:K,slam:de,handlePropClick:Ye,update:Xe,setDeck:ge,setTier:Ne,newRound:Ue,forceJob:ut,spendPoints:Fe,reward:ot,setMode(ae){return Y=ae==="racer"?"racer":"hand",Ue(!1),j(Y==="racer"?"RUSH HOUR RACERS — first to 15 tiles wins!":"HAND RACE — empty your hand!"),Y},get state(){return{phase:M,turn:y,call:F(),tier:m,score:_,negative:x,wins:g,job:S,slapWindow:f,mode:Y,race:{...H},deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,shield:R,bonusSlam:A}}}}const Ov=document.getElementById("app"),un=new nx({antialias:!0,powerPreference:"high-performance"});un.setPixelRatio(Math.min(window.devicePixelRatio,2));un.setSize(window.innerWidth,window.innerHeight);un.shadowMap.enabled=!0;un.shadowMap.type=_d;un.outputColorSpace=Pt;un.toneMapping=el;un.toneMappingExposure=.78;Ov.appendChild(un.domElement);const tn=new zd,Fv=new js(un);tn.environment=Fv.fromScene(new ix,.04).texture;tn.environmentIntensity=.35;tn.background=new rt(1911852);tn.fog=new fl(1911852,14,30);const Un=new Sn(56,window.innerWidth/window.innerHeight,.1,60);Un.position.set(0,2.65,5.1);Un.lookAt(0,1.15,-.8);const Bv=new Qf(15782560,5201756,.45);tn.add(Bv);const vi=new tp(16767392,.95);vi.position.set(5,9,6);vi.castShadow=!0;vi.shadow.mapSize.set(2048,2048);vi.shadow.camera.left=-12;vi.shadow.camera.right=12;vi.shadow.camera.top=12;vi.shadow.camera.bottom=-12;tn.add(vi);const Tt=i=>document.getElementById(i),Vs=Tt("modal"),Ds=Tt("banner"),ro=Tt("log"),Jo=Tt("hand"),Zo=Tt("banker-say"),Ou=Tt("slap");let Zr=0,Ns=!1,os=0,Ht,en;const Ri={stats(i){Tt("stat-deck").textContent=i.deck,Tt("stat-pile").textContent=i.pile,Tt("stat-hand").textContent=i.hand,Tt("stat-score").textContent=i.score+(i.shield?" 🛡":"")+(i.bonusSlam?" ⚡":""),Tt("stat-banker").textContent=i.bankerScore,Tt("tier-name").textContent=en.tierName;const e=Tt("racebar");i.mode==="racer"?(e.classList.remove("hidden"),Tt("race-you").textContent=i.race.player,Tt("race-bank").textContent=i.race.banker,Tt("race-fill").style.width=Math.round(i.race.player/i.race.steps*100)+"%",Tt("race-banker-mark").style.left=Math.round(i.race.banker/i.race.steps*100)+"%"):e.classList.add("hidden"),i.tableInfo&&Ri.table(i.tableInfo),i.why&&Ri.why(i.why)},table(i){const e=Tt("table-ticket");if(!i.lastPlay){e.innerHTML=`<span class="pile-pts">ON THE TABLE</span> · Pile empty · <span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`;return}const t=i.lastPlay,n=t.card.points>=0?`+${t.card.points}`:`${t.card.points}`,s=t.who==="player"?"YOU":"BANKER",r=t.who==="player"?"who you":"who";e.innerHTML=`<span class="${r}">${s}</span> played <span class="card-name">${t.card.text}</span> · ${t.card.type.toUpperCase()} ${n} pts · <span class="pile-pts">PILE ${i.pile} (${i.pilePoints>=0?"+":""}${i.pilePoints})</span><span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`},why(i){Tt("why").textContent=i},focusPulse(){os=1.25},hand(i){Jo.innerHTML="";const e=Math.min(152,Math.floor((window.innerWidth*.94-(i.length-1)*10)/Math.max(1,i.length))),t=Math.max(74,e),n=Math.round(t*1.5),s=Tt("preview");s.classList.remove("on"),i.forEach((r,a)=>{const o=px(r),l=document.createElement("div");l.className="hand-card",l.dataset.cardId=r.id,l.style.width=t+"px",l.style.height=n+"px",l.style.backgroundImage=`url(${o})`,l.title=`${r.text} (${r.points>=0?"+":""}${r.points})`;const c=document.createElement("div");c.className="tag",c.textContent=`${a+1} · ${r.type.toUpperCase()} ${r.points>=0?"+":""}${r.points}`,l.appendChild(c),l.addEventListener("mouseenter",()=>{s.style.backgroundImage=`url(${o})`,s.innerHTML=`<div class="cap">${r.text} · ${r.points>=0?"+":""}${r.points} pts</div>`,s.classList.add("on")}),l.addEventListener("mouseleave",()=>s.classList.remove("on")),l.addEventListener("click",()=>{s.classList.remove("on"),Ht.playCard(r.id,"player")}),Jo.appendChild(l)})},call(i){document.querySelectorAll(".call-word").forEach(e=>{e.classList.toggle("active",e.dataset.type===i)}),en?.boardLoop.setActive(i)},banner(i,e){Ds.textContent=i,Ds.className=e?"match":"",e&&(Ds.style.animation="none",Ds.offsetWidth,Ds.style.animation="")},log(i){const e=document.createElement("div");for(e.textContent=i,ro.prepend(e);ro.children.length>30;)ro.lastChild.remove()},say(i){Zo.textContent=i,Zo.classList.add("on"),Zr=2.6},slapHot(i){Ou.classList.toggle("hot",i)},pulse(){const i=Tt("stat-score");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse"),setTimeout(()=>i.classList.remove("pulse"),500)},job(i){const e=Tt("job");if(!i){e.classList.remove("on");return}e.classList.add("on"),e.innerHTML=`<b>JOB (${i.done}/3)</b><br>${en.jobLabel(i.station)}<br><small>Reward: ${i.reward==="shield"?"Shield":"Bonus Slam"}</small>`},tierEnd(i){const e=i.winner==="player"?"You cleared the tier!":"The Cheese-Wheel Banker takes this tier.";Vs.classList.remove("hidden"),Vs.querySelector(".card-modal").innerHTML=`
      <h2>${i.winner==="player"?"Delightful!":"Aged & Smug!"}</h2>
      <div class="sub">${e}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${i.playerScore}</b> pts (${i.playerNeg} negative cards)<br/>
        The Banker: <b>${i.bankerScore}</b> pts (${i.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${i.hasNext?"Enter Next Tier":"Play Again from Tier 1"}</button>
    `,Tt("next-tier").addEventListener("click",()=>{if(Vs.classList.add("hidden"),i.hasNext){const t=i.tier+1;document.querySelectorAll("#tiers .btn").forEach(n=>n.classList.toggle("active",+n.dataset.tier===t)),applyTierAtmosphere(t),Ht.setTier(t)}else document.querySelectorAll("#tiers .btn").forEach(t=>t.classList.toggle("active",+t.dataset.tier==0)),applyTierAtmosphere(0),Ht.setTier(0)})}};async function kv(){try{await document.fonts.ready}catch{}await cx(),en=cv(tn);const i=await fv(en),e=wv(tn,en.bankerPos),t=Rv(),n=Cv(tn,Un);Ht=Uv({decks:Qc,market:en,physics:i,banker:e,audio:t,ui:Ri,vfx:n});const s=Nv({scene:tn,market:en,game:Ht,audio:t,onTierPick(f){r(f),document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.toggle("active",+S.dataset.tier===f)),Ht.setTier(f)}});Ri.onCardWon=f=>s.onCardWon(f),Ri.onTierComplete=f=>s.onTierComplete(f),e.onSay(f=>{Ri.say(f),t.sfx.taunt()}),Ri.log(`Physics: ${i.engine}. Deck: ${Qc.master.length} cards.`),Ht.sync(),window.__vv={camera:Un,scene:tn,market:en,banker:e,physics:i,game:Ht,audio:t};function r(f){const S=en.tierSky;tn.background=new rt(S),tn.fog.color.setHex(S),tn.fog.near=f===2?18:14,tn.fog.far=f===2?38:30}r(0);const a=new ip,o=new me;function l(f,S,R="point"){return o.x=f/window.innerWidth*2-1,o.y=-(S/window.innerHeight)*2+1,a.setFromCamera(o,Un),{origin:a.ray.origin.clone(),direction:a.ray.direction.clone(),action:R}}function c(f){a.set(f.origin,f.direction);const S=en.props.filter(A=>!A.done).map(A=>A.mesh),R=a.intersectObjects([...S,en.island,e.root],!0);for(const A of R){let D=A.object;for(;D;){if(D.userData?.id){const k=en.props.find(L=>L.id===D.userData.id);if(k&&Ht.handlePropClick(k))return"job"}D=D.parent}if(d(A.object,e.root))return e.taunt(),"taunt";if(d(A.object,en.island)&&Ht.slam("player"))return"slap"}return"none"}function d(f,S){let R=f;for(;R;){if(R===S)return!0;R=R.parent}return!1}window.__vvInteract=(f,S,R)=>c(l(f,S,R)),un.domElement.addEventListener("pointerdown",f=>{Vs.classList.contains("hidden")&&c(l(f.clientX,f.clientY,"slap"))});let u=0,h=0,p=0,_=0,x=!1,g=0,m=0;un.domElement.addEventListener("pointermove",f=>{x&&(h=ar.clamp(h-(f.clientX-g)*.004,-.55,.55),_=ar.clamp(_-(f.clientY-m)*.003,-.18,.25),g=f.clientX,m=f.clientY)}),un.domElement.addEventListener("pointerdown",f=>{x=!0,g=f.clientX,m=f.clientY}),window.addEventListener("pointerup",()=>{x=!1});const v={};window.addEventListener("keydown",f=>{v[f.code]=!0,f.code==="Space"&&(f.preventDefault(),Ht.slam("player"));const S=/^Digit([1-9])$/.exec(f.code);if(S){const R=Jo.children[+S[1]-1];R&&R.click()}}),window.addEventListener("keyup",f=>{v[f.code]=!1}),Ou.addEventListener("click",()=>Ht.slam("player")),Tt("start").addEventListener("click",()=>{Vs.classList.add("hidden"),t.play("market"),Ht.start()}),Tt("music-btn").addEventListener("click",f=>{const S=t.toggle();f.target.textContent=`Music: ${S?"On":"Off"}`,S&&t.play(["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"][Ht.state.tier])}),Tt("view-btn").addEventListener("click",f=>{Ns=!Ns,f.target.textContent=Ns?"View: Table Focus":"View: Wide",f.target.classList.toggle("active",Ns)}),Tt("mode-btn").addEventListener("click",f=>{const S=Ht.state.mode==="racer"?"hand":"racer";Ht.setMode(S),f.target.textContent=S==="racer"?"Mode: Rush Hour":"Mode: Hand Race"}),Tt("deck-btn").addEventListener("click",f=>{const S=f.target.textContent.includes("118");f.target.textContent=S?"Deck: 58":"Deck: 118",Ht.setDeck(S?"deck1":"master")}),document.querySelectorAll("#tiers .btn").forEach(f=>{f.addEventListener("click",()=>{document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.remove("active")),f.classList.add("active"),r(+f.dataset.tier),Ht.setTier(+f.dataset.tier)})}),window.addEventListener("resize",()=>{Un.aspect=window.innerWidth/window.innerHeight,Un.updateProjectionMatrix(),un.setSize(window.innerWidth,window.innerHeight)});const y=new sp;let M=0;const w=new N(0,1.15,-.8);function E(){requestAnimationFrame(E);const f=Math.min(y.getDelta(),.05);M+=f;const S=performance.now();u+=(h-u)*f*6,p+=(_-p)*f*6;const R=new N(0,2.65,5.1);v.KeyA&&(R.x-=f*2.4),v.KeyD&&(R.x+=f*2.4),v.KeyW&&(R.z-=f*2),v.KeyS&&(R.z+=f*2),R.x=ar.clamp(R.x,-3.2,3.2),R.z=ar.clamp(R.z,3,6.2),os>0&&(os=Math.max(0,os-f));const A=os>0?Math.sin((1.25-os)/1.25*Math.PI)*.8:0,D=Ns?1:A,k=new N(R.x*.75,2.15,3.35+(R.z-5.1)*.5),L=R.lerp(k,D),U=new N(Math.sin(u)*5*(1-D*.65),1.15+p*3-D*.12,-.8+D*.42);Un.position.lerp(L,f*6),w.lerp(U,f*6),Un.lookAt(w),i.step(f),n.update(f),en.boardLoop.update(f,M),en.update(f,M),e.update(f,M,Ht.state.phase!=="tierEnd"),Ht.update(f,S),Zr>0&&(Zr-=f,Zr<=0&&Zo.classList.remove("on")),un.render(tn,Un)}E()}kv();export{hv as _};
