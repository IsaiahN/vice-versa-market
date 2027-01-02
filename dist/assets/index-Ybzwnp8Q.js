(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const pl="188",rh=0,tc=1,ah=2,Qr=1,Dd=2,Vs=3,Oi=0,hn=1,_t=2,gs=0,Ys=1,nc=2,ic=3,sc=4,oh=5,us=100,lh=101,ch=102,dh=103,uh=104,hh=200,fh=201,ph=202,mh=203,Nd=204,Ud=205,gh=206,xh=207,_h=208,vh=209,Sh=210,Mh=211,yh=212,bh=213,Eh=214,yo=0,bo=1,Eo=2,er=3,wo=4,To=5,Ao=6,Ro=7,ml=0,wh=1,Th=2,li=0,Od=1,Fd=2,Bd=3,gl=4,kd=5,zd=6,Hd=7,Gd=300,Ei=301,Fi=302,jr=303,ea=304,_s=1e3,si=1001,Co=1002,Bt=1003,La=1004,rc=1005,kt=1006,Ah=1007,mn=1008,Mn=1009,Vd=1010,Wd=1011,tr=1012,xl=1013,Xn=1014,En=1015,Yn=1016,_l=1017,vl=1018,vs=1020,Xd=35902,Yd=35899,$d=1021,qd=1022,Vn=1023,ui=1026,ni=1027,Sl=1028,Ml=1029,Bi=1030,yl=1031,bl=1033,ta=33776,na=33777,ia=33778,sa=33779,Po=35840,Lo=35841,Io=35842,Do=35843,No=36196,Uo=37492,Oo=37496,Fo=37488,Bo=37489,da=37490,ko=37491,zo=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,Yo=37814,$o=37815,qo=37816,Ko=37817,Jo=37818,Zo=37819,Qo=37820,jo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,ua=36285,rl=36286,Rh=3200,ha=0,Ch=1,yi="",Dt="srgb",fa="srgb-linear",pa="linear",Tt="srgb",Ia=7680,Ph=519,Lh=512,Ih=513,Dh=514,Kd=515,Nh=516,Uh=517,Jd=518,Zd=519,Qd=35044,mr=35048,ac="300 es",Un=2e3,nr=2001;function Oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){const i=ir("canvas");return i.style.display="block",i}const oc={};function ma(...i){const e="THREE."+i.shift();console.log(e,...i)}function jd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=jd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=jd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){const e=i.join(" ");e in oc||(oc[e]=!0,tt(...i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const kh={[yo]:yo,[Eo]:Ao,[wo]:wo,[er]:To,[bo]:bo,[Ao]:Eo,[Ro]:Ro,[To]:er};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const $s=Math.PI/180,sr=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function El(i,e){return(i%e+e)%e}function zh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hh(i,e,t){return i!==e?(t-i)/(e-i):0}function qs(i,e,t){return(1-t)*i+t*e}function Gh(i,e,t,n){return qs(i,e,1-Math.exp(-t*n))}function Vh(i,e=1){return e-Math.abs(El(i,e*2)-e)}function Wh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $h(i,e){return i+Math.random()*(e-i)}function qh(i){return i*(.5-Math.random())}function Kh(i){i!==void 0&&(lc=i);let e=lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jh(i){return i*$s}function Zh(i){return i*sr}function Qh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ef(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*d,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ya(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ya(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ya(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const gr={DEG2RAD:$s,RAD2DEG:sr,generateUUID:fi,clamp:dt,euclideanModulo:El,mapLinear:zh,inverseLerp:Hh,lerp:qs,damp:Gh,pingpong:Vh,smoothstep:Wh,smootherstep:Xh,randInt:Yh,randFloat:$h,randFloatSpread:qh,seededRandom:Kh,degToRad:Jh,radToDeg:Zh,isPowerOfTwo:Qh,ceilPowerOfTwo:jh,floorPowerOfTwo:ga,setQuaternionFromProperEuler:ef,normalize:Tl,denormalize:wl};class pe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==p||d!==x){let g=l*h+c*p+d*x+u*_;g<0&&(h=-h,p=-p,x=-x,_=-_,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,u=u*m+_*o}else{l=l*m+h*o,c=c*m+p*o,d=d*m+x*o,u=u*m+_*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+d*u+l*p-c*h,e[t+1]=l*x+d*h+c*u-o*p,e[t+2]=c*x+d*p+o*h-l*u,e[t+3]=d*x-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u-h*p*x;break;case"YXZ":this._x=h*d*u+c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u+h*p*x;break;case"ZXY":this._x=h*d*u-c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u-h*p*x;break;case"ZYX":this._x=h*d*u-c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u+h*p*x;break;case"YZX":this._x=h*d*u+c*p*x,this._y=c*p*u+h*d*x,this._z=c*d*x-h*p*u,this._w=c*d*u-h*p*x;break;case"XZY":this._x=h*d*u-c*p*x,this._y=c*p*u-h*d*x,this._z=c*d*x+h*p*u,this._w=c*d*u+h*p*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Da=new D,cc=new Es;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],x=n[8],_=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],T=s[2],E=s[5],f=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*y+l*E,r[6]=a*m+o*M+l*f,r[1]=c*_+d*v+u*T,r[4]=c*g+d*y+u*E,r[7]=c*m+d*M+u*f,r[2]=h*_+p*v+x*T,r[5]=h*g+p*y+x*E,r[8]=h*m+p*M+x*f,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,x=t*u+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=u*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new st,dc=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){const i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:dc,fromXYZ:uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:dc,fromXYZ:uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const pt=tf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class nf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=ir("canvas")),Xi.width=e.width,Xi.height=e.height;const s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ir("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sf=0;class Al{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let rf=0;const Oa=new D;class Zt extends Gi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=si,s=si,r=kt,a=mn,o=Vn,l=Mn,c=Zt.DEFAULT_ANISOTROPY,d=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=fi(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Gd;Zt.DEFAULT_ANISOTROPY=1;class Nt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=dt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,T=(m+1)/2,E=(d+h)/4,f=(u+_)/4,S=(x+g)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=f/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-_)/v,this.z=(h-d)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Al(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends af{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class eu extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class of extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class At{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g)}set(e,t,n,s,r,a,o,l,c,d,u,h,p,x,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*u,x=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,x=c*d,_=c*u;t[0]=h+_*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-x,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,x=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,x=o*d,_=o*u;t[0]=l*d,t[4]=x*c-p,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,x=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=x*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+x,t[10]=h-_*u}else if(e.order==="XZY"){const h=a*l,p=a*c,x=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),xi.crossVectors(n,xn),xi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),xi.crossVectors(n,xn)),xi.normalize(),xr.crossVectors(xn,xi),s[0]=xi.x,s[4]=xr.x,s[8]=xn.x,s[1]=xi.y,s[5]=xr.y,s[9]=xn.y,s[2]=xi.z,s[6]=xr.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],x=n[2],_=n[6],g=n[10],m=n[14],v=n[3],y=n[7],M=n[11],T=n[15],E=s[0],f=s[4],S=s[8],R=s[12],A=s[1],I=s[5],k=s[9],N=s[13],G=s[2],O=s[6],H=s[10],z=s[14],V=s[3],F=s[7],U=s[11],ee=s[15];return r[0]=a*E+o*A+l*G+c*V,r[4]=a*f+o*I+l*O+c*F,r[8]=a*S+o*k+l*H+c*U,r[12]=a*R+o*N+l*z+c*ee,r[1]=d*E+u*A+h*G+p*V,r[5]=d*f+u*I+h*O+p*F,r[9]=d*S+u*k+h*H+p*U,r[13]=d*R+u*N+h*z+p*ee,r[2]=x*E+_*A+g*G+m*V,r[6]=x*f+_*I+g*O+m*F,r[10]=x*S+_*k+g*H+m*U,r[14]=x*R+_*N+g*z+m*ee,r[3]=v*E+y*A+M*G+T*V,r[7]=v*f+y*I+M*O+T*F,r[11]=v*S+y*k+M*H+T*U,r[15]=v*R+y*N+M*z+T*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],x=e[3],_=e[7],g=e[11],m=e[15],v=l*p-c*h,y=o*p-c*u,M=o*h-l*u,T=a*p-c*d,E=a*h-l*d,f=a*u-o*d;return t*(_*v-g*y+m*M)-n*(x*v-g*T+m*E)+s*(x*y-_*T+m*f)-r*(x*M-_*E+g*f)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],x=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,y=t*l-s*a,M=t*c-r*a,T=n*l-s*o,E=n*c-r*o,f=s*c-r*l,S=d*_-u*x,R=d*g-h*x,A=d*m-p*x,I=u*g-h*_,k=u*m-p*_,N=h*m-p*g,G=v*N-y*k+M*I+T*A-E*R+f*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/G;return e[0]=(o*N-l*k+c*I)*O,e[1]=(s*k-n*N-r*I)*O,e[2]=(_*f-g*E+m*T)*O,e[3]=(h*E-u*f-p*T)*O,e[4]=(l*A-a*N-c*R)*O,e[5]=(t*N-s*A+r*R)*O,e[6]=(g*M-x*f-m*y)*O,e[7]=(d*f-h*M+p*y)*O,e[8]=(a*k-o*A+c*S)*O,e[9]=(n*A-t*k-r*S)*O,e[10]=(x*E-_*M+m*v)*O,e[11]=(u*M-d*E-p*v)*O,e[12]=(o*R-a*I-l*S)*O,e[13]=(t*I-n*R+s*S)*O,e[14]=(_*y-x*T-g*v)*O,e[15]=(d*T-u*y+h*v)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,x=r*u,_=a*d,g=a*u,m=o*u,v=l*c,y=l*d,M=l*u,T=n.x,E=n.y,f=n.z;return s[0]=(1-(_+m))*T,s[1]=(p+M)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(h+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(x+y)*f,s[9]=(g-v)*f,s[10]=(1-(h+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length();const o=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);const c=1/a,d=1/o,u=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=d,Cn.elements[5]*=d,Cn.elements[6]*=d,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Un)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===nr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s);let x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Un)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===nr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yi=new D,Cn=new At,lf=new D(0,0,0),cf=new D(1,1,1),xi=new D,xr=new D,xn=new D,hc=new At,fc=new Es;class hi{constructor(e=0,t=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let df=0;const pc=new D,$i=new Es,qn=new At,_r=new D,Ps=new D,uf=new D,hf=new Es,mc=new D(1,0,0),gc=new D(0,1,0),xc=new D(0,0,1),_c={type:"added"},ff={type:"removed"},qi={type:"childadded",child:null},Fa={type:"childremoved",child:null};let Ba=!0,ka=!0;class Wt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new D,t=new hi,n=new Es,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new st}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Ba,this.matrixWorldAutoUpdate=ka,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(mc,e)}rotateY(e){return this.rotateOnAxis(gc,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return pc.copy(e).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mc,e)}translateY(e){return this.translateOnAxis(gc,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ps,_r,this.up):qn.lookAt(_r,Ps,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(qn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),qi.child=e,this.dispatchEvent(qi),qi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ba}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ba=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ka}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ka=e}}Wt.DEFAULT_UP=new D(0,1,0);class Ze extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=El(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ha(a,r,e+1/3),this.g=Ha(a,r,e),this.b=Ha(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return pt.workingToColorSpace(tn.copy(this),e),Math.round(dt(tn.r*255,0,255))*65536+Math.round(dt(tn.g*255,0,255))*256+Math.round(dt(tn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Dt){pt.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Ci),Pn.s===0&&(Pn.h=Ci.h),Ci.s===0&&(Ci.h=Pn.h);const n=qs(Pn.h,Ci.h,t),s=qs(Pn.s,Ci.s,t),r=qs(Pn.l,Ci.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new rt;rt.NAMES=tu;class Cl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new Cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class nu extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new D,Kn=new D,Ga=new D,Jn=new D,Ki=new D,Ji=new D,vc=new D,Va=new D,Wa=new D,Xa=new D,Ya=new Nt,$a=new Nt,qa=new Nt;class ii{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),Kn.subVectors(n,t),Ga.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(Kn),l=Ln.dot(Ga),c=Kn.dot(Kn),d=Kn.dot(Ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,x=(a*d-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ya.setScalar(0),$a.setScalar(0),qa.setScalar(0),Ya.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ya,r.x),a.addScaledVector($a,r.y),a.addScaledVector(qa,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),Kn.subVectors(e,t),Ln.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Ln.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,n),Ji.subVectors(r,n),Va.subVectors(e,n);const l=Ki.dot(Va),c=Ji.dot(Va);if(l<=0&&c<=0)return t.copy(n);Wa.subVectors(e,s);const d=Ki.dot(Wa),u=Ji.dot(Wa);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Ki,a);Xa.subVectors(e,r);const p=Ki.dot(Xa),x=Ji.dot(Xa);if(x>=0&&p<=x)return t.copy(r);const _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Ji,o);const g=d*x-p*u;if(g<=0&&u-d>=0&&p-x>=0)return vc.subVectors(r,s),o=(u-d)/(u-d+(p-x)),t.copy(s).addScaledVector(vc,o);const m=1/(g+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(Ki,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ls),Sr.subVectors(this.max,Ls),Zi.subVectors(e.a,Ls),Qi.subVectors(e.b,Ls),ji.subVectors(e.c,Ls),!Ka(mf,Zi,Qi,ji,Sr)))return!1;_i.subVectors(Qi,Zi),vi.subVectors(ji,Qi),Pi.subVectors(Zi,ji);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Pi.z,Pi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Pi.z,0,-Pi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Pi.y,Pi.x,0];return Ka(t,Zi,Qi,ji,Sr)?(Mr.crossVectors(_i,vi),t=[Mr.x,Mr.y,Mr.z],Ka(t,Zi,Qi,ji,Sr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new D,new D,new D,new D,new D,new D,new D,new D],In=new D,vr=new Vi,Zi=new D,Qi=new D,ji=new D,_i=new D,vi=new D,Pi=new D,Ls=new D,Sr=new D,Mr=new D,Li=new D,mf=[1,0,0,0,1,0,0,0,1];function Ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),d=n.dot(Li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Gt=new D,yr=new pe;let gf=0;class di extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?ya(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tl(e,this.array)}}class iu extends di{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class su extends di{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mt extends di{constructor(e,t,n){super(new Float32Array(e),t,n)}}const xf=new Vi,Is=new D,Ja=new D;class ur{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Ja)),this.expandByPoint(Is.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _f=0;const yn=new At,Za=new Wt,es=new D,_n=new Vi,Ds=new Vi,Bn=new D,br=new D,Er=new D;class an extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?su:iu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,_n.min),Er.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(_n.min,Ds.min),Er.addVectors(_n.max,Ds.max),_n.expandByPoint(br),_n.expandByPoint(Er)):(_n.expandByPoint(Ds.min),_n.expandByPoint(Ds.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Bn.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),Bn.add(es)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new di(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const d=new D,u=new D,h=new D,p=new pe,x=new pe,_=new pe,g=new D,m=new D;function v(R,A,I){c[R]=c[A]=c[I]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),u.sub(d),h.sub(d),x.sub(p),_.sub(p);const k=1/(x.x*_.y-_.x*x.y);isFinite(k)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(k),m.copy(h).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(k),o[R].add(g),o[A].add(g),o[I].add(g),l[R].add(m),l[A].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const I=y[R],k=I.start,N=I.count;for(let G=k,O=Math.min(e.count,k+N);G<O;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const M=new D,T=new D,E=new D,f=new D;function S(R){E.fromBufferAttribute(s,R),f.copy(E);const A=o[R];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),T.crossVectors(f,A);const k=T.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,u=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let m=0;m<d;m++)h[x++]=c[p++]}return new di(h,d,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qd,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Sc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new D;class xa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ya(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new di(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tl(e,this.data.array)}}const Qa=new D,Sf=new D,Mf=new st;class Mi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Qa.subVectors(n,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mf.getNormalMatrix(e),s=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let yf=0;class Wi extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Ys,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Ud,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ru extends Wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ts;const Ns=new D,ns=new D,is=new D,ss=new pe,Us=new pe,au=new At,wr=new D,Os=new D,Tr=new D,Mc=new pe,ja=new pe,yc=new pe;class bf extends Wt{constructor(e=new ru){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new an;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vf(t,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new xa(n,3,0,!1)),ts.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=ts,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ar(wr.set(-.5,-.5,0),is,a,ns,s,r),Ar(Os.set(.5,-.5,0),is,a,ns,s,r),Ar(Tr.set(.5,.5,0),is,a,ns,s,r),Mc.set(0,0),ja.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(wr,Os,Tr,!1,Ns);if(o===null&&(Ar(Os.set(-.5,.5,0),is,a,ns,s,r),ja.set(0,1),o=e.ray.intersectTriangle(wr,Tr,Os,!1,Ns),o===null))return;const l=e.ray.origin.distanceTo(Ns);l<e.near||l>e.far||t.push({distance:l,point:Ns.clone(),uv:ii.getInterpolation(Ns,wr,Os,Tr,Mc,ja,yc,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ar(i,e,t,n,s,r){ss.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Us.x=r*ss.x-s*ss.y,Us.y=s*ss.x+r*ss.y):Us.copy(ss),i.copy(e),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(au)}const Qn=new D,eo=new D,Rr=new D,Cr=new D;class ou{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eo.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(eo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),d=Math.abs(1-a*a);let u,h,p,x;if(d>0)if(u=a*l-o,h=a*o-l,x=r*d,u>=0)if(h>=-x)if(h<=x){const _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=x?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eo).addScaledVector(Rr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,x=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(d);let f,S,R,A,I,k,N,G,O,H,z,V;if(M>=T&&M>=E?(R=l,k=u,O=x,V=m,l>=0?(f=c,S=d,A=h,I=p,N=_,G=g,H=v,z=y):(f=d,S=c,A=p,I=h,N=g,G=_,H=y,z=v)):T>=E?(R=c,k=h,O=_,V=v,c>=0?(f=d,S=l,A=p,I=u,N=g,G=x,H=y,z=m):(f=l,S=d,A=u,I=p,N=x,G=g,H=m,z=y)):(R=d,k=p,O=g,V=y,d>=0?(f=l,S=c,A=u,I=h,N=x,G=_,H=m,z=v):(f=c,S=l,A=h,I=u,N=_,G=x,H=v,z=m)),R===0)return null;const F=f/R,U=S/R,ee=1/R,se=A-F*k,Ne=I-U*k,J=N-F*O,ge=G-U*O,De=H-F*V,Ve=z-U*V,_e=De*ge-Ve*J,ie=se*Ve-Ne*De,he=J*Ne-ge*se;if(s){if(_e<0||ie<0||he<0)return null}else if((_e<0||ie<0||he<0)&&(_e>0||ie>0||he>0))return null;const Ie=_e+ie+he;if(Ie===0)return null;const Xe=ee*(_e*k+ie*O+he*V);return(Ie>0?Xe<0:Xe>0)?null:this.at(Xe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bc=new At,Ii=new ou,Pr=new ur,Ec=new D,Lr=new D,Ir=new D,Dr=new D,wc=new D,Tc=new D,Ac=new D,Nr=new pe,Ur=new pe,Or=new pe,to=new Nt,Fr=new Nt,Rc=new D,Br=new D;class q extends Wt{constructor(e=new an,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Fr.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(to.fromBufferAttribute(a[c],t),o?Fr.addScaledVector(to,u):Fr.addScaledVector(to.sub(n),u))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Pr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Pr,Ec)===null||Ii.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(bc.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const g=h[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){const E=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=kr(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){const v=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=kr(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const g=h[x],m=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){const E=M,f=M+1,S=M+2;s=kr(this,m,e,n,c,d,u,E,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){const v=g,y=g+1,M=g+2;s=kr(this,a,e,n,c,d,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ef(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Br.copy(o),Br.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Lr),i.getVertexAttribute("position",l,Ir),i.getVertexAttribute("position",c,Dr);const d=Ef(i,e,t,n,Lr,Ir,Dr,Rc);if(d){const u=new D;ii.getBarycoord(Rc,Lr,Ir,Dr,u),s&&(i.getVertexAttribute("uv",o,Nr),i.getVertexAttribute("uv",l,Ur),i.getVertexAttribute("uv",c,Or),d.uv=new pe().addScaledVector(Nr,u.x).addScaledVector(Ur,u.y).addScaledVector(Or,u.z)),r&&(i.getVertexAttribute("uv1",o,Nr),i.getVertexAttribute("uv1",l,Ur),i.getVertexAttribute("uv1",c,Or),d.uv1=new pe().addScaledVector(Nr,u.x).addScaledVector(Ur,u.y).addScaledVector(Or,u.z)),a&&(i.getVertexAttribute("normal",o,wc),i.getVertexAttribute("normal",l,Tc),i.getVertexAttribute("normal",c,Ac),d.normal=new D().addScaledVector(wc,u.x).addScaledVector(Tc,u.y).addScaledVector(Ac,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};ii.getNormal(Lr,Ir,Dr,h.normal),d.face=h,d.barycoord=u}return d}class lu extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Bt,d=Bt,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cc extends di{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rs=new At,Pc=new At,zr=[],Lc=new Vi,wf=new At,Fs=new q,Bs=new ur;class ai extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Lc.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(Lc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Bs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Pc.multiplyMatrices(n,rs),Fs.matrixWorld=Pc,Fs.raycast(e,zr);for(let a=0,o=zr.length;a<o;a++){const l=zr[a];l.instanceId=r,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lu(new Float32Array(s*this.count),s,this.count,Sl,En));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Di=new ur,Tf=new pe(.5,.5),Hr=new D;class rr{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],x=r[8],_=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-d,m-x,T-v).normalize(),s[1].setComponents(c+a,p+d,m+x,T+v).normalize(),s[2].setComponents(c+o,p+u,m+_,T+y).normalize(),s[3].setComponents(c-o,p-u,m-_,T-y).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,p-h,m-g,T-M).normalize();else if(s[4].setComponents(c-l,p-h,m-g,T-M).normalize(),t===Un)s[5].setComponents(c+l,p+h,m+g,T+M).normalize();else if(t===nr)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=Tf.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Hr.x=s.normal.x>0?e.max.x:e.min.x,Hr.y=s.normal.y>0?e.max.y:e.min.y,Hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ic=new At;class Pl{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rr),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Pl().copy(this)}}class cu extends Zt{constructor(e=[],t=Ei,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pi extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss extends Zt{constructor(e,t,n=Xn,s,r,a,o=Bt,l=Bt,c,d=ui,u=1){if(d!==ui&&d!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class du extends Ss{constructor(e,t=Xn,n=Ei,s,r,a=Bt,o=Bt,l,c=ui){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uu extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vt extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(u,2));function x(_,g,m,v,y,M,T,E,f,S,R){const A=M/f,I=T/S,k=M/2,N=T/2,G=E/2,O=f+1,H=S+1;let z=0,V=0;const F=new D;for(let U=0;U<H;U++){const ee=U*I-N;for(let se=0;se<O;se++){const Ne=se*A-k;F[_]=Ne*v,F[g]=ee*y,F[m]=G,c.push(F.x,F.y,F.z),F[_]=0,F[g]=0,F[m]=E>0?1:-1,d.push(F.x,F.y,F.z),u.push(se/f),u.push(1-U/S),z+=1}}for(let U=0;U<S;U++)for(let ee=0;ee<f;ee++){const se=h+ee+O*U,Ne=h+ee+O*(U+1),J=h+(ee+1)+O*(U+1),ge=h+(ee+1)+O*U;l.push(se,Ne,ge),l.push(Ne,J,ge),V+=6}o.addGroup(p,V,R),p+=V,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ba extends an{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,p=2*u+h,x=n*2+r,_=s+1,g=new D,m=new D;for(let v=0;v<=x;v++){let y=0,M=0,T=0,E=0;if(v<=n){const R=v/n,A=R*Math.PI/2;M=-d-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),y=R*u}else if(v<=n+r){const R=(v-n)/r;M=-d+R*t,T=e,E=0,y=u+R*h}else{const R=(v-n-r)/n,A=R*Math.PI/2;M=d+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),y=u+h+R*u}const f=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=-.5/s:v===x&&(S=.5/s);for(let R=0;R<=s;R++){const A=R/s,I=A*Math.PI*2,k=Math.sin(I),N=Math.cos(I);m.x=-T*N,m.y=M,m.z=T*k,o.push(m.x,m.y,m.z),g.set(-T*N,E,T*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,f)}if(v>0){const R=(v-1)*_;for(let A=0;A<s;A++){const I=R+A,k=R+A+1,N=v*_+A,G=v*_+A+1;a.push(I,k,N),a.push(k,G,N)}}}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Et extends an{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],p=[];let x=0;const _=[],g=n/2;let m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function v(){const M=new D,T=new D;let E=0;const f=(t-e)/n;for(let S=0;S<=r;S++){const R=[],A=S/r,I=A*(t-e)+e;for(let k=0;k<=s;k++){const N=k/s,G=N*l+o,O=Math.sin(G),H=Math.cos(G);T.x=I*O,T.y=-A*n+g,T.z=I*H,u.push(T.x,T.y,T.z),M.set(O,f,H).normalize(),h.push(M.x,M.y,M.z),p.push(N,1-A),R.push(x++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const A=_[R][S],I=_[R+1][S],k=_[R+1][S+1],N=_[R][S+1];(e>0||R!==0)&&(d.push(A,I,N),E+=3),(t>0||R!==r-1)&&(d.push(I,k,N),E+=3)}c.addGroup(m,E,0),m+=E}function y(M){const T=x,E=new pe,f=new D;let S=0;const R=M===!0?e:t,A=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*A,0),h.push(0,A,0),p.push(.5,.5),x++;const I=x;for(let k=0;k<=s;k++){const G=k/s*l+o,O=Math.cos(G),H=Math.sin(G);f.x=R*H,f.y=g*A,f.z=R*O,u.push(f.x,f.y,f.z),h.push(0,A,0),E.x=O*.5+.5,E.y=H*.5*A+.5,p.push(E.x,E.y),x++}for(let k=0;k<s;k++){const N=T+k,G=I+k;M===!0?d.push(G,G+1,N):d.push(G+1,G,N),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gn extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new gn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ea extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new D,M=new D,T=new D;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],M),p(t[E+2],T),l(y,M,T,v)}function l(v,y,M,T){const E=T+1,f=[];for(let S=0;S<=E;S++){f[S]=[];const R=v.clone().lerp(M,S/E),A=y.clone().lerp(M,S/E),I=E-S;for(let k=0;k<=I;k++)k===0&&S===E?f[S][k]=R:f[S][k]=R.clone().lerp(A,k/I)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const A=Math.floor(R/2);R%2===0?(h(f[S][A+1]),h(f[S+1][A]),h(f[S][A])):(h(f[S][A+1]),h(f[S+1][A+1]),h(f[S+1][A]))}}function c(v){const y=new D;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function d(){const v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(M,1-T)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],T=a[v+4],E=Math.max(y,M,T),f=Math.min(y,M,T);E>.9&&f<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function x(){const v=new D,y=new D,M=new D,T=new D,E=new pe,f=new pe,S=new pe;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),E.set(a[A+0],a[A+1]),f.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(v).add(y).add(M).divideScalar(3);const I=g(T);_(E,A+0,v,I),_(f,A+2,y,I),_(S,A+4,M,I)}}function _(v,y,M,T){T<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.vertices,e.indices,e.radius,e.detail)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],h=n[s+1]-d,p=(a-d)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new At;for(let p=0;p<=e;p++){const x=p/e;s[p]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ll extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Af extends Ll{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Il(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,p*=d,s(a,o,h,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Dc=new D,Nc=new D,no=new Il,io=new Il,so=new Il;class hu extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),no.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,x,_,g),io.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,x,_,g),so.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,x,_,g)}else this.curveType==="catmullrom"&&(no.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),io.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),so.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(no.calc(l),io.calc(l),so.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Rf(i,e){const t=1-i;return t*t*e}function Cf(i,e){return 2*(1-i)*i*e}function Pf(i,e){return i*i*e}function Ks(i,e,t,n){return Rf(i,e)+Cf(i,t)+Pf(i,n)}function Lf(i,e){const t=1-i;return t*t*t*e}function If(i,e){const t=1-i;return 3*t*t*i*e}function Df(i,e){return 3*(1-i)*i*i*e}function Nf(i,e){return i*i*i*e}function Js(i,e,t,n,s){return Lf(i,e)+If(i,t)+Df(i,n)+Nf(i,s)}class fu extends $n{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,s.x,r.x,a.x,o.x),Js(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Uf extends $n{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(e,s.x,r.x,a.x,o.x),Js(e,s.y,r.y,a.y,o.y),Js(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pu extends $n{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Of extends $n{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mu extends $n{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends $n{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y),Ks(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,l.x,c.x,d.x,u.x),Uc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var _a=Object.freeze({__proto__:null,ArcCurve:Af,CatmullRomCurve3:hu,CubicBezierCurve:fu,CubicBezierCurve3:Uf,EllipseCurve:Ll,LineCurve:pu,LineCurve3:Of,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:xu});class Ff extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class al extends Ff{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new pu(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new mu(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new fu(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Ll(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _u extends al{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new al().fromJSON(s))}return this}}function Bf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=vu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Vf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<s;h+=t){const p=i[h],x=i[h+1];p<o&&(o=p),x<l&&(l=x),p>d&&(d=p),x>u&&(u=x)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return ar(r,a,t,o,l,c,0),a}function vu(i,e,t,n,s){let r;if(s===ep(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Oc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Oc(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(lr(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||Ot(t.prev,t,t.next)===0)){if(lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(i,e,t,n,s,r,a){if(!i)return;!a&&r&&qf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?zf(i,n,s,r):kf(i)){e.push(l.i,i.i,c.i),lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hf(ki(i),e),ar(i,e,t,n,s,r,2)):a===2&&Gf(i,e,t,n,s,r):ar(ki(i),e,t,n,s,r,1);break}}}function kf(i){const e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c);let x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=h&&x.y>=u&&x.y<=p&&Ws(s,o,r,l,a,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function zf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,p=Math.min(o,l,c),x=Math.min(d,u,h),_=Math.max(o,l,c),g=Math.max(d,u,h),m=ol(p,x,e,t,n),v=ol(_,g,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&Ws(o,d,l,u,c,h,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&Ws(o,d,l,u,c,h,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&Ws(o,d,l,u,c,h,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&Ws(o,d,l,u,c,h,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ms(n,s)&&Mu(n,t,t.next,s)&&or(n,s)&&or(s,n)&&(e.push(n.i,t.i,s.i),lr(t),lr(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function Gf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zf(a,o)){let l=yu(a,o);a=ki(a,a.next),l=ki(l,l.next),ar(a,e,t,n,s,r,0),ar(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=vu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jf(c))}s.sort(Wf);for(let r=0;r<s.length;r++)t=Xf(s[r],t);return t}function Wf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Xf(i,e){const t=Yf(i,e);if(!t)return e;const n=yu(t,i);return ki(n,n.next),ki(t,t.next)}function Yf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Su(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);or(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&$f(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function $f(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function qf(i,e,t,n){let s=i;do s.z===0&&(s.z=ol(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kf(s)}function Kf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ol(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Su(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Su(i,e,t,n,s,r,a,o)}function Zf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qf(i,e)&&(or(i,e)&&or(e,i)&&jf(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Ms(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function Mu(i,e,t,n){const s=Vr(Ot(i,e,t)),r=Vr(Ot(i,e,n)),a=Vr(Ot(t,n,i)),o=Vr(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&Gr(i,t,e)||r===0&&Gr(i,n,e)||a===0&&Gr(t,i,n)||o===0&&Gr(t,e,n))}function Gr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vr(i){return i>0?1:i<0?-1:0}function Qf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function or(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function jf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yu(i,e){const t=ll(i.i,i.x,i.y),n=ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oc(i,e,t,n){const s=ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class tp{static triangulate(e,t,n=2){return Bf(e,t,n)}}class ps{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ps.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Fc(e),Bc(n,e);let a=e.length;t.forEach(Fc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bc(n,t[l]);const o=tp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Fc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Dl extends an{constructor(e=new _u([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:np;let y,M=!1,T,E,f,S;if(m){y=m.getSpacedPoints(d),M=!0,h=!1;const K=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(d,K),E=new D,f=new D,S=new D}h||(g=0,p=0,x=0,_=0);const R=o.extractPoints(c);let A=R.shape;const I=R.holes;!ps.isClockWise(A)&&(A=A.reverse());for(let K=0,fe=I.length;K<fe;K++){const ue=I[K];ps.isClockWise(ue)&&(I[K]=ue.reverse())}function N(K){const ue=10000000000000001e-36;let me=K[0];for(let de=1;de<=K.length;de++){const We=de%K.length,Fe=K[We],ot=Fe.x-me.x,ut=Fe.y-me.y,re=ot*ot+ut*ut,P=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(me.x),Math.abs(me.y)),Ke=ue*P*P;if(re<=Ke){K.splice(We,1),de--;continue}me=Fe}}N(A),I.forEach(N);const G=I.length,O=A;for(let K=0;K<G;K++){const fe=I[K];A=A.concat(fe)}function H(K,fe,ue){return fe||mt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(fe,ue)}const z=A.length;function V(K,fe,ue){let me,de,We;const Fe=K.x-fe.x,ot=K.y-fe.y,ut=ue.x-K.x,re=ue.y-K.y,P=Fe*Fe+ot*ot,Ke=Fe*re-ot*ut;if(Math.abs(Ke)>Number.EPSILON){const Ce=Math.sqrt(P),Le=Math.sqrt(ut*ut+re*re),te=fe.x-ot/Ce,wt=fe.y+Fe/Ce,Ue=ue.x-re/Le,$e=ue.y+ut/Le,C=((Ue-te)*re-($e-wt)*ut)/(Fe*re-ot*ut);me=te+Fe*C-K.x,de=wt+ot*C-K.y;const b=me*me+de*de;if(b<=2)return new pe(me,de);We=Math.sqrt(b/2)}else{let Ce=!1;Fe>Number.EPSILON?ut>Number.EPSILON&&(Ce=!0):Fe<-Number.EPSILON?ut<-Number.EPSILON&&(Ce=!0):Math.sign(ot)===Math.sign(re)&&(Ce=!0),Ce?(me=-ot,de=Fe,We=Math.sqrt(P)):(me=Fe,de=ot,We=Math.sqrt(P/2))}return new pe(me/We,de/We)}const F=[];for(let K=0,fe=O.length,ue=fe-1,me=K+1;K<fe;K++,ue++,me++)ue===fe&&(ue=0),me===fe&&(me=0),F[K]=V(O[K],O[ue],O[me]);const U=[];let ee,se=F.concat();for(let K=0,fe=G;K<fe;K++){const ue=I[K];ee=[];for(let me=0,de=ue.length,We=de-1,Fe=me+1;me<de;me++,We++,Fe++)We===de&&(We=0),Fe===de&&(Fe=0),ee[me]=V(ue[me],ue[We],ue[Fe]);U.push(ee),se=se.concat(ee)}let Ne;if(g===0)Ne=ps.triangulateShape(O,I);else{const K=[],fe=[];for(let ue=0;ue<g;ue++){const me=ue/g,de=p*Math.cos(me*Math.PI/2),We=x*Math.sin(me*Math.PI/2)+_;for(let Fe=0,ot=O.length;Fe<ot;Fe++){const ut=H(O[Fe],F[Fe],We);ie(ut.x,ut.y,-de),me===0&&K.push(ut)}for(let Fe=0,ot=G;Fe<ot;Fe++){const ut=I[Fe];ee=U[Fe];const re=[];for(let P=0,Ke=ut.length;P<Ke;P++){const Ce=H(ut[P],ee[P],We);ie(Ce.x,Ce.y,-de),me===0&&re.push(Ce)}me===0&&fe.push(re)}}Ne=ps.triangulateShape(K,fe)}const J=Ne.length,ge=x+_;for(let K=0;K<z;K++){const fe=h?H(A[K],se[K],ge):A[K];M?(f.copy(T.normals[0]).multiplyScalar(fe.x),E.copy(T.binormals[0]).multiplyScalar(fe.y),S.copy(y[0]).add(f).add(E),ie(S.x,S.y,S.z)):ie(fe.x,fe.y,0)}for(let K=1;K<=d;K++)for(let fe=0;fe<z;fe++){const ue=h?H(A[fe],se[fe],ge):A[fe];M?(f.copy(T.normals[K]).multiplyScalar(ue.x),E.copy(T.binormals[K]).multiplyScalar(ue.y),S.copy(y[K]).add(f).add(E),ie(S.x,S.y,S.z)):ie(ue.x,ue.y,u/d*K)}for(let K=g-1;K>=0;K--){const fe=K/g,ue=p*Math.cos(fe*Math.PI/2),me=x*Math.sin(fe*Math.PI/2)+_;for(let de=0,We=O.length;de<We;de++){const Fe=H(O[de],F[de],me);ie(Fe.x,Fe.y,u+ue)}for(let de=0,We=I.length;de<We;de++){const Fe=I[de];ee=U[de];for(let ot=0,ut=Fe.length;ot<ut;ot++){const re=H(Fe[ot],ee[ot],me);M?ie(re.x,re.y+y[d-1].y,y[d-1].x+ue):ie(re.x,re.y,u+ue)}}}De(),Ve();function De(){const K=s.length/3;if(h){let fe=0,ue=z*fe;for(let me=0;me<J;me++){const de=Ne[me];he(de[2]+ue,de[1]+ue,de[0]+ue)}fe=d+g*2,ue=z*fe;for(let me=0;me<J;me++){const de=Ne[me];he(de[0]+ue,de[1]+ue,de[2]+ue)}}else{for(let fe=0;fe<J;fe++){const ue=Ne[fe];he(ue[2],ue[1],ue[0])}for(let fe=0;fe<J;fe++){const ue=Ne[fe];he(ue[0]+z*d,ue[1]+z*d,ue[2]+z*d)}}n.addGroup(K,s.length/3-K,0)}function Ve(){const K=s.length/3;let fe=0;_e(O,fe),fe+=O.length;for(let ue=0,me=I.length;ue<me;ue++){const de=I[ue];_e(de,fe),fe+=de.length}n.addGroup(K,s.length/3-K,1)}function _e(K,fe){let ue=K.length;for(;--ue>=0;){const me=ue;let de=ue-1;de<0&&(de=K.length-1);for(let We=0,Fe=d+g*2;We<Fe;We++){const ot=z*We,ut=z*(We+1),re=fe+me+ot,P=fe+de+ot,Ke=fe+de+ut,Ce=fe+me+ut;Ie(re,P,Ke,Ce)}}}function ie(K,fe,ue){l.push(K),l.push(fe),l.push(ue)}function he(K,fe,ue){Xe(K),Xe(fe),Xe(ue);const me=s.length/3,de=v.generateTopUV(n,s,me-3,me-2,me-1);je(de[0]),je(de[1]),je(de[2])}function Ie(K,fe,ue,me){Xe(K),Xe(fe),Xe(me),Xe(fe),Xe(ue),Xe(me);const de=s.length/3,We=v.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);je(We[0]),je(We[1]),je(We[3]),je(We[1]),je(We[2]),je(We[3])}function Xe(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function je(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ip(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _a[s.type]().fromJSON(s)),new Dl(n,e.options)}}const np={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],p=e[s*3+1],x=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-u),new pe(h,1-x),new pe(_,1-m)]:[new pe(o,1-l),new pe(d,1-u),new pe(p,1-x),new pe(g,1-m)]}};function ip(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ws extends Ea{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ws(e.radius,e.detail)}}class Nl extends Ea{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nl(e.radius,e.detail)}}class Lt extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],x=[],_=[],g=[];for(let m=0;m<d;m++){const v=m*h-a;for(let y=0;y<c;y++){const M=y*u-r;x.push(M,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;p.push(y,M,E),p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ui extends an{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,p=new D,x=new pe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,d.push(x.x,x.y)}u+=h}for(let _=0;_<s;_++){const g=_*(n+1);for(let m=0;m<n;m++){const v=m+g,y=v,M=v+n+1,T=v+n+2,E=v+1;o.push(y,M,E),o.push(M,T,E)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class St extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new D,h=new D,p=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){const v=[],y=m/n,M=a+y*o,T=e*Math.cos(M),E=Math.sqrt(e*e-T*T);let f=0;m===0&&a===0?f=.5/t:m===n&&l===Math.PI&&(f=-.5/t);for(let S=0;S<=t;S++){const R=S/t,A=s+R*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),x.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),g.push(R+f,1-y),v.push(c++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=d[m][v+1],M=d[m][v],T=d[m+1][v],E=d[m+1][v+1];(m!==0||a>0)&&p.push(y,M,E),(m!==n-1||l<Math.PI)&&p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class On extends an{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new D,p=new D,x=new D;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),x.subVectors(p,h).normalize(),d.push(x.x,x.y,x.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){const m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ul extends an{constructor(e=new gu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new pe;let d=new D;const u=[],h=[],p=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),m()}function g(y){d=e.getPointAt(y/t,d);const M=a.normals[y],T=a.binormals[y];for(let E=0;E<=s;E++){const f=E/s*Math.PI*2,S=Math.sin(f),R=-Math.cos(f);l.x=R*M.x+S*T.x,l.y=R*M.y+S*T.y,l.z=R*M.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const T=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),f=(s+1)*y+M,S=(s+1)*(y-1)+M;x.push(T,E,S),x.push(E,f,S)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ul(new _a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ys(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(kc(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=ys(i[t]);for(const s in n)e[s]=n[s]}return e}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const rp={clone:ys,merge:cn};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lp extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cp extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dp extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class up extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ro={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class hp{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fp=new hp;class Ol{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";const as=new WeakMap;class pp extends Ol{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ro.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=as.get(a);u===void 0&&(u=[],as.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=ir("img");function l(){d(),t&&t(this);const u=as.get(this)||[];for(let h=0;h<u.length;h++){const p=u[h];p.onLoad&&p.onLoad(this)}as.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),ro.remove(`image:${e}`);const h=as.get(this)||[];for(let p=0;p<h.length;p++){const x=h[p];x.onError&&x.onError(u)}as.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Eu extends Ol{constructor(e){super(e)}load(e,t,n,s){const r=new Zt,a=new pp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Fl extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mp extends Fl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ao=new At,Hc=new D,Gc=new D;class wu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ao,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wr=new D,Xr=new Es,kn=new D;class Tu extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,Xr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Wr,Xr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Si=new D,Vc=new pe,Wc=new pe;class bn extends Tu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Wc),t.subVectors(Wc,Vc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gp extends wu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}}class Au extends Fl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ru extends Tu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xp extends wu{constructor(){super(new Ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _p extends Fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new xp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const os=-90,ls=1;class Bl extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(os,ls,e,t);s.layers=this.layers,this.add(s);const r=new bn(os,ls,e,t);r.layers=this.layers,this.add(r);const a=new bn(os,ls,e,t);a.layers=this.layers,this.add(a);const o=new bn(os,ls,e,t);o.layers=this.layers,this.add(o);const l=new bn(os,ls,e,t);l.layers=this.layers,this.add(l);const c=new bn(os,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class vp extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Xc=new At;class Sp{constructor(e,t,n=0,s=1/0){this.ray=new ou(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return cl(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cl(e[s],this,n,t);return n.sort(Yc),n}}function Yc(i,e){return i.distance-e.distance}function cl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)cl(r[a],e,t,!0)}}class Mp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,tt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function $c(i,e,t,n){const s=yp(n);switch(t){case $d:return i*e;case Sl:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case qd:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Po:case Io:return Math.max(i,8)*Math.max(e,8)/2;case No:case Uo:case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case da:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(i){switch(i){case Mn:case Vd:return{byteLength:1,components:1};case tr:case Wd:case Yn:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case Xn:case xl:case En:return{byteLength:4,components:1};case Xd:case Yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);function Cu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bp(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let p=0;for(let x=1;x<h.length;x++){const _=h[p],g=h[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,h[p]=g)}h.length=p+1;for(let x=0,_=h.length;x<_;x++){const g=h[x];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,M0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Ep,alphahash_pars_fragment:wp,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Ip,batching_vertex:Dp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Op,iridescence_fragment:Fp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:Yp,common:$p,defaultnormal_vertex:qp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Qp,colorspace_fragment:jp,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:u0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:S0,lights_physical_pars_fragment:M0,lights_fragment_begin:y0,lights_fragment_maps:b0,lights_fragment_end:E0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:I0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:O0,morphcolor_vertex:F0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:z0,normal_fragment_begin:H0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:Z0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:dm,skinning_vertex:um,skinnormal_vertex:hm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:vm,uv_pars_vertex:Sm,uv_vertex:Mm,worldpos_vertex:ym,background_vert:bm,background_frag:Em,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Lm,distance_frag:Im,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:Um,linedashed_frag:Om,meshbasic_vert:Fm,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:Ym,meshphysical_vert:$m,meshphysical_frag:qm,meshtoon_vert:Km,meshtoon_frag:Jm,points_vert:Zm,points_frag:Qm,shadow_vert:jm,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng};class kl extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vt(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:gs});r.uniforms.tEquirect.value=t;const a=new q(s,r),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=kt),new Bl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Pu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bl(1,10,null),this._boxMesh=new q(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function va(i,e,t){return new kl(i,{minFilter:mn,generateMipmaps:e,type:Yn,colorSpace:fa,depthBuffer:t})}function Ts(i,e,t){return new zi({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:hn,blending:gs,depthTest:!1,depthWrite:!1})}function qc(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kc(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ig=256,Jc=256,sg=512;class rg{constructor(e){this._cubeMapGenerator=new Pu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ga(6/r),16),ig),o=Math.min(2*a,Jc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=va(a,!1,!1),n.texture.minFilter=kt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ag());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ei||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ga(s),Jc),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=va(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function ag(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Gn={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Gn.physical={uniforms:cn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Yr={r:0,b:0,g:0},og=new At,Lu=new st;Lu.set(-1,0,0,0,1,0,0,0,1);function lg(i,e,t,n,s,r){const a=new rt(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,p=new WeakMap,x=null;function _(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){const f=E.mapping;(f===Ei||f===Fi||f===jr||f===ea)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(T):E=e.get(E)}return E}function g(T){const E=T.background;let f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));const S=T.backgroundBlurriness;if(f.texture!==E||f.version!==E.pmremVersion||f.blurriness!==S){const R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new rg(i)),f.renderTarget=x.fromTexture(E,S,f.renderTarget),f.texture!==E&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),E.addEventListener("dispose",f.onTextureDispose),f.texture=E),f.version=E.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function m(T){let E=!1;const f=_(T);f===null?y(a,o):f&&f.isColor&&(y(f,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,E){const f=_(E);f&&f.isCubeTexture?(c===void 0&&(c=new q(new vt(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:ys(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(E.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=pt.getTransfer(f.colorSpace)!==Tt,(d!==f||u!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new q(new Lt(2,2),new zi({name:"BackgroundMaterial",uniforms:ys(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pt.getTransfer(f.colorSpace)!==Tt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,u=f.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,E){T.getRGB(Yr,bu(i)),t.buffers.color.setClear(Yr.r,Yr.g,Yr.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:m,addToRenderList:v,dispose:M}}function cg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(I,k,N,G,O){let H=!1;const z=u(I,G,N,k);r!==z&&(r=z,c(r.object)),H=p(I,G,N,O),H&&x(I,G,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(I,k,N,G),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function u(I,k,N,G){const O=G.wireframe===!0;let H=n[k.id];H===void 0&&(H={},n[k.id]=H);const z=I.isInstancedMesh===!0?I.id:0;let V=H[z];V===void 0&&(V={},H[z]=V);let F=V[N.id];F===void 0&&(F={},V[N.id]=F);let U=F[O];return U===void 0&&(U=h(l()),F[O]=U),U}function h(I){const k=[],N=[],G=[];for(let O=0;O<t;O++)k[O]=0,N[O]=0,G[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:G,object:I,attributes:{},index:null}}function p(I,k,N,G){const O=r.attributes,H=k.attributes;let z=0;const V=N.getAttributes();for(const F in V)if(V[F].location>=0){const ee=O[F];let se=H[F];if(se===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function x(I,k,N,G){const O={},H=k.attributes;let z=0;const V=N.getAttributes();for(const F in V)if(V[F].location>=0){let ee=H[F];ee===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));const se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),O[F]=se,z++}r.attributes=O,r.attributesNum=z,r.index=G}function _(){const I=r.newAttributes;for(let k=0,N=I.length;k<N;k++)I[k]=0}function g(I){m(I,0)}function m(I,k){const N=r.newAttributes,G=r.enabledAttributes,O=r.attributeDivisors;N[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),O[I]!==k&&(i.vertexAttribDivisor(I,k),O[I]=k)}function v(){const I=r.newAttributes,k=r.enabledAttributes;for(let N=0,G=k.length;N<G;N++)k[N]!==I[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function y(I,k,N,G,O,H,z){z===!0?i.vertexAttribIPointer(I,k,N,O,H):i.vertexAttribPointer(I,k,N,G,O,H)}function M(I,k,N,G){_();const O=G.attributes,H=N.getAttributes(),z=k.defaultAttributeValues;for(const V in H){const F=H[V];if(F.location>=0){let U=O[V];if(U===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){const ee=U.normalized,se=U.itemSize,Ne=e.get(U);if(Ne===void 0)continue;const J=Ne.buffer,ge=Ne.type,De=Ne.bytesPerElement,Ve=ge===i.INT||ge===i.UNSIGNED_INT||U.gpuType===xl;if(U.isInterleavedBufferAttribute){const _e=U.data,ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,he=U.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie,_e.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)g(F.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ie=0;Ie<F.locationSize;Ie++)y(F.location+Ie,se/F.locationSize,ge,ee,ie*De,(he+se/F.locationSize*Ie)*De,Ve)}else{if(U.isInstancedBufferAttribute){for(let _e=0;_e<F.locationSize;_e++)m(F.location+_e,U.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let _e=0;_e<F.locationSize;_e++)g(F.location+_e);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _e=0;_e<F.locationSize;_e++)y(F.location+_e,se/F.locationSize,ge,ee,se*De,se/F.locationSize*_e*De,Ve)}}else if(z!==void 0){const ee=z[V];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(F.location,ee);break;case 3:i.vertexAttrib3fv(F.location,ee);break;case 4:i.vertexAttrib4fv(F.location,ee);break;default:i.vertexAttrib1fv(F.location,ee)}}}}v()}function T(){R();for(const I in n){const k=n[I];for(const N in k){const G=k[N];for(const O in G){const H=G[O];for(const z in H)d(H[z].object),delete H[z];delete G[O]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const N in k){const G=k[N];for(const O in G){const H=G[O];for(const z in H)d(H[z].object),delete H[z];delete G[O]}}delete n[I.id]}function f(I){for(const k in n){const N=n[k];for(const G in N){const O=N[G];if(O[I.id]===void 0)continue;const H=O[I.id];for(const z in H)d(H[z].object),delete H[z];delete O[I.id]}}}function S(I){for(const k in n){const N=n[k],G=I.isInstancedMesh===!0?I.id:0,O=N[G];if(O!==void 0){for(const H in O){const z=O[H];for(const V in z)d(z[V].object),delete z[V];delete O[H]}delete N[G],Object.keys(N).length===0&&delete n[k]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function dg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ug(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Vn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const S=f===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Mn&&f!==En&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(tt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:E}}function hg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Mi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const x=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{const v=r?0:n,y=v*4;let M=m.clippingState||null;l.value=M,M=d(x,h,y,p);for(let T=0;T!==y;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,x){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,x!==!0||g===null){const m=p+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Zc=256,fg=3,pg=20,Iu=256,Du=16,mg=3,gg=new D,xg=new rt;class cr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=gg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(xg));const g=new Bl(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=x,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,ga(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Fi?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=va(e,!1,!1),n=Math.log2(e)-fg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=va(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=vg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Du);for(let a=0;a<=n;a++){const o=cr.lodToRoughness(a,n);if(a>n-mg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function _g(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iu}u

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
	`)}function vg(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Du}},`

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
	`)}function Sg(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pg}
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
	`)}function Mg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===jr||p===ea)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const _=new kl(x.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,x=p===jr||p===ea,_=p===Ei||p===Fi;if(x||_){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new cr(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new cr(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===jr?h.mapping=Ei:p===ea&&(h.mapping=Fi),h}function l(h){let p=0;const x=6;for(let _=0;_<x;_++)h[_]!==void 0&&p++;return p===x}function c(h){const p=h.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(x){const _=x.attributes;for(const g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(x){const _=x.index,g=x.attributes.position;let m=0;if(g===void 0)return;const v=_!==null?_.count:g.count-1,y=g.count>=65535?su:iu,M=new y(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){const f=_.array;m=_.version;for(let S=0,R=0;S<v;S+=3){const A=f[S+0],I=f[S+1],k=f[S+2];T[R++]=A,T[R++]=I,T[R++]=I,T[R++]=k,T[R++]=k,T[R++]=A}}else{m=g.version;for(let f=0,S=0;f<v;f+=3){const R=f+0,A=f+1,I=f+2;T[S++]=R,T[S++]=A,T[S++]=A,T[S++]=I,T[S++]=I,T[S++]=R}}M.version=m;const E=r.get(x);E&&e.remove(E),r.set(x,M)}function h(x){const _=r.get(x);if(_){const g=x.index;g!==null&&_.version<g.version&&u(x)}else u(x);return r.get(x)}function p(){for(const x in s){const _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function Eg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function wg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tg(i,e,t){const n=new WeakMap,s=new Nt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let R=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*T*4*u),f=new eu(E,M,T,u);f.type=En,f.needsUpdate=!0;const S=y*4;for(let A=0;A<u;A++){const I=g[A],k=m[A],N=v[A],G=M*T*4*A;for(let O=0;O<I.count;O++){const H=O*S;p===!0&&(s.fromBufferAttribute(I,O),E[G+H+0]=s.x,E[G+H+1]=s.y,E[G+H+2]=s.z,E[G+H+3]=0),x===!0&&(s.fromBufferAttribute(k,O),E[G+H+4]=s.x,E[G+H+5]=s.y,E[G+H+6]=s.z,E[G+H+7]=0),_===!0&&(s.fromBufferAttribute(N,O),E[G+H+8]=s.x,E[G+H+9]=s.y,E[G+H+10]=s.z,E[G+H+11]=N.itemSize===4?s.w:1)}}h={count:u,texture:f,size:new pe(M,T)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ag(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Rg={[Od]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[Bd]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[Hd]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function Cg(i,e,t,n,s,r){const a=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new an;d.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const u=new lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new q(d,u),p=new Ru(-1,1,1,-1,0,1);let x=null,_=null,g=!1,m,v=null,y=[],M=!1,T=performance.now();this.setSize=function(E,f){a.setSize(E,f),o!==null&&o.setSize(E,f),l!==null&&l.setSize(E,f);for(let S=0;S<y.length;S++){const R=y[S];R.setSize&&R.setSize(E,f)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const f=a.width,S=a.height;y.length>0&&o===null&&(o=new Wn(f,S,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(f,S,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&y.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ss(f,S),r===!0&&(c.format=ni,c.type=vs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<y.length;A++){const I=y[A];I.setSize&&I.setSize(f,S),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,f){if(g||E.toneMapping===li&&y.length===0)return!1;if(v=f,f!==null){const S=f.width,R=f.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;const f=performance.now(),S=(f-T)/1e3;T=f;let R=a,A=o;for(let I=0;I<y.length;I++){const k=y[I];k.enabled!==!1&&(k.render(E,A,R,S),k.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(x!==E.outputColorSpace||_!==E.toneMapping){x=E.outputColorSpace,_=E.toneMapping,u.defines={},pt.getTransfer(x)===Tt&&(u.defines.SRGB_TRANSFER="");const I=Rg[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(v),E.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Nu=new Zt,Uu=new Ss(1,1),Ou=new du(1),Fu=new eu,Bu=new of,ku=new cu,Qc=[],jc=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function As(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wa(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if($t(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),qt(t,n)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if($t(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),qt(t,n)}}function Og(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if($t(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),qt(t,n)}}function Fg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ta(i){return i.version===0&&(i.compareFunction=Zd,i.needsUpdate=!0),i}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ta(Uu):r=Nu,t.setTexture2D(e||r,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bu,s)}function $g(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ta(Ou):r=ku,t.setTextureCube(e||r,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fu,s)}function Kg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return qg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){const t=As(e,this.size,2);i.uniform2fv(this.addr,t)}function Qg(i,e){const t=As(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){const t=As(e,this.size,4);i.uniform4fv(this.addr,t)}function ex(i,e){const t=As(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tx(i,e){const t=As(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nx(i,e){const t=As(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ix(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function rx(i,e){i.uniform3iv(this.addr,e)}function ax(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function cx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ta(Uu):a=Nu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bu,r[a])}function fx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ta(Ou):a=ku;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function px(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fu,r[a])}function mx(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return Qg;case 35666:return jg;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}class gx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}}class xx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}}class _x{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){const n=i.name,s=n.length;for(oo.lastIndex=0;;){const r=oo.exec(n),a=oo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(t,c===void 0?new gx(o,i,e):new xx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _x(o),id(t,u)),t=u}}}class ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function sd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sx=37297;let Mx=0;function yx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rd=new st;function bx(i){pt._getMatrix(rd,pt.workingColorSpace,i);const e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yx(i.getShaderSource(e),o)}else return r}function Ex(i,e){const t=bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wx={[Od]:"Linear",[Fd]:"Reinhard",[Bd]:"Cineon",[gl]:"ACESFilmic",[zd]:"AgX",[Hd]:"Neutral",[kd]:"Custom"};function Tx(i,e){const t=wx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $r=new D;function Ax(){pt.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),e=$r.y.toFixed(4),t=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Cx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Px(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xs(i){return i!==""}function od(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(Lx,Ix)}function Ix(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dl(t)}const Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(Dx,Nx)}function Nx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ux={[Qr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Ox(i){return Ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fx={[Fi]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kx={[ml]:"ENVMAP_BLENDING_MULTIPLY",[wh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Hx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ox(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Bx(t),u=zx(t),h=Rx(t),p=Cx(r),x=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xs).join(`
`),g.length>0&&(g+=`
`)):(_=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),g=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ct.tonemapping_pars_fragment:"",t.toneMapping!==li?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=dl(a),a=od(a,t),a=ld(a,t),o=dl(o),o=od(o,t),o=ld(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+_+a,y=m+g+o,M=sd(s,s.VERTEX_SHADER,v),T=sd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(T)||"",G=I.trim(),O=k.trim(),H=N.trim();let z=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,T);else{const F=ad(s,M,"vertex"),U=ad(s,T,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+F+`
`+U)}else G!==""?tt("WebGLProgram: Program Info Log:",G):(O===""||H==="")&&(V=!1);V&&(A.diagnostics={runnable:z,programLog:G,vertexShader:{log:O,prefix:_},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(T),f=new ra(s,x),S=Px(s,x)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Sx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}let Gx=0;class Vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wx(e),t.set(e,n)),n}}class Wx{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}}function Xx(i){return i===Bi||i===da||i===ua}function Yx(i,e,t,n,s,r){const a=new Rl,o=new Vx,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,S,R,A,I,k){const N=A.fog,G=I.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=e.get(f.envMap||O,H),V=h[f.type];let F=n.precision;f.precision!==null&&(F=n.getMaxPrecision(f.precision),F!==f.precision&&tt("WebGLProgram.getParameters:",f.precision,"not supported, using",F,"instead."));const U=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=U!==void 0?U.length:0;let se=0;G.morphAttributes.position!==void 0&&(se=1),G.morphAttributes.normal!==void 0&&(se=2),G.morphAttributes.color!==void 0&&(se=3);let Ne,J,ge,De;if(V){const Te=Gn[V];Ne=Te.vertexShader,J=Te.fragmentShader}else{Ne=f.vertexShader,J=f.fragmentShader;const Te=o.getVertexShaderStage(f),lt=o.getFragmentShaderStage(f);o.update(f,Te,lt),ge=Te.id,De=lt.id}const Ve=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ie=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,Ie=!!f.map,Xe=!!f.matcap,je=!!z,K=je&&z.isPMREMTexture===!0,fe=!!f.aoMap,ue=!!f.lightMap,me=!!f.bumpMap&&f.wireframe===!1,de=!!f.normalMap,We=!!f.displacementMap,Fe=!!f.emissiveMap,ot=!!f.metalnessMap,ut=!!f.roughnessMap,re=f.anisotropy>0,P=f.clearcoat>0,Ke=f.diffuseRoughness>0,Ce=f.dispersion>0,Le=f.retroreflectivity>0,te=f.iridescence>0,wt=f.sheen>0,Ue=f.transmission>0,$e=re&&!!f.anisotropyMap,C=P&&!!f.clearcoatMap,b=P&&!!f.clearcoatNormalMap,W=P&&!!f.clearcoatRoughnessMap,ae=Ke&&!!f.diffuseRoughnessMap,ne=te&&!!f.iridescenceMap,ve=te&&!!f.iridescenceThicknessMap,Me=wt&&!!f.sheenColorMap,Q=wt&&!!f.sheenRoughnessMap,j=!!f.specularMap,Se=!!f.specularColorMap,Be=!!f.specularIntensityMap,L=Ue&&!!f.transmissionMap,Z=Ue&&!!f.thicknessMap,oe=!!f.gradientMap,xe=!!f.alphaMap,Ee=f.alphaTest>0,we=!!f.alphaHash,Je=!!f.extensions;let le=li;f.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(le=i.toneMapping);const at=K?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:Ne,fragmentShader:J,defines:f.defines,customVertexShaderID:ge,customFragmentShaderID:De,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:F,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:ie,instancingColor:ie&&I.instanceColor!==null,instancingMorph:ie&&I.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ie,matcap:Xe,envMap:je,envMapMode:je&&z.mapping,envMapPMREM:K,envMapMaxLod:K?at.length-1:null,envMapSize:K?at[0].width:null,aoMap:fe,lightMap:ue,bumpMap:me,normalMap:de,displacementMap:We,emissiveMap:Fe,normalMapObjectSpace:de&&f.normalMapType===Ch,normalMapTangentSpace:de&&f.normalMapType===ha,packedNormalMap:de&&f.normalMapType===ha&&Xx(f.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:re,anisotropyMap:$e,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Ke,diffuseRoughnessMap:ae,dispersion:Ce,retroreflection:Le,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:ve,sheen:wt,sheenColorMap:Me,sheenRoughnessMap:Q,specularMap:j,specularColorMap:Se,specularIntensityMap:Be,transmission:Ue,transmissionMap:L,thicknessMap:Z,gradientMap:oe,opaque:f.transparent===!1&&f.blending===Ys&&f.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ee,alphaHash:we,combine:f.combine,mapUv:Ie&&p(f.map.channel),aoMapUv:fe&&p(f.aoMap.channel),lightMapUv:ue&&p(f.lightMap.channel),bumpMapUv:me&&p(f.bumpMap.channel),normalMapUv:de&&p(f.normalMap.channel),displacementMapUv:We&&p(f.displacementMap.channel),emissiveMapUv:Fe&&p(f.emissiveMap.channel),metalnessMapUv:ot&&p(f.metalnessMap.channel),roughnessMapUv:ut&&p(f.roughnessMap.channel),anisotropyMapUv:$e&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(f.sheenRoughnessMap.channel),specularMapUv:j&&p(f.specularMap.channel),specularColorMapUv:Se&&p(f.specularColorMap.channel),specularIntensityMapUv:Be&&p(f.specularIntensityMap.channel),transmissionMapUv:L&&p(f.transmissionMap.channel),thicknessMapUv:Z&&p(f.thicknessMap.channel),alphaMapUv:xe&&p(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(de||re),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Ie||xe),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&de===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ie&&f.map.isVideoTexture===!0&&pt.getTransfer(f.map.colorSpace)===Tt,decodeVideoTextureEmissive:Fe&&f.emissiveMap.isVideoTexture===!0&&pt.getTransfer(f.emissiveMap.colorSpace)===Tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===_t,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Je&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&f.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(f){const S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(const R in f.defines)S.push(R),S.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){const S=h[f.type];let R;if(S){const A=Gn[S];R=rp.clone(A.uniforms)}else R=f.uniforms;return R}function y(f,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new Hx(i,S,f,s),c.push(R),d.set(S,R)),R}function M(f){if(--f.usedTimes===0){const S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function $x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,_,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=x,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function l(h,p,x,_,g,m,v){v.reversedDepth===!0&&(g=-g);const y=o(h,p,x,_,g,m);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):t.push(y)}function c(h,p,x,_,g,m){const v=o(h,p,x,_,g,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,p){t.length>1&&t.sort(h||qx),n.length>1&&n.sort(p||ud),s.length>1&&s.sort(p||ud)}function u(){for(let h=e,p=i.length;h<p;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function Kx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new rt};break;case"SpotLight":t={position:new D,direction:new D,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Qx=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){const e=new Jx,t=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new At,a=new At;function o(c){let d=0,u=0,h=0,p=0,x=0,_=0,g=0,m=0,v=0,y=0,M=0,T=0,E=0,f=0,S=0,R=0;c.sort(jx);for(let I=0,k=c.length;I<k;I++){const N=c[I],G=N.color,O=N.intensity,H=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bi?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=G.r*O,u+=G.g*O,h+=G.b*O;else if(N.isSunLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,U=t.get(N);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=U,n.sunShadowMap[x]=z;const ee=F.getViewportCount();for(let se=0;se<ee;se++)n.sunShadowMatrix[_+se]=F.getMatrix(se),n.sunShadowCascade[_+se]=F._cascadeData[se];_+=ee,x++}n.sun[p]=V,p++}else if(N.isDirectionalLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,U=t.get(N);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=N.shadow.matrix,T++}n.directional[g]=V,g++}else if(N.isSpotLight){const V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(G).multiplyScalar(O),V.distance=H,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[v]=V;const F=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,F.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,N.castShadow){const U=t.get(N);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=z,f++}v++}else if(N.isRectAreaLight){const V=e.get(N);V.color.copy(G).multiplyScalar(O),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=V,y++}else if(N.isPointLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){const F=N.shadow,U=t.get(N);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=N.shadow.matrix,E++}n.point[m]=V,m++}else if(N.isHemisphereLight){const V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(O),V.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[M]=V,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const A=n.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==T||A.numPointShadows!==E||A.numSpotShadows!==f||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=T,A.numPointShadows=E,A.numSpotShadows=f,A.numSpotMaps=S,n.version=Qx++)}function l(c,d){let u=0,h=0,p=0,x=0,_=0,g=0;const m=d.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),h++}else if(M.isSpotLight){const T=n.spot[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(M.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function fd(i){const e=new e_(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fd(i),e.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],r_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],pd=new At,ks=new D,lo=new D;function a_(i,e,t){let n=new rr;const s=new pe,r=new pe,a=new Nt,o=new dp,l=new up,c={},d=t.maxTextureSize,u={[Oi]:hn,[hn]:Oi,[_t]:_t},h=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new an;x.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new q(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let m=this.type;this.render=function(E,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Dd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=m!==this.type;N&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(O=>O.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,O=E.length;G<O;G++){const H=E[G],z=H.shadow;if(z===void 0){tt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));const F=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=F,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vs){if(H.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Wn(s.x,s.y,{format:Bi,type:Yn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Ss(s.x,s.y,En),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt}else H.isPointLight?(z.map=new kl(s.x),z.map.depthTexture=new du(s.x,Xn)):(z.map=new Wn(s.x,s.y),z.map.depthTexture=new Ss(s.x,s.y,Xn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=ui,this.type===Qr?(z.map.depthTexture.compareFunction=F?Jd:Kd,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const U=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);const ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let se=0;se<U;se++){const Ne=z.getCamera(se);if(H.isPointLight){const J=z.camera,ge=z.matrix,De=H.distance||J.far;De!==J.far&&(J.far=De,J.updateProjectionMatrix()),ks.setFromMatrixPosition(H.matrixWorld),J.position.copy(ks),lo.copy(J.position),lo.add(s_[se]),J.up.copy(r_[se]),J.lookAt(lo),J.updateMatrixWorld(),ge.makeTranslation(-ks.x,-ks.y,-ks.z),pd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(pd,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,se),i.clear();else{se===0&&(i.setRenderTarget(z.map),i.clear());const J=z.getViewport(se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=z.getFrustum(se),M(f,S,Ne,H,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Vs&&v(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,I)};function v(E,f){const S=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wn(s.x,s.y,{format:Bi,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(f,null,S,h,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(f,null,S,p,_,null)}function y(E,f,S,R){let A=null;const I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const k=A.uuid,N=f.uuid;let G=c[k];G===void 0&&(G={},c[k]=G);let O=G[N];O===void 0&&(O=A.clone(),G[N]=O,f.addEventListener("dispose",T)),A=O}if(A.visible=f.visible,A.wireframe=f.wireframe,R===Vs?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:u[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=i.properties.get(A);k.light=S}return A}function M(E,f,S,R,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Vs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const G=e.update(E),O=E.material;if(Array.isArray(O)){const H=G.groups;for(let z=0,V=H.length;z<V;z++){const F=H[z],U=O[F.materialIndex];if(U&&U.visible){const ee=y(E,U,R,I);E.onBeforeShadow(i,E,f,S,G,ee,F),i.renderBufferDirect(S,null,G,ee,E,F),E.onAfterShadow(i,E,f,S,G,ee,F)}}}else if(O.visible){const H=y(E,O,R,I);E.onBeforeShadow(i,E,f,S,G,H,null),i.renderBufferDirect(S,null,G,H,E,null),E.onAfterShadow(i,E,f,S,G,H,null)}}const N=E.children;for(let G=0,O=N.length;G<O;G++)M(N[G],f,S,R,A,I)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const R=c[S],A=E.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function o_(i,e){function t(){let L=!1;const Z=new Nt;let oe=null;const xe=new Nt(0,0,0,0);return{setMask:function(Ee){oe!==Ee&&!L&&(i.colorMask(Ee,Ee,Ee,Ee),oe=Ee)},setLocked:function(Ee){L=Ee},setClear:function(Ee,we,Je,le,at){at===!0&&(Ee*=le,we*=le,Je*=le),Z.set(Ee,we,Je,le),xe.equals(Z)===!1&&(i.clearColor(Ee,we,Je,le),xe.copy(Z))},reset:function(){L=!1,oe=null,xe.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,oe=null,xe=null,Ee=null;return{setReversed:function(we){if(Z!==we){const Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Z=we;const le=Ee;Ee=null,this.setClear(le)}},getReversed:function(){return Z},setTest:function(we){we?_e(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(we){oe!==we&&!L&&(i.depthMask(we),oe=we)},setFunc:function(we){if(Z&&(we=kh[we]),xe!==we){switch(we){case yo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=we}},setLocked:function(we){L=we},setClear:function(we){Ee!==we&&(Ee=we,Z&&(we=1-we),i.clearDepth(we))},reset:function(){L=!1,oe=null,xe=null,Ee=null,Z=!1}}}function s(){let L=!1,Z=null,oe=null,xe=null,Ee=null,we=null,Je=null,le=null,at=null;return{setTest:function(Ge){L||(Ge?_e(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ge){Z!==Ge&&!L&&(i.stencilMask(Ge),Z=Ge)},setFunc:function(Ge,Te,lt){(oe!==Ge||xe!==Te||Ee!==lt)&&(i.stencilFunc(Ge,Te,lt),oe=Ge,xe=Te,Ee=lt)},setOp:function(Ge,Te,lt){(we!==Ge||Je!==Te||le!==lt)&&(i.stencilOp(Ge,Te,lt),we=Ge,Je=Te,le=lt)},setLocked:function(Ge){L=Ge},setClear:function(Ge){at!==Ge&&(i.clearStencil(Ge),at=Ge)},reset:function(){L=!1,Z=null,oe=null,xe=null,Ee=null,we=null,Je=null,le=null,at=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},p=new WeakMap,x=[],_=null,g=!1,m=null,v=null,y=null,M=null,T=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,I=null,k=null,N=null,G=null,O=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=V>=2);let U=null,ee={};const se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),J=new Nt().fromArray(se),ge=new Nt().fromArray(Ne);function De(L,Z,oe,xe){const Ee=new Uint8Array(4),we=i.createTexture();i.bindTexture(L,we),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<oe;Je++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Z+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return we}const Ve={};Ve[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(er),de(!1),We(tc),_e(i.CULL_FACE),ue(gs);function _e(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function ie(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function he(L,Z){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[L]===Z?!1:(i.bindFramebuffer(L,Z),h[L]=Z,!0)}function Ie(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Xe(L,Z){let oe=x,xe=!1;if(L){oe=p.get(Z),oe===void 0&&(oe=[],p.set(Z,oe));const Ee=L.textures;if(oe.length!==Ee.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Je=Ee.length;we<Je;we++)oe[we]=i.COLOR_ATTACHMENT0+we;oe.length=Ee.length,xe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,xe=!0);xe&&i.drawBuffers(oe)}function je(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const K={[us]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};K[dh]=i.MIN,K[uh]=i.MAX;const fe={[hh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[Nd]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[_h]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[Ud]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(L,Z,oe,xe,Ee,we,Je,le,at,Ge){if(L===gs){g===!0&&(ie(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),L!==oh){if(L!==m||Ge!==A){if((v!==us||T!==us)&&(i.blendEquation(i.FUNC_ADD),v=us,T=us),Ge)switch(L){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",L);break}y=null,M=null,E=null,f=null,S.set(0,0,0),R=0,m=L,A=Ge}return}Ee=Ee||Z,we=we||oe,Je=Je||xe,(Z!==v||Ee!==T)&&(i.blendEquationSeparate(K[Z],K[Ee]),v=Z,T=Ee),(oe!==y||xe!==M||we!==E||Je!==f)&&(i.blendFuncSeparate(fe[oe],fe[xe],fe[we],fe[Je]),y=oe,M=xe,E=we,f=Je),(le.equals(S)===!1||at!==R)&&(i.blendColor(le.r,le.g,le.b,at),S.copy(le),R=at),m=L,A=!1}function me(L,Z){L.side===_t?ie(i.CULL_FACE):_e(i.CULL_FACE);let oe=L.side===hn;Z&&(oe=!oe),de(oe),L.blending===Ys&&L.transparent===!1?ue(gs):ue(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const xe=L.stencilWrite;o.setTest(xe),xe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function We(L){L!==rh?(_e(i.CULL_FACE),L!==k&&(L===tc?i.cullFace(i.BACK):L===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),k=L}function Fe(L){L!==N&&(z&&i.lineWidth(L),N=L)}function ot(L,Z,oe){L?(_e(i.POLYGON_OFFSET_FILL),(G!==Z||O!==oe)&&(G=Z,O=oe,a.getReversed()&&(Z=-Z,oe=-oe),i.polygonOffset(Z,oe))):ie(i.POLYGON_OFFSET_FILL)}function ut(L){L?_e(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function re(L){L===void 0&&(L=i.TEXTURE0+H-1),U!==L&&(i.activeTexture(L),U=L)}function P(L,Z,oe){oe===void 0&&(U===null?oe=i.TEXTURE0+H-1:oe=U);let xe=ee[oe];xe===void 0&&(xe={type:void 0,texture:void 0},ee[oe]=xe),(xe.type!==L||xe.texture!==Z)&&(U!==oe&&(i.activeTexture(oe),U=oe),i.bindTexture(L,Z||Ve[L]),xe.type=L,xe.texture=Z)}function Ke(){const L=ee[U];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function te(){try{i.texSubImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function wt(){try{i.texSubImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){mt("WebGLState:",L)}}function ae(){try{i.texImage3D(...arguments)}catch(L){mt("WebGLState:",L)}}function ne(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ve(L,Z){u[L]!==Z&&(i.pixelStorei(L,Z),u[L]=Z)}function Me(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function Q(L){ge.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function j(L,Z){let oe=c.get(Z);oe===void 0&&(oe=new WeakMap,c.set(Z,oe));let xe=oe.get(L);xe===void 0&&(xe=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,xe,xe),oe.set(L,xe))}function Se(L,Z,oe){const Ee=c.get(Z).get(L);l[Ee]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,oe),l[Ee]=oe)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},U=null,ee={},h={},l={},p=new WeakMap,x=[],_=null,g=!1,m=null,v=null,y=null,M=null,T=null,E=null,f=null,S=new rt(0,0,0),R=0,A=!1,I=null,k=null,N=null,G=null,O=null,J.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ie,bindFramebuffer:he,getBoundFramebuffer:Ie,drawBuffers:Xe,useProgram:je,setBlending:ue,setMaterial:me,setFlipSided:de,setCullFace:We,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ut,activeTexture:re,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:Ce,compressedTexImage3D:Le,texImage2D:W,texImage3D:ae,pixelStorei:ve,getParameter:ne,updateUBOMapping:j,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:b,texSubImage2D:te,texSubImage3D:wt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:$e,scissor:Me,viewport:Q,reset:Be}}function l_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,d=new WeakMap,u=new Set;let h;const p=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):ir("canvas")}function v(C,b,W){let ae=1;const ne=$e(C);if((ne.width>W||ne.height>W)&&(ae=W/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ve=Math.floor(ae*ne.width),Me=Math.floor(ae*ne.height);h===void 0&&(h=m(ve,Me));const Q=b?m(ve,Me):h;return Q.width=ve,Q.height=Me,Q.getContext("2d").drawImage(C,0,0,ve,Me),tt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ve+"x"+Me+")."),Q}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function y(C){return C.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,W,ae,ne,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;ae&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&Me&&(Q=Me.R16_EXT),W===i.SHORT&&Me&&(Q=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&Me&&(Q=Me.RG16_EXT),W===i.SHORT&&Me&&(Q=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&Me&&(Q=Me.RGB16_EXT),W===i.SHORT&&Me&&(Q=Me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){const j=ve?pa:pt.getTransfer(ne);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=j===Tt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Me&&(Q=Me.RGBA16_EXT),W===i.SHORT&&Me&&(Q=Me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function f(C,b){let W;return C?b===null||b===Xn||b===vs?W=i.DEPTH24_STENCIL8:b===En?W=i.DEPTH32F_STENCIL8:b===tr&&(W=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===vs?W=i.DEPTH_COMPONENT24:b===En?W=i.DEPTH_COMPONENT32F:b===tr&&(W=i.DEPTH_COMPONENT16),W}function S(C,b){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==kt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=new WeakRef(C);n.get(C).__ref=b,x.add(b),_.register(C,b,b)}function A(C){const b=n.get(C).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function I(C){N(C.target)}function k(C){G(C.target)}function N(C){C.removeEventListener("dispose",I),A(C),H(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function G(C){C.removeEventListener("dispose",k),A(C),V(C)}function O(){for(const C of x){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):N(b))}x.clear(),u.clear()}function H(C){const b=n.get(C);if(b.__webglInit===void 0)return;const W=C.source,ae=p.get(W);if(ae){const ne=ae[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(C),Object.keys(ae).length===0&&p.delete(W)}n.remove(C)}function z(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const W=C.source,ae=p.get(W);delete ae[b.__cacheKey],a.memory.textures--}function V(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const W=C.depthTexture;if(W&&W.renderTarget===C&&N(W),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ve=0;ve<b.__webglFramebuffer[ne].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ae=C.textures;for(let ne=0,ve=ae.length;ne<ve;ne++){const Me=n.get(ae[ne]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(ae[ne])}n.remove(C)}let F=0;function U(){F=0}function ee(){return F}function se(C){F=C}function Ne(){const C=F;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function J(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ge(C,b){const W=n.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const ae=C.image;if(ae===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function De(C,b){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Ve(C,b){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ue(W,C,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function _e(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){me(W,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const ie={[_s]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},he={[Bt]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Lh]:i.NEVER,[Zd]:i.ALWAYS,[Ih]:i.LESS,[Kd]:i.LEQUAL,[Dh]:i.EQUAL,[Jd]:i.GEQUAL,[Nh]:i.GREATER,[Uh]:i.NOTEQUAL};function Xe(C,b){let W=b.magFilter,ae=b.minFilter;if(b.type===En&&b.format!==ui&&b.format!==ni&&e.has("OES_texture_float_linear")===!1&&((W!==Bt||ae!==Bt&&ae!==La)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Bt,ae=ae!==Bt&&ae!==kt&&b.mipmaps.length>0?La:Bt),i.texParameteri(C,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ie[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,he[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,he[ae]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bt||b.minFilter!==rc&&b.minFilter!==mn||b.type===En&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function je(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),R(b));const ae=b.source;let ne=p.get(ae);ne===void 0&&(ne={},p.set(ae,ne));const ve=J(b);if(ve!==C.__cacheKey){ne[ve]===void 0&&(ne[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[ve].usedTimes++;const Me=ne[C.__cacheKey];Me!==void 0&&(ne[C.__cacheKey].usedTimes--,Me.usedTimes===0&&z(b)),C.__cacheKey=ve,C.__webglTexture=ne[ve].texture}return W}function K(C,b,W){return Math.floor(Math.floor(C/W)/b)}function fe(C,b,W,ae){const ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ae,b.data);else{ve.sort((Be,L)=>Be.start-L.start);let Me=0;for(let Be=1;Be<ve.length;Be++){const L=ve[Me],Z=ve[Be],oe=L.start+L.count,xe=K(Z.start,b.width,4),Ee=K(L.start,b.width,4);Z.start<=oe+1&&xe===Ee&&K(Z.start+Z.count-1,b.width,4)===xe?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++Me,ve[Me]=Z)}ve.length=Me+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Be=0,L=ve.length;Be<L;Be++){const Z=ve[Be],oe=Math.floor(Z.start/4),xe=Math.ceil(Z.count/4),Ee=oe%b.width,we=Math.floor(oe/b.width),Je=xe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Ee,we,Je,le,W,ae,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function ue(C,b,W){let ae=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=i.TEXTURE_3D);const ne=je(C,b),ve=b.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+W);const Me=n.get(ve);if(ve.version!==Me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const le=pt.getPrimaries(pt.workingColorSpace),at=b.colorSpace===yi?null:pt.getPrimaries(b.colorSpace),Ge=b.colorSpace===yi||le===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let j=v(b.image,!1,s.maxTextureSize);j=Ue(b,j);const Se=r.convert(b.format,b.colorSpace),Be=r.convert(b.type);let L=E(b.internalFormat,Se,Be,b.normalized,b.colorSpace,b.isVideoTexture);Xe(ae,b);let Z;const oe=b.mipmaps,xe=b.isVideoTexture!==!0,Ee=Me.__version===void 0||ne===!0,we=ve.dataReady,Je=S(b,j);if(b.isDepthTexture)L=f(b.format===ni,b.type),Ee&&(xe?t.texStorage2D(i.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,Se,Be,null));else if(b.isDataTexture)if(oe.length>0){xe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,L,oe[0].width,oe[0].height);for(let le=0,at=oe.length;le<at;le++)Z=oe[le],xe?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,Se,Be,Z.data):t.texImage2D(i.TEXTURE_2D,le,L,Z.width,Z.height,0,Se,Be,Z.data);b.generateMipmaps=!1}else xe?(Ee&&t.texStorage2D(i.TEXTURE_2D,Je,L,j.width,j.height),we&&fe(b,j,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,Se,Be,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,oe[0].width,oe[0].height,j.depth);for(let le=0,at=oe.length;le<at;le++)if(Z=oe[le],b.format!==Vn)if(Se!==null)if(xe){if(we)if(b.layerUpdates.size>0){const Ge=$c(Z.width,Z.height,b.format,b.type);for(const Te of b.layerUpdates){const lt=Z.data.subarray(Te*Ge/Z.data.BYTES_PER_ELEMENT,(Te+1)*Ge/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Te,Z.width,Z.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,Se,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,L,Z.width,Z.height,j.depth,0,Z.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,j.depth,Se,Be,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,L,Z.width,Z.height,j.depth,0,Se,Be,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,L,oe[0].width,oe[0].height);for(let le=0,at=oe.length;le<at;le++)Z=oe[le],b.format!==Vn?Se!==null?xe?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,Se,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,L,Z.width,Z.height,0,Z.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,Se,Be,Z.data):t.texImage2D(i.TEXTURE_2D,le,L,Z.width,Z.height,0,Se,Be,Z.data)}else if(b.isDataArrayTexture)if(xe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,j.width,j.height,j.depth),we)if(b.layerUpdates.size>0){const le=$c(j.width,j.height,b.format,b.type);for(const at of b.layerUpdates){const Ge=j.data.subarray(at*le/j.data.BYTES_PER_ELEMENT,(at+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,j.width,j.height,1,Se,Be,Ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Se,Be,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,Se,Be,j.data);else if(b.isData3DTexture)xe?(Ee&&t.texStorage3D(i.TEXTURE_3D,Je,L,j.width,j.height,j.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Se,Be,j.data)):t.texImage3D(i.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,Se,Be,j.data);else if(b.isFramebufferTexture){if(Ee)if(xe)t.texStorage2D(i.TEXTURE_2D,Je,L,j.width,j.height);else{let le=j.width,at=j.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,L,le,at,0,Se,Be,null),le>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==le){le.appendChild(j),u.add(b),le.onpaint=lt=>{const Ht=lt.changedElements;for(const An of u)Ht.includes(An.image)&&(An.needsUpdate=!0)},le.requestPaint();return}let at;try{at=le.getElementImageDefaultSize(j)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;le.requestPaint();return}const Ge=Math.ceil(at.width),Te=Math.ceil(at.height);if(Ge===0||Te===0)return;(Ee||C.__width!==Ge||C.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ge,C.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ge,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(xe&&Ee){const le=$e(oe[0]);t.texStorage2D(i.TEXTURE_2D,Je,L,le.width,le.height)}for(let le=0,at=oe.length;le<at;le++)Z=oe[le],xe?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,Be,Z):t.texImage2D(i.TEXTURE_2D,le,L,Se,Be,Z);b.generateMipmaps=!1}else if(xe){if(Ee){const le=$e(j);t.texStorage2D(i.TEXTURE_2D,Je,L,le.width,le.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,j)}else t.texImage2D(i.TEXTURE_2D,0,L,Se,Be,j);y(b)&&b.mipmapsAutoUpdate===!0&&M(ae),Me.__version=ve.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function me(C,b,W){if(b.image.length!==6)return;const ae=je(C,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const ve=n.get(ne);if(ne.version!==ve.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);const Me=pt.getPrimaries(pt.workingColorSpace),Q=b.colorSpace===yi?null:pt.getPrimaries(b.colorSpace),j=b.colorSpace===yi||Me===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!Se&&!Be?L[Te]=v(b.image[Te],!0,s.maxCubemapSize):L[Te]=Be?b.image[Te].image:b.image[Te],L[Te]=Ue(b,L[Te]);const Z=L[0],oe=r.convert(b.format,b.colorSpace),xe=r.convert(b.type);let Ee=E(b.internalFormat,oe,xe,b.normalized,b.colorSpace);const we=b.isVideoTexture!==!0,Je=ve.__version===void 0||ae===!0,le=ne.dataReady;let at=S(b,Z);Xe(i.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(Ee=f(b.format===ni,b.type),Je)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,Z.width,Z.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,Z.width,Z.height,0,oe,xe,null)}else if(Se){we&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,Z.width,Z.height);for(let Te=0;Te<6;Te++){Ge=L[Te].mipmaps;for(let lt=0;lt<Ge.length;lt++){const Ht=Ge[lt];b.format!==Vn?oe!==null?we?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,0,0,Ht.width,Ht.height,oe,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,Ee,Ht.width,Ht.height,0,Ht.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,0,0,Ht.width,Ht.height,oe,xe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt,Ee,Ht.width,Ht.height,0,oe,xe,Ht.data)}}}else{if(Ge=b.mipmaps,we&&Je){Ge.length>0&&at++;const Te=$e(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Be){we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,oe,xe,L[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,L[Te].width,L[Te].height,0,oe,xe,L[Te].data);for(let lt=0;lt<Ge.length;lt++){const An=Ge[lt].image[Te].image;we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,0,0,An.width,An.height,oe,xe,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,Ee,An.width,An.height,0,oe,xe,An.data)}}else{we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,oe,xe,L[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,oe,xe,L[Te]);for(let lt=0;lt<Ge.length;lt++){const Ht=Ge[lt];we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,0,0,oe,xe,Ht.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,lt+1,Ee,oe,xe,Ht.image[Te])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function de(C,b,W,ae,ne,ve){const Me=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),j=E(W.internalFormat,Me,Q,W.normalized,W.colorSpace),Se=n.get(b),Be=n.get(W);if(Be.__renderTarget=b,!Se.__hasExternalTextures){const L=Math.max(1,b.width>>ve),Z=Math.max(1,b.height>>ve);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ve,j,L,Z,b.depth,0,Me,Q,null):t.texImage2D(ne,ve,j,L,Z,0,Me,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,Be.__webglTexture,0,Le(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,Be.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const ae=b.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,ve=f(b.stencilBuffer,ne),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;te(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(b),ve,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const ae=b.textures;for(let ne=0;ne<ae.length;ne++){const ve=ae[ne],Me=r.convert(ve.format,ve.colorSpace),Q=r.convert(ve.type),j=E(ve.internalFormat,Me,Q,ve.normalized,ve.colorSpace);te(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(b),j,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,b,W){const ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(b.depthTexture);ne.__renderTarget=b;const ve=ae?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),ae?_e(b.depthTexture,0):ge(b.depthTexture,0);const Me=ne.__webglTexture,Q=Le(b),j=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Se=b.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ui)te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,j,Me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,j,Me,0);else if(b.depthTexture.format===ni)te(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,j,Me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,j,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){const b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ae=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=ae}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)Fe(b.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=i.createRenderbuffer(),We(b.__webglDepthbuffer[ae],C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),We(b.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,b,W){const ae=n.get(C);b!==void 0&&de(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ot(C)}function re(C){const b=C.texture,W=n.get(C),ae=n.get(b);C.addEventListener("dispose",k),R(C);const ne=C.textures,ve=C.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=b.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<b.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Q=0,j=ne.length;Q<j;Q++){const Se=n.get(ne[Q]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&te(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const j=ne[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const Se=r.convert(j.format,j.colorSpace),Be=r.convert(j.type),L=E(j.internalFormat,Se,Be,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Z=Le(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),We(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)de(W.__webglFramebuffer[Q][j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else de(W.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Q=0,j=ne.length;Q<j;Q++){const Se=ne[Q],Be=n.get(Se);let L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Be.__webglTexture),Xe(L,Se),de(W.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+Q,L,0),y(Se)&&M(L)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),Xe(Q,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)de(W.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,Q,j);else de(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Q,0);y(b)?M(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function P(C){const b=C.textures;for(let W=0,ae=b.length;W<ae;W++){const ne=b[W];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const ve=T(C),Me=n.get(ne).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}const Ke=[];function Ce(C){if(C.samples>0){if(te(C)===!1){const b=C.textures,W=C.width,ae=C.height;let ne=i.COLOR_BUFFER_BIT;const ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),Q=b.length>1;if(Q)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,ne,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function te(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(C){const b=a.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Ue(C,b){const W=C.colorSpace,ae=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==fa&&W!==yi&&(pt.getTransfer(W)===Tt?(ae!==Vn||ne!==Mn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",W)),b}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=U,this.getTextureUnits=ee,this.setTextureUnits=se,this.setTexture2D=ge,this.setTexture2DArray=De,this.setTexture3D=Ve,this.setTextureCube=_e,this.rebindTextures=ut,this.setupRenderTarget=re,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=de,this.useMultisampledRTT=te,this.dispose=O}function c_(i,e){function t(n,s=yi){let r;const a=pt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===$d)return i.ALPHA;if(n===qd)return i.RGB;if(n===Vn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Lo||n===Io||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Oo||n===Fo||n===Bo||n===da||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===Yo||n===$o||n===qo||n===Ko||n===Jo||n===Zo||n===Qo||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===ua||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zi({vertexShader:d_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends Gi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,x=null;const _=typeof XRWebGLBinding<"u",g=new h_,m={},v=t.getContextAttributes();let y=null,M=null;const T=[],E=[],f=new pe;let S=null,R=null;const A=new bn;A.viewport=new Nt;const I=new bn;I.viewport=new Nt;const k=[A,I],N=new vp;let G=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=T[J];return ge===void 0&&(ge=new za,T[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=T[J];return ge===void 0&&(ge=new za,T[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=T[J];return ge===void 0&&(ge=new za,T[J]=ge),ge.getHandSpace()};function H(J){const ge=E.indexOf(J.inputSource);if(ge===-1)return;const De=T[ge];De!==void 0&&(De.update(J.inputSource,J.frame,c||a),De.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let J=0;J<T.length;J++){const ge=E[J];ge!==null&&(E[J]=null,T[J].disconnect(ge))}G=null,O=null,g.reset();for(const J in m)delete m[J];if(e.setRenderTarget(y),p=null,h=null,u=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ve=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?ni:ui,Ve=v.stencil?vs:Xn);const ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Wn(h.textureWidth,h.textureHeight,{format:Vn,type:Mn,depthTexture:new Ss(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Wn(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(J){for(let ge=0;ge<J.removed.length;ge++){const De=J.removed[ge],Ve=E.indexOf(De);Ve>=0&&(E[Ve]=null,T[Ve].disconnect(De))}for(let ge=0;ge<J.added.length;ge++){const De=J.added[ge];let Ve=E.indexOf(De);if(Ve===-1){for(let ie=0;ie<T.length;ie++)if(ie>=E.length){E.push(De),Ve=ie;break}else if(E[ie]===null){E[ie]=De,Ve=ie;break}if(Ve===-1)break}const _e=T[Ve];_e&&_e.connect(De)}}function F(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,De=J.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(De=g.depthFar)),N.near=I.near=A.near=ge,N.far=I.far=A.far=De,(G!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,O=N.far),N.layers.mask=J.layers.mask|6,A.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const Ve=J.parent,_e=N.cameras;F(N,Ve);for(let ie=0;ie<_e.length;ie++)F(_e[ie],Ve);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),U(J,N,Ve)};function U(J,ge,De){De===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(De.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let ee=null;function se(J,ge){if(d=ge.getViewerPose(c||a),x=ge,d!==null){const De=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ve=!1;De.length!==N.cameras.length&&(N.cameras.length=0,Ve=!0);for(let Ie=0;Ie<De.length;Ie++){const Xe=De[Ie];let je=null;if(p!==null)je=p.getViewport(Xe);else{const fe=u.getViewSubImage(h,Xe);je=fe.viewport,Ie===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let K=k[Ie];K===void 0&&(K=new bn,K.layers.enable(Ie),K.viewport=new Nt,k[Ie]=K),K.matrix.fromArray(Xe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Xe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ve===!0&&N.cameras.push(K)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Ie=u.getDepthInformation(De[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<De.length;Ie++){const Xe=De[Ie].camera;if(Xe){let je=m[Xe];je||(je=new uu,m[Xe]=je);const K=u.getCameraImage(Xe);je.sourceTexture=K}}}}for(let De=0;De<T.length;De++){const Ve=E[De],_e=T[De];Ve!==null&&_e!==void 0&&_e.update(Ve,ge,c||a)}ee&&ee(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),x=null}const Ne=new Cu;Ne.setAnimationLoop(se),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}}const p_=new At,zu=new st;zu.set(-1,0,0,0,1,0,0,0,1);function m_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,e,t,n){let s={},r={};function a(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(v,T);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const y=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,f=M.length;E<f;E++){const S=M[E];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)d(S[R],E,R,T);else d(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,M,T){if(h(v,y,M,T)===!0){const E=v.__offset,f=v.value;if(Array.isArray(f)){let S=0;for(let R=0;R<f.length;R++){const A=f[R],I=_(A,!0);u(A,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,T){const E=v.value,f=y+"_"+M;if(Array.isArray(E)){T[f]===void 0&&(T[f]=[]);const S=T[f];let R=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(R=!0);return R}return p(E,T,f)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const T=y[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){const y=v.uniforms;let M=0;const T=16;for(let f=0,S=y.length;f<S;f++){const R=Array.isArray(y[f])?y[f]:[y[f]];for(let A=0,I=R.length;A<I;A++){const k=R[A],N=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(y[f])||Array.isArray(k.value);let O=M;for(let z=0,V=N.length;z<V;z++){const F=N[z],U=_(F,G),ee=M%T,se=ee%U.boundary,Ne=ee+se;M+=se,Ne!==0&&T-Ne<U.storage&&(M+=T-Ne),z===0&&(O=M),M+=U.storage}const H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((M-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function _(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function __(){return zn===null&&(zn=new lu(x_,16,16,Bi,Yn),zn.name="DFG_LUT",zn.minFilter=kt,zn.magFilter=kt,zn.wrapS=si,zn.wrapT=si,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class v_{constructor(e={}){const{canvas:t=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Mn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const _=p,g=new Set([bl,yl,Ml]),m=new Set([Mn,Xn,tr,vs,_l,vl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,E=null;const f=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,k=null,N=null,G=null,O=null;this._outputColorSpace=Dt;let H=0,z=0,V=null,F=-1,U=null;const ee=new Nt,se=new Nt;let Ne=null;const J=new rt(0);let ge=0,De=t.width,Ve=t.height,_e=1,ie=null,he=null;const Ie=new Nt(0,0,De,Ve),Xe=new Nt(0,0,De,Ve);let je=!1;const K=new rr,fe=new Pl;let ue=!1,me=!1;const de=new At,We=new D,Fe=new Nt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function re(){return V===null?_e:1}let P=n;function Ke(w,B){return t.getContext(w,B)}let Ce,Le,te,wt,Ue,$e,C,b,W,ae,ne,ve,Me,Q,j,Se,Be,L,Z,oe,xe,Ee,we;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pl}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Te,!1),P===null){const B="webgl2";if(P=Ke(B,w),P===null)throw Ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),mt("WebGLRenderer: "+w.message),w}function Je(){Ce=new yg(P),Ce.init(),xe=new c_(P,Ce),Le=new ug(P,Ce,e,xe),te=new o_(P,Ce),Le.reversedDepthBuffer&&h&&te.buffers.depth.setReversed(!0),N=P.createFramebuffer(),G=P.createFramebuffer(),O=P.createFramebuffer(),wt=new wg(P),Ue=new $x,$e=new l_(P,Ce,te,Ue,Le,xe,wt),C=new Mg(A),b=new bp(P),Ee=new cg(P,b),W=new bg(P,b,wt,Ee),ae=new Ag(P,W,b,Ee,wt),L=new Tg(P,Le,$e),j=new hg(Ue),ne=new Yx(A,C,Ce,Le,Ee,j),ve=new m_(A,Ue),Me=new Kx,Q=new t_(Ce),Be=new lg(A,C,te,ae,x,l),Se=new a_(A,ae,Le),we=new g_(P,wt,Le,te),Z=new dg(P,Ce,wt),oe=new Eg(P,Ce,wt),wt.programs=ne.programs,A.capabilities=Le,A.extensions=Ce,A.properties=Ue,A.renderLists=Me,A.shadowMap=Se,A.state=te,A.info=wt}_!==Mn&&(R=new Cg(_,t.width,t.height,o,s,r));const le=new f_(A,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w===void 0||w===_e||(_e=w,this.setSize(De,Ve,!1))},this.getSize=function(w){return w.set(De,Ve)},this.setSize=function(w,B,$=!0){if(le.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=w,Ve=B,t.width=Math.floor(w*_e),t.height=Math.floor(B*_e),$===!0&&(t.style.width=w+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(De*_e,Ve*_e).floor()},this.setDrawingBufferSize=function(w,B,$){De=w,Ve=B,_e=$,t.width=Math.floor(w*$),t.height=Math.floor(B*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===Mn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,B,$,X){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,B,$,X),te.viewport(ee.copy(Ie).multiplyScalar(re()).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,B,$,X){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,B,$,X),te.scissor(se.copy(Xe).multiplyScalar(re()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){te.setScissorTest(je=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){he=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,$=!0){let X=0;if(w){let Y=!1;if(V!==null){const ye=V.texture.format;Y=g.has(ye)}if(Y){const ye=V.texture.type,ke=m.has(ye),be=Be.getClearColor(),Pe=Be.getClearAlpha(),Ye=be.r,et=be.g,ft=be.b;ke?(v[0]=Ye,v[1]=et,v[2]=ft,v[3]=Pe,P.clearBufferuiv(P.COLOR,0,v)):(y[0]=Ye,y[1]=et,y[2]=ft,y[3]=Pe,P.clearBufferiv(P.COLOR,0,y))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),R!==null&&R.dispose(),Be.dispose(),Me.dispose(),Q.dispose(),$e.dispose(),Ue.dispose(),C.dispose(),ae.dispose(),W.dispose(),Ee.dispose(),we.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Xl),le.removeEventListener("sessionend",Yl),Ti.stop()};function at(w){w.preventDefault(),ma("WebGLRenderer: Context Lost."),I=!0}function Ge(){ma("WebGLRenderer: Context Restored."),I=!1;const w=wt.autoReset,B=Se.enabled,$=Se.autoUpdate,X=Se.needsUpdate,Y=Se.type;Je(),wt.autoReset=w,Se.enabled=B,Se.autoUpdate=$,Se.needsUpdate=X,Se.type=Y}function Te(w){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function lt(w){const B=w.target;B.removeEventListener("dispose",lt),Ht(B)}function Ht(w){An(w),Ue.remove(w)}function An(w){const B=Ue.get(w).programs;B!==void 0&&(B.forEach(function($){ne.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,X,Y,ye){B===null&&(B=ot);const ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=nh(w,B,$,X,Y);te.setMaterial(X,ke);let Pe=$.index,Ye=1;if(X.wireframe===!0){if(Pe=W.getWireframeAttribute($),Pe===void 0)return;Ye=2}const et=$.drawRange,ft=$.attributes.position;let He=et.start*Ye,ht=(et.start+et.count)*Ye;ye!==null&&(He=Math.max(He,ye.start*Ye),ht=Math.min(ht,(ye.start+ye.count)*Ye)),Pe!==null?(He=Math.max(He,0),ht=Math.min(ht,Pe.count)):ft!=null&&(He=Math.max(He,0),ht=Math.min(ht,ft.count));const Ft=ht-He;if(Ft<0||Ft===1/0)return;Ee.setup(Y,X,be,$,Pe);let Pt,Ct=Z;if(Pe!==null&&(Pt=b.get(Pe),Ct=oe,Ct.setIndex(Pt)),Y.isMesh)X.wireframe===!0?(te.setLineWidth(X.wireframeLinewidth*re()),Ct.setMode(P.LINES)):Ct.setMode(P.TRIANGLES);else if(Y.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),te.setLineWidth(Qt*re()),Y.isLineSegments?Ct.setMode(P.LINES):Y.isLineLoop?Ct.setMode(P.LINE_LOOP):Ct.setMode(P.LINE_STRIP)}else Y.isPoints?Ct.setMode(P.POINTS):Y.isSprite&&Ct.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Qt=Y._multiDrawStarts,ze=Y._multiDrawCounts,on=Y._multiDrawCount,yt=Pe?b.get(Pe).bytesPerElement:1,Ai=Ue.get(X).currentProgram.getUniforms();for(let jt=0;jt<on;jt++)Ai.setValue(P,"_gl_DrawID",jt),Ct.render(Qt[jt]/yt,ze[jt])}else if(Y.isInstancedMesh)Ct.renderInstances(He,Ft,Y.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ze=Math.min($.instanceCount,Qt);Ct.renderInstances(He,Ft,ze)}else Ct.render(He,Ft)};function Wl(w,B,$,X){k!==null&&w.isNodeMaterial&&k.setObject(X,w),ue===!0&&j.setState(w,$,!1),w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,Cs(w,B,X),w.side=Oi,w.needsUpdate=!0,Cs(w,B,X),w.side=_t):Cs(w,B,X)}this.compile=function(w,B,$=null){$===null&&($=w),k!==null&&k.renderStart(w,B,$),E=Q.get($),E.init(B),S.push(E),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==$&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),me=this.localClippingEnabled,ue=j.init(this.clippingPlanes,me),ue===!0&&j.setGlobalState(this.clippingPlanes,B),k!==null&&Se.render(E.state.shadowsArray,$,B);const X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ye=Y.material;if(ye)if(Array.isArray(ye))for(let ke=0;ke<ye.length;ke++){const be=ye[ke];Wl(be,$,B,Y),X.add(be)}else Wl(ye,$,B,Y),X.add(ye)}),E=S.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(w,B,$=null){const X=this.compile(w,B,$);return new Promise(Y=>{function ye(){if(X.forEach(function(ke){const Pe=Ue.get(ke).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(ke)}),X.size===0){Y(w);return}setTimeout(ye,10)}Ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ca=null;function eh(w){Ca&&Ca(w)}function Xl(){Ti.stop()}function Yl(){Ti.start()}const Ti=new Cu;Ti.setAnimationLoop(eh),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){Ca=w,le.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},le.addEventListener("sessionstart",Xl),le.addEventListener("sessionend",Yl),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(w,B);const $=le.enabled===!0&&le.isPresenting===!0,X=R!==null&&(V===null||$)&&R.begin(A,V);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,B,V),E=Q.get(w,S.length),E.init(B),E.state.textureUnits=$e.getTextureUnits(),S.push(E),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?fe.setFromArrayCamera(B):K.setFromProjectionMatrix(de,Un,B.reversedDepth),me=this.localClippingEnabled,ue=j.init(this.clippingPlanes,me),T=Me.get(w,f.length),T.init(),f.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const ke=A.xr.getDepthSensingMesh();ke!==null&&Pa(ke,B,-1/0,A.sortObjects)}Pa(w,B,0,A.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(ie,he),ut=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ut&&Be.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&j.beginShadows();const Y=E.state.shadowsArray;if(Se.render(Y,w,B),ue===!0&&j.endShadows(),(X&&R.hasRenderPass())===!1){const ke=T.opaque,be=T.transmissive;if(E.setupLights(),B.isArrayCamera){const Pe=B.cameras;if(be.length>0)for(let Ye=0,et=Pe.length;Ye<et;Ye++){const ft=Pe[Ye];ql(ke,be,w,ft)}ut&&Be.render(w);for(let Ye=0,et=Pe.length;Ye<et;Ye++){const ft=Pe[Ye];$l(T,w,ft,ft.viewport)}}else be.length>0&&ql(ke,be,w,B),ut&&Be.render(w),$l(T,w,B)}V!==null&&z===0&&($e.updateMultisampleRenderTarget(V),$e.updateRenderTargetMipmap(V)),X&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,B),Ee.resetDefaultState(),F=-1,U=null,S.pop(),S.length>0?(E=S[S.length-1],$e.setTextureUnits(E.state.textureUnits),ue===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,k!==null&&k.renderEnd()};function Pa(w,B,$,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const ke=B.isArrayCamera?fe:K;if(!w.frustumCulled||w.intersectsFrustum(ke)){X&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);const be=ae.update(w),Pe=w.material;Pe.visible&&T.push(w,be,Pe,$,Fe.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){const ke=B.isArrayCamera?fe:K;if(!w.frustumCulled||w.intersectsFrustum(ke)){const be=ae.update(w),Pe=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Pe)){const Ye=be.groups;for(let et=0,ft=Ye.length;et<ft;et++){const He=Ye[et],ht=Pe[He.materialIndex];ht&&ht.visible&&T.push(w,be,ht,$,Fe.z,He,B)}}else Pe.visible&&T.push(w,be,Pe,$,Fe.z,null,B)}}}const ye=w.children;for(let ke=0,be=ye.length;ke<be;ke++)Pa(ye[ke],B,$,X)}function $l(w,B,$,X){const{opaque:Y,transmissive:ye,transparent:ke}=w;E.setupLightsView($),ue===!0&&j.setGlobalState(A.clippingPlanes,$),X&&te.viewport(ee.copy(X)),Y.length>0&&fr(Y,B,$),ye.length>0&&fr(ye,B,$),ke.length>0&&fr(ke,B,$),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ql(w,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const He=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Wn(1,1,{generateMipmaps:!0,type:He?Yn:Mn,minFilter:mn,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[X.id],ke=X.viewport||ee;ye.setSize(ke.z*A.transmissionResolutionScale,ke.w*A.transmissionResolutionScale);const be=A.getRenderTarget(),Pe=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(J),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),ut&&Be.render($);const et=A.toneMapping;A.toneMapping=li;const ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),ue===!0&&j.setGlobalState(A.clippingPlanes,X),fr(w,$,X),$e.updateMultisampleRenderTarget(ye),$e.updateRenderTargetMipmap(ye),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,Ft=B.length;ht<Ft;ht++){const Pt=B[ht],{object:Ct,geometry:Qt,material:ze,group:on}=Pt;if(ze.side===_t&&Ct.layers.test(X.layers)){const yt=ze.side;ze.side=hn,ze.needsUpdate=!0,Kl(Ct,$,X,Qt,ze,on),ze.side=yt,ze.needsUpdate=!0,He=!0}}He===!0&&($e.updateMultisampleRenderTarget(ye),$e.updateRenderTargetMipmap(ye))}A.setRenderTarget(be,Pe,Ye),A.setClearColor(J,ge),ft!==void 0&&(X.viewport=ft),A.toneMapping=et}function fr(w,B,$){const X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,ye=w.length;Y<ye;Y++){const ke=w[Y],{object:be,geometry:Pe,group:Ye}=ke;let et=ke.material;et.allowOverride===!0&&X!==null&&(et=X),be.layers.test($.layers)&&Kl(be,B,$,Pe,et,Ye)}}function Kl(w,B,$,X,Y,ye){k!==null&&Y.isNodeMaterial&&k.setObject(w,Y),w.onBeforeRender(A,B,$,X,Y,ye),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,B,$,X,w,ye),Y.transparent===!0&&Y.side===_t&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,A.renderBufferDirect($,B,X,Y,w,ye),Y.side=Oi,Y.needsUpdate=!0,A.renderBufferDirect($,B,X,Y,w,ye),Y.side=_t):A.renderBufferDirect($,B,X,Y,w,ye),w.onAfterRender(A,B,$,X,Y,ye)}function Jl(w){let B=0;for(const $ of w)$.texture!==null&&B++;return B}function Cs(w,B,$){B.isScene!==!0&&(B=ot);const X=Ue.get(w),Y=E.state.lights,ye=E.state.shadowsArray,ke=Y.state.version,be=ne.getParameters(w,Y.state,ye,B,$,E.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(be);let Ye=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=C.get(w.envMap||X.environment,et),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ye===void 0&&(w.addEventListener("dispose",lt),Ye=new Map,X.programs=Ye,X.programVariants=new Map);let ft=Ye.get(Pe);if(ft!==void 0){if(X.currentProgram===ft&&X.lightsStateVersion===ke)return Ql(w,be),ft}else be.uniforms=ne.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,$,be),w.onBeforeCompile(be,A),ft=ne.acquireProgram(be,Pe),Ye.set(Pe,ft),X.uniforms=be.uniforms;const He=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=j.uniform),Ql(w,be),X.needsLights=sh(w),X.lightsStateVersion=ke,X.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.sunLights.value=Y.state.sun,He.sunLightShadows.value=Y.state.sunShadow,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.sunShadowMatrix.value=Y.state.sunShadowMatrix,He.sunShadowCascade.value=Y.state.sunShadowCascade,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Jl(E.state.lightProbeGridArray),X.currentProgram=ft,X.uniformsList=null,ft}function th(w,B,$,X,Y){const ye=Ue.get(w),ke=ye.currentProgram.id+","+X+","+Y;let be=ye.programVariants.get(ke);return be===void 0?(be=Cs(w,B,$),ye.programVariants.set(ke,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=X,ye.toneMapping=Y),be}function Zl(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=ra.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ql(w,B){const $=Ue.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function nh(w,B,$,X,Y){B.isScene!==!0&&(B=ot),$e.resetTextureUnits();const ye=B.fog,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,be=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pt.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ye=C.get(X.envMap||ke,Pe),et=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ft=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Ft=!!$.morphAttributes.color;let Pt=li;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pt=A.toneMapping);const Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,ze=Ue.get(X),on=E.state.lights;if(ue===!0&&(me===!0||w!==U)){const It=w===U&&X.id===F;j.setState(X,w,It)}let yt=!1,Ai=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==on.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ye||X.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==j.numPlanes||ze.numIntersection!==j.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==ft||ze.morphTargets!==He||ze.morphNormals!==ht||ze.morphColors!==Ft||ze.morphTargetsCount!==Qt||ze.numLightProbeGrids!==Jl(E.state.lightProbeGridArray)?yt=!0:(ze.outputColorSpace!==be||ze.toneMapping!==Pt)&&(Ai=!0):(yt=!0,ze.__version=X.version);let jt=ze.currentProgram;(yt===!0||Ai===!0)&&(jt=Ai===!0?th(X,B,Y,be,Pt):Cs(X,B,Y),k&&X.isNodeMaterial&&k.onUpdateProgram(X,jt,ze));let pr=!1,gi=!1,Ri=!1;const gt=jt.getUniforms(),Kt=ze.uniforms;if(te.useProgram(jt.program)&&(pr=!0,gi=!0,Ri=!0),X.id!==F&&(F=X.id,gi=!0),pr||U!==w){te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gt.setValue(P,"projectionMatrix",w.projectionMatrix),gt.setValue(P,"viewMatrix",w.matrixWorldInverse);const Xt=gt.map.cameraPosition;Xt!==void 0&&Xt.setValue(P,We.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&gt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,gi=!0,Ri=!0)}if(ze.needsLights&&(on.state.sunShadowMap.length>0&&gt.setValue(P,"sunShadowMap",on.state.sunShadowMap,$e),on.state.directionalShadowMap.length>0&&gt.setValue(P,"directionalShadowMap",on.state.directionalShadowMap,$e),on.state.spotShadowMap.length>0&&gt.setValue(P,"spotShadowMap",on.state.spotShadowMap,$e),on.state.pointShadowMap.length>0&&gt.setValue(P,"pointShadowMap",on.state.pointShadowMap,$e)),Y.isSkinnedMesh){gt.setOptional(P,Y,"bindMatrix"),gt.setOptional(P,Y,"bindMatrixInverse");const It=Y.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(P,"boneTexture",It.boneTexture,$e))}Y.isBatchedMesh&&(gt.setOptional(P,Y,"batchingTexture"),gt.setValue(P,"batchingTexture",Y._matricesTexture,$e),gt.setOptional(P,Y,"batchingIdTexture"),gt.setValue(P,"batchingIdTexture",Y._indirectTexture,$e),gt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&gt.setValue(P,"batchingColorTexture",Y._colorsTexture,$e));const Rn=$.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&L.update(Y,$,jt),(gi||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,gt.setValue(P,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Kt.envMapIntensity.value=B.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=__()),gi){if(gt.setValue(P,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&ih(Kt,Ri),ye&&X.fog===!0&&ve.refreshFogUniforms(Kt,ye),ve.refreshMaterialUniforms(Kt,X,_e,Ve,E.state.transmissionRenderTarget[w.id]),ze.needsLights&&ze.numLightProbeGrids>0){const It=M;let Xt=0;for(const Fn of E.state.lightProbeGridArray)Fn.texture!==null&&(It.textures[Xt]=Fn.texture,It.min[Xt]=Fn.boundingBox.min,It.max[Xt]=Fn.boundingBox.max,It.resolution[Xt]=Fn.resolution,It.intensity[Xt]=Fn.intensity,Xt++);for(const Fn in It)It[Fn].length=Xt;Kt.probesSH.value=It.textures,Kt.probesMin.value=It.min,Kt.probesMax.value=It.max,Kt.probesResolution.value=It.resolution,Kt.probesIntensity.value=It.intensity}ra.upload(P,Zl(ze),Kt,$e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ra.upload(P,Zl(ze),Kt,$e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(P,"center",Y.center),gt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),gt.setValue(P,"normalMatrix",Y.normalMatrix),gt.setValue(P,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const It=X.uniformsGroups;for(let Xt=0,Fn=It.length;Xt<Fn;Xt++){const ec=It[Xt];we.update(ec,jt),we.bind(ec,jt)}}return jt}function ih(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function sh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,B,$){const X=Ue.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=B,Ue.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const $=Ue.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,$=0){V=w,H=B,z=$;let X=null,Y=!1,ye=!1;if(w){const be=Ue.get(w);if(be.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(P.FRAMEBUFFER,be.__webglFramebuffer),ee.copy(w.viewport),se.copy(w.scissor),Ne=w.scissorTest,te.viewport(ee),te.scissor(se),te.setScissorTest(Ne),F=-1;return}else if(be.__webglFramebuffer===void 0)$e.setupRenderTarget(w);else if(be.__hasExternalTextures)$e.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const et=w.depthTexture;if(be.__boundDepthTexture!==et){if(et!==null&&Ue.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(w)}}const Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);const Ye=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?X=Ye[B][$]:X=Ye[B],Y=!0):w.samples>0&&$e.useMultisampledRTT(w)===!1?X=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[$]:X=Ye,ee.copy(w.viewport),se.copy(w.scissor),Ne=w.scissorTest}else ee.copy(Ie).multiplyScalar(_e).round(),se.copy(Xe).multiplyScalar(_e).round(),Ne=je;if($!==0&&(X=N),te.bindFramebuffer(P.FRAMEBUFFER,X)&&te.drawBuffers(w,X),te.viewport(ee),te.scissor(se),te.setScissorTest(Ne),Y){const be=Ue.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,$)}else if(ye){const be=B;for(let Pe=0;Pe<w.textures.length;Pe++){const Ye=Ue.get(w.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,Ye.__webglTexture,$,be)}}else if(w!==null&&$!==0){const be=Ue.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,$)}F=-1};function jl(w){const B=Ue.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Le.textureFormatReadable(w.format),B.__typeReadable=Le.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,$,X,Y,ye,ke,be=0){if(!(w&&w.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){const Ye=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);try{const et=w.textures[be],ft=et.format,He=et.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=jl(et);if(ht.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&$>=0&&$<=w.height-Y&&P.readPixels(B,$,X,Y,xe.convert(ft),xe.convert(He),ye)}finally{te.bindFramebuffer(P.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,X,Y,ye,ke,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=w.width-X&&$>=0&&$<=w.height-Y){const Ye=te.getBoundFramebuffer(P.READ_FRAMEBUFFER);te.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);const et=w.textures[be],ft=et.format,He=et.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ht=jl(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.bufferData(P.PIXEL_PACK_BUFFER,ye.byteLength,P.STREAM_READ),P.readPixels(B,$,X,Y,xe.convert(ft),xe.convert(He),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(P.READ_FRAMEBUFFER,Ye);const Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bh(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ye),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ft),P.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,$=0){const X=Math.pow(2,-$),Y=Math.floor(w.image.width*X),ye=Math.floor(w.image.height*X),ke=B!==null?B.x:0,be=B!==null?B.y:0;$e.setTexture2D(w,0),te.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,ke,be,Y,ye),te.unbindTexture()},this.copyTextureToTexture=function(w,B,$=null,X=null,Y=0,ye=0){let ke,be,Pe,Ye,et,ft,He,ht,Ft;const Pt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if($!==null)ke=$.max.x-$.min.x,be=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,et=$.min.y,ft=$.isBox3?$.min.z:0;else{const gt=Math.pow(2,-Y);ke=Math.floor(w.width*gt),be=Math.floor(w.height*gt),w.isDataArrayTexture?Pe=Pt.depth:w.isData3DTexture?Pe=Math.floor(Pt.depth*gt):Pe=1,Ye=0,et=0,ft=0}X!==null?(He=X.x,ht=X.y,Ft=X.z):(He=0,ht=0,Ft=0);const Ct=xe.convert(B.format),Qt=xe.convert(B.type);let ze;B.isData3DTexture?($e.setTexture3D(B,0),ze=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($e.setTexture2DArray(B,0),ze=P.TEXTURE_2D_ARRAY):($e.setTexture2D(B,0),ze=P.TEXTURE_2D),te.activeTexture(P.TEXTURE0),te.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),te.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),te.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const on=te.getParameter(P.UNPACK_ROW_LENGTH),yt=te.getParameter(P.UNPACK_IMAGE_HEIGHT),Ai=te.getParameter(P.UNPACK_SKIP_PIXELS),jt=te.getParameter(P.UNPACK_SKIP_ROWS),pr=te.getParameter(P.UNPACK_SKIP_IMAGES);te.pixelStorei(P.UNPACK_ROW_LENGTH,Pt.width),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt.height),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),te.pixelStorei(P.UNPACK_SKIP_ROWS,et),te.pixelStorei(P.UNPACK_SKIP_IMAGES,ft);const gi=w.isDataArrayTexture||w.isData3DTexture,Ri=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const gt=Ue.get(w),Kt=Ue.get(B),Rn=Ue.get(gt.__renderTarget),It=Ue.get(Kt.__renderTarget);te.bindFramebuffer(P.READ_FRAMEBUFFER,Rn.__webglFramebuffer),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Xt=0;Xt<Pe;Xt++)gi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,Y,ft+Xt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,ye,Ft+Xt)),P.blitFramebuffer(Ye,et,Ye+ke,et+be,He,ht,He+ke,ht+be,P.DEPTH_BUFFER_BIT,P.NEAREST);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Ue.has(w)){const gt=Ue.get(w),Kt=Ue.get(B);te.bindFramebuffer(P.READ_FRAMEBUFFER,G),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,O);for(let Rn=0;Rn<Pe;Rn++)gi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,Y,ft+Rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gt.__webglTexture,Y),Ri?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,ye,Ft+Rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,ye),Y!==0?P.blitFramebuffer(Ye,et,Ye+ke,et+be,He,ht,He+ke,ht+be,P.COLOR_BUFFER_BIT,P.NEAREST):Ri?P.copyTexSubImage3D(ze,ye,He,ht,Ft+Rn,Ye,et,ke,be):P.copyTexSubImage2D(ze,ye,He,ht,Ye,et,ke,be);te.bindFramebuffer(P.READ_FRAMEBUFFER,null),te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ri?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(ze,ye,He,ht,Ft,ke,be,Pe,Ct,Qt,Pt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(ze,ye,He,ht,Ft,Pt.width,Pt.height,Pe,Ct,Pt.data):P.texSubImage3D(ze,ye,He,ht,Ft,ke,be,Pe,Ct,Qt,Pt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ye,He,ht,ke,be,Ct,Qt,Pt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ye,He,ht,Pt.width,Pt.height,Ct,Pt.data):P.texSubImage2D(P.TEXTURE_2D,ye,He,ht,ke,be,Ct,Qt,Pt);te.pixelStorei(P.UNPACK_ROW_LENGTH,on),te.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt),te.pixelStorei(P.UNPACK_SKIP_PIXELS,Ai),te.pixelStorei(P.UNPACK_SKIP_ROWS,jt),te.pixelStorei(P.UNPACK_SKIP_IMAGES,pr),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(ze),te.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&$e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$e.setTextureCube(w,0):w.isData3DTexture?$e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$e.setTexture2DArray(w,0):$e.setTexture2D(w,0),te.unbindTexture()},this.resetState=function(){H=0,z=0,V=null,te.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class S_ extends nu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new vt;e.deleteAttribute("uv");const t=new Qe({side:hn}),n=new Qe,s=new Au(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new q(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ai(e,n,6),o=new Wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new q(e,cs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new q(e,cs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new q(e,cs(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new q(e,cs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new q(e,cs(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const p=new q(e,cs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function cs(i){return new cp({color:0,emissive:16777215,emissiveIntensity:i})}const M_=JSON.parse(`[{"id":"vv_001","type":"lifestyle","text":"Become a Highly-Respected Doctor","points":25},{"id":"vv_002","type":"lifestyle","text":"Create Cutting-Edge Software","points":20},{"id":"vv_003","type":"lifestyle","text":"Become an Inspirational Teacher","points":25},{"id":"vv_004","type":"lifestyle","text":"Design Architectural Masterpieces","points":20},{"id":"vv_005","type":"lifestyle","text":"Join the Thriving Gig Economy","points":10},{"id":"vv_006","type":"lifestyle","text":"Build a Profitable Online Business","points":15},{"id":"vv_007","type":"lifestyle","text":"Create Innovative Mobile Apps","points":20},{"id":"vv_008","type":"lifestyle","text":"Develop and Sell Engaging Online Courses","points":20},{"id":"vv_009","type":"lifestyle","text":"Write a Best-Selling Novel or Memoir","points":15},{"id":"vv_010","type":"lifestyle","text":"Launch a Popular Podcast","points":15},{"id":"vv_011","type":"lifestyle","text":"Master Homebrewing and Share Your Craft","points":10},{"id":"vv_012","type":"lifestyle","text":"Become a Talented Amateur Photographer","points":10},{"id":"vv_013","type":"lifestyle","text":"Teach and Perform Salsa Dancing","points":10},{"id":"vv_014","type":"lifestyle","text":"Create and Sell Urban Gardening Kits","points":15},{"id":"vv_015","type":"lifestyle","text":"Design and Market Unique Board Games","points":15},{"id":"vv_016","type":"lifestyle","text":"Learn Calligraphy and Sell Custom Artwork","points":10},{"id":"vv_017","type":"lifestyle","text":"Become a Skilled Chef and Sell Recipe Books","points":15},{"id":"vv_018","type":"lifestyle","text":"Travel, Blog, and Sell Travel Guides","points":15},{"id":"vv_019","type":"lifestyle","text":"Restore and Sell Vintage Cars","points":10},{"id":"vv_020","type":"lifestyle","text":"Teach and Sell Scuba Diving Experiences","points":10},{"id":"vv_021","type":"lifestyle","text":"Own and Operate a Luxury Vineyard","points":10},{"id":"vv_022","type":"lifestyle","text":"Explore the World on a Private Yacht","points":10},{"id":"vv_023","type":"lifestyle","text":"Invest in and Restore Historic Properties","points":20},{"id":"vv_024","type":"lifestyle","text":"Establish a High-end Art Gallery and Collection","points":15},{"id":"vv_025","type":"lifestyle","text":"Host Exclusive Charity Galas and Events","points":20},{"id":"vv_026","type":"lifestyle","text":"Enjoy a World Tour of Prestigious Golf Courses","points":10},{"id":"vv_027","type":"lifestyle","text":"Indulge in Gourmet Culinary Tours Around the Globe","points":10},{"id":"vv_028","type":"lifestyle","text":"Start a Creative Writing Circle and Share Stories","points":10},{"id":"vv_029","type":"lifestyle","text":"Engage in Daily Meditation and Mindfulness Practices","points":10},{"id":"vv_030","type":"lifestyle","text":"Explore Hiking Trails and Discover Nature's Beauty","points":10},{"id":"vv_031","type":"lifestyle","text":"Join a Local Community Service Group and Volunteer","points":15},{"id":"vv_032","type":"lifestyle","text":"Learn and Practice Origami with Recycled Paper","points":10},{"id":"vv_033","type":"lifestyle","text":"Attend Exclusive Film Premieres and Red Carpet Events","points":10},{"id":"vv_034","type":"lifestyle","text":"Embark on a Luxury African Safari Adventure","points":10},{"id":"vv_035","type":"lifestyle","text":"Learn to Fly a Private Plane","points":10},{"id":"vv_036","type":"lifestyle","text":"Enjoy Private Ski Chalet Getaways in Exclusive Resorts","points":10},{"id":"vv_037","type":"lifestyle","text":"Become a Professional Meme Creator","points":5},{"id":"vv_038","type":"lifestyle","text":"Open an Art Gallery for Paintings by Animals","points":5},{"id":"vv_039","type":"lifestyle","text":"Start a Disco Dance Club for Robots","points":5},{"id":"vv_040","type":"lifestyle","text":"Launch a Detective Agency for Lost Socks","points":5},{"id":"vv_041","type":"lifestyle","text":"Participate in Illegal Street Racing","points":-15},{"id":"vv_042","type":"lifestyle","text":"Quit Your Job to Become a Full-Time Conspiracy Theorist","points":-20},{"id":"vv_043","type":"lifestyle","text":"Start a Collection of Exotic, Venomous Pets","points":-10},{"id":"vv_044","type":"lifestyle","text":"Putting Your Entire Fortune in a Shady Cryptocurrency","points":-20},{"id":"vv_045","type":"lifestyle","text":"Attempt to Break World Records for Unhealthy Food Consumption","points":-10},{"id":"vv_046","type":"lifestyle","text":"Pursue a Career as a Professional Couch Potato","points":-15},{"id":"vv_047","type":"lifestyle","text":"Being a Self-Proclaimed Vampire Hunter","points":-15},{"id":"vv_048","type":"lifestyle","text":"Doing World Tours of Haunted Dollhouses","points":-20},{"id":"vv_049","type":"lifestyle","text":"Having a Collection of Over 10,000 Socks with Faces","points":-10},{"id":"vv_050","type":"lifestyle","text":"Training a Team of Squirrels to Become Your Personal Assistants","points":-15},{"id":"vv_051","type":"lifestyle","text":"Investing Your Life Savings in Inflatable Bouncy Castles","points":-20},{"id":"vv_052","type":"lifestyle","text":"Attempting to Set a World Record for Most Expired Food Consumed","points":-10},{"id":"vv_053","type":"lifestyle","text":"Organizing Spontaneous Karaoke Flash Mobs at Random Public Spaces","points":-15},{"id":"vv_054","type":"vice","text":"Procrastinate Like There's No Tomorrow","points":-20},{"id":"vv_055","type":"vice","text":"Get Involved in High-stakes Gambling","points":-20},{"id":"vv_056","type":"vice","text":"Gossip Like You're a Tabloid Reporter","points":-20},{"id":"vv_057","type":"vice","text":"Neglect Personal Relationships Like a Hermit","points":-20},{"id":"vv_058","type":"vice","text":"Spend Money Like It's Going Out of Style","points":-20},{"id":"vv_059","type":"vice","text":"Work So Much You Forget Your Own Name","points":-10},{"id":"vv_060","type":"vice","text":"Take on So Many Projects, You Need a Project Manager for Your Life","points":-10},{"id":"vv_061","type":"vice","text":"Be So Competitive, You'd Race Your Own Shadow","points":-10},{"id":"vv_062","type":"vice","text":"Obsess Over Social Media Like a Digital Sherlock Holmes","points":-10},{"id":"vv_063","type":"vice","text":"Develop an Unhealthy Obsession with Garden Gnomes","points":-10},{"id":"vv_064","type":"vice","text":"Start a Spontaneous Dance Party Everywhere You Go","points":-10},{"id":"vv_065","type":"vice","text":"Attempt to Pet Every Squirrel You See","points":-10},{"id":"vv_066","type":"vice","text":"Dress Like a Superhero and Fight Imaginary Villains in Public","points":-10},{"id":"vv_067","type":"vice","text":"Become a Mime and Trap Yourself in an Invisible Box","points":-10},{"id":"vv_068","type":"vice","text":"Pretend to Be a Time Traveler and Give Ridiculous Predictions","points":-10},{"id":"vv_069","type":"vice","text":"Collect Bottle Caps, But Only from 1998","points":-5},{"id":"vv_070","type":"vice","text":"Insist on Communicating Exclusively Through Limericks","points":-5},{"id":"vv_071","type":"vice","text":"Become a Diehard Fan of an Obscure Sport","points":-5},{"id":"vv_072","type":"vice","text":"Sing Karaoke in the Middle of the Grocery Store","points":-5},{"id":"vv_073","type":"vice","text":"Obsess Over Elvish Language and Insist on Speaking It Exclusively","points":-5},{"id":"vv_074","type":"vice","text":"Napping as a Competitive Sport","points":-10},{"id":"vv_075","type":"vice","text":"Developing an Unhealthy Obsession with Cat Memes","points":-5},{"id":"vv_076","type":"vice","text":"Becoming a Professional Whistler in a Quiet Library","points":-15},{"id":"vv_077","type":"vice","text":"Collecting Every Edition of the Same Self-help Book","points":-10},{"id":"vv_078","type":"vice","text":"Hiding Dozens of Rubber Ducks in Public Fountains","points":-5},{"id":"vv_079","type":"fortune","text":"Inherit a Fortune From a Relative","points":30},{"id":"vv_080","type":"fortune","text":"Win the Lottery","points":30},{"id":"vv_081","type":"fortune","text":"Find a Rare Collectible Worth a Small Fortune","points":20},{"id":"vv_082","type":"fortune","text":"Get Promoted at Work","points":10},{"id":"vv_083","type":"fortune","text":"Land a High-paying Job","points":10},{"id":"vv_084","type":"fortune","text":"Invest in a Booming Business","points":10},{"id":"vv_085","type":"fortune","text":"Receive a Generous Gift from a Friend","points":10},{"id":"vv_086","type":"fortune","text":"Go on a Luxury Vacation Courtesy of a Sweepstakes Win","points":5},{"id":"vv_087","type":"fortune","text":"Find a $100 Bill on the Street","points":5},{"id":"vv_088","type":"fortune","text":"Get a Scholarship for an Educational Program","points":5},{"id":"vv_089","type":"fortune","text":"Discover a Hidden Talent","points":10},{"id":"vv_090","type":"fortune","text":"Receive a Lucrative Freelance Gig","points":10},{"id":"vv_091","type":"fortune","text":"Create a Viral Social Media Post","points":5},{"id":"vv_092","type":"fortune","text":"Win a Valuable Prize in a Contest","points":5},{"id":"vv_093","type":"fortune","text":"Find a Long-lost Valuable Heirloom","points":25},{"id":"vv_094","type":"badbreak","text":"Your Car Was Stolen","points":-10},{"id":"vv_095","type":"badbreak","text":"Unexpectedly Owe Back Taxes","points":-10},{"id":"vv_096","type":"badbreak","text":"You Cracked Your Smartphone Screen","points":-5},{"id":"vv_097","type":"badbreak","text":"Had Minor Fender Bender","points":-10},{"id":"vv_098","type":"badbreak","text":"Lost an Important Document","points":-5},{"id":"vv_099","type":"badbreak","text":"Bitten by an Exotic Spider","points":-10},{"id":"vv_100","type":"badbreak","text":"Fell into a Manhole","points":-10},{"id":"vv_101","type":"badbreak","text":"Accidentally Deleted Important Files","points":-5},{"id":"vv_102","type":"badbreak","text":"Locked Out of Your House","points":-5},{"id":"vv_103","type":"badbreak","text":"Spilled Coffee on Your Digital Device","points":-5},{"id":"vv_104","type":"badbreak","text":"Got Lost in a New City","points":-5},{"id":"vv_105","type":"badbreak","text":"Accidentally Dyed Hair Green","points":-5},{"id":"vv_106","type":"badbreak","text":"Lost Your Wedding Ring","points":-10},{"id":"vv_107","type":"badbreak","text":"Forgotten Anniversary","points":-5},{"id":"vv_108","type":"badbreak","text":"Stubbed Your Toe on a Solid Oak Table","points":-5},{"id":"vv_109","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_110","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_111","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_112","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_113","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_114","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_115","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_116","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_117","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0},{"id":"vv_118","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0}]`),y_=[{id:"d1_001",type:"vice",text:"Procrastinate Like There's No Tomorrow",points:-20},{id:"d1_002",type:"vice",text:"Spend Money Like It's Going Out of Style",points:-20},{id:"d1_003",type:"vice",text:"Work So Much That You Sleep Under Your Desk",points:-20},{id:"d1_004",type:"vice",text:"Be So Competitive, You'd Race Your Own Shadow",points:-10},{id:"d1_005",type:"vice",text:"Game So Much That You Treat Real People Like NPCs (Game Characters)",points:-10},{id:"d1_006",type:"vice",text:"You Howl Obscure Karaoke Songs Every Ten Minutes",points:-10},{id:"d1_007",type:"vice",text:"You Attempt to Pet Every Squirrel That You See",points:-10},{id:"d1_008",type:"vice",text:"Dress Like a Superhero and Fight Imaginary Villains in Public",points:-10},{id:"d1_009",type:"vice",text:"Pretend to Be a Time Traveler and Give Ridiculous Predictions",points:-10},{id:"d1_010",type:"vice",text:"You Wish That Napping Was A Competitive Sport",points:-10},{id:"d1_011",type:"badbreak",text:"Your Car Was Stolen",points:-10},{id:"d1_012",type:"badbreak",text:"Unexpectedly Owe Back Taxes",points:-10},{id:"d1_013",type:"badbreak",text:"You Cracked Your Smartphone Screen",points:-5},{id:"d1_014",type:"badbreak",text:"Had Minor Fender Bender",points:-10},{id:"d1_015",type:"badbreak",text:"Lost An Important Document",points:-5},{id:"d1_016",type:"badbreak",text:"You Lost Your Keys",points:-5},{id:"d1_017",type:"badbreak",text:"Spilled Coffee On Your Digital Device",points:-5},{id:"d1_018",type:"badbreak",text:"Stubbed Your Toe",points:-5},{id:"d1_019",type:"fortune",text:"Receive An Inheritance From A Distant Relative",points:25},{id:"d1_020",type:"fortune",text:"Win The Lottery",points:25},{id:"d1_021",type:"fortune",text:"Go on a Luxury Vacation Courtesy of a Sweepstakes Win",points:15},{id:"d1_022",type:"fortune",text:"You Become A Local Celebrity",points:15},{id:"d1_023",type:"fortune",text:"Receive Multiple Scholarships For An Educational Program",points:15},{id:"d1_024",type:"fortune",text:"Land A High-Paying Job",points:15},{id:"d1_025",type:"fortune",text:"Invest In A Booming Business",points:15},{id:"d1_026",type:"fortune",text:"Receive A Generous Gift From Your Best Friend",points:5},{id:"d1_027",type:"fortune",text:"Discover A Hidden Talent",points:5},{id:"d1_028",type:"fortune",text:"Start A Lucrative Side Hustle",points:5},{id:"d1_029",type:"lifestyle",text:"You Host Charity Galas For Non-Profit Organizations",points:25},{id:"d1_030",type:"lifestyle",text:"Become A World Renown Artist",points:25},{id:"d1_031",type:"lifestyle",text:"Become A Highly-Respected Doctor",points:25},{id:"d1_032",type:"lifestyle",text:"Create Cutting-Edge Software",points:20},{id:"d1_033",type:"lifestyle",text:"Design Architectural Masterpieces",points:20},{id:"d1_034",type:"lifestyle",text:"Become A Popular Content Creator",points:20},{id:"d1_035",type:"lifestyle",text:"Write A Best-Selling Novel Or Memoir",points:15},{id:"d1_036",type:"lifestyle",text:"Launch A Popular Podcast",points:15},{id:"d1_037",type:"lifestyle",text:"Travel The World And Share Your Experiences",points:10},{id:"d1_038",type:"lifestyle",text:"Create And Sell Urban Gardening Kits",points:15},{id:"d1_039",type:"lifestyle",text:"Design And Market Unique Board Games",points:15},{id:"d1_040",type:"lifestyle",text:"Explore The Seven Seas On A Private Yacht",points:10},{id:"d1_041",type:"lifestyle",text:"Master Homebrewing And Share Your Craft",points:10},{id:"d1_042",type:"lifestyle",text:"Restore And Sell Vintage Cars",points:10},{id:"d1_043",type:"lifestyle",text:"Teach And Sell Scuba Diving Experiences",points:10},{id:"d1_044",type:"lifestyle",text:"Learn Calligraphy And Sell Custom Artwork",points:10},{id:"d1_045",type:"lifestyle",text:"Become A Talented Amateur Photographer",points:10},{id:"d1_046",type:"lifestyle",text:"Indulge In Gourmet Culinary Tours Around The Globe",points:10},{id:"d1_047",type:"lifestyle",text:"Quit Your Job To Become A Full-Time Conspiracy Theorist",points:-20},{id:"d1_048",type:"lifestyle",text:"Launch a Detective Agency for Lost Socks",points:10},{id:"d1_049",type:"lifestyle",text:"Doing World Tours Of Haunted Dollhouses",points:-20},{id:"d1_050",type:"lifestyle",text:"Participate In Illegal Street Racing",points:-15},{id:"d1_051",type:"lifestyle",text:"Pursue A Career As A Professional Couch Potato",points:-15},{id:"d1_052",type:"lifestyle",text:"Start A Collection Of Bizzare And Venomous Pets",points:-10},{id:"d1_053",type:"lifestyle",text:"Set a World Record for Most Expired Food Consumed",points:-15},{id:"d1_054",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_055",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_056",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_057",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_058",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0}],b_=["fortune","vice","badbreak","lifestyle","action"],md={master:M_,deck1:y_,callCycle:b_},E_=new Eu,ms={},co=new Map,w_={fortune:"./assets/templates/fortune_blank_clean.png",vice:"./assets/templates/vice_blank_clean.png",vice_n10:"./assets/templates/vice_n10_clean.png",badbreak:"./assets/templates/badbreak_blank_clean.png",life_p25:"./assets/templates/lifestyle_p25_clean.png",life_p20:"./assets/templates/lifestyle_p20_clean.png",life_p10:"./assets/templates/lifestyle_p10_clean.png",life_n10:"./assets/templates/lifestyle_n10_clean.png",life_n15:"./assets/templates/lifestyle_n15_clean.png",wild_trade:"./assets/templates/wild_trade.png",wild_hijack:"./assets/templates/wild_hijack.png",wild_pass:"./assets/templates/wild_pass.png",wild_virtue:"./assets/templates/wild_virtue.png",wild_bury:"./assets/templates/wild_bury.png",back:"./assets/templates/docx_image3.png"};function T_(){return Promise.all(Object.entries(w_).map(([i,e])=>new Promise(t=>{E_.load(e,n=>{n.colorSpace=Dt,ms[i]=n.image,t()},void 0,()=>t())})))}function A_(i){return i>=25?"life_p25":i>=18?"life_p20":i>=5?"life_p10":i>=-12?"life_n10":"life_n15"}function R_(i=""){const e=i.toLowerCase();return e.includes("swap")?"wild_trade":e.includes("hijack")?"wild_hijack":e.includes("pass")?"wild_pass":e.includes("virtue")?"wild_virtue":e.includes("bury")?"wild_bury":"wild_trade"}function gd(i,e,t){const n=document.createElement("canvas");n.width=1,n.height=1;const s=n.getContext("2d");s.drawImage(i,Math.floor(e),Math.floor(t),1,1,0,0,1,1);const r=s.getImageData(0,0,1,1).data;return`rgb(${r[0]},${r[1]},${r[2]})`}function Hu(i,e,t,n,s,r,a){const o=e.toUpperCase().split(/\s+/),l=[];let c="";for(const d of o){const u=c?`${c} ${d}`:d;i.measureText(u).width>t&&c?(l.push(c),c=d):c=u}if(c&&l.push(c),l.length>n){const d=l.slice(0,n);let u=d[n-1];for(;i.measureText(u+"…").width>t&&u.length>4;)u=u.slice(0,-1);d[n-1]=u+"…",l.length=0,l.push(...d)}l.forEach((d,u)=>i.fillText(d,a,s+u*r))}function Gu(i,e,t,n,s,r="#253b3a"){const[a,o,l,c]=s;i.save(),i.font=`900 ${Math.round(e*.082)}px 'Trebuchet MS', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=e*.01,i.strokeStyle=r,i.strokeText(n,a+l/2,o+c/2),i.fillStyle="#f7e8c8",i.fillText(n,a+l/2,o+c/2),i.restore()}function C_(i){const e=ms.fortune;if(!e)return null;const t=e.width,n=e.height,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.drawImage(e,0,0);const a=gd(e,t*.5,n*.53),o=gd(e,t*.2,n*.1);r.fillStyle=a,r.fillRect(t*.14,n*.54,t*.72,n*.2);for(let c=0;c<500;c++)r.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,r.fillRect(t*.14+Math.random()*t*.72,n*.54+Math.random()*n*.2,3,3);r.fillStyle=o,r.fillRect(t*.05,n*.055,t*.38,n*.115);const l=`${i.points>=0?"+":""}${i.points} pts`;return Gu(r,t,n,l,[t*.05,n*.055,t*.38,n*.115]),r.fillStyle="#1b2222",r.font=`800 ${Math.round(t*.052)}px 'Trebuchet MS', sans-serif`,r.textAlign="center",Hu(r,i.text,t*.66,4,n*.6,n*.05,t/2),s}function P_(i){if(i.type==="action"){const u=R_(i.text);if(ms[u])return ms[u]}let e="fortune";i.type==="lifestyle"?e=A_(i.points):i.type==="vice"?e=i.points>=-10?"vice_n10":"vice":i.type==="badbreak"&&(e="badbreak");const t=ms[e]||ms.fortune;if(!t)return C_(i);const n=t.width,s=t.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(t,0,0);let o,l,c;i.type==="fortune"||i.type==="badbreak"?(o=[n*.04,s*.05,n*.4,s*.13],l=[s*.6,s*.052],c="#1b2222"):i.type==="lifestyle"?(o=[n*.26,s*.85,n*.48,s*.105],l=[s*.6,s*.054],c="#1b2222"):(o=[n*.54,s*.855,n*.42,s*.115],l=[s*.6,s*.054],c="#f7f3ea");const d=`${i.points>=0?"+":""}${i.points} pts`;return Gu(a,n,s,d,o,i.type==="vice"?"#1b2222":"#253b3a"),a.fillStyle=c,a.font=`800 ${Math.round(n*.052)}px 'Trebuchet MS', sans-serif`,a.textAlign="center",Hu(a,i.text,n*.68,4,l[0],l[1],n/2),r}function Vu(i){if(co.has(i.id))return co.get(i.id);const e=P_(i);let t;return e instanceof HTMLCanvasElement?t=new pi(e):(t=new Zt(e),t.needsUpdate=!0),t.colorSpace=Dt,t.minFilter=mn,t.magFilter=kt,t.anisotropy=16,t.needsUpdate=!0,co.set(i.id,t),t}function L_(i){const e=Vu(i);return e.image instanceof HTMLCanvasElement?e.image.toDataURL("image/jpeg",.86):e.image.src}const uo=new Map;function I_(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new pi(n);return s.colorSpace=Dt,s.minFilter=mn,s.magFilter=kt,s.generateMipmaps=!0,s.anisotropy=16,s.needsUpdate=!0,s}function mi(i,e,t,n){return uo.has(i)||uo.set(i,I_(e,t,n)),uo.get(i)}function hr(i="#f0e2c6",e="#d8c8a6",t="#c4b392"){return mi("tile_"+i+e,512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);const a=4,o=s/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){n.fillStyle=(c+l)%2?i:e,n.fillRect(c*o+3,l*o+3,o-6,o-6);for(let d=0;d<60;d++)n.fillStyle=`rgba(90,70,40,${Math.random()*.04})`,n.fillRect(c*o+4+Math.random()*(o-8),l*o+4+Math.random()*(o-8),2,2)}})}const xd=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function Hi(i,e="#253b3a",t="#f3e7d0",n=2048,s=384,r=108){const a=xd(e),o=xd(t);return mi("chalk_"+i+a+o,n,s,(l,c,d)=>{l.fillStyle=a,l.fillRect(0,0,c,d);for(let m=0;m<800;m++)l.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,l.fillRect(Math.random()*c,Math.random()*d,2,2);for(let m=0;m<8;m++)l.fillStyle=`rgba(255,255,255,${.006+Math.random()*.012})`,l.beginPath(),l.ellipse(Math.random()*c,Math.random()*d,50+Math.random()*120,14,Math.random(),0,Math.PI*2),l.fill();let u=r;for(l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;l.measureText(i).width>c-90&&u>22;)u-=3,l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;const h=i.split(/\s+/),p=h.map(m=>l.measureText(m).width),x=p.reduce((m,v)=>m+v,0)+(h.length-1)*u*.26;let _=c/2-x/2;l.textAlign="center",l.textBaseline="middle",h.forEach((m,v)=>{l.save(),l.translate(_+p[v]/2,d/2+(Math.random()-.5)*u*.12),l.rotate((Math.random()-.5)*.09),l.lineWidth=Math.max(3,u*.1),l.lineJoin="round",l.strokeStyle=o,l.strokeText(m,0,0),l.fillStyle=o,l.fillText(m,0,0),l.restore(),_+=p[v]+u*.26}),l.strokeStyle="#f4cd68",l.lineWidth=6,l.lineCap="round",l.beginPath();const g=d*.78;l.moveTo(c*.18,g);for(let m=c*.18;m<=c*.82;m+=24)l.lineTo(m,g+Math.sin(m*.045)*4);l.stroke()})}function D_(i,e,t,n,s="stars"){return mi("cereal_"+i,512,640,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=n,r.fillRect(0,0,a,110),r.strokeStyle="#253b3a",r.lineWidth=10,r.strokeRect(6,6,a-12,o-12),r.fillStyle="#f3e7d0",r.fillRect(0,100,a,12),r.fillRect(0,o-40,a,12),r.save(),r.fillStyle="#ead9b8",r.strokeStyle="#253b3a",r.lineWidth=5;for(let c=0;c<11;c++){const d=60+Math.random()*(a-120),u=160+Math.random()*(o-260),h=10+Math.random()*16;if(s==="o")r.beginPath(),r.arc(d,u,h,0,Math.PI*2),r.stroke();else if(s==="wedges")r.beginPath(),r.moveTo(d-h,u+h),r.lineTo(d+h,u+h),r.lineTo(d,u-h),r.closePath(),r.fill(),r.stroke();else{r.beginPath();for(let p=0;p<10;p++){const x=p*Math.PI/5,_=p%2?h*.45:h;p?r.lineTo(d+Math.cos(x)*_,u+Math.sin(x)*_):r.moveTo(d+Math.cos(x)*_,u+Math.sin(x)*_)}r.closePath(),r.fill(),r.stroke()}}r.restore(),r.textAlign="center",r.fillStyle="#f7e8c8",r.strokeStyle="#253b3a",r.lineWidth=8;let l=74;for(r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.measureText(i).width>a-40&&l>30;)l-=3,r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.strokeText(i,a/2,78),r.fillText(i,a/2,78),r.fillStyle="#253b3a",r.beginPath(),r.moveTo(a*.22,o*.63),r.quadraticCurveTo(a*.5,o*.78,a*.78,o*.63),r.lineTo(a*.72,o*.72),r.quadraticCurveTo(a*.5,o*.8,a*.28,o*.72),r.closePath(),r.fill(),r.fillStyle="#253b3a",r.font='900 32px "Trebuchet MS", sans-serif',r.fillText(e,a/2,o*.88)})}function Rs(i,e,t="#f3e7d0",n="#2f7d79"){return mi("label_"+i,256,256,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.fillRect(0,0,r,54),s.fillRect(0,a-34,r,34),s.strokeStyle="#253b3a",s.lineWidth=7,s.strokeRect(5,5,r-10,a-10),s.fillStyle="#f7e8c8",s.textAlign="center",s.font='900 28px "Trebuchet MS", sans-serif',s.fillText(i,r/2,38),s.fillStyle="#253b3a",s.font='800 26px "Trebuchet MS", sans-serif',s.fillText(e,r/2,a*.58)})}function pn(i="#c69a62"){return mi("wood_"+i,256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let s=0;s<50;s++){e.strokeStyle=`rgba(80,50,20,${.03+Math.random()*.06})`,e.lineWidth=1+Math.random()*3,e.beginPath();const r=Math.random()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+6,t*.6,r-6,t,r+2),e.stroke()}})}function N_(i="#c99a68"){return mi("woodpanel_"+i,512,512,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);const s=12,r=t/s;for(let a=0;a<s;a++){const o=.92+a*7%5*.035;e.fillStyle=`rgba(${Math.round(201*o)},${Math.round(154*o)},${Math.round(104*o)},1)`,e.fillRect(a*r+2,0,r-4,n),e.fillStyle="rgba(60,38,20,.45)",e.fillRect(a*r,0,2,n),e.fillRect(a*r+r-2,0,2,n);for(let l=0;l<10;l++){e.strokeStyle=`rgba(80,48,22,${.03+Math.random()*.05})`,e.lineWidth=1+Math.random()*2;const c=a*r+6+Math.random()*(r-12);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+5,n*.3,c-5,n*.7,c+2,n),e.stroke()}e.fillStyle="rgba(50,34,20,.5)";for(const l of[12,n-12])e.beginPath(),e.arc(a*r+r/2,l,2.5,0,Math.PI*2),e.fill()}})}function aa(i="#2d3a4a",e="#6a7686"){return mi("pin_"+i+e,256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.strokeStyle=e,t.lineWidth=3;for(let r=10;r<n;r+=26)t.beginPath(),t.moveTo(r,0),t.lineTo(r,s),t.stroke()})}function Sa(i="#d97a6c",e="#f3e7d0"){return mi("awning_"+i+e,512,256,(t,n,s)=>{for(let r=0;r<n;r+=64)t.fillStyle=r/64%2?i:e,t.fillRect(r,0,64,s);t.strokeStyle="#253b3a",t.lineWidth=6,t.beginPath(),t.moveTo(0,s-10),t.lineTo(n,s-10),t.stroke()})}function U_(){return mi("rind",512,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#f7c85c"),n.addColorStop(.5,"#efb03b"),n.addColorStop(1,"#d99224"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<900;s++)i.fillStyle=`rgba(140,80,10,${Math.random()*.05})`,i.fillRect(Math.random()*e,Math.random()*t,3,3)})}let ho=null;function O_(){if(ho)return ho;const e=new Eu().load("./assets/textures/floor_stone.jpg");return e.colorSpace=Dt,e.wrapS=e.wrapT=_s,e.repeat.set(5,5),e.minFilter=mn,e.magFilter=kt,e.anisotropy=16,ho=e,e}function Wu(i=15917256,e=.78){return new Qe({map:O_(),color:i,roughness:e})}function Re(i,e={}){return new Qe({color:i,roughness:e.roughness??.8,metalness:e.metalness??.04,...e})}function nt(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new q(new vt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Jt(i,e,t,n,s=0,r=0,a=0,o=16){const l=new q(new Et(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Tn(i,e,t,n,s,r,a,o,l=70){const c=new q(new Lt(e,t),new Ut({toneMapped:!1,map:Hi(i,n,s,1024,192,l),side:_t}));return c.position.set(r,a,o),c}function Aa(i,e,t,n,s,r=6.2){i.add(nt(20,.2,22,Wu(15785156,.8),0,-.1,0,!1));const a=Re(t);i.add(nt(20,r,.3,a,0,r/2,-10.8,!1)),i.add(nt(.3,r,22,a,-9.9,r/2,0,!1)),i.add(nt(.3,r,22,a,9.9,r/2,0,!1)),i.add(nt(20,.28,.34,Re(s),0,2.3,-10.6)),i.add(Tn(n,7.4,1.25,2439994,15984592,0,r-.85,-10.58,64))}function Xu(i,e,t,n,s,r,a){const o=Re(2439994),l=Re(pn(r));for(const c of[-s/2+.2,0,s/2-.2])i.add(nt(.1,n*.98+.3,.1,o,e-.55,(n*.98+.3)/2,c+t)),i.add(nt(.1,n*.98+.1,.1,o,e+.55,(n*.98+.3)/2,c+t));for(let c=0;c<n;c++){const d=.42+c*.98;i.add(nt(1.24,.09,s,l,e,d,t)),a&&a(i,e,d+.09,t,s,c)}}function Yu(i,e,t){for(const[n,s]of t){i.add(Jt(.02,.02,.9,Re(2439994),n,5,s));const r=new q(new St(.24,16,12),Re(e,{emissive:e,emissiveIntensity:.55}));r.position.set(n,4.5,s),i.add(r)}}function $u(i,e=16043368){for(let t=0;t<13;t++){const n=new q(new St(.06,8,6),Re(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-6.4+t*1.05,4.5-Math.sin(t/12*Math.PI)*.45,-7.2),i.add(n)}}function F_(i){Aa(i,null,15784160,"SCOOP & SMILE · ICE CREAM",16033469),i.add(Tn("SAMPLE THE SCOOPS",2.6,.5,16033469,"#253b3a",-4.6,3.6,-10.57)),i.add(Tn("WAFFLE CONES!",2.6,.5,10148296,"#253b3a",4.6,3.6,-10.57));const e=[16172738,15971008,15378120,14133464,12039908];for(let s=0;s<5;s++)i.add(nt(.92,.95,1.5,Re(e[s],{roughness:.55}),-2.1+s*1.05,.48,-6.3));i.add(nt(5.3,.12,1.65,Re(15258808,{roughness:.4}),0,1.02,-6.3));const t=[16377766,16167108,11985097,14136296,15976074,15262680];for(let s=0;s<6;s++){const r=Jt(.3,.28,.14,Re(12568780,{metalness:.5}),-2+s%3*1.35,1.1,-6.5+Math.floor(s/3)*.55,18);i.add(r);for(let a=0;a<3;a++){const o=new q(new St(.16,12,10),Re(t[s],{roughness:.7}));o.position.set(r.position.x+(a-1)*.16,1.24,r.position.z),o.castShadow=!0,i.add(o)}}for(let s=0;s<8;s++){const r=new q(new gn(.1,.3,12),Re(14197598));r.position.set(2.6+s%4*.22,1.18,-6.7+Math.floor(s/4)*.3),r.rotation.x=Math.PI,i.add(r)}const n=[16033469,10148296,16043368,9260467];for(let s=0;s<4;s++){i.add(Jt(.16,.16,.34,Re(15398644,{transparent:!0,opacity:.55,roughness:.1}),3.1+s*.4,1.2,-5.4));for(let r=0;r<5;r++){const a=nt(.05,.05,.05,Re(n[s]),3.1+(s-2)*.04+(Math.random()-.5)*.2,1.08+r*.05,-5.4,!1);i.add(a)}}for(const[s,r]of[[-4.2,3.2],[4.4,4],[-5,-2.5]])i.add(Jt(.06,.06,.78,Re(16033469),s,.39,r)),i.add(Jt(.62,.62,.08,Re(15258808,{roughness:.4}),s,.8,r,20));i.add(nt(14,.5,.06,Re(16043368),0,3.3,-10.55,!1)),Yu(i,16769712,[[-3.5,-4],[0,-4],[3.5,-4]])}function B_(i){Aa(i,null,15260911,"MOON & MANTLE · CRYSTALS & REIKI",9260467,6.6),i.add(Tn("AMETHYST · ROSE QUARTZ · CITRINE",3,.5,9260467,"#f7e8c8",-4.4,3.6,-10.57,46)),i.add(Tn("REIKI SESSIONS",2.4,.5,16043368,"#253b3a",4.4,3.6,-10.57,56));const e=[10186179,15181764,16044938,8376772,9680866,14275302];for(const n of[-6.4,-8.2,6.4,8.2])Xu(i,n,-1,4,13,"#6b5b6e",(s,r,a,o,l,c)=>{for(let d=0;d<11;d++){const u=o-l/2+.7+d*1.2,h=e[(d+c+n)%e.length];if((d+c)%3===0){const p=new q(new gn(.16,.55,6),Re(h,{roughness:.2,metalness:.1,transparent:!0,opacity:.9}));p.position.set(r,a+.28,u),p.castShadow=!0,s.add(p)}else{const p=new q(new ws(.14+d%3*.03,0),Re(h,{roughness:.25}));p.position.set(r,a+.12,u),p.castShadow=!0,s.add(p)}}});for(let n=0;n<12;n++){const s=.2+n%4*.11;i.add(Jt(.09,.09,s,Re(16181200),-3+n*.55,1+s/2,-9.9));const r=new q(new St(.035,8,6),Re(16765286,{emissive:16756794,emissiveIntensity:1.2}));r.position.set(-3+n*.55,1.02+s,-9.9),i.add(r)}i.add(Jt(.42,.3,.22,Re(13214537,{metalness:.6,roughness:.3}),-2.6,1.18,-5.2,20)),i.add(nt(2,.12,1.4,Re(pn("#7a6758")),2.4,.86,-5.2));for(let n=0;n<5;n++){const s=nt(.3,.02,.46,Re(15984592),1.9+n*.28,.94,-5.2,!1);s.rotation.y=(n-2)*.12,i.add(s)}const t=new q(new On(.7,.09,10,28,Math.PI*1.3),Re(16043368,{metalness:.5}));t.position.set(0,4.6,-10.5),t.rotation.z=-.4,i.add(t);for(const[n,s]of[[-5.6,4.2],[-4.2,4.8]]){const r=Jt(.55,.55,.16,Re(11967188),n,.1,s,20);i.add(r)}}function k_(i){Aa(i,null,15785186,"SWEET PEACH · CAKES & PASTRIES",14913445);const e=new q(new On(2.2,.22,10,32,Math.PI),Re(15976916));e.position.set(0,2.6,-10.4),i.add(e),i.add(nt(4.8,1,1.2,Re(16445931),0,.5,-6.4)),i.add(nt(4.9,.9,1.25,Re(13625060,{transparent:!0,opacity:.35,roughness:.1}),0,1.45,-6.4));const t=[16176864,16049072,14084304,15061742];for(let n=0;n<4;n++){const s=-1.8+n*1.2;i.add(Jt(.38,.42,.22,Re(15128248),s,1.06,-6.4,18)),i.add(Jt(.32,.36,.2,Re(t[n]),s,1.25,-6.4,18)),i.add(Jt(.2,.24,.18,Re(t[n]),s,1.44,-6.4,18));const r=new q(new St(.07,10,8),Re(14241628));r.position.set(s,1.58,-6.4),i.add(r)}for(let n=0;n<3;n++){const s=new q(new gn(.12,.36,12),Re(15984592));s.position.set(-3.2+n*.3,1.2,-5.2),s.rotation.x=Math.PI,i.add(s)}i.add(Jt(.5,.5,.08,Re(16043368,{metalness:.4}),3,1,-5,20)),i.add(nt(3.4,.12,.7,Re(pn("#c69a62")),4.2,.92,2.6)),i.add(Tn("SWEET PEACH",3.2,.6,14913445,"#f7e8c8",0,4.5,-10.5,76)),Yu(i,16767392,[[-3,-4],[3,-4]])}function qu(i,e){const t=new q(new Lt(60,26),new Ut({color:1846342,side:_t}));t.position.set(0,11,-19),i.add(t),i.add(nt(40,2.6,.6,Re(3104074),0,1.3,-13.5)),i.add(nt(40,.45,.7,Re(e),0,2.35,-13.4));for(const s of[-1,1])for(let r=0;r<4;r++){const a=s*(7.5+r*1.15),o=.55+r*.62;i.add(nt(1.15,.22,17,Re(r%2?9133628:10316613),a,o,0));for(let l=0;l<9;l++){const c=new q(new ba(.16,.22,4,8),Re([16043368,14252652,4038347,15984592][l%4]));c.position.set(a,o+.36,-7+l*1.7),i.add(c)}}for(let s=0;s<3;s++)i.add(nt(20,.22,1.1,Re(9133628),0,.55+s*.62,-11-s*1.1));const n=nt(5.2,2.4,.3,Re(1909284),0,4.6,-13.1);i.add(n),i.add(nt(4.6,.35,.06,Re(e,{emissive:e,emissiveIntensity:.4}),0,5.1,-12.92,!1));for(let s=0;s<6;s++)i.add(nt(.45,.45,.06,Re(16043368,{emissive:16043368,emissiveIntensity:.35}),-1.7+s*.7,4.3,-12.92,!1));for(const s of[-11,11]){i.add(Jt(.12,.16,8,Re(5989480),s,4,-9));const r=nt(2.4,.7,.4,Re(15266047,{emissive:14215423,emissiveIntensity:.7}),s,8.1,-9);i.add(r)}}function z_(i){i.add(nt(20,.2,22,new Qe({map:hr("#6f7375","#666a6c","#585c5e"),roughness:.95}),0,-.1,0,!1)),qu(i,14241597);const e=Re(15909198,{roughness:.55});i.add(nt(6.4,3.2,2.6,e,0,1.7,-7.6)),i.add(nt(6.6,.18,2.8,Re(15246636),0,3.35,-7.6)),i.add(nt(4.2,1.6,.1,Re(1911852),0,2.1,-6.27,!1));const t=new q(new vt(5,.1,1.3),new Qe({map:Sa("#d94f3d","#f6e7c8")}));t.position.set(0,3,-5.6),t.rotation.x=.28,t.castShadow=!0,i.add(t),i.add(Tn("TACOS · 3 FOR $5 · FRESH DAILY",4,.7,2439994,16043368,0,4.1,-6.2,48)),i.add(nt(4.6,.12,.7,Re(pn("#b88953")),0,1.28,-5.9));for(let n=0;n<5;n++)i.add(Jt(.11,.11,.24,Re([14241597,15246636,8368233,12597547,16043368][n]),-1.7+n*.85,1.46,-5.9));i.add(nt(1.6,.1,.6,Re(4869970,{metalness:.5}),1.5,1.42,-6));for(let n=0;n<12;n++){const s=new q(new St(.09,8,6),Re(15895595));s.position.set(-2.6+n*.48,3.2-Math.sin(n/11*Math.PI)*.25,-5.55),i.add(s)}for(const n of[1.5,4]){i.add(nt(3,.12,1,Re(pn("#a87c4c")),-3.6,.8,n)),i.add(nt(3,.12,1,Re(pn("#a87c4c")),3.6,.8,n));for(const s of[-4.6,-2.6,2.6,4.6])i.add(nt(.12,.8,.12,Re(7032628),s,.4,n))}$u(i,16764006),i.add(Tn("THE WHEEL & WRAP · STREET KITCHEN",7,1,2439994,16043368,0,5.3,-10.6,50))}function H_(i){i.add(nt(20,.2,22,new Qe({map:hr("#dfe8d8","#d0dcc9","#b8c6b0"),roughness:.9}),0,-.1,0,!1)),qu(i,9425077);const e=Re(9425077,{roughness:.5});i.add(nt(6,3,2.5,e,0,1.6,-7.6)),i.add(nt(6.2,.18,2.7,Re(7059096),0,3.15,-7.6)),i.add(nt(4,1.5,.1,Re(1911852),0,2.05,-6.32,!1));const t=new q(new vt(4.8,.1,1.2),new Qe({map:Sa("#f2a65a","#f7f1df")}));t.position.set(0,2.9,-5.6),t.rotation.x=.3,i.add(t),i.add(Tn("SQUEEZE · BLEND · SMILE",4.2,.65,3112313,"#f7e8c8",0,3.9,-6.2,54)),i.add(nt(4.4,.12,.65,Re(pn("#c69a62")),0,1.25,-5.9));for(let s=0;s<3;s++)i.add(Jt(.18,.16,.3,Re(15398644,{transparent:!0,opacity:.6}),-1.4+s*1.4,1.48,-5.9)),i.add(nt(.16,.12,.16,Re(12568780,{metalness:.4}),-1.4+s*1.4,1.7,-5.9));const n=[15902298,14241628,10212203,15909198];for(let s=0;s<4;s++){const r=-4.5+s*3;i.add(nt(1.3,.42,.9,Re(pn("#b88953")),r,.32,-4.4));for(let a=0;a<7;a++){const o=new q(new St(.13,10,8),Re(n[s]));o.position.set(r-.45+a%4*.28,.58+Math.floor(a/4)*.16,-4.6+Math.floor(a/4)*.3),o.castShadow=!0,i.add(o)}}for(let s=0;s<6;s++)i.add(Jt(.08,.06,.24,Re(16249311),2.2,1.5+s*.02,-5.7,10));$u(i,11069135),i.add(Tn("FRESH SQUEEZE CORNER",6.6,.9,2439994,9425077,0,5.1,-10.6,56))}function G_(i){Aa(i,null,15326406,"THE READING NOOK · BOOKS & RECORDS",10185546),i.add(Tn("STAFF PICKS · USED & NEW",3,.5,10185546,"#f7e8c8",-4.4,3.6,-10.57,48)),i.add(Tn("LISTENING CORNER",2.6,.5,4038347,"#f7e8c8",4.4,3.6,-10.57,54));const e=[12872538,6130294,13738570,7045032,10185626,11903367];for(const n of[-6.2,-8.2,6.2,8.2])Xu(i,n,-1,4,13,"#8b6547",(s,r,a,o,l,c)=>{for(let d=0;d<15;d++){const u=o-l/2+.5+d*.82,h=.3+(d*3+c)%4*.07,p=nt(.22,h,.5,Re(e[(d+c+n)%e.length]),r,a+h/2,u);p.rotation.z=d%7===0?.12:0,s.add(p)}});i.add(nt(3.2,.12,1.8,Re(pn("#a87c4c")),0,.92,0));for(let n=0;n<6;n++){const s=nt(.7,.04,.5,Re(e[n]),-1.1+n%3*1.1,1,-.4+Math.floor(n/3)*.8,!1);s.rotation.y=(n-2)*.08,i.add(s)}i.add(nt(1.1,.5,1.1,Re(8084108,{roughness:.95}),-5.4,.35,3.8)),i.add(nt(1,.7,.2,Re(8084108),-5.4,.75,4.3)),i.add(nt(.9,.12,.7,Re(5981750),5,1.1,-5));const t=Jt(.32,.32,.02,Re(1909284),5,1.18,-5,24);i.add(t);for(const[n,s]of[[-3.5,-4],[0,-4],[3.5,-4]]){i.add(Jt(.02,.02,.8,Re(2439994),n,5,s));const r=new q(new gn(.36,.28,14),Re(15255946,{emissive:15255946,emissiveIntensity:.35}));r.position.set(n,4.5,s),r.rotation.x=Math.PI,i.add(r)}}const V_={ice:F_,crystal:B_,cake:k_,taco:z_,juice:H_,books:G_};function W_(i,e){const t=V_[i];t&&t(e)}function X_(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const zs="#253b3a";function Y_(i,e,t,n=1024,s=288){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.fillStyle=e,a.beginPath(),a.moveTo(8,14),a.lineTo(n-14,6),a.lineTo(n-6,s-14),a.lineTo(n*.62,s-5),a.lineTo(n*.3,s-8),a.lineTo(6,s-10),a.closePath(),a.fill();for(let c=0;c<500;c++)a.fillStyle=`rgba(90,65,35,${Math.random()*.035})`,a.fillRect(Math.random()*n,Math.random()*s,2,2);a.save(),a.translate(52,8),a.rotate(-.35),a.fillStyle="rgba(244,237,214,.7)",a.fillRect(-28,-7,56,14),a.restore(),a.save(),a.translate(n-52,s-8),a.rotate(.3),a.fillStyle="rgba(244,237,214,.65)",a.fillRect(-28,-7,56,14),a.restore();let o=92;for(a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.measureText(i).width>n-54&&o>22;)o-=3,a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.textAlign="center",a.textBaseline="middle",a.lineWidth=Math.max(3,o*.1),a.lineJoin="round",a.strokeStyle=t,a.strokeText(i,n/2,s/2),a.fillStyle=t,a.fillText(i,n/2,s/2),a.strokeStyle="#d97a6c",a.lineWidth=4,a.beginPath();for(let c=0;c<8;c++){const d=c*Math.PI/4,u=c%2?4:10,h=n-40,p=22;c?a.lineTo(h+Math.cos(d)*u,p+Math.sin(d)*u):a.moveTo(h+Math.cos(d)*u,p+Math.sin(d)*u)}a.closePath(),a.stroke();const l=new pi(r);return l.colorSpace=Dt,l}function qr(i,e,t,n,s,r,a,o,l,c=0){const d=new q(new Lt(o,l),new Ut({toneMapped:!1,map:Y_(e,t,n),side:_t}));return d.position.set(s,r,a),d.rotation.y=c,i.add(d),d}const _d=[["LOST SOCKS DETECTIVE AGENCY","NO BAD DECISIONS","PROFESSIONAL COUCH POTATO"],["SHADY CRYPTO NOT ACCEPTED","EVERYTHING MUST GO","EMPLOYEES ONLY"],["BURNING BONUSES","ASK ABOUT OUR GNOMES","CAFFEINE IS A VIRTUE"],["BALANCED LIFE IN PROGRESS","JACKPOT TUESDAY","WIN A LUXURY VACATION"],["ONE SCOOP = ONE CHOICE","FREE SPRINKLES FRIDAY","CONE-SEQUENCE: DELICIOUS"],["AURA PHOTOS WHILE YOU WAIT","SAGE SALE TODAY","NO REFUNDS ON VIRTUES"],["CAKE +25 PTS","FROSTING IS A LIFESTYLE","EAT THE RIND, GAIN WISDOM"],["FRESH TORTILLAS 24/7","ELOTE IS A LIFESTYLE","TIP YOUR BANKER"],["SQUEEZE THE DAY","BLEND RESPONSIBLY","NO ADDED SUGAR, HONEST"],["BOOKS: 3 FOR $5","PLEASE RETURN ON TIME","SILENCE IS A VIRTUE"]],vd=["#f4cd68","#8d4db3","#d97a6c","#3d9ecb","#f4a6bd","#9ad9c8","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function fo(i,e,t,n,s){if(!n.length)return;const r=new ai(e,t,n.length),a=new Wt,o=new rt;n.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.sx??l.s??1,l.sy??l.s??1,l.sz??l.s??1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),s&&(o.setHex(s[c]),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,i.add(r)}function $_(i,e,t=1){const n=X_(t*7919+13),s=_d[e%_d.length],r=vd[e%vd.length],a=e===7||e===8;a||s.forEach((v,y)=>{qr(i,v,y===1?r:y===0?zs:"#f6f0e0",y===0?"#f4cd68":y===1?"#f7e8c8":zs,-5.6+y*5.6,4.24,-10.52,3.3,.52)}),a||qr(i,["TODAY ONLY · 25% OFF","BUY 2 GET 1","SPECIAL: 99¢","FRESH DAILY","ALL SALES FINAL","DOUBLE POINTS","FREE SAMPLE","CASH ONLY","OPEN 24 HR","MEMBER DEAL"][e%10],"#f4cd68",zs,7,2.45,-10.51,2.8,.52);const o=[16043368,9260467,14252652,4038347,16033469,10148296,14913445,15909198,8376772,12872538],l=o[e%o.length],c=new Ze;c.position.set(-3.9,0,-4.6);const d=new q(new vt(1.1,1.55,.8),new Qe({color:l,roughness:.55}));d.position.y=.78,d.castShadow=!0,c.add(d);const u=new q(new vt(.78,.55,.06),new Qe({color:1911852,emissive:3112313,emissiveIntensity:.35}));u.position.set(0,1.14,.43),c.add(u);for(let v=0;v<3;v++){const y=new q(new St(.09,12,10),new Qe({color:[14241597,8368233,16043368][v],roughness:.4}));y.position.set(-.27+v*.27,.62,.43),c.add(y)}qr(c,["SLUSH-E","REIKI","JUMBO","SLAM-O-MATIC","SCOOP-O-MATIC","AURA-CAM","FROST-O-MATIC","SALSA-O-MATIC","BLEND-O-MATIC","STAMP-O-MATIC"][e%10],zs,"#f4cd68",0,1.56,0,1,.32),i.add(c);const h=[],p=[];for(let v=0;v<6;v++){const y=v%2?1:-1;h.push({x:y*(1.75+n()*.5),y:1.16,z:-1.3+n()*2.6,s:.14+n()*.05}),p.push([16183520,16043368,4038347,14252652][v%4])}fo(i,new Et(.5,.5,1,12),new Qe({color:15261640,roughness:.5}),h,p);const x=[],_=[];for(let v=0;v<5;v++)x.push({x:-2.2+v*1.1,y:1.06,z:-.5+n()*1.5,ry:(n()-.5)*.5}),_.push(v%2?16183520:16043368);fo(i,new vt(.34,.014,.5),new Qe({color:15261640,roughness:.9}),x,_);const g=[],m=[];for(let v=0;v<4;v++){const y=v%2?1:-1;g.push({x:y*(4.2+n()*3),y:.25,z:3+n()*4.5,s:.42,ry:(n()-.5)*.4}),m.push([13146986,12093270,14264428,13146986][v])}fo(i,new vt(1,1,1),new Qe({color:15261640,roughness:.95}),g,m),qr(i,"ORDER UP!",zs,"#f4cd68",3.1,2.15,-4.55,1.3,.44)}const po=new Map,Ku=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Sd='"Patrick Hand", "Comic Sans MS", cursive',q_='"Special Elite", "Courier New", monospace';function zl(i,e,t,n){if(po.has(i))return po.get(i);const s=document.createElement("canvas");s.width=e,s.height=t,n(s.getContext("2d"),e,t);const r=new pi(s);return r.colorSpace=Dt,r.minFilter=mn,r.magFilter=kt,r.generateMipmaps=!0,r.anisotropy=16,r.needsUpdate=!0,po.set(i,r),r}function K_(i,e,t,n=!1){for(let s=0;s<900;s++)i.fillStyle=`rgba(${n?"255,255,255":"90,65,35"},${Math.random()*.035})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}function Hl(i,e,t,n,s,r,a,o=1){const l=Ku(o+e.length*31),c=e.split(/\s+/);for(i.font=`${r}px ${Sd}`;i.measureText(e).width>s&&r>26;)r-=3,i.font=`${r}px ${Sd}`;i.textAlign="center",i.textBaseline="middle";const d=c.map(p=>i.measureText(p).width),u=d.reduce((p,x)=>p+x,0)+(c.length-1)*r*.28;let h=t-u/2;return c.forEach((p,x)=>{i.save(),i.translate(h+d[x]/2,n+(l()-.5)*r*.13),i.rotate((l()-.5)*.1),i.lineWidth=Math.max(3,r*.1),i.strokeStyle=a,i.lineJoin="round",i.strokeText(p,0,0),i.fillStyle=a,i.fillText(p,0,0),i.restore(),h+=d[x]+r*.28}),r}function Ju(i,e,t,n,s=3){const r=Ku(s),a=5;for(let o=0;o<a;o++){const l=30+r()*(e-60),c=o%2?20+r()*22:t-22-r()*20;if(i.strokeStyle=n[o%n.length],i.lineWidth=4,i.lineCap="round",o%3===0)i.beginPath(),i.moveTo(l-14,c),i.quadraticCurveTo(l-7,c-8,l,c),i.quadraticCurveTo(l+7,c+8,l+14,c),i.stroke();else if(o%3===1)i.beginPath(),i.arc(l,c,8,.4,Math.PI*1.7),i.stroke();else{i.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:10;d?i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h):i.moveTo(l+Math.cos(u)*h,c+Math.sin(u)*h)}i.closePath(),i.stroke()}}}function J_(i,e={}){const{bg:t="#e8d6b2",ink:n="#253b3a",accent:s="#d97a6c",sub:r="",w:a=640,h:o=180}=e;return zl(`paper_${i}_${r}_${t}`,a,o,l=>{l.fillStyle=t,l.beginPath(),l.moveTo(8,14),l.lineTo(a-16,7),l.lineTo(a-6,o-18),l.lineTo(a*.6,o-5),l.lineTo(a*.3,o-9),l.lineTo(6,o-12),l.closePath(),l.fill(),K_(l,a,o),l.save(),l.translate(58,10),l.rotate(-.35),l.fillStyle="rgba(244,237,214,.65)",l.fillRect(-30,-8,60,16),l.restore(),l.save(),l.translate(a-60,o-10),l.rotate(.3),l.fillStyle="rgba(244,237,214,.6)",l.fillRect(-30,-8,60,16),l.restore();const c=Hl(l,i,a/2,o*(r?.42:.5),a-70,Math.min(72,o*.42),n,i.length+2);return r&&(l.font=`26px ${q_}`,l.fillStyle=s,l.textAlign="center",l.fillText(r,a/2,o*.78)),Ju(l,a,o,[s,n],i.length+11),c})}function Z_(i,e={}){const{bg:t="#d97a6c",ink:n="#f7e8c8",accent:s="#f4cd68",w:r=1024,h:a=256}=e;return zl(`ribbon_${i}_${t}`,r,a,o=>{o.clearRect(0,0,r,a);const l=34;o.fillStyle=t,o.beginPath(),o.moveTo(l,20),o.lineTo(r-l,20),o.lineTo(r-l,a-20),o.lineTo(l,a-20),o.closePath(),o.fill(),o.fillStyle="#a84f56",o.beginPath(),o.moveTo(l,20),o.lineTo(4,52),o.lineTo(38,80),o.lineTo(l,70),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r-l,20),o.lineTo(r-4,52),o.lineTo(r-38,80),o.lineTo(r-l,70),o.closePath(),o.fill(),o.strokeStyle="rgba(255,253,240,.5)",o.lineWidth=3,o.setLineDash([10,8]),o.strokeRect(l+12,32,r-(l+12)*2,a-64),o.setLineDash([]),Hl(o,i,r/2,a/2+4,r-140,Math.min(74,a*.42),n,i.length+5),o.strokeStyle=s,o.lineWidth=4;for(const c of[70,r-70]){o.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:11;d?o.lineTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h):o.moveTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h)}o.closePath(),o.stroke()}})}function Q_(i="SLAP HERE · MATCH WINS THE PILE"){return zl("tablemat_"+i,1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle="rgba(243,231,208,.85)",e.lineWidth=10,e.setLineDash([26,18]),e.beginPath(),e.ellipse(t/2,n/2,t*.45,n*.42,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),Hl(e,i,t/2,n/2,t*.78,76,"#f4cd68",i.length),Ju(e,t,n,["#f4cd68","#f3e7d0","#d97a6c"],21)})}const Md=[{key:"fortune",label:"FORTUNE",color:16043368,ink:"#253b3a",accent:"#d97a6c"},{key:"vice",label:"VICE",color:9260467,ink:"#f7e8c8",accent:"#f4cd68"},{key:"badbreak",label:"BAD BREAK",color:13222596,ink:"#253b3a",accent:"#3d9ecb"},{key:"lifestyle",label:"LIFESTYLE",color:14252652,ink:"#f7e8c8",accent:"#f4cd68"},{key:"action",label:"WILD",color:4038347,ink:"#f7e8c8",accent:"#f4cd68"}],ti=1.07,oa=1.62,la=.8;function Dn(i,e={}){return new Qe({color:i,roughness:.65,...e})}function mo(i,e,t,n,s=0,r=0,a=0){const o=new q(new vt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}const Ma=i=>-Math.PI/2+i*(2*Math.PI/5),j_=i=>new D(Math.cos(Ma(i))*oa,ti+.04,Math.sin(Ma(i))*la);function ev(i){const e=new Ze;i.add(e);const t=[],n=[],s=new q(new Ui(.72,.82,48),new Ut({color:14930868,side:_t,transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.scale.set(oa/.77,la/.77,1),s.position.y=ti,e.add(s);const r=new q(new Ui(.7,.72,48),new Ut({color:2439994,side:_t,transparent:!0,opacity:.35}));r.rotation.x=-Math.PI/2,r.scale.set(oa/.77,la/.77,1),r.position.y=ti+.002,e.add(r),Md.forEach((T,E)=>{const f=j_(E);n.push(f.clone());const S=new Ze;S.position.set(f.x,ti,f.z),S.rotation.y=-Ma(E)-Math.PI/2,e.add(S);const R=mo(.46,.022,.3,Dn(T.color,{roughness:.5}),0,.014,0);S.add(R),S.add(mo(.48,.008,.32,Dn(2439994),0,.003,0));const A=new q(new Lt(.42,.12),new Ut({toneMapped:!1,map:J_(T.label,{bg:"#f6f0e0",ink:T.ink,accent:T.accent,w:512,h:144}),side:_t,transparent:!0}));A.position.set(0,.03,-.01),A.rotation.x=-Math.PI/2+.3,S.add(A);const I=E===0?new q(new Nl(.045),Dn(15259832,{emissive:16043368,emissiveIntensity:.2})):E===4?new q(new On(.045,.015,8,14),Dn(15259832)):new q(new ws(.045,0),Dn(15259832));I.position.set(0,.065,.09),I.castShadow=!0,S.add(I);const k=new q(new Ui(.22,.28,20),new Ut({color:T.color,side:_t,transparent:!0,opacity:0}));k.rotation.x=-Math.PI/2,k.position.set(f.x,ti+.006,f.z),e.add(k),t.push({def:T,tile:S,top:R,icon:I,halo:k,glow:0})});const a=new Ze,o=new q(new Et(.045,.065,.11,10),Dn(16043368,{metalness:.45,roughness:.3}));o.position.y=.055,o.castShadow=!0,a.add(o);const l=new q(new St(.048,10,8),Dn(16249311,{emissive:16043368,emissiveIntensity:.3}));l.position.y=.14,l.castShadow=!0,a.add(l),a.position.copy(n[0]),e.add(a);const c=[];function d(T,E){const f=T%t.length,S=Math.floor(E/2)%3;if(c[f*3+S])return;const R=new Ze;R.add(mo(.055,.045,.055,Dn(8368233),0,.022,0));const A=new q(new gn(.042,.035,4),Dn(14252652));A.position.y=.06,A.rotation.y=Math.PI/4,R.add(A);const I=n[f];R.position.set(I.x-.15+S*.15,ti+.028,I.z+.11),e.add(R),c[f*3+S]=R}let u=0,h=a.position.clone(),p=a.position.clone(),x=1;function _(T){const E=Md.findIndex(f=>f.key===T);E<0||E===u||(u=E,h=a.position.clone(),p=n[E].clone(),x=0)}function g(T,E){x<1?(x=Math.min(1,x+T*3.2),a.position.lerpVectors(h,p,x),a.position.y=ti+.03+Math.sin(x*Math.PI)*.16):a.position.y=ti+.03+Math.sin(E*3)*.012,a.rotation.y+=T*1.1,t.forEach((f,S)=>{const R=S===u?1:0;f.glow+=(R-f.glow)*Math.min(1,T*7),f.halo.material.opacity=f.glow*.85,f.top.material.emissive.setHex(f.def.color),f.top.material.emissiveIntensity=f.glow*.35,f.icon.rotation.y+=T*(.6+f.glow*2.5),f.icon.position.y=.065+f.glow*.02+Math.sin(E*2+S)*.005})}function m(T,E){const f=new Ze,S=new q(new Et(.045,.07,.1,10),Dn(T,{roughness:.5}));S.position.y=.05,S.castShadow=!0,f.add(S);const R=new q(new St(.048,10,8),Dn(E,{roughness:.5}));return R.position.y=.14,R.castShadow=!0,f.add(R),f.visible=!1,e.add(f),f}const v={player:m(14252652,16043368),banker:m(9260467,16043368)};function y(T){v.player.visible=!!T,v.banker.visible=!!T}function M(T,E){const f=(S,R,A)=>{const I=Ma(R%5)+A*.14;S.position.set(Math.cos(I)*(oa+A),ti+.03,Math.sin(I)*(la+A*.4))};f(v.player,T,-.12),f(v.banker,E,.12)}return{group:e,tiles:t,tilePositions:n,setActive:_,update:g,houseFor:d,setRaceMode:y,setRacePositions:M}}const yd=["WEDGE & WHIM MARKET","THE BACKROOM","MARKET STREET","THE BALANCED LIFE","SCOOP & SMILE","MOON & MANTLE","SWEET PEACH","THE WHEEL & WRAP","FRESH SQUEEZE","THE READING NOOK"],bd=["#d97a6c","#3d9ecb","#8d4db3","#f4cd68","#f4a6bd","#9b6dc3","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function tv(i,e){const t=yd[e]||yd[0],n=bd[e%bd.length],s=`SHOP ${String(e+1).padStart(2,"0")} · ${t}`;i.children.forEach(d=>{!d.isMesh||!d.geometry?.parameters?.width||d.geometry.parameters.width>=6&&d.position.y>4.5&&(d.visible=!1)});const r=new Ze;r.position.set(0,5.35,-10.3),r.rotation.z=e%2?.012:-.012,i.add(r);const a=Z_(s,{bg:n,ink:"#f7e8c8",accent:"#f4cd68"}),o=new q(new Lt(6.2,1.3),new Ut({toneMapped:!1,map:a,transparent:!0,side:_t,depthWrite:!1}));o.castShadow=!1,r.add(o);const l=new Qe({color:3811868,roughness:.9});for(const d of[-1.7,1.7]){const u=new q(new Et(.022,.022,.55,6),l);u.position.set(d,.9,0),r.add(u)}const c=new q(new St(.07,10,8),new Qe({color:16043368,metalness:.6,roughness:.3}));return c.position.set(0,.75,.03),r.add(c),{group:r,banner:o}}const Ed=[0,1,2,3,4,5,6,9],wd=[{bg:"#2f7d79",fg:"#f4cd68",label:"FRESH AISLE",accent:16043368,tile:"#ddd0b6",grid:"#ab9a7e"},{bg:"#3d4a52",fg:"#f4cd68",label:"RECEIVING",accent:10135464,tile:"#c8cecc",grid:"#98a29f"},{bg:"#253b3a",fg:"#f4cd68",label:"MAIN STREET",accent:14252652,tile:"#dfd0b4",grid:"#b5a184"},{bg:"#5a3d68",fg:"#ffe9a8",label:"LIFE BALANCE",accent:15255946,tile:"#d6c4d2",grid:"#ae97ab"},{bg:"#f4a6bd",fg:"#253b3a",label:"SCOOP LINE",accent:10148296,tile:"#e6cbd6",grid:"#c6a4b4"},{bg:"#8d4db3",fg:"#f4cd68",label:"MOON HOURS",accent:16043368,tile:"#cec2dc",grid:"#a694bb"},{bg:"#e38fa5",fg:"#f7e8c8",label:"FROSTING",accent:16043368,tile:"#e8cdd5",grid:"#c5a5b1"},{bg:"#9b6b4a",fg:"#f7e8c8",label:"LISTEN UP",accent:4038347,tile:"#d6c3a2",grid:"#ad9774"}];function dn(i,e={}){return new Qe({color:i,roughness:.82,metalness:.04,...e})}function vn(i,e,t,n,s=0,r=0,a=0,o=!1){const l=new q(new vt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}const go=new Map;function nv(i,e){const t=i+e;if(go.has(t))return go.get(t);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.fillStyle=i,s.fillRect(5,5,118,118),s.fillStyle="rgba(90,80,65,.12)";for(let a=0;a<40;a++)s.fillRect(10+a*37%108,10+a*53%108,2,2);const r=new pi(n);return r.colorSpace=Dt,r.wrapS=r.wrapT=_s,r.repeat.set(16,18),r.minFilter=mn,r.magFilter=kt,r.anisotropy=8,r.needsUpdate=!0,go.set(t,r),r}function iv(i,e,t){const n=dn(2439994),s=dn(e.accent,{emissive:e.accent,emissiveIntensity:.18}),r=3.85,a=-6.6,o=new Ze;o.position.set(0,r,a),i.add(o);for(const d of[-1.9,1.9])o.add(vn(.035,1.27,.035,n,d,1.295,0));o.add(vn(4.35,.1,.14,n,0,.66,0)),o.add(vn(4.05,.06,.1,s,0,-.5,0));const l=new q(new Lt(3.7,.72),new Ut({toneMapped:!1,map:Hi(e.label,e.bg,e.fg,1024,192,76),side:_t}));l.position.set(0,.06,.03),o.add(l);const c=(d,u,h,p=0)=>{const x=new q(new gn(.18,.38,12),dn(d));x.position.set(u,h,.02),x.rotation.z=p,o.add(x)};switch(t){case 0:o.add(vn(.54,.42,.03,dn(16183520),-2.35,.05,0)),o.add(vn(.54,.42,.03,dn(16183520),2.35,.05,0));break;case 1:o.add(vn(.5,.62,.04,dn(14264428),-2.35,.02,0)),o.add(vn(.42,.12,.02,dn(2439994),-2.35,.24,.03));break;case 2:for(const d of[-2.35,2.35])o.add(vn(.05,.7,.05,n,d,.05,0)),o.add(new q(new St(.12,10,8),s.clone())),o.children[o.children.length-1].position.set(d,.42,0);break;case 3:o.add(vn(.9,.035,.035,n,0,-.72,0));for(const d of[-.34,.34])o.add(vn(.18,.18,.02,dn(d<0?16043368:14252652),d,-.9,0));break;case 4:c(15909198,-2.35,0,Math.PI),c(16033469,2.35,0,Math.PI);break;case 5:for(const d of[-2.35,2.35]){const u=new q(new ws(.2,0),dn(10186179,{roughness:.3}));u.position.set(d,0,0),o.add(u)}break;case 6:for(const d of[-2.35,2.35])o.add(new q(new Et(.2,.14,.25,12),dn(14913445))),o.children[o.children.length-1].position.set(d,0,0);break;case 9:for(const d of[-2.35,2.35])o.add(vn(.44,.05,.3,dn(15984592),d,0,0));break}}function sv(i,e){const t=wd[e]||wd[0],n=new Ze;n.name="ceilingKit",n.userData.ceilingKit=!0,i.add(n);const s=new q(new Lt(19.4,21.4),new Qe({map:nv(t.tile,t.grid),roughness:.95,side:_t}));s.rotation.x=Math.PI/2,s.position.set(0,5.78,0),s.receiveShadow=!0,n.add(s);function r(_,g,m,v,y){const M=new ai(new vt(_,g,m),v,y.length),T=new Wt;return y.forEach(([E,f,S],R)=>{T.position.set(E,f,S),T.updateMatrix(),M.setMatrixAt(R,T.matrix)}),M.instanceMatrix.needsUpdate=!0,M.receiveShadow=!0,n.add(M),M}const a=dn(7301728),o=[],l=[];for(let _=-8;_<=8;_+=2)l.push([_,5.72,0]);for(let _=-9;_<=9;_+=2)o.push([0,5.715,_]);r(.035,.06,21,a,l),r(19,.06,.035,a,o);const c=dn(8161418,{metalness:.35,roughness:.45}),d=new Qe({color:15982494,emissive:15255400,emissiveIntensity:.55,roughness:.5}),u=[],h=[];for(const _ of[-7,-3.5,0,3.5,7])for(const g of[-8,-4.5,-1,2.5,6])u.push([_,5.62,g]),h.push([_,5.56,g]);r(1.5,.08,.56,c,u),r(1.36,.025,.44,d,h);const p=dn(5594462),x=dn(3094842);for(const[_,g]of[[-5.2,-6],[5.2,.5]]){n.add(vn(.62,.03,.62,p,_,5.6,g));for(let m=-2;m<=2;m++)n.add(vn(.56,.015,.03,x,_,5.585,g+m*.11))}iv(n,t,e)}const Td=[[{kind:"cheese",color:15906107,accent:14252652},{kind:"box",color:16043368,accent:4038347},{kind:"carton",color:16183520,accent:4038347},{kind:"loaf",color:14264428,accent:8368233}],[{kind:"crate",color:13146986,accent:2439994},{kind:"jar",color:14252652,accent:16043368},{kind:"box",color:4038347,accent:16043368},{kind:"cheese",color:15906107,accent:9260467}],[{kind:"fruit",color:14252652,accent:8368233},{kind:"cheese",color:15906107,accent:2439994},{kind:"cup",color:4038347,accent:16043368},{kind:"loaf",color:14264428,accent:14252652}],[{kind:"cheese",color:16043368,accent:9260467},{kind:"fruit",color:8368233,accent:14252652},{kind:"jar",color:9260467,accent:16043368},{kind:"cup",color:16183520,accent:4038347}],[{kind:"cone",color:14197598,accent:16033469},{kind:"cup",color:10148296,accent:16043368},{kind:"fruit",color:16033469,accent:8368233},{kind:"carton",color:15256020,accent:16033469}],[{kind:"gem",color:10186179,accent:16043368},{kind:"jar",color:15181764,accent:8376772},{kind:"gem",color:8376772,accent:16043368},{kind:"cup",color:16181200,accent:16765286}],[{kind:"cupcake",color:14913445,accent:16043368},{kind:"carton",color:15321294,accent:14913445},{kind:"fruit",color:14241628,accent:8368233},{kind:"cup",color:16049072,accent:14252652}],[{kind:"taco",color:15909198,accent:8368233},{kind:"jar",color:14241597,accent:16043368},{kind:"fruit",color:15895595,accent:8368233},{kind:"cup",color:16183520,accent:14241597}],[{kind:"fruit",color:15902298,accent:8368233},{kind:"cup",color:9425077,accent:16043368},{kind:"carton",color:16249311,accent:15902298},{kind:"fruit",color:10212203,accent:14241628}],[{kind:"book",color:12872538,accent:16043368},{kind:"cup",color:15984592,accent:10185546},{kind:"book",color:7045032,accent:16043368},{kind:"cheese",color:16043368,accent:9260467}]];function bi(i,e={}){return new Qe({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function zt(i,e,t,n,s=0,r=0,a=0){const o=new q(new vt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function hs(i,e,t,n,s=0,r=0,a=0,o=12){const l=new q(new Et(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function rv(i,e,t){const n=new Ze,s=bi(e),r=bi(t);switch(i){case"cheese":{const c=hs(.02,.17,.28,s,0,.24,0,3);c.rotation.y=Math.PI/6,n.add(c);for(const[d,u]of[[.05,.22],[-.06,.3]]){const h=new q(new St(.025,8,6),r);h.position.set(d,u,.08),n.add(h)}break}case"box":n.add(zt(.22,.32,.14,s,0,.26,0)),n.add(zt(.18,.07,.012,r,0,.34,.075));break;case"carton":n.add(zt(.17,.26,.16,s,0,.23,0));const a=new q(new gn(.12,.1,4),r);a.position.set(0,.41,0),a.rotation.y=Math.PI/4,n.add(a);break;case"cone":n.add(new q(new gn(.1,.26,12),s)),n.children[0].position.y=.2;const o=new q(new St(.11,12,10),r);o.position.y=.36,o.castShadow=!0,n.add(o);break;case"cup":n.add(hs(.11,.08,.28,s,0,.24,0)),n.add(zt(.02,.14,.02,r,.04,.42,0));break;case"loaf":n.add(zt(.24,.2,.16,s,0,.22,0)),n.add(zt(.25,.05,.17,r,0,.33,0));break;case"jar":n.add(hs(.11,.11,.26,s,0,.22,0)),n.add(hs(.115,.115,.05,r,0,.37,0));break;case"gem":{const c=new q(new ws(.16,0),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(zt(.08,.04,.08,r,0,.44,0));break}case"cupcake":n.add(hs(.09,.12,.17,r,0,.16,0));const l=new q(new St(.13,12,10),s);l.position.y=.3,l.castShadow=!0,n.add(l);break;case"taco":{const c=new q(new Et(.15,.15,.2,12,1,!1,0,Math.PI),s);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,c.position.y=.22,c.castShadow=!0,n.add(c),n.add(zt(.22,.04,.1,r,0,.24,.04));break}case"book":n.add(zt(.22,.32,.07,s,0,.26,0)),n.add(zt(.18,.24,.012,bi(16183520),0,.26,.042)),n.add(zt(.05,.02,.08,r,.04,.12,0));break;default:{const c=new q(new St(.14,12,10),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(zt(.07,.02,.04,r,.03,.41,0))}}return n}function av(){const i=new Ze;i.position.set(0,0,.36);const e=bi(10135464,{metalness:.35,roughness:.45}),t=bi(2439994);i.add(zt(.26,.018,.32,e,0,.07,0));for(const n of[-.12,.12])for(const s of[-.15,.15]){i.add(zt(.014,.18,.014,e,n,.16,s));const r=hs(.035,.035,.02,t,n,.035,s,8);r.rotation.z=Math.PI/2,i.add(r)}i.add(zt(.26,.014,.014,e,0,.25,-.15)),i.add(zt(.26,.014,.014,e,0,.25,.15));for(const n of[-.12,.12])i.add(zt(.014,.014,.32,e,n,.25,0)),i.add(zt(.014,.16,.014,e,n,.32,-.16));return i.add(zt(.26,.02,.02,bi(14252652),0,.4,-.16)),i}function ov(i){const e=new Ze;e.userData.aisleShopper=!0;const t=new Ze;e.add(t),t.add(rv(i.kind,i.color,i.accent));const n=bi(15786952),s=bi(2439994);for(const r of[-.045,.045]){const a=new q(new St(.026,8,6),n);a.position.set(r,.29,.11),t.add(a);const o=new q(new St(.012,6,5),s);o.position.set(r,.29,.132),t.add(o)}for(const r of[-.07,.07]){t.add(zt(.05,.1,.05,s,r,.05,0));const a=zt(.04,.04,.16,n,r*2.1,.26,.1);t.add(a)}return t.add(av()),e}function lv(i,e){const t=Td[e%Td.length],n=[];return[-4.25,4.25].forEach((r,a)=>{for(let o=0;o<2;o++){const l=t[(a*2+o)%t.length],c=ov(l),d=(a+o)%2?1:-1,u=a===0?o?3.2:-3.4:o?-4:1.8;c.position.set(r+(o?.16:-.16),0,u),c.rotation.y=d>0?0:Math.PI,i.add(c),n.push({root:c,walk:c.children[0],dir:d,speed:.85+(a+o)%3*.22,pause:0,phase:a*2.1+o*1.3})}}),{update(r,a){for(const o of n)o.pause>0?o.pause-=r:(o.root.position.z+=o.dir*o.speed*r,o.root.position.z>4.8&&(o.root.position.z=4.8,o.dir=-1,o.pause=.65),o.root.position.z<-6&&(o.root.position.z=-6,o.dir=1,o.pause=.65),o.root.rotation.y=o.dir>0?0:Math.PI),o.walk.position.y=Math.abs(Math.sin(a*6+o.phase))*.022,o.walk.rotation.z=Math.sin(a*6+o.phase)*.03}}}const Ad=[["#e3cfa6","#c4a87a"],["#bcc6c4","#94a2a0"],["#e0c49c","#bc9b72"],["#cfb6cc","#ab8fa8"],["#e7bfd0","#cc9bb0"],["#c6b3d8","#9d87b6"],["#e8c0cb","#c99aa8"],["#d7bc96","#b3956c"]],Rd=[["CHEESE →","PRODUCE ↑"],["RECEIVING →","RETURNS ↑"],["MAIN ST →","DELIVERIES ↑"],["BALANCE →","SAVINGS ↑"],["SCOOPS →","CONES ↑"],["CRYSTALS →","REIKI ↑"],["CAKES →","FROSTING ↑"],["BOOKS →","RECORDS ↑"]],xo=new Map;function cv(i,e){const t=i+e;if(xo.has(t))return xo.get(t);const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.strokeStyle=e,s.lineWidth=1.5,s.globalAlpha=.55;for(let a=0;a<256;a+=32)for(let o=0;o<256;o+=32)s.beginPath(),s.moveTo(o+16,a+4),s.lineTo(o+28,a+16),s.lineTo(o+16,a+28),s.lineTo(o+4,a+16),s.closePath(),s.stroke();s.globalAlpha=1,s.fillStyle=e;for(let a=0;a<900;a++)s.globalAlpha=.08+a%5*.02,s.fillRect(a*73%256,a*137%256,2,2);s.globalAlpha=1;const r=new pi(n);return r.colorSpace=Dt,r.wrapS=r.wrapT=_s,r.repeat.set(20,5),r.minFilter=mn,r.magFilter=kt,r.anisotropy=8,r.needsUpdate=!0,xo.set(t,r),r}let jn=null;function dv(){if(jn)return jn;const i=document.createElement("canvas");i.width=1024,i.height=320;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,220);t.addColorStop(0,"#9ccbd6"),t.addColorStop(1,"#e7cda0"),e.fillStyle=t,e.fillRect(0,0,1024,320),e.fillStyle="#f4cd68",e.beginPath(),e.arc(790,96,58,0,Math.PI*2),e.fill(),e.fillStyle="#d9a03b";for(const[n,s,r]of[[772,80,9],[808,92,12],[786,116,7],[818,68,6]])e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.fill();e.fillStyle="#7fb069",e.beginPath(),e.moveTo(0,230),e.quadraticCurveTo(220,150,470,225),e.quadraticCurveTo(740,290,1024,200),e.lineTo(1024,320),e.lineTo(0,320),e.fill(),e.fillStyle="#5c8c64",e.beginPath(),e.moveTo(0,275),e.quadraticCurveTo(340,215,660,275),e.quadraticCurveTo(840,305,1024,260),e.lineTo(1024,320),e.lineTo(0,320),e.fill();for(let n=0;n<6;n++){const s=60+n*160;e.fillStyle=["#d97a6c","#f4cd68","#3d9ecb","#8d4db3","#7fb069","#e38fa5"][n],e.fillRect(s,255,110,22),e.fillStyle="#e8d8b8";for(let r=0;r<4;r++)e.fillRect(s+8+r*26,250,18,5)}e.strokeStyle="#253b3a",e.lineWidth=3;for(let n=0;n<9;n++){const s=40+n*115,r=30+n%3*18;e.beginPath(),e.moveTo(s,r),e.lineTo(s+10,r-8),e.lineTo(s+20,r),e.stroke()}return jn=new pi(i),jn.colorSpace=Dt,jn.minFilter=mn,jn.magFilter=kt,jn.anisotropy=8,jn.needsUpdate=!0,jn}function ds(i,e={}){return new Qe({color:i,roughness:e.roughness??.85,...e})}function ei(i,e,t,n,s=0,r=0,a=0){const o=new q(new vt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function uv(i,e){const[t,n]=Ad[e%Ad.length],s=new Qe({map:cv(t,n),roughness:.95}),r=ds(9068342,{roughness:.92}),a=ds(e===0?3112313:5980456),o=new q(new Lt(19.6,3.75),s);o.position.set(0,4.22,-10.62),i.add(o);for(const _ of[-1,1]){const g=new q(new Lt(21.4,3.75),s);g.position.set(_*9.72,4.22,0),g.rotation.y=-_*Math.PI/2,i.add(g),i.add(ei(.12,.12,21.6,a,_*9.72,2.38,0))}if(i.add(ei(19.6,.12,.12,a,0,2.38,-10.6)),e===0){const _=[];for(let v=-9.4;v<=9.4;v+=.75)_.push([v,1.18,-10.64,.018,2.36,.02]);for(const v of[-1,1])for(let y=-10.4;y<=10.4;y+=.75)_.push([v*9.74,1.18,y,.02,2.36,.018]);const g=new ai(new vt(1,1,1),r,_.length),m=new Wt;_.forEach(([v,y,M,T,E,f],S)=>{m.position.set(v,y,M),m.scale.set(T,E,f),m.updateMatrix(),g.setMatrixAt(S,m.matrix)}),g.instanceMatrix.needsUpdate=!0,i.add(g)}const l=new Ut({toneMapped:!1,map:dv(),side:_t});for(const _ of[-1,1]){const g=new q(new Lt(3.8,1.18),l);g.position.set(_*9.69,3.9,-3.6),g.rotation.y=-_*Math.PI/2,i.add(g);for(const m of[-.61,.61]){const v=ei(.06,.05,3.9,r,_*9.68,3.9+m,-3.6);i.add(v)}}const[c,d]=Rd[e%Rd.length],u=ds(3811868);[[-4.25,c],[4.25,d]].forEach(([_,g])=>{const m=new q(new Lt(.96,.28),new Ut({toneMapped:!1,map:Hi(g,"#253b3a","#f4cd68",512,144,62),side:_t}));m.position.set(_,3.78,-2.9),i.add(m),i.add(ei(1.02,.05,.05,r,_,3.94,-2.9));for(const v of[-.4,.4])i.add(ei(.018,1.65,.018,u,_+v,4.78,-2.9))});const h=ds(13146986),p=ds(15259314);for(const _ of[-1,1]){const g=_*5.6,m=new q(new Lt(.92,.46),new Ut({toneMapped:!1,map:Hi("$2.99 · FRESH","#253b3a","#f4cd68",512,256,58),side:_t}));m.position.set(g,2.35,-6.15),i.add(m),i.add(ei(1,.06,.06,r,g,2.6,-6.15));for(let v=0;v<3;v++){const y=g+(v%2?.42:-.42),M=-5.7+Math.floor(v/2)*.42;i.add(ei(.38,.28,.36,h,y,.14+(v===2?.28:0),M)),i.add(ei(.39,.03,.07,p,y,.29+(v===2?.28:0),M))}}const x=ds(14930868);for(const _ of[-7.9,-5.6,5.6,7.9])for(const g of[0,1,2]){const m=.47+g*.98;i.add(ei(.16,.06,12.8,x,_+(_<0?-.34:.34),m+.12,-1.2))}}const Sn={ink:2439994,cream:15259832,yellow:16043368,salmon:14252652,steel:9082520};function rn(i,e={}){return new Qe({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function un(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new q(new vt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Zs(i,e,t,n,s,r,a,o,l=0,c=64){const d=new q(new Lt(e,t),new Ut({toneMapped:!1,map:Hi(i,n,s,1024,192,c),side:_t}));return d.position.set(r,a,o),d.rotation.y=l,d}class Gl{constructor(e){this.parent=e,this.map=new Map}add(e,t,n,s,r,a,o=0,l=1,c=1,d=1){this.map.has(e)||this.map.set(e,{geo:t,material:n,items:[]}),this.map.get(e).items.push({x:s,y:r,z:a,ry:o,sx:l,sy:c,sz:d})}flush(){const e=new Wt;for(const{geo:t,material:n,items:s}of this.map.values()){const r=new ai(t,n,s.length);s.forEach((a,o)=>{e.position.set(a.x,a.y,a.z),e.rotation.set(0,a.ry,0),e.scale.set(a.sx,a.sy,a.sz),e.updateMatrix(),r.setMatrixAt(o,e.matrix)}),r.instanceMatrix.needsUpdate=!0,r.castShadow=!0,r.receiveShadow=!0,this.parent.add(r)}this.map.clear()}}const Kr=[{key:"cereal",shape:"box",w:.26,h:.68,d:.14,text:"OAT WHIMS",sub:"BREAKFAST",bg:"#e3b64e",fg:"#253b3a"},{key:"crisp",shape:"box",w:.26,h:.68,d:.14,text:"CRUNCH WEDGES",sub:"AGED & CRISPY",bg:"#3d9ecb",fg:"#f4cd68"},{key:"chips",shape:"bag",w:.24,h:.52,d:.1,text:"WEDGE CHIPS",sub:"SEA SALT",bg:"#d97a6c",fg:"#f7e8c8"},{key:"chips2",shape:"bag",w:.24,h:.52,d:.1,text:"CORN PUFFS",sub:"HONEY",bg:"#7fb069",fg:"#253b3a"},{key:"cracker",shape:"box",w:.34,h:.4,d:.16,text:"CRACKERS",sub:"BUTTERY",bg:"#c46b5a",fg:"#f7e8c8"},{key:"cookies",shape:"box",w:.32,h:.44,d:.15,text:"COOKIE BITS",sub:"CHOCOLATE",bg:"#8d4db3",fg:"#f4cd68"},{key:"cans",shape:"can",r:.11,h:.32,text:"TOMATO",sub:"PANTRY",bg:"#c65c4d",fg:"#f7e8c8"},{key:"beans",shape:"can",r:.11,h:.32,text:"BEANS",sub:"PANTRY",bg:"#3d7f9c",fg:"#f7e8c8"},{key:"jar",shape:"jar",r:.12,h:.28,text:"JAM",sub:"SMALL BATCH",bg:"#b65886",fg:"#f7e8c8"},{key:"honey",shape:"jar",r:.12,h:.28,text:"HONEY",sub:"SMALL BATCH",bg:"#d99b36",fg:"#253b3a"},{key:"juice",shape:"carton",w:.18,h:.42,d:.18,text:"JUICE",sub:"SQUEEZED",bg:"#e69b4a",fg:"#253b3a"},{key:"snackcan",shape:"tallcan",r:.085,h:.44,text:"CRISPS",sub:"SNACK",bg:"#d9a86c",fg:"#253b3a"}];function _o(i){switch(i.shape){case"bag":return new vt(i.w,i.h,i.d);case"can":case"jar":case"tallcan":return new Et(i.r,i.r,i.h,12);default:return new vt(i.w,i.h,i.d)}}function vo(i){return new Qe({map:Rs(i.text,i.sub,i.bg,i.fg),roughness:.52})}function hv(i,e,t,n,s,r){for(const o of[-n/2+.2,0,n/2-.2])i.add(un(.1,3.24,.1,s,e-.55,3.24/2,o+t)),i.add(un(.1,3.24,.1,s,e+.55,3.24/2,o+t));i.add(un(.08,3.24-.2,n,rn(12035980),e,(3.24-.2)/2,t,!1));for(let o=0;o<3;o++){const l=.47+o*.98;i.add(un(1.28,.09,n,r,e,l,t)),i.add(un(.03,.07,n,rn(Sn.cream),e-.64,l-.06,t,!1)),i.add(un(.03,.07,n,rn(Sn.cream),e+.64,l-.06,t,!1))}}function fv(i,e){const t=new Gl(i),n=rn(Sn.ink),s=rn(pn("#c69a62")),r=new Map,a=l=>(r.has(l)||r.set(l,new Ut({toneMapped:!1,map:Rs(l,"#f4cd68","#253b3a",512),side:_t})),r.get(l)),o=["$2.49","$3.29","$3.99","$4.49","$2.99"];for(const l of[-5.6,-7.9,5.6,7.9]){hv(i,l,-1.2,13.5,n,s);for(let d=0;d<3;d++){const u=.47+d*.98;for(let h=0;h<12;h++){const p=-7.05+h*1.06,x=Math.floor(h/2)%6,_=Kr[(x*2+d+(l>0?3:0))%Kr.length],g=_o(_),m=vo(_),v=_.h;for(const y of[-1,1]){for(let M=0;M<3;M++){const T=p+(M-1)*.28;t.add(_.key,g,m,l+y*.24,u+.045+v/2,T),t.add(_.key,g,m,l+y*.46,u+.105+v/2,T)}if(d===0&&h%2===0){const T=Kr.slice(6,10)[h%4],E=_o(T),f=vo(T);for(let S=0;S<2;S++)t.add(T.key,E,f,l+y*.24,u+.045+T.h*(S+.5),p+.48)}}if(h%2===0){const y=new q(new Lt(.58,.16),a(o[(h+d)%o.length]));y.position.set(l+.68,u+.06,p),y.rotation.y=Math.PI/2,i.add(y);const M=new q(new Lt(.58,.16),a(o[(h+d+2)%o.length]));M.position.set(l-.68,u+.06,p),M.rotation.y=-Math.PI/2,i.add(M)}}}const c=Kr[l>0?6:0];for(let d=0;d<2;d++)for(let u=0;u<3;u++)t.add(c.key,_o(c),vo(c),l-.3+d*.6,.47+u*(c.h+.02)+c.h/2,5.7);i.add(Zs("SALE · $2.99",1.3,.42,Sn.salmon,"#f7e8c8",l,3.35,5.85,0,54))}t.flush(),i.add(Zs("AISLE 1 · SNACKS & CEREAL",3.2,.56,Sn.ink,Sn.yellow,-6.7,4.25,-1.2,Math.PI/2,58)),i.add(Zs("AISLE 2 · PANTRY & JARS",3.2,.56,Sn.ink,Sn.yellow,6.7,4.25,-1.2,Math.PI/2,58))}function pv(i){const e=new Gl(i),t=-9.55,n=rn(7175294,{metalness:.45,roughness:.45}),s=rn(2439994),r=new Qe({color:12377312,transparent:!0,opacity:.18,roughness:.12,metalness:.1,depthWrite:!1}),a=new Qe({color:14216428,emissive:10474708,emissiveIntensity:.45}),o=[{x:-5.7,title:"FRESH PRODUCE",kind:"produce"},{x:0,title:"CHEESE WHEEL",kind:"cheese"},{x:5.7,title:"MILK & YOGURT",kind:"dairy"}];for(const l of o){i.add(un(5.3,.08,1.25,n,l.x,.04,t)),i.add(un(5.3,.1,1.25,n,l.x,2.52,t));for(const c of[-1,1])i.add(un(.08,2.55,1.25,n,l.x+c*2.62,1.28,t));i.add(un(5.05,2.28,.05,rn(14148832),l.x,1.28,t-.56,!1));for(let c=0;c<3;c++){const d=.45+c*.68;i.add(un(4.95,.05,1,rn(Sn.steel,{metalness:.4}),l.x,d,t+.06))}i.add(un(5.05,.06,.1,a,l.x,2.45,t+.55,!1));for(let c=0;c<2;c++){const d=l.x+(c?1.26:-1.26),u=new q(new Lt(2.44,2.1),r);u.position.set(d,1.32,t+.64),i.add(u),i.add(un(.05,2.2,.05,s,d+1.24,1.32,t+.65)),i.add(un(.04,.42,.05,n,d+(c?-1.05:1.05),1.32,t+.68))}i.add(Zs(l.title,4.2,.42,Sn.ink,Sn.yellow,l.x,2.82,t+.6,0,56));for(let c=0;c<3;c++){const d=.45+c*.68;for(let u=0;u<8;u++){const h=l.x-2.15+u*.61;for(let p=0;p<2;p++){const x=t-.22+p*.44;if(l.kind==="produce"){const _=[7054932,9288546,14252620,12597547][(u+c)%4],g=new vt(.28,.2,.3),m=rn(_,{roughness:.85});e.add("veg"+_,g,m,h,d+.12,x),c===2&&e.add("veg"+_,g,m,h,d+.32,x)}else if(l.kind==="cheese"){const _=[15906107,15245618,16043368][(u+c)%3],g=new vt(.36,.2,.26),m=rn(_,{roughness:.6});e.add("cheese"+_,g,m,h,d+.11,x),c<2&&e.add("cheese"+_,g,m,h,d+.31,x)}else{const _=new Et(.13,.15,.42,12),g=rn(c===2?14726250:15129796,{roughness:.5});e.add("milk"+c,_,g,h,d+.22,x)}}}}}e.flush()}function mv(i){const e=new Gl(i),t=-9.32,n=rn(pn("#b88953"));for(let s=0;s<4;s++){const r=.72+s*.62;i.add(un(.55,.08,9.2,n,t+.25,r,-1.4));for(let a=0;a<11;a++){const o=-5.6+a*.82;s%2===0?(e.add("loaf",new vt(.3,.18,.44),rn(14131290),t+.25,r+.13,o),e.add("crust",new vt(.31,.04,.45),rn(11827772),t+.25,r+.23,o)):e.add("baguette",new Et(.055,.055,.44,10),rn(14460508),t+.25,r+.26,o)}}e.flush(),i.add(Zs("BAKERY · BAKED THIS MORNING",4,.56,Sn.ink,Sn.yellow,t+.06,3.55,-1.4,Math.PI/2,52))}function gv(i,e){fv(i),pv(i),mv(i)}const dr=2439994,Zu=13146986,Qs=12093779,xv=13214537,ul=15906107,_v=14257186,Vl=14252652,bs=15259832;function bt(i,e={}){return new Qe({color:i,roughness:e.roughness??.72,metalness:e.metalness??.05,...e})}function Yt(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new q(new vt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function oi(i,e,t,n,s=0,r=0,a=0,o=16){const l=new q(new Et(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Ra(i,e,t,n,s,r,a="#f4cd68",o="#253b3a",l=0,c=-.35){const d=new q(new Lt(e,t),new Ut({toneMapped:!1,map:Rs(i,a,o,512),side:_t}));return d.position.set(n,s,r),d.rotation.set(c,l,0),d}function vv(i){const e=new Ze;e.position.set(-1.62,1.05,-.68),i.add(e),e.add(Yt(.86,.05,.62,bt(Qs),0,.025,0)),e.add(Yt(.24,.04,.22,bt(Qs),-.52,.025,0));const t=oi(.04,.04,.06,bt(dr),-.55,.03,0,10);e.add(t);const n=new q(new Et(.25,.25,.14,24,1,!1,.62,Math.PI*2-1.24),bt(ul,{roughness:.6}));n.position.set(-.06,.12,0),n.castShadow=!0,e.add(n);const s=new q(new On(.248,.014,8,24,Math.PI*2-1.24),bt(_v));s.rotation.x=Math.PI/2,s.rotation.z=.62,s.position.set(-.06,.19,0),e.add(s);const r=new q(new Et(.24,.24,.14,12,1,!1,-.38,.76),bt(ul,{roughness:.6}));r.position.set(.24,.12,.16),r.rotation.y=-.4,r.castShadow=!0,e.add(r),e.add(Yt(.3,.012,.07,bt(12568780,{metalness:.5,roughness:.35}),.16,.06,-.2)),e.add(Yt(.14,.035,.045,bt(dr),.36,.06,-.2)),e.add(Yt(.014,.26,.014,bt(Qs),.34,.16,.22)),e.add(Ra("CHEDDAR $6.99",.48,.15,.34,.32,.22,"#f4cd68","#253b3a",-.25,-.2))}function Sv(i){const e=new Ze;e.position.set(1.66,1.05,-.66),i.add(e),e.add(Yt(.76,.04,.56,bt(Qs),0,.02,0));for(const[t,n,s,r]of[[0,-.28,.76,.04],[0,.28,.76,.04],[-.38,0,.04,.56],[.38,0,.04,.56]])e.add(Yt(s,.08,r,bt(Zu),t,.06,n));for(let t=0;t<6;t++){const n=-.24+t%3*.24,s=-.13+Math.floor(t/3)*.26;e.add(Yt(.09,.09,.09,bt(t%2?ul:15245618),n,.12,s)),e.add(oi(.006,.006,.16,bt(bs),n,.22,s,6))}e.add(Yt(.012,.3,.012,bt(Qs),-.3,.2,.18)),e.add(Ra("FREE SAMPLES",.56,.16,-.3,.36,.18,Vl,"#f7e8c8",.2,-.2)),e.add(Yt(.22,.03,.22,bt(bs),.45,.02,.14))}function Mv(i){const e=new Ze;e.position.set(-1.95,1.05,.62),e.rotation.y=.25,i.add(e);const t=bt(14264428,{roughness:.9});e.add(Yt(.46,.52,.3,t,0,.26,0)),e.add(Yt(.48,.06,.32,bt(12882780),0,.52,0));for(const s of[-.08,.08]){const r=new q(new On(.09,.012,6,14,Math.PI),bt(dr));r.position.set(0,.54,s),e.add(r)}const n=Yt(.18,.22,.01,bt(bs),.1,.62,-.02);n.rotation.z=.18,e.add(n),e.add(Ra("W&W",.24,.1,0,.28,.155,"#f4cd68","#253b3a",0,0))}function yv(i){const e=new Ze;e.position.set(2.18,1.05,.48),i.add(e),e.add(oi(.105,.078,.28,bt(bs),0,.14,0,14)),e.add(oi(.112,.112,.035,bt(dr),0,.29,0,14)),e.add(oi(.012,.012,.18,bt(Vl),.035,.38,0,6)),e.add(oi(.098,.09,.11,bt(Zu),0,.14,0,14))}function bv(i){const e=new Ze;e.position.set(1.05,1.05,-1.15),i.add(e);const t=bt(xv,{metalness:.6,roughness:.35});e.add(Yt(.42,.09,.36,bt(dr),0,.045,0)),e.add(Yt(.34,.3,.24,t,0,.24,-.03)),e.add(oi(.22,.2,.035,t,0,.42,.06,20));const n=oi(.12,.12,.03,bt(bs),0,.27,.11,20);n.rotation.x=Math.PI/2,e.add(n);const s=Yt(.015,.09,.01,bt(Vl),.02,.29,.13);s.rotation.z=-.55,e.add(s),e.add(Ra("$3.49 / LB",.34,.11,0,.44,.18,"#f4cd68","#253b3a",0,-.5))}function Ev(i){const e=new Ze;e.position.set(-.98,1.05,.72),e.rotation.y=-.18,i.add(e),e.add(Yt(.42,.035,.54,bt(8016432),0,.02,0)),e.add(Yt(.38,.012,.5,bt(bs),0,.04,0));for(let n=0;n<6;n++)e.add(Yt(.3,.003,.008,bt(10135464),0,.048,-.18+n*.07,!1));const t=oi(.012,.012,.34,bt(16043368),.22,.055,.02,8);t.rotation.z=Math.PI/2,t.rotation.y=.25,e.add(t)}function wv(i){vv(i),Sv(i),Mv(i),yv(i),bv(i),Ev(i)}const ce={ink:2439994,cream:15984592,kraft:14264428,yellow:16043368,salmon:14252652,teal:3112313,cheddar:15906107,blue:4038347,green:8368233,concrete:12105133},Tv=["Tier 1 · Wedge & Whim Market","Tier 2 · The Backroom","Tier 3 · Market Street","Tier 4 · The Balanced Life","Shop 5 · Scoop & Smile Ice Cream","Shop 6 · Moon & Mantle Crystals","Shop 7 · Sweet Peach Cake Shop","Cart 8 · The Wheel & Wrap Taco Truck","Cart 9 · Fresh Squeeze Juice Van","Shop 10 · The Reading Nook"],Av=[1911852,2304815,8828879,3810376,16178148,2366003,15982566,13227997,14084825,3812384];function qe(i,e={}){return new Qe({color:i,roughness:e.roughness??.85,metalness:e.metalness??.04,...e})}function Oe(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new q(new vt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function wn(i,e,t,n,s=0,r=0,a=0,o=14){const l=new q(new Et(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Nn(i,e,t,n,s,r,a,o,l=0){const c=new q(new Lt(e,t),new Ut({toneMapped:!1,map:Hi(i,n,s),side:_t}));return c.position.set(r,a,o),c.rotation.y=l,c}const Rv=[["CRUNCH WEDGES","AGED & CRISPY","#e8a52c","#253b3a","wedges"],["OAT WHIMS","BREAKFAST DELIGHT","#3d9ecb","#f4cd68","stars"],["CHEDDAR POP","SHARP & PUFFY","#d97a6c","#253b3a","wedges"],["HOLEY O'S","GOLDEN RINGS","#f4cd68","#2f7d79","o"],["BRIE BITS","SOFT & SAVORY","#8d4db3","#f4cd68","stars"],["SUNNY CRISP","MORNING CHEER","#7fb069","#253b3a","stars"]];function Cv(){return Rv.map(([i,e,t,n,s])=>new Qe({map:D_(i,e,t,n,s),roughness:.55}))}function Pv(i,e,t,n,s,r){const a=new Ze;a.position.set(i,0,e);for(const o of[-n/2+.2,0,n/2-.2])a.add(Oe(.1,t*.98+.3,.1,s,-.55,(t*.98+.3)/2,o)),a.add(Oe(.1,t*.98+.3,.1,s,.55,(t*.98+.3)/2,o));for(let o=0;o<t;o++){const l=.42+o*.98;a.add(Oe(1.24,.09,n,r,0,l,0)),a.add(Oe(.03,.07,n,qe(ce.cream),i<0?.62:-.62,l-.06,0,!1))}return a}function Lv(i,e){const t=Wu(15917256,.78);i.add(Oe(20,.2,22,t,0,-.1,0,!1));const n=new Qe({map:N_("#c99a68"),roughness:.92});i.add(Oe(20,6.2,.3,n,0,3.1,-10.8,!1)),i.add(Oe(.3,6.2,22,n,-9.9,3.1,0,!1)),i.add(Oe(.3,6.2,22,n,9.9,3.1,0,!1)),i.add(Oe(20,.28,.34,qe(ce.teal),0,2.3,-10.6)),i.add(Nn("WEDGE & WHIM · FRESH DAILY",7.4,1.25,ce.ink,ce.cream,0,5.35,-10.58)),i.add(Nn("SAMPLE THE CHEESE",2.5,.52,ce.yellow,ce.ink,-4.5,3.6,-10.57)),i.add(Nn("NO BAD DECISIONS",2.5,.52,ce.salmon,"#f7e8c8",4.5,3.6,-10.57)),gv(i);const s=[{x:-3.3,color:14241597,r:.16},{x:-2,color:15901242,r:.17},{x:2,color:8368233,r:.2},{x:3.3,color:12597547,r:.15}];for(const r of s){i.add(Oe(1.2,.35,1.5,qe(pn("#b88953")),r.x,.55,-8.3)),i.add(Oe(1.1,.08,1.4,qe(ce.green),r.x,.74,-8.3));for(let a=0;a<12;a++){const o=new q(new St(r.r,12,10),qe(r.color,{roughness:.55}));o.position.set(r.x-.4+a%4*.26,.84+Math.floor(a/4)*.16,-8.8+Math.floor(a/4)*.45),o.castShadow=!0,i.add(o)}}i.add(Oe(3.2,1,1.1,qe(ce.teal),0,.5,-6.4)),i.add(Oe(3.4,.12,1.25,qe(ce.cream),0,1.06,-6.4)),i.add(Oe(3.2,.55,.06,new Qe({color:14676720,transparent:!0,opacity:.32,roughness:.1}),0,1.38,-6.05,!1)),i.add(Oe(.06,.55,1.1,new Qe({color:14676720,transparent:!0,opacity:.32}),-1.6,1.38,-6.4,!1)),i.add(Oe(.06,.55,1.1,new Qe({color:14676720,transparent:!0,opacity:.32}),1.6,1.38,-6.4,!1));for(let r=0;r<3;r++){const a=wn(.32,.32,.22,qe(ce.cheddar,{roughness:.55}),-.9+r*.9,1.22,-6.4);i.add(a)}i.add(Nn("DELI · AGED WEDGES",2.8,.5,ce.ink,ce.yellow,0,3.5,-10.56)),i.add(Oe(2.6,.88,.9,qe(ce.kraft),6.2,.44,-9)),i.add(Oe(2.6,.1,.85,qe(4871509,{roughness:.5}),6.2,.92,-9)),i.add(Oe(.9,.55,.6,qe(13214537,{metalness:.6,roughness:.3}),7.1,1.25,-9)),i.add(Oe(.6,.22,.04,qe(1652526,{emissive:3112313,emissiveIntensity:.5}),7.1,1.42,-8.68)),i.add(Nn("CHECKOUT · NO CHEATING",2.5,.48,ce.salmon,"#f7e8c8",6.2,3.5,-10.56));for(const[r,a,o]of[[4.2,3.4,-.4],[-4.5,5,.3]]){const l=new Ze,c=qe(12568520,{metalness:.45,roughness:.4});l.add(Oe(1,.08,.7,c,0,.45,0)),l.add(Oe(1,.58,.06,c,0,.76,-.33)),l.add(Oe(.06,.58,.7,c,-.48,.76,0)),l.add(Oe(.06,.58,.7,c,.48,.76,0));for(const d of[-.38,.38])for(const u of[-.26,.26]){const h=wn(.11,.11,.07,qe(ce.ink),d,.12,u);h.rotation.z=Math.PI/2,l.add(h)}l.position.set(r,0,a),l.rotation.y=o,i.add(l)}for(const r of[-6.5,-1.5,3.5])i.add(Oe(.7,.14,.7,qe(ce.yellow,{emissive:ce.yellow,emissiveIntensity:.6}),0,5.5,r,!1))}function Iv(i){const e=new Qe({map:hr("#a9ada8","#969b96","#7d827d"),roughness:.95});i.add(Oe(20,.2,22,e,0,-.1,0,!1));const t=qe(ce.concrete,{roughness:.98});i.add(Oe(20,6.2,.3,t,0,3.1,-10.8,!1)),i.add(Oe(.3,6.2,22,t,-9.9,3.1,0,!1)),i.add(Oe(.3,6.2,22,t,9.9,3.1,0,!1)),i.add(Nn("THE BACKROOM · MIDNIGHT RESTOCK",7.4,1.25,ce.ink,ce.salmon,0,5.35,-10.58)),i.add(Nn("EMPLOYEES ONLY",2.4,.55,ce.yellow,ce.ink,-4.6,3.6,-10.57)),i.add(Nn("SCAN EVERYTHING",2.4,.55,ce.salmon,"#f7e8c8",4.6,3.6,-10.57));const n=qe(6911610,{metalness:.4,roughness:.55}),s=qe(13146986,{roughness:.95}),r=qe(12093270,{roughness:.95});for(const a of[-6.2,-8.2,6.2,8.2]){i.add(Pv(a,-1,4,14,n,n));for(let o=0;o<4;o++){const l=.47+o*.98;for(let c=0;c<8;c++){const d=-6.8+c*1.7;for(const u of[-1,1]){const h=.4+(c+o)%3*.1,p=.45+(c*2+o)%3*.14;i.add(Oe(h,p,.7,(c+o)%2?s:r,a+u*.28,l+p/2,d))}}}}i.add(Oe(9.5,.85,1.2,n,0,.42,-8.4)),i.add(Oe(9.4,.1,1,qe(3160122,{roughness:.6}),0,.9,-8.4));for(let a=0;a<5;a++)i.add(Oe(.55,.45,.55,s,-3.6+a*1.8,1.18,-8.4));i.add(Oe(3.6,4,.15,qe(7240832,{metalness:.3}),0,2,-10.62));for(let a=0;a<8;a++)i.add(Oe(3.6,.06,.18,n,0,.3+a*.5,-10.52));for(const a of[-6,-1,4])i.add(Oe(4.2,.12,.28,qe(15267583,{emissive:14217471,emissiveIntensity:.9}),0,5.6,a,!1))}function Dv(i){const e=new Qe({map:hr("#cfc3ad","#bfb29c","#9c917e"),roughness:.95});i.add(Oe(20,.2,22,e,0,-.1,0,!1));const t=[{x:-6.5,w:6,color:15120296,label:"THE CHEESE SHOP"},{x:0,w:6,color:15980448,label:"WEDGE & WHIM"},{x:6.5,w:6,color:11127234,label:"CORNER CAFÉ"}];for(const s of t){i.add(Oe(s.w,5.6,.4,qe(s.color),s.x,2.8,-10.4)),i.add(Oe(s.w+.3,.3,.9,qe(ce.ink),s.x,5.7,-10.2));const r=new q(new vt(s.w+.4,.08,1.6),new Qe({map:Sa(s.color===11127234?"#3d9ecb":"#d97a6c","#f3e7d0"),roughness:.85}));r.position.set(s.x,3.6,-9.5),r.rotation.x=.22,r.castShadow=!0,i.add(r),i.add(Nn(s.label,s.w-.6,.65,ce.ink,ce.yellow,s.x,4.6,-10.18)),i.add(Oe(s.w-1.4,1.8,.06,qe(10407892,{transparent:!0,opacity:.5}),s.x,1.7,-10.15)),i.add(Oe(s.w-1.2,.12,.16,qe(ce.ink),s.x,.85,-10.12))}i.add(Nn("MARKET STREET · RUSH HOUR",7.4,1.25,ce.ink,ce.yellow,0,6,-10.15));for(const s of[-8.2,8.2]){i.add(wn(.09,.11,4.4,qe(ce.ink,{metalness:.4}),s,2.2,-4.5));const r=new q(new St(.28,14,12),qe(ce.yellow,{emissive:ce.yellow,emissiveIntensity:.8}));r.position.set(s,4.5,-4.5),i.add(r)}const n=new Ze;n.add(Oe(1.5,.55,.9,qe(pn("#c69a62")),0,.45,0));for(let s=0;s<12;s++){const r=new q(new St(.13,10,8),qe([14252652,16043368,9260467,8368233][s%4]));r.position.set(-.55+s%4*.36,.85,-.25+Math.floor(s/4)*.25),n.add(r)}n.position.set(-7.2,0,2.5),i.add(n);for(const[s,r]of[[6.8,2.2],[-6.8,-3.2]]){i.add(wn(.06,.06,.9,qe(ce.ink),s,.45,r)),i.add(wn(.55,.55,.08,qe(ce.cream),s,.92,r,20));const a=new q(new gn(.95,.42,12),new Qe({map:Sa("#d97a6c","#f3e7d0")}));a.position.set(s,2.05,r),i.add(a)}for(let s=0;s<14;s++){const r=Oe(.24,.3,.02,qe([ce.yellow,ce.salmon,ce.blue,ce.green][s%4]),-6.5+s*1,4.3-Math.sin(s/13*Math.PI)*.4,-7,!1);r.rotation.z=s%2?.15:-.15,i.add(r)}}function Nv(i){const e=new Qe({map:hr("#efe5f2","#dcd0e4","#b8a6c4"),roughness:.45,metalness:.08});i.add(Oe(20,.2,22,e,0,-.1,0,!1));const t=qe(15260911,{roughness:.7});i.add(Oe(20,7,.3,t,0,3.5,-10.8,!1)),i.add(Oe(.3,7,22,t,-9.9,3.5,0,!1)),i.add(Oe(.3,7,22,t,9.9,3.5,0,!1)),i.add(Nn("THE BALANCED LIFE · JACKPOT",7.8,1.35,"#4b2768",ce.yellow,0,5.8,-10.58));for(const r of[-7.4,-4.2,4.2,7.4])i.add(wn(.34,.38,5.6,qe(15984592,{roughness:.4}),r,2.8,-9.6,16)),i.add(Oe(.95,.24,.95,qe(ce.yellow,{metalness:.5,roughness:.3}),r,5.65,-9.6)),i.add(Oe(.95,.24,.95,qe(ce.yellow,{metalness:.5,roughness:.3}),r,.12,-9.6));const n=qe(ce.yellow,{metalness:.7,roughness:.25});i.add(wn(.14,.22,3.2,n,0,1.6,-8.6)),i.add(Oe(3.4,.12,.12,n,0,3.2,-8.6));for(const r of[-1.5,1.5]){i.add(wn(.02,.02,1,n,r,2.65,-8.6));const a=wn(.55,.45,.08,n,r,2.1,-8.6,20);i.add(a)}const s=[ce.yellow,ce.salmon,ce.blue,ce.purple||9260467];for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=Oe(.7,1.05,.04,qe(s[r%4],{roughness:.4}),Math.cos(a)*6.2,3.2+Math.sin(r*1.7)*.5,-5+Math.sin(a)*2.2);o.rotation.set(.1,a,Math.sin(r)*.2),i.add(o)}for(let r=0;r<40;r++){const a=Oe(.06,.06,.02,qe([ce.yellow,ce.salmon,ce.blue,9260467][r%4]),(Math.random()-.5)*16,1.5+Math.random()*4.5,-9+Math.random()*12,!1);i.add(a)}}const Uv=[[{id:"jar_0",station:"stock",color:ce.salmon,from:[-1.85,1.22,-.55],to:[-.42,1.56,-1.65],shape:"jar"},{id:"jar_1",station:"stock",color:ce.yellow,from:[-1.3,1.22,-.55],to:[0,1.56,-1.65],shape:"jar"},{id:"jar_2",station:"stock",color:ce.green,from:[-.75,1.22,-.55],to:[.42,1.56,-1.65],shape:"jar"},{id:"bag_0",station:"bag",color:ce.blue,from:[-2.7,1.16,.75],to:[-2.03,1.72,.55],shape:"box"},{id:"bag_1",station:"bag",color:ce.cheddar,from:[-2.25,1.16,.75],to:[-1.85,1.72,.55],shape:"box"},{id:"bag_2",station:"bag",color:ce.salmon,from:[-1.8,1.16,.75],to:[-1.67,1.72,.55],shape:"box"},{id:"sample_0",station:"sample",color:ce.cheddar,from:[1.55,1.22,.35],to:[2.5,1.22,.35],shape:"cube"},{id:"sample_1",station:"sample",color:ce.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"cube"},{id:"sample_2",station:"sample",color:ce.cheddar,from:[2.25,1.22,.35],to:[2.9,1.22,.35],shape:"cube"}],[{id:"crate_0",station:"sort",color:ce.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"crate"},{id:"crate_1",station:"sort",color:ce.kraft,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"crate"},{id:"crate_2",station:"sort",color:ce.kraft,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"crate"},{id:"scan_0",station:"scan",color:ce.cream,from:[-2.6,1.2,.7],to:[-1.9,1.48,.55],shape:"box"},{id:"scan_1",station:"scan",color:ce.cream,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"box"},{id:"scan_2",station:"scan",color:ce.cream,from:[-1.6,1.2,.7],to:[-1.8,1.48,.55],shape:"box"},{id:"pkg_0",station:"conveyor",color:ce.blue,from:[1.5,1.22,.35],to:[2.5,1.22,.35],shape:"crate"},{id:"pkg_1",station:"conveyor",color:ce.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"crate"},{id:"pkg_2",station:"conveyor",color:ce.salmon,from:[2.3,1.22,.35],to:[2.9,1.22,.35],shape:"crate"}],[{id:"bagA_0",station:"deliver",color:ce.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"box"},{id:"bagA_1",station:"deliver",color:ce.salmon,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"box"},{id:"bagA_2",station:"deliver",color:ce.blue,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"box"},{id:"coin_0",station:"tips",color:ce.yellow,from:[-2.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_1",station:"tips",color:ce.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_2",station:"tips",color:ce.yellow,from:[-1.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"flyer_0",station:"flyers",color:ce.cream,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"flyer_1",station:"flyers",color:ce.cream,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"flyer_2",station:"flyers",color:ce.cream,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"token_0",station:"weigh",color:ce.yellow,from:[-2.2,1.22,-.5],to:[-.4,1.56,-1.6],shape:"coin"},{id:"token_1",station:"weigh",color:ce.salmon,from:[-1.6,1.22,-.5],to:[0,1.56,-1.6],shape:"coin"},{id:"token_2",station:"weigh",color:ce.blue,from:[-1,1.22,-.5],to:[.4,1.56,-1.6],shape:"coin"},{id:"weight_0",station:"balance",color:ce.yellow,from:[-2.6,1.2,.7],to:[-2.03,1.7,.55],shape:"cube"},{id:"weight_1",station:"balance",color:ce.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.7,.55],shape:"cube"},{id:"weight_2",station:"balance",color:ce.yellow,from:[-1.6,1.2,.7],to:[-1.67,1.7,.55],shape:"cube"},{id:"jack_0",station:"jackpot",color:ce.yellow,from:[1.5,1.22,.35],to:[2.5,1.45,.35],shape:"coin"},{id:"jack_1",station:"jackpot",color:ce.yellow,from:[1.9,1.22,.35],to:[2.7,1.45,.35],shape:"coin"},{id:"jack_2",station:"jackpot",color:ce.yellow,from:[2.3,1.22,.35],to:[2.9,1.45,.35],shape:"coin"}],[{id:"scoop_0",station:"scoop",color:16167108,from:[-2.2,1.22,-.5],to:[-.4,1.6,-1.6],shape:"cube"},{id:"scoop_1",station:"scoop",color:11985097,from:[-1.6,1.22,-.5],to:[0,1.6,-1.6],shape:"cube"},{id:"scoop_2",station:"scoop",color:16043368,from:[-1,1.22,-.5],to:[.4,1.6,-1.6],shape:"cube"},{id:"top_0",station:"toppings",color:16033469,from:[-2.6,1.2,.7],to:[-2.03,1.55,.55],shape:"jar"},{id:"top_1",station:"toppings",color:10148296,from:[-2.1,1.2,.7],to:[-1.85,1.55,.55],shape:"jar"},{id:"top_2",station:"toppings",color:9260467,from:[-1.6,1.2,.7],to:[-1.67,1.55,.55],shape:"jar"},{id:"wipe_0",station:"counter",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"wipe_1",station:"counter",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"wipe_2",station:"counter",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"chakra_0",station:"chakra",color:10186179,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"chakra_1",station:"chakra",color:15181764,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"chakra_2",station:"chakra",color:16044938,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"candle_0",station:"candles",color:16181200,from:[-2.6,1.2,.7],to:[-2.03,1.52,.55],shape:"jar"},{id:"candle_1",station:"candles",color:16181200,from:[-2.1,1.2,.7],to:[-1.85,1.52,.55],shape:"jar"},{id:"candle_2",station:"candles",color:16181200,from:[-1.6,1.2,.7],to:[-1.67,1.52,.55],shape:"jar"},{id:"tarot_0",station:"tarot",color:15984592,from:[1.5,1.22,.35],to:[2.5,1.32,.35],shape:"cube"},{id:"tarot_1",station:"tarot",color:15984592,from:[1.9,1.22,.35],to:[2.7,1.32,.35],shape:"cube"},{id:"tarot_2",station:"tarot",color:15984592,from:[2.3,1.22,.35],to:[2.9,1.32,.35],shape:"cube"}],[{id:"dec_0",station:"decorate",color:16176864,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"dec_1",station:"decorate",color:16049072,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"dec_2",station:"decorate",color:14084304,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"case_0",station:"case",color:16176864,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"cube"},{id:"case_1",station:"case",color:14084304,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"cube"},{id:"case_2",station:"case",color:15061742,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"cube"},{id:"box_0",station:"box",color:16043368,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"box_1",station:"box",color:16043368,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"box_2",station:"box",color:16043368,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"taco_0",station:"taco",color:15909198,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"cube"},{id:"taco_1",station:"taco",color:15246636,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"cube"},{id:"taco_2",station:"taco",color:16181192,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"cube"},{id:"salsa_0",station:"salsa",color:14241597,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"jar"},{id:"salsa_1",station:"salsa",color:15246636,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"jar"},{id:"salsa_2",station:"salsa",color:8368233,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"jar"},{id:"order_0",station:"order",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"order_1",station:"order",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"order_2",station:"order",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"blend_0",station:"blend",color:15902298,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"jar"},{id:"blend_1",station:"blend",color:10212203,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"jar"},{id:"blend_2",station:"blend",color:14241628,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"jar"},{id:"fruit_0",station:"fruit",color:15902298,from:[-2.6,1.2,.7],to:[-2.03,1.45,.55],shape:"cube"},{id:"fruit_1",station:"fruit",color:10212203,from:[-2.1,1.2,.7],to:[-1.85,1.45,.55],shape:"cube"},{id:"fruit_2",station:"fruit",color:15909198,from:[-1.6,1.2,.7],to:[-1.67,1.45,.55],shape:"cube"},{id:"cup_0",station:"cups",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.36,.35],shape:"jar"},{id:"cup_1",station:"cups",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.36,.35],shape:"jar"},{id:"cup_2",station:"cups",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.36,.35],shape:"jar"}],[{id:"shelve_0",station:"shelve",color:12872538,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"book"},{id:"shelve_1",station:"shelve",color:6130294,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"book"},{id:"shelve_2",station:"shelve",color:13738570,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"book"},{id:"display_0",station:"display",color:7045032,from:[-2.6,1.2,.7],to:[-2.03,1.42,.55],shape:"book"},{id:"display_1",station:"display",color:10185626,from:[-2.1,1.2,.7],to:[-1.85,1.42,.55],shape:"book"},{id:"display_2",station:"display",color:11903367,from:[-1.6,1.2,.7],to:[-1.67,1.42,.55],shape:"book"},{id:"stamp_0",station:"stamp",color:2439994,from:[1.5,1.22,.35],to:[2.5,1.33,.35],shape:"cube"},{id:"stamp_1",station:"stamp",color:2439994,from:[1.9,1.22,.35],to:[2.7,1.33,.35],shape:"cube"},{id:"stamp_2",station:"stamp",color:2439994,from:[2.3,1.22,.35],to:[2.9,1.33,.35],shape:"cube"}]],Ov={stock:"STOCK THE SHELF — click the 3 jars",bag:"PACK THE BAG — click the 3 groceries",sample:"SERVE SAMPLES — click the 3 cheese cubes",sort:"SORT THE CRATES — click the 3 crates",scan:"SCAN THE BOXES — click the 3 packages",conveyor:"LOAD THE CONVEYOR — click the 3 parcels",deliver:"DELIVER THE ORDER — click the 3 bags",tips:"COLLECT THE TIPS — click the 3 coins",flyers:"HAND OUT FLYERS — click the 3 flyers",weigh:"WEIGH THE CHOICES — click the 3 tokens",balance:"BALANCE THE SCALES — click the 3 weights",jackpot:"CLAIM THE JACKPOT — click the 3 gold coins",scoop:"SCOOP THE FLAVORS — click the 3 scoops",toppings:"FILL THE TOPPING BAR — click the 3 jars",counter:"WIPE THE COUNTER — click the 3 cloths",chakra:"SORT BY CHAKRA — click the 3 stones",candles:"LIGHT THE CANDLES — click the 3 candles",tarot:"LAY THE TAROT — click the 3 cards",decorate:"DECORATE THE CAKE — click the 3 tiers",case:"STOCK THE CASE — click the 3 cakes",box:"BOX THE PASTRY — click the 3 boxes",taco:"ASSEMBLE THE TACOS — click the 3 shells",salsa:"STOCK THE SALSA — click the 3 jars",order:"HAND OFF THE ORDER — click the 3 trays",blend:"BLEND THE SMOOTHIE — click the 3 blenders",fruit:"STACK THE FRUIT — click the 3 crates",cups:"CUP THE JUICE — click the 3 cups",shelve:"SHELVE THE BOOKS — click the 3 books",display:"BUILD THE DISPLAY — click the 3 feature books",stamp:"STAMP THE COVER — click the 3 stamps"};function Fv(i){let e;const t=qe(i.color,{roughness:.55,metalness:i.shape==="coin"?.65:.05});return i.shape==="coin"?(e=wn(.14,.14,.05,t,0,0,0,16),e.rotation.x=Math.PI/2):i.shape==="jar"?e=wn(.13,.13,.32,t):i.shape==="crate"?e=Oe(.34,.32,.34,qe(pn("#c69a62"))):i.shape==="book"?(e=Oe(.26,.38,.1,t),e.add(Oe(.2,.32,.012,qe(15984592),0,0,.056,!1))):i.shape==="cube"?e=Oe(.22,.22,.22,t):e=Oe(.28,.34,.28,t),e}function Bv(i){const e=new Ze;i.add(e),Cv();const t=[];for(let O=0;O<10;O++){const H=new Ze;H.visible=O===0,e.add(H),t.push(H)}Lv(t[0]),Iv(t[1]),Dv(t[2]),Nv(t[3]),["ice","crystal","cake","taco","juice","books"].forEach((O,H)=>W_(O,t[4+H])),Ed.forEach(O=>sv(t[O],O));const s=[];t.forEach((O,H)=>{$_(O,H,H+1),Ed.includes(H)&&uv(O,H),tv(O,H),s.push(lv(O,H))});function r(){}const a=new Ze;e.add(a),a.add(Oe(4.8,.9,2.7,qe(13808780),0,.45,0));const o=Oe(5.1,.13,3,qe(ce.teal),0,.88,0);a.add(o),a.add(Oe(5,.14,2.9,qe(ce.cream),0,.97,0));const l=new q(new Lt(3.2,1.55),new Ut({toneMapped:!1,map:Q_("SLAP HERE · MATCH WINS THE PILE"),transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(0,1.046,.1),a.add(l);const c=new q(new Ui(.48,.58,36),new Ut({color:ce.yellow,side:_t}));c.rotation.x=-Math.PI/2,c.position.set(0,1.055,.15),a.add(c);const d=new Ze;e.add(d),wv(d);const u=new Ze;u.position.set(0,1,-1.68),d.add(u),u.add(Oe(1.05,.44,.38,qe(ce.ink),0,.22,0)),u.add(Oe(1.15,.06,.46,qe(ce.kraft),0,.46,0)),u.add(Oe(.3,.16,.3,qe(5989480),0,.55,-.05));const h=new Qe({color:ce.yellow,emissive:ce.yellow,emissiveIntensity:.35,roughness:.45}),p=new Qe({color:16043368,emissive:14723132,emissiveIntensity:.55,roughness:.3}),x=Oe(.92,.07,.04,h,0,.3,.21);u.add(x);for(const O of[-.42,.42]){const H=new q(new St(.055,10,8),p);H.position.set(O,.3,.22),u.add(H)}const _=qe(13214537,{metalness:.6,roughness:.32});u.add(Oe(.34,.22,.06,qe(1913905),0,.72,.08));const g=new q(new Lt(.28,.15),new Ut({toneMapped:!1,map:Rs("$4.99","REGISTER","#1d3431","#f4cd68")}));g.position.set(0,.72,.12),u.add(g);for(let O=0;O<2;O++)for(let H=0;H<5;H++){const z=new q(new Et(.025,.025,.02,8),_);z.rotation.x=Math.PI/2,z.position.set(-.24+H*.12,.52-O*.09,.21),u.add(z)}u.add(Oe(.72,.04,.1,_,0,.1,.24));const m=wn(.055,.055,.28,qe(ce.cream),-.44,.56,.02,12);m.rotation.z=Math.PI/2,u.add(m);const v=new q(new Lt(.72,.18),new Ut({toneMapped:!1,map:Hi("CASH REGISTER",ce.ink,ce.yellow,512,144,46),side:_t}));v.position.set(0,.88,.05),u.add(v);const y=new D(0,1.58,-1.68);let M=0;const T=Uv.map(O=>O.map(H=>{const z=Fv(H);z.position.set(...H.from),z.userData={id:H.id,station:H.station},d.add(z);const V=new q(new Ui(.17,.23,24),new Ut({color:ce.yellow,side:_t,transparent:!0,opacity:.9}));return V.rotation.x=-Math.PI/2,V.position.set(...H.from),V.position.y+=.02,V.visible=!1,d.add(V),{id:H.id,station:H.station,mesh:z,glow:V,restPos:new D(...H.from),targetPos:new D(...H.to),done:!1}})),E=ev(e),f=new Au(16178344,14,22,1.6);f.position.set(0,5.3,0),e.add(f);let S=0;function R(){return T[S]}function A(O){S=Math.max(0,Math.min(9,O)),t.forEach((H,z)=>{H.visible=z===S}),o.material.color.setHex([ce.teal,14252652,4038347,9260467,16033469,10186179,14913445,15909198,9425077,10185546][S]),f.color.setHex([16178344,13162720,15782560,14993628,15256786,12626136,15255760,15517846,13032648,15256736][S]),G()}function I(O){for(const H of R())H.glow.visible=!!O&&H.station===O&&!H.done,H.mesh.material.emissive?.setHex(H.glow.visible?5981453:0);h.emissive.setHex(O?4038347:ce.yellow),h.color.setHex(O?4038347:ce.yellow)}function k(){M=1.15,h.emissive.setHex(8368233),h.color.setHex(8368233)}function N(O){return O.done=!0,O.glow.visible=!1,O.mesh.material.emissive?.setHex(0),O.mesh.position.copy(O.targetPos),R().filter(H=>H.station===O.station&&H.done).length>=3}function G(){for(const O of R())O.done=!1,O.mesh.position.copy(O.restPos),O.mesh.rotation.set(0,0,0),O.glow.visible=!1,O.mesh.material.emissive?.setHex(0)}return{root:e,island:a,lamp:f,boardLoop:E,setLandmarkLevels:r,setTier:A,setJobActive:I,completeProp:N,resetProps:G,celebrateJob:k,heroPos:y,update(O,H){if(s[S]?.update(O,H),M>0){M=Math.max(0,M-O);const z=M/1.15,V=.35+Math.abs(Math.sin(H*14))*2.4*z;h.emissiveIntensity=V,p.emissiveIntensity=.55+V,x.scale.y=1+z*.7,M===0&&(h.emissive.setHex(ce.yellow),h.color.setHex(ce.yellow),p.emissiveIntensity=.55,x.scale.y=1)}},get props(){return R()},get tierName(){return Tv[S]},get tierSky(){return Av[S]},jobLabel(O){return Ov[O]||O},pilePos:new D(0,1.09,.15),bankerPos:new D(0,0,-2.55)}}const kv="modulepreload",zv=function(i,e){return new URL(i,e).href},Cd={},Hv=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=zv(d,n),d in Cd)return;Cd[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(n)for(let x=a.length-1;x>=0;x--){const _=a[x];if(_.href===d&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":kv,u||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((x,_)=>{p.addEventListener("load",x),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function Gv(i){let e=null,t=null;const n=[],s=[],r=[];let a=!1;try{e=await(await Hv(()=>import("./box3d-m5QLZoTm.js"),[],import.meta.url)).default({locateFile:()=>"./assets/box3d.wasm"}),t=new e.World({gravity:{x:0,y:-9.81,z:0},enableSleep:!0,enableContinuous:!0}),a=!0,t.createBody({type:"static",position:{x:0,y:-.1,z:0}}).createBox({halfExtents:{x:10,y:.1,z:11},friction:.7}),t.createBody({type:"static",position:{x:0,y:.52,z:0}}).createBox({halfExtents:{x:2.45,y:.45,z:1.45},friction:.6});const g=t.createBody({type:"dynamic",position:{x:3.9,y:.45,z:3.4},linearDamping:.6,angularDamping:.6});g.createBox({halfExtents:{x:.55,y:.35,z:.38},density:.5,friction:.5,restitution:.2}),n.push({body:g,mesh:i.cart,offset:new D(0,-.35,0)})}catch(p){console.warn("[physics] Box3D WASM unavailable, using custom solver fallback:",p),window.__physicsError=String(p&&p.stack||p),t=null}function o(p,x){const _=i.pilePos;s.push({mesh:p,from:x.clone(),to:_.clone(),t:0,delay:.24,spin:(Math.random()-.5)*6,body:null}),p.userData.pendingBody=!0}function l(p){if(a&&t)try{const x=t.createBody({type:"dynamic",position:{x:p.to.x,y:p.to.y+.5+Math.random()*.12,z:p.to.z},rotation:{x:0,y:0,z:0,w:1},linearDamping:.35,angularDamping:.55});x.createBox({halfExtents:{x:.34,y:.015,z:.5},density:.25,friction:.55,restitution:.12}),n.push({body:x,mesh:p.mesh})}catch(x){console.warn("[physics] card body failed",x)}}function c(){if(!(!a||!t)){for(const p of n)try{p.mesh.userData.isCard&&p.body.applyLinearImpulseToCenter({x:(Math.random()-.5)*.25,y:.35,z:(Math.random()-.5)*.25},!0)}catch{}d(.55)}}function d(p=1){if(!a||!t)return;const x=n.find(_=>_.mesh===i.cart);if(x)try{x.body.applyLinearImpulseToCenter({x:-.4*p,y:.15*p,z:.25*p},!0),x.body.applyTorque({x:0,y:.4*p,z:0},!0)}catch{}}function u(p){r.push({prop:p,t:0,from:p.mesh.position.clone(),to:p.targetPos.clone()}),a&&t&&d(.25)}function h(p){for(let x=s.length-1;x>=0;x--){const _=s[x];if(_.t+=p,_.t<_.delay)continue;const g=Math.min(1,(_.t-_.delay)/.22);_.mesh.position.lerpVectors(_.from,_.to,g),_.mesh.position.y+=Math.sin(g*Math.PI)*.55,_.mesh.rotation.z=(1-g)*_.spin,_.mesh.rotation.x=(1-g)*.4,g>=1&&(_.mesh.rotation.set(-Math.PI/2,0,(Math.random()-.5)*.16),l(_),s.splice(x,1))}for(let x=r.length-1;x>=0;x--){const _=r[x];_.t+=p*4.5;const g=Math.min(1,_.t);_.prop.mesh.position.lerpVectors(_.from,_.to,g),_.prop.mesh.position.y+=Math.sin(g*Math.PI)*.35,_.prop.mesh.rotation.y+=p*4,g>=1&&(_.prop.mesh.position.copy(_.to),r.splice(x,1))}if(a&&t){try{t.step(1/60,2)}catch(x){console.warn("[physics] step error",x)}for(const x of n)try{const _=x.body.getPosition(),g=x.body.getRotation();x.mesh.position.set(_.x,_.y,_.z),x.offset&&x.mesh.position.add(x.offset),x.mesh.quaternion.set(g.x,g.y,g.z,g.w)}catch{}}}return{step:h,addCardBody:o,slapPile:c,nudgeCart:d,placeProp:u,get engine(){return a?"Box3D WASM":"Custom solver"}}}const So=["I only charge what the market will bear.","Aged, not outdated. There is a difference.","Fine goods, fair price. The price is what I say it is.","Step right up. I sell quality, not discounts.","That card is pasteurized. Mine is aged. We are not the same.","I would never overcharge a friend. We are not friends yet.","A happy customer pays twice. It is basic arithmetic.","Mind the rind, and the bottom line.","I built this counter one honest wedge at a time.","You look like a negotiator. I love negotiators."],Vv=["Beautiful play. I applaud the craftsmanship.","A sharp mind. I respect that.","Well played — almost worth the discount."],Wv=["Nobody slam? Then nobody gets a deal.","Fine. I will wipe the counter and rebuild my margins.","That was a strategic pause. Do not call it hesitation."];function it(i,e={}){return new Qe({color:i,roughness:e.roughness??.65,metalness:e.metalness??.05,...e})}function xt(i,e,t,n,s=0,r=0,a=0){const o=new q(new vt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function Xv(){const e=new _u;e.absarc(0,0,1.06,0,Math.PI*2,!1);const t=[[-.7,.36,.18],[.72,.3,.16],[-.78,-.18,.17],[.78,-.22,.16],[-.46,-.56,.17],[.46,-.58,.16],[0,-.74,.14],[-.56,.72,.13],[.56,.72,.12]];for(const[l,c,d]of t){const u=new al;u.absarc(l,c,d,0,Math.PI*2,!0),e.holes.push(u)}const n=new Dl(e,{depth:.82,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.07,bevelThickness:.07,curveSegments:36});n.center();const s=new q(n,it(15906107,{map:U_(),roughness:.58,metalness:.02}));s.castShadow=!0,s.receiveShadow=!0;const r=it(13206556,{roughness:.85});for(const l of[-.42,.42]){const c=new q(new On(1.04,.065,10,48),r);c.position.z=l,c.castShadow=!0,s.add(c)}const a=new q(new Et(1.06-.01,1.06-.01,.8,48,1,!0),it(14257186,{roughness:.82,side:_t}));a.rotation.x=Math.PI/2,a.castShadow=!0,s.add(a);const o=it(11037202,{roughness:1,side:_t});for(const[l,c,d]of t){const u=new q(new On(d,.028,8,20),o);u.position.set(l,c,.43),s.add(u)}return s}function Yv(){const i=new Ze,e=it(3351579,{roughness:.92}),t=new q(new St(.1,14,10),e);t.scale.set(1.5,.62,.7),t.position.set(0,-.01,.02),t.castShadow=!0,i.add(t);for(const n of[-1,1]){const s=new hu([new D(n*.06,.01,.02),new D(n*.2,-.03,.05),new D(n*.36,.02,.06),new D(n*.49,.14,.05),new D(n*.52,.25,.02),new D(n*.44,.31,0)]),r=new q(new Ul(s,26,.052,9,!1),e);r.castShadow=!0,i.add(r);const a=new q(new St(.05,10,8),e);a.position.set(n*.44,.31,0),i.add(a)}return i}function Pd(i){const e=new Ze,t=it(3811871,{roughness:.95}),n=new q(new ba(.038,.2,4,10),t);return n.rotation.z=i*.34-.18,n.castShadow=!0,e.add(n),e}function $v(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=16;for(let a=0;a<128;a+=t)for(let o=0;o<128;o+=t)e.fillStyle=(o/t+a/t)%2?"#d9534f":"#ead9b8",e.fillRect(o,a,t,t);const n=new pi(i);n.colorSpace=Dt;const s=new Ze,r=new q(new Lt(.44,.34),new Qe({map:n,side:_t,roughness:.95}));return r.castShadow=!0,s.add(r),s.visible=!1,s}function qv(i){const e=new Ze,t=it(15721414,{roughness:.7}),n=it(2439994,{roughness:.8});e.add(xt(.28,.3,.17,t,0,0,0)),e.add(xt(.3,.1,.19,n,0,-.18,0)),e.add(xt(.08,.32,.09,t,-i*.06,.26,.03));for(let s=0;s<3;s++)e.add(xt(.07,.17-s*.02,.08,t,i*(.04+s*.06),.16-s*.02,.02));return e}function Ld(i,e,t=null){const n=new Ze;n.add(xt(.56,.18,.18,e,i*.28,0,0));const s=xt(.09,.2,.2,it(15984592),i*.56,0,0);n.add(s);const r=qv(i);return r.position.set(i*.72,-.02,.06),n.add(r),t&&(t.position.set(i*.72,-.05,.22),n.add(t)),{arm:n,glove:r}}function Kv(){const i=new Ze,e=it(2964042,{map:aa(),roughness:.75}),t=it(15721414,{roughness:.85}),n=it(12597547,{roughness:.5}),s=it(13214537,{metalness:.65,roughness:.3});i.add(xt(1.62,.62,.1,e,0,-.12,.5));const r=new q(new gn(.32,.52,3),t);r.rotation.x=Math.PI,r.position.set(0,.04,.56),i.add(r);for(const c of[-1,1]){const d=xt(.28,.46,.06,e,c*.28,.02,.57);d.rotation.z=c*.32,i.add(d),i.add(xt(.2,.06,.16,s,c*.78,.16,.24));const u=new q(new Et(.04,.04,.025,10),s);u.rotation.x=Math.PI/2,u.position.set(c*.52,-.2,.57),i.add(u)}i.add(xt(.16,.11,.07,n,0,.11,.6)),i.add(xt(.15,.2,.05,n,0,-.02,.6));const a=xt(.22,.26,.05,n,0,-.23,.6);i.add(a);const o=new q(new gn(.155,.12,4),n);o.rotation.x=Math.PI,o.rotation.y=Math.PI/4,o.position.set(0,-.42,.6),i.add(o),i.add(xt(.26,.035,.06,s,0,-.2,.63));const l=xt(.34,.15,.04,new Qe({map:Rs("BOSS","THE BARON","#f4cd68","#253b3a")}),-.55,-.04,.59);return i.add(l),i}function Jv(){const i=new Ze,e=it(15721414),t=it(14252652),n=new q(new Et(.44,.4,.22,20),e);n.position.y=.11,n.castShadow=!0,i.add(n);const s=new q(new Et(.52,.52,.04,22),t);return s.castShadow=!0,i.add(s),i}function Zv(){const i=new Ze,e=it(2828851,{roughness:.85}),t=new q(new St(.4,20,14,0,Math.PI*2,0,Math.PI/2),e);t.scale.y=1.15,t.position.y=.04,t.castShadow=!0,i.add(t);const n=new q(new Et(.54,.54,.05,24),e);n.castShadow=!0,i.add(n);const s=new q(new Et(.1,.1,.06,8),it(15906107,{metalness:.4}));return s.rotation.x=Math.PI/2,s.position.set(0,.2,.37),i.add(s),i}function Qv(){const i=new Ze;i.add(xt(.52,.1,.1,it(2439994),0,0,0));const e=new q(new Et(.11,.11,.12,14),it(16043368,{emissive:16043368,emissiveIntensity:.6}));return e.rotation.x=Math.PI/2,e.position.set(0,0,.08),i.add(e),i}function jv(){const i=new Ze,e=it(16043368,{metalness:.6,roughness:.3}),t=new q(new Et(.36,.38,.1,16),e);i.add(t);for(let n=0;n<3;n++){const s=new q(new gn(.16,.3,4),it(15906107));s.position.set((n-1)*.22,.18,0),s.rotation.y=Math.PI/4,i.add(s)}return i}function eS(){const i=new Ze;return i.add(xt(.34,.44,.04,it(10185534),0,0,0)),i.add(xt(.28,.36,.02,it(16183778),0,0,.03)),i.add(xt(.12,.05,.05,it(13214537,{metalness:.6}),0,.2,.04)),i}function tS(){const i=new Ze,e=new q(new Et(.025,.025,1.3,10),it(3811352));e.position.y=-.55,i.add(e);const t=new q(new St(.075,14,10),it(16043368,{metalness:.7,roughness:.25}));return t.position.y=.1,i.add(t),i}function nS(i,e){const t=new Ze;t.position.copy(e),i.add(t);const n=it(2964042,{map:aa()}),s=it(1909284,{roughness:.35,metalness:.15});for(const ie of[-.36,.36]){t.add(xt(.28,.52,.28,n,ie,.28,0));const he=xt(.34,.14,.48,s,ie,.07,.09);t.add(he)}const r=new Ze;r.position.set(0,1.48,0),t.add(r);const a=Xv();a.scale.setScalar(1.02),r.add(a);const o=new Ze;o.position.set(0,.3,.5),r.add(o);const l=it(16579055),c=it(1780266),d=[];for(const ie of[-.24,.24]){const he=new Ze;he.position.set(ie,.18,0);const Ie=new q(new St(.13,16,12),l);Ie.scale.set(1,1.15,.45),he.add(Ie);const Xe=new q(new St(.055,12,10),c);Xe.position.set(0,0,.055),he.add(Xe),o.add(he),d.push({eye:he,pupil:Xe})}const u=Pd(-1),h=Pd(1);u.position.set(-.25,.38,.035),h.position.set(.25,.38,.035),o.add(u,h);const p=Yv();p.position.set(0,-.02,.05),p.scale.setScalar(1.22),o.add(p);const x=[];for(let ie=0;ie<6;ie++){const he=new q(new St(.045,8,6),it(16043368,{roughness:.25,emissive:15246636,emissiveIntensity:.25}));he.position.set(-.62+ie%3*.62,.14+Math.floor(ie/3)*.28,.42),he.visible=!1,he.userData.phase=ie*.7,o.add(he),x.push(he)}const _=xt(.14,.03,.03,c,0,-.16,.02);o.add(_);const g=it(13214537,{metalness:.65,roughness:.3}),m=new Ze;m.position.set(0,-.6,.58),r.add(m),m.add(xt(.64,.34,.14,g,0,0,0));const v=new Qe({map:Rs("BARON","AGED CHEDDAR","#19372e","#c9a349"),roughness:.4});m.add(xt(.52,.24,.03,v,0,0,.08));for(let ie=0;ie<3;ie++){const he=new q(new Et(.045,.045,.03,12),g);he.rotation.x=Math.PI/2,he.position.set(.44,.15-ie*.22,.42),r.add(he)}const y=[],M=[];let T,E;const f=[{sleeve:it(2964042,{map:aa()}),vest:it(15721414,{roughness:.85})},{sleeve:it(2964042),vest:it(15105570,{roughness:.6})},{sleeve:it(7021620,{roughness:.6}),vest:it(2964042,{map:aa()})},{sleeve:it(6171256,{roughness:.5}),vest:it(16043368,{metalness:.4,roughness:.35})}];for(let ie=0;ie<4;ie++){const he=new Ze;he.visible=ie===0,r.add(he),y.push(he);const Ie=f[ie];if(ie===0){he.add(Kv());const K=Jv();K.position.set(.36,1.06,-.05),K.rotation.z=-.16,he.add(K)}else if(ie===1){he.add(xt(1.26,.88,.07,Ie.vest,0,-.34,.5)),he.add(xt(1.28,.1,.08,it(15265004,{metalness:.3}),0,-.18,.52)),he.add(xt(1.28,.1,.08,it(15265004,{metalness:.3}),0,-.58,.52));const K=Qv();K.position.set(0,.82,.42),he.add(K)}else if(ie===2){he.add(xt(1.28,.96,.08,Ie.vest,0,-.3,.49)),he.add(xt(.2,.6,.09,it(7021620),-.72,-.42,.16)),he.add(xt(.2,.6,.09,it(7021620),.72,-.42,.16)),he.add(xt(.16,.26,.06,it(15984592),0,-.24,.53));const K=Zv();K.position.set(.36,.94,-.04),K.rotation.z=-.12,he.add(K);const fe=new q(new On(.15,.022,10,24),g);fe.position.set(.24,.34,.54),he.add(fe)}else{he.add(xt(1.34,1.02,.08,Ie.vest,0,-.28,.49));const K=xt(.18,1.1,.1,it(9260467),0,-.26,.54);K.rotation.z=.52,he.add(K);for(const me of[-.72,.72])he.add(xt(.3,.12,.3,g,me,.55,0));const fe=jv();fe.position.set(0,1.02,0),he.add(fe);const ue=new q(new On(.28,.015,8,24,Math.PI),g);ue.position.set(.3,-.3,.56),ue.rotation.z=-.3,he.add(ue)}const Xe=ie===1?eS():ie===2?tS():null;T=Ld(-1,Ie.sleeve,Xe),E=Ld(1,Ie.sleeve,null),T.arm.position.set(-.94,-.06,.12),E.arm.position.set(.94,-.06,.12);const je=$v();je.position.set(-.72,-.16,.18),je.rotation.x=-.35,T.arm.add(je),he.add(T.arm,E.arm),M.push({leftArm:T,rightArm:E,towel:je})}let S=0,R=0,A=0,I=-1,k=0,N="idle",G=0,O=!1,H=()=>{};function z(ie){H=ie}function V(ie){k=(ie%y.length+y.length)%y.length,y.forEach((he,Ie)=>{he.visible=Ie===k})}function F(){let ie=Math.floor(Math.random()*So.length);ie===I&&(ie=(ie+1)%So.length),I=ie,H(So[ie]),A=2.4,R=1.4}function U(){S=.45}function ee(ie){O=!!ie,O&&N!=="clap"&&N!=="angry"&&(N="impatient",G=0)}function se(ie){return ie[Math.floor(Math.random()*ie.length)]}function Ne(){N="clap",G=0,O=!1,H(se(Vv)),A=2.2,R=1.4}function J(){N="angry",G=0,O=!1,H(se(Wv)),A=2.4}function ge(){N="celebrate",G=0,O=!1,H(se(["MATCH! Mind the rind!","Exactly the price I had in mind.","A deal beautifully aged."])),A=2,R=1.2}function De(ie){const he=ie==="vice"||ie==="action";r.scale.setScalar(he?1.05:1),d.forEach(Ie=>Ie.pupil.scale.setScalar(he?1.35:1))}function Ve(ie){const he=((ie??k)%4+4)%4;return([.95,.82,.68,.55][he]??.95)+Math.random()*.32}function _e(ie,he,Ie){G+=ie,r.position.y=1.48+Math.sin(he*1.7)*.045+Math.sin(he*.45)*.02,r.rotation.y=Math.sin(he*.55)*.1,r.rotation.z=Math.sin(he*.38+1.2)*.045,r.rotation.x=Math.sin(he*.31)*.02;const Xe=N==="angry"?Math.max(0,1-G/1.6):0,je=N==="clap"?Math.max(0,1-G/1.1):0,K=N==="celebrate"?Math.max(0,1-G/1.2):0,fe=O?.2:Xe?-.24:0;u.rotation.z=-.18+fe+Math.sin(he*.9)*.02,h.rotation.z=.34-fe+Math.sin(he*.8+1)*.02;for(const me of M){const de=me.leftArm.arm,We=me.rightArm.arm;if(de.rotation.set(Math.sin(he*.9)*.05,Math.sin(he*.6)*.06,Math.sin(he*1.4)*.1),We.rotation.set(Math.sin(he*1.25+1)*.07,Math.sin(he*.8+2)*.05,Math.sin(he*1.05+.5)*.06),de.position.set(-.94,-.06,.12),We.position.set(.94,-.06,.12),me.leftArm.glove.rotation.z=Math.sin(he*2.1)*.12,me.rightArm.glove.rotation.x=Math.sin(he*1.7+1)*.1,me.towel&&(me.towel.visible=Xe>0),O&&(de.rotation.x-=.28,de.rotation.z+=Math.sin(he*7)*.12,We.rotation.z-=.2,We.rotation.x+=Math.sin(he*9)*.08),je>0){const Fe=je*Math.abs(Math.sin(G*13));de.position.x=-.94+.46*je,We.position.x=.94-.46*je,de.rotation.y+=.85*je+Fe*.15,We.rotation.y-=.85*je+Fe*.15,de.rotation.z+=Fe*.25,We.rotation.z-=Fe*.25}K>0&&(We.rotation.x-=.9*K,de.rotation.y+=.6*K),Xe>0&&(de.rotation.x-=1*Xe,de.position.z+=.34*Xe,We.rotation.z-=.55*Xe)}const ue=M[k];if(S>0){S-=ie;const me=Math.max(0,S/.45);ue.rightArm.arm.rotation.x-=1.25*me,ue.rightArm.arm.position.z+=(1-me)*.55}x.forEach((me,de)=>{me.visible=O||Xe>0,me.visible&&(me.position.y=.14+Math.floor(de/3)*.28+Math.sin(he*3+me.userData.phase)*.03)}),R>0?(R-=ie,p.rotation.z=Math.sin(R*16)*.22*Math.min(1,R)):p.rotation.z*=.9,d.forEach((me,de)=>{me.pupil.position.x=Math.sin(he*(1+de*.2))*.025,me.pupil.position.y=Math.sin(he*.8+de)*.012,me.pupil.scale.lerp(new D(1,1,1),ie*4)}),r.scale.lerp(new D(1,1,1),ie*4),A>0&&(A-=ie),Ie&&A<=0&&Math.random()<ie*.05&&F()}return{root:t,onSay:z,setTier:V,taunt:F,slap:U,celebrate:ge,clap:Ne,angry:J,setImpatient:ee,reactToCall:De,reactionDelay:Ve,update:_e}}const iS={market:"./assets/audio/market_loop.ogg",upbeat:"./assets/audio/upbeat_loop.ogg",vice:"./assets/audio/vice_tension.ogg",vendor:"./assets/audio/vendor_sting.mp3",march:"./assets/audio/march.mp3",victories:"./assets/audio/victories.mp3"};function sS(){let i=null,e=!1,t=null;const n={};for(const[d,u]of Object.entries(iS)){const h=new Audio(u);h.loop=!0,h.volume=d==="market"?.28:.25,n[d]=h}function s(){if(!i){const d=window.AudioContext||window.webkitAudioContext;d&&(i=new d)}i&&i.state==="suspended"&&i.resume()}function r(d){if(e&&(s(),!(t===d&&n[d].paused===!1))){for(const[u,h]of Object.entries(n))u!==d&&(h.pause(),h.currentTime=0);t=d,n[d].play().catch(()=>{})}}function a(){for(const d of Object.values(n))d.pause();t=null}function o(){return e=!e,e?t&&n[t].play().catch(()=>{}):a(),e}function l(d,u,h="triangle",p=.12,x=0){if(!e&&p>0||(s(),!i))return;const _=i.createOscillator(),g=i.createGain();_.type=h,_.frequency.setValueAtTime(d,i.currentTime),x&&_.frequency.exponentialRampToValueAtTime(Math.max(40,d+x),i.currentTime+u),g.gain.setValueAtTime(p,i.currentTime),g.gain.exponentialRampToValueAtTime(.001,i.currentTime+u),_.connect(g),g.connect(i.destination),_.start(),_.stop(i.currentTime+u)}function c(d=.08,u=.16){if(s(),!i)return;const h=i.createBuffer(1,Math.floor(i.sampleRate*d),i.sampleRate),p=h.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=(Math.random()*2-1)*(1-g/p.length);const x=i.createBufferSource(),_=i.createGain();_.gain.value=u,x.buffer=h,x.connect(_),_.connect(i.destination),x.start()}return{play:r,stop:a,toggle:o,get enabled(){return e},sfx:{card:()=>{c(.06,.12),l(280,.07,"triangle",.07,-80)},slap:()=>{c(.12,.28),l(160,.12,"square",.09,-90)},match:()=>{l(523,.14,"triangle",.14),setTimeout(()=>l(784,.22,"triangle",.14),90)},win:()=>{[523,659,784,1046].forEach((d,u)=>setTimeout(()=>l(d,.24,"triangle",.13),u*85))},fail:()=>{l(220,.22,"sawtooth",.09,-90)},register:()=>{l(1046,.1,"sine",.12),setTimeout(()=>l(1318,.14,"sine",.1),70)},job:()=>{l(440,.1,"triangle",.12),setTimeout(()=>l(660,.16,"triangle",.12),70)},wheel:()=>{for(let d=0;d<6;d++)setTimeout(()=>l(360+d*55,.05,"square",.05),d*60)},jobStart:()=>{l(330,.09,"square",.07),setTimeout(()=>l(494,.14,"triangle",.09),85)},tension:()=>{l(880,.04,"square",.045)},taunt:()=>{l(196,.18,"sawtooth",.06,40)}}}}function rS(i,e){const r=new Et(.09,.09,.02,12),a=new Qe({color:16043368,metalness:.65,roughness:.28,emissive:7031301,emissiveIntensity:.25}),o=new vt(.09,.09,.012),l=new Qe({color:15261640,roughness:.7}),c=new ai(new vt(.22,.32,.012),new Qe({color:15984592,roughness:.6}),16);c.instanceMatrix.setUsage(mr),i.add(c);const d=new ai(r,a,48),u=new ai(o,l,64),h=new ai(new St(.075,8,6),new Ut({color:15261640,transparent:!0,opacity:.48,depthWrite:!1}),28);d.instanceMatrix.setUsage(mr),u.instanceMatrix.setUsage(mr),h.instanceMatrix.setUsage(mr),i.add(d,u,h);const p=[],x=[],_=[],g=[],m=new Wt,v=new rt;let y=0,M=0;const T=document.createElement("div");T.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;",document.getElementById("app").appendChild(T);function E(){return new D(.88,.94,.6).unproject(e)}function f(V,F=12,U=16043368){const ee=E();for(let se=0;se<F&&p.length<48;se++){const Ne=ee.clone().sub(V).multiplyScalar(.55+Math.random()*.35);Ne.x+=(Math.random()-.5)*3.2,Ne.y+=2.5+Math.random()*2.2,Ne.z+=(Math.random()-.5)*2,p.push({p:V.clone().add(new D((Math.random()-.5)*.5,.1,(Math.random()-.5)*.4)),v:Ne,life:0,max:.85+Math.random()*.3,spin:Math.random()*8,color:U})}}function S(V,F=4){for(let U=0;U<F&&_.length<16;U++)_.push({p:V.clone(),v:new D((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*2.5),life:0,max:1+Math.random()*.4,spin:(Math.random()-.5)*10})}function R(V,F=12){for(let U=0;U<F&&g.length<28;U++)g.push({p:V.clone().add(new D((Math.random()-.5)*.5,Math.random()*.08,(Math.random()-.5)*.3)),v:new D((Math.random()-.5)*.35,.6+Math.random()*.5,(Math.random()-.5)*.3),life:0,max:1.1+Math.random()*.5})}function A(V,F=28){const U=[16043368,14252652,4038347,8368233,9260467,15984592];for(let ee=0;ee<F&&x.length<64;ee++)x.push({p:V.clone().add(new D((Math.random()-.5)*3,2.6+Math.random(),(Math.random()-.5)*2)),v:new D((Math.random()-.5)*1.6,-.6-Math.random(),(Math.random()-.5)*1.2),life:0,max:2+Math.random(),spin:Math.random()*10,color:U[ee%U.length]})}const I=new Map,k=[];function N(V,F){const U=V+(F?"g":"b");if(I.has(U))return I.get(U);const ee=document.createElement("canvas");ee.width=512,ee.height=256;const se=ee.getContext("2d"),Ne=F?"#f4cd68":"#d97a6c",J="#253b3a";se.textAlign="center",se.textBaseline="middle",se.font='700 34px "Special Elite", monospace',se.fillStyle="#f6f0e0",se.fillText(F?"BALANCE +":"BALANCE −",256,52),se.font='900 132px "Bowlby One SC", "Trebuchet MS", sans-serif',se.lineWidth=14,se.lineJoin="round",se.strokeStyle=J,se.strokeText(V,256,148),se.fillStyle=Ne,se.fillText(V,256,148);const ge=new pi(ee);return ge.colorSpace=Dt,ge.minFilter=mn,ge.magFilter=kt,ge.anisotropy=16,ge.needsUpdate=!0,I.set(U,ge),ge}function G(V,F,U=!0){const ee=`${F>=0?"+":"−"}${Math.abs(F)}`,se=new ru({map:N(ee,U),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ne=new bf(se);Ne.scale.set(2,1,1),Ne.position.copy(V).add(new D(1.6,1.25,.4)),Ne.renderOrder=30,i.add(Ne),k.push({sprite:Ne,life:0,max:1.6,baseY:Ne.position.y,drift:(Math.random()-.5)*.5})}function O(V="rgba(244,205,104,.32)"){T.style.background=V,T.style.opacity="1",setTimeout(()=>{T.style.opacity="0"},90)}function H(V=.08){y=Math.max(y,V),M=.28}function z(V){for(let F=p.length-1;F>=0;F--){const U=p[F];if(U.life+=V,U.v.y-=9*V,U.p.addScaledVector(U.v,V),U.life>=U.max){p.splice(F,1);continue}}for(let F=0;F<48;F++)if(F<p.length){const U=p[F];m.position.copy(U.p),m.rotation.set(Math.PI/2+U.spin*U.life,U.spin*U.life*.6,0),m.scale.setScalar(1),m.updateMatrix(),d.setMatrixAt(F,m.matrix),v.setHex(U.color),d.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),d.setMatrixAt(F,m.matrix);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);for(let F=_.length-1;F>=0;F--){const U=_[F];U.life+=V,U.v.y-=7*V,U.p.addScaledVector(U.v,V),U.life>=U.max&&_.splice(F,1)}for(let F=0;F<16;F++){if(F<_.length){const U=_[F];m.position.copy(U.p),m.rotation.set(.2,U.spin*U.life,U.spin*U.life*.4),m.scale.setScalar(1)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),c.setMatrixAt(F,m.matrix)}c.instanceMatrix.needsUpdate=!0;for(let F=x.length-1;F>=0;F--){const U=x[F];U.life+=V,U.v.y-=2.2*V,U.p.addScaledVector(U.v,V),U.life>=U.max&&x.splice(F,1)}for(let F=0;F<64;F++)if(F<x.length){const U=x[F];m.position.copy(U.p),m.rotation.set(U.spin*U.life,U.spin*U.life,0),m.scale.setScalar(1),m.updateMatrix(),u.setMatrixAt(F,m.matrix),v.setHex(U.color),u.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),u.setMatrixAt(F,m.matrix);u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);for(let F=g.length-1;F>=0;F--){const U=g[F];U.life+=V,U.v.y-=.12*V,U.p.addScaledVector(U.v,V),U.life>=U.max&&g.splice(F,1)}for(let F=0;F<28;F++){if(F<g.length){const U=g[F],ee=U.life/U.max,se=(.45+ee*1.5)*(ee>.72?Math.max(0,(1-ee)/.28):1);m.position.copy(U.p),m.rotation.set(0,U.life*.8,0),m.scale.setScalar(se)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),h.setMatrixAt(F,m.matrix)}h.instanceMatrix.needsUpdate=!0;for(let F=k.length-1;F>=0;F--){const U=k[F];U.life+=V;const ee=U.life/U.max;if(ee>=1){i.remove(U.sprite),U.sprite.material.dispose(),k.splice(F,1);continue}U.sprite.position.y=U.baseY+ee*.9,U.sprite.position.x+=U.drift*V;const se=ee<.18?.6+ee/.18*.55:1.15-(ee-.18)*.12;U.sprite.scale.set(2*se,1*se,1),U.sprite.material.opacity=ee>.6?Math.max(0,(1-ee)/.4):1}y>0&&(y-=V/M*y,y<.002&&(y=0),e.position.x+=(Math.random()-.5)*y,e.position.y+=(Math.random()-.5)*y)}return{spawnCoins:f,spawnCards:S,spawnConfetti:A,spawnSteam:R,spawnRewardNumber:G,flash:O,shakeScreen:H,update:z}}const Qu="vv_meta_v1",aS=[["fortune","FORTUNE","FORTUNE cards",15,16043368],["vice","VICE","VICE cards",25,9260467],["badbreak","BAD BREAK","BAD BREAK cards",15,13222596],["lifestyle","LIFESTYLE","LIFESTYLE cards",53,14252652],["action","WILD","WILD cards",10,4038347]],oS=[["SHOP SIGN",120],["DISPLAY CASE",180],["COOLER",260],["CHECKOUT",380],["REGISTER",520]],lS=["Neighborhood Grocery","Discount Market","Corner Bodega","Farmers Market","Butcher Shop","Fishmonger","Cheese Shop","Health Co-op","Asian Grocery","Gas-Station Convenience","Pastel Ice Cream","Gelateria","Bubble Tea Parlour","Cookie Store","Cake Boutique","Macaron Shop","Donut Shop","Chocolate Shop","Crystal & Reiki","Apothecary","Bath & Body","Fragrance Counter","Yoga Studio Shop","Tea Shop","Barbershop","Bookstore","Vinyl Shop","Comics","Toy Store","Art Supply","Fabric & Craft","Hardware","Flower Shop","Pet Store","Post Office","Bank Branch","Laundromat","Pharmacy","Museum Gift Shop","Airport Kiosk","Taco Truck","Juice Van","Coffee Cart","Night Market","Street Bazaar","Stadium Concession","Holiday Pop-Up","Flea Market"];function cS(){try{return JSON.parse(localStorage.getItem(Qu))||{}}catch{return{}}}function Jr(i){try{localStorage.setItem(Qu,JSON.stringify(i))}catch{}}function dS({scene:i,market:e,game:t,audio:n,onTierPick:s}){const r=Object.assign({album:{},maxTier:0,landmarks:[0,0,0,0,0],lastSpin:"",rolls:0,spent:0},cS()),a=document.createElement("div");a.className="meta-panel hidden",a.innerHTML=`
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`,document.getElementById("app").appendChild(a);function o(){r.landmarks.forEach((x,_)=>{for(let g=0;g<Math.min(x,6);g++)e.boardLoop.houseFor(_,g)}),e.setLandmarkLevels(r.landmarks)}function l(){const x=document.getElementById("meta-body");x.innerHTML=aS.map(([_,g,m,v,y])=>{const M=Math.min(v,r.album[_]||0),T=Math.round(M/v*100),E=Array.from({length:Math.min(9,v)},(f,S)=>`<span class="slot ${S<Math.round(M/v*9)?"filled":""}" style="--c:#${y.toString(16).padStart(6,"0")}"></span>`).join("");return`<div class="set-row"><div class="set-title">${g} <small>${m}</small></div>
        <div class="slots">${E}</div><div class="set-prog">${M} / ${v} · ${T}%</div></div>`}).join("")+'<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>'}function c(){const x=document.getElementById("meta-body");x.innerHTML=`<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${lS.map((_,g)=>{const m=[0,1,2,3,10,14,18,40,41,25].includes(g),v=m&&g<=r.maxTier;return`<div class="shop-cell ${v?"open":""}" ${v?`data-shop="${g}"`:""}>
          <b>${g+1}. ${_}</b><small>${v?"PLAYABLE":m?"LOCKED":"SPEC ONLY"}</small></div>`}).join("")}</div>`,x.querySelectorAll("[data-shop]").forEach(_=>_.addEventListener("click",()=>{const g=+_.dataset.shop,m=[0,1,2,3,4,6,5,7,8,9][g]??0;s(m),a.classList.add("hidden")}))}function d(){const x=document.getElementById("meta-body"),_=Math.max(0,t.state.score.player);x.innerHTML=oS.map(([g,m],v)=>{const y=r.landmarks[v],M=m*(y+1);return`<div class="set-row"><div class="set-title">${g} <small>Lv ${y}/6</small></div>
        <div class="set-prog">${"■".repeat(y)}${"□".repeat(6-y)}</div>
        <button class="buy-land" data-i="${v}" data-price="${M}" ${_<M||y>=6?"disabled":""}>UPGRADE · ${M} pts</button></div>`}).join("")+`<p class="meta-note">Balance: ${_} pts · each upgrade drops a house on the table.</p>`,x.querySelectorAll(".buy-land").forEach(g=>g.addEventListener("click",()=>{const m=+g.dataset.i,v=+g.dataset.price;r.landmarks[m]>=6||(t.spendPoints(v),r.landmarks[m]++,r.spent+=v,Jr(r),o(),d(),n.sfx.register())}))}function u(){const x=document.getElementById("meta-body"),_=new Date().toISOString().slice(0,10),g=r.lastSpin!==_;x.innerHTML=`<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${g?"One free spin per day.":"Come back tomorrow for another spin."}</p>
      <button id="spin-btn" ${g?"":"disabled"}>SPIN</button>
      <div id="wheel-result">${r.lastResult||""}</div></div>`;const m=document.getElementById("spin-btn");m&&m.addEventListener("click",()=>{r.lastSpin=_;const v=["SHIELD +1","BONUS SLAM +1","DRAW 3 CARDS","+25 BALANCE","ROLLS +5"],y=v[Math.floor(Math.random()*v.length)];r.lastResult="YOU WON: "+y,y.startsWith("SHIELD")?t.reward("shield"):y.startsWith("BONUS")?t.reward("bonus"):y.startsWith("DRAW")?t.reward("draw"):y.startsWith("+25")?t.reward("points"):r.rolls+=5,Jr(r),n.sfx.wheel(),u()})}const h={album:l,map:c,upgrades:d,wheel:u};a.querySelectorAll(".meta-tab").forEach(x=>x.addEventListener("click",()=>{a.querySelectorAll(".meta-tab").forEach(_=>_.classList.remove("active")),x.classList.add("active"),h[x.dataset.tab]()})),a.querySelector("#meta-close").addEventListener("click",()=>a.classList.add("hidden"));const p=document.createElement("button");return p.className="btn meta-open",p.textContent="🏆 TYCOON FILES",p.addEventListener("click",()=>{a.classList.toggle("hidden"),h[a.querySelector(".meta-tab.active").dataset.tab]()}),document.querySelector("#left").appendChild(p),o(),{onCardWon(x){r.album[x.type]=(r.album[x.type]||0)+1,Jr(r)},onTierComplete(x){r.maxTier=Math.max(r.maxTier,x),Jr(r)},refresh(){a.classList.contains("hidden")||h[a.querySelector(".meta-tab.active").dataset.tab]()},panel:a}}const Zr=["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"];function Id(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function uS({decks:i,market:e,physics:t,banker:n,audio:s,ui:r,vfx:a}){let o=i.master,l=[],c=[];const d={player:[],banker:[]},u=[],h=[],p=new vt(.62,.014,.93),x={player:0,banker:0},_={player:0,banker:0},g={player:0,banker:0};let m=0,v=0,y="player",M="idle",T=!1,E=0,f=null,S=null,R=0,A=0,I=0,k=null,N=0,G=null,O="",H="hand";const z={player:0,banker:0,laps:3,steps:15},V=i.callCycle;function F(){return V[v%V.length]}function U(re){r.log(re)}function ee(re,P=!1){r.banner(re,P)}function se(){r.stats({deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,score:x.player,bankerScore:x.banker,shield:R,bonusSlam:A,tier:m,mode:H,race:{...z},tableInfo:{lastPlay:G,pile:u.length,pilePoints:u.reduce((re,P)=>re+(P.points||0),0),score:x.player,bankerScore:x.banker},why:O}),r.hand(d.player),r.call(F()),r.slapHot(!!f),r.job(S)}function Ne(re=!1){for(l=Id(o.map(P=>({...P}))),d.player=[],d.banker=[],c=[],u.length=0;h.length;){const P=h.pop();P.parent?.remove(P),P.material?.dispose()}re&&(x.player=x.banker=0,_.player=_.banker=0,g.player=g.banker=0),v=0,y="player",M="choose",f=null,S=null,R=0,A=0,I=0,k=null,G=null,O=`Tier ${m+1} begins. Call starts with ${F().toUpperCase()} — slap a matching card.`;for(let P=0;P<5;P++)d.player.push(l.pop()),d.banker.push(l.pop());H==="racer"?(z.player=0,z.banker=0,e.boardLoop.setRaceMode(!0),e.boardLoop.setRacePositions(0,0)):e.boardLoop.setRaceMode(!1),e.resetProps(),e.setJobActive(null),n.setTier(m),s.play(Zr[m%Zr.length]),ee("Your turn — slap a card down!"),U(`Tier ${m+1} begins. Call starts with ${F().toUpperCase()}.`),n.taunt(),se()}function J(){T=!0,Ne(!0)}function ge(re){o=re==="deck1"?i.deck1:i.master,Ne(!0),r.log(`Deck switched to ${o.length} cards.`)}function De(re){m=Math.max(0,Math.min(9,re)),e.setTier(m),n.setTier(m),Ne(!1)}function Ve(re,P){const Ke=Vu(re),Ce=new Qe({map:Ke,roughness:.6,side:_t}),Le=new q(p,Ce);Le.userData.isCard=!0,Le.castShadow=!0;const te=P==="player"?new D(0,1.15,2.2):new D(0,1.6,-1.9);return Le.position.copy(te),e.root.parent.add(Le),h.push(Le),t.addCardBody(Le,te),Le}function _e(re,P=1){for(let Ke=0;Ke<P;Ke++){if(!l.length){if(!c.length)break;l=Id(c.splice(0))}const Ce=l.pop();Ce&&d[re].push(Ce)}}const ie=[["stock","bag","sample"],["sort","scan","conveyor"],["deliver","tips","flyers"],["weigh","balance","jackpot"],["scoop","toppings","counter"],["chakra","candles","tarot"],["decorate","case","box"],["taco","salsa","order"],["blend","fruit","cups"],["shelve","display","stamp"]],he=[3,4,4,3,3,4,3,3,4,3];function Ie(){if(S||(I++,I<he[m]))return;I=0;const re=ie[m][Math.floor(Math.random()*3)],P=Math.random()<.55?"shield":"bonus";e.resetProps(),e.setJobActive(re),S={station:re,reward:P,until:performance.now()+12e3,done:0};const Ke=e.jobLabel(re);U(`JOB: ${Ke} → +${P==="shield"?"Shield":"Bonus Slam"}`),ee(`JOB! ${Ke}`,!1),s.sfx.jobStart(),se()}function Xe(re){return!S||S.station!==re.station||re.done?!1:(e.completeProp(re),t.placeProp(re),s.sfx.job(),S.done++,S.done>=3&&(S.reward==="shield"?(R++,U("Job complete! +1 Shield (cancels next penalty draw).")):(A++,U("Job complete! +1 Bonus Slam (auto-wins next match).")),O=S.reward==="shield"?"Job complete! +1 Shield — cancels your next penalty draw.":"Job complete! +1 Bonus Slam — auto-wins your next match.",ee(S.reward==="shield"?"SHIELD EARNED!":"BONUS SLAM EARNED!",!0),s.sfx.register(),e.setJobActive(null),e.celebrateJob(),a.spawnSteam(e.heroPos,14),a.spawnConfetti(new D(0,1.4,0),24),a.flash("rgba(127,176,105,.24)"),r.pulse(),S=null),se(),!0)}function je(re,P){const Ke=P==="player"?"banker":"player",Ce=(re.text||"").toLowerCase();if(Ce.includes("swap lives"))[d[P],d[Ke]]=[d[Ke],d[P]],U(`WILD · SWAP LIVES! ${P==="player"?"You":"The Banker"} swapped entire hands.`),ee("SWAP LIVES!",!0);else if(Ce.includes("fortune hijack")){const Le=d[Ke].findIndex(te=>te.type==="fortune");if(Le>=0){const[te]=d[Ke].splice(Le,1);d[P].push(te),U(`WILD · FORTUNE HIJACK! Stole "${te.text}".`)}else U("WILD · FORTUNE HIJACK! No fortune to steal.");ee("FORTUNE HIJACK!",!0)}else if(Ce.includes("pass misfortune")){const Le=d[P].findIndex(te=>te.type==="vice"||te.type==="badbreak");if(Le>=0){const[te]=d[P].splice(Le,1);d[Ke].push(te),U(`WILD · PASS MISFORTUNE! Passed "${te.text}".`)}else U("WILD · PASS MISFORTUNE! Nothing to pass.");ee("PASS MISFORTUNE!",!0)}else if(Ce.includes("bury the past")){const Le=d[P].findIndex(te=>te.type==="vice");if(Le>=0){const[te]=d[P].splice(Le,1);te.points=Math.abs(te.points),te.type="fortune",te.text="Virtue Restored: "+te.text,l.unshift(te),U("WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.")}else U("WILD · BURY THE PAST! No vice to bury.");ee("BURY THE PAST!",!0)}else if(Ce.includes("virtue signal")){const Le=d[P].findIndex(te=>te.type==="vice");if(Le>=0){const te=d[P][Le];te.type="fortune",te.points=Math.abs(te.points),te.text="Virtue Signal: "+te.text,U("WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue."),ee("VICE → VIRTUE!",!0)}else U("WILD · VIRTUE SIGNAL! No vice to flip.")}else U(`WILD · ${re.text}!`),ee("WILD CARD!",!0);s.sfx.wheel()}function K(re,P="player"){if(!T||M==="tierEnd"||y!==P||M==="slapWindow")return!1;const Ke=d[P],Ce=Ke.findIndex(b=>b.id===re);if(Ce<0)return!1;const[Le]=Ke.splice(Ce,1);u.push(Le),Ve(Le,P),s.sfx.card(),n.reactToCall(Le.type);const te=F(),wt=Le.type==="action",Ue=Le.type===te||wt,$e=P==="player"?"You":"The Banker",C=Le.points>=0?`+${Le.points}`:`${Le.points}`;return G={who:P,card:Le},r.focusPulse?.(),O=Ue?`${$e} played ${Le.type.toUpperCase()} ${C} — matches ${te.toUpperCase()}! Slam the pile to take ${u.length} cards.`:`${$e} played ${Le.type.toUpperCase()} ${C} — no match for ${te.toUpperCase()}. Call rotates.`,U(`${$e} slap "${Le.text}" (${Le.points>=0?"+":""}${Le.points}) · called ${te.toUpperCase()}`),wt&&je(Le,P),Ue?(M="slapWindow",f={until:performance.now()+1350,bankerAt:performance.now()+n.reactionDelay(m),card:Le,actor:P},n.setImpatient(!0),ee(wt?"WILD! SLAM THE PILE!":"MATCH! SLAM THE PILE!",!0),s.sfx.match(),s.play(Zr[(m+1)%Zr.length])):(v=(v+1)%V.length,y=P==="player"?"banker":"player",ee(P==="player"?"No match — Banker’s turn":"No match — your turn!"),Ie(),de(P)),se(),!0}function fe(re){f=null,M="choose";const P=u.splice(0);for(const Ue of h)Ue.parent?.remove(Ue),Ue.material?.dispose();h.length=0;const Ke=re==="player"?"banker":"player";let Ce=0,Le=0;for(const Ue of P)Ce+=Ue.points||0,Ue.points<0&&Le++,c.push(Ue);G=null;const te=Ce>=0?"+":"";O=re==="player"?`You won ${P.length} cards (${te}${Ce} pts) → ${te}${Ce} added to YOUR BALANCE. Banker draws ${P.length>4?2:1}.`:`Banker won ${P.length} cards (${te}${Ce} pts) → ${te}${Ce} added to BANKER BALANCE. You draw ${P.length>4?2:1}.`,R>0&&Ke==="player"&&(O+=" Shield blocked the draw!"),x[re]+=Ce,_[re]+=Le,g[re]+=1,re==="player"&&P.forEach(Ue=>r.onCardWon?.(Ue));let wt=P.length>4?2:1;if(R>0&&Ke==="player"&&(R--,wt=0,U("Shield blocked the penalty draw!")),_e(Ke,wt),s.sfx.slap(),s.sfx.win(),t.slapPile(),a.spawnCoins(e.pilePos,Math.min(20,8+P.length),re==="player"?16043368:13214537),a.spawnCards(e.pilePos,3),a.spawnRewardNumber(e.pilePos,Ce,re==="player"),a.flash(re==="player"?"rgba(244,205,104,.32)":"rgba(141,77,179,.28)"),a.shakeScreen(re==="player"?.07:.045),r.pulse(),n.setImpatient(!1),H==="racer"){const Ue=P.some($e=>$e.type==="action")?2:1;if(z[re]=Math.min(z.steps,z[re]+Ue),e.boardLoop.setRacePositions(z.player,z.banker),U(`RACE: ${re==="player"?"You":"The Banker"} advance ${Ue} — ${z.player}/${z.steps} to ${z.banker}/${z.steps}.`),z.player>=z.steps||z.banker>=z.steps){me(z.player>=z.steps,"RACE FINISH");return}}re==="player"?(n.clap(),ee(`YOU WIN THE PILE! +${Ce} pts`,!0),U(`You won ${P.length} cards (${Ce>=0?"+":""}${Ce} pts).`)):(n.celebrate(),ee(`BANKER WINS THE PILE! ${Ce} pts`,!0),U(`The Banker won ${P.length} cards (${Ce} pts).`)),v=(v+1)%V.length,y=re,Ie(),de(re),se()}function ue(re="player"){return!f||M!=="slapWindow"?!1:re==="player"&&A>0?(A--,U("Bonus Slam used — instant pile victory!"),fe("player"),!0):(fe(re),!0)}function me(re,P="LIFE BALANCE"){M="tierEnd";const Ke=x.player,Ce=x.banker;k=re?"player":"banker",r.onTierComplete?.(m),ee(re?`${P}! YOU WIN!`:`THE BANKER WINS — ${P}`,!0),s.sfx.win(),a.spawnConfetti(new D(0,2,0),56),a.flash("rgba(244,205,104,.4)"),a.shakeScreen(.1),r.pulse(),r.tierEnd({tier:m,winner:k,playerScore:Ke,bankerScore:Ce,playerNeg:_.player,bankerNeg:_.banker,hasNext:m<9,reason:P})}function de(re){if(H!=="racer"&&!(d[re].length>0)&&(_e(re,Math.min(5,l.length)),d[re].length===0)){const P=x.player>x.banker||x.player===x.banker&&_.player<=_.banker;me(P)}}function We(re,P){if(!(!T||M==="tierEnd")){if(S&&P>S.until&&(e.setJobActive(null),U("Job expired — the market moves on."),S=null),f){if(f.until-P<420&&P-N>140&&(N=P,s.sfx.tension()),P>=f.bankerAt){n.slap(),ue("banker");return}if(P>=f.until){const Ke=f.actor;n.setImpatient(!1),n.angry(),s.sfx.fail(),ee("Too slow! Both players draw."),U("Nobody slammed — both draw 1."),_e("player",1),_e("banker",1),f=null,M="choose",v=(v+1)%V.length,y=Ke==="banker"?"player":"banker",se()}return}if(y==="banker"&&M==="choose"){if(E-=re,E<=0){E=1.15+Math.random()*.45;const Ke=F();let Ce=d.banker.find(Le=>Le.type===Ke)||d.banker.find(Le=>Le.type==="action");(!Ce||Math.random()<.35)&&(Ce=d.banker[Math.floor(Math.random()*d.banker.length)]),Ce?K(Ce.id,"banker"):(y="player",se())}}else y==="player"&&(E=1.15+Math.random()*.45)}}function Fe(re){x.player=Math.max(0,x.player-re),se()}function ot(re){re==="shield"?R++:re==="bonus"?A++:re==="draw"?_e("player",3):re==="points"&&(x.player+=25),se()}function ut(re){const P=re||ie[m][0],Ke="shield";e.resetProps(),e.setJobActive(P),S={station:P,reward:Ke,until:performance.now()+12e3,done:0},U(`JOB: ${e.jobLabel(P)} → +Shield`),se()}return{start:J,sync:se,playCard:K,slam:ue,handlePropClick:Xe,update:We,setDeck:ge,setTier:De,newRound:Ne,forceJob:ut,spendPoints:Fe,reward:ot,setMode(re){return H=re==="racer"?"racer":"hand",Ne(!1),ee(H==="racer"?"RUSH HOUR RACERS — first to 15 tiles wins!":"HAND RACE — empty your hand!"),H},get state(){return{phase:M,turn:y,call:F(),tier:m,score:x,negative:_,wins:g,job:S,slapWindow:f,mode:H,race:{...z},deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,shield:R,bonusSlam:A}}}}const hS=document.getElementById("app"),fn=new v_({antialias:!0,powerPreference:"high-performance"});fn.setPixelRatio(Math.min(window.devicePixelRatio,2));fn.setSize(window.innerWidth,window.innerHeight);fn.shadowMap.enabled=!0;fn.shadowMap.type=Dd;fn.outputColorSpace=Dt;fn.toneMapping=gl;fn.toneMappingExposure=.78;hS.appendChild(fn.domElement);const sn=new nu,fS=new cr(fn);sn.environment=fS.fromScene(new S_,.04).texture;sn.environmentIntensity=.35;sn.background=new rt(1911852);sn.fog=new Cl(1911852,14,30);const Hn=new bn(56,window.innerWidth/window.innerHeight,.1,60);Hn.position.set(0,2.65,5.1);Hn.lookAt(0,1.15,-.8);const pS=new mp(15782560,5201756,.45);sn.add(pS);const wi=new _p(16767392,.95);wi.position.set(5,9,6);wi.castShadow=!0;wi.shadow.mapSize.set(2048,2048);wi.shadow.camera.left=-12;wi.shadow.camera.right=12;wi.shadow.camera.top=12;wi.shadow.camera.bottom=-12;sn.add(wi);const Rt=i=>document.getElementById(i),js=Rt("modal"),Hs=Rt("banner"),Mo=Rt("log"),hl=Rt("hand"),fl=Rt("banker-say"),ju=Rt("slap");let ca=0,Gs=!1,fs=0,Vt,nn;const Ni={stats(i){Rt("stat-deck").textContent=i.deck,Rt("stat-pile").textContent=i.pile,Rt("stat-hand").textContent=i.hand,Rt("stat-score").textContent=i.score+(i.shield?" 🛡":"")+(i.bonusSlam?" ⚡":""),Rt("stat-banker").textContent=i.bankerScore,Rt("tier-name").textContent=nn.tierName;const e=Rt("racebar");i.mode==="racer"?(e.classList.remove("hidden"),Rt("race-you").textContent=i.race.player,Rt("race-bank").textContent=i.race.banker,Rt("race-fill").style.width=Math.round(i.race.player/i.race.steps*100)+"%",Rt("race-banker-mark").style.left=Math.round(i.race.banker/i.race.steps*100)+"%"):e.classList.add("hidden"),i.tableInfo&&Ni.table(i.tableInfo),i.why&&Ni.why(i.why)},table(i){const e=Rt("table-ticket");if(!i.lastPlay){e.innerHTML=`<span class="pile-pts">ON THE TABLE</span> · Pile empty · <span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`;return}const t=i.lastPlay,n=t.card.points>=0?`+${t.card.points}`:`${t.card.points}`,s=t.who==="player"?"YOU":"BANKER",r=t.who==="player"?"who you":"who";e.innerHTML=`<span class="${r}">${s}</span> played <span class="card-name">${t.card.text}</span> · ${t.card.type.toUpperCase()} ${n} pts · <span class="pile-pts">PILE ${i.pile} (${i.pilePoints>=0?"+":""}${i.pilePoints})</span><span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`},why(i){Rt("why").textContent=i},focusPulse(){fs=1.25},hand(i){hl.innerHTML="";const e=Math.min(152,Math.floor((window.innerWidth*.94-(i.length-1)*10)/Math.max(1,i.length))),t=Math.max(74,e),n=Math.round(t*1.5),s=Rt("preview");s.classList.remove("on"),i.forEach((r,a)=>{const o=L_(r),l=document.createElement("div");l.className="hand-card",l.dataset.cardId=r.id,l.style.width=t+"px",l.style.height=n+"px",l.style.backgroundImage=`url(${o})`,l.title=`${r.text} (${r.points>=0?"+":""}${r.points})`;const c=document.createElement("div");c.className="tag",c.textContent=`${a+1} · ${r.type.toUpperCase()} ${r.points>=0?"+":""}${r.points}`,l.appendChild(c),l.addEventListener("mouseenter",()=>{s.style.backgroundImage=`url(${o})`,s.innerHTML=`<div class="cap">${r.text} · ${r.points>=0?"+":""}${r.points} pts</div>`,s.classList.add("on")}),l.addEventListener("mouseleave",()=>s.classList.remove("on")),l.addEventListener("click",()=>{s.classList.remove("on"),Vt.playCard(r.id,"player")}),hl.appendChild(l)})},call(i){document.querySelectorAll(".call-word").forEach(e=>{e.classList.toggle("active",e.dataset.type===i)}),nn?.boardLoop.setActive(i)},banner(i,e){Hs.textContent=i,Hs.className=e?"match":"",e&&(Hs.style.animation="none",Hs.offsetWidth,Hs.style.animation="")},log(i){const e=document.createElement("div");for(e.textContent=i,Mo.prepend(e);Mo.children.length>30;)Mo.lastChild.remove()},say(i){fl.textContent=i,fl.classList.add("on"),ca=2.6},slapHot(i){ju.classList.toggle("hot",i)},pulse(){const i=Rt("stat-score");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse"),setTimeout(()=>i.classList.remove("pulse"),500)},job(i){const e=Rt("job");if(!i){e.classList.remove("on");return}e.classList.add("on"),e.innerHTML=`<b>JOB (${i.done}/3)</b><br>${nn.jobLabel(i.station)}<br><small>Reward: ${i.reward==="shield"?"Shield":"Bonus Slam"}</small>`},tierEnd(i){const e=i.winner==="player"?"You cleared the tier!":"The Cheese-Wheel Banker takes this tier.";js.classList.remove("hidden"),js.querySelector(".card-modal").innerHTML=`
      <h2>${i.winner==="player"?"Delightful!":"Aged & Smug!"}</h2>
      <div class="sub">${e}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${i.playerScore}</b> pts (${i.playerNeg} negative cards)<br/>
        The Banker: <b>${i.bankerScore}</b> pts (${i.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${i.hasNext?"Enter Next Tier":"Play Again from Tier 1"}</button>
    `,Rt("next-tier").addEventListener("click",()=>{if(js.classList.add("hidden"),i.hasNext){const t=i.tier+1;document.querySelectorAll("#tiers .btn").forEach(n=>n.classList.toggle("active",+n.dataset.tier===t)),applyTierAtmosphere(t),Vt.setTier(t)}else document.querySelectorAll("#tiers .btn").forEach(t=>t.classList.toggle("active",+t.dataset.tier==0)),applyTierAtmosphere(0),Vt.setTier(0)})}};async function mS(){try{await document.fonts.ready}catch{}await T_(),nn=Bv(sn);const i=await Gv(nn),e=nS(sn,nn.bankerPos),t=sS(),n=rS(sn,Hn);Vt=uS({decks:md,market:nn,physics:i,banker:e,audio:t,ui:Ni,vfx:n});const s=dS({scene:sn,market:nn,game:Vt,audio:t,onTierPick(f){r(f),document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.toggle("active",+S.dataset.tier===f)),Vt.setTier(f)}});Ni.onCardWon=f=>s.onCardWon(f),Ni.onTierComplete=f=>s.onTierComplete(f),e.onSay(f=>{Ni.say(f),t.sfx.taunt()}),Ni.log(`Physics: ${i.engine}. Deck: ${md.master.length} cards.`),Vt.sync(),window.__vv={camera:Hn,scene:sn,market:nn,banker:e,physics:i,game:Vt,audio:t};function r(f){const S=nn.tierSky;sn.background=new rt(S),sn.fog.color.setHex(S),sn.fog.near=f===2?18:14,sn.fog.far=f===2?38:30}r(0);const a=new Sp,o=new pe;function l(f,S,R="point"){return o.x=f/window.innerWidth*2-1,o.y=-(S/window.innerHeight)*2+1,a.setFromCamera(o,Hn),{origin:a.ray.origin.clone(),direction:a.ray.direction.clone(),action:R}}function c(f){a.set(f.origin,f.direction);const S=nn.props.filter(A=>!A.done).map(A=>A.mesh),R=a.intersectObjects([...S,nn.island,e.root],!0);for(const A of R){let I=A.object;for(;I;){if(I.userData?.id){const k=nn.props.find(N=>N.id===I.userData.id);if(k&&Vt.handlePropClick(k))return"job"}I=I.parent}if(d(A.object,e.root))return e.taunt(),"taunt";if(d(A.object,nn.island)&&Vt.slam("player"))return"slap"}return"none"}function d(f,S){let R=f;for(;R;){if(R===S)return!0;R=R.parent}return!1}window.__vvInteract=(f,S,R)=>c(l(f,S,R)),fn.domElement.addEventListener("pointerdown",f=>{js.classList.contains("hidden")&&c(l(f.clientX,f.clientY,"slap"))});let u=0,h=0,p=0,x=0,_=!1,g=0,m=0;fn.domElement.addEventListener("pointermove",f=>{_&&(h=gr.clamp(h-(f.clientX-g)*.004,-.55,.55),x=gr.clamp(x-(f.clientY-m)*.003,-.18,.25),g=f.clientX,m=f.clientY)}),fn.domElement.addEventListener("pointerdown",f=>{_=!0,g=f.clientX,m=f.clientY}),window.addEventListener("pointerup",()=>{_=!1});const v={};window.addEventListener("keydown",f=>{v[f.code]=!0,f.code==="Space"&&(f.preventDefault(),Vt.slam("player"));const S=/^Digit([1-9])$/.exec(f.code);if(S){const R=hl.children[+S[1]-1];R&&R.click()}}),window.addEventListener("keyup",f=>{v[f.code]=!1}),ju.addEventListener("click",()=>Vt.slam("player")),Rt("start").addEventListener("click",()=>{js.classList.add("hidden"),t.play("market"),Vt.start()}),Rt("music-btn").addEventListener("click",f=>{const S=t.toggle();f.target.textContent=`Music: ${S?"On":"Off"}`,S&&t.play(["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"][Vt.state.tier])}),Rt("view-btn").addEventListener("click",f=>{Gs=!Gs,f.target.textContent=Gs?"View: Table Focus":"View: Wide",f.target.classList.toggle("active",Gs)}),Rt("mode-btn").addEventListener("click",f=>{const S=Vt.state.mode==="racer"?"hand":"racer";Vt.setMode(S),f.target.textContent=S==="racer"?"Mode: Rush Hour":"Mode: Hand Race"}),Rt("deck-btn").addEventListener("click",f=>{const S=f.target.textContent.includes("118");f.target.textContent=S?"Deck: 58":"Deck: 118",Vt.setDeck(S?"deck1":"master")}),document.querySelectorAll("#tiers .btn").forEach(f=>{f.addEventListener("click",()=>{document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.remove("active")),f.classList.add("active"),r(+f.dataset.tier),Vt.setTier(+f.dataset.tier)})}),window.addEventListener("resize",()=>{Hn.aspect=window.innerWidth/window.innerHeight,Hn.updateProjectionMatrix(),fn.setSize(window.innerWidth,window.innerHeight)});const y=new Mp;let M=0;const T=new D(0,1.15,-.8);function E(){requestAnimationFrame(E);const f=Math.min(y.getDelta(),.05);M+=f;const S=performance.now();u+=(h-u)*f*6,p+=(x-p)*f*6;const R=new D(0,2.65,5.1);v.KeyA&&(R.x-=f*2.4),v.KeyD&&(R.x+=f*2.4),v.KeyW&&(R.z-=f*2),v.KeyS&&(R.z+=f*2),R.x=gr.clamp(R.x,-3.2,3.2),R.z=gr.clamp(R.z,3,6.2),fs>0&&(fs=Math.max(0,fs-f));const A=fs>0?Math.sin((1.25-fs)/1.25*Math.PI)*.8:0,I=Gs?1:A,k=new D(R.x*.75,2.15,3.35+(R.z-5.1)*.5),N=R.lerp(k,I),G=new D(Math.sin(u)*5*(1-I*.65),1.15+p*3-I*.12,-.8+I*.42);Hn.position.lerp(N,f*6),T.lerp(G,f*6),Hn.lookAt(T),i.step(f),n.update(f),nn.boardLoop.update(f,M),nn.update(f,M),e.update(f,M,Vt.state.phase!=="tierEnd"),Vt.update(f,S),ca>0&&(ca-=f,ca<=0&&fl.classList.remove("on")),fn.render(sn,Hn)}E()}mS();export{Hv as _};
