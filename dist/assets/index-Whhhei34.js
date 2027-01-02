(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const rl="188",Ku=0,Xl=1,Ju=2,Xr=1,Ed=2,Bs=3,Di=0,dn=1,Mt=2,hs=0,Hs=1,Yl=2,$l=3,ql=4,Zu=5,os=100,Qu=101,ju=102,eh=103,th=104,nh=200,ih=201,sh=202,rh=203,Td=204,wd=205,ah=206,oh=207,lh=208,ch=209,dh=210,uh=211,hh=212,fh=213,ph=214,po=0,mo=1,go=2,qs=3,xo=4,_o=5,vo=6,So=7,al=0,mh=1,gh=2,si=0,Ad=1,Rd=2,Cd=3,ol=4,Pd=5,Ld=6,Id=7,Dd=300,Mi=301,Ni=302,Yr=303,$r=304,ps=1e3,ti=1001,Mo=1002,Ot=1003,ba=1004,Kl=1005,Ft=1006,xh=1007,fn=1008,_n=1009,Nd=1010,Ud=1011,Ks=1012,ll=1013,Gn=1014,Mn=1015,Vn=1016,cl=1017,dl=1018,ms=1020,Od=35902,Fd=35899,Bd=1021,kd=1022,zn=1023,oi=1026,jn=1027,ul=1028,hl=1029,Ui=1030,fl=1031,pl=1033,qr=33776,Kr=33777,Jr=33778,Zr=33779,yo=35840,bo=35841,Eo=35842,To=35843,wo=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,na=37490,Lo=37491,Io=37808,Do=37809,No=37810,Uo=37811,Oo=37812,Fo=37813,Bo=37814,ko=37815,zo=37816,Ho=37817,Go=37818,Vo=37819,Wo=37820,Xo=37821,Yo=36492,$o=36494,qo=36495,Ko=36283,Jo=36284,ia=36285,Zo=36286,_h=3200,sa=0,vh=1,vi="",Lt="srgb",ra="srgb-linear",aa="linear",Et="srgb",Ea=7680,Sh=519,Mh=512,yh=513,bh=514,zd=515,Eh=516,Th=517,Hd=518,Gd=519,Vd=35044,lr=35048,Jl="300 es",In=2e3,Js=2001;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){const i=Zs("canvas");return i.style.display="block",i}const Zl={};function oa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Wd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Wd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Wd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){const e=i.join(" ");e in Zl||(Zl[e]=!0,je(...i))}function Rh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ch={[po]:po,[go]:vo,[xo]:xo,[qs]:_o,[mo]:mo,[vo]:go,[So]:So,[_o]:qs};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ql=1234567;const Gs=Math.PI/180,Qs=180/Math.PI;function di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function Ph(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lh(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Ih(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function Dh(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function Nh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Oh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fh(i,e){return i+Math.random()*(e-i)}function Bh(i){return i*(.5-Math.random())}function kh(i){i!==void 0&&(Ql=i);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zh(i){return i*Gs}function Hh(i){return i*Qs}function Gh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function la(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*d,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const cr={DEG2RAD:Gs,RAD2DEG:Qs,generateUUID:di,clamp:dt,euclideanModulo:ml,mapLinear:Ph,inverseLerp:Lh,lerp:Vs,damp:Ih,pingpong:Dh,smoothstep:Nh,smootherstep:Uh,randInt:Oh,randFloat:Fh,randFloatSpread:Bh,seededRandom:kh,degToRad:zh,radToDeg:Hh,isPowerOfTwo:Gh,ceilPowerOfTwo:Vh,floorPowerOfTwo:la,setQuaternionFromProperEuler:Wh,normalize:xl,denormalize:gl};class me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ss{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==p||d!==x){let g=l*h+c*p+d*x+u*_;g<0&&(h=-h,p=-p,x=-x,_=-_,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,u=u*m+_*o}else{l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,u=u*m+_*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+d*u+l*p-c*h,e[t+1]=l*x+d*h+c*u-o*p,e[t+2]=c*x+d*p+o*h-l*u,e[t+3]=d*x-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u-h*p*x;break;case"YXZ":this._x=h*d*u+c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u+h*p*x;break;case"ZXY":this._x=h*d*u-c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u-h*p*x;break;case"ZYX":this._x=h*d*u-c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u+h*p*x;break;case"YZX":this._x=h*d*u+c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u-h*p*x;break;case"XZY":this._x=h*d*u-c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u+h*p*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new U,jl=new Ss;class it{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],x=n[8],_=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],w=s[2],E=s[5],f=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*g+o*y+l*E,r[6]=a*m+o*M+l*f,r[1]=c*_+d*v+u*w,r[4]=c*g+d*y+u*E,r[7]=c*m+d*M+u*f,r[2]=h*_+p*v+x*w,r[5]=h*g+p*y+x*E,r[8]=h*m+p*M+x*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,x=t*u+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=u*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wa.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new it,ec=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){const i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const pt=Xh();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Yh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Zs("canvas")),Hi.width=e.width,Hi.height=e.height;const s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $h=0;class _l{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Aa(s[a].image)):r.push(Aa(s[a]))}else r=Aa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let qh=0;const Ra=new U;class Kt extends Bi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=ti,s=ti,r=Ft,a=fn,o=zn,l=_n,c=Kt.DEFAULT_ANISOTROPY,d=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=di(),this.name="",this.source=new _l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Dd;Kt.DEFAULT_ANISOTROPY=1;class It{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=dt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,w=(m+1)/2,E=(d+h)/4,f=(u+_)/4,S=(x+g)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=f/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-_)/v,this.z=(h-d)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kh extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _l(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xd extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Tt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g)}set(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*u,x=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,x=c*d,_=c*u;t[0]=h+_*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-x,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,x=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,x=o*d,_=o*u;t[0]=l*d,t[4]=x*c-p,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,x=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=x*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+x,t[10]=h-_*u}else if(e.order==="XZY"){const h=a*l,p=a*c,x=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Qh)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),pi.crossVectors(n,pn),pi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),pi.crossVectors(n,pn)),pi.normalize(),dr.crossVectors(pn,pi),s[0]=pi.x,s[4]=dr.x,s[8]=pn.x,s[1]=pi.y,s[5]=dr.y,s[9]=pn.y,s[2]=pi.z,s[6]=dr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],x=n[2],_=n[6],g=n[10],m=n[14],v=n[3],y=n[7],M=n[11],w=n[15],E=s[0],f=s[4],S=s[8],R=s[12],A=s[1],N=s[5],I=s[9],L=s[13],k=s[2],z=s[6],$=s[10],H=s[14],X=s[3],F=s[7],O=s[11],ee=s[15];return r[0]=a*E+o*A+l*k+c*X,r[4]=a*f+o*N+l*z+c*F,r[8]=a*S+o*I+l*$+c*O,r[12]=a*R+o*L+l*H+c*ee,r[1]=d*E+u*A+h*k+p*X,r[5]=d*f+u*N+h*z+p*F,r[9]=d*S+u*I+h*$+p*O,r[13]=d*R+u*L+h*H+p*ee,r[2]=x*E+_*A+g*k+m*X,r[6]=x*f+_*N+g*z+m*F,r[10]=x*S+_*I+g*$+m*O,r[14]=x*R+_*L+g*H+m*ee,r[3]=v*E+y*A+M*k+w*X,r[7]=v*f+y*N+M*z+w*F,r[11]=v*S+y*I+M*$+w*O,r[15]=v*R+y*L+M*H+w*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],x=e[3],_=e[7],g=e[11],m=e[15],v=l*p-c*h,y=o*p-c*u,M=o*h-l*u,w=a*p-c*d,E=a*h-l*d,f=a*u-o*d;return t*(_*v-g*y+m*M)-n*(x*v-g*w+m*E)+s*(x*y-_*w+m*f)-r*(x*M-_*E+g*f)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],x=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,y=t*l-s*a,M=t*c-r*a,w=n*l-s*o,E=n*c-r*o,f=s*c-r*l,S=d*_-u*x,R=d*g-h*x,A=d*m-p*x,N=u*g-h*_,I=u*m-p*_,L=h*m-p*g,k=v*L-y*I+M*N+w*A-E*R+f*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/k;return e[0]=(o*L-l*I+c*N)*z,e[1]=(s*I-n*L-r*N)*z,e[2]=(_*f-g*E+m*w)*z,e[3]=(h*E-u*f-p*w)*z,e[4]=(l*A-a*L-c*R)*z,e[5]=(t*L-s*A+r*R)*z,e[6]=(g*M-x*f-m*y)*z,e[7]=(d*f-h*M+p*y)*z,e[8]=(a*I-o*A+c*S)*z,e[9]=(n*A-t*I-r*S)*z,e[10]=(x*E-_*M+m*v)*z,e[11]=(u*M-d*E-p*v)*z,e[12]=(o*R-a*N-l*S)*z,e[13]=(t*N-n*R+s*S)*z,e[14]=(_*y-x*w-g*v)*z,e[15]=(d*w-u*y+h*v)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,x=r*u,_=a*d,g=a*u,m=o*u,v=l*c,y=l*d,M=l*u,w=n.x,E=n.y,f=n.z;return s[0]=(1-(_+m))*w,s[1]=(p+M)*w,s[2]=(x-y)*w,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(h+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(x+y)*f,s[9]=(g-v)*f,s[10]=(1-(h+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),l=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);const c=1/a,d=1/o,u=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=d,wn.elements[5]*=d,wn.elements[6]*=d,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=In,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===In)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s);let x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===In)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new U,wn=new Tt,Zh=new U(0,0,0),Qh=new U(1,1,1),pi=new U,dr=new U,pn=new U,nc=new Tt,ic=new Ss;class li{constructor(e=0,t=0,n=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jh=0;const sc=new U,Vi=new Ss,Xn=new Tt,ur=new U,Ts=new U,ef=new U,tf=new Ss,rc=new U(1,0,0),ac=new U(0,1,0),oc=new U(0,0,1),lc={type:"added"},nf={type:"removed"},Wi={type:"childadded",child:null},Ca={type:"childremoved",child:null};let Pa=!0,La=!0;class Vt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new U,t=new li,n=new Ss,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new it}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Pa,this.matrixWorldAutoUpdate=La,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ts,ur,this.up):Xn.lookAt(ur,Ts,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La=e}}Vt.DEFAULT_UP=new U(0,1,0);class st extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sf={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=ml(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return pt.workingToColorSpace(jt.copy(this),e),Math.round(dt(jt.r*255,0,255))*65536+Math.round(dt(jt.g*255,0,255))*256+Math.round(dt(jt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Lt){pt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(wi),An.s===0&&(An.h=wi.h),wi.s===0&&(wi.h=An.h);const n=Vs(An.h,wi.h,t),s=Vs(An.s,wi.s,t),r=Vs(An.l,wi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new rt;rt.NAMES=Yd;class Sl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new Sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $d extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new U,Yn=new U,Na=new U,$n=new U,Xi=new U,Yi=new U,cc=new U,Ua=new U,Oa=new U,Fa=new U,Ba=new It,ka=new It,za=new It;class ei{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Yn.subVectors(n,t),Na.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(Yn),l=Rn.dot(Na),c=Yn.dot(Yn),d=Yn.dot(Na),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),ka.setScalar(0),za.setScalar(0),Ba.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),za.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(za,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Yn.subVectors(e,t),Rn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Rn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),Yi.subVectors(r,n),Ua.subVectors(e,n);const l=Xi.dot(Ua),c=Yi.dot(Ua);if(l<=0&&c<=0)return t.copy(n);Oa.subVectors(e,s);const d=Xi.dot(Oa),u=Yi.dot(Oa);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Xi,a);Fa.subVectors(e,r);const p=Xi.dot(Fa),x=Yi.dot(Fa);if(x>=0&&p<=x)return t.copy(r);const _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Yi,o);const g=d*x-p*u;if(g<=0&&u-d>=0&&p-x>=0)return cc.subVectors(r,s),o=(u-d)/(u-d+(p-x)),t.copy(s).addScaledVector(cc,o);const m=1/(g+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(Xi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ki{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),fr.subVectors(this.max,ws),$i.subVectors(e.a,ws),qi.subVectors(e.b,ws),Ki.subVectors(e.c,ws),!Ha(rf,$i,qi,Ki,fr)))return!1;mi.subVectors(qi,$i),gi.subVectors(Ki,qi),Ai.subVectors($i,Ki);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ai.z,Ai.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ai.z,0,-Ai.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ai.y,Ai.x,0];return Ha(t,$i,qi,Ki,fr)?(pr.crossVectors(mi,gi),t=[pr.x,pr.y,pr.z],Ha(t,$i,qi,Ki,fr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qn=[new U,new U,new U,new U,new U,new U,new U,new U],Cn=new U,hr=new ki,$i=new U,qi=new U,Ki=new U,mi=new U,gi=new U,Ai=new U,ws=new U,fr=new U,pr=new U,Ri=new U,rf=[1,0,0,0,1,0,0,0,1];function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);const o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),d=n.dot(Ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const zt=new U,mr=new me;let af=0;class ai extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xl(e,this.array)}}class qd extends ai{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kd extends ai{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends ai{constructor(e,t,n){super(new Float32Array(e),t,n)}}const of=new ki,As=new U,Ga=new U;class sr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Ga)),this.expandByPoint(As.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lf=0;const vn=new Tt,Va=new Vt,Ji=new U,mn=new ki,Rs=new ki,Un=new U,gr=new U,xr=new U;class sn extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Kd:qd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,mn.min),xr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(gr),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(gr.addVectors(mn.min,Rs.min),xr.addVectors(mn.max,Rs.max),mn.expandByPoint(gr),mn.expandByPoint(xr)):(mn.expandByPoint(Rs.min),mn.expandByPoint(Rs.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Un.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),Un.add(Ji)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;const d=new U,u=new U,h=new U,p=new me,x=new me,_=new me,g=new U,m=new U;function v(R,A,N){c[R]=c[A]=c[N]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,N),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(d),h.sub(d),x.sub(p),_.sub(p);const I=1/(x.x*_.y-_.x*x.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(I),m.copy(h).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(I),o[R].add(g),o[A].add(g),o[N].add(g),l[R].add(m),l[A].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const N=y[R],I=N.start,L=N.count;for(let k=I,z=Math.min(e.count,I+L);k<z;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const M=new U,w=new U,E=new U,f=new U;function S(R){E.fromBufferAttribute(s,R),f.copy(E);const A=o[R];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),w.crossVectors(f,A);const I=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,d=new U,u=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let m=0;m<d;m++)h[x++]=c[p++]}return new ai(h,d,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vd,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function dc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new U;class ca{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ai(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xl(e,this.data.array)}}const Wa=new U,df=new U,uf=new it;class _i{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wa.subVectors(n,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||uf.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hf=0;class zi extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Hs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=wd,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Jd extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Zi;const Cs=new U,Qi=new U,ji=new U,es=new me,Ps=new me,Zd=new Tt,_r=new U,Ls=new U,vr=new U,uc=new me,Xa=new me,hc=new me;class ff extends Vt{constructor(e=new Jd){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cf(t,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new ca(n,3,0,!1)),Zi.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=Zi,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ji.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Sr(_r.set(-.5,-.5,0),ji,a,Qi,s,r),Sr(Ls.set(.5,-.5,0),ji,a,Qi,s,r),Sr(vr.set(.5,.5,0),ji,a,Qi,s,r),uc.set(0,0),Xa.set(1,0),hc.set(1,1);let o=e.ray.intersectTriangle(_r,Ls,vr,!1,Cs);if(o===null&&(Sr(Ls.set(-.5,.5,0),ji,a,Qi,s,r),Xa.set(0,1),o=e.ray.intersectTriangle(_r,vr,Ls,!1,Cs),o===null))return;const l=e.ray.origin.distanceTo(Cs);l<e.near||l>e.far||t.push({distance:l,point:Cs.clone(),uv:ei.getInterpolation(Cs,_r,Ls,vr,uc,Xa,hc,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Sr(i,e,t,n,s,r){es.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*es.x-s*es.y,Ps.y=s*es.x+r*es.y):Ps.copy(es),i.copy(e),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Zd)}const Kn=new U,Ya=new U,Mr=new U,yr=new U;class Qd{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ya.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=yr.dot(this.direction),l=-yr.dot(Mr),c=yr.lengthSq(),d=Math.abs(1-a*a);let u,h,p,x;if(d>0)if(u=a*l-o,h=a*o-l,x=r*d,u>=0)if(h>=-x)if(h<=x){const _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ya).addScaledVector(Mr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,x=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(d);let f,S,R,A,N,I,L,k,z,$,H,X;if(M>=w&&M>=E?(R=l,I=u,z=x,X=m,l>=0?(f=c,S=d,A=h,N=p,L=_,k=g,$=v,H=y):(f=d,S=c,A=p,N=h,L=g,k=_,$=y,H=v)):w>=E?(R=c,I=h,z=_,X=v,c>=0?(f=d,S=l,A=p,N=u,L=g,k=x,$=y,H=m):(f=l,S=d,A=u,N=p,L=x,k=g,$=m,H=y)):(R=d,I=p,z=g,X=y,d>=0?(f=l,S=c,A=u,N=h,L=x,k=_,$=m,H=v):(f=c,S=l,A=h,N=u,L=_,k=x,$=v,H=m)),R===0)return null;const F=f/R,O=S/R,ee=1/R,se=A-F*I,Ue=N-O*I,q=L-F*z,ge=k-O*z,Ne=$-F*X,Ve=H-O*X,_e=Ne*ge-Ve*q,ie=se*Ve-Ue*Ne,ue=q*Ue-ge*se;if(s){if(_e<0||ie<0||ue<0)return null}else if((_e<0||ie<0||ue<0)&&(_e>0||ie>0||ue>0))return null;const Le=_e+ie+ue;if(Le===0)return null;const Xe=ee*(_e*I+ie*z+ue*X);return(Le>0?Xe<0:Xe>0)?null:this.at(Xe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fc=new Tt,Ci=new Qd,br=new sr,pc=new U,Er=new U,Tr=new U,wr=new U,mc=new U,gc=new U,xc=new U,Ar=new me,Rr=new me,Cr=new me,$a=new It,Pr=new It,_c=new U,Lr=new U;class j extends Vt{constructor(e=new sn,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Pr.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&($a.fromBufferAttribute(a[c],t),o?Pr.addScaledVector($a,u):Pr.addScaledVector($a.sub(n),u))}n.add(Pr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(br.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(br,pc)===null||Ci.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(fc.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(fc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const g=h[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=y;M<w;M+=3){const E=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=Ir(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){const v=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Ir(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const g=h[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,w=y;M<w;M+=3){const E=M,f=M+1,S=M+2;s=Ir(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){const v=g,y=g+1,M=g+2;s=Ir(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function pf(i,e,t,n,s,r,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Lr);return c<t.near||c>t.far?null:{distance:c,point:Lr.clone(),object:i}}function Ir(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Er),i.getVertexAttribute("position",l,Tr),i.getVertexAttribute("position",c,wr);const d=pf(i,e,t,n,Er,Tr,wr,_c);if(d){const u=new U;ei.getBarycoord(_c,Er,Tr,wr,u),s&&(i.getVertexAttribute("uv",o,Ar),i.getVertexAttribute("uv",l,Rr),i.getVertexAttribute("uv",c,Cr),d.uv=new me().addScaledVector(Ar,u.x).addScaledVector(Rr,u.y).addScaledVector(Cr,u.z)),r&&(i.getVertexAttribute("uv1",o,Ar),i.getVertexAttribute("uv1",l,Rr),i.getVertexAttribute("uv1",c,Cr),d.uv1=new me().addScaledVector(Ar,u.x).addScaledVector(Rr,u.y).addScaledVector(Cr,u.z)),a&&(i.getVertexAttribute("normal",o,mc),i.getVertexAttribute("normal",l,gc),i.getVertexAttribute("normal",c,xc),d.normal=new U().addScaledVector(mc,u.x).addScaledVector(gc,u.y).addScaledVector(xc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};ei.getNormal(Er,Tr,wr,h.normal),d.face=h,d.barycoord=u}return d}class jd extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,d=Ot,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends ai{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new Tt,Sc=new Tt,Dr=[],Mc=new ki,mf=new Tt,Is=new j,Ds=new sr;class ii extends j{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Mc.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Mc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ds.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Sc.multiplyMatrices(n,ts),Is.matrixWorld=Sc,Is.raycast(e,Dr);for(let a=0,o=Dr.length;a<o;a++){const l=Dr[a];l.instanceId=r,l.object=this,t.push(l)}Dr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jd(new Float32Array(s*this.count),s,this.count,ul,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Pi=new sr,gf=new me(.5,.5),Nr=new U;class js{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],x=r[8],_=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-d,m-x,w-v).normalize(),s[1].setComponents(c+a,p+d,m+x,w+v).normalize(),s[2].setComponents(c+o,p+u,m+_,w+y).normalize(),s[3].setComponents(c-o,p-u,m-_,w-y).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,p-h,m-g,w-M).normalize();else if(s[4].setComponents(c-l,p-h,m-g,w-M).normalize(),t===In)s[5].setComponents(c+l,p+h,m+g,w+M).normalize();else if(t===Js)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=gf.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yc=new Tt;class Ml{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new js),n[s].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Ml().copy(this)}}class eu extends Kt{constructor(e=[],t=Mi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ui extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gs extends Kt{constructor(e,t,n=Gn,s,r,a,o=Ot,l=Ot,c,d=oi,u=1){if(d!==oi&&d!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tu extends gs{constructor(e,t=Gn,n=Mi,s,r,a=Ot,o=Ot,l,c=oi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nu extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xt extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(u,2));function x(_,g,m,v,y,M,w,E,f,S,R){const A=M/f,N=w/S,I=M/2,L=w/2,k=E/2,z=f+1,$=S+1;let H=0,X=0;const F=new U;for(let O=0;O<$;O++){const ee=O*N-L;for(let se=0;se<z;se++){const Ue=se*A-I;F[_]=Ue*v,F[g]=ee*y,F[m]=k,c.push(F.x,F.y,F.z),F[_]=0,F[g]=0,F[m]=E>0?1:-1,d.push(F.x,F.y,F.z),u.push(se/f),u.push(1-O/S),H+=1}}for(let O=0;O<S;O++)for(let ee=0;ee<f;ee++){const se=h+ee+z*O,Ue=h+ee+z*(O+1),q=h+(ee+1)+z*(O+1),ge=h+(ee+1)+z*O;l.push(se,Ue,ge),l.push(Ue,q,ge),X+=6}o.addGroup(p,X,R),p+=X,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ga extends sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,x=n*2+r,_=s+1,g=new U,m=new U;for(let v=0;v<=x;v++){let y=0,M=0,w=0,E=0;if(v<=n){const R=v/n,A=R*Math.PI/2;M=-d-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),y=R*u}else if(v<=n+r){const R=(v-n)/r;M=-d+R*t,w=e,E=0,y=u+R*h}else{const R=(v-n-r)/n,A=R*Math.PI/2;M=d+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),y=u+h+R*u}const f=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=-.5/s:v===x&&(S=.5/s);for(let R=0;R<=s;R++){const A=R/s,N=A*Math.PI*2,I=Math.sin(N),L=Math.cos(N);m.x=-w*L,m.y=M,m.z=w*I,o.push(m.x,m.y,m.z),g.set(-w*L,E,w*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,f)}if(v>0){const R=(v-1)*_;for(let A=0;A<s;A++){const N=R+A,I=R+A+1,L=v*_+A,k=v*_+A+1;a.push(N,I,L),a.push(I,k,L)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Pt extends sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],p=[];let x=0;const _=[],g=n/2;let m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function v(){const M=new U,w=new U;let E=0;const f=(t-e)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,N=A*(t-e)+e;for(let I=0;I<=s;I++){const L=I/s,k=L*l+o,z=Math.sin(k),$=Math.cos(k);w.x=N*z,w.y=-A*n+g,w.z=N*$,u.push(w.x,w.y,w.z),M.set(z,f,$).normalize(),h.push(M.x,M.y,M.z),p.push(L,1-A),R.push(x++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=_[R][S],N=_[R+1][S],I=_[R+1][S+1],L=_[R][S+1];(e>0||R!==0)&&(d.push(A,N,L),E+=3),(t>0||R!==r-1)&&(d.push(N,I,L),E+=3)}c.addGroup(m,E,0),m+=E}function y(M){const w=x,E=new me,f=new U;let S=0;const R=M===!0?e:t,A=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*A,0),h.push(0,A,0),p.push(.5,.5),x++;const N=x;for(let I=0;I<=s;I++){const k=I/s*l+o,z=Math.cos(k),$=Math.sin(k);f.x=R*$,f.y=g*A,f.z=R*z,u.push(f.x,f.y,f.z),h.push(0,A,0),E.x=z*.5+.5,E.y=$*.5*A+.5,p.push(E.x,E.y),x++}for(let I=0;I<s;I++){const L=w+I,k=N+I;M===!0?d.push(k,k+1,L):d.push(k+1,k,L),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yn extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new yn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xa extends sn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new U,M=new U,w=new U;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],M),p(t[E+2],w),l(y,M,w,v)}function l(v,y,M,w){const E=w+1,f=[];for(let S=0;S<=E;S++){f[S]=[];const R=v.clone().lerp(M,S/E),A=y.clone().lerp(M,S/E),N=E-S;for(let I=0;I<=N;I++)I===0&&S===E?f[S][I]=R:f[S][I]=R.clone().lerp(A,I/N)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(h(f[S][A+1]),h(f[S+1][A]),h(f[S][A])):(h(f[S][A+1]),h(f[S+1][A+1]),h(f[S+1][A]))}}function c(v){const y=new U;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function d(){const v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(M,1-w)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],w=a[v+4],E=Math.max(y,M,w),f=Math.min(y,M,w);E>.9&&f<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function x(){const v=new U,y=new U,M=new U,w=new U,E=new me,f=new me,S=new me;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),E.set(a[A+0],a[A+1]),f.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(v).add(y).add(M).divideScalar(3);const N=g(w);_(E,A+0,v,N),_(f,A+2,y,N),_(S,A+4,M,N)}}function _(v,y,M,w){w<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.vertices,e.indices,e.radius,e.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],h=n[s+1]-d,p=(a-d)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new Tt;for(let p=0;p<=e;p++){const x=p/e;s[p]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class yl extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xf extends yl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,p*=d,s(a,o,h,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const bc=new U,Ec=new U,qa=new bl,Ka=new bl,Ja=new bl;class iu extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Ec.subVectors(s[0],s[1]).add(s[0]),c=Ec);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=bc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),qa.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,x,_,g),Ka.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,x,_,g),Ja.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,x,_,g)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Ka.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Ja.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(qa.calc(l),Ka.calc(l),Ja.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _f(i,e){const t=1-i;return t*t*e}function vf(i,e){return 2*(1-i)*i*e}function Sf(i,e){return i*i*e}function Ws(i,e,t,n){return _f(i,e)+vf(i,t)+Sf(i,n)}function Mf(i,e){const t=1-i;return t*t*t*e}function yf(i,e){const t=1-i;return 3*t*t*i*e}function bf(i,e){return 3*(1-i)*i*i*e}function Ef(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return Mf(i,e)+yf(i,t)+bf(i,n)+Ef(i,s)}class su extends Wn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tf extends Wn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends Wn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends Wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Wn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tc(o,l.x,c.x,d.x,u.x),Tc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var da=Object.freeze({__proto__:null,ArcCurve:xf,CatmullRomCurve3:iu,CubicBezierCurve:su,CubicBezierCurve3:Tf,EllipseCurve:yl,LineCurve:ru,LineCurve3:wf,QuadraticBezierCurve:au,QuadraticBezierCurve3:ou,SplineCurve:lu});class Af extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new da[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Qo extends Af{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new au(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new su(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new yl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cu extends Qo{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Qo().fromJSON(s))}return this}}function Rf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=du(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Df(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<s;h+=t){const p=i[h],x=i[h+1];p<o&&(o=p),x<l&&(l=x),p>d&&(d=p),x>u&&(u=x)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return er(r,a,t,o,l,c,0),a}function du(i,e,t,n,s){let r;if(s===Wf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wc(a/n|0,i[a],i[a+1],r);return r&&xs(r,r.next)&&(nr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Pf(i,n,s,r):Cf(i)){e.push(l.i,i.i,c.i),nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lf(Oi(i),e),er(i,e,t,n,s,r,2)):a===2&&If(i,e,t,n,s,r):er(Oi(i),e,t,n,s,r,1);break}}}function Cf(i){const e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c);let x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=h&&x.y>=u&&x.y<=p&&ks(s,o,r,l,a,c,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Pf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,p=Math.min(o,l,c),x=Math.min(d,u,h),_=Math.max(o,l,c),g=Math.max(d,u,h),m=jo(p,x,e,t,n),v=jo(_,g,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&ks(o,d,l,u,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&ks(o,d,l,u,c,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&ks(o,d,l,u,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&ks(o,d,l,u,c,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!xs(n,s)&&hu(n,t,t.next,s)&&tr(n,s)&&tr(s,n)&&(e.push(n.i,t.i,s.i),nr(t),nr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function If(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hf(a,o)){let l=fu(a,o);a=Oi(a,a.next),l=Oi(l,l.next),er(a,e,t,n,s,r,0),er(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Df(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zf(c))}s.sort(Nf);for(let r=0;r<s.length;r++)t=Uf(s[r],t);return t}function Nf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Uf(i,e){const t=Of(i,e);if(!t)return e;const n=fu(t,i);return Oi(n,n.next),Oi(t,t.next)}function Of(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(xs(i,t))return t;do{if(xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);tr(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Ff(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Ff(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Bf(i,e,t,n){let s=i;do s.z===0&&(s.z=jo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&uu(i,e,t,n,s,r,a,o)}function Hf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gf(i,e)&&(tr(i,e)&&tr(e,i)&&Vf(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||xs(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xs(i,e){return i.x===e.x&&i.y===e.y}function hu(i,e,t,n){const s=Or(Dt(i,e,t)),r=Or(Dt(i,e,n)),a=Or(Dt(t,n,i)),o=Or(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ur(i,t,e)||r===0&&Ur(i,n,e)||a===0&&Ur(t,i,n)||o===0&&Ur(t,e,n))}function Ur(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Or(i){return i>0?1:i<0?-1:0}function Gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Vf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fu(i,e){const t=el(i.i,i.x,i.y),n=el(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wc(i,e,t,n){const s=el(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function el(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xf{static triangulate(e,t,n=2){return Rf(e,t,n)}}class ds{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ds.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ac(e),Rc(n,e);let a=e.length;t.forEach(Ac);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rc(n,t[l]);const o=Xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ac(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class El extends sn{constructor(e=new cu([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yf;let y,M=!1,w,E,f,S;if(m){y=m.getSpacedPoints(d),M=!0,h=!1;const K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(d,K),E=new U,f=new U,S=new U}h||(g=0,p=0,x=0,_=0);const R=o.extractPoints(c);let A=R.shape;const N=R.holes;!ds.isClockWise(A)&&(A=A.reverse());for(let K=0,fe=N.length;K<fe;K++){const de=N[K];ds.isClockWise(de)&&(N[K]=de.reverse())}function L(K){const de=10000000000000001e-36;let pe=K[0];for(let he=1;he<=K.length;he++){const We=he%K.length,Fe=K[We],ot=Fe.x-pe.x,ut=Fe.y-pe.y,ae=ot*ot+ut*ut,P=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),Ke=de*P*P;if(ae<=Ke){K.splice(We,1),he--;continue}pe=Fe}}L(A),N.forEach(L);const k=N.length,z=A;for(let K=0;K<k;K++){const fe=N[K];A=A.concat(fe)}function $(K,fe,de){return fe||mt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(fe,de)}const H=A.length;function X(K,fe,de){let pe,he,We;const Fe=K.x-fe.x,ot=K.y-fe.y,ut=de.x-K.x,ae=de.y-K.y,P=Fe*Fe+ot*ot,Ke=Fe*ae-ot*ut;if(Math.abs(Ke)>Number.EPSILON){const Ce=Math.sqrt(P),Ie=Math.sqrt(ut*ut+ae*ae),te=fe.x-ot/Ce,bt=fe.y+Fe/Ce,Oe=de.x-ae/Ie,qe=de.y+ut/Ie,C=((Oe-te)*ae-(qe-bt)*ut)/(Fe*ae-ot*ut);pe=te+Fe*C-K.x,he=bt+ot*C-K.y;const b=pe*pe+he*he;if(b<=2)return new me(pe,he);We=Math.sqrt(b/2)}else{let Ce=!1;Fe>Number.EPSILON?ut>Number.EPSILON&&(Ce=!0):Fe<-Number.EPSILON?ut<-Number.EPSILON&&(Ce=!0):Math.sign(ot)===Math.sign(ae)&&(Ce=!0),Ce?(pe=-ot,he=Fe,We=Math.sqrt(P)):(pe=Fe,he=ot,We=Math.sqrt(P/2))}return new me(pe/We,he/We)}const F=[];for(let K=0,fe=z.length,de=fe-1,pe=K+1;K<fe;K++,de++,pe++)de===fe&&(de=0),pe===fe&&(pe=0),F[K]=X(z[K],z[de],z[pe]);const O=[];let ee,se=F.concat();for(let K=0,fe=k;K<fe;K++){const de=N[K];ee=[];for(let pe=0,he=de.length,We=he-1,Fe=pe+1;pe<he;pe++,We++,Fe++)We===he&&(We=0),Fe===he&&(Fe=0),ee[pe]=X(de[pe],de[We],de[Fe]);O.push(ee),se=se.concat(ee)}let Ue;if(g===0)Ue=ds.triangulateShape(z,N);else{const K=[],fe=[];for(let de=0;de<g;de++){const pe=de/g,he=p*Math.cos(pe*Math.PI/2),We=x*Math.sin(pe*Math.PI/2)+_;for(let Fe=0,ot=z.length;Fe<ot;Fe++){const ut=$(z[Fe],F[Fe],We);ie(ut.x,ut.y,-he),pe===0&&K.push(ut)}for(let Fe=0,ot=k;Fe<ot;Fe++){const ut=N[Fe];ee=O[Fe];const ae=[];for(let P=0,Ke=ut.length;P<Ke;P++){const Ce=$(ut[P],ee[P],We);ie(Ce.x,Ce.y,-he),pe===0&&ae.push(Ce)}pe===0&&fe.push(ae)}}Ue=ds.triangulateShape(K,fe)}const q=Ue.length,ge=x+_;for(let K=0;K<H;K++){const fe=h?$(A[K],se[K],ge):A[K];M?(f.copy(w.normals[0]).multiplyScalar(fe.x),E.copy(w.binormals[0]).multiplyScalar(fe.y),S.copy(y[0]).add(f).add(E),ie(S.x,S.y,S.z)):ie(fe.x,fe.y,0)}for(let K=1;K<=d;K++)for(let fe=0;fe<H;fe++){const de=h?$(A[fe],se[fe],ge):A[fe];M?(f.copy(w.normals[K]).multiplyScalar(de.x),E.copy(w.binormals[K]).multiplyScalar(de.y),S.copy(y[K]).add(f).add(E),ie(S.x,S.y,S.z)):ie(de.x,de.y,u/d*K)}for(let K=g-1;K>=0;K--){const fe=K/g,de=p*Math.cos(fe*Math.PI/2),pe=x*Math.sin(fe*Math.PI/2)+_;for(let he=0,We=z.length;he<We;he++){const Fe=$(z[he],F[he],pe);ie(Fe.x,Fe.y,u+de)}for(let he=0,We=N.length;he<We;he++){const Fe=N[he];ee=O[he];for(let ot=0,ut=Fe.length;ot<ut;ot++){const ae=$(Fe[ot],ee[ot],pe);M?ie(ae.x,ae.y+y[d-1].y,y[d-1].x+de):ie(ae.x,ae.y,u+de)}}}Ne(),Ve();function Ne(){const K=s.length/3;if(h){let fe=0,de=H*fe;for(let pe=0;pe<q;pe++){const he=Ue[pe];ue(he[2]+de,he[1]+de,he[0]+de)}fe=d+g*2,de=H*fe;for(let pe=0;pe<q;pe++){const he=Ue[pe];ue(he[0]+de,he[1]+de,he[2]+de)}}else{for(let fe=0;fe<q;fe++){const de=Ue[fe];ue(de[2],de[1],de[0])}for(let fe=0;fe<q;fe++){const de=Ue[fe];ue(de[0]+H*d,de[1]+H*d,de[2]+H*d)}}n.addGroup(K,s.length/3-K,0)}function Ve(){const K=s.length/3;let fe=0;_e(z,fe),fe+=z.length;for(let de=0,pe=N.length;de<pe;de++){const he=N[de];_e(he,fe),fe+=he.length}n.addGroup(K,s.length/3-K,1)}function _e(K,fe){let de=K.length;for(;--de>=0;){const pe=de;let he=de-1;he<0&&(he=K.length-1);for(let We=0,Fe=d+g*2;We<Fe;We++){const ot=H*We,ut=H*(We+1),ae=fe+pe+ot,P=fe+he+ot,Ke=fe+he+ut,Ce=fe+pe+ut;Le(ae,P,Ke,Ce)}}}function ie(K,fe,de){l.push(K),l.push(fe),l.push(de)}function ue(K,fe,de){Xe(K),Xe(fe),Xe(de);const pe=s.length/3,he=v.generateTopUV(n,s,pe-3,pe-2,pe-1);Ze(he[0]),Ze(he[1]),Ze(he[2])}function Le(K,fe,de,pe){Xe(K),Xe(fe),Xe(pe),Xe(fe),Xe(de),Xe(pe);const he=s.length/3,We=v.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ze(We[0]),Ze(We[1]),Ze(We[3]),Ze(We[1]),Ze(We[2]),Ze(We[3])}function Xe(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ze(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $f(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new da[s.type]().fromJSON(s)),new El(n,e.options)}}const Yf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],p=e[s*3+1],x=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(h,1-x),new me(_,1-m)]:[new me(o,1-l),new me(d,1-u),new me(p,1-x),new me(g,1-m)]}};function $f(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ms extends xa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ms(e.radius,e.detail)}}class Tl extends xa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tl(e.radius,e.detail)}}class Nt extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],x=[],_=[],g=[];for(let m=0;m<d;m++){const v=m*h-a;for(let y=0;y<c;y++){const M=y*u-r;x.push(M,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),E=v+1+c*m;p.push(y,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ii extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,p=new U,x=new me;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,d.push(x.x,x.y)}u+=h}for(let _=0;_<s;_++){const g=_*(n+1);for(let m=0;m<n;m++){const v=m+g,y=v,M=v+n+1,w=v+n+2,E=v+1;o.push(y,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _t extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new U,h=new U,p=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){const v=[],y=m/n,M=a+y*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let f=0;m===0&&a===0?f=.5/t:m===n&&l===Math.PI&&(f=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=s+R*r;u.x=-E*Math.cos(A),u.y=w,u.z=E*Math.sin(A),x.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),g.push(R+f,1-y),v.push(c++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=d[m][v+1],M=d[m][v],w=d[m+1][v],E=d[m+1][v+1];(m!==0||a>0)&&p.push(y,M,E),(m!==n-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ci extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new U,p=new U,x=new U;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),x.subVectors(p,h).normalize(),d.push(x.x,x.y,x.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){const m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class wl extends sn{constructor(e=new ou(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new me;let d=new U;const u=[],h=[],p=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),m()}function g(y){d=e.getPointAt(y/t,d);const M=a.normals[y],w=a.binormals[y];for(let E=0;E<=s;E++){const f=E/s*Math.PI*2,S=Math.sin(f),R=-Math.cos(f);l.x=R*M.x+S*w.x,l.y=R*M.y+S*w.y,l.z=R*M.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),f=(s+1)*y+M,S=(s+1)*(y-1)+M;x.push(w,E,S),x.push(E,f,S)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wl(new da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Cc(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const s in n)e[s]=n[s]}return e}function Cc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Kf={clone:_s,merge:on};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fi extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qf extends Fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class et extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jf extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ep extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tp extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Za={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class np{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ip=new np;class Al{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Al.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns=new WeakMap;class sp extends Al{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Za.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ns.get(a);u===void 0&&(u=[],ns.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Zs("img");function l(){d(),t&&t(this);const u=ns.get(this)||[];for(let h=0;h<u.length;h++){const p=u[h];p.onLoad&&p.onLoad(this)}ns.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Za.remove(`image:${e}`);const h=ns.get(this)||[];for(let p=0;p<h.length;p++){const x=h[p];x.onError&&x.onError(u)}ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class mu extends Al{constructor(e){super(e)}load(e,t,n,s){const r=new Kt,a=new sp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Rl extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class rp extends Rl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Qa=new Tt,Lc=new U,Ic=new U;class gu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Js||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fr=new U,Br=new Ss,On=new U;class xu extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fr,Br,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Br,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fr,Br,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Br,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const xi=new U,Dc=new me,Nc=new me;class Sn extends xu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Nc),t.subVectors(Nc,Dc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ap extends gu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class _u extends Rl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vu extends xu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class op extends gu{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lp extends Rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new op}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const is=-90,ss=1;class Cl extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(is,ss,e,t);s.layers=this.layers,this.add(s);const r=new Sn(is,ss,e,t);r.layers=this.layers,this.add(r);const a=new Sn(is,ss,e,t);a.layers=this.layers,this.add(a);const o=new Sn(is,ss,e,t);o.layers=this.layers,this.add(o);const l=new Sn(is,ss,e,t);l.layers=this.layers,this.add(l);const c=new Sn(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class cp extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Uc=new Tt;class dp{constructor(e,t,n=0,s=1/0){this.ray=new Qd(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(e,t=!0,n=[]){return tl(e,this,n,t),n.sort(Oc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tl(e[s],this,n,t);return n.sort(Oc),n}}function Oc(i,e){return i.distance-e.distance}function tl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)tl(r[a],e,t,!0)}}class up{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Fc(i,e,t,n){const s=hp(n);switch(t){case Bd:return i*e;case ul:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case fl:return i*e*2/s.components*s.byteLength;case kd:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case pl:return i*e*4/s.components*s.byteLength;case qr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case To:return Math.max(i,16)*Math.max(e,8)/4;case yo:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case wo:case Ao:case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case na:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case $o:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ko:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case _n:case Nd:return{byteLength:1,components:1};case Ks:case Ud:case Vn:return{byteLength:2,components:1};case cl:case dl:return{byteLength:2,components:4};case Gn:case ll:case Mn:return{byteLength:4,components:1};case Od:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);function Su(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fp(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let p=0;for(let x=1;x<h.length;x++){const _=h[p],g=h[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,h[p]=g)}h.length=p+1;for(let x=0,_=h.length;x<_;x++){const g=h[x];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform float backgroundBlurriness;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,zm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:Sp,aomap_pars_fragment:Mp,batching_pars_vertex:yp,batching_vertex:bp,begin_vertex:Ep,beginnormal_vertex:Tp,bsdfs:wp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Op,common:Fp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Gp,colorspace_fragment:Vp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:$p,envmap_pars_vertex:qp,envmap_physical_pars_fragment:r0,envmap_vertex:Kp,fog_vertex:Jp,fog_pars_vertex:Zp,fog_fragment:Qp,fog_pars_fragment:jp,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:d0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:v0,map_fragment:S0,map_pars_fragment:M0,map_particle_fragment:y0,map_particle_pars_fragment:b0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:I0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:Y0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:Z0,shadowmask_pars_fragment:Q0,skinbase_vertex:j0,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:dm,uv_vertex:um,worldpos_vertex:hm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:xm,cube_frag:_m,depth_vert:vm,depth_frag:Sm,distance_vert:Mm,distance_frag:ym,equirect_vert:bm,equirect_frag:Em,linedashed_vert:Tm,linedashed_frag:wm,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Pm,meshmatcap_vert:Lm,meshmatcap_frag:Im,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Um,meshphong_frag:Om,meshphysical_vert:Fm,meshphysical_frag:Bm,meshtoon_vert:km,meshtoon_frag:zm,points_vert:Hm,points_frag:Gm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:Ym};class Pl extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:hs});r.uniforms.tEquirect.value=t;const a=new j(s,r),o=t.minFilter;return t.minFilter===fn&&(t.minFilter=Ft),new Cl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Mu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cl(1,10,null),this._boxMesh=new j(new xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ua(i,e,t){return new Pl(i,{minFilter:fn,generateMipmaps:e,type:Vn,colorSpace:ra,depthBuffer:t})}function ys(i,e,t){return new Fi({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:dn,blending:hs,depthTest:!1,depthWrite:!1})}function Bc(i){return ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kc(i){return ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const $m=256,zc=256,qm=512;class Km{constructor(e){this._cubeMapGenerator=new Mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(la(6/r),16),$m),o=Math.min(2*a,zc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ua(a,!1,!1),n.texture.minFilter=Ft);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jm());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Mi||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(la(s),zc),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ua(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Jm(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},kn={basic:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:on([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:on([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:on([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:on([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:on([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:on([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:on([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:on([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:on([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:on([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:on([Ae.lights,Ae.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};kn.physical={uniforms:on([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const kr={r:0,b:0,g:0},Zm=new Tt,yu=new it;yu.set(-1,0,0,0,1,0,0,0,1);function Qm(i,e,t,n,s,r){const a=new rt(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,p=new WeakMap,x=null;function _(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const f=E.mapping;(f===Mi||f===Ni||f===Yr||f===$r)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(w):E=e.get(E)}return E}function g(w){const E=w.background;let f=p.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(w,f));const S=w.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==S){const R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Km(i)),f.renderTarget=x.fromTexture(E,S,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function m(w){let E=!1;const f=_(w);f===null?y(a,o):f&&f.isColor&&(y(f,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,E){const f=_(E);f&&f.isCubeTexture?(c===void 0&&(c=new j(new xt(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:_s(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yu),c.material.toneMapped=pt.getTransfer(f.colorSpace)!==Et,(d!==f||u!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new j(new Nt(2,2),new Fi({name:"BackgroundMaterial",uniforms:_s(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pt.getTransfer(f.colorSpace)!==Et,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,E){w.getRGB(kr,pu(i)),t.buffers.color.setClear(kr.r,kr.g,kr.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:v,dispose:M}}function jm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(N,I,L,k,z){let $=!1;const H=u(N,k,L,I);r!==H&&(r=H,c(r.object)),$=p(N,k,L,z),$&&x(N,k,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(N,I,L,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function u(N,I,L,k){const z=k.wireframe===!0;let $=n[I.id];$===void 0&&($={},n[I.id]=$);const H=N.isInstancedMesh===!0?N.id:0;let X=$[H];X===void 0&&(X={},$[H]=X);let F=X[L.id];F===void 0&&(F={},X[L.id]=F);let O=F[z];return O===void 0&&(O=h(l()),F[z]=O),O}function h(N){const I=[],L=[],k=[];for(let z=0;z<t;z++)I[z]=0,L[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:k,object:N,attributes:{},index:null}}function p(N,I,L,k){const z=r.attributes,$=I.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){const ee=z[F];let se=$[F];if(se===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function x(N,I,L,k){const z={},$=I.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){let ee=$[F];ee===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));const se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),z[F]=se,H++}r.attributes=z,r.attributesNum=H,r.index=k}function _(){const N=r.newAttributes;for(let I=0,L=N.length;I<L;I++)N[I]=0}function g(N){m(N,0)}function m(N,I){const L=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;L[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),z[N]!==I&&(i.vertexAttribDivisor(N,I),z[N]=I)}function v(){const N=r.newAttributes,I=r.enabledAttributes;for(let L=0,k=I.length;L<k;L++)I[L]!==N[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function y(N,I,L,k,z,$,H){H===!0?i.vertexAttribIPointer(N,I,L,z,$):i.vertexAttribPointer(N,I,L,k,z,$)}function M(N,I,L,k){_();const z=k.attributes,$=L.getAttributes(),H=I.defaultAttributeValues;for(const X in $){const F=$[X];if(F.location>=0){let O=z[X];if(O===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){const ee=O.normalized,se=O.itemSize,Ue=e.get(O);if(Ue===void 0)continue;const q=Ue.buffer,ge=Ue.type,Ne=Ue.bytesPerElement,Ve=ge===i.INT||ge===i.UNSIGNED_INT||O.gpuType===ll;if(O.isInterleavedBufferAttribute){const _e=O.data,ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ue=O.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Le=0;Le<F.locationSize;Le++)m(F.location+Le,_e.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Le=0;Le<F.locationSize;Le++)g(F.location+Le);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Le=0;Le<F.locationSize;Le++)y(F.location+Le,se/F.locationSize,ge,ee,ie*Ne,(ue+se/F.locationSize*Le)*Ne,Ve)}else{if(O.isInstancedBufferAttribute){for(let _e=0;_e<F.locationSize;_e++)m(F.location+_e,O.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let _e=0;_e<F.locationSize;_e++)g(F.location+_e);i.bindBuffer(i.ARRAY_BUFFER,q);for(let _e=0;_e<F.locationSize;_e++)y(F.location+_e,se/F.locationSize,ge,ee,se*Ne,se/F.locationSize*_e*Ne,Ve)}}else if(H!==void 0){const ee=H[X];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(F.location,ee);break;case 3:i.vertexAttrib3fv(F.location,ee);break;case 4:i.vertexAttrib4fv(F.location,ee);break;default:i.vertexAttrib1fv(F.location,ee)}}}}v()}function w(){R();for(const N in n){const I=n[N];for(const L in I){const k=I[L];for(const z in k){const $=k[z];for(const H in $)d($[H].object),delete $[H];delete k[z]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;const I=n[N.id];for(const L in I){const k=I[L];for(const z in k){const $=k[z];for(const H in $)d($[H].object),delete $[H];delete k[z]}}delete n[N.id]}function f(N){for(const I in n){const L=n[I];for(const k in L){const z=L[k];if(z[N.id]===void 0)continue;const $=z[N.id];for(const H in $)d($[H].object),delete $[H];delete z[N.id]}}}function S(N){for(const I in n){const L=n[I],k=N.isInstancedMesh===!0?N.id:0,z=L[k];if(z!==void 0){for(const $ in z){const H=z[$];for(const X in H)d(H[X].object),delete H[X];delete z[$]}delete L[k],Object.keys(L).length===0&&delete n[I]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function eg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==zn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const S=f===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==_n&&f!==Mn&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:E}}function ng(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new _i,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const x=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{const v=r?0:n,y=v*4;let M=m.clippingState||null;l.value=M,M=d(x,h,y,p);for(let w=0;w!==y;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,x){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,x!==!0||g===null){const m=p+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Hc=256,ig=3,sg=20,bu=256,Eu=16,rg=3,ag=new U,og=new rt;class ir{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=ag}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(og));const g=new Cl(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=x,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hc,la(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Ni?this._setSize(e.image.length===0?Hc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ua(e,!1,!1),n=Math.log2(e)-ig;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ua(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eu);for(let a=0;a<=n;a++){const o=ir.lodToRoughness(a,n);if(a>n-rg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(bu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function lg(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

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
	`)}function cg(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eu}},`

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
	`)}function dg(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`)}function ug(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Yr||p===$r)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const _=new Pl(x.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,x=p===Yr||p===$r,_=p===Mi||p===Ni;if(x||_){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ir(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ir(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===Yr?h.mapping=Mi:p===$r&&(h.mapping=Ni),h}function l(h){let p=0;const x=6;for(let _=0;_<x;_++)h[_]!==void 0&&p++;return p===x}function c(h){const p=h.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(x){const _=x.attributes;for(const g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(x){const _=x.index,g=x.attributes.position;let m=0;if(g===void 0)return;const v=_!==null?_.count:g.count-1,y=g.count>=65535?Kd:qd,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){const f=_.array;m=_.version;for(let S=0,R=0;S<v;S+=3){const A=f[S+0],N=f[S+1],I=f[S+2];w[R++]=A,w[R++]=N,w[R++]=N,w[R++]=I,w[R++]=I,w[R++]=A}}else{m=g.version;for(let f=0,S=0;f<v;f+=3){const R=f+0,A=f+1,N=f+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=N,w[S++]=N,w[S++]=R}}M.version=m;const E=r.get(x);E&&e.remove(E),r.set(x,M)}function h(x){const _=r.get(x);if(_){const g=x.index;g!==null&&_.version<g.version&&u(x)}else u(x);return r.get(x)}function p(){for(const x in s){const _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function pg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function mg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,e,t){const n=new WeakMap,s=new It;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let R=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*u),f=new Xd(E,M,w,u);f.type=Mn,f.needsUpdate=!0;const S=y*4;for(let A=0;A<u;A++){const N=g[A],I=m[A],L=v[A],k=M*w*4*A;for(let z=0;z<N.count;z++){const $=z*S;p===!0&&(s.fromBufferAttribute(N,z),E[k+$+0]=s.x,E[k+$+1]=s.y,E[k+$+2]=s.z,E[k+$+3]=0),x===!0&&(s.fromBufferAttribute(I,z),E[k+$+4]=s.x,E[k+$+5]=s.y,E[k+$+6]=s.z,E[k+$+7]=0),_===!0&&(s.fromBufferAttribute(L,z),E[k+$+8]=s.x,E[k+$+9]=s.y,E[k+$+10]=s.z,E[k+$+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:f,size:new me(M,w)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function xg(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const _g={[Ad]:"LINEAR_TONE_MAPPING",[Rd]:"REINHARD_TONE_MAPPING",[Cd]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Id]:"NEUTRAL_TONE_MAPPING",[Pd]:"CUSTOM_TONE_MAPPING"};function vg(i,e,t,n,s,r){const a=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new sn;d.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new vt([0,2,0,0,2,0],2));const u=new Qf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new j(d,u),p=new vu(-1,1,1,-1,0,1);let x=null,_=null,g=!1,m,v=null,y=[],M=!1,w=performance.now();this.setSize=function(E,f){a.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let S=0;S<y.length;S++){const R=y[S];R.setSize&&R.setSize(E,f)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const f=a.width,S=a.height;y.length>0&&o===null&&(o=new Hn(f,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(f,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&y.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new gs(f,S),r===!0&&(c.format=jn,c.type=ms)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<y.length;A++){const N=y[A];N.setSize&&N.setSize(f,S),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(E,f){if(g||E.toneMapping===si&&y.length===0)return!1;if(v=f,f!==null){const S=f.width,R=f.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;const f=performance.now(),S=(f-w)/1e3;w=f;let R=a,A=o;for(let N=0;N<y.length;N++){const I=y[N];I.enabled!==!1&&(I.render(E,A,R,S),I.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(x!==E.outputColorSpace||_!==E.toneMapping){x=E.outputColorSpace,_=E.toneMapping,u.defines={},pt.getTransfer(x)===Et&&(u.defines.SRGB_TRANSFER="");const N=_g[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(v),E.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Tu=new Kt,wu=new gs(1,1),Au=new tu(1),Ru=new Xd,Cu=new Jh,Pu=new eu,Gc=[],Vc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=Vc[e];t===void 0&&(t=new Int32Array(e),Vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Eg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),Yt(t,n)}}function Tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),Yt(t,n)}}function wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),Yt(t,n)}}function Ag(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function va(i){return i.version===0&&(i.compareFunction=Gd,i.needsUpdate=!0),i}function Ug(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=va(wu):r=Tu,t.setTexture2D(e||r,s)}function Og(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cu,s)}function Fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=va(Au):r=Pu,t.setTextureCube(e||r,s)}function Bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ru,s)}function kg(i){switch(i){case 5126:return Sg;case 35664:return Mg;case 35665:return yg;case 35666:return bg;case 35674:return Eg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ig;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Bg}}function zg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){const t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){const t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Vg(i,e){const t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Wg(i,e){const t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xg(i,e){const t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){const t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function qg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function Zg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function jg(i,e){i.uniform3uiv(this.addr,e)}function ex(i,e){i.uniform4uiv(this.addr,e)}function tx(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=va(wu):a=Tu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function nx(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cu,r[a])}function ix(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=va(Au):a=Pu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function sx(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ru,r[a])}function rx(i){switch(i){case 5126:return zg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return qg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return Qg;case 36295:return jg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ax{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}}class ox{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}}class lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function $c(i,e){i.seq.push(e),i.map[e.id]=e}function cx(i,e,t){const n=i.name,s=n.length;for(ja.lastIndex=0;;){const r=ja.exec(n),a=ja.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$c(t,c===void 0?new ax(o,i,e):new ox(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new lx(o),$c(t,u)),t=u}}}class Qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function qc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const dx=37297;let ux=0;function hx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Kc=new it;function fx(i){pt._getMatrix(Kc,pt.workingColorSpace,i);const e=`mat3( ${Kc.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(e),o)}else return r}function px(i,e){const t=fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const mx={[Ad]:"Linear",[Rd]:"Reinhard",[Cd]:"Cineon",[ol]:"ACESFilmic",[Ld]:"AgX",[Id]:"Neutral",[Pd]:"Custom"};function gx(i,e){const t=mx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new U;function xx(){pt.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function vx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zs(i){return i!==""}function Zc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Mx,yx)}function yx(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nl(t)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(bx,Ex)}function Ex(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Tx={[Xr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function wx(i){return Tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ax={[Ni]:"ENVMAP_MODE_REFRACTION"};function Rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cx={[al]:"ENVMAP_BLENDING_MULTIPLY",[mh]:"ENVMAP_BLENDING_MIX",[gh]:"ENVMAP_BLENDING_ADD"};function Px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=wx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Rx(t),u=Px(t),h=_x(t),p=vx(r),x=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zs).join(`
`),g.length>0&&(g+=`
`)):(_=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),g=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ct.tonemapping_pars_fragment:"",t.toneMapping!==si?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),a=nl(a),a=Zc(a,t),a=Qc(a,t),o=nl(o),o=Zc(o,t),o=Qc(o,t),a=jc(a),o=jc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+_+a,y=m+g+o,M=qc(s,s.VERTEX_SHADER,v),w=qc(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",k=N.trim(),z=I.trim(),$=L.trim();let H=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{const F=Jc(s,M,"vertex"),O=Jc(s,w,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+F+`
`+O)}else k!==""?je("WebGLProgram: Program Info Log:",k):(z===""||$==="")&&(X=!1);X&&(A.diagnostics={runnable:H,programLog:k,vertexShader:{log:z,prefix:_},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(w),f=new Qr(s,x),S=Sx(s,x)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,dx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}let Ix=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Nx(e),t.set(e,n)),n}}class Nx{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}}function Ux(i){return i===Ui||i===na||i===ia}function Ox(i,e,t,n,s,r){const a=new vl,o=new Dx,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,S,R,A,N,I){const L=A.fog,k=N.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=e.get(f.envMap||z,$),X=h[f.type];let F=n.precision;f.precision!==null&&(F=n.getMaxPrecision(f.precision),F!==f.precision&&je("WebGLProgram.getParameters:",f.precision,"not supported, using",F,"instead."));const O=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=O!==void 0?O.length:0;let se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let Ue,q,ge,Ne;if(X){const we=kn[X];Ue=we.vertexShader,q=we.fragmentShader}else{Ue=f.vertexShader,q=f.fragmentShader;const we=o.getVertexShaderStage(f),lt=o.getFragmentShaderStage(f);o.update(f,we,lt),ge=we.id,Ne=lt.id}const Ve=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ie=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Le=!!f.map,Xe=!!f.matcap,Ze=!!H,K=Ze&&H.isPMREMTexture===!0,fe=!!f.aoMap,de=!!f.lightMap,pe=!!f.bumpMap&&f.wireframe===!1,he=!!f.normalMap,We=!!f.displacementMap,Fe=!!f.emissiveMap,ot=!!f.metalnessMap,ut=!!f.roughnessMap,ae=f.anisotropy>0,P=f.clearcoat>0,Ke=f.diffuseRoughness>0,Ce=f.dispersion>0,Ie=f.retroreflectivity>0,te=f.iridescence>0,bt=f.sheen>0,Oe=f.transmission>0,qe=ae&&!!f.anisotropyMap,C=P&&!!f.clearcoatMap,b=P&&!!f.clearcoatNormalMap,G=P&&!!f.clearcoatRoughnessMap,oe=Ke&&!!f.diffuseRoughnessMap,ne=te&&!!f.iridescenceMap,ve=te&&!!f.iridescenceThicknessMap,Me=bt&&!!f.sheenColorMap,Z=bt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,Se=!!f.specularColorMap,Be=!!f.specularIntensityMap,D=Oe&&!!f.transmissionMap,J=Oe&&!!f.thicknessMap,le=!!f.gradientMap,xe=!!f.alphaMap,Ee=f.alphaTest>0,Te=!!f.alphaHash,Je=!!f.extensions;let ce=si;f.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ce=i.toneMapping);const at=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ge={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:Ue,fragmentShader:q,defines:f.defines,customVertexShaderID:ge,customFragmentShaderID:Ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:F,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:ie,instancingColor:ie&&N.instanceColor!==null,instancingMorph:ie&&N.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Le,matcap:Xe,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:K,envMapMaxLod:K?at.length-1:null,envMapSize:K?at[0].width:null,aoMap:fe,lightMap:de,bumpMap:pe,normalMap:he,displacementMap:We,emissiveMap:Fe,normalMapObjectSpace:he&&f.normalMapType===vh,normalMapTangentSpace:he&&f.normalMapType===sa,packedNormalMap:he&&f.normalMapType===sa&&Ux(f.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:ae,anisotropyMap:qe,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ke,diffuseRoughnessMap:oe,dispersion:Ce,retroreflection:Ie,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:ve,sheen:bt,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:Se,specularIntensityMap:Be,transmission:Oe,transmissionMap:D,thicknessMap:J,gradientMap:le,opaque:f.transparent===!1&&f.blending===Hs&&f.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ee,alphaHash:Te,combine:f.combine,mapUv:Le&&p(f.map.channel),aoMapUv:fe&&p(f.aoMap.channel),lightMapUv:de&&p(f.lightMap.channel),bumpMapUv:pe&&p(f.bumpMap.channel),normalMapUv:he&&p(f.normalMap.channel),displacementMapUv:We&&p(f.displacementMap.channel),emissiveMapUv:Fe&&p(f.emissiveMap.channel),metalnessMapUv:ot&&p(f.metalnessMap.channel),roughnessMapUv:ut&&p(f.roughnessMap.channel),anisotropyMapUv:qe&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(f.sheenRoughnessMap.channel),specularMapUv:Q&&p(f.specularMap.channel),specularColorMapUv:Se&&p(f.specularColorMap.channel),specularIntensityMapUv:Be&&p(f.specularIntensityMap.channel),transmissionMapUv:D&&p(f.transmissionMap.channel),thicknessMapUv:J&&p(f.thicknessMap.channel),alphaMapUv:xe&&p(f.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||ae),vertexNormals:!!k.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Le||xe),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||k.attributes.normal===void 0&&he===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Le&&f.map.isVideoTexture===!0&&pt.getTransfer(f.map.colorSpace)===Et,decodeVideoTextureEmissive:Fe&&f.emissiveMap.isVideoTexture===!0&&pt.getTransfer(f.emissiveMap.colorSpace)===Et,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Mt,flipSided:f.side===dn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Je&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&f.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(f){const S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(const R in f.defines)S.push(R),S.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){const S=h[f.type];let R;if(S){const A=kn[S];R=Kf.clone(A.uniforms)}else R=f.uniforms;return R}function y(f,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new Lx(i,S,f,s),c.push(R),d.set(S,R)),R}function M(f){if(--f.usedTimes===0){const S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function Fx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,_,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=x,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,p,x,_,g,m,v){v.reversedDepth===!0&&(g=-g);const y=o(h,p,x,_,g,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):t.push(y)}function c(h,p,x,_,g,m){const v=o(h,p,x,_,g,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,p){t.length>1&&t.sort(h||Bx),n.length>1&&n.sort(p||td),s.length>1&&s.sort(p||td)}function u(){for(let h=e,p=i.length;h<p;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function kx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new nd,i.set(n,[a])):s>=r.length?(a=new nd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new rt};break;case"SpotLight":t={position:new U,direction:new U,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Hx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Gx=0;function Vx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wx(i){const e=new zx,t=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Tt,a=new Tt;function o(c){let d=0,u=0,h=0,p=0,x=0,_=0,g=0,m=0,v=0,y=0,M=0,w=0,E=0,f=0,S=0,R=0;c.sort(Vx);for(let N=0,I=c.length;N<I;N++){const L=c[N],k=L.color,z=L.intensity,$=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ui?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=k.r*z,u+=k.g*z,h+=k.b*z;else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=O,n.sunShadowMap[x]=H;const ee=F.getViewportCount();for(let se=0;se<ee;se++)n.sunShadowMatrix[_+se]=F.getMatrix(se),n.sunShadowCascade[_+se]=F._cascadeData[se];_+=ee,x++}n.sun[p]=X,p++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=X,g++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(k).multiplyScalar(z),X.distance=$,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;const F=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,F.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=H,f++}v++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(k).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=X,y++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,E++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const A=n.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==f||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=f,A.numSpotMaps=S,n.version=Gx++)}function l(c,d){let u=0,h=0,p=0,x=0,_=0,g=0;const m=d.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){const w=n.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),x++}else if(M.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function id(i){const e=new Wx(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new id(i),e.set(s,[o])):r>=a.length?(o=new id(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,qx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Kx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],sd=new Tt,Ns=new U,eo=new U;function Jx(i,e,t){let n=new js;const s=new me,r=new me,a=new It,o=new ep,l=new tp,c={},d=t.maxTextureSize,u={[Di]:dn,[dn]:Di,[Mt]:Mt},h=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Yx,fragmentShader:$x}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new sn;x.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new j(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let m=this.type;this.render=function(E,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ed&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=m!==this.type;L&&f.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=E.length;k<z;k++){const $=E[k],H=$.shadow;if(H===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const X=H.getFrameExtents();s.multiply(X),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,H.mapSize.y=r.y));const F=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=F,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Bs){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Hn(s.x,s.y,{format:Ui,type:Vn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new gs(s.x,s.y,Mn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=oi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot}else $.isPointLight?(H.map=new Pl(s.x),H.map.depthTexture=new tu(s.x,Gn)):(H.map=new Hn(s.x,s.y),H.map.depthTexture=new gs(s.x,s.y,Gn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=oi,this.type===Xr?(H.map.depthTexture.compareFunction=F?Hd:zd,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,S);const ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let se=0;se<O;se++){const Ue=H.getCamera(se);if($.isPointLight){const q=H.camera,ge=H.matrix,Ne=$.distance||q.far;Ne!==q.far&&(q.far=Ne,q.updateProjectionMatrix()),Ns.setFromMatrixPosition($.matrixWorld),q.position.copy(Ns),eo.copy(q.position),eo.add(qx[se]),q.up.copy(Kx[se]),q.lookAt(eo),q.updateMatrixWorld(),ge.makeTranslation(-Ns.x,-Ns.y,-Ns.z),sd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(sd,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,se),i.clear();else{se===0&&(i.setRenderTarget(H.map),i.clear());const q=H.getViewport(se);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}n=H.getFrustum(se),M(f,S,Ue,$,ee,this.type)}H.isPointLightShadow!==!0&&this.type===Bs&&v(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,N)};function v(E,f){const S=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(s.x,s.y,{format:Ui,type:Vn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(f,null,S,h,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(f,null,S,p,_,null)}function y(E,f,S,R){let A=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const I=A.uuid,L=f.uuid;let k=c[I];k===void 0&&(k={},c[I]=k);let z=k[L];z===void 0&&(z=A.clone(),k[L]=z,f.addEventListener("dispose",w)),A=z}if(A.visible=f.visible,A.wireframe=f.wireframe,R===Bs?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:u[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=S}return A}function M(E,f,S,R,A,N){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Bs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const k=e.update(E),z=E.material;if(Array.isArray(z)){const $=k.groups;for(let H=0,X=$.length;H<X;H++){const F=$[H],O=z[F.materialIndex];if(O&&O.visible){const ee=y(E,O,R,N);E.onBeforeShadow(i,E,f,S,k,ee,F),i.renderBufferDirect(S,null,k,ee,E,F),E.onAfterShadow(i,E,f,S,k,ee,F)}}}else if(z.visible){const $=y(E,z,R,N);E.onBeforeShadow(i,E,f,S,k,$,null),i.renderBufferDirect(S,null,k,$,E,null),E.onAfterShadow(i,E,f,S,k,$,null)}}const L=E.children;for(let k=0,z=L.length;k<z;k++)M(L[k],f,S,R,A,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Zx(i,e){function t(){let D=!1;const J=new It;let le=null;const xe=new It(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!D&&(i.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,Te,Je,ce,at){at===!0&&(Ee*=ce,Te*=ce,Je*=ce),J.set(Ee,Te,Je,ce),xe.equals(J)===!1&&(i.clearColor(Ee,Te,Je,ce),xe.copy(J))},reset:function(){D=!1,le=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,le=null,xe=null,Ee=null;return{setReversed:function(Te){if(J!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),J=Te;const ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Te){Te?_e(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Te){le!==Te&&!D&&(i.depthMask(Te),le=Te)},setFunc:function(Te){if(J&&(Te=Ch[Te]),xe!==Te){switch(Te){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Te}},setLocked:function(Te){D=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,J&&(Te=1-Te),i.clearDepth(Te))},reset:function(){D=!1,le=null,xe=null,Ee=null,J=!1}}}function s(){let D=!1,J=null,le=null,xe=null,Ee=null,Te=null,Je=null,ce=null,at=null;return{setTest:function(Ge){D||(Ge?_e(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ge){J!==Ge&&!D&&(i.stencilMask(Ge),J=Ge)},setFunc:function(Ge,we,lt){(le!==Ge||xe!==we||Ee!==lt)&&(i.stencilFunc(Ge,we,lt),le=Ge,xe=we,Ee=lt)},setOp:function(Ge,we,lt){(Te!==Ge||Je!==we||ce!==lt)&&(i.stencilOp(Ge,we,lt),Te=Ge,Je=we,ce=lt)},setLocked:function(Ge){D=Ge},setClear:function(Ge){at!==Ge&&(i.clearStencil(Ge),at=Ge)},reset:function(){D=!1,J=null,le=null,xe=null,Ee=null,Te=null,Je=null,ce=null,at=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},p=new WeakMap,x=[],_=null,g=!1,m=null,v=null,y=null,M=null,w=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,N=null,I=null,L=null,k=null,z=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=X>=2);let O=null,ee={};const se=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),q=new It().fromArray(se),ge=new It().fromArray(Ue);function Ne(D,J,le,xe){const Ee=new Uint8Array(4),Te=i.createTexture();i.bindTexture(D,Te),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<le;Je++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(J+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Te}const Ve={};Ve[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(qs),he(!1),We(Xl),_e(i.CULL_FACE),de(hs);function _e(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function ie(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function ue(D,J){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[D]===J?!1:(i.bindFramebuffer(D,J),h[D]=J,!0)}function Le(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function Xe(D,J){let le=x,xe=!1;if(D){le=p.get(J),le===void 0&&(le=[],p.set(J,le));const Ee=D.textures;if(le.length!==Ee.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)le[Te]=i.COLOR_ATTACHMENT0+Te;le.length=Ee.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function Ze(D){return _!==D?(i.useProgram(D),_=D,!0):!1}const K={[os]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};K[eh]=i.MIN,K[th]=i.MAX;const fe={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[Td]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[wd]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[oh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function de(D,J,le,xe,Ee,Te,Je,ce,at,Ge){if(D===hs){g===!0&&(ie(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),D!==Zu){if(D!==m||Ge!==A){if((v!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),v=os,w=os),Ge)switch(D){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",D);break}else switch(D){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",D);break}y=null,M=null,E=null,f=null,S.set(0,0,0),R=0,m=D,A=Ge}return}Ee=Ee||J,Te=Te||le,Je=Je||xe,(J!==v||Ee!==w)&&(i.blendEquationSeparate(K[J],K[Ee]),v=J,w=Ee),(le!==y||xe!==M||Te!==E||Je!==f)&&(i.blendFuncSeparate(fe[le],fe[xe],fe[Te],fe[Je]),y=le,M=xe,E=Te,f=Je),(ce.equals(S)===!1||at!==R)&&(i.blendColor(ce.r,ce.g,ce.b,at),S.copy(ce),R=at),m=D,A=!1}function pe(D,J){D.side===Mt?ie(i.CULL_FACE):_e(i.CULL_FACE);let le=D.side===dn;J&&(le=!le),he(le),D.blending===Hs&&D.transparent===!1?de(hs):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function We(D){D!==Ku?(_e(i.CULL_FACE),D!==I&&(D===Xl?i.cullFace(i.BACK):D===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),I=D}function Fe(D){D!==L&&(H&&i.lineWidth(D),L=D)}function ot(D,J,le){D?(_e(i.POLYGON_OFFSET_FILL),(k!==J||z!==le)&&(k=J,z=le,a.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):ie(i.POLYGON_OFFSET_FILL)}function ut(D){D?_e(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function ae(D){D===void 0&&(D=i.TEXTURE0+$-1),O!==D&&(i.activeTexture(D),O=D)}function P(D,J,le){le===void 0&&(O===null?le=i.TEXTURE0+$-1:le=O);let xe=ee[le];xe===void 0&&(xe={type:void 0,texture:void 0},ee[le]=xe),(xe.type!==D||xe.texture!==J)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(D,J||Ve[D]),xe.type=D,xe.texture=J)}function Ke(){const D=ee[O];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function te(){try{i.texSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function bt(){try{i.texSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function oe(){try{i.texImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function ne(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ve(D,J){u[D]!==J&&(i.pixelStorei(D,J),u[D]=J)}function Me(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function Z(D){ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ge.copy(D))}function Q(D,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let xe=le.get(D);xe===void 0&&(xe=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,xe,xe),le.set(D,xe))}function Se(D,J,le){const Ee=c.get(J).get(D);l[Ee]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,le),l[Ee]=le)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},O=null,ee={},h={},l={},p=new WeakMap,x=[],_=null,g=!1,m=null,v=null,y=null,M=null,w=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,N=null,I=null,L=null,k=null,z=null,q.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ie,bindFramebuffer:ue,getBoundFramebuffer:Le,drawBuffers:Xe,useProgram:Ze,setBlending:de,setMaterial:pe,setFlipSided:he,setCullFace:We,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ut,activeTexture:ae,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:Ce,compressedTexImage3D:Ie,texImage2D:G,texImage3D:oe,pixelStorei:ve,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:b,texSubImage2D:te,texSubImage3D:bt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qe,scissor:Me,viewport:Z,reset:Be}}function Qx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,d=new WeakMap,u=new Set;let h;const p=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):Zs("canvas")}function v(C,b,G){let oe=1;const ne=qe(C);if((ne.width>G||ne.height>G)&&(oe=G/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ve=Math.floor(oe*ne.width),Me=Math.floor(oe*ne.height);h===void 0&&(h=m(ve,Me));const Z=b?m(ve,Me):h;return Z.width=ve,Z.height=Me,Z.getContext("2d").drawImage(C,0,0,ve,Me),je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ve+"x"+Me+")."),Z}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function y(C){return C.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,G,oe,ne,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.R16_EXT),G===i.SHORT&&Me&&(Z=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RG16_EXT),G===i.SHORT&&Me&&(Z=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGB16_EXT),G===i.SHORT&&Me&&(Z=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const Q=ve?aa:pt.getTransfer(ne);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Q===Et?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGBA16_EXT),G===i.SHORT&&Me&&(Z=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function f(C,b){let G;return C?b===null||b===Gn||b===ms?G=i.DEPTH24_STENCIL8:b===Mn?G=i.DEPTH32F_STENCIL8:b===Ks&&(G=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===ms?G=i.DEPTH_COMPONENT24:b===Mn?G=i.DEPTH_COMPONENT32F:b===Ks&&(G=i.DEPTH_COMPONENT16),G}function S(C,b){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Ft?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=new WeakRef(C);n.get(C).__ref=b,x.add(b),_.register(C,b,b)}function A(C){const b=n.get(C).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function N(C){L(C.target)}function I(C){k(C.target)}function L(C){C.removeEventListener("dispose",N),A(C),$(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function k(C){C.removeEventListener("dispose",I),A(C),X(C)}function z(){for(const C of x){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):L(b))}x.clear(),u.clear()}function $(C){const b=n.get(C);if(b.__webglInit===void 0)return;const G=C.source,oe=p.get(G);if(oe){const ne=oe[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(C),Object.keys(oe).length===0&&p.delete(G)}n.remove(C)}function H(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const G=C.source,oe=p.get(G);delete oe[b.__cacheKey],a.memory.textures--}function X(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ve=0;ve<b.__webglFramebuffer[ne].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const oe=C.textures;for(let ne=0,ve=oe.length;ne<ve;ne++){const Me=n.get(oe[ne]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(oe[ne])}n.remove(C)}let F=0;function O(){F=0}function ee(){return F}function se(C){F=C}function Ue(){const C=F;return C>=s.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function q(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ge(C,b){const G=n.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const oe=C.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Ne(C,b){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Ve(C,b){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function _e(C,b){const G=n.get(C);if(C.version>0&&G.__version!==C.version){pe(G,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const ie={[ps]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},ue={[Ot]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[xh]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},Le={[Mh]:i.NEVER,[Gd]:i.ALWAYS,[yh]:i.LESS,[zd]:i.LEQUAL,[bh]:i.EQUAL,[Hd]:i.GEQUAL,[Eh]:i.GREATER,[Th]:i.NOTEQUAL};function Xe(C,b){let G=b.magFilter,oe=b.minFilter;if(b.type===Mn&&b.format!==oi&&b.format!==jn&&e.has("OES_texture_float_linear")===!1&&((G!==Ot||oe!==Ot&&oe!==ba)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ot,oe=oe!==Ot&&oe!==Ft&&b.mipmaps.length>0?ba:Ot),i.texParameteri(C,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ie[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ue[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ue[oe]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ot||b.minFilter!==Kl&&b.minFilter!==fn||b.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N),R(b));const oe=b.source;let ne=p.get(oe);ne===void 0&&(ne={},p.set(oe,ne));const ve=q(b);if(ve!==C.__cacheKey){ne[ve]===void 0&&(ne[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[ve].usedTimes++;const Me=ne[C.__cacheKey];Me!==void 0&&(ne[C.__cacheKey].usedTimes--,Me.usedTimes===0&&H(b)),C.__cacheKey=ve,C.__webglTexture=ne[ve].texture}return G}function K(C,b,G){return Math.floor(Math.floor(C/G)/b)}function fe(C,b,G,oe){const ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,oe,b.data);else{ve.sort((Be,D)=>Be.start-D.start);let Me=0;for(let Be=1;Be<ve.length;Be++){const D=ve[Me],J=ve[Be],le=D.start+D.count,xe=K(J.start,b.width,4),Ee=K(D.start,b.width,4);J.start<=le+1&&xe===Ee&&K(J.start+J.count-1,b.width,4)===xe?D.count=Math.max(D.count,J.start+J.count-D.start):(++Me,ve[Me]=J)}ve.length=Me+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Be=0,D=ve.length;Be<D;Be++){const J=ve[Be],le=Math.floor(J.start/4),xe=Math.ceil(J.count/4),Ee=le%b.width,Te=Math.floor(le/b.width),Je=xe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Te,Je,ce,G,oe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function de(C,b,G){let oe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=i.TEXTURE_3D);const ne=Ze(C,b),ve=b.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+G);const Me=n.get(ve);if(ve.version!==Me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ce=pt.getPrimaries(pt.workingColorSpace),at=b.colorSpace===vi?null:pt.getPrimaries(b.colorSpace),Ge=b.colorSpace===vi||ce===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=Oe(b,Q);const Se=r.convert(b.format,b.colorSpace),Be=r.convert(b.type);let D=E(b.internalFormat,Se,Be,b.normalized,b.colorSpace,b.isVideoTexture);Xe(oe,b);let J;const le=b.mipmaps,xe=b.isVideoTexture!==!0,Ee=Me.__version===void 0||ne===!0,Te=ve.dataReady,Je=S(b,Q);if(b.isDepthTexture)D=f(b.format===jn,b.type),Ee&&(xe?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,Se,Be,null));else if(b.isDataTexture)if(le.length>0){xe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,D,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],xe?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,D,J.width,J.height,0,Se,Be,J.data);b.generateMipmaps=!1}else xe?(Ee&&t.texStorage2D(i.TEXTURE_2D,Je,D,Q.width,Q.height),Te&&fe(b,Q,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,Se,Be,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,le[0].width,le[0].height,Q.depth);for(let ce=0,at=le.length;ce<at;ce++)if(J=le[ce],b.format!==zn)if(Se!==null)if(xe){if(Te)if(b.layerUpdates.size>0){const Ge=Fc(J.width,J.height,b.format,b.type);for(const we of b.layerUpdates){const lt=J.data.subarray(we*Ge/J.data.BYTES_PER_ELEMENT,(we+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,we,J.width,J.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,D,J.width,J.height,Q.depth,0,J.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,Be,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,D,J.width,J.height,Q.depth,0,Se,Be,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,D,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],b.format!==zn?Se!==null?xe?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,D,J.width,J.height,0,J.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,D,J.width,J.height,0,Se,Be,J.data)}else if(b.isDataArrayTexture)if(xe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,Q.width,Q.height,Q.depth),Te)if(b.layerUpdates.size>0){const ce=Fc(Q.width,Q.height,b.format,b.type);for(const at of b.layerUpdates){const Ge=Q.data.subarray(at*ce/Q.data.BYTES_PER_ELEMENT,(at+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Q.width,Q.height,1,Se,Be,Ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(b.isData3DTexture)xe?(Ee&&t.texStorage3D(i.TEXTURE_3D,Je,D,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(b.isFramebufferTexture){if(Ee)if(xe)t.texStorage2D(i.TEXTURE_2D,Je,D,Q.width,Q.height);else{let ce=Q.width,at=Q.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,D,ce,at,0,Se,Be,null),ce>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),u.add(b),ce.onpaint=lt=>{const kt=lt.changedElements;for(const En of u)kt.includes(En.image)&&(En.needsUpdate=!0)},ce.requestPaint();return}let at;try{at=ce.getElementImageDefaultSize(Q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}const Ge=Math.ceil(at.width),we=Math.ceil(at.height);if(Ge===0||we===0)return;(Ee||C.__width!==Ge||C.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,we,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ge,C.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ge,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(xe&&Ee){const ce=qe(le[0]);t.texStorage2D(i.TEXTURE_2D,Je,D,ce.width,ce.height)}for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],xe?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se,Be,J):t.texImage2D(i.TEXTURE_2D,ce,D,Se,Be,J);b.generateMipmaps=!1}else if(xe){if(Ee){const ce=qe(Q);t.texStorage2D(i.TEXTURE_2D,Je,D,ce.width,ce.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,Se,Be,Q);y(b)&&b.mipmapsAutoUpdate===!0&&M(oe),Me.__version=ve.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pe(C,b,G){if(b.image.length!==6)return;const oe=Ze(C,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const ve=n.get(ne);if(ne.version!==ve.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);const Me=pt.getPrimaries(pt.workingColorSpace),Z=b.colorSpace===vi?null:pt.getPrimaries(b.colorSpace),Q=b.colorSpace===vi||Me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,D=[];for(let we=0;we<6;we++)!Se&&!Be?D[we]=v(b.image[we],!0,s.maxCubemapSize):D[we]=Be?b.image[we].image:b.image[we],D[we]=Oe(b,D[we]);const J=D[0],le=r.convert(b.format,b.colorSpace),xe=r.convert(b.type);let Ee=E(b.internalFormat,le,xe,b.normalized,b.colorSpace);const Te=b.isVideoTexture!==!0,Je=ve.__version===void 0||oe===!0,ce=ne.dataReady;let at=S(b,J);Xe(i.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(Ee=f(b.format===jn,b.type),Je)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,J.width,J.height,0,le,xe,null)}else if(Se){Te&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,J.width,J.height);for(let we=0;we<6;we++){Ge=D[we].mipmaps;for(let lt=0;lt<Ge.length;lt++){const kt=Ge[lt];b.format!==zn?le!==null?Te?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,kt.width,kt.height,le,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,kt.width,kt.height,0,kt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,kt.width,kt.height,le,xe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,kt.width,kt.height,0,le,xe,kt.data)}}}else{if(Ge=b.mipmaps,Te&&Je){Ge.length>0&&at++;const we=qe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,we.width,we.height)}for(let we=0;we<6;we++)if(Be){Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,D[we].width,D[we].height,le,xe,D[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,D[we].width,D[we].height,0,le,xe,D[we].data);for(let lt=0;lt<Ge.length;lt++){const En=Ge[lt].image[we].image;Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,En.width,En.height,le,xe,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,En.width,En.height,0,le,xe,En.data)}}else{Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le,xe,D[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,le,xe,D[we]);for(let lt=0;lt<Ge.length;lt++){const kt=Ge[lt];Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,le,xe,kt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,le,xe,kt.image[we])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function he(C,b,G,oe,ne,ve){const Me=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),Q=E(G.internalFormat,Me,Z,G.normalized,G.colorSpace),Se=n.get(b),Be=n.get(G);if(Be.__renderTarget=b,!Se.__hasExternalTextures){const D=Math.max(1,b.width>>ve),J=Math.max(1,b.height>>ve);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ve,Q,D,J,b.depth,0,Me,Z,null):t.texImage2D(ne,ve,Q,D,J,0,Me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ne,Be.__webglTexture,0,Ie(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ne,Be.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const oe=b.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,ve=f(b.stencilBuffer,ne),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;te(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),ve,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const oe=b.textures;for(let ne=0;ne<oe.length;ne++){const ve=oe[ne],Me=r.convert(ve.format,ve.colorSpace),Z=r.convert(ve.type),Q=E(ve.internalFormat,Me,Z,ve.normalized,ve.colorSpace);te(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(b),Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,b,G){const oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(b.depthTexture);ne.__renderTarget=b;const ve=oe?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),oe?_e(b.depthTexture,0):ge(b.depthTexture,0);const Me=ne.__webglTexture,Z=Ie(b),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Se=b.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===oi)te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else if(b.depthTexture.format===jn)te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){const b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=oe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Fe(b.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=i.createRenderbuffer(),We(b.__webglDepthbuffer[oe],C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),We(b.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,G){const oe=n.get(C);b!==void 0&&he(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(C)}function ae(C){const b=C.texture,G=n.get(C),oe=n.get(b);C.addEventListener("dispose",I),R(C);const ne=C.textures,ve=C.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=b.version,a.memory.textures++),ve){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Z=0,Q=ne.length;Z<Q;Z++){const Se=n.get(ne[Z]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&te(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ne.length;Z++){const Q=ne[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const Se=r.convert(Q.format,Q.colorSpace),Be=r.convert(Q.type),D=E(Q.internalFormat,Se,Be,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=Ie(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),We(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Z][Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else he(G.__webglFramebuffer[Z],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Z=0,Q=ne.length;Z<Q;Z++){const Se=ne[Z],Be=n.get(Se);let D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Be.__webglTexture),Xe(D,Se),he(G.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+Z,D,0),y(Se)&&M(D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),Xe(Z,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)he(G.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,Z,Q);else he(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Z,0);y(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function P(C){const b=C.textures;for(let G=0,oe=b.length;G<oe;G++){const ne=b[G];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const ve=w(C),Me=n.get(ne).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}const Ke=[];function Ce(C){if(C.samples>0){if(te(C)===!1){const b=C.textures,G=C.width,oe=C.height;let ne=i.COLOR_BUFFER_BIT;const ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),Z=b.length>1;if(Z)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,ne,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function te(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(C){const b=a.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Oe(C,b){const G=C.colorSpace,oe=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ra&&G!==vi&&(pt.getTransfer(G)===Et?(oe!==zn||ne!==_n)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",G)),b}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=O,this.getTextureUnits=ee,this.setTextureUnits=se,this.setTexture2D=ge,this.setTexture2DArray=Ne,this.setTexture3D=Ve,this.setTextureCube=_e,this.rebindTextures=ut,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=he,this.useMultisampledRTT=te,this.dispose=z}function jx(i,e){function t(n,s=vi){let r;const a=pt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===kd)return i.RGB;if(n===zn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===qr||n===Kr||n===Jr||n===Zr)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===bo||n===Eo||n===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Ao||n===Ro||n===Co||n===Po||n===na||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Ao)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Do||n===No||n===Uo||n===Oo||n===Fo||n===Bo||n===ko||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===$o||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Jo||n===ia||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class n_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fi({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i_ extends Bi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,x=null;const _=typeof XRWebGLBinding<"u",g=new n_,m={},v=t.getContextAttributes();let y=null,M=null;const w=[],E=[],f=new me;let S=null,R=null;const A=new Sn;A.viewport=new It;const N=new Sn;N.viewport=new It;const I=[A,N],L=new cp;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ge=w[q];return ge===void 0&&(ge=new Ia,w[q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(q){let ge=w[q];return ge===void 0&&(ge=new Ia,w[q]=ge),ge.getGripSpace()},this.getHand=function(q){let ge=w[q];return ge===void 0&&(ge=new Ia,w[q]=ge),ge.getHandSpace()};function $(q){const ge=E.indexOf(q.inputSource);if(ge===-1)return;const Ne=w[ge];Ne!==void 0&&(Ne.update(q.inputSource,q.frame,c||a),Ne.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let q=0;q<w.length;q++){const ge=E[q];ge!==null&&(E[q]=null,w[q].disconnect(ge))}k=null,z=null,g.reset();for(const q in m)delete m[q];if(e.setRenderTarget(y),p=null,h=null,u=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ve=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=v.stencil?jn:oi,Ve=v.stencil?ms:Gn);const ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Hn(h.textureWidth,h.textureHeight,{format:zn,type:_n,depthTexture:new gs(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Hn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let ge=0;ge<q.removed.length;ge++){const Ne=q.removed[ge],Ve=E.indexOf(Ne);Ve>=0&&(E[Ve]=null,w[Ve].disconnect(Ne))}for(let ge=0;ge<q.added.length;ge++){const Ne=q.added[ge];let Ve=E.indexOf(Ne);if(Ve===-1){for(let ie=0;ie<w.length;ie++)if(ie>=E.length){E.push(Ne),Ve=ie;break}else if(E[ie]===null){E[ie]=Ne,Ve=ie;break}if(Ve===-1)break}const _e=w[Ve];_e&&_e.connect(Ne)}}function F(q,ge){ge===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ge.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ge=q.near,Ne=q.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),L.near=N.near=A.near=ge,L.far=N.far=A.far=Ne,(k!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,z=L.far),L.layers.mask=q.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;const Ve=q.parent,_e=L.cameras;F(L,Ve);for(let ie=0;ie<_e.length;ie++)F(_e[ie],Ve);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),O(q,L,Ve)};function O(q,ge,Ne){Ne===null?q.matrix.copy(ge.matrixWorld):(q.matrix.copy(Ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(ge.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ge.projectionMatrix),q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(q){return m[q]};let ee=null;function se(q,ge){if(d=ge.getViewerPose(c||a),x=ge,d!==null){const Ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ve=!1;Ne.length!==L.cameras.length&&(L.cameras.length=0,Ve=!0);for(let Le=0;Le<Ne.length;Le++){const Xe=Ne[Le];let Ze=null;if(p!==null)Ze=p.getViewport(Xe);else{const fe=u.getViewSubImage(h,Xe);Ze=fe.viewport,Le===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let K=I[Le];K===void 0&&(K=new Sn,K.layers.enable(Le),K.viewport=new It,I[Le]=K),K.matrix.fromArray(Xe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Xe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Le===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ve===!0&&L.cameras.push(K)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Le=u.getDepthInformation(Ne[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<Ne.length;Le++){const Xe=Ne[Le].camera;if(Xe){let Ze=m[Xe];Ze||(Ze=new nu,m[Xe]=Ze);const K=u.getCameraImage(Xe);Ze.sourceTexture=K}}}}for(let Ne=0;Ne<w.length;Ne++){const Ve=E[Ne],_e=w[Ne];Ve!==null&&_e!==void 0&&_e.update(Ve,ge,c||a)}ee&&ee(q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),x=null}const Ue=new Su;Ue.setAnimationLoop(se),this.setAnimationLoop=function(q){ee=q},this.dispose=function(){}}}const s_=new Tt,Lu=new it;Lu.set(-1,0,0,0,1,0,0,0,1);function r_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,pu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,e,t,n){let s={},r={};function a(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(v,w);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const y=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,f=M.length;E<f;E++){const S=M[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)d(S[R],E,R,w);else d(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,M,w){if(h(v,y,M,w)===!0){const E=v.__offset,f=v.value;if(Array.isArray(f)){let S=0;for(let R=0;R<f.length;R++){const A=f[R],N=_(A,!0);u(A,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,w){const E=v.value,f=y+"_"+M;if(Array.isArray(E)){w[f]===void 0&&(w[f]=[]);const S=w[f];let R=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(R=!0);return R}return p(E,w,f)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function x(v){const y=v.uniforms;let M=0;const w=16;for(let f=0,S=y.length;f<S;f++){const R=Array.isArray(y[f])?y[f]:[y[f]];for(let A=0,N=R.length;A<N;A++){const I=R[A],L=Array.isArray(I.value)?I.value:[I.value],k=Array.isArray(y[f])||Array.isArray(I.value);let z=M;for(let H=0,X=L.length;H<X;H++){const F=L[H],O=_(F,k),ee=M%w,se=ee%O.boundary,Ue=ee+se;M+=se,Ue!==0&&w-Ue<O.storage&&(M+=w-Ue),H===0&&(z=M),M+=O.storage}const $=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new $((M-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function _(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fn=null;function l_(){return Fn===null&&(Fn=new jd(o_,16,16,Ui,Vn),Fn.name="DFG_LUT",Fn.minFilter=Ft,Fn.magFilter=Ft,Fn.wrapS=ti,Fn.wrapT=ti,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}class c_{constructor(e={}){const{canvas:t=Ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const _=p,g=new Set([pl,fl,hl]),m=new Set([_n,Gn,Ks,ms,cl,dl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,E=null;const f=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,I=null,L=null,k=null,z=null;this._outputColorSpace=Lt;let $=0,H=0,X=null,F=-1,O=null;const ee=new It,se=new It;let Ue=null;const q=new rt(0);let ge=0,Ne=t.width,Ve=t.height,_e=1,ie=null,ue=null;const Le=new It(0,0,Ne,Ve),Xe=new It(0,0,Ne,Ve);let Ze=!1;const K=new js,fe=new Ml;let de=!1,pe=!1;const he=new Tt,We=new U,Fe=new It,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function ae(){return X===null?_e:1}let P=n;function Ke(T,B){return t.getContext(T,B)}let Ce,Ie,te,bt,Oe,qe,C,b,G,oe,ne,ve,Me,Z,Q,Se,Be,D,J,le,xe,Ee,Te;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",we,!1),P===null){const B="webgl2";if(P=Ke(B,T),P===null)throw Ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",we,!1),mt("WebGLRenderer: "+T.message),T}function Je(){Ce=new hg(P),Ce.init(),xe=new jx(P,Ce),Ie=new tg(P,Ce,e,xe),te=new Zx(P,Ce),Ie.reversedDepthBuffer&&h&&te.buffers.depth.setReversed(!0),L=P.createFramebuffer(),k=P.createFramebuffer(),z=P.createFramebuffer(),bt=new mg(P),Oe=new Fx,qe=new Qx(P,Ce,te,Oe,Ie,xe,bt),C=new ug(A),b=new fp(P),Ee=new jm(P,b),G=new fg(P,b,bt,Ee),oe=new xg(P,G,b,Ee,bt),D=new gg(P,Ie,qe),Q=new ng(Oe),ne=new Ox(A,C,Ce,Ie,Ee,Q),ve=new r_(A,Oe),Me=new kx,Z=new Xx(Ce),Be=new Qm(A,C,te,oe,x,l),Se=new Jx(A,oe,Ie),Te=new a_(P,bt,Ie,te),J=new eg(P,Ce,bt),le=new pg(P,Ce,bt),bt.programs=ne.programs,A.capabilities=Ie,A.extensions=Ce,A.properties=Oe,A.renderLists=Me,A.shadowMap=Se,A.state=te,A.info=bt}_!==_n&&(R=new vg(_,t.width,t.height,o,s,r));const ce=new i_(A,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T===void 0||T===_e||(_e=T,this.setSize(Ne,Ve,!1))},this.getSize=function(T){return T.set(Ne,Ve)},this.setSize=function(T,B,Y=!0){if(ce.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=T,Ve=B,t.width=Math.floor(T*_e),t.height=Math.floor(B*_e),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Ne*_e,Ve*_e).floor()},this.setDrawingBufferSize=function(T,B,Y){Ne=T,Ve=B,_e=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===_n){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,B,Y,V){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,B,Y,V),te.viewport(ee.copy(Le).multiplyScalar(ae()).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,B,Y,V){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,B,Y,V),te.scissor(se.copy(Xe).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(T){te.setScissorTest(Ze=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let V=0;if(T){let W=!1;if(X!==null){const ye=X.texture.format;W=g.has(ye)}if(W){const ye=X.texture.type,ke=m.has(ye),be=Be.getClearColor(),Pe=Be.getClearAlpha(),$e=be.r,Qe=be.g,ft=be.b;ke?(v[0]=$e,v[1]=Qe,v[2]=ft,v[3]=Pe,P.clearBufferuiv(P.COLOR,0,v)):(y[0]=$e,y[1]=Qe,y[2]=ft,y[3]=Pe,P.clearBufferiv(P.COLOR,0,y))}else V|=P.COLOR_BUFFER_BIT}B&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",we,!1),R!==null&&R.dispose(),Be.dispose(),Me.dispose(),Z.dispose(),qe.dispose(),Oe.dispose(),C.dispose(),oe.dispose(),G.dispose(),Ee.dispose(),Te.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ul),ce.removeEventListener("sessionend",Ol),bi.stop()};function at(T){T.preventDefault(),oa("WebGLRenderer: Context Lost."),N=!0}function Ge(){oa("WebGLRenderer: Context Restored."),N=!1;const T=bt.autoReset,B=Se.enabled,Y=Se.autoUpdate,V=Se.needsUpdate,W=Se.type;Je(),bt.autoReset=T,Se.enabled=B,Se.autoUpdate=Y,Se.needsUpdate=V,Se.type=W}function we(T){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){const B=T.target;B.removeEventListener("dispose",lt),kt(B)}function kt(T){En(T),Oe.remove(T)}function En(T){const B=Oe.get(T).programs;B!==void 0&&(B.forEach(function(Y){ne.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,V,W,ye){B===null&&(B=ot);const ke=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=Yu(T,B,Y,V,W);te.setMaterial(V,ke);let Pe=Y.index,$e=1;if(V.wireframe===!0){if(Pe=G.getWireframeAttribute(Y),Pe===void 0)return;$e=2}const Qe=Y.drawRange,ft=Y.attributes.position;let He=Qe.start*$e,ht=(Qe.start+Qe.count)*$e;ye!==null&&(He=Math.max(He,ye.start*$e),ht=Math.min(ht,(ye.start+ye.count)*$e)),Pe!==null?(He=Math.max(He,0),ht=Math.min(ht,Pe.count)):ft!=null&&(He=Math.max(He,0),ht=Math.min(ht,ft.count));const Ut=ht-He;if(Ut<0||Ut===1/0)return;Ee.setup(W,V,be,Y,Pe);let Rt,At=J;if(Pe!==null&&(Rt=b.get(Pe),At=le,At.setIndex(Rt)),W.isMesh)V.wireframe===!0?(te.setLineWidth(V.wireframeLinewidth*ae()),At.setMode(P.LINES)):At.setMode(P.TRIANGLES);else if(W.isLine){let Jt=V.linewidth;Jt===void 0&&(Jt=1),te.setLineWidth(Jt*ae()),W.isLineSegments?At.setMode(P.LINES):W.isLineLoop?At.setMode(P.LINE_LOOP):At.setMode(P.LINE_STRIP)}else W.isPoints?At.setMode(P.POINTS):W.isSprite&&At.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Jt=W._multiDrawStarts,ze=W._multiDrawCounts,rn=W._multiDrawCount,St=Pe?b.get(Pe).bytesPerElement:1,Ei=Oe.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<rn;Zt++)Ei.setValue(P,"_gl_DrawID",Zt),At.render(Jt[Zt]/St,ze[Zt])}else if(W.isInstancedMesh)At.renderInstances(He,Ut,W.count);else if(Y.isInstancedBufferGeometry){const Jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ze=Math.min(Y.instanceCount,Jt);At.renderInstances(He,Ut,ze)}else At.render(He,Ut)};function Nl(T,B,Y,V){I!==null&&T.isNodeMaterial&&I.setObject(V,T),de===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===Mt&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,Es(T,B,V),T.side=Di,T.needsUpdate=!0,Es(T,B,V),T.side=Mt):Es(T,B,V)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),I!==null&&I.renderStart(T,B,Y),E=Z.get(Y),E.init(B),S.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),de===!0&&Q.setGlobalState(this.clippingPlanes,B),I!==null&&Se.render(E.state.shadowsArray,Y,B);const V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let ke=0;ke<ye.length;ke++){const be=ye[ke];Nl(be,Y,B,W),V.add(be)}else Nl(ye,Y,B,W),V.add(ye)}),E=S.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(T,B,Y=null){const V=this.compile(T,B,Y);return new Promise(W=>{function ye(){if(V.forEach(function(ke){const Pe=Oe.get(ke).currentProgram;(Pe===void 0||Pe.isReady())&&V.delete(ke)}),V.size===0){W(T);return}setTimeout(ye,10)}Ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ma=null;function Wu(T){Ma&&Ma(T)}function Ul(){bi.stop()}function Ol(){bi.start()}const bi=new Su;bi.setAnimationLoop(Wu),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){Ma=T,ce.setAnimationLoop(T),T===null?bi.stop():bi.start()},ce.addEventListener("sessionstart",Ul),ce.addEventListener("sessionend",Ol),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(T,B);const Y=ce.enabled===!0&&ce.isPresenting===!0,V=R!==null&&(X===null||Y)&&R.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,X),E=Z.get(T,S.length),E.init(B),E.state.textureUnits=qe.getTextureUnits(),S.push(E),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?fe.setFromArrayCamera(B):K.setFromProjectionMatrix(he,In,B.reversedDepth),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),w=Me.get(T,f.length),w.init(),f.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&ya(ke,B,-1/0,A.sortObjects)}ya(T,B,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ie,ue),ut=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ut&&Be.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(Se.render(W,T,B),de===!0&&Q.endShadows(),(V&&R.hasRenderPass())===!1){const ke=w.opaque,be=w.transmissive;if(E.setupLights(),B.isArrayCamera){const Pe=B.cameras;if(be.length>0)for(let $e=0,Qe=Pe.length;$e<Qe;$e++){const ft=Pe[$e];Bl(ke,be,T,ft)}ut&&Be.render(T);for(let $e=0,Qe=Pe.length;$e<Qe;$e++){const ft=Pe[$e];Fl(w,T,ft,ft.viewport)}}else be.length>0&&Bl(ke,be,T,B),ut&&Be.render(T),Fl(w,T,B)}X!==null&&H===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),V&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),Ee.resetDefaultState(),F=-1,O=null,S.pop(),S.length>0?(E=S[S.length-1],qe.setTextureUnits(E.state.textureUnits),de===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,I!==null&&I.renderEnd()};function ya(T,B,Y,V){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const ke=B.isArrayCamera?fe:K;if(!T.frustumCulled||T.intersectsFrustum(ke)){V&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);const be=oe.update(T),Pe=T.material;Pe.visible&&w.push(T,be,Pe,Y,Fe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const ke=B.isArrayCamera?fe:K;if(!T.frustumCulled||T.intersectsFrustum(ke)){const be=oe.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(Pe)){const $e=be.groups;for(let Qe=0,ft=$e.length;Qe<ft;Qe++){const He=$e[Qe],ht=Pe[He.materialIndex];ht&&ht.visible&&w.push(T,be,ht,Y,Fe.z,He,B)}}else Pe.visible&&w.push(T,be,Pe,Y,Fe.z,null,B)}}}const ye=T.children;for(let ke=0,be=ye.length;ke<be;ke++)ya(ye[ke],B,Y,V)}function Fl(T,B,Y,V){const{opaque:W,transmissive:ye,transparent:ke}=T;E.setupLightsView(Y),de===!0&&Q.setGlobalState(A.clippingPlanes,Y),V&&te.viewport(ee.copy(V)),W.length>0&&ar(W,B,Y),ye.length>0&&ar(ye,B,Y),ke.length>0&&ar(ke,B,Y),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Bl(T,B,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const He=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Hn(1,1,{generateMipmaps:!0,type:He?Vn:_n,minFilter:fn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[V.id],ke=V.viewport||ee;ye.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const be=A.getRenderTarget(),Pe=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(q),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),ut&&Be.render(Y);const Qe=A.toneMapping;A.toneMapping=si;const ft=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),de===!0&&Q.setGlobalState(A.clippingPlanes,V),ar(T,Y,V),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,Ut=B.length;ht<Ut;ht++){const Rt=B[ht],{object:At,geometry:Jt,material:ze,group:rn}=Rt;if(ze.side===Mt&&At.layers.test(V.layers)){const St=ze.side;ze.side=dn,ze.needsUpdate=!0,kl(At,Y,V,Jt,ze,rn),ze.side=St,ze.needsUpdate=!0,He=!0}}He===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}A.setRenderTarget(be,Pe,$e),A.setClearColor(q,ge),ft!==void 0&&(V.viewport=ft),A.toneMapping=Qe}function ar(T,B,Y){const V=B.isScene===!0?B.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){const ke=T[W],{object:be,geometry:Pe,group:$e}=ke;let Qe=ke.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),be.layers.test(Y.layers)&&kl(be,B,Y,Pe,Qe,$e)}}function kl(T,B,Y,V,W,ye){I!==null&&W.isNodeMaterial&&I.setObject(T,W),T.onBeforeRender(A,B,Y,V,W,ye),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,B,Y,V,T,ye),W.transparent===!0&&W.side===Mt&&W.forceSinglePass===!1?(W.side=dn,W.needsUpdate=!0,A.renderBufferDirect(Y,B,V,W,T,ye),W.side=Di,W.needsUpdate=!0,A.renderBufferDirect(Y,B,V,W,T,ye),W.side=Mt):A.renderBufferDirect(Y,B,V,W,T,ye),T.onAfterRender(A,B,Y,V,W,ye)}function zl(T){let B=0;for(const Y of T)Y.texture!==null&&B++;return B}function Es(T,B,Y){B.isScene!==!0&&(B=ot);const V=Oe.get(T),W=E.state.lights,ye=E.state.shadowsArray,ke=W.state.version,be=ne.getParameters(T,W.state,ye,B,Y,E.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(be);let $e=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",lt),$e=new Map,V.programs=$e,V.programVariants=new Map);let ft=$e.get(Pe);if(ft!==void 0){if(V.currentProgram===ft&&V.lightsStateVersion===ke)return Gl(T,be),ft}else be.uniforms=ne.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,Y,be),T.onBeforeCompile(be,A),ft=ne.acquireProgram(be,Pe),$e.set(Pe,ft),V.uniforms=be.uniforms;const He=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=Q.uniform),Gl(T,be),V.needsLights=qu(T),V.lightsStateVersion=ke,V.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.sunLights.value=W.state.sun,He.sunLightShadows.value=W.state.sunShadow,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.sunShadowMatrix.value=W.state.sunShadowMatrix,He.sunShadowCascade.value=W.state.sunShadowCascade,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=zl(E.state.lightProbeGridArray),V.currentProgram=ft,V.uniformsList=null,ft}function Xu(T,B,Y,V,W){const ye=Oe.get(T),ke=ye.currentProgram.id+","+V+","+W;let be=ye.programVariants.get(ke);return be===void 0?(be=Es(T,B,Y),ye.programVariants.set(ke,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),be}function Hl(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Qr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Gl(T,B){const Y=Oe.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Yu(T,B,Y,V,W){B.isScene!==!0&&(B=ot),qe.resetTextureUnits();const ye=B.fog,ke=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,be=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$e=C.get(V.envMap||ke,Pe),Qe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),He=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Ut=!!Y.morphAttributes.color;let Rt=si;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Jt=At!==void 0?At.length:0,ze=Oe.get(V),rn=E.state.lights;if(de===!0&&(pe===!0||T!==O)){const Ct=T===O&&V.id===F;Q.setState(V,T,Ct)}let St=!1,Ei=!1;V.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==rn.state.version||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==$e||V.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Q.numPlanes||ze.numIntersection!==Q.numIntersection)||ze.vertexAlphas!==Qe||ze.vertexTangents!==ft||ze.morphTargets!==He||ze.morphNormals!==ht||ze.morphColors!==Ut||ze.morphTargetsCount!==Jt||ze.numLightProbeGrids!==zl(E.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==be||ze.toneMapping!==Rt)&&(Ei=!0):(St=!0,ze.__version=V.version);let Zt=ze.currentProgram;(St===!0||Ei===!0)&&(Zt=Ei===!0?Xu(V,B,W,be,Rt):Es(V,B,W),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Zt,ze));let or=!1,fi=!1,Ti=!1;const gt=Zt.getUniforms(),$t=ze.uniforms;if(te.useProgram(Zt.program)&&(or=!0,fi=!0,Ti=!0),V.id!==F&&(F=V.id,fi=!0),or||O!==T){te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(P,"projectionMatrix",T.projectionMatrix),gt.setValue(P,"viewMatrix",T.matrixWorldInverse);const Wt=gt.map.cameraPosition;Wt!==void 0&&Wt.setValue(P,We.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,fi=!0,Ti=!0)}if(ze.needsLights&&(rn.state.sunShadowMap.length>0&&gt.setValue(P,"sunShadowMap",rn.state.sunShadowMap,qe),rn.state.directionalShadowMap.length>0&&gt.setValue(P,"directionalShadowMap",rn.state.directionalShadowMap,qe),rn.state.spotShadowMap.length>0&&gt.setValue(P,"spotShadowMap",rn.state.spotShadowMap,qe),rn.state.pointShadowMap.length>0&&gt.setValue(P,"pointShadowMap",rn.state.pointShadowMap,qe)),W.isSkinnedMesh){gt.setOptional(P,W,"bindMatrix"),gt.setOptional(P,W,"bindMatrixInverse");const Ct=W.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),gt.setValue(P,"boneTexture",Ct.boneTexture,qe))}W.isBatchedMesh&&(gt.setOptional(P,W,"batchingTexture"),gt.setValue(P,"batchingTexture",W._matricesTexture,qe),gt.setOptional(P,W,"batchingIdTexture"),gt.setValue(P,"batchingIdTexture",W._indirectTexture,qe),gt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(P,"batchingColorTexture",W._colorsTexture,qe));const Tn=Y.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&D.update(W,Y,Zt),(fi||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,gt.setValue(P,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=l_()),fi){if(gt.setValue(P,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&$u($t,Ti),ye&&V.fog===!0&&ve.refreshFogUniforms($t,ye),ve.refreshMaterialUniforms($t,V,_e,Ve,E.state.transmissionRenderTarget[T.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Ct=M;let Wt=0;for(const Nn of E.state.lightProbeGridArray)Nn.texture!==null&&(Ct.textures[Wt]=Nn.texture,Ct.min[Wt]=Nn.boundingBox.min,Ct.max[Wt]=Nn.boundingBox.max,Ct.resolution[Wt]=Nn.resolution,Ct.intensity[Wt]=Nn.intensity,Wt++);for(const Nn in Ct)Ct[Nn].length=Wt;$t.probesSH.value=Ct.textures,$t.probesMin.value=Ct.min,$t.probesMax.value=Ct.max,$t.probesResolution.value=Ct.resolution,$t.probesIntensity.value=Ct.intensity}Qr.upload(P,Hl(ze),$t,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qr.upload(P,Hl(ze),$t,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(P,"center",W.center),gt.setValue(P,"modelViewMatrix",W.modelViewMatrix),gt.setValue(P,"normalMatrix",W.normalMatrix),gt.setValue(P,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Ct=V.uniformsGroups;for(let Wt=0,Nn=Ct.length;Wt<Nn;Wt++){const Wl=Ct[Wt];Te.update(Wl,Zt),Te.bind(Wl,Zt)}}return Zt}function $u(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function qu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,B,Y){const V=Oe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=B,Oe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Y=Oe.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){X=T,$=B,H=Y;let V=null,W=!1,ye=!1;if(T){const be=Oe.get(T);if(be.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(P.FRAMEBUFFER,be.__webglFramebuffer),ee.copy(T.viewport),se.copy(T.scissor),Ue=T.scissorTest,te.viewport(ee),te.scissor(se),te.setScissorTest(Ue),F=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(be.__hasExternalTextures)qe.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Qe=T.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Oe.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);const $e=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[B])?V=$e[B][Y]:V=$e[B],W=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Y]:V=$e,ee.copy(T.viewport),se.copy(T.scissor),Ue=T.scissorTest}else ee.copy(Le).multiplyScalar(_e).round(),se.copy(Xe).multiplyScalar(_e).round(),Ue=Ze;if(Y!==0&&(V=L),te.bindFramebuffer(P.FRAMEBUFFER,V)&&te.drawBuffers(T,V),te.viewport(ee),te.scissor(se),te.setScissorTest(Ue),W){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Y)}else if(ye){const be=B;for(let Pe=0;Pe<T.textures.length;Pe++){const $e=Oe.get(T.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,$e.__webglTexture,Y,be)}}else if(T!==null&&Y!==0){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,Y)}F=-1};function Vl(T){const B=Oe.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Ie.textureFormatReadable(T.format),B.__typeReadable=Ie.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,V,W,ye,ke,be=0){if(!(T&&T.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){const $e=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);try{const Qe=T.textures[be],ft=Qe.format,He=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=Vl(Qe);if(ht.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-V&&Y>=0&&Y<=T.height-W&&P.readPixels(B,Y,V,W,xe.convert(ft),xe.convert(He),ye)}finally{te.bindFramebuffer(P.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,V,W,ye,ke,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=T.width-V&&Y>=0&&Y<=T.height-W){const $e=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);const Qe=T.textures[be],ft=Qe.format,He=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=Vl(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.bufferData(P.PIXEL_PACK_BUFFER,ye.byteLength,P.STREAM_READ),P.readPixels(B,Y,V,W,xe.convert(ft),xe.convert(He),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(P.READ_FRAMEBUFFER,$e);const Rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Rh(P,Rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ye),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ut),P.deleteSync(Rt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){const V=Math.pow(2,-Y),W=Math.floor(T.image.width*V),ye=Math.floor(T.image.height*V),ke=B!==null?B.x:0,be=B!==null?B.y:0;qe.setTexture2D(T,0),te.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,ke,be,W,ye),te.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,V=null,W=0,ye=0){let ke,be,Pe,$e,Qe,ft,He,ht,Ut;const Rt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Y!==null)ke=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,$e=Y.min.x,Qe=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{const gt=Math.pow(2,-W);ke=Math.floor(T.width*gt),be=Math.floor(T.height*gt),T.isDataArrayTexture?Pe=Rt.depth:T.isData3DTexture?Pe=Math.floor(Rt.depth*gt):Pe=1,$e=0,Qe=0,ft=0}V!==null?(He=V.x,ht=V.y,Ut=V.z):(He=0,ht=0,Ut=0);const At=xe.convert(B.format),Jt=xe.convert(B.type);let ze;B.isData3DTexture?(qe.setTexture3D(B,0),ze=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),ze=P.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),ze=P.TEXTURE_2D),te.activeTexture(P.TEXTURE0),te.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),te.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),te.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const rn=te.getParameter(P.UNPACK_ROW_LENGTH),St=te.getParameter(P.UNPACK_IMAGE_HEIGHT),Ei=te.getParameter(P.UNPACK_SKIP_PIXELS),Zt=te.getParameter(P.UNPACK_SKIP_ROWS),or=te.getParameter(P.UNPACK_SKIP_IMAGES);te.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),te.pixelStorei(P.UNPACK_SKIP_PIXELS,$e),te.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),te.pixelStorei(P.UNPACK_SKIP_IMAGES,ft);const fi=T.isDataArrayTexture||T.isData3DTexture,Ti=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const gt=Oe.get(T),$t=Oe.get(B),Tn=Oe.get(gt.__renderTarget),Ct=Oe.get($t.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,Tn.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Wt=0;Wt<Pe;Wt++)fi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,W,ft+Wt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,ye,Ut+Wt)),P.blitFramebuffer($e,Qe,$e+ke,Qe+be,He,ht,He+ke,ht+be,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Oe.has(T)){const gt=Oe.get(T),$t=Oe.get(B);te.bindFramebuffer(P.READ_FRAMEBUFFER,k),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let Tn=0;Tn<Pe;Tn++)fi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,W,ft+Tn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gt.__webglTexture,W),Ti?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$t.__webglTexture,ye,Ut+Tn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$t.__webglTexture,ye),W!==0?P.blitFramebuffer($e,Qe,$e+ke,Qe+be,He,ht,He+ke,ht+be,P.COLOR_BUFFER_BIT,P.NEAREST):Ti?P.copyTexSubImage3D(ze,ye,He,ht,Ut+Tn,$e,Qe,ke,be):P.copyTexSubImage2D(ze,ye,He,ht,$e,Qe,ke,be);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ti?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(ze,ye,He,ht,Ut,ke,be,Pe,At,Jt,Rt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(ze,ye,He,ht,Ut,Rt.width,Rt.height,Pe,At,Rt.data):P.texSubImage3D(ze,ye,He,ht,Ut,ke,be,Pe,At,Jt,Rt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ye,He,ht,ke,be,At,Jt,Rt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ye,He,ht,Rt.width,Rt.height,At,Rt.data):P.texSubImage2D(P.TEXTURE_2D,ye,He,ht,ke,be,At,Jt,Rt);te.pixelStorei(P.UNPACK_ROW_LENGTH,rn),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Ei),te.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),te.pixelStorei(P.UNPACK_SKIP_IMAGES,or),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(ze),te.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){$=0,H=0,X=null,te.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class d_ extends $d{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new xt;e.deleteAttribute("uv");const t=new et({side:dn}),n=new et,s=new _u(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new j(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ii(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new j(e,rs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new j(e,rs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new j(e,rs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new j(e,rs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new j(e,rs(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const p=new j(e,rs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function rs(i){return new jf({color:0,emissive:16777215,emissiveIntensity:i})}const u_=JSON.parse(`[{"id":"vv_001","type":"lifestyle","text":"Become a Highly-Respected Doctor","points":25},{"id":"vv_002","type":"lifestyle","text":"Create Cutting-Edge Software","points":20},{"id":"vv_003","type":"lifestyle","text":"Become an Inspirational Teacher","points":25},{"id":"vv_004","type":"lifestyle","text":"Design Architectural Masterpieces","points":20},{"id":"vv_005","type":"lifestyle","text":"Join the Thriving Gig Economy","points":10},{"id":"vv_006","type":"lifestyle","text":"Build a Profitable Online Business","points":15},{"id":"vv_007","type":"lifestyle","text":"Create Innovative Mobile Apps","points":20},{"id":"vv_008","type":"lifestyle","text":"Develop and Sell Engaging Online Courses","points":20},{"id":"vv_009","type":"lifestyle","text":"Write a Best-Selling Novel or Memoir","points":15},{"id":"vv_010","type":"lifestyle","text":"Launch a Popular Podcast","points":15},{"id":"vv_011","type":"lifestyle","text":"Master Homebrewing and Share Your Craft","points":10},{"id":"vv_012","type":"lifestyle","text":"Become a Talented Amateur Photographer","points":10},{"id":"vv_013","type":"lifestyle","text":"Teach and Perform Salsa Dancing","points":10},{"id":"vv_014","type":"lifestyle","text":"Create and Sell Urban Gardening Kits","points":15},{"id":"vv_015","type":"lifestyle","text":"Design and Market Unique Board Games","points":15},{"id":"vv_016","type":"lifestyle","text":"Learn Calligraphy and Sell Custom Artwork","points":10},{"id":"vv_017","type":"lifestyle","text":"Become a Skilled Chef and Sell Recipe Books","points":15},{"id":"vv_018","type":"lifestyle","text":"Travel, Blog, and Sell Travel Guides","points":15},{"id":"vv_019","type":"lifestyle","text":"Restore and Sell Vintage Cars","points":10},{"id":"vv_020","type":"lifestyle","text":"Teach and Sell Scuba Diving Experiences","points":10},{"id":"vv_021","type":"lifestyle","text":"Own and Operate a Luxury Vineyard","points":10},{"id":"vv_022","type":"lifestyle","text":"Explore the World on a Private Yacht","points":10},{"id":"vv_023","type":"lifestyle","text":"Invest in and Restore Historic Properties","points":20},{"id":"vv_024","type":"lifestyle","text":"Establish a High-end Art Gallery and Collection","points":15},{"id":"vv_025","type":"lifestyle","text":"Host Exclusive Charity Galas and Events","points":20},{"id":"vv_026","type":"lifestyle","text":"Enjoy a World Tour of Prestigious Golf Courses","points":10},{"id":"vv_027","type":"lifestyle","text":"Indulge in Gourmet Culinary Tours Around the Globe","points":10},{"id":"vv_028","type":"lifestyle","text":"Start a Creative Writing Circle and Share Stories","points":10},{"id":"vv_029","type":"lifestyle","text":"Engage in Daily Meditation and Mindfulness Practices","points":10},{"id":"vv_030","type":"lifestyle","text":"Explore Hiking Trails and Discover Nature's Beauty","points":10},{"id":"vv_031","type":"lifestyle","text":"Join a Local Community Service Group and Volunteer","points":15},{"id":"vv_032","type":"lifestyle","text":"Learn and Practice Origami with Recycled Paper","points":10},{"id":"vv_033","type":"lifestyle","text":"Attend Exclusive Film Premieres and Red Carpet Events","points":10},{"id":"vv_034","type":"lifestyle","text":"Embark on a Luxury African Safari Adventure","points":10},{"id":"vv_035","type":"lifestyle","text":"Learn to Fly a Private Plane","points":10},{"id":"vv_036","type":"lifestyle","text":"Enjoy Private Ski Chalet Getaways in Exclusive Resorts","points":10},{"id":"vv_037","type":"lifestyle","text":"Become a Professional Meme Creator","points":5},{"id":"vv_038","type":"lifestyle","text":"Open an Art Gallery for Paintings by Animals","points":5},{"id":"vv_039","type":"lifestyle","text":"Start a Disco Dance Club for Robots","points":5},{"id":"vv_040","type":"lifestyle","text":"Launch a Detective Agency for Lost Socks","points":5},{"id":"vv_041","type":"lifestyle","text":"Participate in Illegal Street Racing","points":-15},{"id":"vv_042","type":"lifestyle","text":"Quit Your Job to Become a Full-Time Conspiracy Theorist","points":-20},{"id":"vv_043","type":"lifestyle","text":"Start a Collection of Exotic, Venomous Pets","points":-10},{"id":"vv_044","type":"lifestyle","text":"Putting Your Entire Fortune in a Shady Cryptocurrency","points":-20},{"id":"vv_045","type":"lifestyle","text":"Attempt to Break World Records for Unhealthy Food Consumption","points":-10},{"id":"vv_046","type":"lifestyle","text":"Pursue a Career as a Professional Couch Potato","points":-15},{"id":"vv_047","type":"lifestyle","text":"Being a Self-Proclaimed Vampire Hunter","points":-15},{"id":"vv_048","type":"lifestyle","text":"Doing World Tours of Haunted Dollhouses","points":-20},{"id":"vv_049","type":"lifestyle","text":"Having a Collection of Over 10,000 Socks with Faces","points":-10},{"id":"vv_050","type":"lifestyle","text":"Training a Team of Squirrels to Become Your Personal Assistants","points":-15},{"id":"vv_051","type":"lifestyle","text":"Investing Your Life Savings in Inflatable Bouncy Castles","points":-20},{"id":"vv_052","type":"lifestyle","text":"Attempting to Set a World Record for Most Expired Food Consumed","points":-10},{"id":"vv_053","type":"lifestyle","text":"Organizing Spontaneous Karaoke Flash Mobs at Random Public Spaces","points":-15},{"id":"vv_054","type":"vice","text":"Procrastinate Like There's No Tomorrow","points":-20},{"id":"vv_055","type":"vice","text":"Get Involved in High-stakes Gambling","points":-20},{"id":"vv_056","type":"vice","text":"Gossip Like You're a Tabloid Reporter","points":-20},{"id":"vv_057","type":"vice","text":"Neglect Personal Relationships Like a Hermit","points":-20},{"id":"vv_058","type":"vice","text":"Spend Money Like It's Going Out of Style","points":-20},{"id":"vv_059","type":"vice","text":"Work So Much You Forget Your Own Name","points":-10},{"id":"vv_060","type":"vice","text":"Take on So Many Projects, You Need a Project Manager for Your Life","points":-10},{"id":"vv_061","type":"vice","text":"Be So Competitive, You'd Race Your Own Shadow","points":-10},{"id":"vv_062","type":"vice","text":"Obsess Over Social Media Like a Digital Sherlock Holmes","points":-10},{"id":"vv_063","type":"vice","text":"Develop an Unhealthy Obsession with Garden Gnomes","points":-10},{"id":"vv_064","type":"vice","text":"Start a Spontaneous Dance Party Everywhere You Go","points":-10},{"id":"vv_065","type":"vice","text":"Attempt to Pet Every Squirrel You See","points":-10},{"id":"vv_066","type":"vice","text":"Dress Like a Superhero and Fight Imaginary Villains in Public","points":-10},{"id":"vv_067","type":"vice","text":"Become a Mime and Trap Yourself in an Invisible Box","points":-10},{"id":"vv_068","type":"vice","text":"Pretend to Be a Time Traveler and Give Ridiculous Predictions","points":-10},{"id":"vv_069","type":"vice","text":"Collect Bottle Caps, But Only from 1998","points":-5},{"id":"vv_070","type":"vice","text":"Insist on Communicating Exclusively Through Limericks","points":-5},{"id":"vv_071","type":"vice","text":"Become a Diehard Fan of an Obscure Sport","points":-5},{"id":"vv_072","type":"vice","text":"Sing Karaoke in the Middle of the Grocery Store","points":-5},{"id":"vv_073","type":"vice","text":"Obsess Over Elvish Language and Insist on Speaking It Exclusively","points":-5},{"id":"vv_074","type":"vice","text":"Napping as a Competitive Sport","points":-10},{"id":"vv_075","type":"vice","text":"Developing an Unhealthy Obsession with Cat Memes","points":-5},{"id":"vv_076","type":"vice","text":"Becoming a Professional Whistler in a Quiet Library","points":-15},{"id":"vv_077","type":"vice","text":"Collecting Every Edition of the Same Self-help Book","points":-10},{"id":"vv_078","type":"vice","text":"Hiding Dozens of Rubber Ducks in Public Fountains","points":-5},{"id":"vv_079","type":"fortune","text":"Inherit a Fortune From a Relative","points":30},{"id":"vv_080","type":"fortune","text":"Win the Lottery","points":30},{"id":"vv_081","type":"fortune","text":"Find a Rare Collectible Worth a Small Fortune","points":20},{"id":"vv_082","type":"fortune","text":"Get Promoted at Work","points":10},{"id":"vv_083","type":"fortune","text":"Land a High-paying Job","points":10},{"id":"vv_084","type":"fortune","text":"Invest in a Booming Business","points":10},{"id":"vv_085","type":"fortune","text":"Receive a Generous Gift from a Friend","points":10},{"id":"vv_086","type":"fortune","text":"Go on a Luxury Vacation Courtesy of a Sweepstakes Win","points":5},{"id":"vv_087","type":"fortune","text":"Find a $100 Bill on the Street","points":5},{"id":"vv_088","type":"fortune","text":"Get a Scholarship for an Educational Program","points":5},{"id":"vv_089","type":"fortune","text":"Discover a Hidden Talent","points":10},{"id":"vv_090","type":"fortune","text":"Receive a Lucrative Freelance Gig","points":10},{"id":"vv_091","type":"fortune","text":"Create a Viral Social Media Post","points":5},{"id":"vv_092","type":"fortune","text":"Win a Valuable Prize in a Contest","points":5},{"id":"vv_093","type":"fortune","text":"Find a Long-lost Valuable Heirloom","points":25},{"id":"vv_094","type":"badbreak","text":"Your Car Was Stolen","points":-10},{"id":"vv_095","type":"badbreak","text":"Unexpectedly Owe Back Taxes","points":-10},{"id":"vv_096","type":"badbreak","text":"You Cracked Your Smartphone Screen","points":-5},{"id":"vv_097","type":"badbreak","text":"Had Minor Fender Bender","points":-10},{"id":"vv_098","type":"badbreak","text":"Lost an Important Document","points":-5},{"id":"vv_099","type":"badbreak","text":"Bitten by an Exotic Spider","points":-10},{"id":"vv_100","type":"badbreak","text":"Fell into a Manhole","points":-10},{"id":"vv_101","type":"badbreak","text":"Accidentally Deleted Important Files","points":-5},{"id":"vv_102","type":"badbreak","text":"Locked Out of Your House","points":-5},{"id":"vv_103","type":"badbreak","text":"Spilled Coffee on Your Digital Device","points":-5},{"id":"vv_104","type":"badbreak","text":"Got Lost in a New City","points":-5},{"id":"vv_105","type":"badbreak","text":"Accidentally Dyed Hair Green","points":-5},{"id":"vv_106","type":"badbreak","text":"Lost Your Wedding Ring","points":-10},{"id":"vv_107","type":"badbreak","text":"Forgotten Anniversary","points":-5},{"id":"vv_108","type":"badbreak","text":"Stubbed Your Toe on a Solid Oak Table","points":-5},{"id":"vv_109","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_110","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_111","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_112","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_113","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_114","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_115","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_116","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_117","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0},{"id":"vv_118","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0}]`),h_=[{id:"d1_001",type:"vice",text:"Procrastinate Like There's No Tomorrow",points:-20},{id:"d1_002",type:"vice",text:"Spend Money Like It's Going Out of Style",points:-20},{id:"d1_003",type:"vice",text:"Work So Much That You Sleep Under Your Desk",points:-20},{id:"d1_004",type:"vice",text:"Be So Competitive, You'd Race Your Own Shadow",points:-10},{id:"d1_005",type:"vice",text:"Game So Much That You Treat Real People Like NPCs (Game Characters)",points:-10},{id:"d1_006",type:"vice",text:"You Howl Obscure Karaoke Songs Every Ten Minutes",points:-10},{id:"d1_007",type:"vice",text:"You Attempt to Pet Every Squirrel That You See",points:-10},{id:"d1_008",type:"vice",text:"Dress Like a Superhero and Fight Imaginary Villains in Public",points:-10},{id:"d1_009",type:"vice",text:"Pretend to Be a Time Traveler and Give Ridiculous Predictions",points:-10},{id:"d1_010",type:"vice",text:"You Wish That Napping Was A Competitive Sport",points:-10},{id:"d1_011",type:"badbreak",text:"Your Car Was Stolen",points:-10},{id:"d1_012",type:"badbreak",text:"Unexpectedly Owe Back Taxes",points:-10},{id:"d1_013",type:"badbreak",text:"You Cracked Your Smartphone Screen",points:-5},{id:"d1_014",type:"badbreak",text:"Had Minor Fender Bender",points:-10},{id:"d1_015",type:"badbreak",text:"Lost An Important Document",points:-5},{id:"d1_016",type:"badbreak",text:"You Lost Your Keys",points:-5},{id:"d1_017",type:"badbreak",text:"Spilled Coffee On Your Digital Device",points:-5},{id:"d1_018",type:"badbreak",text:"Stubbed Your Toe",points:-5},{id:"d1_019",type:"fortune",text:"Receive An Inheritance From A Distant Relative",points:25},{id:"d1_020",type:"fortune",text:"Win The Lottery",points:25},{id:"d1_021",type:"fortune",text:"Go on a Luxury Vacation Courtesy of a Sweepstakes Win",points:15},{id:"d1_022",type:"fortune",text:"You Become A Local Celebrity",points:15},{id:"d1_023",type:"fortune",text:"Receive Multiple Scholarships For An Educational Program",points:15},{id:"d1_024",type:"fortune",text:"Land A High-Paying Job",points:15},{id:"d1_025",type:"fortune",text:"Invest In A Booming Business",points:15},{id:"d1_026",type:"fortune",text:"Receive A Generous Gift From Your Best Friend",points:5},{id:"d1_027",type:"fortune",text:"Discover A Hidden Talent",points:5},{id:"d1_028",type:"fortune",text:"Start A Lucrative Side Hustle",points:5},{id:"d1_029",type:"lifestyle",text:"You Host Charity Galas For Non-Profit Organizations",points:25},{id:"d1_030",type:"lifestyle",text:"Become A World Renown Artist",points:25},{id:"d1_031",type:"lifestyle",text:"Become A Highly-Respected Doctor",points:25},{id:"d1_032",type:"lifestyle",text:"Create Cutting-Edge Software",points:20},{id:"d1_033",type:"lifestyle",text:"Design Architectural Masterpieces",points:20},{id:"d1_034",type:"lifestyle",text:"Become A Popular Content Creator",points:20},{id:"d1_035",type:"lifestyle",text:"Write A Best-Selling Novel Or Memoir",points:15},{id:"d1_036",type:"lifestyle",text:"Launch A Popular Podcast",points:15},{id:"d1_037",type:"lifestyle",text:"Travel The World And Share Your Experiences",points:10},{id:"d1_038",type:"lifestyle",text:"Create And Sell Urban Gardening Kits",points:15},{id:"d1_039",type:"lifestyle",text:"Design And Market Unique Board Games",points:15},{id:"d1_040",type:"lifestyle",text:"Explore The Seven Seas On A Private Yacht",points:10},{id:"d1_041",type:"lifestyle",text:"Master Homebrewing And Share Your Craft",points:10},{id:"d1_042",type:"lifestyle",text:"Restore And Sell Vintage Cars",points:10},{id:"d1_043",type:"lifestyle",text:"Teach And Sell Scuba Diving Experiences",points:10},{id:"d1_044",type:"lifestyle",text:"Learn Calligraphy And Sell Custom Artwork",points:10},{id:"d1_045",type:"lifestyle",text:"Become A Talented Amateur Photographer",points:10},{id:"d1_046",type:"lifestyle",text:"Indulge In Gourmet Culinary Tours Around The Globe",points:10},{id:"d1_047",type:"lifestyle",text:"Quit Your Job To Become A Full-Time Conspiracy Theorist",points:-20},{id:"d1_048",type:"lifestyle",text:"Launch a Detective Agency for Lost Socks",points:10},{id:"d1_049",type:"lifestyle",text:"Doing World Tours Of Haunted Dollhouses",points:-20},{id:"d1_050",type:"lifestyle",text:"Participate In Illegal Street Racing",points:-15},{id:"d1_051",type:"lifestyle",text:"Pursue A Career As A Professional Couch Potato",points:-15},{id:"d1_052",type:"lifestyle",text:"Start A Collection Of Bizzare And Venomous Pets",points:-10},{id:"d1_053",type:"lifestyle",text:"Set a World Record for Most Expired Food Consumed",points:-15},{id:"d1_054",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_055",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_056",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_057",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_058",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0}],f_=["fortune","vice","badbreak","lifestyle","action"],rd={master:u_,deck1:h_,callCycle:f_},p_=new mu,us={},to=new Map,m_={fortune:"./assets/templates/fortune_blank_clean.png",vice:"./assets/templates/vice_blank_clean.png",vice_n10:"./assets/templates/vice_n10_clean.png",badbreak:"./assets/templates/badbreak_blank_clean.png",life_p25:"./assets/templates/lifestyle_p25_clean.png",life_p20:"./assets/templates/lifestyle_p20_clean.png",life_p10:"./assets/templates/lifestyle_p10_clean.png",life_n10:"./assets/templates/lifestyle_n10_clean.png",life_n15:"./assets/templates/lifestyle_n15_clean.png",wild_trade:"./assets/templates/wild_trade.png",wild_hijack:"./assets/templates/wild_hijack.png",wild_pass:"./assets/templates/wild_pass.png",wild_virtue:"./assets/templates/wild_virtue.png",wild_bury:"./assets/templates/wild_bury.png",back:"./assets/templates/docx_image3.png"};function g_(){return Promise.all(Object.entries(m_).map(([i,e])=>new Promise(t=>{p_.load(e,n=>{n.colorSpace=Lt,us[i]=n.image,t()},void 0,()=>t())})))}function x_(i){return i>=25?"life_p25":i>=18?"life_p20":i>=5?"life_p10":i>=-12?"life_n10":"life_n15"}function __(i=""){const e=i.toLowerCase();return e.includes("swap")?"wild_trade":e.includes("hijack")?"wild_hijack":e.includes("pass")?"wild_pass":e.includes("virtue")?"wild_virtue":e.includes("bury")?"wild_bury":"wild_trade"}function ad(i,e,t){const n=document.createElement("canvas");n.width=1,n.height=1;const s=n.getContext("2d");s.drawImage(i,Math.floor(e),Math.floor(t),1,1,0,0,1,1);const r=s.getImageData(0,0,1,1).data;return`rgb(${r[0]},${r[1]},${r[2]})`}function Iu(i,e,t,n,s,r,a){const o=e.toUpperCase().split(/\s+/),l=[];let c="";for(const d of o){const u=c?`${c} ${d}`:d;i.measureText(u).width>t&&c?(l.push(c),c=d):c=u}if(c&&l.push(c),l.length>n){const d=l.slice(0,n);let u=d[n-1];for(;i.measureText(u+"…").width>t&&u.length>4;)u=u.slice(0,-1);d[n-1]=u+"…",l.length=0,l.push(...d)}l.forEach((d,u)=>i.fillText(d,a,s+u*r))}function Du(i,e,t,n,s,r="#253b3a"){const[a,o,l,c]=s;i.save(),i.font=`900 ${Math.round(e*.082)}px 'Trebuchet MS', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=e*.01,i.strokeStyle=r,i.strokeText(n,a+l/2,o+c/2),i.fillStyle="#f7e8c8",i.fillText(n,a+l/2,o+c/2),i.restore()}function v_(i){const e=us.fortune;if(!e)return null;const t=e.width,n=e.height,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.drawImage(e,0,0);const a=ad(e,t*.5,n*.53),o=ad(e,t*.2,n*.1);r.fillStyle=a,r.fillRect(t*.14,n*.54,t*.72,n*.2);for(let c=0;c<500;c++)r.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,r.fillRect(t*.14+Math.random()*t*.72,n*.54+Math.random()*n*.2,3,3);r.fillStyle=o,r.fillRect(t*.05,n*.055,t*.38,n*.115);const l=`${i.points>=0?"+":""}${i.points} pts`;return Du(r,t,n,l,[t*.05,n*.055,t*.38,n*.115]),r.fillStyle="#1b2222",r.font=`800 ${Math.round(t*.052)}px 'Trebuchet MS', sans-serif`,r.textAlign="center",Iu(r,i.text,t*.66,4,n*.6,n*.05,t/2),s}function S_(i){if(i.type==="action"){const u=__(i.text);if(us[u])return us[u]}let e="fortune";i.type==="lifestyle"?e=x_(i.points):i.type==="vice"?e=i.points>=-10?"vice_n10":"vice":i.type==="badbreak"&&(e="badbreak");const t=us[e]||us.fortune;if(!t)return v_(i);const n=t.width,s=t.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(t,0,0);let o,l,c;i.type==="fortune"||i.type==="badbreak"?(o=[n*.04,s*.05,n*.4,s*.13],l=[s*.6,s*.052],c="#1b2222"):i.type==="lifestyle"?(o=[n*.26,s*.85,n*.48,s*.105],l=[s*.6,s*.054],c="#1b2222"):(o=[n*.54,s*.855,n*.42,s*.115],l=[s*.6,s*.054],c="#f7f3ea");const d=`${i.points>=0?"+":""}${i.points} pts`;return Du(a,n,s,d,o,i.type==="vice"?"#1b2222":"#253b3a"),a.fillStyle=c,a.font=`800 ${Math.round(n*.052)}px 'Trebuchet MS', sans-serif`,a.textAlign="center",Iu(a,i.text,n*.68,4,l[0],l[1],n/2),r}function Nu(i){if(to.has(i.id))return to.get(i.id);const e=S_(i);let t;return e instanceof HTMLCanvasElement?t=new ui(e):(t=new Kt(e),t.needsUpdate=!0),t.colorSpace=Lt,t.minFilter=fn,t.magFilter=Ft,t.anisotropy=16,t.needsUpdate=!0,to.set(i.id,t),t}function M_(i){const e=Nu(i);return e.image instanceof HTMLCanvasElement?e.image.toDataURL("image/jpeg",.86):e.image.src}const no=new Map;function y_(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new ui(n);return s.colorSpace=Lt,s.minFilter=fn,s.magFilter=Ft,s.generateMipmaps=!0,s.anisotropy=16,s.needsUpdate=!0,s}function hi(i,e,t,n){return no.has(i)||no.set(i,y_(e,t,n)),no.get(i)}function rr(i="#f0e2c6",e="#d8c8a6",t="#c4b392"){return hi("tile_"+i+e,512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);const a=4,o=s/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){n.fillStyle=(c+l)%2?i:e,n.fillRect(c*o+3,l*o+3,o-6,o-6);for(let d=0;d<60;d++)n.fillStyle=`rgba(90,70,40,${Math.random()*.04})`,n.fillRect(c*o+4+Math.random()*(o-8),l*o+4+Math.random()*(o-8),2,2)}})}const od=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function vs(i,e="#253b3a",t="#f3e7d0",n=2048,s=384,r=108){const a=od(e),o=od(t);return hi("chalk_"+i+a+o,n,s,(l,c,d)=>{l.fillStyle=a,l.fillRect(0,0,c,d);for(let m=0;m<800;m++)l.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,l.fillRect(Math.random()*c,Math.random()*d,2,2);for(let m=0;m<8;m++)l.fillStyle=`rgba(255,255,255,${.006+Math.random()*.012})`,l.beginPath(),l.ellipse(Math.random()*c,Math.random()*d,50+Math.random()*120,14,Math.random(),0,Math.PI*2),l.fill();let u=r;for(l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;l.measureText(i).width>c-90&&u>22;)u-=3,l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;const h=i.split(/\s+/),p=h.map(m=>l.measureText(m).width),x=p.reduce((m,v)=>m+v,0)+(h.length-1)*u*.26;let _=c/2-x/2;l.textAlign="center",l.textBaseline="middle",h.forEach((m,v)=>{l.save(),l.translate(_+p[v]/2,d/2+(Math.random()-.5)*u*.12),l.rotate((Math.random()-.5)*.09),l.lineWidth=Math.max(3,u*.1),l.lineJoin="round",l.strokeStyle=o,l.strokeText(m,0,0),l.fillStyle=o,l.fillText(m,0,0),l.restore(),_+=p[v]+u*.26}),l.strokeStyle="#f4cd68",l.lineWidth=6,l.lineCap="round",l.beginPath();const g=d*.78;l.moveTo(c*.18,g);for(let m=c*.18;m<=c*.82;m+=24)l.lineTo(m,g+Math.sin(m*.045)*4);l.stroke()})}function b_(i,e,t,n,s="stars"){return hi("cereal_"+i,512,640,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=n,r.fillRect(0,0,a,110),r.strokeStyle="#253b3a",r.lineWidth=10,r.strokeRect(6,6,a-12,o-12),r.fillStyle="#f3e7d0",r.fillRect(0,100,a,12),r.fillRect(0,o-40,a,12),r.save(),r.fillStyle="#ead9b8",r.strokeStyle="#253b3a",r.lineWidth=5;for(let c=0;c<11;c++){const d=60+Math.random()*(a-120),u=160+Math.random()*(o-260),h=10+Math.random()*16;if(s==="o")r.beginPath(),r.arc(d,u,h,0,Math.PI*2),r.stroke();else if(s==="wedges")r.beginPath(),r.moveTo(d-h,u+h),r.lineTo(d+h,u+h),r.lineTo(d,u-h),r.closePath(),r.fill(),r.stroke();else{r.beginPath();for(let p=0;p<10;p++){const x=p*Math.PI/5,_=p%2?h*.45:h;p?r.lineTo(d+Math.cos(x)*_,u+Math.sin(x)*_):r.moveTo(d+Math.cos(x)*_,u+Math.sin(x)*_)}r.closePath(),r.fill(),r.stroke()}}r.restore(),r.textAlign="center",r.fillStyle="#f7e8c8",r.strokeStyle="#253b3a",r.lineWidth=8;let l=74;for(r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.measureText(i).width>a-40&&l>30;)l-=3,r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.strokeText(i,a/2,78),r.fillText(i,a/2,78),r.fillStyle="#253b3a",r.beginPath(),r.moveTo(a*.22,o*.63),r.quadraticCurveTo(a*.5,o*.78,a*.78,o*.63),r.lineTo(a*.72,o*.72),r.quadraticCurveTo(a*.5,o*.8,a*.28,o*.72),r.closePath(),r.fill(),r.fillStyle="#253b3a",r.font='900 32px "Trebuchet MS", sans-serif',r.fillText(e,a/2,o*.88)})}function ha(i,e,t="#f3e7d0",n="#2f7d79"){return hi("label_"+i,256,256,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.fillRect(0,0,r,54),s.fillRect(0,a-34,r,34),s.strokeStyle="#253b3a",s.lineWidth=7,s.strokeRect(5,5,r-10,a-10),s.fillStyle="#f7e8c8",s.textAlign="center",s.font='900 28px "Trebuchet MS", sans-serif',s.fillText(i,r/2,38),s.fillStyle="#253b3a",s.font='800 26px "Trebuchet MS", sans-serif',s.fillText(e,r/2,a*.58)})}function hn(i="#c69a62"){return hi("wood_"+i,256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let s=0;s<50;s++){e.strokeStyle=`rgba(80,50,20,${.03+Math.random()*.06})`,e.lineWidth=1+Math.random()*3,e.beginPath();const r=Math.random()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+6,t*.6,r-6,t,r+2),e.stroke()}})}function E_(i="#c99a68"){return hi("woodpanel_"+i,512,512,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);const s=12,r=t/s;for(let a=0;a<s;a++){const o=.92+a*7%5*.035;e.fillStyle=`rgba(${Math.round(201*o)},${Math.round(154*o)},${Math.round(104*o)},1)`,e.fillRect(a*r+2,0,r-4,n),e.fillStyle="rgba(60,38,20,.45)",e.fillRect(a*r,0,2,n),e.fillRect(a*r+r-2,0,2,n);for(let l=0;l<10;l++){e.strokeStyle=`rgba(80,48,22,${.03+Math.random()*.05})`,e.lineWidth=1+Math.random()*2;const c=a*r+6+Math.random()*(r-12);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+5,n*.3,c-5,n*.7,c+2,n),e.stroke()}e.fillStyle="rgba(50,34,20,.5)";for(const l of[12,n-12])e.beginPath(),e.arc(a*r+r/2,l,2.5,0,Math.PI*2),e.fill()}})}function ld(i="#2d3a4a",e="#6a7686"){return hi("pin_"+i+e,256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.strokeStyle=e,t.lineWidth=3;for(let r=10;r<n;r+=26)t.beginPath(),t.moveTo(r,0),t.lineTo(r,s),t.stroke()})}function fa(i="#d97a6c",e="#f3e7d0"){return hi("awning_"+i+e,512,256,(t,n,s)=>{for(let r=0;r<n;r+=64)t.fillStyle=r/64%2?i:e,t.fillRect(r,0,64,s);t.strokeStyle="#253b3a",t.lineWidth=6,t.beginPath(),t.moveTo(0,s-10),t.lineTo(n,s-10),t.stroke()})}function T_(){return hi("rind",512,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#f7c85c"),n.addColorStop(.5,"#efb03b"),n.addColorStop(1,"#d99224"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<900;s++)i.fillStyle=`rgba(140,80,10,${Math.random()*.05})`,i.fillRect(Math.random()*e,Math.random()*t,3,3)})}let io=null;function w_(){if(io)return io;const e=new mu().load("./assets/textures/floor_stone.jpg");return e.colorSpace=Lt,e.wrapS=e.wrapT=ps,e.repeat.set(5,5),e.minFilter=fn,e.magFilter=Ft,e.anisotropy=16,io=e,e}function Uu(i=15917256,e=.78){return new et({map:w_(),color:i,roughness:e})}function Re(i,e={}){return new et({color:i,roughness:e.roughness??.8,metalness:e.metalness??.04,...e})}function tt(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new j(new xt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function qt(i,e,t,n,s=0,r=0,a=0,o=16){const l=new j(new Pt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function bn(i,e,t,n,s,r,a,o,l=70){const c=new j(new Nt(e,t),new Gt({toneMapped:!1,map:vs(i,n,s,1024,192,l),side:Mt}));return c.position.set(r,a,o),c}function Sa(i,e,t,n,s,r=6.2){i.add(tt(20,.2,22,Uu(15785156,.8),0,-.1,0,!1));const a=Re(t);i.add(tt(20,r,.3,a,0,r/2,-10.8,!1)),i.add(tt(.3,r,22,a,-9.9,r/2,0,!1)),i.add(tt(.3,r,22,a,9.9,r/2,0,!1)),i.add(tt(20,.28,.34,Re(s),0,2.3,-10.6)),i.add(bn(n,7.4,1.25,2439994,15984592,0,r-.85,-10.58,64))}function Ou(i,e,t,n,s,r,a){const o=Re(2439994),l=Re(hn(r));for(const c of[-s/2+.2,0,s/2-.2])i.add(tt(.1,n*.98+.3,.1,o,e-.55,(n*.98+.3)/2,c+t)),i.add(tt(.1,n*.98+.1,.1,o,e+.55,(n*.98+.3)/2,c+t));for(let c=0;c<n;c++){const d=.42+c*.98;i.add(tt(1.24,.09,s,l,e,d,t)),a&&a(i,e,d+.09,t,s,c)}}function Fu(i,e,t){for(const[n,s]of t){i.add(qt(.02,.02,.9,Re(2439994),n,5,s));const r=new j(new _t(.24,16,12),Re(e,{emissive:e,emissiveIntensity:.55}));r.position.set(n,4.5,s),i.add(r)}}function Bu(i,e=16043368){for(let t=0;t<13;t++){const n=new j(new _t(.06,8,6),Re(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-6.4+t*1.05,4.5-Math.sin(t/12*Math.PI)*.45,-7.2),i.add(n)}}function A_(i){Sa(i,null,15784160,"SCOOP & SMILE · ICE CREAM",16033469),i.add(bn("SAMPLE THE SCOOPS",2.6,.5,16033469,"#253b3a",-4.6,3.6,-10.57)),i.add(bn("WAFFLE CONES!",2.6,.5,10148296,"#253b3a",4.6,3.6,-10.57));const e=[16172738,15971008,15378120,14133464,12039908];for(let s=0;s<5;s++)i.add(tt(.92,.95,1.5,Re(e[s],{roughness:.55}),-2.1+s*1.05,.48,-6.3));i.add(tt(5.3,.12,1.65,Re(15258808,{roughness:.4}),0,1.02,-6.3));const t=[16377766,16167108,11985097,14136296,15976074,15262680];for(let s=0;s<6;s++){const r=qt(.3,.28,.14,Re(12568780,{metalness:.5}),-2+s%3*1.35,1.1,-6.5+Math.floor(s/3)*.55,18);i.add(r);for(let a=0;a<3;a++){const o=new j(new _t(.16,12,10),Re(t[s],{roughness:.7}));o.position.set(r.position.x+(a-1)*.16,1.24,r.position.z),o.castShadow=!0,i.add(o)}}for(let s=0;s<8;s++){const r=new j(new yn(.1,.3,12),Re(14197598));r.position.set(2.6+s%4*.22,1.18,-6.7+Math.floor(s/4)*.3),r.rotation.x=Math.PI,i.add(r)}const n=[16033469,10148296,16043368,9260467];for(let s=0;s<4;s++){i.add(qt(.16,.16,.34,Re(15398644,{transparent:!0,opacity:.55,roughness:.1}),3.1+s*.4,1.2,-5.4));for(let r=0;r<5;r++){const a=tt(.05,.05,.05,Re(n[s]),3.1+(s-2)*.04+(Math.random()-.5)*.2,1.08+r*.05,-5.4,!1);i.add(a)}}for(const[s,r]of[[-4.2,3.2],[4.4,4],[-5,-2.5]])i.add(qt(.06,.06,.78,Re(16033469),s,.39,r)),i.add(qt(.62,.62,.08,Re(15258808,{roughness:.4}),s,.8,r,20));i.add(tt(14,.5,.06,Re(16043368),0,3.3,-10.55,!1)),Fu(i,16769712,[[-3.5,-4],[0,-4],[3.5,-4]])}function R_(i){Sa(i,null,15260911,"MOON & MANTLE · CRYSTALS & REIKI",9260467,6.6),i.add(bn("AMETHYST · ROSE QUARTZ · CITRINE",3,.5,9260467,"#f7e8c8",-4.4,3.6,-10.57,46)),i.add(bn("REIKI SESSIONS",2.4,.5,16043368,"#253b3a",4.4,3.6,-10.57,56));const e=[10186179,15181764,16044938,8376772,9680866,14275302];for(const n of[-6.4,-8.2,6.4,8.2])Ou(i,n,-1,4,13,"#6b5b6e",(s,r,a,o,l,c)=>{for(let d=0;d<11;d++){const u=o-l/2+.7+d*1.2,h=e[(d+c+n)%e.length];if((d+c)%3===0){const p=new j(new yn(.16,.55,6),Re(h,{roughness:.2,metalness:.1,transparent:!0,opacity:.9}));p.position.set(r,a+.28,u),p.castShadow=!0,s.add(p)}else{const p=new j(new Ms(.14+d%3*.03,0),Re(h,{roughness:.25}));p.position.set(r,a+.12,u),p.castShadow=!0,s.add(p)}}});for(let n=0;n<12;n++){const s=.2+n%4*.11;i.add(qt(.09,.09,s,Re(16181200),-3+n*.55,1+s/2,-9.9));const r=new j(new _t(.035,8,6),Re(16765286,{emissive:16756794,emissiveIntensity:1.2}));r.position.set(-3+n*.55,1.02+s,-9.9),i.add(r)}i.add(qt(.42,.3,.22,Re(13214537,{metalness:.6,roughness:.3}),-2.6,1.18,-5.2,20)),i.add(tt(2,.12,1.4,Re(hn("#7a6758")),2.4,.86,-5.2));for(let n=0;n<5;n++){const s=tt(.3,.02,.46,Re(15984592),1.9+n*.28,.94,-5.2,!1);s.rotation.y=(n-2)*.12,i.add(s)}const t=new j(new ci(.7,.09,10,28,Math.PI*1.3),Re(16043368,{metalness:.5}));t.position.set(0,4.6,-10.5),t.rotation.z=-.4,i.add(t);for(const[n,s]of[[-5.6,4.2],[-4.2,4.8]]){const r=qt(.55,.55,.16,Re(11967188),n,.1,s,20);i.add(r)}}function C_(i){Sa(i,null,15785186,"SWEET PEACH · CAKES & PASTRIES",14913445);const e=new j(new ci(2.2,.22,10,32,Math.PI),Re(15976916));e.position.set(0,2.6,-10.4),i.add(e),i.add(tt(4.8,1,1.2,Re(16445931),0,.5,-6.4)),i.add(tt(4.9,.9,1.25,Re(13625060,{transparent:!0,opacity:.35,roughness:.1}),0,1.45,-6.4));const t=[16176864,16049072,14084304,15061742];for(let n=0;n<4;n++){const s=-1.8+n*1.2;i.add(qt(.38,.42,.22,Re(15128248),s,1.06,-6.4,18)),i.add(qt(.32,.36,.2,Re(t[n]),s,1.25,-6.4,18)),i.add(qt(.2,.24,.18,Re(t[n]),s,1.44,-6.4,18));const r=new j(new _t(.07,10,8),Re(14241628));r.position.set(s,1.58,-6.4),i.add(r)}for(let n=0;n<3;n++){const s=new j(new yn(.12,.36,12),Re(15984592));s.position.set(-3.2+n*.3,1.2,-5.2),s.rotation.x=Math.PI,i.add(s)}i.add(qt(.5,.5,.08,Re(16043368,{metalness:.4}),3,1,-5,20)),i.add(tt(3.4,.12,.7,Re(hn("#c69a62")),4.2,.92,2.6)),i.add(bn("SWEET PEACH",3.2,.6,14913445,"#f7e8c8",0,4.5,-10.5,76)),Fu(i,16767392,[[-3,-4],[3,-4]])}function ku(i,e){const t=new j(new Nt(60,26),new Gt({color:1846342,side:Mt}));t.position.set(0,11,-19),i.add(t),i.add(tt(40,2.6,.6,Re(3104074),0,1.3,-13.5)),i.add(tt(40,.45,.7,Re(e),0,2.35,-13.4));for(const s of[-1,1])for(let r=0;r<4;r++){const a=s*(7.5+r*1.15),o=.55+r*.62;i.add(tt(1.15,.22,17,Re(r%2?9133628:10316613),a,o,0));for(let l=0;l<9;l++){const c=new j(new ga(.16,.22,4,8),Re([16043368,14252652,4038347,15984592][l%4]));c.position.set(a,o+.36,-7+l*1.7),i.add(c)}}for(let s=0;s<3;s++)i.add(tt(20,.22,1.1,Re(9133628),0,.55+s*.62,-11-s*1.1));const n=tt(5.2,2.4,.3,Re(1909284),0,4.6,-13.1);i.add(n),i.add(tt(4.6,.35,.06,Re(e,{emissive:e,emissiveIntensity:.4}),0,5.1,-12.92,!1));for(let s=0;s<6;s++)i.add(tt(.45,.45,.06,Re(16043368,{emissive:16043368,emissiveIntensity:.35}),-1.7+s*.7,4.3,-12.92,!1));for(const s of[-11,11]){i.add(qt(.12,.16,8,Re(5989480),s,4,-9));const r=tt(2.4,.7,.4,Re(15266047,{emissive:14215423,emissiveIntensity:.7}),s,8.1,-9);i.add(r)}}function P_(i){i.add(tt(20,.2,22,new et({map:rr("#6f7375","#666a6c","#585c5e"),roughness:.95}),0,-.1,0,!1)),ku(i,14241597);const e=Re(15909198,{roughness:.55});i.add(tt(6.4,3.2,2.6,e,0,1.7,-7.6)),i.add(tt(6.6,.18,2.8,Re(15246636),0,3.35,-7.6)),i.add(tt(4.2,1.6,.1,Re(1911852),0,2.1,-6.27,!1));const t=new j(new xt(5,.1,1.3),new et({map:fa("#d94f3d","#f6e7c8")}));t.position.set(0,3,-5.6),t.rotation.x=.28,t.castShadow=!0,i.add(t),i.add(bn("TACOS · 3 FOR $5 · FRESH DAILY",4,.7,2439994,16043368,0,4.1,-6.2,48)),i.add(tt(4.6,.12,.7,Re(hn("#b88953")),0,1.28,-5.9));for(let n=0;n<5;n++)i.add(qt(.11,.11,.24,Re([14241597,15246636,8368233,12597547,16043368][n]),-1.7+n*.85,1.46,-5.9));i.add(tt(1.6,.1,.6,Re(4869970,{metalness:.5}),1.5,1.42,-6));for(let n=0;n<12;n++){const s=new j(new _t(.09,8,6),Re(15895595));s.position.set(-2.6+n*.48,3.2-Math.sin(n/11*Math.PI)*.25,-5.55),i.add(s)}for(const n of[1.5,4]){i.add(tt(3,.12,1,Re(hn("#a87c4c")),-3.6,.8,n)),i.add(tt(3,.12,1,Re(hn("#a87c4c")),3.6,.8,n));for(const s of[-4.6,-2.6,2.6,4.6])i.add(tt(.12,.8,.12,Re(7032628),s,.4,n))}Bu(i,16764006),i.add(bn("THE WHEEL & WRAP · STREET KITCHEN",7,1,2439994,16043368,0,5.3,-10.6,50))}function L_(i){i.add(tt(20,.2,22,new et({map:rr("#dfe8d8","#d0dcc9","#b8c6b0"),roughness:.9}),0,-.1,0,!1)),ku(i,9425077);const e=Re(9425077,{roughness:.5});i.add(tt(6,3,2.5,e,0,1.6,-7.6)),i.add(tt(6.2,.18,2.7,Re(7059096),0,3.15,-7.6)),i.add(tt(4,1.5,.1,Re(1911852),0,2.05,-6.32,!1));const t=new j(new xt(4.8,.1,1.2),new et({map:fa("#f2a65a","#f7f1df")}));t.position.set(0,2.9,-5.6),t.rotation.x=.3,i.add(t),i.add(bn("SQUEEZE · BLEND · SMILE",4.2,.65,3112313,"#f7e8c8",0,3.9,-6.2,54)),i.add(tt(4.4,.12,.65,Re(hn("#c69a62")),0,1.25,-5.9));for(let s=0;s<3;s++)i.add(qt(.18,.16,.3,Re(15398644,{transparent:!0,opacity:.6}),-1.4+s*1.4,1.48,-5.9)),i.add(tt(.16,.12,.16,Re(12568780,{metalness:.4}),-1.4+s*1.4,1.7,-5.9));const n=[15902298,14241628,10212203,15909198];for(let s=0;s<4;s++){const r=-4.5+s*3;i.add(tt(1.3,.42,.9,Re(hn("#b88953")),r,.32,-4.4));for(let a=0;a<7;a++){const o=new j(new _t(.13,10,8),Re(n[s]));o.position.set(r-.45+a%4*.28,.58+Math.floor(a/4)*.16,-4.6+Math.floor(a/4)*.3),o.castShadow=!0,i.add(o)}}for(let s=0;s<6;s++)i.add(qt(.08,.06,.24,Re(16249311),2.2,1.5+s*.02,-5.7,10));Bu(i,11069135),i.add(bn("FRESH SQUEEZE CORNER",6.6,.9,2439994,9425077,0,5.1,-10.6,56))}function I_(i){Sa(i,null,15326406,"THE READING NOOK · BOOKS & RECORDS",10185546),i.add(bn("STAFF PICKS · USED & NEW",3,.5,10185546,"#f7e8c8",-4.4,3.6,-10.57,48)),i.add(bn("LISTENING CORNER",2.6,.5,4038347,"#f7e8c8",4.4,3.6,-10.57,54));const e=[12872538,6130294,13738570,7045032,10185626,11903367];for(const n of[-6.2,-8.2,6.2,8.2])Ou(i,n,-1,4,13,"#8b6547",(s,r,a,o,l,c)=>{for(let d=0;d<15;d++){const u=o-l/2+.5+d*.82,h=.3+(d*3+c)%4*.07,p=tt(.22,h,.5,Re(e[(d+c+n)%e.length]),r,a+h/2,u);p.rotation.z=d%7===0?.12:0,s.add(p)}});i.add(tt(3.2,.12,1.8,Re(hn("#a87c4c")),0,.92,0));for(let n=0;n<6;n++){const s=tt(.7,.04,.5,Re(e[n]),-1.1+n%3*1.1,1,-.4+Math.floor(n/3)*.8,!1);s.rotation.y=(n-2)*.08,i.add(s)}i.add(tt(1.1,.5,1.1,Re(8084108,{roughness:.95}),-5.4,.35,3.8)),i.add(tt(1,.7,.2,Re(8084108),-5.4,.75,4.3)),i.add(tt(.9,.12,.7,Re(5981750),5,1.1,-5));const t=qt(.32,.32,.02,Re(1909284),5,1.18,-5,24);i.add(t);for(const[n,s]of[[-3.5,-4],[0,-4],[3.5,-4]]){i.add(qt(.02,.02,.8,Re(2439994),n,5,s));const r=new j(new yn(.36,.28,14),Re(15255946,{emissive:15255946,emissiveIntensity:.35}));r.position.set(n,4.5,s),r.rotation.x=Math.PI,i.add(r)}}const D_={ice:A_,crystal:R_,cake:C_,taco:P_,juice:L_,books:I_};function N_(i,e){const t=D_[i];t&&t(e)}function U_(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Us="#253b3a";function O_(i,e,t,n=1024,s=288){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.fillStyle=e,a.beginPath(),a.moveTo(8,14),a.lineTo(n-14,6),a.lineTo(n-6,s-14),a.lineTo(n*.62,s-5),a.lineTo(n*.3,s-8),a.lineTo(6,s-10),a.closePath(),a.fill();for(let c=0;c<500;c++)a.fillStyle=`rgba(90,65,35,${Math.random()*.035})`,a.fillRect(Math.random()*n,Math.random()*s,2,2);a.save(),a.translate(52,8),a.rotate(-.35),a.fillStyle="rgba(244,237,214,.7)",a.fillRect(-28,-7,56,14),a.restore(),a.save(),a.translate(n-52,s-8),a.rotate(.3),a.fillStyle="rgba(244,237,214,.65)",a.fillRect(-28,-7,56,14),a.restore();let o=92;for(a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.measureText(i).width>n-54&&o>22;)o-=3,a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.textAlign="center",a.textBaseline="middle",a.lineWidth=Math.max(3,o*.1),a.lineJoin="round",a.strokeStyle=t,a.strokeText(i,n/2,s/2),a.fillStyle=t,a.fillText(i,n/2,s/2),a.strokeStyle="#d97a6c",a.lineWidth=4,a.beginPath();for(let c=0;c<8;c++){const d=c*Math.PI/4,u=c%2?4:10,h=n-40,p=22;c?a.lineTo(h+Math.cos(d)*u,p+Math.sin(d)*u):a.moveTo(h+Math.cos(d)*u,p+Math.sin(d)*u)}a.closePath(),a.stroke();const l=new ui(r);return l.colorSpace=Lt,l}function Hr(i,e,t,n,s,r,a,o,l,c=0){const d=new j(new Nt(o,l),new Gt({toneMapped:!1,map:O_(e,t,n),side:Mt}));return d.position.set(s,r,a),d.rotation.y=c,i.add(d),d}const cd=[["LOST SOCKS DETECTIVE AGENCY","NO BAD DECISIONS","PROFESSIONAL COUCH POTATO"],["SHADY CRYPTO NOT ACCEPTED","EVERYTHING MUST GO","EMPLOYEES ONLY"],["BURNING BONUSES","ASK ABOUT OUR GNOMES","CAFFEINE IS A VIRTUE"],["BALANCED LIFE IN PROGRESS","JACKPOT TUESDAY","WIN A LUXURY VACATION"],["ONE SCOOP = ONE CHOICE","FREE SPRINKLES FRIDAY","CONE-SEQUENCE: DELICIOUS"],["AURA PHOTOS WHILE YOU WAIT","SAGE SALE TODAY","NO REFUNDS ON VIRTUES"],["CAKE +25 PTS","FROSTING IS A LIFESTYLE","EAT THE RIND, GAIN WISDOM"],["FRESH TORTILLAS 24/7","ELOTE IS A LIFESTYLE","TIP YOUR BANKER"],["SQUEEZE THE DAY","BLEND RESPONSIBLY","NO ADDED SUGAR, HONEST"],["BOOKS: 3 FOR $5","PLEASE RETURN ON TIME","SILENCE IS A VIRTUE"]],dd=["#f4cd68","#8d4db3","#d97a6c","#3d9ecb","#f4a6bd","#9ad9c8","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function so(i,e,t,n,s){if(!n.length)return;const r=new ii(e,t,n.length),a=new Vt,o=new rt;n.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.sx??l.s??1,l.sy??l.s??1,l.sz??l.s??1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),s&&(o.setHex(s[c]),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,i.add(r)}function F_(i,e,t=1){const n=U_(t*7919+13),s=cd[e%cd.length],r=dd[e%dd.length],a=e===7||e===8;a||s.forEach((v,y)=>{Hr(i,v,y===1?r:y===0?Us:"#f6f0e0",y===0?"#f4cd68":y===1?"#f7e8c8":Us,-5.6+y*5.6,4.24,-10.52,3.3,.52)}),a||Hr(i,["TODAY ONLY · 25% OFF","BUY 2 GET 1","SPECIAL: 99¢","FRESH DAILY","ALL SALES FINAL","DOUBLE POINTS","FREE SAMPLE","CASH ONLY","OPEN 24 HR","MEMBER DEAL"][e%10],"#f4cd68",Us,7,2.45,-10.51,2.8,.52);const o=[16043368,9260467,14252652,4038347,16033469,10148296,14913445,15909198,8376772,12872538],l=o[e%o.length],c=new st;c.position.set(-3.9,0,-4.6);const d=new j(new xt(1.1,1.55,.8),new et({color:l,roughness:.55}));d.position.y=.78,d.castShadow=!0,c.add(d);const u=new j(new xt(.78,.55,.06),new et({color:1911852,emissive:3112313,emissiveIntensity:.35}));u.position.set(0,1.14,.43),c.add(u);for(let v=0;v<3;v++){const y=new j(new _t(.09,12,10),new et({color:[14241597,8368233,16043368][v],roughness:.4}));y.position.set(-.27+v*.27,.62,.43),c.add(y)}Hr(c,["SLUSH-E","REIKI","JUMBO","SLAM-O-MATIC","SCOOP-O-MATIC","AURA-CAM","FROST-O-MATIC","SALSA-O-MATIC","BLEND-O-MATIC","STAMP-O-MATIC"][e%10],Us,"#f4cd68",0,1.56,0,1,.32),i.add(c);const h=[],p=[];for(let v=0;v<6;v++){const y=v%2?1:-1;h.push({x:y*(1.75+n()*.5),y:1.16,z:-1.3+n()*2.6,s:.14+n()*.05}),p.push([16183520,16043368,4038347,14252652][v%4])}so(i,new Pt(.5,.5,1,12),new et({color:15261640,roughness:.5}),h,p);const x=[],_=[];for(let v=0;v<5;v++)x.push({x:-2.2+v*1.1,y:1.06,z:-.5+n()*1.5,ry:(n()-.5)*.5}),_.push(v%2?16183520:16043368);so(i,new xt(.34,.014,.5),new et({color:15261640,roughness:.9}),x,_);const g=[],m=[];for(let v=0;v<4;v++){const y=v%2?1:-1;g.push({x:y*(4.2+n()*3),y:.25,z:3+n()*4.5,s:.42,ry:(n()-.5)*.4}),m.push([13146986,12093270,14264428,13146986][v])}so(i,new xt(1,1,1),new et({color:15261640,roughness:.95}),g,m),Hr(i,"ORDER UP!",Us,"#f4cd68",3.1,2.15,-4.55,1.3,.44)}const ro=new Map,zu=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),ud='"Patrick Hand", "Comic Sans MS", cursive',B_='"Special Elite", "Courier New", monospace';function Ll(i,e,t,n){if(ro.has(i))return ro.get(i);const s=document.createElement("canvas");s.width=e,s.height=t,n(s.getContext("2d"),e,t);const r=new ui(s);return r.colorSpace=Lt,r.minFilter=fn,r.magFilter=Ft,r.generateMipmaps=!0,r.anisotropy=16,r.needsUpdate=!0,ro.set(i,r),r}function k_(i,e,t,n=!1){for(let s=0;s<900;s++)i.fillStyle=`rgba(${n?"255,255,255":"90,65,35"},${Math.random()*.035})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}function Il(i,e,t,n,s,r,a,o=1){const l=zu(o+e.length*31),c=e.split(/\s+/);for(i.font=`${r}px ${ud}`;i.measureText(e).width>s&&r>26;)r-=3,i.font=`${r}px ${ud}`;i.textAlign="center",i.textBaseline="middle";const d=c.map(p=>i.measureText(p).width),u=d.reduce((p,x)=>p+x,0)+(c.length-1)*r*.28;let h=t-u/2;return c.forEach((p,x)=>{i.save(),i.translate(h+d[x]/2,n+(l()-.5)*r*.13),i.rotate((l()-.5)*.1),i.lineWidth=Math.max(3,r*.1),i.strokeStyle=a,i.lineJoin="round",i.strokeText(p,0,0),i.fillStyle=a,i.fillText(p,0,0),i.restore(),h+=d[x]+r*.28}),r}function Hu(i,e,t,n,s=3){const r=zu(s),a=5;for(let o=0;o<a;o++){const l=30+r()*(e-60),c=o%2?20+r()*22:t-22-r()*20;if(i.strokeStyle=n[o%n.length],i.lineWidth=4,i.lineCap="round",o%3===0)i.beginPath(),i.moveTo(l-14,c),i.quadraticCurveTo(l-7,c-8,l,c),i.quadraticCurveTo(l+7,c+8,l+14,c),i.stroke();else if(o%3===1)i.beginPath(),i.arc(l,c,8,.4,Math.PI*1.7),i.stroke();else{i.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:10;d?i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h):i.moveTo(l+Math.cos(u)*h,c+Math.sin(u)*h)}i.closePath(),i.stroke()}}}function z_(i,e={}){const{bg:t="#e8d6b2",ink:n="#253b3a",accent:s="#d97a6c",sub:r="",w:a=640,h:o=180}=e;return Ll(`paper_${i}_${r}_${t}`,a,o,l=>{l.fillStyle=t,l.beginPath(),l.moveTo(8,14),l.lineTo(a-16,7),l.lineTo(a-6,o-18),l.lineTo(a*.6,o-5),l.lineTo(a*.3,o-9),l.lineTo(6,o-12),l.closePath(),l.fill(),k_(l,a,o),l.save(),l.translate(58,10),l.rotate(-.35),l.fillStyle="rgba(244,237,214,.65)",l.fillRect(-30,-8,60,16),l.restore(),l.save(),l.translate(a-60,o-10),l.rotate(.3),l.fillStyle="rgba(244,237,214,.6)",l.fillRect(-30,-8,60,16),l.restore();const c=Il(l,i,a/2,o*(r?.42:.5),a-70,Math.min(72,o*.42),n,i.length+2);return r&&(l.font=`26px ${B_}`,l.fillStyle=s,l.textAlign="center",l.fillText(r,a/2,o*.78)),Hu(l,a,o,[s,n],i.length+11),c})}function H_(i,e={}){const{bg:t="#d97a6c",ink:n="#f7e8c8",accent:s="#f4cd68",w:r=1024,h:a=256}=e;return Ll(`ribbon_${i}_${t}`,r,a,o=>{o.clearRect(0,0,r,a);const l=34;o.fillStyle=t,o.beginPath(),o.moveTo(l,20),o.lineTo(r-l,20),o.lineTo(r-l,a-20),o.lineTo(l,a-20),o.closePath(),o.fill(),o.fillStyle="#a84f56",o.beginPath(),o.moveTo(l,20),o.lineTo(4,52),o.lineTo(38,80),o.lineTo(l,70),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r-l,20),o.lineTo(r-4,52),o.lineTo(r-38,80),o.lineTo(r-l,70),o.closePath(),o.fill(),o.strokeStyle="rgba(255,253,240,.5)",o.lineWidth=3,o.setLineDash([10,8]),o.strokeRect(l+12,32,r-(l+12)*2,a-64),o.setLineDash([]),Il(o,i,r/2,a/2+4,r-140,Math.min(74,a*.42),n,i.length+5),o.strokeStyle=s,o.lineWidth=4;for(const c of[70,r-70]){o.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:11;d?o.lineTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h):o.moveTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h)}o.closePath(),o.stroke()}})}function G_(i="SLAP HERE · MATCH WINS THE PILE"){return Ll("tablemat_"+i,1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle="rgba(243,231,208,.85)",e.lineWidth=10,e.setLineDash([26,18]),e.beginPath(),e.ellipse(t/2,n/2,t*.45,n*.42,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),Il(e,i,t/2,n/2,t*.78,76,"#f4cd68",i.length),Hu(e,t,n,["#f4cd68","#f3e7d0","#d97a6c"],21)})}const hd=[{key:"fortune",label:"FORTUNE",color:16043368,ink:"#253b3a",accent:"#d97a6c"},{key:"vice",label:"VICE",color:9260467,ink:"#f7e8c8",accent:"#f4cd68"},{key:"badbreak",label:"BAD BREAK",color:13222596,ink:"#253b3a",accent:"#3d9ecb"},{key:"lifestyle",label:"LIFESTYLE",color:14252652,ink:"#f7e8c8",accent:"#f4cd68"},{key:"action",label:"WILD",color:4038347,ink:"#f7e8c8",accent:"#f4cd68"}],Qn=1.07,jr=1.62,ea=.8;function Pn(i,e={}){return new et({color:i,roughness:.65,...e})}function ao(i,e,t,n,s=0,r=0,a=0){const o=new j(new xt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}const pa=i=>-Math.PI/2+i*(2*Math.PI/5),V_=i=>new U(Math.cos(pa(i))*jr,Qn+.04,Math.sin(pa(i))*ea);function W_(i){const e=new st;i.add(e);const t=[],n=[],s=new j(new Ii(.72,.82,48),new Gt({color:14930868,side:Mt,transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.scale.set(jr/.77,ea/.77,1),s.position.y=Qn,e.add(s);const r=new j(new Ii(.7,.72,48),new Gt({color:2439994,side:Mt,transparent:!0,opacity:.35}));r.rotation.x=-Math.PI/2,r.scale.set(jr/.77,ea/.77,1),r.position.y=Qn+.002,e.add(r),hd.forEach((w,E)=>{const f=V_(E);n.push(f.clone());const S=new st;S.position.set(f.x,Qn,f.z),S.rotation.y=-pa(E)-Math.PI/2,e.add(S);const R=ao(.46,.022,.3,Pn(w.color,{roughness:.5}),0,.014,0);S.add(R),S.add(ao(.48,.008,.32,Pn(2439994),0,.003,0));const A=new j(new Nt(.42,.12),new Gt({toneMapped:!1,map:z_(w.label,{bg:"#f6f0e0",ink:w.ink,accent:w.accent,w:512,h:144}),side:Mt,transparent:!0}));A.position.set(0,.03,-.01),A.rotation.x=-Math.PI/2+.3,S.add(A);const N=E===0?new j(new Tl(.045),Pn(15259832,{emissive:16043368,emissiveIntensity:.2})):E===4?new j(new ci(.045,.015,8,14),Pn(15259832)):new j(new Ms(.045,0),Pn(15259832));N.position.set(0,.065,.09),N.castShadow=!0,S.add(N);const I=new j(new Ii(.22,.28,20),new Gt({color:w.color,side:Mt,transparent:!0,opacity:0}));I.rotation.x=-Math.PI/2,I.position.set(f.x,Qn+.006,f.z),e.add(I),t.push({def:w,tile:S,top:R,icon:N,halo:I,glow:0})});const a=new st,o=new j(new Pt(.045,.065,.11,10),Pn(16043368,{metalness:.45,roughness:.3}));o.position.y=.055,o.castShadow=!0,a.add(o);const l=new j(new _t(.048,10,8),Pn(16249311,{emissive:16043368,emissiveIntensity:.3}));l.position.y=.14,l.castShadow=!0,a.add(l),a.position.copy(n[0]),e.add(a);const c=[];function d(w,E){const f=w%t.length,S=Math.floor(E/2)%3;if(c[f*3+S])return;const R=new st;R.add(ao(.055,.045,.055,Pn(8368233),0,.022,0));const A=new j(new yn(.042,.035,4),Pn(14252652));A.position.y=.06,A.rotation.y=Math.PI/4,R.add(A);const N=n[f];R.position.set(N.x-.15+S*.15,Qn+.028,N.z+.11),e.add(R),c[f*3+S]=R}let u=0,h=a.position.clone(),p=a.position.clone(),x=1;function _(w){const E=hd.findIndex(f=>f.key===w);E<0||E===u||(u=E,h=a.position.clone(),p=n[E].clone(),x=0)}function g(w,E){x<1?(x=Math.min(1,x+w*3.2),a.position.lerpVectors(h,p,x),a.position.y=Qn+.03+Math.sin(x*Math.PI)*.16):a.position.y=Qn+.03+Math.sin(E*3)*.012,a.rotation.y+=w*1.1,t.forEach((f,S)=>{const R=S===u?1:0;f.glow+=(R-f.glow)*Math.min(1,w*7),f.halo.material.opacity=f.glow*.85,f.top.material.emissive.setHex(f.def.color),f.top.material.emissiveIntensity=f.glow*.35,f.icon.rotation.y+=w*(.6+f.glow*2.5),f.icon.position.y=.065+f.glow*.02+Math.sin(E*2+S)*.005})}function m(w,E){const f=new st,S=new j(new Pt(.045,.07,.1,10),Pn(w,{roughness:.5}));S.position.y=.05,S.castShadow=!0,f.add(S);const R=new j(new _t(.048,10,8),Pn(E,{roughness:.5}));return R.position.y=.14,R.castShadow=!0,f.add(R),f.visible=!1,e.add(f),f}const v={player:m(14252652,16043368),banker:m(9260467,16043368)};function y(w){v.player.visible=!!w,v.banker.visible=!!w}function M(w,E){const f=(S,R,A)=>{const N=pa(R%5)+A*.14;S.position.set(Math.cos(N)*(jr+A),Qn+.03,Math.sin(N)*(ea+A*.4))};f(v.player,w,-.12),f(v.banker,E,.12)}return{group:e,tiles:t,tilePositions:n,setActive:_,update:g,houseFor:d,setRaceMode:y,setRacePositions:M}}const fd=["WEDGE & WHIM MARKET","THE BACKROOM","MARKET STREET","THE BALANCED LIFE","SCOOP & SMILE","MOON & MANTLE","SWEET PEACH","THE WHEEL & WRAP","FRESH SQUEEZE","THE READING NOOK"],pd=["#d97a6c","#3d9ecb","#8d4db3","#f4cd68","#f4a6bd","#9b6dc3","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function X_(i,e){const t=fd[e]||fd[0],n=pd[e%pd.length],s=`SHOP ${String(e+1).padStart(2,"0")} · ${t}`;i.children.forEach(d=>{!d.isMesh||!d.geometry?.parameters?.width||d.geometry.parameters.width>=6&&d.position.y>4.5&&(d.visible=!1)});const r=new st;r.position.set(0,5.35,-10.3),r.rotation.z=e%2?.012:-.012,i.add(r);const a=H_(s,{bg:n,ink:"#f7e8c8",accent:"#f4cd68"}),o=new j(new Nt(6.2,1.3),new Gt({toneMapped:!1,map:a,transparent:!0,side:Mt,depthWrite:!1}));o.castShadow=!1,r.add(o);const l=new et({color:3811868,roughness:.9});for(const d of[-1.7,1.7]){const u=new j(new Pt(.022,.022,.55,6),l);u.position.set(d,.9,0),r.add(u)}const c=new j(new _t(.07,10,8),new et({color:16043368,metalness:.6,roughness:.3}));return c.position.set(0,.75,.03),r.add(c),{group:r,banner:o}}const md=[0,1,2,3,4,5,6,9],gd=[{bg:"#2f7d79",fg:"#f4cd68",label:"FRESH AISLE",accent:16043368,tile:"#ddd0b6",grid:"#ab9a7e"},{bg:"#3d4a52",fg:"#f4cd68",label:"RECEIVING",accent:10135464,tile:"#c8cecc",grid:"#98a29f"},{bg:"#253b3a",fg:"#f4cd68",label:"MAIN STREET",accent:14252652,tile:"#dfd0b4",grid:"#b5a184"},{bg:"#5a3d68",fg:"#ffe9a8",label:"LIFE BALANCE",accent:15255946,tile:"#d6c4d2",grid:"#ae97ab"},{bg:"#f4a6bd",fg:"#253b3a",label:"SCOOP LINE",accent:10148296,tile:"#e6cbd6",grid:"#c6a4b4"},{bg:"#8d4db3",fg:"#f4cd68",label:"MOON HOURS",accent:16043368,tile:"#cec2dc",grid:"#a694bb"},{bg:"#e38fa5",fg:"#f7e8c8",label:"FROSTING",accent:16043368,tile:"#e8cdd5",grid:"#c5a5b1"},{bg:"#9b6b4a",fg:"#f7e8c8",label:"LISTEN UP",accent:4038347,tile:"#d6c3a2",grid:"#ad9774"}];function ln(i,e={}){return new et({color:i,roughness:.82,metalness:.04,...e})}function gn(i,e,t,n,s=0,r=0,a=0,o=!1){const l=new j(new xt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}const oo=new Map;function Y_(i,e){const t=i+e;if(oo.has(t))return oo.get(t);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.fillStyle=i,s.fillRect(5,5,118,118),s.fillStyle="rgba(90,80,65,.12)";for(let a=0;a<40;a++)s.fillRect(10+a*37%108,10+a*53%108,2,2);const r=new ui(n);return r.colorSpace=Lt,r.wrapS=r.wrapT=ps,r.repeat.set(16,18),r.minFilter=fn,r.magFilter=Ft,r.anisotropy=8,r.needsUpdate=!0,oo.set(t,r),r}function $_(i,e,t){const n=ln(2439994),s=ln(e.accent,{emissive:e.accent,emissiveIntensity:.18}),r=3.85,a=-6.6,o=new st;o.position.set(0,r,a),i.add(o);for(const d of[-1.9,1.9])o.add(gn(.035,1.27,.035,n,d,1.295,0));o.add(gn(4.35,.1,.14,n,0,.66,0)),o.add(gn(4.05,.06,.1,s,0,-.5,0));const l=new j(new Nt(3.7,.72),new Gt({toneMapped:!1,map:vs(e.label,e.bg,e.fg,1024,192,76),side:Mt}));l.position.set(0,.06,.03),o.add(l);const c=(d,u,h,p=0)=>{const x=new j(new yn(.18,.38,12),ln(d));x.position.set(u,h,.02),x.rotation.z=p,o.add(x)};switch(t){case 0:o.add(gn(.54,.42,.03,ln(16183520),-2.35,.05,0)),o.add(gn(.54,.42,.03,ln(16183520),2.35,.05,0));break;case 1:o.add(gn(.5,.62,.04,ln(14264428),-2.35,.02,0)),o.add(gn(.42,.12,.02,ln(2439994),-2.35,.24,.03));break;case 2:for(const d of[-2.35,2.35])o.add(gn(.05,.7,.05,n,d,.05,0)),o.add(new j(new _t(.12,10,8),s.clone())),o.children[o.children.length-1].position.set(d,.42,0);break;case 3:o.add(gn(.9,.035,.035,n,0,-.72,0));for(const d of[-.34,.34])o.add(gn(.18,.18,.02,ln(d<0?16043368:14252652),d,-.9,0));break;case 4:c(15909198,-2.35,0,Math.PI),c(16033469,2.35,0,Math.PI);break;case 5:for(const d of[-2.35,2.35]){const u=new j(new Ms(.2,0),ln(10186179,{roughness:.3}));u.position.set(d,0,0),o.add(u)}break;case 6:for(const d of[-2.35,2.35])o.add(new j(new Pt(.2,.14,.25,12),ln(14913445))),o.children[o.children.length-1].position.set(d,0,0);break;case 9:for(const d of[-2.35,2.35])o.add(gn(.44,.05,.3,ln(15984592),d,0,0));break}}function q_(i,e){const t=gd[e]||gd[0],n=new st;n.name="ceilingKit",n.userData.ceilingKit=!0,i.add(n);const s=new j(new Nt(19.4,21.4),new et({map:Y_(t.tile,t.grid),roughness:.95,side:Mt}));s.rotation.x=Math.PI/2,s.position.set(0,5.78,0),s.receiveShadow=!0,n.add(s);function r(_,g,m,v,y){const M=new ii(new xt(_,g,m),v,y.length),w=new Vt;return y.forEach(([E,f,S],R)=>{w.position.set(E,f,S),w.updateMatrix(),M.setMatrixAt(R,w.matrix)}),M.instanceMatrix.needsUpdate=!0,M.receiveShadow=!0,n.add(M),M}const a=ln(7301728),o=[],l=[];for(let _=-8;_<=8;_+=2)l.push([_,5.72,0]);for(let _=-9;_<=9;_+=2)o.push([0,5.715,_]);r(.035,.06,21,a,l),r(19,.06,.035,a,o);const c=ln(8161418,{metalness:.35,roughness:.45}),d=new et({color:15982494,emissive:15255400,emissiveIntensity:.55,roughness:.5}),u=[],h=[];for(const _ of[-7,-3.5,0,3.5,7])for(const g of[-8,-4.5,-1,2.5,6])u.push([_,5.62,g]),h.push([_,5.56,g]);r(1.5,.08,.56,c,u),r(1.36,.025,.44,d,h);const p=ln(5594462),x=ln(3094842);for(const[_,g]of[[-5.2,-6],[5.2,.5]]){n.add(gn(.62,.03,.62,p,_,5.6,g));for(let m=-2;m<=2;m++)n.add(gn(.56,.015,.03,x,_,5.585,g+m*.11))}$_(n,t,e)}const xd=[[{kind:"cheese",color:15906107,accent:14252652},{kind:"box",color:16043368,accent:4038347},{kind:"carton",color:16183520,accent:4038347},{kind:"loaf",color:14264428,accent:8368233}],[{kind:"crate",color:13146986,accent:2439994},{kind:"jar",color:14252652,accent:16043368},{kind:"box",color:4038347,accent:16043368},{kind:"cheese",color:15906107,accent:9260467}],[{kind:"fruit",color:14252652,accent:8368233},{kind:"cheese",color:15906107,accent:2439994},{kind:"cup",color:4038347,accent:16043368},{kind:"loaf",color:14264428,accent:14252652}],[{kind:"cheese",color:16043368,accent:9260467},{kind:"fruit",color:8368233,accent:14252652},{kind:"jar",color:9260467,accent:16043368},{kind:"cup",color:16183520,accent:4038347}],[{kind:"cone",color:14197598,accent:16033469},{kind:"cup",color:10148296,accent:16043368},{kind:"fruit",color:16033469,accent:8368233},{kind:"carton",color:15256020,accent:16033469}],[{kind:"gem",color:10186179,accent:16043368},{kind:"jar",color:15181764,accent:8376772},{kind:"gem",color:8376772,accent:16043368},{kind:"cup",color:16181200,accent:16765286}],[{kind:"cupcake",color:14913445,accent:16043368},{kind:"carton",color:15321294,accent:14913445},{kind:"fruit",color:14241628,accent:8368233},{kind:"cup",color:16049072,accent:14252652}],[{kind:"taco",color:15909198,accent:8368233},{kind:"jar",color:14241597,accent:16043368},{kind:"fruit",color:15895595,accent:8368233},{kind:"cup",color:16183520,accent:14241597}],[{kind:"fruit",color:15902298,accent:8368233},{kind:"cup",color:9425077,accent:16043368},{kind:"carton",color:16249311,accent:15902298},{kind:"fruit",color:10212203,accent:14241628}],[{kind:"book",color:12872538,accent:16043368},{kind:"cup",color:15984592,accent:10185546},{kind:"book",color:7045032,accent:16043368},{kind:"cheese",color:16043368,accent:9260467}]];function Si(i,e={}){return new et({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function Bt(i,e,t,n,s=0,r=0,a=0){const o=new j(new xt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function ls(i,e,t,n,s=0,r=0,a=0,o=12){const l=new j(new Pt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function K_(i,e,t){const n=new st,s=Si(e),r=Si(t);switch(i){case"cheese":{const c=ls(.02,.17,.28,s,0,.24,0,3);c.rotation.y=Math.PI/6,n.add(c);for(const[d,u]of[[.05,.22],[-.06,.3]]){const h=new j(new _t(.025,8,6),r);h.position.set(d,u,.08),n.add(h)}break}case"box":n.add(Bt(.22,.32,.14,s,0,.26,0)),n.add(Bt(.18,.07,.012,r,0,.34,.075));break;case"carton":n.add(Bt(.17,.26,.16,s,0,.23,0));const a=new j(new yn(.12,.1,4),r);a.position.set(0,.41,0),a.rotation.y=Math.PI/4,n.add(a);break;case"cone":n.add(new j(new yn(.1,.26,12),s)),n.children[0].position.y=.2;const o=new j(new _t(.11,12,10),r);o.position.y=.36,o.castShadow=!0,n.add(o);break;case"cup":n.add(ls(.11,.08,.28,s,0,.24,0)),n.add(Bt(.02,.14,.02,r,.04,.42,0));break;case"loaf":n.add(Bt(.24,.2,.16,s,0,.22,0)),n.add(Bt(.25,.05,.17,r,0,.33,0));break;case"jar":n.add(ls(.11,.11,.26,s,0,.22,0)),n.add(ls(.115,.115,.05,r,0,.37,0));break;case"gem":{const c=new j(new Ms(.16,0),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Bt(.08,.04,.08,r,0,.44,0));break}case"cupcake":n.add(ls(.09,.12,.17,r,0,.16,0));const l=new j(new _t(.13,12,10),s);l.position.y=.3,l.castShadow=!0,n.add(l);break;case"taco":{const c=new j(new Pt(.15,.15,.2,12,1,!1,0,Math.PI),s);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,c.position.y=.22,c.castShadow=!0,n.add(c),n.add(Bt(.22,.04,.1,r,0,.24,.04));break}case"book":n.add(Bt(.22,.32,.07,s,0,.26,0)),n.add(Bt(.18,.24,.012,Si(16183520),0,.26,.042)),n.add(Bt(.05,.02,.08,r,.04,.12,0));break;default:{const c=new j(new _t(.14,12,10),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Bt(.07,.02,.04,r,.03,.41,0))}}return n}function J_(){const i=new st;i.position.set(0,0,.36);const e=Si(10135464,{metalness:.35,roughness:.45}),t=Si(2439994);i.add(Bt(.26,.018,.32,e,0,.07,0));for(const n of[-.12,.12])for(const s of[-.15,.15]){i.add(Bt(.014,.18,.014,e,n,.16,s));const r=ls(.035,.035,.02,t,n,.035,s,8);r.rotation.z=Math.PI/2,i.add(r)}i.add(Bt(.26,.014,.014,e,0,.25,-.15)),i.add(Bt(.26,.014,.014,e,0,.25,.15));for(const n of[-.12,.12])i.add(Bt(.014,.014,.32,e,n,.25,0)),i.add(Bt(.014,.16,.014,e,n,.32,-.16));return i.add(Bt(.26,.02,.02,Si(14252652),0,.4,-.16)),i}function Z_(i){const e=new st;e.userData.aisleShopper=!0;const t=new st;e.add(t),t.add(K_(i.kind,i.color,i.accent));const n=Si(15786952),s=Si(2439994);for(const r of[-.045,.045]){const a=new j(new _t(.026,8,6),n);a.position.set(r,.29,.11),t.add(a);const o=new j(new _t(.012,6,5),s);o.position.set(r,.29,.132),t.add(o)}for(const r of[-.07,.07]){t.add(Bt(.05,.1,.05,s,r,.05,0));const a=Bt(.04,.04,.16,n,r*2.1,.26,.1);t.add(a)}return t.add(J_()),e}function Q_(i,e){const t=xd[e%xd.length],n=[];return[-4.25,4.25].forEach((r,a)=>{for(let o=0;o<2;o++){const l=t[(a*2+o)%t.length],c=Z_(l),d=(a+o)%2?1:-1,u=a===0?o?3.2:-3.4:o?-4:1.8;c.position.set(r+(o?.16:-.16),0,u),c.rotation.y=d>0?0:Math.PI,i.add(c),n.push({root:c,walk:c.children[0],dir:d,speed:.85+(a+o)%3*.22,pause:0,phase:a*2.1+o*1.3})}}),{update(r,a){for(const o of n)o.pause>0?o.pause-=r:(o.root.position.z+=o.dir*o.speed*r,o.root.position.z>4.8&&(o.root.position.z=4.8,o.dir=-1,o.pause=.65),o.root.position.z<-6&&(o.root.position.z=-6,o.dir=1,o.pause=.65),o.root.rotation.y=o.dir>0?0:Math.PI),o.walk.position.y=Math.abs(Math.sin(a*6+o.phase))*.022,o.walk.rotation.z=Math.sin(a*6+o.phase)*.03}}}const _d=[["#e3cfa6","#c4a87a"],["#bcc6c4","#94a2a0"],["#e0c49c","#bc9b72"],["#cfb6cc","#ab8fa8"],["#e7bfd0","#cc9bb0"],["#c6b3d8","#9d87b6"],["#e8c0cb","#c99aa8"],["#d7bc96","#b3956c"]],vd=[["CHEESE →","PRODUCE ↑"],["RECEIVING →","RETURNS ↑"],["MAIN ST →","DELIVERIES ↑"],["BALANCE →","SAVINGS ↑"],["SCOOPS →","CONES ↑"],["CRYSTALS →","REIKI ↑"],["CAKES →","FROSTING ↑"],["BOOKS →","RECORDS ↑"]],lo=new Map;function j_(i,e){const t=i+e;if(lo.has(t))return lo.get(t);const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.strokeStyle=e,s.lineWidth=1.5,s.globalAlpha=.55;for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)s.beginPath(),s.moveTo(o+16,a+4),s.lineTo(o+28,a+16),s.lineTo(o+16,a+28),s.lineTo(o+4,a+16),s.closePath(),s.stroke();s.globalAlpha=1,s.fillStyle=e;for(let a=0;a<900;a++)s.globalAlpha=.08+a%5*.02,s.fillRect(a*73%256,a*137%256,2,2);s.globalAlpha=1;const r=new ui(n);return r.colorSpace=Lt,r.wrapS=r.wrapT=ps,r.repeat.set(20,5),r.minFilter=fn,r.magFilter=Ft,r.anisotropy=8,r.needsUpdate=!0,lo.set(t,r),r}let Jn=null;function ev(){if(Jn)return Jn;const i=document.createElement("canvas");i.width=1024,i.height=320;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,220);t.addColorStop(0,"#9ccbd6"),t.addColorStop(1,"#e7cda0"),e.fillStyle=t,e.fillRect(0,0,1024,320),e.fillStyle="#f4cd68",e.beginPath(),e.arc(790,96,58,0,Math.PI*2),e.fill(),e.fillStyle="#d9a03b";for(const[n,s,r]of[[772,80,9],[808,92,12],[786,116,7],[818,68,6]])e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.fill();e.fillStyle="#7fb069",e.beginPath(),e.moveTo(0,230),e.quadraticCurveTo(220,150,470,225),e.quadraticCurveTo(740,290,1024,200),e.lineTo(1024,320),e.lineTo(0,320),e.fill(),e.fillStyle="#5c8c64",e.beginPath(),e.moveTo(0,275),e.quadraticCurveTo(340,215,660,275),e.quadraticCurveTo(840,305,1024,260),e.lineTo(1024,320),e.lineTo(0,320),e.fill();for(let n=0;n<6;n++){const s=60+n*160;e.fillStyle=["#d97a6c","#f4cd68","#3d9ecb","#8d4db3","#7fb069","#e38fa5"][n],e.fillRect(s,255,110,22),e.fillStyle="#e8d8b8";for(let r=0;r<4;r++)e.fillRect(s+8+r*26,250,18,5)}e.strokeStyle="#253b3a",e.lineWidth=3;for(let n=0;n<9;n++){const s=40+n*115,r=30+n%3*18;e.beginPath(),e.moveTo(s,r),e.lineTo(s+10,r-8),e.lineTo(s+20,r),e.stroke()}return Jn=new ui(i),Jn.colorSpace=Lt,Jn.minFilter=fn,Jn.magFilter=Ft,Jn.anisotropy=8,Jn.needsUpdate=!0,Jn}function as(i,e={}){return new et({color:i,roughness:e.roughness??.85,...e})}function Zn(i,e,t,n,s=0,r=0,a=0){const o=new j(new xt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function tv(i,e){const[t,n]=_d[e%_d.length],s=new et({map:j_(t,n),roughness:.95}),r=as(9068342,{roughness:.92}),a=as(e===0?3112313:5980456),o=new j(new Nt(19.6,3.75),s);o.position.set(0,4.22,-10.62),i.add(o);for(const _ of[-1,1]){const g=new j(new Nt(21.4,3.75),s);g.position.set(_*9.72,4.22,0),g.rotation.y=-_*Math.PI/2,i.add(g),i.add(Zn(.12,.12,21.6,a,_*9.72,2.38,0))}if(i.add(Zn(19.6,.12,.12,a,0,2.38,-10.6)),e===0){const _=[];for(let v=-9.4;v<=9.4;v+=.75)_.push([v,1.18,-10.64,.018,2.36,.02]);for(const v of[-1,1])for(let y=-10.4;y<=10.4;y+=.75)_.push([v*9.74,1.18,y,.02,2.36,.018]);const g=new ii(new xt(1,1,1),r,_.length),m=new Vt;_.forEach(([v,y,M,w,E,f],S)=>{m.position.set(v,y,M),m.scale.set(w,E,f),m.updateMatrix(),g.setMatrixAt(S,m.matrix)}),g.instanceMatrix.needsUpdate=!0,i.add(g)}const l=new Gt({toneMapped:!1,map:ev(),side:Mt});for(const _ of[-1,1]){const g=new j(new Nt(3.8,1.18),l);g.position.set(_*9.69,3.9,-3.6),g.rotation.y=-_*Math.PI/2,i.add(g);for(const m of[-.61,.61]){const v=Zn(.06,.05,3.9,r,_*9.68,3.9+m,-3.6);i.add(v)}}const[c,d]=vd[e%vd.length],u=as(3811868);[[-4.25,c],[4.25,d]].forEach(([_,g])=>{const m=new j(new Nt(.96,.28),new Gt({toneMapped:!1,map:vs(g,"#253b3a","#f4cd68",512,144,62),side:Mt}));m.position.set(_,3.78,-2.9),i.add(m),i.add(Zn(1.02,.05,.05,r,_,3.94,-2.9));for(const v of[-.4,.4])i.add(Zn(.018,1.65,.018,u,_+v,4.78,-2.9))});const h=as(13146986),p=as(15259314);for(const _ of[-1,1]){const g=_*5.6,m=new j(new Nt(.92,.46),new Gt({toneMapped:!1,map:vs("$2.99 · FRESH","#253b3a","#f4cd68",512,256,58),side:Mt}));m.position.set(g,2.35,-6.15),i.add(m),i.add(Zn(1,.06,.06,r,g,2.6,-6.15));for(let v=0;v<3;v++){const y=g+(v%2?.42:-.42),M=-5.7+Math.floor(v/2)*.42;i.add(Zn(.38,.28,.36,h,y,.14+(v===2?.28:0),M)),i.add(Zn(.39,.03,.07,p,y,.29+(v===2?.28:0),M))}}const x=as(14930868);for(const _ of[-7.9,-5.6,5.6,7.9])for(const g of[0,1,2]){const m=.47+g*.98;i.add(Zn(.16,.06,12.8,x,_+(_<0?-.34:.34),m+.12,-1.2))}}const xn={ink:2439994,cream:15259832,yellow:16043368,salmon:14252652,steel:9082520};function nn(i,e={}){return new et({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function cn(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new j(new xt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Ys(i,e,t,n,s,r,a,o,l=0,c=64){const d=new j(new Nt(e,t),new Gt({toneMapped:!1,map:vs(i,n,s,1024,192,c),side:Mt}));return d.position.set(r,a,o),d.rotation.y=l,d}class Dl{constructor(e){this.parent=e,this.map=new Map}add(e,t,n,s,r,a,o=0,l=1,c=1,d=1){this.map.has(e)||this.map.set(e,{geo:t,material:n,items:[]}),this.map.get(e).items.push({x:s,y:r,z:a,ry:o,sx:l,sy:c,sz:d})}flush(){const e=new Vt;for(const{geo:t,material:n,items:s}of this.map.values()){const r=new ii(t,n,s.length);s.forEach((a,o)=>{e.position.set(a.x,a.y,a.z),e.rotation.set(0,a.ry,0),e.scale.set(a.sx,a.sy,a.sz),e.updateMatrix(),r.setMatrixAt(o,e.matrix)}),r.instanceMatrix.needsUpdate=!0,r.castShadow=!0,r.receiveShadow=!0,this.parent.add(r)}this.map.clear()}}const Gr=[{key:"cereal",shape:"box",w:.26,h:.68,d:.14,text:"OAT WHIMS",sub:"BREAKFAST",bg:"#e3b64e",fg:"#253b3a"},{key:"crisp",shape:"box",w:.26,h:.68,d:.14,text:"CRUNCH WEDGES",sub:"AGED & CRISPY",bg:"#3d9ecb",fg:"#f4cd68"},{key:"chips",shape:"bag",w:.24,h:.52,d:.1,text:"WEDGE CHIPS",sub:"SEA SALT",bg:"#d97a6c",fg:"#f7e8c8"},{key:"chips2",shape:"bag",w:.24,h:.52,d:.1,text:"CORN PUFFS",sub:"HONEY",bg:"#7fb069",fg:"#253b3a"},{key:"cracker",shape:"box",w:.34,h:.4,d:.16,text:"CRACKERS",sub:"BUTTERY",bg:"#c46b5a",fg:"#f7e8c8"},{key:"cookies",shape:"box",w:.32,h:.44,d:.15,text:"COOKIE BITS",sub:"CHOCOLATE",bg:"#8d4db3",fg:"#f4cd68"},{key:"cans",shape:"can",r:.11,h:.32,text:"TOMATO",sub:"PANTRY",bg:"#c65c4d",fg:"#f7e8c8"},{key:"beans",shape:"can",r:.11,h:.32,text:"BEANS",sub:"PANTRY",bg:"#3d7f9c",fg:"#f7e8c8"},{key:"jar",shape:"jar",r:.12,h:.28,text:"JAM",sub:"SMALL BATCH",bg:"#b65886",fg:"#f7e8c8"},{key:"honey",shape:"jar",r:.12,h:.28,text:"HONEY",sub:"SMALL BATCH",bg:"#d99b36",fg:"#253b3a"},{key:"juice",shape:"carton",w:.18,h:.42,d:.18,text:"JUICE",sub:"SQUEEZED",bg:"#e69b4a",fg:"#253b3a"},{key:"snackcan",shape:"tallcan",r:.085,h:.44,text:"CRISPS",sub:"SNACK",bg:"#d9a86c",fg:"#253b3a"}];function co(i){switch(i.shape){case"bag":return new xt(i.w,i.h,i.d);case"can":case"jar":case"tallcan":return new Pt(i.r,i.r,i.h,12);default:return new xt(i.w,i.h,i.d)}}function uo(i){return new et({map:ha(i.text,i.sub,i.bg,i.fg),roughness:.52})}function nv(i,e,t,n,s,r){for(const o of[-n/2+.2,0,n/2-.2])i.add(cn(.1,3.24,.1,s,e-.55,3.24/2,o+t)),i.add(cn(.1,3.24,.1,s,e+.55,3.24/2,o+t));i.add(cn(.08,3.24-.2,n,nn(12035980),e,(3.24-.2)/2,t,!1));for(let o=0;o<3;o++){const l=.47+o*.98;i.add(cn(1.28,.09,n,r,e,l,t)),i.add(cn(.03,.07,n,nn(xn.cream),e-.64,l-.06,t,!1)),i.add(cn(.03,.07,n,nn(xn.cream),e+.64,l-.06,t,!1))}}function iv(i,e){const t=new Dl(i),n=nn(xn.ink),s=nn(hn("#c69a62")),r=new Map,a=l=>(r.has(l)||r.set(l,new Gt({toneMapped:!1,map:ha(l,"#f4cd68","#253b3a",512),side:Mt})),r.get(l)),o=["$2.49","$3.29","$3.99","$4.49","$2.99"];for(const l of[-5.6,-7.9,5.6,7.9]){nv(i,l,-1.2,13.5,n,s);for(let d=0;d<3;d++){const u=.47+d*.98;for(let h=0;h<12;h++){const p=-7.05+h*1.06,x=Math.floor(h/2)%6,_=Gr[(x*2+d+(l>0?3:0))%Gr.length],g=co(_),m=uo(_),v=_.h;for(const y of[-1,1]){for(let M=0;M<3;M++){const w=p+(M-1)*.28;t.add(_.key,g,m,l+y*.24,u+.045+v/2,w),t.add(_.key,g,m,l+y*.46,u+.105+v/2,w)}if(d===0&&h%2===0){const w=Gr.slice(6,10)[h%4],E=co(w),f=uo(w);for(let S=0;S<2;S++)t.add(w.key,E,f,l+y*.24,u+.045+w.h*(S+.5),p+.48)}}if(h%2===0){const y=new j(new Nt(.58,.16),a(o[(h+d)%o.length]));y.position.set(l+.68,u+.06,p),y.rotation.y=Math.PI/2,i.add(y);const M=new j(new Nt(.58,.16),a(o[(h+d+2)%o.length]));M.position.set(l-.68,u+.06,p),M.rotation.y=-Math.PI/2,i.add(M)}}}const c=Gr[l>0?6:0];for(let d=0;d<2;d++)for(let u=0;u<3;u++)t.add(c.key,co(c),uo(c),l-.3+d*.6,.47+u*(c.h+.02)+c.h/2,5.7);i.add(Ys("SALE · $2.99",1.3,.42,xn.salmon,"#f7e8c8",l,3.35,5.85,0,54))}t.flush(),i.add(Ys("AISLE 1 · SNACKS & CEREAL",3.2,.56,xn.ink,xn.yellow,-6.7,4.25,-1.2,Math.PI/2,58)),i.add(Ys("AISLE 2 · PANTRY & JARS",3.2,.56,xn.ink,xn.yellow,6.7,4.25,-1.2,Math.PI/2,58))}function sv(i){const e=new Dl(i),t=-9.55,n=nn(7175294,{metalness:.45,roughness:.45}),s=nn(2439994),r=new et({color:12377312,transparent:!0,opacity:.18,roughness:.12,metalness:.1,depthWrite:!1}),a=new et({color:14216428,emissive:10474708,emissiveIntensity:.45}),o=[{x:-5.7,title:"FRESH PRODUCE",kind:"produce"},{x:0,title:"CHEESE WHEEL",kind:"cheese"},{x:5.7,title:"MILK & YOGURT",kind:"dairy"}];for(const l of o){i.add(cn(5.3,.08,1.25,n,l.x,.04,t)),i.add(cn(5.3,.1,1.25,n,l.x,2.52,t));for(const c of[-1,1])i.add(cn(.08,2.55,1.25,n,l.x+c*2.62,1.28,t));i.add(cn(5.05,2.28,.05,nn(14148832),l.x,1.28,t-.56,!1));for(let c=0;c<3;c++){const d=.45+c*.68;i.add(cn(4.95,.05,1,nn(xn.steel,{metalness:.4}),l.x,d,t+.06))}i.add(cn(5.05,.06,.1,a,l.x,2.45,t+.55,!1));for(let c=0;c<2;c++){const d=l.x+(c?1.26:-1.26),u=new j(new Nt(2.44,2.1),r);u.position.set(d,1.32,t+.64),i.add(u),i.add(cn(.05,2.2,.05,s,d+1.24,1.32,t+.65)),i.add(cn(.04,.42,.05,n,d+(c?-1.05:1.05),1.32,t+.68))}i.add(Ys(l.title,4.2,.42,xn.ink,xn.yellow,l.x,2.82,t+.6,0,56));for(let c=0;c<3;c++){const d=.45+c*.68;for(let u=0;u<8;u++){const h=l.x-2.15+u*.61;for(let p=0;p<2;p++){const x=t-.22+p*.44;if(l.kind==="produce"){const _=[7054932,9288546,14252620,12597547][(u+c)%4],g=new xt(.28,.2,.3),m=nn(_,{roughness:.85});e.add("veg"+_,g,m,h,d+.12,x),c===2&&e.add("veg"+_,g,m,h,d+.32,x)}else if(l.kind==="cheese"){const _=[15906107,15245618,16043368][(u+c)%3],g=new xt(.36,.2,.26),m=nn(_,{roughness:.6});e.add("cheese"+_,g,m,h,d+.11,x),c<2&&e.add("cheese"+_,g,m,h,d+.31,x)}else{const _=new Pt(.13,.15,.42,12),g=nn(c===2?14726250:15129796,{roughness:.5});e.add("milk"+c,_,g,h,d+.22,x)}}}}}e.flush()}function rv(i){const e=new Dl(i),t=-9.32,n=nn(hn("#b88953"));for(let s=0;s<4;s++){const r=.72+s*.62;i.add(cn(.55,.08,9.2,n,t+.25,r,-1.4));for(let a=0;a<11;a++){const o=-5.6+a*.82;s%2===0?(e.add("loaf",new xt(.3,.18,.44),nn(14131290),t+.25,r+.13,o),e.add("crust",new xt(.31,.04,.45),nn(11827772),t+.25,r+.23,o)):e.add("baguette",new Pt(.055,.055,.44,10),nn(14460508),t+.25,r+.26,o)}}e.flush(),i.add(Ys("BAKERY · BAKED THIS MORNING",4,.56,xn.ink,xn.yellow,t+.06,3.55,-1.4,Math.PI/2,52))}function av(i,e){iv(i),sv(i),rv(i)}const re={ink:2439994,cream:15984592,kraft:14264428,yellow:16043368,salmon:14252652,teal:3112313,cheddar:15906107,blue:4038347,green:8368233,concrete:12105133},ov=["Tier 1 · Wedge & Whim Market","Tier 2 · The Backroom","Tier 3 · Market Street","Tier 4 · The Balanced Life","Shop 5 · Scoop & Smile Ice Cream","Shop 6 · Moon & Mantle Crystals","Shop 7 · Sweet Peach Cake Shop","Cart 8 · The Wheel & Wrap Taco Truck","Cart 9 · Fresh Squeeze Juice Van","Shop 10 · The Reading Nook"],lv=[1911852,2304815,8828879,3810376,16178148,2366003,15982566,13227997,14084825,3812384];function Ye(i,e={}){return new et({color:i,roughness:e.roughness??.85,metalness:e.metalness??.04,...e})}function De(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new j(new xt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Dn(i,e,t,n,s=0,r=0,a=0,o=14){const l=new j(new Pt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Ln(i,e,t,n,s,r,a,o,l=0){const c=new j(new Nt(e,t),new Gt({toneMapped:!1,map:vs(i,n,s),side:Mt}));return c.position.set(r,a,o),c.rotation.y=l,c}const cv=[["CRUNCH WEDGES","AGED & CRISPY","#e8a52c","#253b3a","wedges"],["OAT WHIMS","BREAKFAST DELIGHT","#3d9ecb","#f4cd68","stars"],["CHEDDAR POP","SHARP & PUFFY","#d97a6c","#253b3a","wedges"],["HOLEY O'S","GOLDEN RINGS","#f4cd68","#2f7d79","o"],["BRIE BITS","SOFT & SAVORY","#8d4db3","#f4cd68","stars"],["SUNNY CRISP","MORNING CHEER","#7fb069","#253b3a","stars"]];function dv(){return cv.map(([i,e,t,n,s])=>new et({map:b_(i,e,t,n,s),roughness:.55}))}function uv(i,e,t,n,s,r){const a=new st;a.position.set(i,0,e);for(const o of[-n/2+.2,0,n/2-.2])a.add(De(.1,t*.98+.3,.1,s,-.55,(t*.98+.3)/2,o)),a.add(De(.1,t*.98+.3,.1,s,.55,(t*.98+.3)/2,o));for(let o=0;o<t;o++){const l=.42+o*.98;a.add(De(1.24,.09,n,r,0,l,0)),a.add(De(.03,.07,n,Ye(re.cream),i<0?.62:-.62,l-.06,0,!1))}return a}function hv(i,e){const t=Uu(15917256,.78);i.add(De(20,.2,22,t,0,-.1,0,!1));const n=new et({map:E_("#c99a68"),roughness:.92});i.add(De(20,6.2,.3,n,0,3.1,-10.8,!1)),i.add(De(.3,6.2,22,n,-9.9,3.1,0,!1)),i.add(De(.3,6.2,22,n,9.9,3.1,0,!1)),i.add(De(20,.28,.34,Ye(re.teal),0,2.3,-10.6)),i.add(Ln("WEDGE & WHIM · FRESH DAILY",7.4,1.25,re.ink,re.cream,0,5.35,-10.58)),i.add(Ln("SAMPLE THE CHEESE",2.5,.52,re.yellow,re.ink,-4.5,3.6,-10.57)),i.add(Ln("NO BAD DECISIONS",2.5,.52,re.salmon,"#f7e8c8",4.5,3.6,-10.57)),av(i);const s=[{x:-3.3,color:14241597,r:.16},{x:-2,color:15901242,r:.17},{x:2,color:8368233,r:.2},{x:3.3,color:12597547,r:.15}];for(const r of s){i.add(De(1.2,.35,1.5,Ye(hn("#b88953")),r.x,.55,-8.3)),i.add(De(1.1,.08,1.4,Ye(re.green),r.x,.74,-8.3));for(let a=0;a<12;a++){const o=new j(new _t(r.r,12,10),Ye(r.color,{roughness:.55}));o.position.set(r.x-.4+a%4*.26,.84+Math.floor(a/4)*.16,-8.8+Math.floor(a/4)*.45),o.castShadow=!0,i.add(o)}}i.add(De(3.2,1,1.1,Ye(re.teal),0,.5,-6.4)),i.add(De(3.4,.12,1.25,Ye(re.cream),0,1.06,-6.4)),i.add(De(3.2,.55,.06,new et({color:14676720,transparent:!0,opacity:.32,roughness:.1}),0,1.38,-6.05,!1)),i.add(De(.06,.55,1.1,new et({color:14676720,transparent:!0,opacity:.32}),-1.6,1.38,-6.4,!1)),i.add(De(.06,.55,1.1,new et({color:14676720,transparent:!0,opacity:.32}),1.6,1.38,-6.4,!1));for(let r=0;r<3;r++){const a=Dn(.32,.32,.22,Ye(re.cheddar,{roughness:.55}),-.9+r*.9,1.22,-6.4);i.add(a)}i.add(Ln("DELI · AGED WEDGES",2.8,.5,re.ink,re.yellow,0,3.5,-10.56)),i.add(De(2.6,.88,.9,Ye(re.kraft),6.2,.44,-9)),i.add(De(2.6,.1,.85,Ye(4871509,{roughness:.5}),6.2,.92,-9)),i.add(De(.9,.55,.6,Ye(13214537,{metalness:.6,roughness:.3}),7.1,1.25,-9)),i.add(De(.6,.22,.04,Ye(1652526,{emissive:3112313,emissiveIntensity:.5}),7.1,1.42,-8.68)),i.add(Ln("CHECKOUT · NO CHEATING",2.5,.48,re.salmon,"#f7e8c8",6.2,3.5,-10.56));for(const[r,a,o]of[[4.2,3.4,-.4],[-4.5,5,.3]]){const l=new st,c=Ye(12568520,{metalness:.45,roughness:.4});l.add(De(1,.08,.7,c,0,.45,0)),l.add(De(1,.58,.06,c,0,.76,-.33)),l.add(De(.06,.58,.7,c,-.48,.76,0)),l.add(De(.06,.58,.7,c,.48,.76,0));for(const d of[-.38,.38])for(const u of[-.26,.26]){const h=Dn(.11,.11,.07,Ye(re.ink),d,.12,u);h.rotation.z=Math.PI/2,l.add(h)}l.position.set(r,0,a),l.rotation.y=o,i.add(l)}for(const r of[-6.5,-1.5,3.5])i.add(De(.7,.14,.7,Ye(re.yellow,{emissive:re.yellow,emissiveIntensity:.6}),0,5.5,r,!1))}function fv(i){const e=new et({map:rr("#a9ada8","#969b96","#7d827d"),roughness:.95});i.add(De(20,.2,22,e,0,-.1,0,!1));const t=Ye(re.concrete,{roughness:.98});i.add(De(20,6.2,.3,t,0,3.1,-10.8,!1)),i.add(De(.3,6.2,22,t,-9.9,3.1,0,!1)),i.add(De(.3,6.2,22,t,9.9,3.1,0,!1)),i.add(Ln("THE BACKROOM · MIDNIGHT RESTOCK",7.4,1.25,re.ink,re.salmon,0,5.35,-10.58)),i.add(Ln("EMPLOYEES ONLY",2.4,.55,re.yellow,re.ink,-4.6,3.6,-10.57)),i.add(Ln("SCAN EVERYTHING",2.4,.55,re.salmon,"#f7e8c8",4.6,3.6,-10.57));const n=Ye(6911610,{metalness:.4,roughness:.55}),s=Ye(13146986,{roughness:.95}),r=Ye(12093270,{roughness:.95});for(const a of[-6.2,-8.2,6.2,8.2]){i.add(uv(a,-1,4,14,n,n));for(let o=0;o<4;o++){const l=.47+o*.98;for(let c=0;c<8;c++){const d=-6.8+c*1.7;for(const u of[-1,1]){const h=.4+(c+o)%3*.1,p=.45+(c*2+o)%3*.14;i.add(De(h,p,.7,(c+o)%2?s:r,a+u*.28,l+p/2,d))}}}}i.add(De(9.5,.85,1.2,n,0,.42,-8.4)),i.add(De(9.4,.1,1,Ye(3160122,{roughness:.6}),0,.9,-8.4));for(let a=0;a<5;a++)i.add(De(.55,.45,.55,s,-3.6+a*1.8,1.18,-8.4));i.add(De(3.6,4,.15,Ye(7240832,{metalness:.3}),0,2,-10.62));for(let a=0;a<8;a++)i.add(De(3.6,.06,.18,n,0,.3+a*.5,-10.52));for(const a of[-6,-1,4])i.add(De(4.2,.12,.28,Ye(15267583,{emissive:14217471,emissiveIntensity:.9}),0,5.6,a,!1))}function pv(i){const e=new et({map:rr("#cfc3ad","#bfb29c","#9c917e"),roughness:.95});i.add(De(20,.2,22,e,0,-.1,0,!1));const t=[{x:-6.5,w:6,color:15120296,label:"THE CHEESE SHOP"},{x:0,w:6,color:15980448,label:"WEDGE & WHIM"},{x:6.5,w:6,color:11127234,label:"CORNER CAFÉ"}];for(const s of t){i.add(De(s.w,5.6,.4,Ye(s.color),s.x,2.8,-10.4)),i.add(De(s.w+.3,.3,.9,Ye(re.ink),s.x,5.7,-10.2));const r=new j(new xt(s.w+.4,.08,1.6),new et({map:fa(s.color===11127234?"#3d9ecb":"#d97a6c","#f3e7d0"),roughness:.85}));r.position.set(s.x,3.6,-9.5),r.rotation.x=.22,r.castShadow=!0,i.add(r),i.add(Ln(s.label,s.w-.6,.65,re.ink,re.yellow,s.x,4.6,-10.18)),i.add(De(s.w-1.4,1.8,.06,Ye(10407892,{transparent:!0,opacity:.5}),s.x,1.7,-10.15)),i.add(De(s.w-1.2,.12,.16,Ye(re.ink),s.x,.85,-10.12))}i.add(Ln("MARKET STREET · RUSH HOUR",7.4,1.25,re.ink,re.yellow,0,6,-10.15));for(const s of[-8.2,8.2]){i.add(Dn(.09,.11,4.4,Ye(re.ink,{metalness:.4}),s,2.2,-4.5));const r=new j(new _t(.28,14,12),Ye(re.yellow,{emissive:re.yellow,emissiveIntensity:.8}));r.position.set(s,4.5,-4.5),i.add(r)}const n=new st;n.add(De(1.5,.55,.9,Ye(hn("#c69a62")),0,.45,0));for(let s=0;s<12;s++){const r=new j(new _t(.13,10,8),Ye([14252652,16043368,9260467,8368233][s%4]));r.position.set(-.55+s%4*.36,.85,-.25+Math.floor(s/4)*.25),n.add(r)}n.position.set(-7.2,0,2.5),i.add(n);for(const[s,r]of[[6.8,2.2],[-6.8,-3.2]]){i.add(Dn(.06,.06,.9,Ye(re.ink),s,.45,r)),i.add(Dn(.55,.55,.08,Ye(re.cream),s,.92,r,20));const a=new j(new yn(.95,.42,12),new et({map:fa("#d97a6c","#f3e7d0")}));a.position.set(s,2.05,r),i.add(a)}for(let s=0;s<14;s++){const r=De(.24,.3,.02,Ye([re.yellow,re.salmon,re.blue,re.green][s%4]),-6.5+s*1,4.3-Math.sin(s/13*Math.PI)*.4,-7,!1);r.rotation.z=s%2?.15:-.15,i.add(r)}}function mv(i){const e=new et({map:rr("#efe5f2","#dcd0e4","#b8a6c4"),roughness:.45,metalness:.08});i.add(De(20,.2,22,e,0,-.1,0,!1));const t=Ye(15260911,{roughness:.7});i.add(De(20,7,.3,t,0,3.5,-10.8,!1)),i.add(De(.3,7,22,t,-9.9,3.5,0,!1)),i.add(De(.3,7,22,t,9.9,3.5,0,!1)),i.add(Ln("THE BALANCED LIFE · JACKPOT",7.8,1.35,"#4b2768",re.yellow,0,5.8,-10.58));for(const r of[-7.4,-4.2,4.2,7.4])i.add(Dn(.34,.38,5.6,Ye(15984592,{roughness:.4}),r,2.8,-9.6,16)),i.add(De(.95,.24,.95,Ye(re.yellow,{metalness:.5,roughness:.3}),r,5.65,-9.6)),i.add(De(.95,.24,.95,Ye(re.yellow,{metalness:.5,roughness:.3}),r,.12,-9.6));const n=Ye(re.yellow,{metalness:.7,roughness:.25});i.add(Dn(.14,.22,3.2,n,0,1.6,-8.6)),i.add(De(3.4,.12,.12,n,0,3.2,-8.6));for(const r of[-1.5,1.5]){i.add(Dn(.02,.02,1,n,r,2.65,-8.6));const a=Dn(.55,.45,.08,n,r,2.1,-8.6,20);i.add(a)}const s=[re.yellow,re.salmon,re.blue,re.purple||9260467];for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=De(.7,1.05,.04,Ye(s[r%4],{roughness:.4}),Math.cos(a)*6.2,3.2+Math.sin(r*1.7)*.5,-5+Math.sin(a)*2.2);o.rotation.set(.1,a,Math.sin(r)*.2),i.add(o)}for(let r=0;r<40;r++){const a=De(.06,.06,.02,Ye([re.yellow,re.salmon,re.blue,9260467][r%4]),(Math.random()-.5)*16,1.5+Math.random()*4.5,-9+Math.random()*12,!1);i.add(a)}}const gv=[[{id:"jar_0",station:"stock",color:re.salmon,from:[-1.85,1.22,-.55],to:[-.42,1.56,-1.65],shape:"jar"},{id:"jar_1",station:"stock",color:re.yellow,from:[-1.3,1.22,-.55],to:[0,1.56,-1.65],shape:"jar"},{id:"jar_2",station:"stock",color:re.green,from:[-.75,1.22,-.55],to:[.42,1.56,-1.65],shape:"jar"},{id:"bag_0",station:"bag",color:re.blue,from:[-2.7,1.16,.75],to:[-2.03,1.72,.55],shape:"box"},{id:"bag_1",station:"bag",color:re.cheddar,from:[-2.25,1.16,.75],to:[-1.85,1.72,.55],shape:"box"},{id:"bag_2",station:"bag",color:re.salmon,from:[-1.8,1.16,.75],to:[-1.67,1.72,.55],shape:"box"},{id:"sample_0",station:"sample",color:re.cheddar,from:[1.55,1.22,.35],to:[2.5,1.22,.35],shape:"cube"},{id:"sample_1",station:"sample",color:re.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"cube"},{id:"sample_2",station:"sample",color:re.cheddar,from:[2.25,1.22,.35],to:[2.9,1.22,.35],shape:"cube"}],[{id:"crate_0",station:"sort",color:re.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"crate"},{id:"crate_1",station:"sort",color:re.kraft,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"crate"},{id:"crate_2",station:"sort",color:re.kraft,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"crate"},{id:"scan_0",station:"scan",color:re.cream,from:[-2.6,1.2,.7],to:[-1.9,1.48,.55],shape:"box"},{id:"scan_1",station:"scan",color:re.cream,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"box"},{id:"scan_2",station:"scan",color:re.cream,from:[-1.6,1.2,.7],to:[-1.8,1.48,.55],shape:"box"},{id:"pkg_0",station:"conveyor",color:re.blue,from:[1.5,1.22,.35],to:[2.5,1.22,.35],shape:"crate"},{id:"pkg_1",station:"conveyor",color:re.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"crate"},{id:"pkg_2",station:"conveyor",color:re.salmon,from:[2.3,1.22,.35],to:[2.9,1.22,.35],shape:"crate"}],[{id:"bagA_0",station:"deliver",color:re.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"box"},{id:"bagA_1",station:"deliver",color:re.salmon,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"box"},{id:"bagA_2",station:"deliver",color:re.blue,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"box"},{id:"coin_0",station:"tips",color:re.yellow,from:[-2.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_1",station:"tips",color:re.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_2",station:"tips",color:re.yellow,from:[-1.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"flyer_0",station:"flyers",color:re.cream,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"flyer_1",station:"flyers",color:re.cream,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"flyer_2",station:"flyers",color:re.cream,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"token_0",station:"weigh",color:re.yellow,from:[-2.2,1.22,-.5],to:[-.4,1.56,-1.6],shape:"coin"},{id:"token_1",station:"weigh",color:re.salmon,from:[-1.6,1.22,-.5],to:[0,1.56,-1.6],shape:"coin"},{id:"token_2",station:"weigh",color:re.blue,from:[-1,1.22,-.5],to:[.4,1.56,-1.6],shape:"coin"},{id:"weight_0",station:"balance",color:re.yellow,from:[-2.6,1.2,.7],to:[-2.03,1.7,.55],shape:"cube"},{id:"weight_1",station:"balance",color:re.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.7,.55],shape:"cube"},{id:"weight_2",station:"balance",color:re.yellow,from:[-1.6,1.2,.7],to:[-1.67,1.7,.55],shape:"cube"},{id:"jack_0",station:"jackpot",color:re.yellow,from:[1.5,1.22,.35],to:[2.5,1.45,.35],shape:"coin"},{id:"jack_1",station:"jackpot",color:re.yellow,from:[1.9,1.22,.35],to:[2.7,1.45,.35],shape:"coin"},{id:"jack_2",station:"jackpot",color:re.yellow,from:[2.3,1.22,.35],to:[2.9,1.45,.35],shape:"coin"}],[{id:"scoop_0",station:"scoop",color:16167108,from:[-2.2,1.22,-.5],to:[-.4,1.6,-1.6],shape:"cube"},{id:"scoop_1",station:"scoop",color:11985097,from:[-1.6,1.22,-.5],to:[0,1.6,-1.6],shape:"cube"},{id:"scoop_2",station:"scoop",color:16043368,from:[-1,1.22,-.5],to:[.4,1.6,-1.6],shape:"cube"},{id:"top_0",station:"toppings",color:16033469,from:[-2.6,1.2,.7],to:[-2.03,1.55,.55],shape:"jar"},{id:"top_1",station:"toppings",color:10148296,from:[-2.1,1.2,.7],to:[-1.85,1.55,.55],shape:"jar"},{id:"top_2",station:"toppings",color:9260467,from:[-1.6,1.2,.7],to:[-1.67,1.55,.55],shape:"jar"},{id:"wipe_0",station:"counter",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"wipe_1",station:"counter",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"wipe_2",station:"counter",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"chakra_0",station:"chakra",color:10186179,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"chakra_1",station:"chakra",color:15181764,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"chakra_2",station:"chakra",color:16044938,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"candle_0",station:"candles",color:16181200,from:[-2.6,1.2,.7],to:[-2.03,1.52,.55],shape:"jar"},{id:"candle_1",station:"candles",color:16181200,from:[-2.1,1.2,.7],to:[-1.85,1.52,.55],shape:"jar"},{id:"candle_2",station:"candles",color:16181200,from:[-1.6,1.2,.7],to:[-1.67,1.52,.55],shape:"jar"},{id:"tarot_0",station:"tarot",color:15984592,from:[1.5,1.22,.35],to:[2.5,1.32,.35],shape:"cube"},{id:"tarot_1",station:"tarot",color:15984592,from:[1.9,1.22,.35],to:[2.7,1.32,.35],shape:"cube"},{id:"tarot_2",station:"tarot",color:15984592,from:[2.3,1.22,.35],to:[2.9,1.32,.35],shape:"cube"}],[{id:"dec_0",station:"decorate",color:16176864,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"dec_1",station:"decorate",color:16049072,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"dec_2",station:"decorate",color:14084304,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"case_0",station:"case",color:16176864,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"cube"},{id:"case_1",station:"case",color:14084304,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"cube"},{id:"case_2",station:"case",color:15061742,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"cube"},{id:"box_0",station:"box",color:16043368,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"box_1",station:"box",color:16043368,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"box_2",station:"box",color:16043368,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"taco_0",station:"taco",color:15909198,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"cube"},{id:"taco_1",station:"taco",color:15246636,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"cube"},{id:"taco_2",station:"taco",color:16181192,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"cube"},{id:"salsa_0",station:"salsa",color:14241597,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"jar"},{id:"salsa_1",station:"salsa",color:15246636,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"jar"},{id:"salsa_2",station:"salsa",color:8368233,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"jar"},{id:"order_0",station:"order",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"order_1",station:"order",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"order_2",station:"order",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"blend_0",station:"blend",color:15902298,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"jar"},{id:"blend_1",station:"blend",color:10212203,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"jar"},{id:"blend_2",station:"blend",color:14241628,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"jar"},{id:"fruit_0",station:"fruit",color:15902298,from:[-2.6,1.2,.7],to:[-2.03,1.45,.55],shape:"cube"},{id:"fruit_1",station:"fruit",color:10212203,from:[-2.1,1.2,.7],to:[-1.85,1.45,.55],shape:"cube"},{id:"fruit_2",station:"fruit",color:15909198,from:[-1.6,1.2,.7],to:[-1.67,1.45,.55],shape:"cube"},{id:"cup_0",station:"cups",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.36,.35],shape:"jar"},{id:"cup_1",station:"cups",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.36,.35],shape:"jar"},{id:"cup_2",station:"cups",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.36,.35],shape:"jar"}],[{id:"shelve_0",station:"shelve",color:12872538,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"book"},{id:"shelve_1",station:"shelve",color:6130294,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"book"},{id:"shelve_2",station:"shelve",color:13738570,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"book"},{id:"display_0",station:"display",color:7045032,from:[-2.6,1.2,.7],to:[-2.03,1.42,.55],shape:"book"},{id:"display_1",station:"display",color:10185626,from:[-2.1,1.2,.7],to:[-1.85,1.42,.55],shape:"book"},{id:"display_2",station:"display",color:11903367,from:[-1.6,1.2,.7],to:[-1.67,1.42,.55],shape:"book"},{id:"stamp_0",station:"stamp",color:2439994,from:[1.5,1.22,.35],to:[2.5,1.33,.35],shape:"cube"},{id:"stamp_1",station:"stamp",color:2439994,from:[1.9,1.22,.35],to:[2.7,1.33,.35],shape:"cube"},{id:"stamp_2",station:"stamp",color:2439994,from:[2.3,1.22,.35],to:[2.9,1.33,.35],shape:"cube"}]],xv={stock:"STOCK THE SHELF — click the 3 jars",bag:"PACK THE BAG — click the 3 groceries",sample:"SERVE SAMPLES — click the 3 cheese cubes",sort:"SORT THE CRATES — click the 3 crates",scan:"SCAN THE BOXES — click the 3 packages",conveyor:"LOAD THE CONVEYOR — click the 3 parcels",deliver:"DELIVER THE ORDER — click the 3 bags",tips:"COLLECT THE TIPS — click the 3 coins",flyers:"HAND OUT FLYERS — click the 3 flyers",weigh:"WEIGH THE CHOICES — click the 3 tokens",balance:"BALANCE THE SCALES — click the 3 weights",jackpot:"CLAIM THE JACKPOT — click the 3 gold coins",scoop:"SCOOP THE FLAVORS — click the 3 scoops",toppings:"FILL THE TOPPING BAR — click the 3 jars",counter:"WIPE THE COUNTER — click the 3 cloths",chakra:"SORT BY CHAKRA — click the 3 stones",candles:"LIGHT THE CANDLES — click the 3 candles",tarot:"LAY THE TAROT — click the 3 cards",decorate:"DECORATE THE CAKE — click the 3 tiers",case:"STOCK THE CASE — click the 3 cakes",box:"BOX THE PASTRY — click the 3 boxes",taco:"ASSEMBLE THE TACOS — click the 3 shells",salsa:"STOCK THE SALSA — click the 3 jars",order:"HAND OFF THE ORDER — click the 3 trays",blend:"BLEND THE SMOOTHIE — click the 3 blenders",fruit:"STACK THE FRUIT — click the 3 crates",cups:"CUP THE JUICE — click the 3 cups",shelve:"SHELVE THE BOOKS — click the 3 books",display:"BUILD THE DISPLAY — click the 3 feature books",stamp:"STAMP THE COVER — click the 3 stamps"};function _v(i){let e;const t=Ye(i.color,{roughness:.55,metalness:i.shape==="coin"?.65:.05});return i.shape==="coin"?(e=Dn(.14,.14,.05,t,0,0,0,16),e.rotation.x=Math.PI/2):i.shape==="jar"?e=Dn(.13,.13,.32,t):i.shape==="crate"?e=De(.34,.32,.34,Ye(hn("#c69a62"))):i.shape==="book"?(e=De(.26,.38,.1,t),e.add(De(.2,.32,.012,Ye(15984592),0,0,.056,!1))):i.shape==="cube"?e=De(.22,.22,.22,t):e=De(.28,.34,.28,t),e}function vv(i){const e=new st;i.add(e),dv();const t=[];for(let I=0;I<10;I++){const L=new st;L.visible=I===0,e.add(L),t.push(L)}hv(t[0]),fv(t[1]),pv(t[2]),mv(t[3]),["ice","crystal","cake","taco","juice","books"].forEach((I,L)=>N_(I,t[4+L])),md.forEach(I=>q_(t[I],I));const s=[];t.forEach((I,L)=>{F_(I,L,L+1),md.includes(L)&&tv(I,L),X_(I,L),s.push(Q_(I,L))});function r(){}const a=new st;e.add(a),a.add(De(4.8,.9,2.7,Ye(13808780),0,.45,0));const o=De(5.1,.13,3,Ye(re.teal),0,.88,0);a.add(o),a.add(De(5,.14,2.9,Ye(re.cream),0,.97,0));const l=new j(new Nt(3.2,1.55),new Gt({toneMapped:!1,map:G_("SLAP HERE · MATCH WINS THE PILE"),transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,1.046,.1),a.add(l);const c=new j(new Ii(.48,.58,36),new Gt({color:re.yellow,side:Mt}));c.rotation.x=-Math.PI/2,c.position.set(0,1.055,.15),a.add(c);const d=new st;e.add(d),d.add(De(1.5,.1,.45,Ye(re.ink),0,1.32,-1.65)),d.add(De(.1,.32,.1,Ye(re.ink),-.65,1.16,-1.65)),d.add(De(.1,.32,.1,Ye(re.ink),.65,1.16,-1.65));const u=De(.75,.85,.45,Ye(13146986),-1.85,1.42,.55);u.material.transparent=!0,u.material.opacity=.72,d.add(u),d.add(De(1.1,.08,.65,Ye(re.ink),1.9,1.08,.35)),d.add(De(.75,.05,.45,Ye(re.cream),2.7,1.08,.35));const h=new st;h.position.set(0,1,-1.68),d.add(h),h.add(De(1.05,.44,.38,Ye(re.ink),0,.22,0)),h.add(De(1.15,.06,.46,Ye(re.kraft),0,.46,0)),h.add(De(.3,.16,.3,Ye(5989480),0,.55,-.05));const p=new et({color:re.yellow,emissive:re.yellow,emissiveIntensity:.35,roughness:.45}),x=new et({color:16043368,emissive:14723132,emissiveIntensity:.55,roughness:.3}),_=De(.92,.07,.04,p,0,.3,.21);h.add(_);for(const I of[-.42,.42]){const L=new j(new _t(.055,10,8),x);L.position.set(I,.3,.22),h.add(L)}const g=new U(0,1.58,-1.68);let m=0;const v=gv.map(I=>I.map(L=>{const k=_v(L);k.position.set(...L.from),k.userData={id:L.id,station:L.station},d.add(k);const z=new j(new Ii(.17,.23,24),new Gt({color:re.yellow,side:Mt,transparent:!0,opacity:.9}));return z.rotation.x=-Math.PI/2,z.position.set(...L.from),z.position.y+=.02,z.visible=!1,d.add(z),{id:L.id,station:L.station,mesh:k,glow:z,restPos:new U(...L.from),targetPos:new U(...L.to),done:!1}})),y=W_(e),M=new _u(16178344,14,22,1.6);M.position.set(0,5.3,0),e.add(M);let w=0;function E(){return v[w]}function f(I){w=Math.max(0,Math.min(9,I)),t.forEach((L,k)=>{L.visible=k===w}),o.material.color.setHex([re.teal,14252652,4038347,9260467,16033469,10186179,14913445,15909198,9425077,10185546][w]),M.color.setHex([16178344,13162720,15782560,14993628,15256786,12626136,15255760,15517846,13032648,15256736][w]),N()}function S(I){for(const L of E())L.glow.visible=!!I&&L.station===I&&!L.done,L.mesh.material.emissive?.setHex(L.glow.visible?5981453:0);p.emissive.setHex(I?4038347:re.yellow),p.color.setHex(I?4038347:re.yellow)}function R(){m=1.15,p.emissive.setHex(8368233),p.color.setHex(8368233)}function A(I){return I.done=!0,I.glow.visible=!1,I.mesh.material.emissive?.setHex(0),I.mesh.position.copy(I.targetPos),E().filter(L=>L.station===I.station&&L.done).length>=3}function N(){for(const I of E())I.done=!1,I.mesh.position.copy(I.restPos),I.mesh.rotation.set(0,0,0),I.glow.visible=!1,I.mesh.material.emissive?.setHex(0)}return{root:e,island:a,lamp:M,boardLoop:y,setLandmarkLevels:r,setTier:f,setJobActive:S,completeProp:A,resetProps:N,celebrateJob:R,heroPos:g,update(I,L){if(s[w]?.update(I,L),m>0){m=Math.max(0,m-I);const k=m/1.15,z=.35+Math.abs(Math.sin(L*14))*2.4*k;p.emissiveIntensity=z,x.emissiveIntensity=.55+z,_.scale.y=1+k*.7,m===0&&(p.emissive.setHex(re.yellow),p.color.setHex(re.yellow),x.emissiveIntensity=.55,_.scale.y=1)}},get props(){return E()},get tierName(){return ov[w]},get tierSky(){return lv[w]},jobLabel(I){return xv[I]||I},pilePos:new U(0,1.09,.15),bankerPos:new U(0,0,-2.55)}}const Sv="modulepreload",Mv=function(i,e){return new URL(i,e).href},Sd={},yv=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=Mv(d,n),d in Sd)return;Sd[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(n)for(let x=a.length-1;x>=0;x--){const _=a[x];if(_.href===d&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Sv,u||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((x,_)=>{p.addEventListener("load",x),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function bv(i){let e=null,t=null;const n=[],s=[],r=[];let a=!1;try{e=await(await yv(()=>import("./box3d-D0QVHD0o.js"),[],import.meta.url)).default({locateFile:()=>"./assets/box3d.wasm"}),t=new e.World({gravity:{x:0,y:-9.81,z:0},enableSleep:!0,enableContinuous:!0}),a=!0,t.createBody({type:"static",position:{x:0,y:-.1,z:0}}).createBox({halfExtents:{x:10,y:.1,z:11},friction:.7}),t.createBody({type:"static",position:{x:0,y:.52,z:0}}).createBox({halfExtents:{x:2.45,y:.45,z:1.45},friction:.6});const g=t.createBody({type:"dynamic",position:{x:3.9,y:.45,z:3.4},linearDamping:.6,angularDamping:.6});g.createBox({halfExtents:{x:.55,y:.35,z:.38},density:.5,friction:.5,restitution:.2}),n.push({body:g,mesh:i.cart,offset:new U(0,-.35,0)})}catch(p){console.warn("[physics] Box3D WASM unavailable, using custom solver fallback:",p),window.__physicsError=String(p&&p.stack||p),t=null}function o(p,x){const _=i.pilePos;s.push({mesh:p,from:x.clone(),to:_.clone(),t:0,delay:.24,spin:(Math.random()-.5)*6,body:null}),p.userData.pendingBody=!0}function l(p){if(a&&t)try{const x=t.createBody({type:"dynamic",position:{x:p.to.x,y:p.to.y+.5+Math.random()*.12,z:p.to.z},rotation:{x:0,y:0,z:0,w:1},linearDamping:.35,angularDamping:.55});x.createBox({halfExtents:{x:.34,y:.015,z:.5},density:.25,friction:.55,restitution:.12}),n.push({body:x,mesh:p.mesh})}catch(x){console.warn("[physics] card body failed",x)}}function c(){if(!(!a||!t)){for(const p of n)try{p.mesh.userData.isCard&&p.body.applyLinearImpulseToCenter({x:(Math.random()-.5)*.25,y:.35,z:(Math.random()-.5)*.25},!0)}catch{}d(.55)}}function d(p=1){if(!a||!t)return;const x=n.find(_=>_.mesh===i.cart);if(x)try{x.body.applyLinearImpulseToCenter({x:-.4*p,y:.15*p,z:.25*p},!0),x.body.applyTorque({x:0,y:.4*p,z:0},!0)}catch{}}function u(p){r.push({prop:p,t:0,from:p.mesh.position.clone(),to:p.targetPos.clone()}),a&&t&&d(.25)}function h(p){for(let x=s.length-1;x>=0;x--){const _=s[x];if(_.t+=p,_.t<_.delay)continue;const g=Math.min(1,(_.t-_.delay)/.22);_.mesh.position.lerpVectors(_.from,_.to,g),_.mesh.position.y+=Math.sin(g*Math.PI)*.55,_.mesh.rotation.z=(1-g)*_.spin,_.mesh.rotation.x=(1-g)*.4,g>=1&&(_.mesh.rotation.set(-Math.PI/2,0,(Math.random()-.5)*.16),l(_),s.splice(x,1))}for(let x=r.length-1;x>=0;x--){const _=r[x];_.t+=p*4.5;const g=Math.min(1,_.t);_.prop.mesh.position.lerpVectors(_.from,_.to,g),_.prop.mesh.position.y+=Math.sin(g*Math.PI)*.35,_.prop.mesh.rotation.y+=p*4,g>=1&&(_.prop.mesh.position.copy(_.to),r.splice(x,1))}if(a&&t){try{t.step(1/60,2)}catch(x){console.warn("[physics] step error",x)}for(const x of n)try{const _=x.body.getPosition(),g=x.body.getRotation();x.mesh.position.set(_.x,_.y,_.z),x.offset&&x.mesh.position.add(x.offset),x.mesh.quaternion.set(g.x,g.y,g.z,g.w)}catch{}}}return{step:h,addCardBody:o,slapPile:c,nudgeCart:d,placeProp:u,get engine(){return a?"Box3D WASM":"Custom solver"}}}const ho=["I only charge what the market will bear.","Aged, not outdated. There is a difference.","Fine goods, fair price. The price is what I say it is.","Step right up. I sell quality, not discounts.","That card is pasteurized. Mine is aged. We are not the same.","I would never overcharge a friend. We are not friends yet.","A happy customer pays twice. It is basic arithmetic.","Mind the rind, and the bottom line.","I built this counter one honest wedge at a time.","You look like a negotiator. I love negotiators."],Ev=["Beautiful play. I applaud the craftsmanship.","A sharp mind. I respect that.","Well played — almost worth the discount."],Tv=["Nobody slam? Then nobody gets a deal.","Fine. I will wipe the counter and rebuild my margins.","That was a strategic pause. Do not call it hesitation."];function nt(i,e={}){return new et({color:i,roughness:e.roughness??.65,metalness:e.metalness??.05,...e})}function yt(i,e,t,n,s=0,r=0,a=0){const o=new j(new xt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function wv(){const e=new cu;e.absarc(0,0,1.06,0,Math.PI*2,!1);const t=[[-.7,.36,.18],[.72,.3,.16],[-.78,-.18,.17],[.78,-.22,.16],[-.46,-.56,.17],[.46,-.58,.16],[0,-.74,.14],[-.56,.72,.13],[.56,.72,.12]];for(const[l,c,d]of t){const u=new Qo;u.absarc(l,c,d,0,Math.PI*2,!0),e.holes.push(u)}const n=new El(e,{depth:.82,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.07,bevelThickness:.07,curveSegments:36});n.center();const s=new j(n,nt(15906107,{map:T_(),roughness:.58,metalness:.02}));s.castShadow=!0,s.receiveShadow=!0;const r=nt(13206556,{roughness:.85});for(const l of[-.42,.42]){const c=new j(new ci(1.04,.065,10,48),r);c.position.z=l,c.castShadow=!0,s.add(c)}const a=new j(new Pt(1.06-.01,1.06-.01,.8,48,1,!0),nt(14257186,{roughness:.82,side:Mt}));a.rotation.x=Math.PI/2,a.castShadow=!0,s.add(a);const o=nt(11037202,{roughness:1,side:Mt});for(const[l,c,d]of t){const u=new j(new ci(d,.028,8,20),o);u.position.set(l,c,.43),s.add(u)}return s}function Av(){const i=new st,e=nt(3351579,{roughness:.92}),t=new j(new _t(.1,14,10),e);t.scale.set(1.5,.62,.7),t.position.set(0,-.01,.02),t.castShadow=!0,i.add(t);for(const n of[-1,1]){const s=new iu([new U(n*.06,.01,.02),new U(n*.2,-.03,.05),new U(n*.36,.02,.06),new U(n*.49,.14,.05),new U(n*.52,.25,.02),new U(n*.44,.31,0)]),r=new j(new wl(s,26,.052,9,!1),e);r.castShadow=!0,i.add(r);const a=new j(new _t(.05,10,8),e);a.position.set(n*.44,.31,0),i.add(a)}return i}function Md(i){const e=new st,t=nt(3811871,{roughness:.95}),n=new j(new ga(.038,.2,4,10),t);return n.rotation.z=i*.34-.18,n.castShadow=!0,e.add(n),e}function Rv(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=16;for(let a=0;a<128;a+=t)for(let o=0;o<128;o+=t)e.fillStyle=(o/t+a/t)%2?"#d9534f":"#ead9b8",e.fillRect(o,a,t,t);const n=new ui(i);n.colorSpace=Lt;const s=new st,r=new j(new Nt(.44,.34),new et({map:n,side:Mt,roughness:.95}));return r.castShadow=!0,s.add(r),s.visible=!1,s}function Cv(i){const e=new st,t=nt(16447210,{roughness:.7}),n=nt(2439994,{roughness:.8});e.add(yt(.28,.3,.17,t,0,0,0)),e.add(yt(.3,.1,.19,n,0,-.18,0)),e.add(yt(.08,.32,.09,t,-i*.06,.26,.03));for(let s=0;s<3;s++)e.add(yt(.07,.17-s*.02,.08,t,i*(.04+s*.06),.16-s*.02,.02));return e}function yd(i,e,t=null){const n=new st;n.add(yt(.56,.18,.18,e,i*.28,0,0));const s=yt(.09,.2,.2,nt(15984592),i*.56,0,0);n.add(s);const r=Cv(i);return r.position.set(i*.72,-.02,.06),n.add(r),t&&(t.position.set(i*.72,-.05,.22),n.add(t)),{arm:n,glove:r}}function Pv(){const i=new st,e=nt(16513002),t=nt(14252652),n=new j(new Pt(.44,.4,.22,20),e);n.position.y=.11,n.castShadow=!0,i.add(n);const s=new j(new Pt(.52,.52,.04,22),t);return s.castShadow=!0,i.add(s),i}function Lv(){const i=new st,e=nt(2828851,{roughness:.85}),t=new j(new _t(.4,20,14,0,Math.PI*2,0,Math.PI/2),e);t.scale.y=1.15,t.position.y=.04,t.castShadow=!0,i.add(t);const n=new j(new Pt(.54,.54,.05,24),e);n.castShadow=!0,i.add(n);const s=new j(new Pt(.1,.1,.06,8),nt(15906107,{metalness:.4}));return s.rotation.x=Math.PI/2,s.position.set(0,.2,.37),i.add(s),i}function Iv(){const i=new st;i.add(yt(.52,.1,.1,nt(2439994),0,0,0));const e=new j(new Pt(.11,.11,.12,14),nt(16043368,{emissive:16043368,emissiveIntensity:.6}));return e.rotation.x=Math.PI/2,e.position.set(0,0,.08),i.add(e),i}function Dv(){const i=new st,e=nt(16043368,{metalness:.6,roughness:.3}),t=new j(new Pt(.36,.38,.1,16),e);i.add(t);for(let n=0;n<3;n++){const s=new j(new yn(.16,.3,4),nt(15906107));s.position.set((n-1)*.22,.18,0),s.rotation.y=Math.PI/4,i.add(s)}return i}function Nv(){const i=new st;return i.add(yt(.34,.44,.04,nt(10185534),0,0,0)),i.add(yt(.28,.36,.02,nt(16183778),0,0,.03)),i.add(yt(.12,.05,.05,nt(13214537,{metalness:.6}),0,.2,.04)),i}function Uv(){const i=new st,e=new j(new Pt(.025,.025,1.3,10),nt(3811352));e.position.y=-.55,i.add(e);const t=new j(new _t(.075,14,10),nt(16043368,{metalness:.7,roughness:.25}));return t.position.y=.1,i.add(t),i}function Ov(i,e){const t=new st;t.position.copy(e),i.add(t);const n=nt(2964042,{map:ld()}),s=nt(1909284,{roughness:.35,metalness:.15});for(const ie of[-.36,.36]){t.add(yt(.28,.52,.28,n,ie,.28,0));const ue=yt(.34,.14,.48,s,ie,.07,.09);t.add(ue)}const r=new st;r.position.set(0,1.48,0),t.add(r);const a=wv();a.scale.setScalar(1.02),r.add(a);const o=new st;o.position.set(0,.3,.5),r.add(o);const l=nt(16579055),c=nt(1780266),d=[];for(const ie of[-.24,.24]){const ue=new st;ue.position.set(ie,.18,0);const Le=new j(new _t(.13,16,12),l);Le.scale.set(1,1.15,.45),ue.add(Le);const Xe=new j(new _t(.055,12,10),c);Xe.position.set(0,0,.055),ue.add(Xe),o.add(ue),d.push({eye:ue,pupil:Xe})}const u=Md(-1),h=Md(1);u.position.set(-.25,.38,.035),h.position.set(.25,.38,.035),o.add(u,h);const p=Av();p.position.set(0,-.02,.05),p.scale.setScalar(1.22),o.add(p);const x=[];for(let ie=0;ie<6;ie++){const ue=new j(new _t(.045,8,6),nt(16043368,{roughness:.25,emissive:15246636,emissiveIntensity:.25}));ue.position.set(-.62+ie%3*.62,.14+Math.floor(ie/3)*.28,.42),ue.visible=!1,ue.userData.phase=ie*.7,o.add(ue),x.push(ue)}const _=yt(.14,.03,.03,c,0,-.16,.02);o.add(_);const g=nt(13214537,{metalness:.65,roughness:.3}),m=new st;m.position.set(0,-.6,.58),r.add(m),m.add(yt(.64,.34,.14,g,0,0,0));const v=new et({map:ha("BARON","AGED CHEDDAR","#19372e","#c9a349"),roughness:.4});m.add(yt(.52,.24,.03,v,0,0,.08));for(let ie=0;ie<3;ie++){const ue=new j(new Pt(.045,.045,.03,12),g);ue.rotation.x=Math.PI/2,ue.position.set(.44,.15-ie*.22,.42),r.add(ue)}const y=[],M=[];let w,E;const f=[{sleeve:nt(15984592),vest:nt(16513002,{roughness:.85})},{sleeve:nt(2964042),vest:nt(15105570,{roughness:.6})},{sleeve:nt(7021620,{roughness:.6}),vest:nt(2964042,{map:ld()})},{sleeve:nt(6171256,{roughness:.5}),vest:nt(16043368,{metalness:.4,roughness:.35})}];for(let ie=0;ie<4;ie++){const ue=new st;ue.visible=ie===0,r.add(ue),y.push(ue);const Le=f[ie];if(ie===0){const K=yt(1.24,.64,.07,Le.vest,0,-.56,.5);ue.add(K);for(const pe of[-.46,-.24,.24,.46])ue.add(yt(.06,.64,.08,nt(14252652),pe,-.56,.52));const fe=yt(.32,.14,.04,new et({map:ha("BARON","DELI","#faf6ea","#d97a6c")}),0,-.4,.55);ue.add(fe);const de=Pv();de.position.set(.36,1.06,-.05),de.rotation.z=-.16,ue.add(de),ue.add(yt(.2,.12,.06,nt(14252652),-.12,-.12,.53)),ue.add(yt(.2,.12,.06,nt(14252652),.12,-.12,.53))}else if(ie===1){ue.add(yt(1.26,.88,.07,Le.vest,0,-.34,.5)),ue.add(yt(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.18,.52)),ue.add(yt(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.58,.52));const K=Iv();K.position.set(0,.82,.42),ue.add(K)}else if(ie===2){ue.add(yt(1.28,.96,.08,Le.vest,0,-.3,.49)),ue.add(yt(.2,.6,.09,nt(7021620),-.72,-.42,.16)),ue.add(yt(.2,.6,.09,nt(7021620),.72,-.42,.16)),ue.add(yt(.16,.26,.06,nt(15984592),0,-.24,.53));const K=Lv();K.position.set(.36,.94,-.04),K.rotation.z=-.12,ue.add(K);const fe=new j(new ci(.15,.022,10,24),g);fe.position.set(.24,.34,.54),ue.add(fe)}else{ue.add(yt(1.34,1.02,.08,Le.vest,0,-.28,.49));const K=yt(.18,1.1,.1,nt(9260467),0,-.26,.54);K.rotation.z=.52,ue.add(K);for(const pe of[-.72,.72])ue.add(yt(.3,.12,.3,g,pe,.55,0));const fe=Dv();fe.position.set(0,1.02,0),ue.add(fe);const de=new j(new ci(.28,.015,8,24,Math.PI),g);de.position.set(.3,-.3,.56),de.rotation.z=-.3,ue.add(de)}const Xe=ie===1?Nv():ie===2?Uv():null;w=yd(-1,Le.sleeve,Xe),E=yd(1,Le.sleeve,null),w.arm.position.set(-.94,-.06,.12),E.arm.position.set(.94,-.06,.12);const Ze=Rv();Ze.position.set(-.72,-.16,.18),Ze.rotation.x=-.35,w.arm.add(Ze),ue.add(w.arm,E.arm),M.push({leftArm:w,rightArm:E,towel:Ze})}let S=0,R=0,A=0,N=-1,I=0,L="idle",k=0,z=!1,$=()=>{};function H(ie){$=ie}function X(ie){I=(ie%y.length+y.length)%y.length,y.forEach((ue,Le)=>{ue.visible=Le===I})}function F(){let ie=Math.floor(Math.random()*ho.length);ie===N&&(ie=(ie+1)%ho.length),N=ie,$(ho[ie]),A=2.4,R=1.4}function O(){S=.45}function ee(ie){z=!!ie,z&&L!=="clap"&&L!=="angry"&&(L="impatient",k=0)}function se(ie){return ie[Math.floor(Math.random()*ie.length)]}function Ue(){L="clap",k=0,z=!1,$(se(Ev)),A=2.2,R=1.4}function q(){L="angry",k=0,z=!1,$(se(Tv)),A=2.4}function ge(){L="celebrate",k=0,z=!1,$(se(["MATCH! Mind the rind!","Exactly the price I had in mind.","A deal beautifully aged."])),A=2,R=1.2}function Ne(ie){const ue=ie==="vice"||ie==="action";r.scale.setScalar(ue?1.05:1),d.forEach(Le=>Le.pupil.scale.setScalar(ue?1.35:1))}function Ve(ie){const ue=((ie??I)%4+4)%4;return([.95,.82,.68,.55][ue]??.95)+Math.random()*.32}function _e(ie,ue,Le){k+=ie,r.position.y=1.48+Math.sin(ue*1.7)*.045+Math.sin(ue*.45)*.02,r.rotation.y=Math.sin(ue*.55)*.1,r.rotation.z=Math.sin(ue*.38+1.2)*.045,r.rotation.x=Math.sin(ue*.31)*.02;const Xe=L==="angry"?Math.max(0,1-k/1.6):0,Ze=L==="clap"?Math.max(0,1-k/1.1):0,K=L==="celebrate"?Math.max(0,1-k/1.2):0,fe=z?.2:Xe?-.24:0;u.rotation.z=-.18+fe+Math.sin(ue*.9)*.02,h.rotation.z=.34-fe+Math.sin(ue*.8+1)*.02;for(const pe of M){const he=pe.leftArm.arm,We=pe.rightArm.arm;if(he.rotation.set(Math.sin(ue*.9)*.05,Math.sin(ue*.6)*.06,Math.sin(ue*1.4)*.1),We.rotation.set(Math.sin(ue*1.25+1)*.07,Math.sin(ue*.8+2)*.05,Math.sin(ue*1.05+.5)*.06),he.position.set(-.94,-.06,.12),We.position.set(.94,-.06,.12),pe.leftArm.glove.rotation.z=Math.sin(ue*2.1)*.12,pe.rightArm.glove.rotation.x=Math.sin(ue*1.7+1)*.1,pe.towel&&(pe.towel.visible=Xe>0),z&&(he.rotation.x-=.28,he.rotation.z+=Math.sin(ue*7)*.12,We.rotation.z-=.2,We.rotation.x+=Math.sin(ue*9)*.08),Ze>0){const Fe=Ze*Math.abs(Math.sin(k*13));he.position.x=-.94+.46*Ze,We.position.x=.94-.46*Ze,he.rotation.y+=.85*Ze+Fe*.15,We.rotation.y-=.85*Ze+Fe*.15,he.rotation.z+=Fe*.25,We.rotation.z-=Fe*.25}K>0&&(We.rotation.x-=.9*K,he.rotation.y+=.6*K),Xe>0&&(he.rotation.x-=1*Xe,he.position.z+=.34*Xe,We.rotation.z-=.55*Xe)}const de=M[I];if(S>0){S-=ie;const pe=Math.max(0,S/.45);de.rightArm.arm.rotation.x-=1.25*pe,de.rightArm.arm.position.z+=(1-pe)*.55}x.forEach((pe,he)=>{pe.visible=z||Xe>0,pe.visible&&(pe.position.y=.14+Math.floor(he/3)*.28+Math.sin(ue*3+pe.userData.phase)*.03)}),R>0?(R-=ie,p.rotation.z=Math.sin(R*16)*.22*Math.min(1,R)):p.rotation.z*=.9,d.forEach((pe,he)=>{pe.pupil.position.x=Math.sin(ue*(1+he*.2))*.025,pe.pupil.position.y=Math.sin(ue*.8+he)*.012,pe.pupil.scale.lerp(new U(1,1,1),ie*4)}),r.scale.lerp(new U(1,1,1),ie*4),A>0&&(A-=ie),Le&&A<=0&&Math.random()<ie*.05&&F()}return{root:t,onSay:H,setTier:X,taunt:F,slap:O,celebrate:ge,clap:Ue,angry:q,setImpatient:ee,reactToCall:Ne,reactionDelay:Ve,update:_e}}const Fv={market:"./assets/audio/market_loop.ogg",upbeat:"./assets/audio/upbeat_loop.ogg",vice:"./assets/audio/vice_tension.ogg",vendor:"./assets/audio/vendor_sting.mp3",march:"./assets/audio/march.mp3",victories:"./assets/audio/victories.mp3"};function Bv(){let i=null,e=!1,t=null;const n={};for(const[d,u]of Object.entries(Fv)){const h=new Audio(u);h.loop=!0,h.volume=d==="market"?.28:.25,n[d]=h}function s(){if(!i){const d=window.AudioContext||window.webkitAudioContext;d&&(i=new d)}i&&i.state==="suspended"&&i.resume()}function r(d){if(e&&(s(),!(t===d&&n[d].paused===!1))){for(const[u,h]of Object.entries(n))u!==d&&(h.pause(),h.currentTime=0);t=d,n[d].play().catch(()=>{})}}function a(){for(const d of Object.values(n))d.pause();t=null}function o(){return e=!e,e?t&&n[t].play().catch(()=>{}):a(),e}function l(d,u,h="triangle",p=.12,x=0){if(!e&&p>0||(s(),!i))return;const _=i.createOscillator(),g=i.createGain();_.type=h,_.frequency.setValueAtTime(d,i.currentTime),x&&_.frequency.exponentialRampToValueAtTime(Math.max(40,d+x),i.currentTime+u),g.gain.setValueAtTime(p,i.currentTime),g.gain.exponentialRampToValueAtTime(.001,i.currentTime+u),_.connect(g),g.connect(i.destination),_.start(),_.stop(i.currentTime+u)}function c(d=.08,u=.16){if(s(),!i)return;const h=i.createBuffer(1,Math.floor(i.sampleRate*d),i.sampleRate),p=h.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=(Math.random()*2-1)*(1-g/p.length);const x=i.createBufferSource(),_=i.createGain();_.gain.value=u,x.buffer=h,x.connect(_),_.connect(i.destination),x.start()}return{play:r,stop:a,toggle:o,get enabled(){return e},sfx:{card:()=>{c(.06,.12),l(280,.07,"triangle",.07,-80)},slap:()=>{c(.12,.28),l(160,.12,"square",.09,-90)},match:()=>{l(523,.14,"triangle",.14),setTimeout(()=>l(784,.22,"triangle",.14),90)},win:()=>{[523,659,784,1046].forEach((d,u)=>setTimeout(()=>l(d,.24,"triangle",.13),u*85))},fail:()=>{l(220,.22,"sawtooth",.09,-90)},register:()=>{l(1046,.1,"sine",.12),setTimeout(()=>l(1318,.14,"sine",.1),70)},job:()=>{l(440,.1,"triangle",.12),setTimeout(()=>l(660,.16,"triangle",.12),70)},wheel:()=>{for(let d=0;d<6;d++)setTimeout(()=>l(360+d*55,.05,"square",.05),d*60)},jobStart:()=>{l(330,.09,"square",.07),setTimeout(()=>l(494,.14,"triangle",.09),85)},tension:()=>{l(880,.04,"square",.045)},taunt:()=>{l(196,.18,"sawtooth",.06,40)}}}}function kv(i,e){const r=new Pt(.09,.09,.02,12),a=new et({color:16043368,metalness:.65,roughness:.28,emissive:7031301,emissiveIntensity:.25}),o=new xt(.09,.09,.012),l=new et({color:15261640,roughness:.7}),c=new ii(new xt(.22,.32,.012),new et({color:15984592,roughness:.6}),16);c.instanceMatrix.setUsage(lr),i.add(c);const d=new ii(r,a,48),u=new ii(o,l,64),h=new ii(new _t(.075,8,6),new Gt({color:15261640,transparent:!0,opacity:.48,depthWrite:!1}),28);d.instanceMatrix.setUsage(lr),u.instanceMatrix.setUsage(lr),h.instanceMatrix.setUsage(lr),i.add(d,u,h);const p=[],x=[],_=[],g=[],m=new Vt,v=new rt;let y=0,M=0;const w=document.createElement("div");w.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;",document.getElementById("app").appendChild(w);function E(){return new U(.88,.94,.6).unproject(e)}function f(X,F=12,O=16043368){const ee=E();for(let se=0;se<F&&p.length<48;se++){const Ue=ee.clone().sub(X).multiplyScalar(.55+Math.random()*.35);Ue.x+=(Math.random()-.5)*3.2,Ue.y+=2.5+Math.random()*2.2,Ue.z+=(Math.random()-.5)*2,p.push({p:X.clone().add(new U((Math.random()-.5)*.5,.1,(Math.random()-.5)*.4)),v:Ue,life:0,max:.85+Math.random()*.3,spin:Math.random()*8,color:O})}}function S(X,F=4){for(let O=0;O<F&&_.length<16;O++)_.push({p:X.clone(),v:new U((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*2.5),life:0,max:1+Math.random()*.4,spin:(Math.random()-.5)*10})}function R(X,F=12){for(let O=0;O<F&&g.length<28;O++)g.push({p:X.clone().add(new U((Math.random()-.5)*.5,Math.random()*.08,(Math.random()-.5)*.3)),v:new U((Math.random()-.5)*.35,.6+Math.random()*.5,(Math.random()-.5)*.3),life:0,max:1.1+Math.random()*.5})}function A(X,F=28){const O=[16043368,14252652,4038347,8368233,9260467,15984592];for(let ee=0;ee<F&&x.length<64;ee++)x.push({p:X.clone().add(new U((Math.random()-.5)*3,2.6+Math.random(),(Math.random()-.5)*2)),v:new U((Math.random()-.5)*1.6,-.6-Math.random(),(Math.random()-.5)*1.2),life:0,max:2+Math.random(),spin:Math.random()*10,color:O[ee%O.length]})}const N=new Map,I=[];function L(X,F){const O=X+(F?"g":"b");if(N.has(O))return N.get(O);const ee=document.createElement("canvas");ee.width=512,ee.height=256;const se=ee.getContext("2d"),Ue=F?"#f4cd68":"#d97a6c",q="#253b3a";se.textAlign="center",se.textBaseline="middle",se.font='700 34px "Special Elite", monospace',se.fillStyle="#f6f0e0",se.fillText(F?"BALANCE +":"BALANCE −",256,52),se.font='900 132px "Bowlby One SC", "Trebuchet MS", sans-serif',se.lineWidth=14,se.lineJoin="round",se.strokeStyle=q,se.strokeText(X,256,148),se.fillStyle=Ue,se.fillText(X,256,148);const ge=new ui(ee);return ge.colorSpace=Lt,ge.minFilter=fn,ge.magFilter=Ft,ge.anisotropy=16,ge.needsUpdate=!0,N.set(O,ge),ge}function k(X,F,O=!0){const ee=`${F>=0?"+":"−"}${Math.abs(F)}`,se=new Jd({map:L(ee,O),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ue=new ff(se);Ue.scale.set(2,1,1),Ue.position.copy(X).add(new U(1.6,1.25,.4)),Ue.renderOrder=30,i.add(Ue),I.push({sprite:Ue,life:0,max:1.6,baseY:Ue.position.y,drift:(Math.random()-.5)*.5})}function z(X="rgba(244,205,104,.32)"){w.style.background=X,w.style.opacity="1",setTimeout(()=>{w.style.opacity="0"},90)}function $(X=.08){y=Math.max(y,X),M=.28}function H(X){for(let F=p.length-1;F>=0;F--){const O=p[F];if(O.life+=X,O.v.y-=9*X,O.p.addScaledVector(O.v,X),O.life>=O.max){p.splice(F,1);continue}}for(let F=0;F<48;F++)if(F<p.length){const O=p[F];m.position.copy(O.p),m.rotation.set(Math.PI/2+O.spin*O.life,O.spin*O.life*.6,0),m.scale.setScalar(1),m.updateMatrix(),d.setMatrixAt(F,m.matrix),v.setHex(O.color),d.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),d.setMatrixAt(F,m.matrix);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);for(let F=_.length-1;F>=0;F--){const O=_[F];O.life+=X,O.v.y-=7*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&_.splice(F,1)}for(let F=0;F<16;F++){if(F<_.length){const O=_[F];m.position.copy(O.p),m.rotation.set(.2,O.spin*O.life,O.spin*O.life*.4),m.scale.setScalar(1)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),c.setMatrixAt(F,m.matrix)}c.instanceMatrix.needsUpdate=!0;for(let F=x.length-1;F>=0;F--){const O=x[F];O.life+=X,O.v.y-=2.2*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&x.splice(F,1)}for(let F=0;F<64;F++)if(F<x.length){const O=x[F];m.position.copy(O.p),m.rotation.set(O.spin*O.life,O.spin*O.life,0),m.scale.setScalar(1),m.updateMatrix(),u.setMatrixAt(F,m.matrix),v.setHex(O.color),u.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),u.setMatrixAt(F,m.matrix);u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);for(let F=g.length-1;F>=0;F--){const O=g[F];O.life+=X,O.v.y-=.12*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&g.splice(F,1)}for(let F=0;F<28;F++){if(F<g.length){const O=g[F],ee=O.life/O.max,se=(.45+ee*1.5)*(ee>.72?Math.max(0,(1-ee)/.28):1);m.position.copy(O.p),m.rotation.set(0,O.life*.8,0),m.scale.setScalar(se)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),h.setMatrixAt(F,m.matrix)}h.instanceMatrix.needsUpdate=!0;for(let F=I.length-1;F>=0;F--){const O=I[F];O.life+=X;const ee=O.life/O.max;if(ee>=1){i.remove(O.sprite),O.sprite.material.dispose(),I.splice(F,1);continue}O.sprite.position.y=O.baseY+ee*.9,O.sprite.position.x+=O.drift*X;const se=ee<.18?.6+ee/.18*.55:1.15-(ee-.18)*.12;O.sprite.scale.set(2*se,1*se,1),O.sprite.material.opacity=ee>.6?Math.max(0,(1-ee)/.4):1}y>0&&(y-=X/M*y,y<.002&&(y=0),e.position.x+=(Math.random()-.5)*y,e.position.y+=(Math.random()-.5)*y)}return{spawnCoins:f,spawnCards:S,spawnConfetti:A,spawnSteam:R,spawnRewardNumber:k,flash:z,shakeScreen:$,update:H}}const Gu="vv_meta_v1",zv=[["fortune","FORTUNE","FORTUNE cards",15,16043368],["vice","VICE","VICE cards",25,9260467],["badbreak","BAD BREAK","BAD BREAK cards",15,13222596],["lifestyle","LIFESTYLE","LIFESTYLE cards",53,14252652],["action","WILD","WILD cards",10,4038347]],Hv=[["SHOP SIGN",120],["DISPLAY CASE",180],["COOLER",260],["CHECKOUT",380],["REGISTER",520]],Gv=["Neighborhood Grocery","Discount Market","Corner Bodega","Farmers Market","Butcher Shop","Fishmonger","Cheese Shop","Health Co-op","Asian Grocery","Gas-Station Convenience","Pastel Ice Cream","Gelateria","Bubble Tea Parlour","Cookie Store","Cake Boutique","Macaron Shop","Donut Shop","Chocolate Shop","Crystal & Reiki","Apothecary","Bath & Body","Fragrance Counter","Yoga Studio Shop","Tea Shop","Barbershop","Bookstore","Vinyl Shop","Comics","Toy Store","Art Supply","Fabric & Craft","Hardware","Flower Shop","Pet Store","Post Office","Bank Branch","Laundromat","Pharmacy","Museum Gift Shop","Airport Kiosk","Taco Truck","Juice Van","Coffee Cart","Night Market","Street Bazaar","Stadium Concession","Holiday Pop-Up","Flea Market"];function Vv(){try{return JSON.parse(localStorage.getItem(Gu))||{}}catch{return{}}}function Vr(i){try{localStorage.setItem(Gu,JSON.stringify(i))}catch{}}function Wv({scene:i,market:e,game:t,audio:n,onTierPick:s}){const r=Object.assign({album:{},maxTier:0,landmarks:[0,0,0,0,0],lastSpin:"",rolls:0,spent:0},Vv()),a=document.createElement("div");a.className="meta-panel hidden",a.innerHTML=`
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`,document.getElementById("app").appendChild(a);function o(){r.landmarks.forEach((x,_)=>{for(let g=0;g<Math.min(x,6);g++)e.boardLoop.houseFor(_,g)}),e.setLandmarkLevels(r.landmarks)}function l(){const x=document.getElementById("meta-body");x.innerHTML=zv.map(([_,g,m,v,y])=>{const M=Math.min(v,r.album[_]||0),w=Math.round(M/v*100),E=Array.from({length:Math.min(9,v)},(f,S)=>`<span class="slot ${S<Math.round(M/v*9)?"filled":""}" style="--c:#${y.toString(16).padStart(6,"0")}"></span>`).join("");return`<div class="set-row"><div class="set-title">${g} <small>${m}</small></div>
        <div class="slots">${E}</div><div class="set-prog">${M} / ${v} · ${w}%</div></div>`}).join("")+'<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>'}function c(){const x=document.getElementById("meta-body");x.innerHTML=`<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${Gv.map((_,g)=>{const m=[0,1,2,3,10,14,18,40,41,25].includes(g),v=m&&g<=r.maxTier;return`<div class="shop-cell ${v?"open":""}" ${v?`data-shop="${g}"`:""}>
          <b>${g+1}. ${_}</b><small>${v?"PLAYABLE":m?"LOCKED":"SPEC ONLY"}</small></div>`}).join("")}</div>`,x.querySelectorAll("[data-shop]").forEach(_=>_.addEventListener("click",()=>{const g=+_.dataset.shop,m=[0,1,2,3,4,6,5,7,8,9][g]??0;s(m),a.classList.add("hidden")}))}function d(){const x=document.getElementById("meta-body"),_=Math.max(0,t.state.score.player);x.innerHTML=Hv.map(([g,m],v)=>{const y=r.landmarks[v],M=m*(y+1);return`<div class="set-row"><div class="set-title">${g} <small>Lv ${y}/6</small></div>
        <div class="set-prog">${"■".repeat(y)}${"□".repeat(6-y)}</div>
        <button class="buy-land" data-i="${v}" data-price="${M}" ${_<M||y>=6?"disabled":""}>UPGRADE · ${M} pts</button></div>`}).join("")+`<p class="meta-note">Balance: ${_} pts · each upgrade drops a house on the table.</p>`,x.querySelectorAll(".buy-land").forEach(g=>g.addEventListener("click",()=>{const m=+g.dataset.i,v=+g.dataset.price;r.landmarks[m]>=6||(t.spendPoints(v),r.landmarks[m]++,r.spent+=v,Vr(r),o(),d(),n.sfx.register())}))}function u(){const x=document.getElementById("meta-body"),_=new Date().toISOString().slice(0,10),g=r.lastSpin!==_;x.innerHTML=`<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${g?"One free spin per day.":"Come back tomorrow for another spin."}</p>
      <button id="spin-btn" ${g?"":"disabled"}>SPIN</button>
      <div id="wheel-result">${r.lastResult||""}</div></div>`;const m=document.getElementById("spin-btn");m&&m.addEventListener("click",()=>{r.lastSpin=_;const v=["SHIELD +1","BONUS SLAM +1","DRAW 3 CARDS","+25 BALANCE","ROLLS +5"],y=v[Math.floor(Math.random()*v.length)];r.lastResult="YOU WON: "+y,y.startsWith("SHIELD")?t.reward("shield"):y.startsWith("BONUS")?t.reward("bonus"):y.startsWith("DRAW")?t.reward("draw"):y.startsWith("+25")?t.reward("points"):r.rolls+=5,Vr(r),n.sfx.wheel(),u()})}const h={album:l,map:c,upgrades:d,wheel:u};a.querySelectorAll(".meta-tab").forEach(x=>x.addEventListener("click",()=>{a.querySelectorAll(".meta-tab").forEach(_=>_.classList.remove("active")),x.classList.add("active"),h[x.dataset.tab]()})),a.querySelector("#meta-close").addEventListener("click",()=>a.classList.add("hidden"));const p=document.createElement("button");return p.className="btn meta-open",p.textContent="🏆 TYCOON FILES",p.addEventListener("click",()=>{a.classList.toggle("hidden"),h[a.querySelector(".meta-tab.active").dataset.tab]()}),document.querySelector("#left").appendChild(p),o(),{onCardWon(x){r.album[x.type]=(r.album[x.type]||0)+1,Vr(r)},onTierComplete(x){r.maxTier=Math.max(r.maxTier,x),Vr(r)},refresh(){a.classList.contains("hidden")||h[a.querySelector(".meta-tab.active").dataset.tab]()},panel:a}}const Wr=["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"];function bd(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function Xv({decks:i,market:e,physics:t,banker:n,audio:s,ui:r,vfx:a}){let o=i.master,l=[],c=[];const d={player:[],banker:[]},u=[],h=[],p=new xt(.62,.014,.93),x={player:0,banker:0},_={player:0,banker:0},g={player:0,banker:0};let m=0,v=0,y="player",M="idle",w=!1,E=0,f=null,S=null,R=0,A=0,N=0,I=null,L=0,k=null,z="",$="hand";const H={player:0,banker:0,laps:3,steps:15},X=i.callCycle;function F(){return X[v%X.length]}function O(ae){r.log(ae)}function ee(ae,P=!1){r.banner(ae,P)}function se(){r.stats({deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,score:x.player,bankerScore:x.banker,shield:R,bonusSlam:A,tier:m,mode:$,race:{...H},tableInfo:{lastPlay:k,pile:u.length,pilePoints:u.reduce((ae,P)=>ae+(P.points||0),0),score:x.player,bankerScore:x.banker},why:z}),r.hand(d.player),r.call(F()),r.slapHot(!!f),r.job(S)}function Ue(ae=!1){for(l=bd(o.map(P=>({...P}))),d.player=[],d.banker=[],c=[],u.length=0;h.length;){const P=h.pop();P.parent?.remove(P),P.material?.dispose()}ae&&(x.player=x.banker=0,_.player=_.banker=0,g.player=g.banker=0),v=0,y="player",M="choose",f=null,S=null,R=0,A=0,N=0,I=null,k=null,z=`Tier ${m+1} begins. Call starts with ${F().toUpperCase()} — slap a matching card.`;for(let P=0;P<5;P++)d.player.push(l.pop()),d.banker.push(l.pop());$==="racer"?(H.player=0,H.banker=0,e.boardLoop.setRaceMode(!0),e.boardLoop.setRacePositions(0,0)):e.boardLoop.setRaceMode(!1),e.resetProps(),e.setJobActive(null),n.setTier(m),s.play(Wr[m%Wr.length]),ee("Your turn — slap a card down!"),O(`Tier ${m+1} begins. Call starts with ${F().toUpperCase()}.`),n.taunt(),se()}function q(){w=!0,Ue(!0)}function ge(ae){o=ae==="deck1"?i.deck1:i.master,Ue(!0),r.log(`Deck switched to ${o.length} cards.`)}function Ne(ae){m=Math.max(0,Math.min(9,ae)),e.setTier(m),n.setTier(m),Ue(!1)}function Ve(ae,P){const Ke=Nu(ae),Ce=new et({map:Ke,roughness:.6,side:Mt}),Ie=new j(p,Ce);Ie.userData.isCard=!0,Ie.castShadow=!0;const te=P==="player"?new U(0,1.15,2.2):new U(0,1.6,-1.9);return Ie.position.copy(te),e.root.parent.add(Ie),h.push(Ie),t.addCardBody(Ie,te),Ie}function _e(ae,P=1){for(let Ke=0;Ke<P;Ke++){if(!l.length){if(!c.length)break;l=bd(c.splice(0))}const Ce=l.pop();Ce&&d[ae].push(Ce)}}const ie=[["stock","bag","sample"],["sort","scan","conveyor"],["deliver","tips","flyers"],["weigh","balance","jackpot"],["scoop","toppings","counter"],["chakra","candles","tarot"],["decorate","case","box"],["taco","salsa","order"],["blend","fruit","cups"],["shelve","display","stamp"]],ue=[3,4,4,3,3,4,3,3,4,3];function Le(){if(S||(N++,N<ue[m]))return;N=0;const ae=ie[m][Math.floor(Math.random()*3)],P=Math.random()<.55?"shield":"bonus";e.resetProps(),e.setJobActive(ae),S={station:ae,reward:P,until:performance.now()+12e3,done:0};const Ke=e.jobLabel(ae);O(`JOB: ${Ke} → +${P==="shield"?"Shield":"Bonus Slam"}`),ee(`JOB! ${Ke}`,!1),s.sfx.jobStart(),se()}function Xe(ae){return!S||S.station!==ae.station||ae.done?!1:(e.completeProp(ae),t.placeProp(ae),s.sfx.job(),S.done++,S.done>=3&&(S.reward==="shield"?(R++,O("Job complete! +1 Shield (cancels next penalty draw).")):(A++,O("Job complete! +1 Bonus Slam (auto-wins next match).")),z=S.reward==="shield"?"Job complete! +1 Shield — cancels your next penalty draw.":"Job complete! +1 Bonus Slam — auto-wins your next match.",ee(S.reward==="shield"?"SHIELD EARNED!":"BONUS SLAM EARNED!",!0),s.sfx.register(),e.setJobActive(null),e.celebrateJob(),a.spawnSteam(e.heroPos,14),a.spawnConfetti(new U(0,1.4,0),24),a.flash("rgba(127,176,105,.24)"),r.pulse(),S=null),se(),!0)}function Ze(ae,P){const Ke=P==="player"?"banker":"player",Ce=(ae.text||"").toLowerCase();if(Ce.includes("swap lives"))[d[P],d[Ke]]=[d[Ke],d[P]],O(`WILD · SWAP LIVES! ${P==="player"?"You":"The Banker"} swapped entire hands.`),ee("SWAP LIVES!",!0);else if(Ce.includes("fortune hijack")){const Ie=d[Ke].findIndex(te=>te.type==="fortune");if(Ie>=0){const[te]=d[Ke].splice(Ie,1);d[P].push(te),O(`WILD · FORTUNE HIJACK! Stole "${te.text}".`)}else O("WILD · FORTUNE HIJACK! No fortune to steal.");ee("FORTUNE HIJACK!",!0)}else if(Ce.includes("pass misfortune")){const Ie=d[P].findIndex(te=>te.type==="vice"||te.type==="badbreak");if(Ie>=0){const[te]=d[P].splice(Ie,1);d[Ke].push(te),O(`WILD · PASS MISFORTUNE! Passed "${te.text}".`)}else O("WILD · PASS MISFORTUNE! Nothing to pass.");ee("PASS MISFORTUNE!",!0)}else if(Ce.includes("bury the past")){const Ie=d[P].findIndex(te=>te.type==="vice");if(Ie>=0){const[te]=d[P].splice(Ie,1);te.points=Math.abs(te.points),te.type="fortune",te.text="Virtue Restored: "+te.text,l.unshift(te),O("WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.")}else O("WILD · BURY THE PAST! No vice to bury.");ee("BURY THE PAST!",!0)}else if(Ce.includes("virtue signal")){const Ie=d[P].findIndex(te=>te.type==="vice");if(Ie>=0){const te=d[P][Ie];te.type="fortune",te.points=Math.abs(te.points),te.text="Virtue Signal: "+te.text,O("WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue."),ee("VICE → VIRTUE!",!0)}else O("WILD · VIRTUE SIGNAL! No vice to flip.")}else O(`WILD · ${ae.text}!`),ee("WILD CARD!",!0);s.sfx.wheel()}function K(ae,P="player"){if(!w||M==="tierEnd"||y!==P||M==="slapWindow")return!1;const Ke=d[P],Ce=Ke.findIndex(b=>b.id===ae);if(Ce<0)return!1;const[Ie]=Ke.splice(Ce,1);u.push(Ie),Ve(Ie,P),s.sfx.card(),n.reactToCall(Ie.type);const te=F(),bt=Ie.type==="action",Oe=Ie.type===te||bt,qe=P==="player"?"You":"The Banker",C=Ie.points>=0?`+${Ie.points}`:`${Ie.points}`;return k={who:P,card:Ie},r.focusPulse?.(),z=Oe?`${qe} played ${Ie.type.toUpperCase()} ${C} — matches ${te.toUpperCase()}! Slam the pile to take ${u.length} cards.`:`${qe} played ${Ie.type.toUpperCase()} ${C} — no match for ${te.toUpperCase()}. Call rotates.`,O(`${qe} slap "${Ie.text}" (${Ie.points>=0?"+":""}${Ie.points}) · called ${te.toUpperCase()}`),bt&&Ze(Ie,P),Oe?(M="slapWindow",f={until:performance.now()+1350,bankerAt:performance.now()+n.reactionDelay(m),card:Ie,actor:P},n.setImpatient(!0),ee(bt?"WILD! SLAM THE PILE!":"MATCH! SLAM THE PILE!",!0),s.sfx.match(),s.play(Wr[(m+1)%Wr.length])):(v=(v+1)%X.length,y=P==="player"?"banker":"player",ee(P==="player"?"No match — Banker’s turn":"No match — your turn!"),Le(),he(P)),se(),!0}function fe(ae){f=null,M="choose";const P=u.splice(0);for(const Oe of h)Oe.parent?.remove(Oe),Oe.material?.dispose();h.length=0;const Ke=ae==="player"?"banker":"player";let Ce=0,Ie=0;for(const Oe of P)Ce+=Oe.points||0,Oe.points<0&&Ie++,c.push(Oe);k=null;const te=Ce>=0?"+":"";z=ae==="player"?`You won ${P.length} cards (${te}${Ce} pts) → ${te}${Ce} added to YOUR BALANCE. Banker draws ${P.length>4?2:1}.`:`Banker won ${P.length} cards (${te}${Ce} pts) → ${te}${Ce} added to BANKER BALANCE. You draw ${P.length>4?2:1}.`,R>0&&Ke==="player"&&(z+=" Shield blocked the draw!"),x[ae]+=Ce,_[ae]+=Ie,g[ae]+=1,ae==="player"&&P.forEach(Oe=>r.onCardWon?.(Oe));let bt=P.length>4?2:1;if(R>0&&Ke==="player"&&(R--,bt=0,O("Shield blocked the penalty draw!")),_e(Ke,bt),s.sfx.slap(),s.sfx.win(),t.slapPile(),a.spawnCoins(e.pilePos,Math.min(20,8+P.length),ae==="player"?16043368:13214537),a.spawnCards(e.pilePos,3),a.spawnRewardNumber(e.pilePos,Ce,ae==="player"),a.flash(ae==="player"?"rgba(244,205,104,.32)":"rgba(141,77,179,.28)"),a.shakeScreen(ae==="player"?.07:.045),r.pulse(),n.setImpatient(!1),$==="racer"){const Oe=P.some(qe=>qe.type==="action")?2:1;if(H[ae]=Math.min(H.steps,H[ae]+Oe),e.boardLoop.setRacePositions(H.player,H.banker),O(`RACE: ${ae==="player"?"You":"The Banker"} advance ${Oe} — ${H.player}/${H.steps} to ${H.banker}/${H.steps}.`),H.player>=H.steps||H.banker>=H.steps){pe(H.player>=H.steps,"RACE FINISH");return}}ae==="player"?(n.clap(),ee(`YOU WIN THE PILE! +${Ce} pts`,!0),O(`You won ${P.length} cards (${Ce>=0?"+":""}${Ce} pts).`)):(n.celebrate(),ee(`BANKER WINS THE PILE! ${Ce} pts`,!0),O(`The Banker won ${P.length} cards (${Ce} pts).`)),v=(v+1)%X.length,y=ae,Le(),he(ae),se()}function de(ae="player"){return!f||M!=="slapWindow"?!1:ae==="player"&&A>0?(A--,O("Bonus Slam used — instant pile victory!"),fe("player"),!0):(fe(ae),!0)}function pe(ae,P="LIFE BALANCE"){M="tierEnd";const Ke=x.player,Ce=x.banker;I=ae?"player":"banker",r.onTierComplete?.(m),ee(ae?`${P}! YOU WIN!`:`THE BANKER WINS — ${P}`,!0),s.sfx.win(),a.spawnConfetti(new U(0,2,0),56),a.flash("rgba(244,205,104,.4)"),a.shakeScreen(.1),r.pulse(),r.tierEnd({tier:m,winner:I,playerScore:Ke,bankerScore:Ce,playerNeg:_.player,bankerNeg:_.banker,hasNext:m<9,reason:P})}function he(ae){if($!=="racer"&&!(d[ae].length>0)&&(_e(ae,Math.min(5,l.length)),d[ae].length===0)){const P=x.player>x.banker||x.player===x.banker&&_.player<=_.banker;pe(P)}}function We(ae,P){if(!(!w||M==="tierEnd")){if(S&&P>S.until&&(e.setJobActive(null),O("Job expired — the market moves on."),S=null),f){if(f.until-P<420&&P-L>140&&(L=P,s.sfx.tension()),P>=f.bankerAt){n.slap(),de("banker");return}if(P>=f.until){const Ke=f.actor;n.setImpatient(!1),n.angry(),s.sfx.fail(),ee("Too slow! Both players draw."),O("Nobody slammed — both draw 1."),_e("player",1),_e("banker",1),f=null,M="choose",v=(v+1)%X.length,y=Ke==="banker"?"player":"banker",se()}return}if(y==="banker"&&M==="choose"){if(E-=ae,E<=0){E=1.15+Math.random()*.45;const Ke=F();let Ce=d.banker.find(Ie=>Ie.type===Ke)||d.banker.find(Ie=>Ie.type==="action");(!Ce||Math.random()<.35)&&(Ce=d.banker[Math.floor(Math.random()*d.banker.length)]),Ce?K(Ce.id,"banker"):(y="player",se())}}else y==="player"&&(E=1.15+Math.random()*.45)}}function Fe(ae){x.player=Math.max(0,x.player-ae),se()}function ot(ae){ae==="shield"?R++:ae==="bonus"?A++:ae==="draw"?_e("player",3):ae==="points"&&(x.player+=25),se()}function ut(ae){const P=ae||ie[m][0],Ke="shield";e.resetProps(),e.setJobActive(P),S={station:P,reward:Ke,until:performance.now()+12e3,done:0},O(`JOB: ${e.jobLabel(P)} → +Shield`),se()}return{start:q,sync:se,playCard:K,slam:de,handlePropClick:Xe,update:We,setDeck:ge,setTier:Ne,newRound:Ue,forceJob:ut,spendPoints:Fe,reward:ot,setMode(ae){return $=ae==="racer"?"racer":"hand",Ue(!1),ee($==="racer"?"RUSH HOUR RACERS — first to 15 tiles wins!":"HAND RACE — empty your hand!"),$},get state(){return{phase:M,turn:y,call:F(),tier:m,score:x,negative:_,wins:g,job:S,slapWindow:f,mode:$,race:{...H},deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,shield:R,bonusSlam:A}}}}const Yv=document.getElementById("app"),un=new c_({antialias:!0,powerPreference:"high-performance"});un.setPixelRatio(Math.min(window.devicePixelRatio,2));un.setSize(window.innerWidth,window.innerHeight);un.shadowMap.enabled=!0;un.shadowMap.type=Ed;un.outputColorSpace=Lt;un.toneMapping=ol;un.toneMappingExposure=.78;Yv.appendChild(un.domElement);const tn=new $d,$v=new ir(un);tn.environment=$v.fromScene(new d_,.04).texture;tn.environmentIntensity=.35;tn.background=new rt(1911852);tn.fog=new Sl(1911852,14,30);const Bn=new Sn(56,window.innerWidth/window.innerHeight,.1,60);Bn.position.set(0,2.65,5.1);Bn.lookAt(0,1.15,-.8);const qv=new rp(15782560,5201756,.45);tn.add(qv);const yi=new lp(16767392,.95);yi.position.set(5,9,6);yi.castShadow=!0;yi.shadow.mapSize.set(2048,2048);yi.shadow.camera.left=-12;yi.shadow.camera.right=12;yi.shadow.camera.top=12;yi.shadow.camera.bottom=-12;tn.add(yi);const wt=i=>document.getElementById(i),$s=wt("modal"),Os=wt("banner"),fo=wt("log"),il=wt("hand"),sl=wt("banker-say"),Vu=wt("slap");let ta=0,Fs=!1,cs=0,Ht,en;const Li={stats(i){wt("stat-deck").textContent=i.deck,wt("stat-pile").textContent=i.pile,wt("stat-hand").textContent=i.hand,wt("stat-score").textContent=i.score+(i.shield?" 🛡":"")+(i.bonusSlam?" ⚡":""),wt("stat-banker").textContent=i.bankerScore,wt("tier-name").textContent=en.tierName;const e=wt("racebar");i.mode==="racer"?(e.classList.remove("hidden"),wt("race-you").textContent=i.race.player,wt("race-bank").textContent=i.race.banker,wt("race-fill").style.width=Math.round(i.race.player/i.race.steps*100)+"%",wt("race-banker-mark").style.left=Math.round(i.race.banker/i.race.steps*100)+"%"):e.classList.add("hidden"),i.tableInfo&&Li.table(i.tableInfo),i.why&&Li.why(i.why)},table(i){const e=wt("table-ticket");if(!i.lastPlay){e.innerHTML=`<span class="pile-pts">ON THE TABLE</span> · Pile empty · <span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`;return}const t=i.lastPlay,n=t.card.points>=0?`+${t.card.points}`:`${t.card.points}`,s=t.who==="player"?"YOU":"BANKER",r=t.who==="player"?"who you":"who";e.innerHTML=`<span class="${r}">${s}</span> played <span class="card-name">${t.card.text}</span> · ${t.card.type.toUpperCase()} ${n} pts · <span class="pile-pts">PILE ${i.pile} (${i.pilePoints>=0?"+":""}${i.pilePoints})</span><span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`},why(i){wt("why").textContent=i},focusPulse(){cs=1.25},hand(i){il.innerHTML="";const e=Math.min(152,Math.floor((window.innerWidth*.94-(i.length-1)*10)/Math.max(1,i.length))),t=Math.max(74,e),n=Math.round(t*1.5),s=wt("preview");s.classList.remove("on"),i.forEach((r,a)=>{const o=M_(r),l=document.createElement("div");l.className="hand-card",l.dataset.cardId=r.id,l.style.width=t+"px",l.style.height=n+"px",l.style.backgroundImage=`url(${o})`,l.title=`${r.text} (${r.points>=0?"+":""}${r.points})`;const c=document.createElement("div");c.className="tag",c.textContent=`${a+1} · ${r.type.toUpperCase()} ${r.points>=0?"+":""}${r.points}`,l.appendChild(c),l.addEventListener("mouseenter",()=>{s.style.backgroundImage=`url(${o})`,s.innerHTML=`<div class="cap">${r.text} · ${r.points>=0?"+":""}${r.points} pts</div>`,s.classList.add("on")}),l.addEventListener("mouseleave",()=>s.classList.remove("on")),l.addEventListener("click",()=>{s.classList.remove("on"),Ht.playCard(r.id,"player")}),il.appendChild(l)})},call(i){document.querySelectorAll(".call-word").forEach(e=>{e.classList.toggle("active",e.dataset.type===i)}),en?.boardLoop.setActive(i)},banner(i,e){Os.textContent=i,Os.className=e?"match":"",e&&(Os.style.animation="none",Os.offsetWidth,Os.style.animation="")},log(i){const e=document.createElement("div");for(e.textContent=i,fo.prepend(e);fo.children.length>30;)fo.lastChild.remove()},say(i){sl.textContent=i,sl.classList.add("on"),ta=2.6},slapHot(i){Vu.classList.toggle("hot",i)},pulse(){const i=wt("stat-score");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse"),setTimeout(()=>i.classList.remove("pulse"),500)},job(i){const e=wt("job");if(!i){e.classList.remove("on");return}e.classList.add("on"),e.innerHTML=`<b>JOB (${i.done}/3)</b><br>${en.jobLabel(i.station)}<br><small>Reward: ${i.reward==="shield"?"Shield":"Bonus Slam"}</small>`},tierEnd(i){const e=i.winner==="player"?"You cleared the tier!":"The Cheese-Wheel Banker takes this tier.";$s.classList.remove("hidden"),$s.querySelector(".card-modal").innerHTML=`
      <h2>${i.winner==="player"?"Delightful!":"Aged & Smug!"}</h2>
      <div class="sub">${e}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${i.playerScore}</b> pts (${i.playerNeg} negative cards)<br/>
        The Banker: <b>${i.bankerScore}</b> pts (${i.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${i.hasNext?"Enter Next Tier":"Play Again from Tier 1"}</button>
    `,wt("next-tier").addEventListener("click",()=>{if($s.classList.add("hidden"),i.hasNext){const t=i.tier+1;document.querySelectorAll("#tiers .btn").forEach(n=>n.classList.toggle("active",+n.dataset.tier===t)),applyTierAtmosphere(t),Ht.setTier(t)}else document.querySelectorAll("#tiers .btn").forEach(t=>t.classList.toggle("active",+t.dataset.tier==0)),applyTierAtmosphere(0),Ht.setTier(0)})}};async function Kv(){try{await document.fonts.ready}catch{}await g_(),en=vv(tn);const i=await bv(en),e=Ov(tn,en.bankerPos),t=Bv(),n=kv(tn,Bn);Ht=Xv({decks:rd,market:en,physics:i,banker:e,audio:t,ui:Li,vfx:n});const s=Wv({scene:tn,market:en,game:Ht,audio:t,onTierPick(f){r(f),document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.toggle("active",+S.dataset.tier===f)),Ht.setTier(f)}});Li.onCardWon=f=>s.onCardWon(f),Li.onTierComplete=f=>s.onTierComplete(f),e.onSay(f=>{Li.say(f),t.sfx.taunt()}),Li.log(`Physics: ${i.engine}. Deck: ${rd.master.length} cards.`),Ht.sync(),window.__vv={camera:Bn,scene:tn,market:en,banker:e,physics:i,game:Ht,audio:t};function r(f){const S=en.tierSky;tn.background=new rt(S),tn.fog.color.setHex(S),tn.fog.near=f===2?18:14,tn.fog.far=f===2?38:30}r(0);const a=new dp,o=new me;function l(f,S,R="point"){return o.x=f/window.innerWidth*2-1,o.y=-(S/window.innerHeight)*2+1,a.setFromCamera(o,Bn),{origin:a.ray.origin.clone(),direction:a.ray.direction.clone(),action:R}}function c(f){a.set(f.origin,f.direction);const S=en.props.filter(A=>!A.done).map(A=>A.mesh),R=a.intersectObjects([...S,en.island,e.root],!0);for(const A of R){let N=A.object;for(;N;){if(N.userData?.id){const I=en.props.find(L=>L.id===N.userData.id);if(I&&Ht.handlePropClick(I))return"job"}N=N.parent}if(d(A.object,e.root))return e.taunt(),"taunt";if(d(A.object,en.island)&&Ht.slam("player"))return"slap"}return"none"}function d(f,S){let R=f;for(;R;){if(R===S)return!0;R=R.parent}return!1}window.__vvInteract=(f,S,R)=>c(l(f,S,R)),un.domElement.addEventListener("pointerdown",f=>{$s.classList.contains("hidden")&&c(l(f.clientX,f.clientY,"slap"))});let u=0,h=0,p=0,x=0,_=!1,g=0,m=0;un.domElement.addEventListener("pointermove",f=>{_&&(h=cr.clamp(h-(f.clientX-g)*.004,-.55,.55),x=cr.clamp(x-(f.clientY-m)*.003,-.18,.25),g=f.clientX,m=f.clientY)}),un.domElement.addEventListener("pointerdown",f=>{_=!0,g=f.clientX,m=f.clientY}),window.addEventListener("pointerup",()=>{_=!1});const v={};window.addEventListener("keydown",f=>{v[f.code]=!0,f.code==="Space"&&(f.preventDefault(),Ht.slam("player"));const S=/^Digit([1-9])$/.exec(f.code);if(S){const R=il.children[+S[1]-1];R&&R.click()}}),window.addEventListener("keyup",f=>{v[f.code]=!1}),Vu.addEventListener("click",()=>Ht.slam("player")),wt("start").addEventListener("click",()=>{$s.classList.add("hidden"),t.play("market"),Ht.start()}),wt("music-btn").addEventListener("click",f=>{const S=t.toggle();f.target.textContent=`Music: ${S?"On":"Off"}`,S&&t.play(["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"][Ht.state.tier])}),wt("view-btn").addEventListener("click",f=>{Fs=!Fs,f.target.textContent=Fs?"View: Table Focus":"View: Wide",f.target.classList.toggle("active",Fs)}),wt("mode-btn").addEventListener("click",f=>{const S=Ht.state.mode==="racer"?"hand":"racer";Ht.setMode(S),f.target.textContent=S==="racer"?"Mode: Rush Hour":"Mode: Hand Race"}),wt("deck-btn").addEventListener("click",f=>{const S=f.target.textContent.includes("118");f.target.textContent=S?"Deck: 58":"Deck: 118",Ht.setDeck(S?"deck1":"master")}),document.querySelectorAll("#tiers .btn").forEach(f=>{f.addEventListener("click",()=>{document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.remove("active")),f.classList.add("active"),r(+f.dataset.tier),Ht.setTier(+f.dataset.tier)})}),window.addEventListener("resize",()=>{Bn.aspect=window.innerWidth/window.innerHeight,Bn.updateProjectionMatrix(),un.setSize(window.innerWidth,window.innerHeight)});const y=new up;let M=0;const w=new U(0,1.15,-.8);function E(){requestAnimationFrame(E);const f=Math.min(y.getDelta(),.05);M+=f;const S=performance.now();u+=(h-u)*f*6,p+=(x-p)*f*6;const R=new U(0,2.65,5.1);v.KeyA&&(R.x-=f*2.4),v.KeyD&&(R.x+=f*2.4),v.KeyW&&(R.z-=f*2),v.KeyS&&(R.z+=f*2),R.x=cr.clamp(R.x,-3.2,3.2),R.z=cr.clamp(R.z,3,6.2),cs>0&&(cs=Math.max(0,cs-f));const A=cs>0?Math.sin((1.25-cs)/1.25*Math.PI)*.8:0,N=Fs?1:A,I=new U(R.x*.75,2.15,3.35+(R.z-5.1)*.5),L=R.lerp(I,N),k=new U(Math.sin(u)*5*(1-N*.65),1.15+p*3-N*.12,-.8+N*.42);Bn.position.lerp(L,f*6),w.lerp(k,f*6),Bn.lookAt(w),i.step(f),n.update(f),en.boardLoop.update(f,M),en.update(f,M),e.update(f,M,Ht.state.phase!=="tierEnd"),Ht.update(f,S),ta>0&&(ta-=f,ta<=0&&sl.classList.remove("on")),un.render(tn,Bn)}E()}Kv();export{yv as _};
