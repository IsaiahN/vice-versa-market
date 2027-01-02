(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Yo="188",Iu=0,Dl=1,Du=2,Or=1,cd=2,Is=3,Ri=0,cn=1,Tt=2,ls=0,Us=1,Nl=2,Ul=3,Ol=4,Nu=5,ns=100,Uu=101,Ou=102,Fu=103,Bu=104,ku=200,zu=201,Hu=202,Gu=203,dd=204,ud=205,Vu=206,Wu=207,Xu=208,Yu=209,$u=210,qu=211,Ku=212,Ju=213,Zu=214,eo=0,to=1,no=2,Hs=3,io=4,so=5,ro=6,ao=7,$o=0,Qu=1,ju=2,jn=0,fd=1,hd=2,pd=3,qo=4,md=5,gd=6,_d=7,xd=300,mi=301,Ci=302,Fr=303,Br=304,$r=1e3,Zn=1001,oo=1002,It=1003,pa=1004,Fl=1005,Ht=1006,ef=1007,Pn=1008,gn=1009,vd=1010,Sd=1011,Gs=1012,Ko=1013,kn=1014,Sn=1015,zn=1016,Jo=1017,Zo=1018,ds=1020,Md=35902,yd=35899,bd=1021,Ed=1022,Fn=1023,ni=1026,Kn=1027,Qo=1028,jo=1029,Pi=1030,el=1031,tl=1033,kr=33776,zr=33777,Hr=33778,Gr=33779,lo=35840,co=35841,uo=35842,fo=35843,ho=36196,po=37492,mo=37496,go=37488,_o=37489,qr=37490,xo=37491,vo=37808,So=37809,Mo=37810,yo=37811,bo=37812,Eo=37813,To=37814,wo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Lo=37820,Io=37821,Do=36492,No=36494,Uo=36495,Oo=36283,Fo=36284,Kr=36285,Bo=36286,tf=3200,Jr=0,nf=1,hi="",Ot="srgb",Zr="srgb-linear",Qr="linear",yt="srgb",ma=7680,sf=519,rf=512,af=513,of=514,Td=515,lf=516,cf=517,wd=518,Ad=519,Rd=35044,er=35048,Bl="300 es",Cn=2e3,Vs=2001;function df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){const i=Ws("canvas");return i.style.display="block",i}const kl={};function jr(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=Cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qn(...i){const e=i.join(" ");e in kl||(kl[e]=!0,je(...i))}function ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const hf={[eo]:eo,[no]:ro,[io]:io,[Hs]:so,[to]:to,[ro]:no,[ao]:ao,[so]:Hs};class Di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Os=Math.PI/180,Xs=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function nl(i,e){return(i%e+e)%e}function pf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mf(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function gf(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function _f(i,e=1){return e-Math.abs(nl(i,e*2)-e)}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mf(i,e){return i+Math.random()*(e-i)}function yf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(zl=i);let e=zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ef(i){return i*Os}function Tf(i){return i*Xs}function wf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Af(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*d,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function aa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function il(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=aa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=aa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const tr={DEG2RAD:Os,RAD2DEG:Xs,generateUUID:ri,clamp:dt,euclideanModulo:nl,mapLinear:pf,inverseLerp:mf,lerp:Fs,damp:gf,pingpong:_f,smoothstep:xf,smootherstep:vf,randInt:Sf,randFloat:Mf,randFloatSpread:yf,seededRandom:bf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:wf,ceilPowerOfTwo:Af,floorPowerOfTwo:ea,setQuaternionFromProperEuler:Rf,normalize:sl,denormalize:il};class me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ps{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==p||d!==g){let _=l*f+c*p+d*g+u*x;_<0&&(f=-f,p=-p,g=-g,x=-x,_=-_);let m=1-o;if(_<.9995){const v=Math.acos(_),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+f*o,c=c*m+p*o,d=d*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+p*o,d=d*m+g*o,u=u*m+x*o;const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*f,e[t+1]=l*g+d*f+c*u-o*p,e[t+2]=c*g+d*p+o*f-l*u,e[t+3]=d*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"YXZ":this._x=f*d*u+c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"ZXY":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u-f*p*g;break;case"ZYX":this._x=f*d*u-c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u+f*p*g;break;case"YZX":this._x=f*d*u+c*p*g,this._y=c*p*u+f*d*g,this._z=c*d*g-f*p*u,this._w=c*d*u-f*p*g;break;case"XZY":this._x=f*d*u-c*p*g,this._y=c*p*u-f*d*g,this._z=c*d*g+f*p*u,this._w=c*d*u+f*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new N,Hl=new ps;class it{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],_=s[3],m=s[6],v=s[1],E=s[4],M=s[7],A=s[2],b=s[5],h=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*_+o*E+l*b,r[6]=a*m+o*M+l*h,r[1]=c*x+d*v+u*A,r[4]=c*_+d*E+u*b,r[7]=c*m+d*M+u*h,r[2]=f*x+p*v+g*A,r[5]=f*_+p*E+g*b,r[8]=f*m+p*M+g*h,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*c-d*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_a.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new it,Gl=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){const i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}const pt=Cf();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fi;class Pf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=Ws("canvas")),Fi.width=e.width,Fi.height=e.height;const s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lf=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xa(s[a].image)):r.push(xa(s[a]))}else r=xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let If=0;const va=new N;class Yt extends Di{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ht,a=Pn,o=Fn,l=gn,c=Yt.DEFAULT_ANISOTROPY,d=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ri(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=xd;Yt.DEFAULT_ANISOTROPY=1;class Ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=dt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],_=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+_)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(p+1)/2,A=(m+1)/2,b=(d+f)/4,h=(u+x)/4,S=(g+_)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=h/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=h/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((_-g)*(_-g)+(u-x)*(u-x)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(u-x)/v,this.z=(f-d)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Df extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Df{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pd extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class bt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,f,p,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,f,p,g,x,_)}set(e,t,n,s,r,a,o,l,c,d,u,f,p,g,x,_){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,p=l*u,g=c*d,x=c*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,p=l*u,g=c*d,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=f*u+x,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Of)}lookAt(e,t,n){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),nr.crossVectors(hn,li),s[0]=li.x,s[4]=nr.x,s[8]=hn.x,s[1]=li.y,s[5]=nr.y,s[9]=hn.y,s[2]=li.z,s[6]=nr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],_=n[10],m=n[14],v=n[3],E=n[7],M=n[11],A=n[15],b=s[0],h=s[4],S=s[8],R=s[12],w=s[1],D=s[5],k=s[9],L=s[13],U=s[2],z=s[6],Y=s[10],H=s[14],X=s[3],F=s[7],O=s[11],j=s[15];return r[0]=a*b+o*w+l*U+c*X,r[4]=a*h+o*D+l*z+c*F,r[8]=a*S+o*k+l*Y+c*O,r[12]=a*R+o*L+l*H+c*j,r[1]=d*b+u*w+f*U+p*X,r[5]=d*h+u*D+f*z+p*F,r[9]=d*S+u*k+f*Y+p*O,r[13]=d*R+u*L+f*H+p*j,r[2]=g*b+x*w+_*U+m*X,r[6]=g*h+x*D+_*z+m*F,r[10]=g*S+x*k+_*Y+m*O,r[14]=g*R+x*L+_*H+m*j,r[3]=v*b+E*w+M*U+A*X,r[7]=v*h+E*D+M*z+A*F,r[11]=v*S+E*k+M*Y+A*O,r[15]=v*R+E*L+M*H+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],_=e[11],m=e[15],v=l*p-c*f,E=o*p-c*u,M=o*f-l*u,A=a*p-c*d,b=a*f-l*d,h=a*u-o*d;return t*(x*v-_*E+m*M)-n*(g*v-_*A+m*b)+s*(g*E-x*A+m*h)-r*(g*M-x*b+_*h)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],_=e[14],m=e[15],v=t*o-n*a,E=t*l-s*a,M=t*c-r*a,A=n*l-s*o,b=n*c-r*o,h=s*c-r*l,S=d*x-u*g,R=d*_-f*g,w=d*m-p*g,D=u*_-f*x,k=u*m-p*x,L=f*m-p*_,U=v*L-E*k+M*D+A*w-b*R+h*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=(o*L-l*k+c*D)*z,e[1]=(s*k-n*L-r*D)*z,e[2]=(x*h-_*b+m*A)*z,e[3]=(f*b-u*h-p*A)*z,e[4]=(l*w-a*L-c*R)*z,e[5]=(t*L-s*w+r*R)*z,e[6]=(_*M-g*h-m*E)*z,e[7]=(d*h-f*M+p*E)*z,e[8]=(a*k-o*w+c*S)*z,e[9]=(n*w-t*k-r*S)*z,e[10]=(g*b-x*M+m*v)*z,e[11]=(u*M-d*b-p*v)*z,e[12]=(o*R-a*D-l*S)*z,e[13]=(t*D-n*R+s*S)*z,e[14]=(x*E-g*A-_*v)*z,e[15]=(d*A-u*E+f*v)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,f=r*c,p=r*d,g=r*u,x=a*d,_=a*u,m=o*u,v=l*c,E=l*d,M=l*u,A=n.x,b=n.y,h=n.z;return s[0]=(1-(x+m))*A,s[1]=(p+M)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+m))*b,s[6]=(_+v)*b,s[7]=0,s[8]=(g+E)*h,s[9]=(_-v)*h,s[10]=(1-(f+x))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);const c=1/a,d=1/o,u=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Cn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bi=new N,En=new bt,Uf=new N(0,0,0),Of=new N(1,1,1),li=new N,nr=new N,hn=new N,Wl=new bt,Xl=new ps;class ii{constructor(e=0,t=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ff=0;const Yl=new N,ki=new ps,Vn=new bt,ir=new N,vs=new N,Bf=new N,kf=new ps,$l=new N(1,0,0),ql=new N(0,1,0),Kl=new N(0,0,1),Jl={type:"added"},zf={type:"removed"},zi={type:"childadded",child:null},Sa={type:"childremoved",child:null};let Ma=!0,ya=!0;class qt extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new N,t=new ii,n=new ps,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new it}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ma,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(vs,ir,this.up):Vn.lookAt(ir,vs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),zi.child=e,this.dispatchEvent(zi),zi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ma}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ma=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya=e}}qt.DEFAULT_UP=new N(0,1,0);class st extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hf={type:"move"};class ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,n),m=this._getHandJoint(c,x);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=nl(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ea(a,r,e+1/3),this.g=Ea(a,r,e),this.b=Ea(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return pt.workingToColorSpace(Qt.copy(this),e),Math.round(dt(Qt.r*255,0,255))*65536+Math.round(dt(Qt.g*255,0,255))*256+Math.round(dt(Qt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Ot){pt.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,s=Qt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Si),Tn.s===0&&(Tn.h=Si.h),Si.s===0&&(Si.h=Tn.h);const n=Fs(Tn.h,Si.h,t),s=Fs(Tn.s,Si.s,t),r=Fs(Tn.l,Si.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new rt;rt.NAMES=Ld;class ol{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Id extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new N,Wn=new N,Ta=new N,Xn=new N,Hi=new N,Gi=new N,Zl=new N,wa=new N,Aa=new N,Ra=new N,Ca=new Ct,Pa=new Ct,La=new Ct;class Jn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Wn.subVectors(n,t),Ta.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Wn),l=wn.dot(Ta),c=Wn.dot(Wn),d=Wn.dot(Ta),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ca.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ca.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,n),La.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Wn.subVectors(e,t),wn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),wn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Hi.subVectors(s,n),Gi.subVectors(r,n),wa.subVectors(e,n);const l=Hi.dot(wa),c=Gi.dot(wa);if(l<=0&&c<=0)return t.copy(n);Aa.subVectors(e,s);const d=Hi.dot(Aa),u=Gi.dot(Aa);if(d>=0&&u<=d)return t.copy(s);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Hi,a);Ra.subVectors(e,r);const p=Hi.dot(Ra),g=Gi.dot(Ra);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Gi,o);const _=d*g-p*u;if(_<=0&&u-d>=0&&p-g>=0)return Zl.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(Zl,o);const m=1/(_+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ni{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ss),rr.subVectors(this.max,Ss),Vi.subVectors(e.a,Ss),Wi.subVectors(e.b,Ss),Xi.subVectors(e.c,Ss),!Ia(Gf,Vi,Wi,Xi,rr)))return!1;ci.subVectors(Wi,Vi),di.subVectors(Xi,Wi),Mi.subVectors(Vi,Xi);let t=[0,-ci.z,ci.y,0,-di.z,di.y,0,-Mi.z,Mi.y,ci.z,0,-ci.x,di.z,0,-di.x,Mi.z,0,-Mi.x,-ci.y,ci.x,0,-di.y,di.x,0,-Mi.y,Mi.x,0];return Ia(t,Vi,Wi,Xi,rr)?(ar.crossVectors(ci,di),t=[ar.x,ar.y,ar.z],Ia(t,Vi,Wi,Xi,rr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new N,new N,new N,new N,new N,new N,new N,new N],An=new N,sr=new Ni,Vi=new N,Wi=new N,Xi=new N,ci=new N,di=new N,Mi=new N,Ss=new N,rr=new N,ar=new N,yi=new N,Gf=[1,0,0,0,1,0,0,0,1];function Ia(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),d=n.dot(yi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Bt=new N,or=new me;let Vf=0;class ti extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rd,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?aa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):il(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sl(e,this.array)}}class Dd extends ti{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nd extends ti{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends ti{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Wf=new Ni,Ms=new N,Da=new N;class Zs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Da)),this.expandByPoint(Ms.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xf=0;const xn=new bt,Na=new qt,Yi=new N,pn=new Ni,ys=new Ni,In=new N,lr=new N,cr=new N;class tn extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?Nd:Dd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,pn.min),cr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(lr),this.boundingBox.expandByPoint(cr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(lr.addVectors(pn.min,ys.min),cr.addVectors(pn.max,ys.max),pn.expandByPoint(lr),pn.expandByPoint(cr)):(pn.expandByPoint(ys.min),pn.expandByPoint(ys.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)In.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),In.add(Yi)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const d=new N,u=new N,f=new N,p=new me,g=new me,x=new me,_=new N,m=new N;function v(R,w,D){c[R]=c[w]=c[D]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,D),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,w),x.fromBufferAttribute(r,D),u.sub(d),f.sub(d),g.sub(p),x.sub(p);const k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(k),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(k),o[R].add(_),o[w].add(_),o[D].add(_),l[R].add(m),l[w].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,w=E.length;R<w;++R){const D=E[R],k=D.start,L=D.count;for(let U=k,z=Math.min(e.count,k+L);U<z;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new N,A=new N,b=new N,h=new N;function S(R){b.fromBufferAttribute(s,R),h.copy(b);const w=o[R];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(h.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(h,M).normalize()),A.crossVectors(h,w);const k=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,w=n.count;R<w;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let m=0;m<d;m++)f[g++]=c[p++]}return new ti(f,d,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rd,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ql(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ql(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ql(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new N;class ta{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?aa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ti(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):il(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sl(e,this.data.array)}}const Ua=new N,$f=new N,qf=new it;class fi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ua.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ua),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qf.getNormalMatrix(e),s=this.coplanarPoint(Ua).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Kf=0;class Ui extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Us,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=ud,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ud extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const bs=new N,qi=new N,Ki=new N,Ji=new me,Es=new me,Od=new bt,dr=new N,Ts=new N,ur=new N,jl=new me,Oa=new me,ec=new me;class Jf extends qt{constructor(e=new Ud){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yf(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new ta(n,3,0,!1)),$i.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=$i,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Ki.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;fr(dr.set(-.5,-.5,0),Ki,a,qi,s,r),fr(Ts.set(.5,-.5,0),Ki,a,qi,s,r),fr(ur.set(.5,.5,0),Ki,a,qi,s,r),jl.set(0,0),Oa.set(1,0),ec.set(1,1);let o=e.ray.intersectTriangle(dr,Ts,ur,!1,bs);if(o===null&&(fr(Ts.set(-.5,.5,0),Ki,a,qi,s,r),Oa.set(0,1),o=e.ray.intersectTriangle(dr,ur,Ts,!1,bs),o===null))return;const l=e.ray.origin.distanceTo(bs);l<e.near||l>e.far||t.push({distance:l,point:bs.clone(),uv:Jn.getInterpolation(bs,dr,Ts,ur,jl,Oa,ec,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function fr(i,e,t,n,s,r){Ji.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Ji.x-s*Ji.y,Es.y=s*Ji.x+r*Ji.y):Es.copy(Ji),i.copy(e),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(Od)}const $n=new N,Fa=new N,hr=new N,pr=new N;class Fd{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Fa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=pr.dot(this.direction),l=-pr.dot(hr),c=pr.lengthSq(),d=Math.abs(1-a*a);let u,f,p,g;if(d>0)if(u=a*l-o,f=a*o-l,g=r*d,u>=0)if(f>=-g)if(f<=g){const x=1/d;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(hr,f),p}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,_=t.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(d);let h,S,R,w,D,k,L,U,z,Y,H,X;if(M>=A&&M>=b?(R=l,k=u,z=g,X=m,l>=0?(h=c,S=d,w=f,D=p,L=x,U=_,Y=v,H=E):(h=d,S=c,w=p,D=f,L=_,U=x,Y=E,H=v)):A>=b?(R=c,k=f,z=x,X=v,c>=0?(h=d,S=l,w=p,D=u,L=_,U=g,Y=E,H=m):(h=l,S=d,w=u,D=p,L=g,U=_,Y=m,H=E)):(R=d,k=p,z=_,X=E,d>=0?(h=l,S=c,w=u,D=f,L=g,U=x,Y=m,H=v):(h=c,S=l,w=f,D=u,L=x,U=g,Y=v,H=m)),R===0)return null;const F=h/R,O=S/R,j=1/R,re=w-F*k,Ue=D-O*k,q=L-F*z,ge=U-O*z,Ne=Y-F*X,We=H-O*X,xe=Ne*ge-We*q,se=re*We-Ue*Ne,ue=q*Ue-ge*re;if(s){if(xe<0||se<0||ue<0)return null}else if((xe<0||se<0||ue<0)&&(xe>0||se>0||ue>0))return null;const Ie=xe+se+ue;if(Ie===0)return null;const Ye=j*(xe*k+se*z+ue*X);return(Ie>0?Ye<0:Ye>0)?null:this.at(Ye/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tc=new bt,bi=new Fd,mr=new Zs,nc=new N,gr=new N,_r=new N,xr=new N,ic=new N,sc=new N,rc=new N,vr=new me,Sr=new me,Mr=new me,Ba=new Ct,yr=new Ct,ac=new N,br=new N;class ne extends qt{constructor(e=new tn,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){yr.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Ba.fromBufferAttribute(a[c],t),o?yr.addScaledVector(Ba,u):yr.addScaledVector(Ba.sub(n),u))}n.add(yr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(mr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(mr,nc)===null||bi.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const _=f[g],m=a[_.materialIndex],v=Math.max(_.start,p.start),E=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let M=v,A=E;M<A;M+=3){const b=o.getX(M),h=o.getX(M+1),S=o.getX(M+2);s=Er(this,m,e,n,c,d,u,b,h,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let _=g,m=x;_<m;_+=3){const v=o.getX(_),E=o.getX(_+1),M=o.getX(_+2);s=Er(this,a,e,n,c,d,u,v,E,M),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const _=f[g],m=a[_.materialIndex],v=Math.max(_.start,p.start),E=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=v,A=E;M<A;M+=3){const b=M,h=M+1,S=M+2;s=Er(this,m,e,n,c,d,u,b,h,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let _=g,m=x;_<m;_+=3){const v=_,E=_+1,M=_+2;s=Er(this,a,e,n,c,d,u,v,E,M),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}}function Zf(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ri,o),l===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(br);return c<t.near||c>t.far?null:{distance:c,point:br.clone(),object:i}}function Er(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,gr),i.getVertexAttribute("position",l,_r),i.getVertexAttribute("position",c,xr);const d=Zf(i,e,t,n,gr,_r,xr,ac);if(d){const u=new N;Jn.getBarycoord(ac,gr,_r,xr,u),s&&(i.getVertexAttribute("uv",o,vr),i.getVertexAttribute("uv",l,Sr),i.getVertexAttribute("uv",c,Mr),d.uv=new me().addScaledVector(vr,u.x).addScaledVector(Sr,u.y).addScaledVector(Mr,u.z)),r&&(i.getVertexAttribute("uv1",o,vr),i.getVertexAttribute("uv1",l,Sr),i.getVertexAttribute("uv1",c,Mr),d.uv1=new me().addScaledVector(vr,u.x).addScaledVector(Sr,u.y).addScaledVector(Mr,u.z)),a&&(i.getVertexAttribute("normal",o,ic),i.getVertexAttribute("normal",l,sc),i.getVertexAttribute("normal",c,rc),d.normal=new N().addScaledVector(ic,u.x).addScaledVector(sc,u.y).addScaledVector(rc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};Jn.getNormal(gr,_r,xr,f.normal),d.face=f,d.barycoord=u}return d}class Bd extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,d=It,u,f){super(null,a,o,l,c,d,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oc extends ti{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zi=new bt,lc=new bt,Tr=[],cc=new Ni,Qf=new bt,ws=new ne,As=new Zs;class rs extends ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),cc.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(cc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),As.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),lc.multiplyMatrices(n,Zi),ws.matrixWorld=lc,ws.raycast(e,Tr);for(let a=0,o=Tr.length;a<o;a++){const l=Tr[a];l.instanceId=r,l.object=this,t.push(l)}Tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bd(new Float32Array(s*this.count),s,this.count,Qo,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ei=new Zs,jf=new me(.5,.5),wr=new N;class Ys{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],_=r[10],m=r[11],v=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,p-d,m-g,A-v).normalize(),s[1].setComponents(c+a,p+d,m+g,A+v).normalize(),s[2].setComponents(c+o,p+u,m+x,A+E).normalize(),s[3].setComponents(c-o,p-u,m-x,A-E).normalize(),n)s[4].setComponents(l,f,_,M).normalize(),s[5].setComponents(c-l,p-f,m-_,A-M).normalize();else if(s[4].setComponents(c-l,p-f,m-_,A-M).normalize(),t===Cn)s[5].setComponents(c+l,p+f,m+_,A+M).normalize();else if(t===Vs)s[5].setComponents(l,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=jf.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dc=new bt;class ll{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];dc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(dc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new ll().copy(this)}}class kd extends Yt{constructor(e=[],t=mi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Oi extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class us extends Yt{constructor(e,t,n=kn,s,r,a,o=It,l=It,c,d=ni,u=1){if(d!==ni&&d!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zd extends us{constructor(e,t=kn,n=mi,s,r,a=It,o=It,l,c=ni){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dt extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(u,2));function g(x,_,m,v,E,M,A,b,h,S,R){const w=M/h,D=A/S,k=M/2,L=A/2,U=b/2,z=h+1,Y=S+1;let H=0,X=0;const F=new N;for(let O=0;O<Y;O++){const j=O*D-L;for(let re=0;re<z;re++){const Ue=re*w-k;F[x]=Ue*v,F[_]=j*E,F[m]=U,c.push(F.x,F.y,F.z),F[x]=0,F[_]=0,F[m]=b>0?1:-1,d.push(F.x,F.y,F.z),u.push(re/h),u.push(1-O/S),H+=1}}for(let O=0;O<S;O++)for(let j=0;j<h;j++){const re=f+j+z*O,Ue=f+j+z*(O+1),q=f+(j+1)+z*(O+1),ge=f+(j+1)+z*O;l.push(re,Ue,ge),l.push(Ue,q,ge),X+=6}o.addGroup(p,X,R),p+=X,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class oa extends tn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,f=t,p=2*u+f,g=n*2+r,x=s+1,_=new N,m=new N;for(let v=0;v<=g;v++){let E=0,M=0,A=0,b=0;if(v<=n){const R=v/n,w=R*Math.PI/2;M=-d-e*Math.cos(w),A=e*Math.sin(w),b=-e*Math.cos(w),E=R*u}else if(v<=n+r){const R=(v-n)/r;M=-d+R*t,A=e,b=0,E=u+R*f}else{const R=(v-n-r)/n,w=R*Math.PI/2;M=d+e*Math.sin(w),A=e*Math.cos(w),b=e*Math.sin(w),E=u+f+R*u}const h=Math.max(0,Math.min(1,E/p));let S=0;v===0?S=-.5/s:v===g&&(S=.5/s);for(let R=0;R<=s;R++){const w=R/s,D=w*Math.PI*2,k=Math.sin(D),L=Math.cos(D);m.x=-A*L,m.y=M,m.z=A*k,o.push(m.x,m.y,m.z),_.set(-A*L,b,A*k),_.normalize(),l.push(_.x,_.y,_.z),c.push(w+S,h)}if(v>0){const R=(v-1)*x;for(let w=0;w<s;w++){const D=R+w,k=R+w+1,L=v*x+w,U=v*x+w+1;a.push(D,k,L),a.push(k,U,L)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Nt extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let g=0;const x=[],_=n/2;let m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function v(){const M=new N,A=new N;let b=0;const h=(t-e)/n;for(let S=0;S<=r;S++){const R=[],w=S/r,D=w*(t-e)+e;for(let k=0;k<=s;k++){const L=k/s,U=L*l+o,z=Math.sin(U),Y=Math.cos(U);A.x=D*z,A.y=-w*n+_,A.z=D*Y,u.push(A.x,A.y,A.z),M.set(z,h,Y).normalize(),f.push(M.x,M.y,M.z),p.push(L,1-w),R.push(g++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const w=x[R][S],D=x[R+1][S],k=x[R+1][S+1],L=x[R][S+1];(e>0||R!==0)&&(d.push(w,D,L),b+=3),(t>0||R!==r-1)&&(d.push(D,k,L),b+=3)}c.addGroup(m,b,0),m+=b}function E(M){const A=g,b=new me,h=new N;let S=0;const R=M===!0?e:t,w=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,_*w,0),f.push(0,w,0),p.push(.5,.5),g++;const D=g;for(let k=0;k<=s;k++){const U=k/s*l+o,z=Math.cos(U),Y=Math.sin(U);h.x=R*Y,h.y=_*w,h.z=R*z,u.push(h.x,h.y,h.z),f.push(0,w,0),b.x=z*.5+.5,b.y=Y*.5*w+.5,p.push(b.x,b.y),g++}for(let k=0;k<s;k++){const L=A+k,U=D+k;M===!0?d.push(U,U+1,L):d.push(U+1,U,L),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _n extends Nt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class la extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new N,M=new N,A=new N;for(let b=0;b<t.length;b+=3)p(t[b+0],E),p(t[b+1],M),p(t[b+2],A),l(E,M,A,v)}function l(v,E,M,A){const b=A+1,h=[];for(let S=0;S<=b;S++){h[S]=[];const R=v.clone().lerp(M,S/b),w=E.clone().lerp(M,S/b),D=b-S;for(let k=0;k<=D;k++)k===0&&S===b?h[S][k]=R:h[S][k]=R.clone().lerp(w,k/D)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){const w=Math.floor(R/2);R%2===0?(f(h[S][w+1]),f(h[S+1][w]),f(h[S][w])):(f(h[S][w+1]),f(h[S+1][w+1]),f(h[S+1][w]))}}function c(v){const E=new N;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function d(){const v=new N;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const M=_(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(M,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const E=a[v+0],M=a[v+2],A=a[v+4],b=Math.max(E,M,A),h=Math.min(E,M,A);b>.9&&h<.1&&(E<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,E){const M=v*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){const v=new N,E=new N,M=new N,A=new N,b=new me,h=new me,S=new me;for(let R=0,w=0;R<r.length;R+=9,w+=6){v.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(a[w+0],a[w+1]),h.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),A.copy(v).add(E).add(M).divideScalar(3);const D=_(A);x(b,w+0,v,D),x(h,w+2,E,D),x(S,w+4,M,D)}}function x(v,E,M,A){A<0&&v.x===1&&(a[E]=v.x-1),M.x===0&&M.z===0&&(a[E]=A/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.vertices,e.indices,e.radius,e.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new bt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cl extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*u+this.aX,c=f*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class eh extends cl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function dl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;f*=d,p*=d,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const uc=new N,fc=new N,ka=new dl,za=new dl,Ha=new dl;class Gd extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(fc.subVectors(s[0],s[1]).add(s[0]),c=fc);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=uc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),ka.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,g,x,_),za.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,g,x,_),Ha.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,g,x,_)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),za.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),Ha.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return n.set(ka.calc(l),za.calc(l),Ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function th(i,e){const t=1-i;return t*t*e}function nh(i,e){return 2*(1-i)*i*e}function ih(i,e){return i*i*e}function Bs(i,e,t,n){return th(i,e)+nh(i,t)+ih(i,n)}function sh(i,e){const t=1-i;return t*t*t*e}function rh(i,e){const t=1-i;return 3*t*t*i*e}function ah(i,e){return 3*(1-i)*i*i*e}function oh(i,e){return i*i*i*e}function ks(i,e,t,n,s){return sh(i,e)+rh(i,t)+ah(i,n)+oh(i,s)}class Vd extends Hn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lh extends Hn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y),ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wd extends Hn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends Hn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xd extends Hn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yd extends Hn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y),Bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $d extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hc(o,l.x,c.x,d.x,u.x),hc(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var na=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:Gd,CubicBezierCurve:Vd,CubicBezierCurve3:lh,EllipseCurve:cl,LineCurve:Wd,LineCurve3:ch,QuadraticBezierCurve:Xd,QuadraticBezierCurve3:Yd,SplineCurve:$d});class dh extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new na[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class ko extends dh{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Wd(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Xd(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Vd(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $d(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new cl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qd extends ko{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ko().fromJSON(s))}return this}}function uh(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Kd(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gh(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let f=t;f<s;f+=t){const p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>u&&(u=g)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return $s(r,a,t,o,l,c,0),a}function Kd(i,e,t,n,s){let r;if(s===Ah(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=pc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pc(a/n|0,i[a],i[a+1],r);return r&&fs(r,r.next)&&(Ks(r),r=r.next),r}function Li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mh(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?hh(i,n,s,r):fh(i)){e.push(l.i,i.i,c.i),Ks(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ph(Li(i),e),$s(i,e,t,n,s,r,2)):a===2&&mh(i,e,t,n,s,r):$s(Li(i),e,t,n,s,r,1);break}}}function fh(i){const e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=u&&g.y<=p&&Ds(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hh(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(d,u,f),x=Math.max(o,l,c),_=Math.max(d,u,f),m=zo(p,g,e,t,n),v=zo(x,_,e,t,n);let E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=v;){if(E.x>=p&&E.x<=x&&E.y>=g&&E.y<=_&&E!==s&&E!==a&&Ds(o,d,l,u,c,f,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=_&&M!==s&&M!==a&&Ds(o,d,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=p&&E.x<=x&&E.y>=g&&E.y<=_&&E!==s&&E!==a&&Ds(o,d,l,u,c,f,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=_&&M!==s&&M!==a&&Ds(o,d,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ph(i,e){let t=i;do{const n=t.prev,s=t.next.next;!fs(n,s)&&Zd(n,t,t.next,s)&&qs(n,s)&&qs(s,n)&&(e.push(n.i,t.i,s.i),Ks(t),Ks(t.next),t=i=s),t=t.next}while(t!==i);return Li(t)}function mh(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eh(a,o)){let l=Qd(a,o);a=Li(a,a.next),l=Li(l,l.next),$s(a,e,t,n,s,r,0),$s(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gh(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Kd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bh(c))}s.sort(_h);for(let r=0;r<s.length;r++)t=xh(s[r],t);return t}function _h(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xh(i,e){const t=vh(i,e);if(!t)return e;const n=Qd(t,i);return Li(n,n.next),Li(t,t.next)}function vh(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(fs(i,t))return t;do{if(fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Jd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);qs(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Sh(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Sh(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Mh(i,e,t,n){let s=i;do s.z===0&&(s.z=zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yh(s)}function yh(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ds(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Jd(i,e,t,n,s,r,a,o)}function Eh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Th(i,e)&&(qs(i,e)&&qs(e,i)&&wh(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||fs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fs(i,e){return i.x===e.x&&i.y===e.y}function Zd(i,e,t,n){const s=Rr(Pt(i,e,t)),r=Rr(Pt(i,e,n)),a=Rr(Pt(t,n,i)),o=Rr(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ar(i,t,e)||r===0&&Ar(i,n,e)||a===0&&Ar(t,i,n)||o===0&&Ar(t,e,n))}function Ar(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rr(i){return i>0?1:i<0?-1:0}function Th(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function wh(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qd(i,e){const t=Ho(i.i,i.x,i.y),n=Ho(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pc(i,e,t,n){const s=Ho(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ho(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ah(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Rh{static triangulate(e,t,n=2){return uh(e,t,n)}}class as{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return as.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];mc(e),gc(n,e);let a=e.length;t.forEach(mc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gc(n,t[l]);const o=Rh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function mc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ul extends tn{constructor(e=new qd([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ch;let E,M=!1,A,b,h,S;if(m){E=m.getSpacedPoints(d),M=!0,f=!1;const K=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(d,K),b=new N,h=new N,S=new N}f||(_=0,p=0,g=0,x=0);const R=o.extractPoints(c);let w=R.shape;const D=R.holes;!as.isClockWise(w)&&(w=w.reverse());for(let K=0,he=D.length;K<he;K++){const de=D[K];as.isClockWise(de)&&(D[K]=de.reverse())}function L(K){const de=10000000000000001e-36;let pe=K[0];for(let fe=1;fe<=K.length;fe++){const Xe=fe%K.length,Fe=K[Xe],ot=Fe.x-pe.x,ut=Fe.y-pe.y,ae=ot*ot+ut*ut,P=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),Ke=de*P*P;if(ae<=Ke){K.splice(Xe,1),fe--;continue}pe=Fe}}L(w),D.forEach(L);const U=D.length,z=w;for(let K=0;K<U;K++){const he=D[K];w=w.concat(he)}function Y(K,he,de){return he||mt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(he,de)}const H=w.length;function X(K,he,de){let pe,fe,Xe;const Fe=K.x-he.x,ot=K.y-he.y,ut=de.x-K.x,ae=de.y-K.y,P=Fe*Fe+ot*ot,Ke=Fe*ae-ot*ut;if(Math.abs(Ke)>Number.EPSILON){const Pe=Math.sqrt(P),De=Math.sqrt(ut*ut+ae*ae),ee=he.x-ot/Pe,Mt=he.y+Fe/Pe,Oe=de.x-ae/De,qe=de.y+ut/De,C=((Oe-ee)*ae-(qe-Mt)*ut)/(Fe*ae-ot*ut);pe=ee+Fe*C-K.x,fe=Mt+ot*C-K.y;const y=pe*pe+fe*fe;if(y<=2)return new me(pe,fe);Xe=Math.sqrt(y/2)}else{let Pe=!1;Fe>Number.EPSILON?ut>Number.EPSILON&&(Pe=!0):Fe<-Number.EPSILON?ut<-Number.EPSILON&&(Pe=!0):Math.sign(ot)===Math.sign(ae)&&(Pe=!0),Pe?(pe=-ot,fe=Fe,Xe=Math.sqrt(P)):(pe=Fe,fe=ot,Xe=Math.sqrt(P/2))}return new me(pe/Xe,fe/Xe)}const F=[];for(let K=0,he=z.length,de=he-1,pe=K+1;K<he;K++,de++,pe++)de===he&&(de=0),pe===he&&(pe=0),F[K]=X(z[K],z[de],z[pe]);const O=[];let j,re=F.concat();for(let K=0,he=U;K<he;K++){const de=D[K];j=[];for(let pe=0,fe=de.length,Xe=fe-1,Fe=pe+1;pe<fe;pe++,Xe++,Fe++)Xe===fe&&(Xe=0),Fe===fe&&(Fe=0),j[pe]=X(de[pe],de[Xe],de[Fe]);O.push(j),re=re.concat(j)}let Ue;if(_===0)Ue=as.triangulateShape(z,D);else{const K=[],he=[];for(let de=0;de<_;de++){const pe=de/_,fe=p*Math.cos(pe*Math.PI/2),Xe=g*Math.sin(pe*Math.PI/2)+x;for(let Fe=0,ot=z.length;Fe<ot;Fe++){const ut=Y(z[Fe],F[Fe],Xe);se(ut.x,ut.y,-fe),pe===0&&K.push(ut)}for(let Fe=0,ot=U;Fe<ot;Fe++){const ut=D[Fe];j=O[Fe];const ae=[];for(let P=0,Ke=ut.length;P<Ke;P++){const Pe=Y(ut[P],j[P],Xe);se(Pe.x,Pe.y,-fe),pe===0&&ae.push(Pe)}pe===0&&he.push(ae)}}Ue=as.triangulateShape(K,he)}const q=Ue.length,ge=g+x;for(let K=0;K<H;K++){const he=f?Y(w[K],re[K],ge):w[K];M?(h.copy(A.normals[0]).multiplyScalar(he.x),b.copy(A.binormals[0]).multiplyScalar(he.y),S.copy(E[0]).add(h).add(b),se(S.x,S.y,S.z)):se(he.x,he.y,0)}for(let K=1;K<=d;K++)for(let he=0;he<H;he++){const de=f?Y(w[he],re[he],ge):w[he];M?(h.copy(A.normals[K]).multiplyScalar(de.x),b.copy(A.binormals[K]).multiplyScalar(de.y),S.copy(E[K]).add(h).add(b),se(S.x,S.y,S.z)):se(de.x,de.y,u/d*K)}for(let K=_-1;K>=0;K--){const he=K/_,de=p*Math.cos(he*Math.PI/2),pe=g*Math.sin(he*Math.PI/2)+x;for(let fe=0,Xe=z.length;fe<Xe;fe++){const Fe=Y(z[fe],F[fe],pe);se(Fe.x,Fe.y,u+de)}for(let fe=0,Xe=D.length;fe<Xe;fe++){const Fe=D[fe];j=O[fe];for(let ot=0,ut=Fe.length;ot<ut;ot++){const ae=Y(Fe[ot],j[ot],pe);M?se(ae.x,ae.y+E[d-1].y,E[d-1].x+de):se(ae.x,ae.y,u+de)}}}Ne(),We();function Ne(){const K=s.length/3;if(f){let he=0,de=H*he;for(let pe=0;pe<q;pe++){const fe=Ue[pe];ue(fe[2]+de,fe[1]+de,fe[0]+de)}he=d+_*2,de=H*he;for(let pe=0;pe<q;pe++){const fe=Ue[pe];ue(fe[0]+de,fe[1]+de,fe[2]+de)}}else{for(let he=0;he<q;he++){const de=Ue[he];ue(de[2],de[1],de[0])}for(let he=0;he<q;he++){const de=Ue[he];ue(de[0]+H*d,de[1]+H*d,de[2]+H*d)}}n.addGroup(K,s.length/3-K,0)}function We(){const K=s.length/3;let he=0;xe(z,he),he+=z.length;for(let de=0,pe=D.length;de<pe;de++){const fe=D[de];xe(fe,he),he+=fe.length}n.addGroup(K,s.length/3-K,1)}function xe(K,he){let de=K.length;for(;--de>=0;){const pe=de;let fe=de-1;fe<0&&(fe=K.length-1);for(let Xe=0,Fe=d+_*2;Xe<Fe;Xe++){const ot=H*Xe,ut=H*(Xe+1),ae=he+pe+ot,P=he+fe+ot,Ke=he+fe+ut,Pe=he+pe+ut;Ie(ae,P,Ke,Pe)}}}function se(K,he,de){l.push(K),l.push(he),l.push(de)}function ue(K,he,de){Ye(K),Ye(he),Ye(de);const pe=s.length/3,fe=v.generateTopUV(n,s,pe-3,pe-2,pe-1);Ze(fe[0]),Ze(fe[1]),Ze(fe[2])}function Ie(K,he,de,pe){Ye(K),Ye(he),Ye(pe),Ye(he),Ye(de),Ye(pe);const fe=s.length/3,Xe=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ze(Xe[0]),Ze(Xe[1]),Ze(Xe[3]),Ze(Xe[1]),Ze(Xe[2]),Ze(Xe[3])}function Ye(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ze(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ph(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new na[s.type]().fromJSON(s)),new ul(n,e.options)}}const Ch={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],_=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(f,1-g),new me(x,1-m)]:[new me(o,1-l),new me(d,1-u),new me(p,1-g),new me(_,1-m)]}};function Ph(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ms extends la{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ms(e.radius,e.detail)}}class fl extends la{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fl(e.radius,e.detail)}}class nn extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,f=t/l,p=[],g=[],x=[],_=[];for(let m=0;m<d;m++){const v=m*f-a;for(let E=0;E<c;E++){const M=E*u-r;g.push(M,-v,0),x.push(0,0,1),_.push(E/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const E=v+c*m,M=v+c*(m+1),A=v+1+c*(m+1),b=v+1+c*m;p.push(E,M,b),p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ai extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const f=(t-e)/s,p=new N,g=new me;for(let x=0;x<=s;x++){for(let _=0;_<=n;_++){const m=r+_/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const _=x*(n+1);for(let m=0;m<n;m++){const v=m+_,E=v,M=v+n+1,A=v+n+2,b=v+1;o.push(E,M,b),o.push(M,A,b)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _t extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new N,f=new N,p=[],g=[],x=[],_=[];for(let m=0;m<=n;m++){const v=[],E=m/n,M=a+E*o,A=e*Math.cos(M),b=Math.sqrt(e*e-A*A);let h=0;m===0&&a===0?h=.5/t:m===n&&l===Math.PI&&(h=-.5/t);for(let S=0;S<=t;S++){const R=S/t,w=s+R*r;u.x=-b*Math.cos(w),u.y=A,u.z=b*Math.sin(w),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),_.push(R+h,1-E),v.push(c++)}d.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const E=d[m][v+1],M=d[m][v],A=d[m+1][v],b=d[m+1][v+1];(m!==0||a>0)&&p.push(E,M,b),(m!==n-1||l<Math.PI)&&p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class si extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],f=new N,p=new N,g=new N;for(let x=0;x<=n;x++){const _=a+x/n*o;for(let m=0;m<=s;m++){const v=m/s*r;p.x=(e+t*Math.cos(_))*Math.cos(v),p.y=(e+t*Math.cos(_))*Math.sin(v),p.z=t*Math.sin(_),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(p,f).normalize(),d.push(g.x,g.y,g.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let _=1;_<=s;_++){const m=(s+1)*x+_-1,v=(s+1)*(x-1)+_-1,E=(s+1)*(x-1)+_,M=(s+1)*x+_;l.push(m,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class hl extends tn{constructor(e=new Yd(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new me;let d=new N;const u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function x(){for(let E=0;E<t;E++)_(E);_(r===!1?t:0),v(),m()}function _(E){d=e.getPointAt(E/t,d);const M=a.normals[E],A=a.binormals[E];for(let b=0;b<=s;b++){const h=b/s*Math.PI*2,S=Math.sin(h),R=-Math.cos(h);l.x=R*M.x+S*A.x,l.y=R*M.y+S*A.y,l.z=R*M.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){const A=(s+1)*(E-1)+(M-1),b=(s+1)*E+(M-1),h=(s+1)*E+M,S=(s+1)*(E-1)+M;g.push(A,b,S),g.push(b,h,S)}}function v(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)c.x=E/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new hl(new na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function hs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_c(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_c(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=hs(i[t]);for(const s in n)e[s]=n[s]}return e}function _c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Ih={clone:hs,merge:an};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Lh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Uh extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Oh extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fh extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bh extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class kh{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const zh=new kh;class pl{constructor(e){this.manager=e!==void 0?e:zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qi=new WeakMap;class Hh extends pl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ga.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qi.get(a);u===void 0&&(u=[],Qi.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Ws("img");function l(){d(),t&&t(this);const u=Qi.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onLoad&&p.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Ga.remove(`image:${e}`);const f=Qi.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(u)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Gh extends pl{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,a=new Hh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ml extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Vh extends ml{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Va=new bt,vc=new N,Sc=new N;class eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),Sc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Va,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cr=new N,Pr=new ps,Dn=new N;class tu extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cr,Pr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Pr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cr,Pr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Pr,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ui=new N,Mc=new me,yc=new me;class vn extends tu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Mc,yc),t.subVectors(yc,Mc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wh extends eu{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class nu extends ml{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class iu extends tu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xh extends eu{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ji=-90,es=1;class gl extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ji,es,e,t);s.layers=this.layers,this.add(s);const r=new vn(ji,es,e,t);r.layers=this.layers,this.add(r);const a=new vn(ji,es,e,t);a.layers=this.layers,this.add(a);const o=new vn(ji,es,e,t);o.layers=this.layers,this.add(o);const l=new vn(ji,es,e,t);l.layers=this.layers,this.add(l);const c=new vn(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $h extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const bc=new bt;class qh{constructor(e,t,n=0,s=1/0){this.ray=new Fd(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bc),this}intersectObject(e,t=!0,n=[]){return Go(e,this,n,t),n.sort(Ec),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Go(e[s],this,n,t);return n.sort(Ec),n}}function Ec(i,e){return i.distance-e.distance}function Go(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Go(r[a],e,t,!0)}}class Kh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Tc(i,e,t,n){const s=Jh(n);switch(t){case bd:return i*e;case Qo:return i*e/s.components*s.byteLength;case jo:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case Ed:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:case fo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case po:case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case qr:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case No:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jh(i){switch(i){case gn:case vd:return{byteLength:1,components:1};case Gs:case Sd:case zn:return{byteLength:2,components:1};case Jo:case Zo:return{byteLength:2,components:4};case kn:case Ko:case Sn:return{byteLength:4,components:1};case Md:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function su(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zh(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,f=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,d){const u=c.array,f=c.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,u);else{f.sort(s);let p=0;for(let g=1;g<f.length;g++){const x=f[p],_=f[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++p,f[p]=_)}f.length=p+1;for(let g=0,x=f.length;g<x;g++){const _=f[g];i.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vp=`#ifdef USE_ANISOTROPY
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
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
#endif`,Kp=`uniform sampler2D dfgLUT;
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
}`,Jp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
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
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Qh,alphahash_pars_fragment:jh,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:dp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:Sp,common:Mp,defaultnormal_vertex:yp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:wp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Op,fog_pars_fragment:Fp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:kp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:Yp,lights_phong_pars_fragment:$p,lights_physical_fragment:qp,lights_physical_pars_fragment:Kp,lights_fragment_begin:Jp,lights_fragment_maps:Zp,lights_fragment_end:Qp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:d0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:h0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:_0,normal_pars_vertex:x0,normal_vertex:v0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:w0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:N0,shadowmap_vertex:U0,shadowmask_pars_fragment:O0,skinbase_vertex:F0,skinning_pars_vertex:B0,skinning_vertex:k0,skinnormal_vertex:z0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:Y0,uv_pars_fragment:$0,uv_pars_vertex:q0,uv_vertex:K0,worldpos_vertex:J0,background_vert:Z0,background_frag:Q0,backgroundCube_vert:j0,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distance_vert:rm,distance_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:dm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:hm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:vm,meshphong_frag:Sm,meshphysical_vert:Mm,meshphysical_frag:ym,meshtoon_vert:bm,meshtoon_frag:Em,points_vert:Tm,points_frag:wm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm};class _l extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ls});r.uniforms.tEquirect.value=t;const a=new ne(s,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Ht),new gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ru{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gl(1,10,null),this._boxMesh=new ne(new Dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ia(i,e,t){return new _l(i,{minFilter:Pn,generateMipmaps:e,type:zn,colorSpace:Zr,depthBuffer:t})}function gs(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:cn,blending:ls,depthTest:!1,depthWrite:!1})}function wc(i){return gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ac(i){return gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Lm=256,Rc=256,Im=512;class Dm{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ea(6/r),16),Lm),o=Math.min(2*a,Rc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ia(a,!1,!1),n.texture.minFilter=Ht);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Nm());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===mi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ea(s),Rc),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ia(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Nm(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Re={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},On={basic:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:an([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:an([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:an([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new rt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:an([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:an([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:an([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:an([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:an([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:an([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:an([Re.common,Re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:an([Re.lights,Re.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Lr={r:0,b:0,g:0},Um=new bt,au=new it;au.set(-1,0,0,0,1,0,0,0,1);function Om(i,e,t,n,s,r){const a=new rt(0);let o=s===!0?0:1,l,c,d=null,u=0,f=null,p=new WeakMap,g=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const h=b.mapping;(h===mi||h===Ci||h===Fr||h===Br)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(A):b=e.get(b)}return b}function _(A){const b=A.background;let h=p.get(A);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(A,h));const S=A.backgroundBlurriness;if(h.texture!==b||h.version!==b.pmremVersion||h.blurriness!==S){const R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Dm(i)),h.renderTarget=g.fromTexture(b,S,h.renderTarget),h.texture!==b&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),b.addEventListener("dispose",h.onTextureDispose),h.texture=b),h.version=b.pmremVersion,h.blurriness=S}return h.renderTarget.texture}function m(A){let b=!1;const h=x(A);h===null?E(a,o):h&&h.isColor&&(E(h,1),b=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){const h=x(b);h&&h.isCubeTexture?(c===void 0&&(c=new ne(new Dt(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:hs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(b.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(au),c.material.toneMapped=pt.getTransfer(h.colorSpace)!==yt,(d!==h||u!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=h,u=h.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new ne(new nn(2,2),new Ii({name:"BackgroundMaterial",uniforms:hs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(h.colorSpace)!==yt,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||u!==h.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=h,u=h.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,b){A.getRGB(Lr,jd(i)),t.buffers.color.setClear(Lr.r,Lr.g,Lr.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:v,dispose:M}}function Fm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(D,k,L,U,z){let Y=!1;const H=u(D,U,L,k);r!==H&&(r=H,c(r.object)),Y=p(D,U,L,z),Y&&g(D,U,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(D,k,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function u(D,k,L,U){const z=U.wireframe===!0;let Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);const H=D.isInstancedMesh===!0?D.id:0;let X=Y[H];X===void 0&&(X={},Y[H]=X);let F=X[L.id];F===void 0&&(F={},X[L.id]=F);let O=F[z];return O===void 0&&(O=f(l()),F[z]=O),O}function f(D){const k=[],L=[],U=[];for(let z=0;z<t;z++)k[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:U,object:D,attributes:{},index:null}}function p(D,k,L,U){const z=r.attributes,Y=k.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){const j=z[F];let re=Y[F];if(re===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),j===void 0||j.attribute!==re||re&&j.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(D,k,L,U){const z={},Y=k.attributes;let H=0;const X=L.getAttributes();for(const F in X)if(X[F].location>=0){let j=Y[F];j===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));const re={};re.attribute=j,j&&j.data&&(re.data=j.data),z[F]=re,H++}r.attributes=z,r.attributesNum=H,r.index=U}function x(){const D=r.newAttributes;for(let k=0,L=D.length;k<L;k++)D[k]=0}function _(D){m(D,0)}function m(D,k){const L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),z[D]!==k&&(i.vertexAttribDivisor(D,k),z[D]=k)}function v(){const D=r.newAttributes,k=r.enabledAttributes;for(let L=0,U=k.length;L<U;L++)k[L]!==D[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function E(D,k,L,U,z,Y,H){H===!0?i.vertexAttribIPointer(D,k,L,z,Y):i.vertexAttribPointer(D,k,L,U,z,Y)}function M(D,k,L,U){x();const z=U.attributes,Y=L.getAttributes(),H=k.defaultAttributeValues;for(const X in Y){const F=Y[X];if(F.location>=0){let O=z[X];if(O===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){const j=O.normalized,re=O.itemSize,Ue=e.get(O);if(Ue===void 0)continue;const q=Ue.buffer,ge=Ue.type,Ne=Ue.bytesPerElement,We=ge===i.INT||ge===i.UNSIGNED_INT||O.gpuType===Ko;if(O.isInterleavedBufferAttribute){const xe=O.data,se=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ue=O.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ie=0;Ie<F.locationSize;Ie++)m(F.location+Ie,xe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ie=0;Ie<F.locationSize;Ie++)_(F.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ie=0;Ie<F.locationSize;Ie++)E(F.location+Ie,re/F.locationSize,ge,j,se*Ne,(ue+re/F.locationSize*Ie)*Ne,We)}else{if(O.isInstancedBufferAttribute){for(let xe=0;xe<F.locationSize;xe++)m(F.location+xe,O.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let xe=0;xe<F.locationSize;xe++)_(F.location+xe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xe=0;xe<F.locationSize;xe++)E(F.location+xe,re/F.locationSize,ge,j,re*Ne,re/F.locationSize*xe*Ne,We)}}else if(H!==void 0){const j=H[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}v()}function A(){R();for(const D in n){const k=n[D];for(const L in k){const U=k[L];for(const z in U){const Y=U[z];for(const H in Y)d(Y[H].object),delete Y[H];delete U[z]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const k=n[D.id];for(const L in k){const U=k[L];for(const z in U){const Y=U[z];for(const H in Y)d(Y[H].object),delete Y[H];delete U[z]}}delete n[D.id]}function h(D){for(const k in n){const L=n[k];for(const U in L){const z=L[U];if(z[D.id]===void 0)continue;const Y=z[D.id];for(const H in Y)d(Y[H].object),delete Y[H];delete z[D.id]}}}function S(D){for(const k in n){const L=n[k],U=D.isInstancedMesh===!0?D.id:0,z=L[U];if(z!==void 0){for(const Y in z){const H=z[Y];for(const X in H)d(H[X].object),delete H[X];delete z[Y]}delete L[U],Object.keys(L).length===0&&delete n[k]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:h,initAttributes:x,enableAttribute:_,disableUnusedAttributes:v}}function Bm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==Fn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){const S=h===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==gn&&h!==Sn&&!S&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:b}}function zm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new fi,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!_)r?d(null):c();else{const v=r?0:n,E=v*4;let M=m.clippingState||null;l.value=M,M=d(g,f,E,p);for(let A=0;A!==E;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,p,g){const x=u!==null?u.length:0;let _=null;if(x!==0){if(_=l.value,g!==!0||_===null){const m=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<m)&&(_=new Float32Array(m));for(let E=0,M=p;E!==x;++E,M+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}const Cc=256,Hm=3,Gm=20,ou=256,lu=16,Vm=3,Wm=new N,Xm=new rt;class Js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Wm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Xm));const _=new gl(n,s,d);return _.position.copy(o),_.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,ea(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Ci?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ia(e,!1,!1),n=Math.log2(e)-Hm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ia(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=$m());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lu);for(let a=0;a<=n;a++){const o=Js.lodToRoughness(a,n);if(a>n-Vm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Ym(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function $m(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function qm(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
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
	`)}function Km(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Fr||p===Br)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new _l(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Fr||p===Br,x=p===mi||p===Ci;if(g||x){let _=t.get(f);const m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Js(i)),_=g?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Js(i)),_=g?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,p){return p===Fr?f.mapping=mi:p===Br&&(f.mapping=Ci),f}function l(f){let p=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Jm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(g){const x=g.attributes;for(const _ in x)e.update(x[_],i.ARRAY_BUFFER)}function u(g){const x=g.index,_=g.attributes.position;let m=0;if(_===void 0)return;const v=x!==null?x.count:_.count-1,E=_.count>=65535?Nd:Dd,M=new E(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){const h=x.array;m=x.version;for(let S=0,R=0;S<v;S+=3){const w=h[S+0],D=h[S+1],k=h[S+2];A[R++]=w,A[R++]=D,A[R++]=D,A[R++]=k,A[R++]=k,A[R++]=w}}else{m=_.version;for(let h=0,S=0;h<v;h+=3){const R=h+0,w=h+1,D=h+2;A[S++]=R,A[S++]=w,A[S++]=w,A[S++]=D,A[S++]=D,A[S++]=R}}M.version=m;const b=r.get(g);b&&e.remove(b),r.set(g,M)}function f(g){const x=r.get(g);if(x){const _=g.index;_!==null&&x.version<_.version&&u(g)}else u(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:f,dispose:p}}function Qm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function d(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let _=0;_<p;_++)x+=f[_];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function jm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,e,t){const n=new WeakMap,s=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let R=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*A*4*u),h=new Pd(b,M,A,u);h.type=Sn,h.needsUpdate=!0;const S=E*4;for(let w=0;w<u;w++){const D=_[w],k=m[w],L=v[w],U=M*A*4*w;for(let z=0;z<D.count;z++){const Y=z*S;p===!0&&(s.fromBufferAttribute(D,z),b[U+Y+0]=s.x,b[U+Y+1]=s.y,b[U+Y+2]=s.z,b[U+Y+3]=0),g===!0&&(s.fromBufferAttribute(k,z),b[U+Y+4]=s.x,b[U+Y+5]=s.y,b[U+Y+6]=s.z,b[U+Y+7]=0),x===!0&&(s.fromBufferAttribute(L,z),b[U+Y+8]=s.x,b[U+Y+9]=s.y,b[U+Y+10]=s.z,b[U+Y+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:h,size:new me(M,A)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tg(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const ng={[fd]:"LINEAR_TONE_MAPPING",[hd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[qo]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[_d]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function ig(i,e,t,n,s,r){const a=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new tn;d.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new xt([0,2,0,0,2,0],2));const u=new Uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(d,u),p=new iu(-1,1,1,-1,0,1);let g=null,x=null,_=!1,m,v=null,E=[],M=!1,A=performance.now();this.setSize=function(b,h){a.setSize(b,h),o!==null&&o.setSize(b,h),l!==null&&l.setSize(b,h);for(let S=0;S<E.length;S++){const R=E[S];R.setSize&&R.setSize(b,h)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;const h=a.width,S=a.height;E.length>0&&o===null&&(o=new Bn(h,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(h,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&E.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new us(h,S),r===!0&&(c.format=Kn,c.type=ds)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<E.length;w++){const D=E[w];D.setSize&&D.setSize(h,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,h){if(_||b.toneMapping===jn&&E.length===0)return!1;if(v=h,h!==null){const S=h.width,R=h.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=jn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,_=!0;const h=performance.now(),S=(h-A)/1e3;A=h;let R=a,w=o;for(let D=0;D<E.length;D++){const k=E[D];k.enabled!==!1&&(k.render(b,w,R,S),k.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},pt.getTransfer(g)===yt&&(u.defines.SRGB_TRANSFER="");const D=ng[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(v),b.render(f,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const cu=new Yt,du=new us(1,1),uu=new zd(1),fu=new Pd,hu=new Nf,pu=new kd,Pc=[],Lc=[],Ic=new Float32Array(16),Dc=new Float32Array(9),Nc=new Float32Array(4);function _s(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Pc[s];if(r===void 0&&(r=new Float32Array(s),Pc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=Lc[e];t===void 0&&(t=new Int32Array(e),Lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Nc.set(n),i.uniformMatrix2fv(this.addr,!1,Nc),Vt(t,n)}}function cg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),Vt(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),Vt(t,n)}}function ug(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function da(i){return i.version===0&&(i.compareFunction=Ad,i.needsUpdate=!0),i}function vg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=da(du):r=cu,t.setTexture2D(e||r,s)}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hu,s)}function Mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=da(uu):r=pu,t.setTextureCube(e||r,s)}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return dg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return hg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}function Eg(i,e){i.uniform1fv(this.addr,e)}function Tg(i,e){const t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function wg(i,e){const t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){const t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function Rg(i,e){const t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cg(i,e){const t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pg(i,e){const t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lg(i,e){i.uniform1iv(this.addr,e)}function Ig(i,e){i.uniform2iv(this.addr,e)}function Dg(i,e){i.uniform3iv(this.addr,e)}function Ng(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function Fg(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function kg(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=da(du):a=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zg(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hu,r[a])}function Hg(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=da(uu):a=pu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gg(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fu,r[a])}function Vg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return wg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ig;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Og;case 36295:return Fg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Wg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}}class Xg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}}class Yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function Uc(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){const n=i.name,s=n.length;for(Wa.lastIndex=0;;){const r=Wa.exec(n),a=Wa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(t,c===void 0?new Wg(o,i,e):new Xg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Yg(o),Uc(t,u)),t=u}}}class Vr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$g(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Oc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const qg=37297;let Kg=0;function Jg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Fc=new it;function Zg(i){pt._getMatrix(Fc,pt.workingColorSpace,i);const e=`mat3( ${Fc.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jg(i.getShaderSource(e),o)}else return r}function Qg(i,e){const t=Zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jg={[fd]:"Linear",[hd]:"Reinhard",[pd]:"Cineon",[qo]:"ACESFilmic",[gd]:"AgX",[_d]:"Neutral",[md]:"Custom"};function e_(i,e){const t=jg[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new N;function t_(){pt.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function i_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ns(i){return i!==""}function kc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(i){return i.replace(r_,a_)}function a_(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vo(t)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(o_,l_)}function l_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const c_={[Or]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function d_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u_={[Ci]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h_={[$o]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=d_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=f_(t),u=p_(t),f=n_(t),p=i_(r),g=s.createProgram();let x,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ns).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ns).join(`
`),_.length>0&&(_+=`
`)):(x=[Gc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),_=[Gc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?ct.tonemapping_pars_fragment:"",t.toneMapping!==jn?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Qg("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=Vo(a),a=kc(a,t),a=zc(a,t),o=Vo(o),o=kc(o,t),o=zc(o,t),a=Hc(a),o=Hc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=m+x+a,E=m+_+o,M=Oc(s,s.VERTEX_SHADER,v),A=Oc(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(w){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",U=D.trim(),z=k.trim(),Y=L.trim();let H=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{const F=Bc(s,M,"vertex"),O=Bc(s,A,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+F+`
`+O)}else U!==""?je("WebGLProgram: Program Info Log:",U):(z===""||Y==="")&&(X=!1);X&&(w.diagnostics={runnable:H,programLog:U,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:_}})}s.deleteShader(M),s.deleteShader(A),h=new Vr(s,g),S=s_(s,g)}let h;this.getUniforms=function(){return h===void 0&&b(this),h};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,qg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}let g_=0;class __{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new x_(e),t.set(e,n)),n}}class x_{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}}function v_(i){return i===Pi||i===qr||i===Kr}function S_(i,e,t,n,s,r){const a=new al,o=new __,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return l.add(h),h===0?"uv":`uv${h}`}function g(h,S,R,w,D,k){const L=w.fog,U=D.geometry,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?w.environment:null,Y=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,H=e.get(h.envMap||z,Y),X=f[h.type];let F=n.precision;h.precision!==null&&(F=n.getMaxPrecision(h.precision),F!==h.precision&&je("WebGLProgram.getParameters:",h.precision,"not supported, using",F,"instead."));const O=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=O!==void 0?O.length:0;let re=0;U.morphAttributes.position!==void 0&&(re=1),U.morphAttributes.normal!==void 0&&(re=2),U.morphAttributes.color!==void 0&&(re=3);let Ue,q,ge,Ne;if(X){const we=On[X];Ue=we.vertexShader,q=we.fragmentShader}else{Ue=h.vertexShader,q=h.fragmentShader;const we=o.getVertexShaderStage(h),lt=o.getFragmentShaderStage(h);o.update(h,we,lt),ge=we.id,Ne=lt.id}const We=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),se=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,Ie=!!h.map,Ye=!!h.matcap,Ze=!!H,K=Ze&&H.isPMREMTexture===!0,he=!!h.aoMap,de=!!h.lightMap,pe=!!h.bumpMap&&h.wireframe===!1,fe=!!h.normalMap,Xe=!!h.displacementMap,Fe=!!h.emissiveMap,ot=!!h.metalnessMap,ut=!!h.roughnessMap,ae=h.anisotropy>0,P=h.clearcoat>0,Ke=h.diffuseRoughness>0,Pe=h.dispersion>0,De=h.retroreflectivity>0,ee=h.iridescence>0,Mt=h.sheen>0,Oe=h.transmission>0,qe=ae&&!!h.anisotropyMap,C=P&&!!h.clearcoatMap,y=P&&!!h.clearcoatNormalMap,G=P&&!!h.clearcoatRoughnessMap,oe=Ke&&!!h.diffuseRoughnessMap,te=ee&&!!h.iridescenceMap,ve=ee&&!!h.iridescenceThicknessMap,Me=Mt&&!!h.sheenColorMap,Z=Mt&&!!h.sheenRoughnessMap,Q=!!h.specularMap,Se=!!h.specularColorMap,Be=!!h.specularIntensityMap,I=Oe&&!!h.transmissionMap,J=Oe&&!!h.thicknessMap,le=!!h.gradientMap,_e=!!h.alphaMap,Ee=h.alphaTest>0,Te=!!h.alphaHash,Je=!!h.extensions;let ce=jn;h.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ce=i.toneMapping);const at=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ve={shaderID:X,shaderType:h.type,shaderName:h.name,vertexShader:Ue,fragmentShader:q,defines:h.defines,customVertexShaderID:ge,customFragmentShaderID:Ne,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:F,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:se,instancingColor:se&&D.instanceColor!==null,instancingMorph:se&&D.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ie,matcap:Ye,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:K,envMapMaxLod:K?at.length-1:null,envMapSize:K?at[0].width:null,aoMap:he,lightMap:de,bumpMap:pe,normalMap:fe,displacementMap:Xe,emissiveMap:Fe,normalMapObjectSpace:fe&&h.normalMapType===nf,normalMapTangentSpace:fe&&h.normalMapType===Jr,packedNormalMap:fe&&h.normalMapType===Jr&&v_(h.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:ae,anisotropyMap:qe,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Ke,diffuseRoughnessMap:oe,dispersion:Pe,retroreflection:De,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:ve,sheen:Mt,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:Se,specularIntensityMap:Be,transmission:Oe,transmissionMap:I,thicknessMap:J,gradientMap:le,opaque:h.transparent===!1&&h.blending===Us&&h.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:Te,combine:h.combine,mapUv:Ie&&p(h.map.channel),aoMapUv:he&&p(h.aoMap.channel),lightMapUv:de&&p(h.lightMap.channel),bumpMapUv:pe&&p(h.bumpMap.channel),normalMapUv:fe&&p(h.normalMap.channel),displacementMapUv:Xe&&p(h.displacementMap.channel),emissiveMapUv:Fe&&p(h.emissiveMap.channel),metalnessMapUv:ot&&p(h.metalnessMap.channel),roughnessMapUv:ut&&p(h.roughnessMap.channel),anisotropyMapUv:qe&&p(h.anisotropyMap.channel),clearcoatMapUv:C&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(h.sheenRoughnessMap.channel),specularMapUv:Q&&p(h.specularMap.channel),specularColorMapUv:Se&&p(h.specularColorMap.channel),specularIntensityMapUv:Be&&p(h.specularIntensityMap.channel),transmissionMapUv:I&&p(h.transmissionMap.channel),thicknessMapUv:J&&p(h.thicknessMap.channel),alphaMapUv:_e&&p(h.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(fe||ae),vertexNormals:!!U.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ie||_e),fog:!!L,useFog:h.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||U.attributes.normal===void 0&&fe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ie&&h.map.isVideoTexture===!0&&pt.getTransfer(h.map.colorSpace)===yt,decodeVideoTextureEmissive:Fe&&h.emissiveMap.isVideoTexture===!0&&pt.getTransfer(h.emissiveMap.colorSpace)===yt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Tt,flipSided:h.side===cn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Je&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&h.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(h){const S=[];if(h.shaderID?S.push(h.shaderID):(S.push(h.customVertexShaderID),S.push(h.customFragmentShaderID)),h.defines!==void 0)for(const R in h.defines)S.push(R),S.push(h.defines[R]);return h.isRawShaderMaterial===!1&&(_(S,h),m(S,h)),S.push(h.customProgramCacheKey),S.join()}function _(h,S){h.push(S.precision),h.push(S.outputColorSpace),h.push(S.envMapMode),h.push(S.envMapPMREM),h.push(S.envMapMaxLod),h.push(S.envMapSize),h.push(S.mapUv),h.push(S.alphaMapUv),h.push(S.lightMapUv),h.push(S.aoMapUv),h.push(S.bumpMapUv),h.push(S.normalMapUv),h.push(S.displacementMapUv),h.push(S.emissiveMapUv),h.push(S.metalnessMapUv),h.push(S.roughnessMapUv),h.push(S.anisotropyMapUv),h.push(S.clearcoatMapUv),h.push(S.clearcoatNormalMapUv),h.push(S.clearcoatRoughnessMapUv),h.push(S.diffuseRoughnessMapUv),h.push(S.iridescenceMapUv),h.push(S.iridescenceThicknessMapUv),h.push(S.sheenColorMapUv),h.push(S.sheenRoughnessMapUv),h.push(S.specularMapUv),h.push(S.specularColorMapUv),h.push(S.specularIntensityMapUv),h.push(S.transmissionMapUv),h.push(S.thicknessMapUv),h.push(S.combine),h.push(S.fogExp2),h.push(S.sizeAttenuation),h.push(S.morphTargetsCount),h.push(S.numSunLights),h.push(S.numDirLights),h.push(S.numPointLights),h.push(S.numSpotLights),h.push(S.numSpotLightMaps),h.push(S.numHemiLights),h.push(S.numRectAreaLights),h.push(S.numSunLightShadows),h.push(S.numDirLightShadows),h.push(S.numPointLightShadows),h.push(S.numSpotLightShadows),h.push(S.numSpotLightShadowsWithMaps),h.push(S.numLightProbeGrids),h.push(S.shadowMapType),h.push(S.toneMapping),h.push(S.numClippingPlanes),h.push(S.numClipIntersection),h.push(S.depthPacking)}function m(h,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function v(h){const S=f[h.type];let R;if(S){const w=On[S];R=Ih.clone(w.uniforms)}else R=h.uniforms;return R}function E(h,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new m_(i,S,h,s),c.push(R),d.set(S,R)),R}function M(h){if(--h.usedTimes===0){const S=c.indexOf(h);c[S]=c[c.length-1],c.pop(),d.delete(h.cacheKey),h.destroy()}}function A(h){o.remove(h)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function M_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,x,_,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=_,v.group=m),e++,v}function l(f,p,g,x,_,m,v){v.reversedDepth===!0&&(_=-_);const E=o(f,p,g,x,_,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(f,p,g,x,_,m){const v=o(f,p,g,x,_,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(f,p){t.length>1&&t.sort(f||y_),n.length>1&&n.sort(p||Vc),s.length>1&&s.sort(p||Vc)}function u(){for(let f=e,p=i.length;f<p;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function b_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Wc,i.set(n,[a])):s>=r.length?(a=new Wc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new rt};break;case"SpotLight":t={position:new N,direction:new N,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function T_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w_=0;function A_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R_(i){const e=new E_,t=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new bt,a=new bt;function o(c){let d=0,u=0,f=0,p=0,g=0,x=0,_=0,m=0,v=0,E=0,M=0,A=0,b=0,h=0,S=0,R=0;c.sort(A_);for(let D=0,k=c.length;D<k;D++){const L=c[D],U=L.color,z=L.intensity,Y=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Pi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*z,u+=U.g*z,f+=U.b*z;else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=O,n.sunShadowMap[g]=H;const j=F.getViewportCount();for(let re=0;re<j;re++)n.sunShadowMatrix[x+re]=F.getMatrix(re),n.sunShadowCascade[x+re]=F._cascadeData[re];x+=j,g++}n.sun[p]=X,p++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[_]=O,n.directionalShadowMap[_]=H,n.directionalShadowMatrix[_]=L.shadow.matrix,A++}n.directional[_]=X,_++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=Y,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;const F=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,F.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=H,h++}v++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=X,E++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const F=L.shadow,O=t.get(L);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const w=n.hash;(w.sunLength!==p||w.directionalLength!==_||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==E||w.hemiLength!==M||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==h||w.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=_,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,w.sunLength=p,w.directionalLength=_,w.pointLength=m,w.spotLength=v,w.rectAreaLength=E,w.hemiLength=M,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=h,w.numSpotMaps=S,n.version=w_++)}function l(c,d){let u=0,f=0,p=0,g=0,x=0,_=0;const m=d.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const M=c[v];if(M.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const A=n.hemi[_];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Xc(i){const e=new R_(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Xc(i),e.set(s,[o])):r>=a.length?(o=new Xc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,I_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],D_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Yc=new bt,Rs=new N,Xa=new N;function N_(i,e,t){let n=new Ys;const s=new me,r=new me,a=new Ct,o=new Fh,l=new Bh,c={},d=t.maxTextureSize,u={[Ri]:cn,[cn]:Ri,[Tt]:Tt},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ne(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(b,h,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===cd&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);const R=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ls),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const L=m!==this.type;L&&h.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=b.length;U<z;U++){const Y=b[U],H=Y.shadow;if(H===void 0){je("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const X=H.getFrameExtents();s.multiply(X),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,H.mapSize.y=r.y));const F=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=F,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Is){if(Y.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Bn(s.x,s.y,{format:Pi,type:zn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new us(s.x,s.y,Sn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=ni,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=It,H.map.depthTexture.magFilter=It}else Y.isPointLight?(H.map=new _l(s.x),H.map.depthTexture=new zd(s.x,kn)):(H.map=new Bn(s.x,s.y),H.map.depthTexture=new us(s.x,s.y,kn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=ni,this.type===Or?(H.map.depthTexture.compareFunction=F?wd:Td,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=It,H.map.depthTexture.magFilter=It);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,S);const j=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let re=0;re<O;re++){const Ue=H.getCamera(re);if(Y.isPointLight){const q=H.camera,ge=H.matrix,Ne=Y.distance||q.far;Ne!==q.far&&(q.far=Ne,q.updateProjectionMatrix()),Rs.setFromMatrixPosition(Y.matrixWorld),q.position.copy(Rs),Xa.copy(q.position),Xa.add(I_[re]),q.up.copy(D_[re]),q.lookAt(Xa),q.updateMatrixWorld(),ge.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Yc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yc,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,re),i.clear();else{re===0&&(i.setRenderTarget(H.map),i.clear());const q=H.getViewport(re);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(a)}n=H.getFrustum(re),M(h,S,Ue,Y,j,this.type)}H.isPointLightShadow!==!0&&this.type===Is&&v(H,S),H.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(R,w,D)};function v(b,h){const S=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Pi,type:zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(h,null,S,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(h,null,S,p,x,null)}function E(b,h,S,R){let w=null;const D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){const k=w.uuid,L=h.uuid;let U=c[k];U===void 0&&(U={},c[k]=U);let z=U[L];z===void 0&&(z=w.clone(),U[L]=z,h.addEventListener("dispose",A)),w=z}if(w.visible=h.visible,w.wireframe=h.wireframe,R===Is?w.side=h.shadowSide!==null?h.shadowSide:h.side:w.side=h.shadowSide!==null?h.shadowSide:u[h.side],w.alphaMap=h.alphaMap,w.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,w.map=h.map,w.clipShadows=h.clipShadows,w.clippingPlanes=h.clippingPlanes,w.clipIntersection=h.clipIntersection,w.displacementMap=h.displacementMap,w.displacementScale=h.displacementScale,w.displacementBias=h.displacementBias,w.wireframeLinewidth=h.wireframeLinewidth,w.linewidth=h.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=i.properties.get(w);k.light=S}return w}function M(b,h,S,R,w,D){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Is)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const U=e.update(b),z=b.material;if(Array.isArray(z)){const Y=U.groups;for(let H=0,X=Y.length;H<X;H++){const F=Y[H],O=z[F.materialIndex];if(O&&O.visible){const j=E(b,O,R,D);b.onBeforeShadow(i,b,h,S,U,j,F),i.renderBufferDirect(S,null,U,j,b,F),b.onAfterShadow(i,b,h,S,U,j,F)}}}else if(z.visible){const Y=E(b,z,R,D);b.onBeforeShadow(i,b,h,S,U,Y,null),i.renderBufferDirect(S,null,U,Y,b,null),b.onAfterShadow(i,b,h,S,U,Y,null)}}const L=b.children;for(let U=0,z=L.length;U<z;U++)M(L[U],h,S,R,w,D)}function A(b){b.target.removeEventListener("dispose",A);for(const S in c){const R=c[S],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function U_(i,e){function t(){let I=!1;const J=new Ct;let le=null;const _e=new Ct(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!I&&(i.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){I=Ee},setClear:function(Ee,Te,Je,ce,at){at===!0&&(Ee*=ce,Te*=ce,Je*=ce),J.set(Ee,Te,Je,ce),_e.equals(J)===!1&&(i.clearColor(Ee,Te,Je,ce),_e.copy(J))},reset:function(){I=!1,le=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,le=null,_e=null,Ee=null;return{setReversed:function(Te){if(J!==Te){const Je=e.get("EXT_clip_control");Te?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),J=Te;const ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(Te){Te?xe(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Te){le!==Te&&!I&&(i.depthMask(Te),le=Te)},setFunc:function(Te){if(J&&(Te=hf[Te]),_e!==Te){switch(Te){case eo:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Te}},setLocked:function(Te){I=Te},setClear:function(Te){Ee!==Te&&(Ee=Te,J&&(Te=1-Te),i.clearDepth(Te))},reset:function(){I=!1,le=null,_e=null,Ee=null,J=!1}}}function s(){let I=!1,J=null,le=null,_e=null,Ee=null,Te=null,Je=null,ce=null,at=null;return{setTest:function(Ve){I||(Ve?xe(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ve){J!==Ve&&!I&&(i.stencilMask(Ve),J=Ve)},setFunc:function(Ve,we,lt){(le!==Ve||_e!==we||Ee!==lt)&&(i.stencilFunc(Ve,we,lt),le=Ve,_e=we,Ee=lt)},setOp:function(Ve,we,lt){(Te!==Ve||Je!==we||ce!==lt)&&(i.stencilOp(Ve,we,lt),Te=Ve,Je=we,ce=lt)},setLocked:function(Ve){I=Ve},setClear:function(Ve){at!==Ve&&(i.clearStencil(Ve),at=Ve)},reset:function(){I=!1,J=null,le=null,_e=null,Ee=null,Te=null,Je=null,ce=null,at=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},f={},p=new WeakMap,g=[],x=null,_=!1,m=null,v=null,E=null,M=null,A=null,b=null,h=null,S=new rt(0,0,0),R=0,w=!1,D=null,k=null,L=null,U=null,z=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=X>=2);let O=null,j={};const re=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),q=new Ct().fromArray(re),ge=new Ct().fromArray(Ue);function Ne(I,J,le,_e){const Ee=new Uint8Array(4),Te=i.createTexture();i.bindTexture(I,Te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<le;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(J+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Te}const We={};We[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Hs),fe(!1),Xe(Dl),xe(i.CULL_FACE),de(ls);function xe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function se(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function ue(I,J){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[I]===J?!1:(i.bindFramebuffer(I,J),f[I]=J,!0)}function Ie(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function Ye(I,J){let le=g,_e=!1;if(I){le=p.get(J),le===void 0&&(le=[],p.set(J,le));const Ee=I.textures;if(le.length!==Ee.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Je=Ee.length;Te<Je;Te++)le[Te]=i.COLOR_ATTACHMENT0+Te;le.length=Ee.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function Ze(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const K={[ns]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};K[Fu]=i.MIN,K[Bu]=i.MAX;const he={[ku]:i.ZERO,[zu]:i.ONE,[Hu]:i.SRC_COLOR,[dd]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[ud]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function de(I,J,le,_e,Ee,Te,Je,ce,at,Ve){if(I===ls){_===!0&&(se(i.BLEND),_=!1);return}if(_===!1&&(xe(i.BLEND),_=!0),I!==Nu){if(I!==m||Ve!==w){if((v!==ns||A!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,A=ns),Ve)switch(I){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",I);break}else switch(I){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",I);break}E=null,M=null,b=null,h=null,S.set(0,0,0),R=0,m=I,w=Ve}return}Ee=Ee||J,Te=Te||le,Je=Je||_e,(J!==v||Ee!==A)&&(i.blendEquationSeparate(K[J],K[Ee]),v=J,A=Ee),(le!==E||_e!==M||Te!==b||Je!==h)&&(i.blendFuncSeparate(he[le],he[_e],he[Te],he[Je]),E=le,M=_e,b=Te,h=Je),(ce.equals(S)===!1||at!==R)&&(i.blendColor(ce.r,ce.g,ce.b,at),S.copy(ce),R=at),m=I,w=!1}function pe(I,J){I.side===Tt?se(i.CULL_FACE):xe(i.CULL_FACE);let le=I.side===cn;J&&(le=!le),fe(le),I.blending===Us&&I.transparent===!1?de(ls):de(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Xe(I){I!==Iu?(xe(i.CULL_FACE),I!==k&&(I===Dl?i.cullFace(i.BACK):I===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),k=I}function Fe(I){I!==L&&(H&&i.lineWidth(I),L=I)}function ot(I,J,le){I?(xe(i.POLYGON_OFFSET_FILL),(U!==J||z!==le)&&(U=J,z=le,a.getReversed()&&(J=-J,le=-le),i.polygonOffset(J,le))):se(i.POLYGON_OFFSET_FILL)}function ut(I){I?xe(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ae(I){I===void 0&&(I=i.TEXTURE0+Y-1),O!==I&&(i.activeTexture(I),O=I)}function P(I,J,le){le===void 0&&(O===null?le=i.TEXTURE0+Y-1:le=O);let _e=j[le];_e===void 0&&(_e={type:void 0,texture:void 0},j[le]=_e),(_e.type!==I||_e.texture!==J)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(I,J||We[I]),_e.type=I,_e.texture=J)}function Ke(){const I=j[O];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function ee(){try{i.texSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){mt("WebGLState:",I)}}function oe(){try{i.texImage3D(...arguments)}catch(I){mt("WebGLState:",I)}}function te(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ve(I,J){u[I]!==J&&(i.pixelStorei(I,J),u[I]=J)}function Me(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function Z(I){ge.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ge.copy(I))}function Q(I,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let _e=le.get(I);_e===void 0&&(_e=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,_e,_e),le.set(I,_e))}function Se(I,J,le){const Ee=c.get(J).get(I);l[Ee]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,le),l[Ee]=le)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},O=null,j={},f={},l={},p=new WeakMap,g=[],x=null,_=!1,m=null,v=null,E=null,M=null,A=null,b=null,h=null,S=new rt(0,0,0),R=0,w=!1,D=null,k=null,L=null,U=null,z=null,q.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:se,bindFramebuffer:ue,getBoundFramebuffer:Ie,drawBuffers:Ye,useProgram:Ze,setBlending:de,setMaterial:pe,setFlipSided:fe,setCullFace:Xe,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ut,activeTexture:ae,bindTexture:P,unbindTexture:Ke,compressedTexImage2D:Pe,compressedTexImage3D:De,texImage2D:G,texImage3D:oe,pixelStorei:ve,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:y,texSubImage2D:ee,texSubImage3D:Mt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qe,scissor:Me,viewport:Z,reset:Be}}function O_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,d=new WeakMap,u=new Set;let f;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return _?new OffscreenCanvas(C,y):Ws("canvas")}function v(C,y,G){let oe=1;const te=qe(C);if((te.width>G||te.height>G)&&(oe=G/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ve=Math.floor(oe*te.width),Me=Math.floor(oe*te.height);f===void 0&&(f=m(ve,Me));const Z=y?m(ve,Me):f;return Z.width=ve,Z.height=Me,Z.getContext("2d").drawImage(C,0,0,ve,Me),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ve+"x"+Me+")."),Z}else return"data"in C&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function E(C){return C.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,y,G,oe,te,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.R16_EXT),G===i.SHORT&&Me&&(Z=Me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),y===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RG16_EXT),G===i.SHORT&&Me&&(Z=Me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGB16_EXT),G===i.SHORT&&Me&&(Z=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){const Q=ve?Qr:pt.getTransfer(te);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Q===yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGBA16_EXT),G===i.SHORT&&Me&&(Z=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function h(C,y){let G;return C?y===null||y===kn||y===ds?G=i.DEPTH24_STENCIL8:y===Sn?G=i.DEPTH32F_STENCIL8:y===Gs&&(G=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ds?G=i.DEPTH_COMPONENT24:y===Sn?G=i.DEPTH_COMPONENT32F:y===Gs&&(G=i.DEPTH_COMPONENT16),G}function S(C,y){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Ht?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function R(C){const y=new WeakRef(C);n.get(C).__ref=y,g.add(y),x.register(C,y,y)}function w(C){const y=n.get(C).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function D(C){L(C.target)}function k(C){U(C.target)}function L(C){C.removeEventListener("dispose",D),w(C),Y(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",k),w(C),X(C)}function z(){for(const C of g){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):L(y))}g.clear(),u.clear()}function Y(C){const y=n.get(C);if(y.__webglInit===void 0)return;const G=C.source,oe=p.get(G);if(oe){const te=oe[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(C),Object.keys(oe).length===0&&p.delete(G)}n.remove(C)}function H(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const G=C.source,oe=p.get(G);delete oe[y.__cacheKey],a.memory.textures--}function X(C){const y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let ve=0;ve<y.__webglFramebuffer[te].length;ve++)i.deleteFramebuffer(y.__webglFramebuffer[te][ve]);else i.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)i.deleteFramebuffer(y.__webglFramebuffer[te]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const oe=C.textures;for(let te=0,ve=oe.length;te<ve;te++){const Me=n.get(oe[te]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(C)}let F=0;function O(){F=0}function j(){return F}function re(C){F=C}function Ue(){const C=F;return C>=s.maxTextures&&je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function q(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ge(C,y){const G=n.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const oe=C.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function Ne(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function We(C,y){const G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function xe(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){pe(G,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const se={[$r]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},ue={[It]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[Fl]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[ef]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Ie={[rf]:i.NEVER,[Ad]:i.ALWAYS,[af]:i.LESS,[Td]:i.LEQUAL,[of]:i.EQUAL,[wd]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function Ye(C,y){let G=y.magFilter,oe=y.minFilter;if(y.type===Sn&&y.format!==ni&&y.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((G!==It||oe!==It&&oe!==pa)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=It,oe=oe!==It&&oe!==Ht&&y.mipmaps.length>0?pa:It),i.texParameteri(C,i.TEXTURE_WRAP_S,se[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,se[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,se[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ue[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ue[oe]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===It||y.minFilter!==Fl&&y.minFilter!==Pn||y.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",D),R(y));const oe=y.source;let te=p.get(oe);te===void 0&&(te={},p.set(oe,te));const ve=q(y);if(ve!==C.__cacheKey){te[ve]===void 0&&(te[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[ve].usedTimes++;const Me=te[C.__cacheKey];Me!==void 0&&(te[C.__cacheKey].usedTimes--,Me.usedTimes===0&&H(y)),C.__cacheKey=ve,C.__webglTexture=te[ve].texture}return G}function K(C,y,G){return Math.floor(Math.floor(C/G)/y)}function he(C,y,G,oe){const ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,oe,y.data);else{ve.sort((Be,I)=>Be.start-I.start);let Me=0;for(let Be=1;Be<ve.length;Be++){const I=ve[Me],J=ve[Be],le=I.start+I.count,_e=K(J.start,y.width,4),Ee=K(I.start,y.width,4);J.start<=le+1&&_e===Ee&&K(J.start+J.count-1,y.width,4)===_e?I.count=Math.max(I.count,J.start+J.count-I.start):(++Me,ve[Me]=J)}ve.length=Me+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Be=0,I=ve.length;Be<I;Be++){const J=ve[Be],le=Math.floor(J.start/4),_e=Math.ceil(J.count/4),Ee=le%y.width,Te=Math.floor(le/y.width),Je=_e,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Te,Je,ce,G,oe,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function de(C,y,G){let oe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=i.TEXTURE_3D);const te=Ze(C,y),ve=y.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+G);const Me=n.get(ve);if(ve.version!==Me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ce=pt.getPrimaries(pt.workingColorSpace),at=y.colorSpace===hi?null:pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===hi||ce===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Oe(y,Q);const Se=r.convert(y.format,y.colorSpace),Be=r.convert(y.type);let I=b(y.internalFormat,Se,Be,y.normalized,y.colorSpace,y.isVideoTexture);Ye(oe,y);let J;const le=y.mipmaps,_e=y.isVideoTexture!==!0,Ee=Me.__version===void 0||te===!0,Te=ve.dataReady,Je=S(y,Q);if(y.isDepthTexture)I=h(y.format===Kn,y.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,Se,Be,null));else if(y.isDataTexture)if(le.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,Se,Be,J.data);y.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,Q.width,Q.height),Te&&he(y,Q,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,Se,Be,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,le[0].width,le[0].height,Q.depth);for(let ce=0,at=le.length;ce<at;ce++)if(J=le[ce],y.format!==Fn)if(Se!==null)if(_e){if(Te)if(y.layerUpdates.size>0){const Ve=Tc(J.width,J.height,y.format,y.type);for(const we of y.layerUpdates){const lt=J.data.subarray(we*Ve/J.data.BYTES_PER_ELEMENT,(we+1)*Ve/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,we,J.width,J.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,Q.depth,0,J.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,Q.depth,Se,Be,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,Q.depth,0,Se,Be,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Je,I,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],y.format!==Fn?Se!==null?_e?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,J.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,J.width,J.height,Se,Be,J.data):t.texImage2D(i.TEXTURE_2D,ce,I,J.width,J.height,0,Se,Be,J.data)}else if(y.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,Q.width,Q.height,Q.depth),Te)if(y.layerUpdates.size>0){const ce=Tc(Q.width,Q.height,y.format,y.type);for(const at of y.layerUpdates){const Ve=Q.data.subarray(at*ce/Q.data.BYTES_PER_ELEMENT,(at+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Q.width,Q.height,1,Se,Be,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(y.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,Je,I,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Se,Be,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,Se,Be,Q.data);else if(y.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,Je,I,Q.width,Q.height);else{let ce=Q.width,at=Q.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,I,ce,at,0,Se,Be,null),ce>>=1,at>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),u.add(y),ce.onpaint=lt=>{const Ft=lt.changedElements;for(const yn of u)Ft.includes(yn.image)&&(yn.needsUpdate=!0)},ce.requestPaint();return}let at;try{at=ce.getElementImageDefaultSize(Q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}const Ve=Math.ceil(at.width),we=Math.ceil(at.height);if(Ve===0||we===0)return;(Ee||C.__width!==Ve||C.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,we,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ve,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(_e&&Ee){const ce=qe(le[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,ce.width,ce.height)}for(let ce=0,at=le.length;ce<at;ce++)J=le[ce],_e?Te&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se,Be,J):t.texImage2D(i.TEXTURE_2D,ce,I,Se,Be,J);y.generateMipmaps=!1}else if(_e){if(Ee){const ce=qe(Q);t.texStorage2D(i.TEXTURE_2D,Je,I,ce.width,ce.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,Se,Be,Q);E(y)&&y.mipmapsAutoUpdate===!0&&M(oe),Me.__version=ve.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,G){if(y.image.length!==6)return;const oe=Ze(C,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const ve=n.get(te);if(te.version!==ve.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);const Me=pt.getPrimaries(pt.workingColorSpace),Z=y.colorSpace===hi?null:pt.getPrimaries(y.colorSpace),Q=y.colorSpace===hi||Me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Se=y.isCompressedTexture||y.image[0].isCompressedTexture,Be=y.image[0]&&y.image[0].isDataTexture,I=[];for(let we=0;we<6;we++)!Se&&!Be?I[we]=v(y.image[we],!0,s.maxCubemapSize):I[we]=Be?y.image[we].image:y.image[we],I[we]=Oe(y,I[we]);const J=I[0],le=r.convert(y.format,y.colorSpace),_e=r.convert(y.type);let Ee=b(y.internalFormat,le,_e,y.normalized,y.colorSpace);const Te=y.isVideoTexture!==!0,Je=ve.__version===void 0||oe===!0,ce=te.dataReady;let at=S(y,J);Ye(i.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(Ee=h(y.format===Kn,y.type),Je)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,J.width,J.height,0,le,_e,null)}else if(Se){Te&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,J.width,J.height);for(let we=0;we<6;we++){Ve=I[we].mipmaps;for(let lt=0;lt<Ve.length;lt++){const Ft=Ve[lt];y.format!==Fn?le!==null?Te?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,Ft.width,Ft.height,le,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,Ft.width,Ft.height,0,Ft.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,0,0,Ft.width,Ft.height,le,_e,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt,Ee,Ft.width,Ft.height,0,le,_e,Ft.data)}}}else{if(Ve=y.mipmaps,Te&&Je){Ve.length>0&&at++;const we=qe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ee,we.width,we.height)}for(let we=0;we<6;we++)if(Be){Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,I[we].width,I[we].height,le,_e,I[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,I[we].width,I[we].height,0,le,_e,I[we].data);for(let lt=0;lt<Ve.length;lt++){const yn=Ve[lt].image[we].image;Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,yn.width,yn.height,le,_e,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,yn.width,yn.height,0,le,_e,yn.data)}}else{Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le,_e,I[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ee,le,_e,I[we]);for(let lt=0;lt<Ve.length;lt++){const Ft=Ve[lt];Te?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,0,0,le,_e,Ft.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,lt+1,Ee,le,_e,Ft.image[we])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ve.__version=te.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function fe(C,y,G,oe,te,ve){const Me=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),Q=b(G.internalFormat,Me,Z,G.normalized,G.colorSpace),Se=n.get(y),Be=n.get(G);if(Be.__renderTarget=y,!Se.__hasExternalTextures){const I=Math.max(1,y.width>>ve),J=Math.max(1,y.height>>ve);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ve,Q,I,J,y.depth,0,Me,Z,null):t.texImage2D(te,ve,Q,I,J,0,Me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,Be.__webglTexture,0,De(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,Be.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(C,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const oe=y.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,ve=h(y.stencilBuffer,te),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(y),ve,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(y),ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const oe=y.textures;for(let te=0;te<oe.length;te++){const ve=oe[te],Me=r.convert(ve.format,ve.colorSpace),Z=r.convert(ve.type),Q=b(ve.internalFormat,Me,Z,ve.normalized,ve.colorSpace);ee(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(y),Q,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,y,G){const oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(y.depthTexture);te.__renderTarget=y;const ve=oe?y.depthTexture.image[0]:y.depthTexture.image;(!te.__webglTexture||ve.width!==y.width||ve.height!==y.height)&&(ve.width=y.width,ve.height=y.height,y.depthTexture.needsUpdate=!0),oe?xe(y.depthTexture,0):ge(y.depthTexture,0);const Me=te.__webglTexture,Z=De(y),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Se=y.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ni)ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else if(y.depthTexture.format===Kn)ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,Se,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){const y=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){const te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=oe}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Fe(y.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Fe(y.__webglFramebuffer[0],C,0):Fe(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=i.createRenderbuffer(),Xe(y.__webglDepthbuffer[oe],C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=y.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Xe(y.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,y,G){const oe=n.get(C);y!==void 0&&fe(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(C)}function ae(C){const y=C.texture,G=n.get(C),oe=n.get(y);C.addEventListener("dispose",k),R(C);const te=C.textures,ve=C.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=y.version,a.memory.textures++),ve){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Z=0,Q=te.length;Z<Q;Z++){const Se=n.get(te[Z]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ee(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const Q=te[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const Se=r.convert(Q.format,Q.colorSpace),Be=r.convert(Q.type),I=b(Q.internalFormat,Se,Be,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)fe(G.__webglFramebuffer[Z][Q],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else fe(G.__webglFramebuffer[Z],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Z=0,Q=te.length;Z<Q;Z++){const Se=te[Z],Be=n.get(Se);let I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Be.__webglTexture),Ye(I,Se),fe(G.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+Z,I,0),E(Se)&&M(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,oe.__webglTexture),Ye(Z,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)fe(G.__webglFramebuffer[Q],C,y,i.COLOR_ATTACHMENT0,Z,Q);else fe(G.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Z,0);E(y)?M(Z):y.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ot(C)}function P(C){const y=C.textures;for(let G=0,oe=y.length;G<oe;G++){const te=y[G];if(E(te)&&te.mipmapsAutoUpdate===!0){const ve=A(C),Me=n.get(te).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}const Ke=[];function Pe(C){if(C.samples>0){if(ee(C)===!1){const y=C.textures,G=C.width,oe=C.height;let te=i.COLOR_BUFFER_BIT;const ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),Z=y.length>1;if(Z)for(let Se=0;Se<y.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<y.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(y[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,te,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ke.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let Se=0;Se<y.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const Be=n.get(y[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function ee(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(C){const y=a.render.frame;d.get(C)!==y&&(d.set(C,y),C.update())}function Oe(C,y){const G=C.colorSpace,oe=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Zr&&G!==hi&&(pt.getTransfer(G)===yt?(oe!==Fn||te!==gn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",G)),y}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=O,this.getTextureUnits=j,this.setTextureUnits=re,this.setTexture2D=ge,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=xe,this.rebindTextures=ut,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ee,this.dispose=z}function F_(i,e){function t(n,s=hi){let r;const a=pt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vd)return i.BYTE;if(n===Sd)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===bd)return i.ALPHA;if(n===Ed)return i.RGB;if(n===Fn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===kr||n===zr||n===Hr||n===Gr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===po||n===mo||n===go||n===_o||n===qr||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===po)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===go)return r.COMPRESSED_R11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vo||n===So||n===Mo||n===yo||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===No||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Fo||n===Kr||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class z_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ii({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends Di{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",_=new z_,m={},v=t.getContextAttributes();let E=null,M=null;const A=[],b=[],h=new me;let S=null,R=null;const w=new vn;w.viewport=new Ct;const D=new vn;D.viewport=new Ct;const k=[w,D],L=new $h;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ge=A[q];return ge===void 0&&(ge=new ba,A[q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(q){let ge=A[q];return ge===void 0&&(ge=new ba,A[q]=ge),ge.getGripSpace()},this.getHand=function(q){let ge=A[q];return ge===void 0&&(ge=new ba,A[q]=ge),ge.getHandSpace()};function Y(q){const ge=b.indexOf(q.inputSource);if(ge===-1)return;const Ne=A[ge];Ne!==void 0&&(Ne.update(q.inputSource,q.frame,c||a),Ne.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let q=0;q<A.length;q++){const ge=b[q];ge!==null&&(b[q]=null,A[q].disconnect(ge))}U=null,z=null,_.reset();for(const q in m)delete m[q];if(e.setRenderTarget(E),p=null,f=null,u=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(h.width,h.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(h),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=v.stencil?Kn:ni,We=v.stencil?ds:kn);const se={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:Fn,type:gn,depthTexture:new us(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Bn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(q){for(let ge=0;ge<q.removed.length;ge++){const Ne=q.removed[ge],We=b.indexOf(Ne);We>=0&&(b[We]=null,A[We].disconnect(Ne))}for(let ge=0;ge<q.added.length;ge++){const Ne=q.added[ge];let We=b.indexOf(Ne);if(We===-1){for(let se=0;se<A.length;se++)if(se>=b.length){b.push(Ne),We=se;break}else if(b[se]===null){b[se]=Ne,We=se;break}if(We===-1)break}const xe=A[We];xe&&xe.connect(Ne)}}function F(q,ge){ge===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ge.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ge=q.near,Ne=q.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Ne=_.depthFar)),L.near=D.near=w.near=ge,L.far=D.far=w.far=Ne,(U!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=q.layers.mask|6,w.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const We=q.parent,xe=L.cameras;F(L,We);for(let se=0;se<xe.length;se++)F(xe[se],We);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),O(q,L,We)};function O(q,ge,Ne){Ne===null?q.matrix.copy(ge.matrixWorld):(q.matrix.copy(Ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(ge.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ge.projectionMatrix),q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Xs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(q){return m[q]};let j=null;function re(q,ge){if(d=ge.getViewerPose(c||a),g=ge,d!==null){const Ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let We=!1;Ne.length!==L.cameras.length&&(L.cameras.length=0,We=!0);for(let Ie=0;Ie<Ne.length;Ie++){const Ye=Ne[Ie];let Ze=null;if(p!==null)Ze=p.getViewport(Ye);else{const he=u.getViewSubImage(f,Ye);Ze=he.viewport,Ie===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let K=k[Ie];K===void 0&&(K=new vn,K.layers.enable(Ie),K.viewport=new Ct,k[Ie]=K),K.matrix.fromArray(Ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ie===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),We===!0&&L.cameras.push(K)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Ie=u.getDepthInformation(Ne[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(Ie,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<Ne.length;Ie++){const Ye=Ne[Ie].camera;if(Ye){let Ze=m[Ye];Ze||(Ze=new Hd,m[Ye]=Ze);const K=u.getCameraImage(Ye);Ze.sourceTexture=K}}}}for(let Ne=0;Ne<A.length;Ne++){const We=b[Ne],xe=A[Ne];We!==null&&xe!==void 0&&xe.update(We,ge,c||a)}j&&j(q,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}const Ue=new su;Ue.setAnimationLoop(re),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}}const G_=new bt,mu=new it;mu.set(-1,0,0,0,1,0,0,0,1);function V_(i,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,jd(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,v,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),d(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),f(_,m),m.isMeshPhysicalMaterial&&p(_,m,M)):m.isMeshMatcapMaterial?(r(_,m),g(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),x(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,v,E):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===cn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===cn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const v=e.get(m),E=v.envMap,M=v.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(mu),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,v,E){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*v,_.scale.value=E*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function d(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function p(_,m,v){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,m){m.matcap&&(_.matcap.value=m.matcap)}function x(_,m){const v=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,e,t,n){let s={},r={};function a(v,E){const M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",_));const A=E.program;n.updateUBOMapping(v,A);const b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const E=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){const E=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,h=M.length;b<h;b++){const S=M[b];if(Array.isArray(S))for(let R=0,w=S.length;R<w;R++)d(S[R],b,R,A);else d(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,E,M,A){if(f(v,E,M,A)===!0){const b=v.__offset,h=v.value;if(Array.isArray(h)){let S=0;for(let R=0;R<h.length;R++){const w=h[R],D=x(w,!0);u(w,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(h,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function f(v,E,M,A){const b=v.value,h=E+"_"+M;if(Array.isArray(b)){A[h]===void 0&&(A[h]=[]);const S=A[h];let R=!1;for(let w=0;w<b.length;w++)p(b[w],S,w)===!0&&(R=!0);return R}return p(b,A,h)}function p(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{const A=E[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const E=v.uniforms;let M=0;const A=16;for(let h=0,S=E.length;h<S;h++){const R=Array.isArray(E[h])?E[h]:[E[h]];for(let w=0,D=R.length;w<D;w++){const k=R[w],L=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(E[h])||Array.isArray(k.value);let z=M;for(let H=0,X=L.length;H<X;H++){const F=L[H],O=x(F,U),j=M%A,re=j%O.boundary,Ue=j+re;M+=re,Ue!==0&&A-Ue<O.storage&&(M+=A-Ue),H===0&&(z=M),M+=O.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((M-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}const b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function x(v,E){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(v){const E=v.target;E.removeEventListener("dispose",_),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}const X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Y_(){return Nn===null&&(Nn=new Bd(X_,16,16,Pi,zn),Nn.name="DFG_LUT",Nn.minFilter=Ht,Nn.magFilter=Ht,Nn.wrapS=Zn,Nn.wrapT=Zn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class $_{constructor(e={}){const{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=p,_=new Set([tl,el,jo]),m=new Set([gn,kn,Gs,ds,Jo,Zo]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const h=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let D=!1,k=null,L=null,U=null,z=null;this._outputColorSpace=Ot;let Y=0,H=0,X=null,F=-1,O=null;const j=new Ct,re=new Ct;let Ue=null;const q=new rt(0);let ge=0,Ne=t.width,We=t.height,xe=1,se=null,ue=null;const Ie=new Ct(0,0,Ne,We),Ye=new Ct(0,0,Ne,We);let Ze=!1;const K=new Ys,he=new ll;let de=!1,pe=!1;const fe=new bt,Xe=new N,Fe=new Ct,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function ae(){return X===null?xe:1}let P=n;function Ke(T,B){return t.getContext(T,B)}let Pe,De,ee,Mt,Oe,qe,C,y,G,oe,te,ve,Me,Z,Q,Se,Be,I,J,le,_e,Ee,Te;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",we,!1),P===null){const B="webgl2";if(P=Ke(B,T),P===null)throw Ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),mt("WebGLRenderer: "+T.message),T}function Je(){Pe=new Jm(P),Pe.init(),_e=new F_(P,Pe),De=new km(P,Pe,e,_e),ee=new U_(P,Pe),De.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),L=P.createFramebuffer(),U=P.createFramebuffer(),z=P.createFramebuffer(),Mt=new jm(P),Oe=new M_,qe=new O_(P,Pe,ee,Oe,De,_e,Mt),C=new Km(w),y=new Zh(P),Ee=new Fm(P,y),G=new Zm(P,y,Mt,Ee),oe=new tg(P,G,y,Ee,Mt),I=new eg(P,De,qe),Q=new zm(Oe),te=new S_(w,C,Pe,De,Ee,Q),ve=new V_(w,Oe),Me=new b_,Z=new C_(Pe),Be=new Om(w,C,ee,oe,g,l),Se=new N_(w,oe,De),Te=new W_(P,Mt,De,ee),J=new Bm(P,Pe,Mt),le=new Qm(P,Pe,Mt),Mt.programs=te.programs,w.capabilities=De,w.extensions=Pe,w.properties=Oe,w.renderLists=Me,w.shadowMap=Se,w.state=ee,w.info=Mt}x!==gn&&(R=new ig(x,t.width,t.height,o,s,r));const ce=new H_(w,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(Ne,We,!1))},this.getSize=function(T){return T.set(Ne,We)},this.setSize=function(T,B,$=!0){if(ce.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=T,We=B,t.width=Math.floor(T*xe),t.height=Math.floor(B*xe),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Ne*xe,We*xe).floor()},this.setDrawingBufferSize=function(T,B,$){Ne=T,We=B,xe=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===gn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,B,$,V){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,B,$,V),ee.viewport(j.copy(Ie).multiplyScalar(ae()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,B,$,V){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,B,$,V),ee.scissor(re.copy(Ye).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(T){ee.setScissorTest(Ze=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let V=0;if(T){let W=!1;if(X!==null){const ye=X.texture.format;W=_.has(ye)}if(W){const ye=X.texture.type,ze=m.has(ye),be=Be.getClearColor(),Le=Be.getClearAlpha(),$e=be.r,Qe=be.g,ht=be.b;ze?(v[0]=$e,v[1]=Qe,v[2]=ht,v[3]=Le,P.clearBufferuiv(P.COLOR,0,v)):(E[0]=$e,E[1]=Qe,E[2]=ht,E[3]=Le,P.clearBufferiv(P.COLOR,0,E))}else V|=P.COLOR_BUFFER_BIT}B&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),R!==null&&R.dispose(),Be.dispose(),Me.dispose(),Z.dispose(),qe.dispose(),Oe.dispose(),C.dispose(),oe.dispose(),G.dispose(),Ee.dispose(),Te.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",bl),ce.removeEventListener("sessionend",El),_i.stop()};function at(T){T.preventDefault(),jr("WebGLRenderer: Context Lost."),D=!0}function Ve(){jr("WebGLRenderer: Context Restored."),D=!1;const T=Mt.autoReset,B=Se.enabled,$=Se.autoUpdate,V=Se.needsUpdate,W=Se.type;Je(),Mt.autoReset=T,Se.enabled=B,Se.autoUpdate=$,Se.needsUpdate=V,Se.type=W}function we(T){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){const B=T.target;B.removeEventListener("dispose",lt),Ft(B)}function Ft(T){yn(T),Oe.remove(T)}function yn(T){const B=Oe.get(T).programs;B!==void 0&&(B.forEach(function($){te.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,V,W,ye){B===null&&(B=ot);const ze=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=Cu(T,B,$,V,W);ee.setMaterial(V,ze);let Le=$.index,$e=1;if(V.wireframe===!0){if(Le=G.getWireframeAttribute($),Le===void 0)return;$e=2}const Qe=$.drawRange,ht=$.attributes.position;let Ge=Qe.start*$e,ft=(Qe.start+Qe.count)*$e;ye!==null&&(Ge=Math.max(Ge,ye.start*$e),ft=Math.min(ft,(ye.start+ye.count)*$e)),Le!==null?(Ge=Math.max(Ge,0),ft=Math.min(ft,Le.count)):ht!=null&&(Ge=Math.max(Ge,0),ft=Math.min(ft,ht.count));const Lt=ft-Ge;if(Lt<0||Lt===1/0)return;Ee.setup(W,V,be,$,Le);let At,wt=J;if(Le!==null&&(At=y.get(Le),wt=le,wt.setIndex(At)),W.isMesh)V.wireframe===!0?(ee.setLineWidth(V.wireframeLinewidth*ae()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(W.isLine){let Kt=V.linewidth;Kt===void 0&&(Kt=1),ee.setLineWidth(Kt*ae()),W.isLineSegments?wt.setMode(P.LINES):W.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else W.isPoints?wt.setMode(P.POINTS):W.isSprite&&wt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Kt=W._multiDrawStarts,He=W._multiDrawCounts,sn=W._multiDrawCount,vt=Le?y.get(Le).bytesPerElement:1,xi=Oe.get(V).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)xi.setValue(P,"_gl_DrawID",Jt),wt.render(Kt[Jt]/vt,He[Jt])}else if(W.isInstancedMesh)wt.renderInstances(Ge,Lt,W.count);else if($.isInstancedBufferGeometry){const Kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,Kt);wt.renderInstances(Ge,Lt,He)}else wt.render(Ge,Lt)};function yl(T,B,$,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),de===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,xs(T,B,V),T.side=Ri,T.needsUpdate=!0,xs(T,B,V),T.side=Tt):xs(T,B,V)}this.compile=function(T,B,$=null){$===null&&($=T),k!==null&&k.renderStart(T,B,$),b=Z.get($),b.init(B),S.push(b),$.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),de===!0&&Q.setGlobalState(this.clippingPlanes,B),k!==null&&Se.render(b.state.shadowsArray,$,B);const V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){const be=ye[ze];yl(be,$,B,W),V.add(be)}else yl(ye,$,B,W),V.add(ye)}),b=S.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,B,$=null){const V=this.compile(T,B,$);return new Promise(W=>{function ye(){if(V.forEach(function(ze){const Le=Oe.get(ze).currentProgram;(Le===void 0||Le.isReady())&&V.delete(ze)}),V.size===0){W(T);return}setTimeout(ye,10)}Pe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let fa=null;function Au(T){fa&&fa(T)}function bl(){_i.stop()}function El(){_i.start()}const _i=new su;_i.setAnimationLoop(Au),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(T){fa=T,ce.setAnimationLoop(T),T===null?_i.stop():_i.start()},ce.addEventListener("sessionstart",bl),ce.addEventListener("sessionend",El),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,B);const $=ce.enabled===!0&&ce.isPresenting===!0,V=R!==null&&(X===null||$)&&R.begin(w,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,B,X),b=Z.get(T,S.length),b.init(B),b.state.textureUnits=qe.getTextureUnits(),S.push(b),fe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?he.setFromArrayCamera(B):K.setFromProjectionMatrix(fe,Cn,B.reversedDepth),pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,pe),A=Me.get(T,h.length),A.init(),h.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ze=w.xr.getDepthSensingMesh();ze!==null&&ha(ze,B,-1/0,w.sortObjects)}ha(T,B,0,w.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(se,ue),ut=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ut&&Be.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();const W=b.state.shadowsArray;if(Se.render(W,T,B),de===!0&&Q.endShadows(),(V&&R.hasRenderPass())===!1){const ze=A.opaque,be=A.transmissive;if(b.setupLights(),B.isArrayCamera){const Le=B.cameras;if(be.length>0)for(let $e=0,Qe=Le.length;$e<Qe;$e++){const ht=Le[$e];wl(ze,be,T,ht)}ut&&Be.render(T);for(let $e=0,Qe=Le.length;$e<Qe;$e++){const ht=Le[$e];Tl(A,T,ht,ht.viewport)}}else be.length>0&&wl(ze,be,T,B),ut&&Be.render(T),Tl(A,T,B)}X!==null&&H===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),V&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,B),Ee.resetDefaultState(),F=-1,O=null,S.pop(),S.length>0?(b=S[S.length-1],qe.setTextureUnits(b.state.textureUnits),de===!0&&Q.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,h.pop(),h.length>0?A=h[h.length-1]:A=null,k!==null&&k.renderEnd()};function ha(T,B,$,V){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const ze=B.isArrayCamera?he:K;if(!T.frustumCulled||T.intersectsFrustum(ze)){V&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);const be=oe.update(T),Le=T.material;Le.visible&&A.push(T,be,Le,$,Fe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const ze=B.isArrayCamera?he:K;if(!T.frustumCulled||T.intersectsFrustum(ze)){const be=oe.update(T),Le=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fe.copy(be.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(Le)){const $e=be.groups;for(let Qe=0,ht=$e.length;Qe<ht;Qe++){const Ge=$e[Qe],ft=Le[Ge.materialIndex];ft&&ft.visible&&A.push(T,be,ft,$,Fe.z,Ge,B)}}else Le.visible&&A.push(T,be,Le,$,Fe.z,null,B)}}}const ye=T.children;for(let ze=0,be=ye.length;ze<be;ze++)ha(ye[ze],B,$,V)}function Tl(T,B,$,V){const{opaque:W,transmissive:ye,transparent:ze}=T;b.setupLightsView($),de===!0&&Q.setGlobalState(w.clippingPlanes,$),V&&ee.viewport(j.copy(V)),W.length>0&&Qs(W,B,$),ye.length>0&&Qs(ye,B,$),ze.length>0&&Qs(ze,B,$),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function wl(T,B,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const Ge=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Ge?zn:gn,minFilter:Pn,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const ye=b.state.transmissionRenderTarget[V.id],ze=V.viewport||j;ye.setSize(ze.z*w.transmissionResolutionScale,ze.w*w.transmissionResolutionScale);const be=w.getRenderTarget(),Le=w.getActiveCubeFace(),$e=w.getActiveMipmapLevel();w.setRenderTarget(ye),w.getClearColor(q),ge=w.getClearAlpha(),ge<1&&w.setClearColor(16777215,.5),w.clear(),ut&&Be.render($);const Qe=w.toneMapping;w.toneMapping=jn;const ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),de===!0&&Q.setGlobalState(w.clippingPlanes,V),Qs(T,$,V),qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ft=0,Lt=B.length;ft<Lt;ft++){const At=B[ft],{object:wt,geometry:Kt,material:He,group:sn}=At;if(He.side===Tt&&wt.layers.test(V.layers)){const vt=He.side;He.side=cn,He.needsUpdate=!0,Al(wt,$,V,Kt,He,sn),He.side=vt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(qe.updateMultisampleRenderTarget(ye),qe.updateRenderTargetMipmap(ye))}w.setRenderTarget(be,Le,$e),w.setClearColor(q,ge),ht!==void 0&&(V.viewport=ht),w.toneMapping=Qe}function Qs(T,B,$){const V=B.isScene===!0?B.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){const ze=T[W],{object:be,geometry:Le,group:$e}=ze;let Qe=ze.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),be.layers.test($.layers)&&Al(be,B,$,Le,Qe,$e)}}function Al(T,B,$,V,W,ye){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(w,B,$,V,W,ye),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(w,B,$,V,T,ye),W.transparent===!0&&W.side===Tt&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,w.renderBufferDirect($,B,V,W,T,ye),W.side=Ri,W.needsUpdate=!0,w.renderBufferDirect($,B,V,W,T,ye),W.side=Tt):w.renderBufferDirect($,B,V,W,T,ye),T.onAfterRender(w,B,$,V,W,ye)}function Rl(T){let B=0;for(const $ of T)$.texture!==null&&B++;return B}function xs(T,B,$){B.isScene!==!0&&(B=ot);const V=Oe.get(T),W=b.state.lights,ye=b.state.shadowsArray,ze=W.state.version,be=te.getParameters(T,W.state,ye,B,$,b.state.lightProbeGridArray),Le=te.getProgramCacheKey(be);let $e=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",lt),$e=new Map,V.programs=$e,V.programVariants=new Map);let ht=$e.get(Le);if(ht!==void 0){if(V.currentProgram===ht&&V.lightsStateVersion===ze)return Pl(T,be),ht}else be.uniforms=te.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,be),T.onBeforeCompile(be,w),ht=te.acquireProgram(be,Le),$e.set(Le,ht),V.uniforms=be.uniforms;const Ge=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),Pl(T,be),V.needsLights=Lu(T),V.lightsStateVersion=ze,V.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.sunLights.value=W.state.sun,Ge.sunLightShadows.value=W.state.sunShadow,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.sunShadowMatrix.value=W.state.sunShadowMatrix,Ge.sunShadowCascade.value=W.state.sunShadowCascade,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Rl(b.state.lightProbeGridArray),V.currentProgram=ht,V.uniformsList=null,ht}function Ru(T,B,$,V,W){const ye=Oe.get(T),ze=ye.currentProgram.id+","+V+","+W;let be=ye.programVariants.get(ze);return be===void 0?(be=xs(T,B,$),ye.programVariants.set(ze,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),be}function Cl(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Vr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Pl(T,B){const $=Oe.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Cu(T,B,$,V,W){B.isScene!==!0&&(B=ot),qe.resetTextureUnits();const ye=B.fog,ze=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,be=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$e=C.get(V.envMap||ze,Le),Qe=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ge=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color;let At=jn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(At=w.toneMapping);const wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Kt=wt!==void 0?wt.length:0,He=Oe.get(V),sn=b.state.lights;if(de===!0&&(pe===!0||T!==O)){const Rt=T===O&&V.id===F;Q.setState(V,T,Rt)}let vt=!1,xi=!1;V.version===He.__version?He.needsLights&&He.lightsStateVersion!==sn.state.version||W.isBatchedMesh&&He.batching===!1||!W.isBatchedMesh&&He.batching===!0||W.isBatchedMesh&&He.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&He.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&He.instancing===!1||!W.isInstancedMesh&&He.instancing===!0||W.isSkinnedMesh&&He.skinning===!1||!W.isSkinnedMesh&&He.skinning===!0||W.isInstancedMesh&&He.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&He.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&He.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&He.instancingMorph===!1&&W.morphTexture!==null||He.envMap!==$e||V.fog===!0&&He.fog!==ye||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Q.numPlanes||He.numIntersection!==Q.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==ht||He.morphTargets!==Ge||He.morphNormals!==ft||He.morphColors!==Lt||He.morphTargetsCount!==Kt||He.numLightProbeGrids!==Rl(b.state.lightProbeGridArray)?vt=!0:(He.outputColorSpace!==be||He.toneMapping!==At)&&(xi=!0):(vt=!0,He.__version=V.version);let Jt=He.currentProgram;(vt===!0||xi===!0)&&(Jt=xi===!0?Ru(V,B,W,be,At):xs(V,B,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Jt,He));let js=!1,oi=!1,vi=!1;const gt=Jt.getUniforms(),Wt=He.uniforms;if(ee.useProgram(Jt.program)&&(js=!0,oi=!0,vi=!0),V.id!==F&&(F=V.id,oi=!0),js||O!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(P,"projectionMatrix",T.projectionMatrix),gt.setValue(P,"viewMatrix",T.matrixWorldInverse);const zt=gt.map.cameraPosition;zt!==void 0&&zt.setValue(P,Xe.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&gt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,oi=!0,vi=!0)}if(He.needsLights&&(sn.state.sunShadowMap.length>0&&gt.setValue(P,"sunShadowMap",sn.state.sunShadowMap,qe),sn.state.directionalShadowMap.length>0&&gt.setValue(P,"directionalShadowMap",sn.state.directionalShadowMap,qe),sn.state.spotShadowMap.length>0&&gt.setValue(P,"spotShadowMap",sn.state.spotShadowMap,qe),sn.state.pointShadowMap.length>0&&gt.setValue(P,"pointShadowMap",sn.state.pointShadowMap,qe)),W.isSkinnedMesh){gt.setOptional(P,W,"bindMatrix"),gt.setOptional(P,W,"bindMatrixInverse");const Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),gt.setValue(P,"boneTexture",Rt.boneTexture,qe))}W.isBatchedMesh&&(gt.setOptional(P,W,"batchingTexture"),gt.setValue(P,"batchingTexture",W._matricesTexture,qe),gt.setOptional(P,W,"batchingIdTexture"),gt.setValue(P,"batchingIdTexture",W._indirectTexture,qe),gt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(P,"batchingColorTexture",W._colorsTexture,qe));const bn=$.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&I.update(W,$,Jt),(oi||He.receiveShadow!==W.receiveShadow)&&(He.receiveShadow=W.receiveShadow,gt.setValue(P,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Wt.envMapIntensity.value=B.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Y_()),oi){if(gt.setValue(P,"toneMappingExposure",w.toneMappingExposure),He.needsLights&&Pu(Wt,vi),ye&&V.fog===!0&&ve.refreshFogUniforms(Wt,ye),ve.refreshMaterialUniforms(Wt,V,xe,We,b.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Rt=M;let zt=0;for(const Ln of b.state.lightProbeGridArray)Ln.texture!==null&&(Rt.textures[zt]=Ln.texture,Rt.min[zt]=Ln.boundingBox.min,Rt.max[zt]=Ln.boundingBox.max,Rt.resolution[zt]=Ln.resolution,Rt.intensity[zt]=Ln.intensity,zt++);for(const Ln in Rt)Rt[Ln].length=zt;Wt.probesSH.value=Rt.textures,Wt.probesMin.value=Rt.min,Wt.probesMax.value=Rt.max,Wt.probesResolution.value=Rt.resolution,Wt.probesIntensity.value=Rt.intensity}Vr.upload(P,Cl(He),Wt,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Vr.upload(P,Cl(He),Wt,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(P,"center",W.center),gt.setValue(P,"modelViewMatrix",W.modelViewMatrix),gt.setValue(P,"normalMatrix",W.normalMatrix),gt.setValue(P,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Rt=V.uniformsGroups;for(let zt=0,Ln=Rt.length;zt<Ln;zt++){const Il=Rt[zt];Te.update(Il,Jt),Te.bind(Il,Jt)}}return Jt}function Pu(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Lu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,B,$){const V=Oe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=B,Oe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const $=Oe.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){X=T,Y=B,H=$;let V=null,W=!1,ye=!1;if(T){const be=Oe.get(T);if(be.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(P.FRAMEBUFFER,be.__webglFramebuffer),j.copy(T.viewport),re.copy(T.scissor),Ue=T.scissorTest,ee.viewport(j),ee.scissor(re),ee.setScissorTest(Ue),F=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(be.__hasExternalTextures)qe.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Qe=T.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Oe.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const $e=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[B])?V=$e[B][$]:V=$e[B],W=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[$]:V=$e,j.copy(T.viewport),re.copy(T.scissor),Ue=T.scissorTest}else j.copy(Ie).multiplyScalar(xe).round(),re.copy(Ye).multiplyScalar(xe).round(),Ue=Ze;if($!==0&&(V=L),ee.bindFramebuffer(P.FRAMEBUFFER,V)&&ee.drawBuffers(T,V),ee.viewport(j),ee.scissor(re),ee.setScissorTest(Ue),W){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,$)}else if(ye){const be=B;for(let Le=0;Le<T.textures.length;Le++){const $e=Oe.get(T.textures[Le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Le,$e.__webglTexture,$,be)}}else if(T!==null&&$!==0){const be=Oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,$)}F=-1};function Ll(T){const B=Oe.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=De.textureFormatReadable(T.format),B.__typeReadable=De.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,V,W,ye,ze,be=0){if(!(T&&T.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le){const $e=ee.getBoundFramebuffer(P.READ_FRAMEBUFFER);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Le);try{const Qe=T.textures[be],ht=Qe.format,Ge=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ft=Ll(Qe);if(ft.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-V&&$>=0&&$<=T.height-W&&P.readPixels(B,$,V,W,_e.convert(ht),_e.convert(Ge),ye)}finally{ee.bindFramebuffer(P.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,V,W,ye,ze,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le)if(B>=0&&B<=T.width-V&&$>=0&&$<=T.height-W){const $e=ee.getBoundFramebuffer(P.READ_FRAMEBUFFER);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Le);const Qe=T.textures[be],ht=Qe.format,Ge=Qe.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be);const ft=Ll(Qe);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,ye.byteLength,P.STREAM_READ),P.readPixels(B,$,V,W,_e.convert(ht),_e.convert(Ge),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(P.READ_FRAMEBUFFER,$e);const At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ff(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ye),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Lt),P.deleteSync(At),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){const V=Math.pow(2,-$),W=Math.floor(T.image.width*V),ye=Math.floor(T.image.height*V),ze=B!==null?B.x:0,be=B!==null?B.y:0;qe.setTexture2D(T,0),ee.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,ze,be,W,ye),ee.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,V=null,W=0,ye=0){let ze,be,Le,$e,Qe,ht,Ge,ft,Lt;const At=T.isCompressedTexture?T.mipmaps[ye]:T.image;if($!==null)ze=$.max.x-$.min.x,be=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,$e=$.min.x,Qe=$.min.y,ht=$.isBox3?$.min.z:0;else{const gt=Math.pow(2,-W);ze=Math.floor(T.width*gt),be=Math.floor(T.height*gt),T.isDataArrayTexture?Le=At.depth:T.isData3DTexture?Le=Math.floor(At.depth*gt):Le=1,$e=0,Qe=0,ht=0}V!==null?(Ge=V.x,ft=V.y,Lt=V.z):(Ge=0,ft=0,Lt=0);const wt=_e.convert(B.format),Kt=_e.convert(B.type);let He;B.isData3DTexture?(qe.setTexture3D(B,0),He=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),He=P.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),He=P.TEXTURE_2D),ee.activeTexture(P.TEXTURE0),ee.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),ee.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ee.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const sn=ee.getParameter(P.UNPACK_ROW_LENGTH),vt=ee.getParameter(P.UNPACK_IMAGE_HEIGHT),xi=ee.getParameter(P.UNPACK_SKIP_PIXELS),Jt=ee.getParameter(P.UNPACK_SKIP_ROWS),js=ee.getParameter(P.UNPACK_SKIP_IMAGES);ee.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),ee.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),ee.pixelStorei(P.UNPACK_SKIP_PIXELS,$e),ee.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),ee.pixelStorei(P.UNPACK_SKIP_IMAGES,ht);const oi=T.isDataArrayTexture||T.isData3DTexture,vi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const gt=Oe.get(T),Wt=Oe.get(B),bn=Oe.get(gt.__renderTarget),Rt=Oe.get(Wt.__renderTarget);ee.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let zt=0;zt<Le;zt++)oi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,W,ht+zt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,ye,Lt+zt)),P.blitFramebuffer($e,Qe,$e+ze,Qe+be,Ge,ft,Ge+ze,ft+be,P.DEPTH_BUFFER_BIT,P.NEAREST);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Oe.has(T)){const gt=Oe.get(T),Wt=Oe.get(B);ee.bindFramebuffer(P.READ_FRAMEBUFFER,U),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let bn=0;bn<Le;bn++)oi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,W,ht+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gt.__webglTexture,W),vi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Lt+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wt.__webglTexture,ye),W!==0?P.blitFramebuffer($e,Qe,$e+ze,Qe+be,Ge,ft,Ge+ze,ft+be,P.COLOR_BUFFER_BIT,P.NEAREST):vi?P.copyTexSubImage3D(He,ye,Ge,ft,Lt+bn,$e,Qe,ze,be):P.copyTexSubImage2D(He,ye,Ge,ft,$e,Qe,ze,be);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vi?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(He,ye,Ge,ft,Lt,ze,be,Le,wt,Kt,At.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(He,ye,Ge,ft,Lt,At.width,At.height,Le,wt,At.data):P.texSubImage3D(He,ye,Ge,ft,Lt,ze,be,Le,wt,Kt,At):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ye,Ge,ft,ze,be,wt,Kt,At.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ye,Ge,ft,At.width,At.height,wt,At.data):P.texSubImage2D(P.TEXTURE_2D,ye,Ge,ft,ze,be,wt,Kt,At);ee.pixelStorei(P.UNPACK_ROW_LENGTH,sn),ee.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt),ee.pixelStorei(P.UNPACK_SKIP_PIXELS,xi),ee.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),ee.pixelStorei(P.UNPACK_SKIP_IMAGES,js),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(He),ee.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){Y=0,H=0,X=null,ee.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class q_ extends Id{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Dt;e.deleteAttribute("uv");const t=new tt({side:cn}),n=new tt,s=new nu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new rs(e,n,6),o=new qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new ne(e,ts(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ne(e,ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new ne(e,ts(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new ne(e,ts(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new ne(e,ts(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new ne(e,ts(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ts(i){return new Oh({color:0,emissive:16777215,emissiveIntensity:i})}const K_=JSON.parse(`[{"id":"vv_001","type":"lifestyle","text":"Become a Highly-Respected Doctor","points":25},{"id":"vv_002","type":"lifestyle","text":"Create Cutting-Edge Software","points":20},{"id":"vv_003","type":"lifestyle","text":"Become an Inspirational Teacher","points":25},{"id":"vv_004","type":"lifestyle","text":"Design Architectural Masterpieces","points":20},{"id":"vv_005","type":"lifestyle","text":"Join the Thriving Gig Economy","points":10},{"id":"vv_006","type":"lifestyle","text":"Build a Profitable Online Business","points":15},{"id":"vv_007","type":"lifestyle","text":"Create Innovative Mobile Apps","points":20},{"id":"vv_008","type":"lifestyle","text":"Develop and Sell Engaging Online Courses","points":20},{"id":"vv_009","type":"lifestyle","text":"Write a Best-Selling Novel or Memoir","points":15},{"id":"vv_010","type":"lifestyle","text":"Launch a Popular Podcast","points":15},{"id":"vv_011","type":"lifestyle","text":"Master Homebrewing and Share Your Craft","points":10},{"id":"vv_012","type":"lifestyle","text":"Become a Talented Amateur Photographer","points":10},{"id":"vv_013","type":"lifestyle","text":"Teach and Perform Salsa Dancing","points":10},{"id":"vv_014","type":"lifestyle","text":"Create and Sell Urban Gardening Kits","points":15},{"id":"vv_015","type":"lifestyle","text":"Design and Market Unique Board Games","points":15},{"id":"vv_016","type":"lifestyle","text":"Learn Calligraphy and Sell Custom Artwork","points":10},{"id":"vv_017","type":"lifestyle","text":"Become a Skilled Chef and Sell Recipe Books","points":15},{"id":"vv_018","type":"lifestyle","text":"Travel, Blog, and Sell Travel Guides","points":15},{"id":"vv_019","type":"lifestyle","text":"Restore and Sell Vintage Cars","points":10},{"id":"vv_020","type":"lifestyle","text":"Teach and Sell Scuba Diving Experiences","points":10},{"id":"vv_021","type":"lifestyle","text":"Own and Operate a Luxury Vineyard","points":10},{"id":"vv_022","type":"lifestyle","text":"Explore the World on a Private Yacht","points":10},{"id":"vv_023","type":"lifestyle","text":"Invest in and Restore Historic Properties","points":20},{"id":"vv_024","type":"lifestyle","text":"Establish a High-end Art Gallery and Collection","points":15},{"id":"vv_025","type":"lifestyle","text":"Host Exclusive Charity Galas and Events","points":20},{"id":"vv_026","type":"lifestyle","text":"Enjoy a World Tour of Prestigious Golf Courses","points":10},{"id":"vv_027","type":"lifestyle","text":"Indulge in Gourmet Culinary Tours Around the Globe","points":10},{"id":"vv_028","type":"lifestyle","text":"Start a Creative Writing Circle and Share Stories","points":10},{"id":"vv_029","type":"lifestyle","text":"Engage in Daily Meditation and Mindfulness Practices","points":10},{"id":"vv_030","type":"lifestyle","text":"Explore Hiking Trails and Discover Nature's Beauty","points":10},{"id":"vv_031","type":"lifestyle","text":"Join a Local Community Service Group and Volunteer","points":15},{"id":"vv_032","type":"lifestyle","text":"Learn and Practice Origami with Recycled Paper","points":10},{"id":"vv_033","type":"lifestyle","text":"Attend Exclusive Film Premieres and Red Carpet Events","points":10},{"id":"vv_034","type":"lifestyle","text":"Embark on a Luxury African Safari Adventure","points":10},{"id":"vv_035","type":"lifestyle","text":"Learn to Fly a Private Plane","points":10},{"id":"vv_036","type":"lifestyle","text":"Enjoy Private Ski Chalet Getaways in Exclusive Resorts","points":10},{"id":"vv_037","type":"lifestyle","text":"Become a Professional Meme Creator","points":5},{"id":"vv_038","type":"lifestyle","text":"Open an Art Gallery for Paintings by Animals","points":5},{"id":"vv_039","type":"lifestyle","text":"Start a Disco Dance Club for Robots","points":5},{"id":"vv_040","type":"lifestyle","text":"Launch a Detective Agency for Lost Socks","points":5},{"id":"vv_041","type":"lifestyle","text":"Participate in Illegal Street Racing","points":-15},{"id":"vv_042","type":"lifestyle","text":"Quit Your Job to Become a Full-Time Conspiracy Theorist","points":-20},{"id":"vv_043","type":"lifestyle","text":"Start a Collection of Exotic, Venomous Pets","points":-10},{"id":"vv_044","type":"lifestyle","text":"Putting Your Entire Fortune in a Shady Cryptocurrency","points":-20},{"id":"vv_045","type":"lifestyle","text":"Attempt to Break World Records for Unhealthy Food Consumption","points":-10},{"id":"vv_046","type":"lifestyle","text":"Pursue a Career as a Professional Couch Potato","points":-15},{"id":"vv_047","type":"lifestyle","text":"Being a Self-Proclaimed Vampire Hunter","points":-15},{"id":"vv_048","type":"lifestyle","text":"Doing World Tours of Haunted Dollhouses","points":-20},{"id":"vv_049","type":"lifestyle","text":"Having a Collection of Over 10,000 Socks with Faces","points":-10},{"id":"vv_050","type":"lifestyle","text":"Training a Team of Squirrels to Become Your Personal Assistants","points":-15},{"id":"vv_051","type":"lifestyle","text":"Investing Your Life Savings in Inflatable Bouncy Castles","points":-20},{"id":"vv_052","type":"lifestyle","text":"Attempting to Set a World Record for Most Expired Food Consumed","points":-10},{"id":"vv_053","type":"lifestyle","text":"Organizing Spontaneous Karaoke Flash Mobs at Random Public Spaces","points":-15},{"id":"vv_054","type":"vice","text":"Procrastinate Like There's No Tomorrow","points":-20},{"id":"vv_055","type":"vice","text":"Get Involved in High-stakes Gambling","points":-20},{"id":"vv_056","type":"vice","text":"Gossip Like You're a Tabloid Reporter","points":-20},{"id":"vv_057","type":"vice","text":"Neglect Personal Relationships Like a Hermit","points":-20},{"id":"vv_058","type":"vice","text":"Spend Money Like It's Going Out of Style","points":-20},{"id":"vv_059","type":"vice","text":"Work So Much You Forget Your Own Name","points":-10},{"id":"vv_060","type":"vice","text":"Take on So Many Projects, You Need a Project Manager for Your Life","points":-10},{"id":"vv_061","type":"vice","text":"Be So Competitive, You'd Race Your Own Shadow","points":-10},{"id":"vv_062","type":"vice","text":"Obsess Over Social Media Like a Digital Sherlock Holmes","points":-10},{"id":"vv_063","type":"vice","text":"Develop an Unhealthy Obsession with Garden Gnomes","points":-10},{"id":"vv_064","type":"vice","text":"Start a Spontaneous Dance Party Everywhere You Go","points":-10},{"id":"vv_065","type":"vice","text":"Attempt to Pet Every Squirrel You See","points":-10},{"id":"vv_066","type":"vice","text":"Dress Like a Superhero and Fight Imaginary Villains in Public","points":-10},{"id":"vv_067","type":"vice","text":"Become a Mime and Trap Yourself in an Invisible Box","points":-10},{"id":"vv_068","type":"vice","text":"Pretend to Be a Time Traveler and Give Ridiculous Predictions","points":-10},{"id":"vv_069","type":"vice","text":"Collect Bottle Caps, But Only from 1998","points":-5},{"id":"vv_070","type":"vice","text":"Insist on Communicating Exclusively Through Limericks","points":-5},{"id":"vv_071","type":"vice","text":"Become a Diehard Fan of an Obscure Sport","points":-5},{"id":"vv_072","type":"vice","text":"Sing Karaoke in the Middle of the Grocery Store","points":-5},{"id":"vv_073","type":"vice","text":"Obsess Over Elvish Language and Insist on Speaking It Exclusively","points":-5},{"id":"vv_074","type":"vice","text":"Napping as a Competitive Sport","points":-10},{"id":"vv_075","type":"vice","text":"Developing an Unhealthy Obsession with Cat Memes","points":-5},{"id":"vv_076","type":"vice","text":"Becoming a Professional Whistler in a Quiet Library","points":-15},{"id":"vv_077","type":"vice","text":"Collecting Every Edition of the Same Self-help Book","points":-10},{"id":"vv_078","type":"vice","text":"Hiding Dozens of Rubber Ducks in Public Fountains","points":-5},{"id":"vv_079","type":"fortune","text":"Inherit a Fortune From a Relative","points":30},{"id":"vv_080","type":"fortune","text":"Win the Lottery","points":30},{"id":"vv_081","type":"fortune","text":"Find a Rare Collectible Worth a Small Fortune","points":20},{"id":"vv_082","type":"fortune","text":"Get Promoted at Work","points":10},{"id":"vv_083","type":"fortune","text":"Land a High-paying Job","points":10},{"id":"vv_084","type":"fortune","text":"Invest in a Booming Business","points":10},{"id":"vv_085","type":"fortune","text":"Receive a Generous Gift from a Friend","points":10},{"id":"vv_086","type":"fortune","text":"Go on a Luxury Vacation Courtesy of a Sweepstakes Win","points":5},{"id":"vv_087","type":"fortune","text":"Find a $100 Bill on the Street","points":5},{"id":"vv_088","type":"fortune","text":"Get a Scholarship for an Educational Program","points":5},{"id":"vv_089","type":"fortune","text":"Discover a Hidden Talent","points":10},{"id":"vv_090","type":"fortune","text":"Receive a Lucrative Freelance Gig","points":10},{"id":"vv_091","type":"fortune","text":"Create a Viral Social Media Post","points":5},{"id":"vv_092","type":"fortune","text":"Win a Valuable Prize in a Contest","points":5},{"id":"vv_093","type":"fortune","text":"Find a Long-lost Valuable Heirloom","points":25},{"id":"vv_094","type":"badbreak","text":"Your Car Was Stolen","points":-10},{"id":"vv_095","type":"badbreak","text":"Unexpectedly Owe Back Taxes","points":-10},{"id":"vv_096","type":"badbreak","text":"You Cracked Your Smartphone Screen","points":-5},{"id":"vv_097","type":"badbreak","text":"Had Minor Fender Bender","points":-10},{"id":"vv_098","type":"badbreak","text":"Lost an Important Document","points":-5},{"id":"vv_099","type":"badbreak","text":"Bitten by an Exotic Spider","points":-10},{"id":"vv_100","type":"badbreak","text":"Fell into a Manhole","points":-10},{"id":"vv_101","type":"badbreak","text":"Accidentally Deleted Important Files","points":-5},{"id":"vv_102","type":"badbreak","text":"Locked Out of Your House","points":-5},{"id":"vv_103","type":"badbreak","text":"Spilled Coffee on Your Digital Device","points":-5},{"id":"vv_104","type":"badbreak","text":"Got Lost in a New City","points":-5},{"id":"vv_105","type":"badbreak","text":"Accidentally Dyed Hair Green","points":-5},{"id":"vv_106","type":"badbreak","text":"Lost Your Wedding Ring","points":-10},{"id":"vv_107","type":"badbreak","text":"Forgotten Anniversary","points":-5},{"id":"vv_108","type":"badbreak","text":"Stubbed Your Toe on a Solid Oak Table","points":-5},{"id":"vv_109","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_110","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_111","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_112","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_113","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_114","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_115","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_116","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_117","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0},{"id":"vv_118","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0}]`),J_=[{id:"d1_001",type:"vice",text:"Procrastinate Like There's No Tomorrow",points:-20},{id:"d1_002",type:"vice",text:"Spend Money Like It's Going Out of Style",points:-20},{id:"d1_003",type:"vice",text:"Work So Much That You Sleep Under Your Desk",points:-20},{id:"d1_004",type:"vice",text:"Be So Competitive, You'd Race Your Own Shadow",points:-10},{id:"d1_005",type:"vice",text:"Game So Much That You Treat Real People Like NPCs (Game Characters)",points:-10},{id:"d1_006",type:"vice",text:"You Howl Obscure Karaoke Songs Every Ten Minutes",points:-10},{id:"d1_007",type:"vice",text:"You Attempt to Pet Every Squirrel That You See",points:-10},{id:"d1_008",type:"vice",text:"Dress Like a Superhero and Fight Imaginary Villains in Public",points:-10},{id:"d1_009",type:"vice",text:"Pretend to Be a Time Traveler and Give Ridiculous Predictions",points:-10},{id:"d1_010",type:"vice",text:"You Wish That Napping Was A Competitive Sport",points:-10},{id:"d1_011",type:"badbreak",text:"Your Car Was Stolen",points:-10},{id:"d1_012",type:"badbreak",text:"Unexpectedly Owe Back Taxes",points:-10},{id:"d1_013",type:"badbreak",text:"You Cracked Your Smartphone Screen",points:-5},{id:"d1_014",type:"badbreak",text:"Had Minor Fender Bender",points:-10},{id:"d1_015",type:"badbreak",text:"Lost An Important Document",points:-5},{id:"d1_016",type:"badbreak",text:"You Lost Your Keys",points:-5},{id:"d1_017",type:"badbreak",text:"Spilled Coffee On Your Digital Device",points:-5},{id:"d1_018",type:"badbreak",text:"Stubbed Your Toe",points:-5},{id:"d1_019",type:"fortune",text:"Receive An Inheritance From A Distant Relative",points:25},{id:"d1_020",type:"fortune",text:"Win The Lottery",points:25},{id:"d1_021",type:"fortune",text:"Go on a Luxury Vacation Courtesy of a Sweepstakes Win",points:15},{id:"d1_022",type:"fortune",text:"You Become A Local Celebrity",points:15},{id:"d1_023",type:"fortune",text:"Receive Multiple Scholarships For An Educational Program",points:15},{id:"d1_024",type:"fortune",text:"Land A High-Paying Job",points:15},{id:"d1_025",type:"fortune",text:"Invest In A Booming Business",points:15},{id:"d1_026",type:"fortune",text:"Receive A Generous Gift From Your Best Friend",points:5},{id:"d1_027",type:"fortune",text:"Discover A Hidden Talent",points:5},{id:"d1_028",type:"fortune",text:"Start A Lucrative Side Hustle",points:5},{id:"d1_029",type:"lifestyle",text:"You Host Charity Galas For Non-Profit Organizations",points:25},{id:"d1_030",type:"lifestyle",text:"Become A World Renown Artist",points:25},{id:"d1_031",type:"lifestyle",text:"Become A Highly-Respected Doctor",points:25},{id:"d1_032",type:"lifestyle",text:"Create Cutting-Edge Software",points:20},{id:"d1_033",type:"lifestyle",text:"Design Architectural Masterpieces",points:20},{id:"d1_034",type:"lifestyle",text:"Become A Popular Content Creator",points:20},{id:"d1_035",type:"lifestyle",text:"Write A Best-Selling Novel Or Memoir",points:15},{id:"d1_036",type:"lifestyle",text:"Launch A Popular Podcast",points:15},{id:"d1_037",type:"lifestyle",text:"Travel The World And Share Your Experiences",points:10},{id:"d1_038",type:"lifestyle",text:"Create And Sell Urban Gardening Kits",points:15},{id:"d1_039",type:"lifestyle",text:"Design And Market Unique Board Games",points:15},{id:"d1_040",type:"lifestyle",text:"Explore The Seven Seas On A Private Yacht",points:10},{id:"d1_041",type:"lifestyle",text:"Master Homebrewing And Share Your Craft",points:10},{id:"d1_042",type:"lifestyle",text:"Restore And Sell Vintage Cars",points:10},{id:"d1_043",type:"lifestyle",text:"Teach And Sell Scuba Diving Experiences",points:10},{id:"d1_044",type:"lifestyle",text:"Learn Calligraphy And Sell Custom Artwork",points:10},{id:"d1_045",type:"lifestyle",text:"Become A Talented Amateur Photographer",points:10},{id:"d1_046",type:"lifestyle",text:"Indulge In Gourmet Culinary Tours Around The Globe",points:10},{id:"d1_047",type:"lifestyle",text:"Quit Your Job To Become A Full-Time Conspiracy Theorist",points:-20},{id:"d1_048",type:"lifestyle",text:"Launch a Detective Agency for Lost Socks",points:10},{id:"d1_049",type:"lifestyle",text:"Doing World Tours Of Haunted Dollhouses",points:-20},{id:"d1_050",type:"lifestyle",text:"Participate In Illegal Street Racing",points:-15},{id:"d1_051",type:"lifestyle",text:"Pursue A Career As A Professional Couch Potato",points:-15},{id:"d1_052",type:"lifestyle",text:"Start A Collection Of Bizzare And Venomous Pets",points:-10},{id:"d1_053",type:"lifestyle",text:"Set a World Record for Most Expired Food Consumed",points:-15},{id:"d1_054",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_055",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_056",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_057",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_058",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0}],Z_=["fortune","vice","badbreak","lifestyle","action"],$c={master:K_,deck1:J_,callCycle:Z_},Q_=new Gh,os={},Ya=new Map,j_={fortune:"./assets/templates/fortune_blank_clean.png",vice:"./assets/templates/vice_blank_clean.png",vice_n10:"./assets/templates/vice_n10_clean.png",badbreak:"./assets/templates/badbreak_blank_clean.png",life_p25:"./assets/templates/lifestyle_p25_clean.png",life_p20:"./assets/templates/lifestyle_p20_clean.png",life_p10:"./assets/templates/lifestyle_p10_clean.png",life_n10:"./assets/templates/lifestyle_n10_clean.png",life_n15:"./assets/templates/lifestyle_n15_clean.png",wild_trade:"./assets/templates/wild_trade.png",wild_hijack:"./assets/templates/wild_hijack.png",wild_pass:"./assets/templates/wild_pass.png",wild_virtue:"./assets/templates/wild_virtue.png",wild_bury:"./assets/templates/wild_bury.png",back:"./assets/templates/docx_image3.png"};function ex(){return Promise.all(Object.entries(j_).map(([i,e])=>new Promise(t=>{Q_.load(e,n=>{n.colorSpace=Ot,os[i]=n.image,t()},void 0,()=>t())})))}function tx(i){return i>=25?"life_p25":i>=18?"life_p20":i>=5?"life_p10":i>=-12?"life_n10":"life_n15"}function nx(i=""){const e=i.toLowerCase();return e.includes("swap")?"wild_trade":e.includes("hijack")?"wild_hijack":e.includes("pass")?"wild_pass":e.includes("virtue")?"wild_virtue":e.includes("bury")?"wild_bury":"wild_trade"}function qc(i,e,t){const n=document.createElement("canvas");n.width=1,n.height=1;const s=n.getContext("2d");s.drawImage(i,Math.floor(e),Math.floor(t),1,1,0,0,1,1);const r=s.getImageData(0,0,1,1).data;return`rgb(${r[0]},${r[1]},${r[2]})`}function gu(i,e,t,n,s,r,a){const o=e.toUpperCase().split(/\s+/),l=[];let c="";for(const d of o){const u=c?`${c} ${d}`:d;i.measureText(u).width>t&&c?(l.push(c),c=d):c=u}if(c&&l.push(c),l.length>n){const d=l.slice(0,n);let u=d[n-1];for(;i.measureText(u+"…").width>t&&u.length>4;)u=u.slice(0,-1);d[n-1]=u+"…",l.length=0,l.push(...d)}l.forEach((d,u)=>i.fillText(d,a,s+u*r))}function _u(i,e,t,n,s,r="#253b3a"){const[a,o,l,c]=s;i.save(),i.font=`900 ${Math.round(e*.082)}px 'Trebuchet MS', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=e*.01,i.strokeStyle=r,i.strokeText(n,a+l/2,o+c/2),i.fillStyle="#fffdf0",i.fillText(n,a+l/2,o+c/2),i.restore()}function ix(i){const e=os.fortune;if(!e)return null;const t=e.width,n=e.height,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.drawImage(e,0,0);const a=qc(e,t*.5,n*.53),o=qc(e,t*.2,n*.1);r.fillStyle=a,r.fillRect(t*.14,n*.54,t*.72,n*.2);for(let c=0;c<500;c++)r.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,r.fillRect(t*.14+Math.random()*t*.72,n*.54+Math.random()*n*.2,3,3);r.fillStyle=o,r.fillRect(t*.05,n*.055,t*.38,n*.115);const l=`${i.points>=0?"+":""}${i.points} pts`;return _u(r,t,n,l,[t*.05,n*.055,t*.38,n*.115]),r.fillStyle="#1b2222",r.font=`800 ${Math.round(t*.052)}px 'Trebuchet MS', sans-serif`,r.textAlign="center",gu(r,i.text,t*.66,4,n*.6,n*.05,t/2),s}function sx(i){if(i.type==="action"){const u=nx(i.text);if(os[u])return os[u]}let e="fortune";i.type==="lifestyle"?e=tx(i.points):i.type==="vice"?e=i.points>=-10?"vice_n10":"vice":i.type==="badbreak"&&(e="badbreak");const t=os[e]||os.fortune;if(!t)return ix(i);const n=t.width,s=t.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(t,0,0);let o,l,c;i.type==="fortune"||i.type==="badbreak"?(o=[n*.04,s*.05,n*.4,s*.13],l=[s*.6,s*.052],c="#1b2222"):i.type==="lifestyle"?(o=[n*.26,s*.85,n*.48,s*.105],l=[s*.6,s*.054],c="#1b2222"):(o=[n*.54,s*.855,n*.42,s*.115],l=[s*.6,s*.054],c="#f7f3ea");const d=`${i.points>=0?"+":""}${i.points} pts`;return _u(a,n,s,d,o,i.type==="vice"?"#1b2222":"#253b3a"),a.fillStyle=c,a.font=`800 ${Math.round(n*.052)}px 'Trebuchet MS', sans-serif`,a.textAlign="center",gu(a,i.text,n*.68,4,l[0],l[1],n/2),r}function xu(i){if(Ya.has(i.id))return Ya.get(i.id);const e=sx(i);let t;return e instanceof HTMLCanvasElement?t=new Oi(e):(t=new Yt(e),t.needsUpdate=!0),t.colorSpace=Ot,t.minFilter=Pn,t.magFilter=Ht,t.anisotropy=16,t.needsUpdate=!0,Ya.set(i.id,t),t}function rx(i){const e=xu(i);return e.image instanceof HTMLCanvasElement?e.image.toDataURL("image/jpeg",.86):e.image.src}const $a=new Map;function ax(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Oi(n);return s.colorSpace=Ot,s.minFilter=Pn,s.magFilter=Ht,s.generateMipmaps=!0,s.anisotropy=16,s.needsUpdate=!0,s}function ai(i,e,t,n){return $a.has(i)||$a.set(i,ax(e,t,n)),$a.get(i)}function Gn(i="#f0e2c6",e="#d8c8a6",t="#c4b392"){return ai("tile_"+i+e,512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);const a=4,o=s/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){n.fillStyle=(c+l)%2?i:e,n.fillRect(c*o+3,l*o+3,o-6,o-6);for(let d=0;d<60;d++)n.fillStyle=`rgba(90,70,40,${Math.random()*.04})`,n.fillRect(c*o+4+Math.random()*(o-8),l*o+4+Math.random()*(o-8),2,2)}})}const Kc=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function xl(i,e="#253b3a",t="#f3e7d0",n=2048,s=384,r=108){const a=Kc(e),o=Kc(t);return ai("chalk_"+i+a+o,n,s,(l,c,d)=>{l.fillStyle=a,l.fillRect(0,0,c,d);for(let m=0;m<800;m++)l.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,l.fillRect(Math.random()*c,Math.random()*d,2,2);for(let m=0;m<8;m++)l.fillStyle=`rgba(255,255,255,${.006+Math.random()*.012})`,l.beginPath(),l.ellipse(Math.random()*c,Math.random()*d,50+Math.random()*120,14,Math.random(),0,Math.PI*2),l.fill();let u=r;for(l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;l.measureText(i).width>c-90&&u>22;)u-=3,l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;const f=i.split(/\s+/),p=f.map(m=>l.measureText(m).width),g=p.reduce((m,v)=>m+v,0)+(f.length-1)*u*.26;let x=c/2-g/2;l.textAlign="center",l.textBaseline="middle",f.forEach((m,v)=>{l.save(),l.translate(x+p[v]/2,d/2+(Math.random()-.5)*u*.12),l.rotate((Math.random()-.5)*.09),l.lineWidth=Math.max(3,u*.1),l.lineJoin="round",l.strokeStyle=o,l.strokeText(m,0,0),l.fillStyle=o,l.fillText(m,0,0),l.restore(),x+=p[v]+u*.26}),l.strokeStyle="#f4cd68",l.lineWidth=6,l.lineCap="round",l.beginPath();const _=d*.78;l.moveTo(c*.18,_);for(let m=c*.18;m<=c*.82;m+=24)l.lineTo(m,_+Math.sin(m*.045)*4);l.stroke()})}function ox(i,e,t,n,s="stars"){return ai("cereal_"+i,512,640,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=n,r.fillRect(0,0,a,110),r.strokeStyle="#253b3a",r.lineWidth=10,r.strokeRect(6,6,a-12,o-12),r.fillStyle="#f3e7d0",r.fillRect(0,100,a,12),r.fillRect(0,o-40,a,12),r.save(),r.fillStyle="#fff6df",r.strokeStyle="#253b3a",r.lineWidth=5;for(let c=0;c<11;c++){const d=60+Math.random()*(a-120),u=160+Math.random()*(o-260),f=10+Math.random()*16;if(s==="o")r.beginPath(),r.arc(d,u,f,0,Math.PI*2),r.stroke();else if(s==="wedges")r.beginPath(),r.moveTo(d-f,u+f),r.lineTo(d+f,u+f),r.lineTo(d,u-f),r.closePath(),r.fill(),r.stroke();else{r.beginPath();for(let p=0;p<10;p++){const g=p*Math.PI/5,x=p%2?f*.45:f;p?r.lineTo(d+Math.cos(g)*x,u+Math.sin(g)*x):r.moveTo(d+Math.cos(g)*x,u+Math.sin(g)*x)}r.closePath(),r.fill(),r.stroke()}}r.restore(),r.textAlign="center",r.fillStyle="#fffdf0",r.strokeStyle="#253b3a",r.lineWidth=8;let l=74;for(r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.measureText(i).width>a-40&&l>30;)l-=3,r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.strokeText(i,a/2,78),r.fillText(i,a/2,78),r.fillStyle="#253b3a",r.beginPath(),r.moveTo(a*.22,o*.63),r.quadraticCurveTo(a*.5,o*.78,a*.78,o*.63),r.lineTo(a*.72,o*.72),r.quadraticCurveTo(a*.5,o*.8,a*.28,o*.72),r.closePath(),r.fill(),r.fillStyle="#253b3a",r.font='900 32px "Trebuchet MS", sans-serif',r.fillText(e,a/2,o*.88)})}function wi(i,e,t="#f3e7d0",n="#2f7d79"){return ai("label_"+i,256,256,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.fillRect(0,0,r,54),s.fillRect(0,a-34,r,34),s.strokeStyle="#253b3a",s.lineWidth=7,s.strokeRect(5,5,r-10,a-10),s.fillStyle="#fffdf0",s.textAlign="center",s.font='900 28px "Trebuchet MS", sans-serif',s.fillText(i,r/2,38),s.fillStyle="#253b3a",s.font='800 26px "Trebuchet MS", sans-serif',s.fillText(e,r/2,a*.58)})}function fn(i="#c69a62"){return ai("wood_"+i,256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let s=0;s<50;s++){e.strokeStyle=`rgba(80,50,20,${.03+Math.random()*.06})`,e.lineWidth=1+Math.random()*3,e.beginPath();const r=Math.random()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+6,t*.6,r-6,t,r+2),e.stroke()}})}function lx(i="#c99a68"){return ai("woodpanel_"+i,512,512,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);const s=12,r=t/s;for(let a=0;a<s;a++){const o=.92+a*7%5*.035;e.fillStyle=`rgba(${Math.round(201*o)},${Math.round(154*o)},${Math.round(104*o)},1)`,e.fillRect(a*r+2,0,r-4,n),e.fillStyle="rgba(60,38,20,.45)",e.fillRect(a*r,0,2,n),e.fillRect(a*r+r-2,0,2,n);for(let l=0;l<10;l++){e.strokeStyle=`rgba(80,48,22,${.03+Math.random()*.05})`,e.lineWidth=1+Math.random()*2;const c=a*r+6+Math.random()*(r-12);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+5,n*.3,c-5,n*.7,c+2,n),e.stroke()}e.fillStyle="rgba(50,34,20,.5)";for(const l of[12,n-12])e.beginPath(),e.arc(a*r+r/2,l,2.5,0,Math.PI*2),e.fill()}})}function Jc(i="#2d3a4a",e="#6a7686"){return ai("pin_"+i+e,256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.strokeStyle=e,t.lineWidth=3;for(let r=10;r<n;r+=26)t.beginPath(),t.moveTo(r,0),t.lineTo(r,s),t.stroke()})}function sa(i="#d97a6c",e="#f3e7d0"){return ai("awning_"+i+e,512,256,(t,n,s)=>{for(let r=0;r<n;r+=64)t.fillStyle=r/64%2?i:e,t.fillRect(r,0,64,s);t.strokeStyle="#253b3a",t.lineWidth=6,t.beginPath(),t.moveTo(0,s-10),t.lineTo(n,s-10),t.stroke()})}function cx(){return ai("rind",512,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#f7c85c"),n.addColorStop(.5,"#efb03b"),n.addColorStop(1,"#d99224"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<900;s++)i.fillStyle=`rgba(140,80,10,${Math.random()*.05})`,i.fillRect(Math.random()*e,Math.random()*t,3,3)})}function Ce(i,e={}){return new tt({color:i,roughness:e.roughness??.8,metalness:e.metalness??.04,...e})}function et(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new ne(new Dt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Xt(i,e,t,n,s=0,r=0,a=0,o=16){const l=new ne(new Nt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Mn(i,e,t,n,s,r,a,o,l=70){const c=new ne(new nn(e,t),new $t({toneMapped:!1,map:xl(i,n,s,1024,192,l),side:Tt}));return c.position.set(r,a,o),c}function ua(i,e,t,n,s,r=6.2){i.add(et(20,.2,22,new tt({map:e,roughness:.85}),0,-.1,0,!1));const a=Ce(t);i.add(et(20,r,.3,a,0,r/2,-10.8,!1)),i.add(et(.3,r,22,a,-9.9,r/2,0,!1)),i.add(et(.3,r,22,a,9.9,r/2,0,!1)),i.add(et(20,.28,.34,Ce(s),0,2.3,-10.6)),i.add(Mn(n,7.4,1.25,2439994,15984592,0,r-.85,-10.58,64))}function vu(i,e,t,n,s,r,a){const o=Ce(2439994),l=Ce(fn(r));for(const c of[-s/2+.2,0,s/2-.2])i.add(et(.1,n*.98+.3,.1,o,e-.55,(n*.98+.3)/2,c+t)),i.add(et(.1,n*.98+.1,.1,o,e+.55,(n*.98+.3)/2,c+t));for(let c=0;c<n;c++){const d=.42+c*.98;i.add(et(1.24,.09,s,l,e,d,t)),a&&a(i,e,d+.09,t,s,c)}}function Su(i,e,t){for(const[n,s]of t){i.add(Xt(.02,.02,.9,Ce(2439994),n,5,s));const r=new ne(new _t(.24,16,12),Ce(e,{emissive:e,emissiveIntensity:.55}));r.position.set(n,4.5,s),i.add(r)}}function Mu(i,e=16043368){for(let t=0;t<13;t++){const n=new ne(new _t(.06,8,6),Ce(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-6.4+t*1.05,4.5-Math.sin(t/12*Math.PI)*.45,-7.2),i.add(n)}}function dx(i){ua(i,Gn("#fbe9ef","#f6dbe4","#e8bccd"),16773875,"SCOOP & SMILE · ICE CREAM",16033469),i.add(Mn("SAMPLE THE SCOOPS",2.6,.5,16033469,"#253b3a",-4.6,3.6,-10.57)),i.add(Mn("WAFFLE CONES!",2.6,.5,10148296,"#253b3a",4.6,3.6,-10.57));const e=[16172738,15971008,15378120,14133464,12039908];for(let s=0;s<5;s++)i.add(et(.92,.95,1.5,Ce(e[s],{roughness:.55}),-2.1+s*1.05,.48,-6.3));i.add(et(5.3,.12,1.65,Ce(16775922,{roughness:.4}),0,1.02,-6.3));const t=[16377766,16167108,11985097,14136296,15976074,15262680];for(let s=0;s<6;s++){const r=Xt(.3,.28,.14,Ce(12568780,{metalness:.5}),-2+s%3*1.35,1.1,-6.5+Math.floor(s/3)*.55,18);i.add(r);for(let a=0;a<3;a++){const o=new ne(new _t(.16,12,10),Ce(t[s],{roughness:.7}));o.position.set(r.position.x+(a-1)*.16,1.24,r.position.z),o.castShadow=!0,i.add(o)}}for(let s=0;s<8;s++){const r=new ne(new _n(.1,.3,12),Ce(14197598));r.position.set(2.6+s%4*.22,1.18,-6.7+Math.floor(s/4)*.3),r.rotation.x=Math.PI,i.add(r)}const n=[16033469,10148296,16043368,9260467];for(let s=0;s<4;s++){i.add(Xt(.16,.16,.34,Ce(15398644,{transparent:!0,opacity:.55,roughness:.1}),3.1+s*.4,1.2,-5.4));for(let r=0;r<5;r++){const a=et(.05,.05,.05,Ce(n[s]),3.1+(s-2)*.04+(Math.random()-.5)*.2,1.08+r*.05,-5.4,!1);i.add(a)}}for(const[s,r]of[[-4.2,3.2],[4.4,4],[-5,-2.5]])i.add(Xt(.06,.06,.78,Ce(16033469),s,.39,r)),i.add(Xt(.62,.62,.08,Ce(16775922,{roughness:.4}),s,.8,r,20));i.add(et(14,.5,.06,Ce(16043368),0,3.3,-10.55,!1)),Su(i,16769712,[[-3.5,-4],[0,-4],[3.5,-4]])}function ux(i){ua(i,Gn("#d9cde4","#c7b6d8","#a997bd"),15260911,"MOON & MANTLE · CRYSTALS & REIKI",9260467,6.6),i.add(Mn("AMETHYST · ROSE QUARTZ · CITRINE",3,.5,9260467,"#fff",-4.4,3.6,-10.57,46)),i.add(Mn("REIKI SESSIONS",2.4,.5,16043368,"#253b3a",4.4,3.6,-10.57,56));const e=[10186179,15181764,16044938,8376772,9680866,14275302];for(const n of[-6.4,-8.2,6.4,8.2])vu(i,n,-1,4,13,"#6b5b6e",(s,r,a,o,l,c)=>{for(let d=0;d<11;d++){const u=o-l/2+.7+d*1.2,f=e[(d+c+n)%e.length];if((d+c)%3===0){const p=new ne(new _n(.16,.55,6),Ce(f,{roughness:.2,metalness:.1,transparent:!0,opacity:.9}));p.position.set(r,a+.28,u),p.castShadow=!0,s.add(p)}else{const p=new ne(new ms(.14+d%3*.03,0),Ce(f,{roughness:.25}));p.position.set(r,a+.12,u),p.castShadow=!0,s.add(p)}}});for(let n=0;n<12;n++){const s=.2+n%4*.11;i.add(Xt(.09,.09,s,Ce(16181200),-3+n*.55,1+s/2,-9.9));const r=new ne(new _t(.035,8,6),Ce(16765286,{emissive:16756794,emissiveIntensity:1.2}));r.position.set(-3+n*.55,1.02+s,-9.9),i.add(r)}i.add(Xt(.42,.3,.22,Ce(13214537,{metalness:.6,roughness:.3}),-2.6,1.18,-5.2,20)),i.add(et(2,.12,1.4,Ce(fn("#7a6758")),2.4,.86,-5.2));for(let n=0;n<5;n++){const s=et(.3,.02,.46,Ce(15984592),1.9+n*.28,.94,-5.2,!1);s.rotation.y=(n-2)*.12,i.add(s)}const t=new ne(new si(.7,.09,10,28,Math.PI*1.3),Ce(16043368,{metalness:.5}));t.position.set(0,4.6,-10.5),t.rotation.z=-.4,i.add(t);for(const[n,s]of[[-5.6,4.2],[-4.2,4.8]]){const r=Xt(.55,.55,.16,Ce(11967188),n,.1,s,20);i.add(r)}}function fx(i){ua(i,Gn("#f6e3e9","#ecd2dc","#dcb8c6"),16774642,"SWEET PEACH · CAKES & PASTRIES",14913445);const e=new ne(new si(2.2,.22,10,32,Math.PI),Ce(15976916));e.position.set(0,2.6,-10.4),i.add(e),i.add(et(4.8,1,1.2,Ce(16445931),0,.5,-6.4)),i.add(et(4.9,.9,1.25,Ce(13625060,{transparent:!0,opacity:.35,roughness:.1}),0,1.45,-6.4));const t=[16176864,16049072,14084304,15061742];for(let n=0;n<4;n++){const s=-1.8+n*1.2;i.add(Xt(.38,.42,.22,Ce(16777215),s,1.06,-6.4,18)),i.add(Xt(.32,.36,.2,Ce(t[n]),s,1.25,-6.4,18)),i.add(Xt(.2,.24,.18,Ce(t[n]),s,1.44,-6.4,18));const r=new ne(new _t(.07,10,8),Ce(14241628));r.position.set(s,1.58,-6.4),i.add(r)}for(let n=0;n<3;n++){const s=new ne(new _n(.12,.36,12),Ce(15984592));s.position.set(-3.2+n*.3,1.2,-5.2),s.rotation.x=Math.PI,i.add(s)}i.add(Xt(.5,.5,.08,Ce(16043368,{metalness:.4}),3,1,-5,20)),i.add(et(3.4,.12,.7,Ce(fn("#c69a62")),4.2,.92,2.6)),i.add(Mn("SWEET PEACH",3.2,.6,14913445,"#fff",0,4.5,-10.5,76)),Su(i,16767392,[[-3,-4],[3,-4]])}function yu(i,e){const t=new ne(new nn(60,26),new $t({color:1846342,side:Tt}));t.position.set(0,11,-19),i.add(t),i.add(et(40,2.6,.6,Ce(3104074),0,1.3,-13.5)),i.add(et(40,.45,.7,Ce(e),0,2.35,-13.4));for(const s of[-1,1])for(let r=0;r<4;r++){const a=s*(7.5+r*1.15),o=.55+r*.62;i.add(et(1.15,.22,17,Ce(r%2?9133628:10316613),a,o,0));for(let l=0;l<9;l++){const c=new ne(new oa(.16,.22,4,8),Ce([16043368,14252652,4038347,15984592][l%4]));c.position.set(a,o+.36,-7+l*1.7),i.add(c)}}for(let s=0;s<3;s++)i.add(et(20,.22,1.1,Ce(9133628),0,.55+s*.62,-11-s*1.1));const n=et(5.2,2.4,.3,Ce(1909284),0,4.6,-13.1);i.add(n),i.add(et(4.6,.35,.06,Ce(e,{emissive:e,emissiveIntensity:.4}),0,5.1,-12.92,!1));for(let s=0;s<6;s++)i.add(et(.45,.45,.06,Ce(16043368,{emissive:16043368,emissiveIntensity:.35}),-1.7+s*.7,4.3,-12.92,!1));for(const s of[-11,11]){i.add(Xt(.12,.16,8,Ce(5989480),s,4,-9));const r=et(2.4,.7,.4,Ce(15266047,{emissive:14215423,emissiveIntensity:.7}),s,8.1,-9);i.add(r)}}function hx(i){i.add(et(20,.2,22,new tt({map:Gn("#6f7375","#666a6c","#585c5e"),roughness:.95}),0,-.1,0,!1)),yu(i,14241597);const e=Ce(15909198,{roughness:.55});i.add(et(6.4,3.2,2.6,e,0,1.7,-7.6)),i.add(et(6.6,.18,2.8,Ce(15246636),0,3.35,-7.6)),i.add(et(4.2,1.6,.1,Ce(1911852),0,2.1,-6.27,!1));const t=new ne(new Dt(5,.1,1.3),new tt({map:sa("#d94f3d","#f6e7c8")}));t.position.set(0,3,-5.6),t.rotation.x=.28,t.castShadow=!0,i.add(t),i.add(Mn("TACOS · 3 FOR $5 · FRESH DAILY",4,.7,2439994,16043368,0,4.1,-6.2,48)),i.add(et(4.6,.12,.7,Ce(fn("#b88953")),0,1.28,-5.9));for(let n=0;n<5;n++)i.add(Xt(.11,.11,.24,Ce([14241597,15246636,8368233,12597547,16043368][n]),-1.7+n*.85,1.46,-5.9));i.add(et(1.6,.1,.6,Ce(4869970,{metalness:.5}),1.5,1.42,-6));for(let n=0;n<12;n++){const s=new ne(new _t(.09,8,6),Ce(15895595));s.position.set(-2.6+n*.48,3.2-Math.sin(n/11*Math.PI)*.25,-5.55),i.add(s)}for(const n of[1.5,4]){i.add(et(3,.12,1,Ce(fn("#a87c4c")),-3.6,.8,n)),i.add(et(3,.12,1,Ce(fn("#a87c4c")),3.6,.8,n));for(const s of[-4.6,-2.6,2.6,4.6])i.add(et(.12,.8,.12,Ce(7032628),s,.4,n))}Mu(i,16764006),i.add(Mn("THE WHEEL & WRAP · STREET KITCHEN",7,1,2439994,16043368,0,5.3,-10.6,50))}function px(i){i.add(et(20,.2,22,new tt({map:Gn("#dfe8d8","#d0dcc9","#b8c6b0"),roughness:.9}),0,-.1,0,!1)),yu(i,9425077);const e=Ce(9425077,{roughness:.5});i.add(et(6,3,2.5,e,0,1.6,-7.6)),i.add(et(6.2,.18,2.7,Ce(7059096),0,3.15,-7.6)),i.add(et(4,1.5,.1,Ce(1911852),0,2.05,-6.32,!1));const t=new ne(new Dt(4.8,.1,1.2),new tt({map:sa("#f2a65a","#f7f1df")}));t.position.set(0,2.9,-5.6),t.rotation.x=.3,i.add(t),i.add(Mn("SQUEEZE · BLEND · SMILE",4.2,.65,3112313,"#fff",0,3.9,-6.2,54)),i.add(et(4.4,.12,.65,Ce(fn("#c69a62")),0,1.25,-5.9));for(let s=0;s<3;s++)i.add(Xt(.18,.16,.3,Ce(15398644,{transparent:!0,opacity:.6}),-1.4+s*1.4,1.48,-5.9)),i.add(et(.16,.12,.16,Ce(12568780,{metalness:.4}),-1.4+s*1.4,1.7,-5.9));const n=[15902298,14241628,10212203,15909198];for(let s=0;s<4;s++){const r=-4.5+s*3;i.add(et(1.3,.42,.9,Ce(fn("#b88953")),r,.32,-4.4));for(let a=0;a<7;a++){const o=new ne(new _t(.13,10,8),Ce(n[s]));o.position.set(r-.45+a%4*.28,.58+Math.floor(a/4)*.16,-4.6+Math.floor(a/4)*.3),o.castShadow=!0,i.add(o)}}for(let s=0;s<6;s++)i.add(Xt(.08,.06,.24,Ce(16249311),2.2,1.5+s*.02,-5.7,10));Mu(i,11069135),i.add(Mn("FRESH SQUEEZE CORNER",6.6,.9,2439994,9425077,0,5.1,-10.6,56))}function mx(i){ua(i,Gn("#d8c3a5","#c9b291","#a68d6e"),15326406,"THE READING NOOK · BOOKS & RECORDS",10185546),i.add(Mn("STAFF PICKS · USED & NEW",3,.5,10185546,"#fff",-4.4,3.6,-10.57,48)),i.add(Mn("LISTENING CORNER",2.6,.5,4038347,"#fff",4.4,3.6,-10.57,54));const e=[12872538,6130294,13738570,7045032,10185626,11903367];for(const n of[-6.2,-8.2,6.2,8.2])vu(i,n,-1,4,13,"#8b6547",(s,r,a,o,l,c)=>{for(let d=0;d<15;d++){const u=o-l/2+.5+d*.82,f=.3+(d*3+c)%4*.07,p=et(.22,f,.5,Ce(e[(d+c+n)%e.length]),r,a+f/2,u);p.rotation.z=d%7===0?.12:0,s.add(p)}});i.add(et(3.2,.12,1.8,Ce(fn("#a87c4c")),0,.92,0));for(let n=0;n<6;n++){const s=et(.7,.04,.5,Ce(e[n]),-1.1+n%3*1.1,1,-.4+Math.floor(n/3)*.8,!1);s.rotation.y=(n-2)*.08,i.add(s)}i.add(et(1.1,.5,1.1,Ce(8084108,{roughness:.95}),-5.4,.35,3.8)),i.add(et(1,.7,.2,Ce(8084108),-5.4,.75,4.3)),i.add(et(.9,.12,.7,Ce(5981750),5,1.1,-5));const t=Xt(.32,.32,.02,Ce(1909284),5,1.18,-5,24);i.add(t);for(const[n,s]of[[-3.5,-4],[0,-4],[3.5,-4]]){i.add(Xt(.02,.02,.8,Ce(2439994),n,5,s));const r=new ne(new _n(.36,.28,14),Ce(15255946,{emissive:15255946,emissiveIntensity:.35}));r.position.set(n,4.5,s),r.rotation.x=Math.PI,i.add(r)}}const gx={ice:dx,crystal:ux,cake:fx,taco:hx,juice:px,books:mx};function _x(i,e){const t=gx[i];t&&t(e)}function xx(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const Cs="#253b3a";function vx(i,e,t,n=1024,s=288){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.fillStyle=e,a.beginPath(),a.moveTo(8,14),a.lineTo(n-14,6),a.lineTo(n-6,s-14),a.lineTo(n*.62,s-5),a.lineTo(n*.3,s-8),a.lineTo(6,s-10),a.closePath(),a.fill();for(let c=0;c<500;c++)a.fillStyle=`rgba(90,65,35,${Math.random()*.035})`,a.fillRect(Math.random()*n,Math.random()*s,2,2);a.save(),a.translate(52,8),a.rotate(-.35),a.fillStyle="rgba(244,237,214,.7)",a.fillRect(-28,-7,56,14),a.restore(),a.save(),a.translate(n-52,s-8),a.rotate(.3),a.fillStyle="rgba(244,237,214,.65)",a.fillRect(-28,-7,56,14),a.restore();let o=92;for(a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.measureText(i).width>n-54&&o>22;)o-=3,a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.textAlign="center",a.textBaseline="middle",a.lineWidth=Math.max(3,o*.1),a.lineJoin="round",a.strokeStyle=t,a.strokeText(i,n/2,s/2),a.fillStyle=t,a.fillText(i,n/2,s/2),a.strokeStyle="#d97a6c",a.lineWidth=4,a.beginPath();for(let c=0;c<8;c++){const d=c*Math.PI/4,u=c%2?4:10,f=n-40,p=22;c?a.lineTo(f+Math.cos(d)*u,p+Math.sin(d)*u):a.moveTo(f+Math.cos(d)*u,p+Math.sin(d)*u)}a.closePath(),a.stroke();const l=new Oi(r);return l.colorSpace=Ot,l}function Dr(i,e,t,n,s,r,a,o,l,c=0){const d=new ne(new nn(o,l),new $t({toneMapped:!1,map:vx(e,t,n),side:Tt}));return d.position.set(s,r,a),d.rotation.y=c,i.add(d),d}const Zc=[["LOST SOCKS DETECTIVE AGENCY","NO BAD DECISIONS","PROFESSIONAL COUCH POTATO"],["SHADY CRYPTO NOT ACCEPTED","EVERYTHING MUST GO","EMPLOYEES ONLY"],["BURNING BONUSES","ASK ABOUT OUR GNOMES","CAFFEINE IS A VIRTUE"],["BALANCED LIFE IN PROGRESS","JACKPOT TUESDAY","WIN A LUXURY VACATION"],["ONE SCOOP = ONE CHOICE","FREE SPRINKLES FRIDAY","CONE-SEQUENCE: DELICIOUS"],["AURA PHOTOS WHILE YOU WAIT","SAGE SALE TODAY","NO REFUNDS ON VIRTUES"],["CAKE +25 PTS","FROSTING IS A LIFESTYLE","EAT THE RIND, GAIN WISDOM"],["FRESH TORTILLAS 24/7","ELOTE IS A LIFESTYLE","TIP YOUR BANKER"],["SQUEEZE THE DAY","BLEND RESPONSIBLY","NO ADDED SUGAR, HONEST"],["BOOKS: 3 FOR $5","PLEASE RETURN ON TIME","SILENCE IS A VIRTUE"]],Qc=["#f4cd68","#8d4db3","#d97a6c","#3d9ecb","#f4a6bd","#9ad9c8","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function qa(i,e,t,n,s){if(!n.length)return;const r=new rs(e,t,n.length),a=new qt,o=new rt;n.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.sx??l.s??1,l.sy??l.s??1,l.sz??l.s??1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),s&&(o.setHex(s[c]),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,i.add(r)}function Sx(i,e,t=1){const n=xx(t*7919+13),s=Zc[e%Zc.length],r=Qc[e%Qc.length],a=e===7||e===8;a||s.forEach((v,E)=>{Dr(i,v,E===1?r:E===0?Cs:"#f6f0e0",E===0?"#f4cd68":E===1?"#fffdf0":Cs,-5.6+E*5.6,4.24,-10.52,3.3,.52)}),a||Dr(i,["TODAY ONLY · 25% OFF","BUY 2 GET 1","SPECIAL: 99¢","FRESH DAILY","ALL SALES FINAL","DOUBLE POINTS","FREE SAMPLE","CASH ONLY","OPEN 24 HR","MEMBER DEAL"][e%10],"#f4cd68",Cs,7,2.45,-10.51,2.8,.52);const o=[16043368,9260467,14252652,4038347,16033469,10148296,14913445,15909198,8376772,12872538],l=o[e%o.length],c=new st;c.position.set(-3.9,0,-4.6);const d=new ne(new Dt(1.1,1.55,.8),new tt({color:l,roughness:.55}));d.position.y=.78,d.castShadow=!0,c.add(d);const u=new ne(new Dt(.78,.55,.06),new tt({color:1911852,emissive:3112313,emissiveIntensity:.35}));u.position.set(0,1.14,.43),c.add(u);for(let v=0;v<3;v++){const E=new ne(new _t(.09,12,10),new tt({color:[14241597,8368233,16043368][v],roughness:.4}));E.position.set(-.27+v*.27,.62,.43),c.add(E)}Dr(c,["SLUSH-E","REIKI","JUMBO","SLAM-O-MATIC","SCOOP-O-MATIC","AURA-CAM","FROST-O-MATIC","SALSA-O-MATIC","BLEND-O-MATIC","STAMP-O-MATIC"][e%10],Cs,"#f4cd68",0,1.56,0,1,.32),i.add(c);const f=[],p=[];for(let v=0;v<6;v++){const E=v%2?1:-1;f.push({x:E*(1.75+n()*.5),y:1.16,z:-1.3+n()*2.6,s:.14+n()*.05}),p.push([16183520,16043368,4038347,14252652][v%4])}qa(i,new Nt(.5,.5,1,12),new tt({color:16777215,roughness:.5}),f,p);const g=[],x=[];for(let v=0;v<5;v++)g.push({x:-2.2+v*1.1,y:1.06,z:-.5+n()*1.5,ry:(n()-.5)*.5}),x.push(v%2?16183520:16043368);qa(i,new Dt(.34,.014,.5),new tt({color:16777215,roughness:.9}),g,x);const _=[],m=[];for(let v=0;v<4;v++){const E=v%2?1:-1;_.push({x:E*(4.2+n()*3),y:.25,z:3+n()*4.5,s:.42,ry:(n()-.5)*.4}),m.push([13146986,12093270,14264428,13146986][v])}qa(i,new Dt(1,1,1),new tt({color:16777215,roughness:.95}),_,m),Dr(i,"ORDER UP!",Cs,"#f4cd68",3.1,2.15,-4.55,1.3,.44)}const Ka=new Map,bu=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),jc='"Patrick Hand", "Comic Sans MS", cursive',Mx='"Special Elite", "Courier New", monospace';function vl(i,e,t,n){if(Ka.has(i))return Ka.get(i);const s=document.createElement("canvas");s.width=e,s.height=t,n(s.getContext("2d"),e,t);const r=new Oi(s);return r.colorSpace=Ot,r.minFilter=Pn,r.magFilter=Ht,r.generateMipmaps=!0,r.anisotropy=16,r.needsUpdate=!0,Ka.set(i,r),r}function yx(i,e,t,n=!1){for(let s=0;s<900;s++)i.fillStyle=`rgba(${n?"255,255,255":"90,65,35"},${Math.random()*.035})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}function Sl(i,e,t,n,s,r,a,o=1){const l=bu(o+e.length*31),c=e.split(/\s+/);for(i.font=`${r}px ${jc}`;i.measureText(e).width>s&&r>26;)r-=3,i.font=`${r}px ${jc}`;i.textAlign="center",i.textBaseline="middle";const d=c.map(p=>i.measureText(p).width),u=d.reduce((p,g)=>p+g,0)+(c.length-1)*r*.28;let f=t-u/2;return c.forEach((p,g)=>{i.save(),i.translate(f+d[g]/2,n+(l()-.5)*r*.13),i.rotate((l()-.5)*.1),i.lineWidth=Math.max(3,r*.1),i.strokeStyle=a,i.lineJoin="round",i.strokeText(p,0,0),i.fillStyle=a,i.fillText(p,0,0),i.restore(),f+=d[g]+r*.28}),r}function Eu(i,e,t,n,s=3){const r=bu(s),a=5;for(let o=0;o<a;o++){const l=30+r()*(e-60),c=o%2?20+r()*22:t-22-r()*20;if(i.strokeStyle=n[o%n.length],i.lineWidth=4,i.lineCap="round",o%3===0)i.beginPath(),i.moveTo(l-14,c),i.quadraticCurveTo(l-7,c-8,l,c),i.quadraticCurveTo(l+7,c+8,l+14,c),i.stroke();else if(o%3===1)i.beginPath(),i.arc(l,c,8,.4,Math.PI*1.7),i.stroke();else{i.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,f=d%2?4:10;d?i.lineTo(l+Math.cos(u)*f,c+Math.sin(u)*f):i.moveTo(l+Math.cos(u)*f,c+Math.sin(u)*f)}i.closePath(),i.stroke()}}}function bx(i,e={}){const{bg:t="#e8d6b2",ink:n="#253b3a",accent:s="#d97a6c",sub:r="",w:a=640,h:o=180}=e;return vl(`paper_${i}_${r}_${t}`,a,o,l=>{l.fillStyle=t,l.beginPath(),l.moveTo(8,14),l.lineTo(a-16,7),l.lineTo(a-6,o-18),l.lineTo(a*.6,o-5),l.lineTo(a*.3,o-9),l.lineTo(6,o-12),l.closePath(),l.fill(),yx(l,a,o),l.save(),l.translate(58,10),l.rotate(-.35),l.fillStyle="rgba(244,237,214,.65)",l.fillRect(-30,-8,60,16),l.restore(),l.save(),l.translate(a-60,o-10),l.rotate(.3),l.fillStyle="rgba(244,237,214,.6)",l.fillRect(-30,-8,60,16),l.restore();const c=Sl(l,i,a/2,o*(r?.42:.5),a-70,Math.min(72,o*.42),n,i.length+2);return r&&(l.font=`26px ${Mx}`,l.fillStyle=s,l.textAlign="center",l.fillText(r,a/2,o*.78)),Eu(l,a,o,[s,n],i.length+11),c})}function Ex(i,e={}){const{bg:t="#d97a6c",ink:n="#fffdf0",accent:s="#f4cd68",w:r=1024,h:a=256}=e;return vl(`ribbon_${i}_${t}`,r,a,o=>{o.clearRect(0,0,r,a);const l=34;o.fillStyle=t,o.beginPath(),o.moveTo(l,20),o.lineTo(r-l,20),o.lineTo(r-l,a-20),o.lineTo(l,a-20),o.closePath(),o.fill(),o.fillStyle="#a84f56",o.beginPath(),o.moveTo(l,20),o.lineTo(4,52),o.lineTo(38,80),o.lineTo(l,70),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r-l,20),o.lineTo(r-4,52),o.lineTo(r-38,80),o.lineTo(r-l,70),o.closePath(),o.fill(),o.strokeStyle="rgba(255,253,240,.5)",o.lineWidth=3,o.setLineDash([10,8]),o.strokeRect(l+12,32,r-(l+12)*2,a-64),o.setLineDash([]),Sl(o,i,r/2,a/2+4,r-140,Math.min(74,a*.42),n,i.length+5),o.strokeStyle=s,o.lineWidth=4;for(const c of[70,r-70]){o.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,f=d%2?4:11;d?o.lineTo(c+Math.cos(u)*f,a/2+Math.sin(u)*f):o.moveTo(c+Math.cos(u)*f,a/2+Math.sin(u)*f)}o.closePath(),o.stroke()}})}function Tx(i="SLAP HERE · MATCH WINS THE PILE"){return vl("tablemat_"+i,1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle="rgba(243,231,208,.85)",e.lineWidth=10,e.setLineDash([26,18]),e.beginPath(),e.ellipse(t/2,n/2,t*.45,n*.42,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),Sl(e,i,t/2,n/2,t*.78,76,"#f4cd68",i.length),Eu(e,t,n,["#f4cd68","#f3e7d0","#d97a6c"],21)})}const ed=[{key:"fortune",label:"FORTUNE",color:16043368,ink:"#253b3a",accent:"#d97a6c"},{key:"vice",label:"VICE",color:9260467,ink:"#fffdf0",accent:"#f4cd68"},{key:"badbreak",label:"BAD BREAK",color:13222596,ink:"#253b3a",accent:"#3d9ecb"},{key:"lifestyle",label:"LIFESTYLE",color:14252652,ink:"#fffdf0",accent:"#f4cd68"},{key:"action",label:"WILD",color:4038347,ink:"#fffdf0",accent:"#f4cd68"}],qn=1.07,Wr=1.62,Xr=.8;function Rn(i,e={}){return new tt({color:i,roughness:.65,...e})}function Ja(i,e,t,n,s=0,r=0,a=0){const o=new ne(new Dt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}const ra=i=>-Math.PI/2+i*(2*Math.PI/5),wx=i=>new N(Math.cos(ra(i))*Wr,qn+.04,Math.sin(ra(i))*Xr);function Ax(i){const e=new st;i.add(e);const t=[],n=[],s=new ne(new Ai(.72,.82,48),new $t({color:14930868,side:Tt,transparent:!0,opacity:.85}));s.rotation.x=-Math.PI/2,s.scale.set(Wr/.77,Xr/.77,1),s.position.y=qn,e.add(s);const r=new ne(new Ai(.7,.72,48),new $t({color:2439994,side:Tt,transparent:!0,opacity:.35}));r.rotation.x=-Math.PI/2,r.scale.set(Wr/.77,Xr/.77,1),r.position.y=qn+.002,e.add(r),ed.forEach((A,b)=>{const h=wx(b);n.push(h.clone());const S=new st;S.position.set(h.x,qn,h.z),S.rotation.y=-ra(b)-Math.PI/2,e.add(S);const R=Ja(.46,.022,.3,Rn(A.color,{roughness:.5}),0,.014,0);S.add(R),S.add(Ja(.48,.008,.32,Rn(2439994),0,.003,0));const w=new ne(new nn(.42,.12),new $t({toneMapped:!1,map:bx(A.label,{bg:"#f6f0e0",ink:A.ink,accent:A.accent,w:512,h:144}),side:Tt,transparent:!0}));w.position.set(0,.03,-.01),w.rotation.x=-Math.PI/2+.3,S.add(w);const D=b===0?new ne(new fl(.045),Rn(16774879,{emissive:16043368,emissiveIntensity:.2})):b===4?new ne(new si(.045,.015,8,14),Rn(16774879)):new ne(new ms(.045,0),Rn(16774879));D.position.set(0,.065,.09),D.castShadow=!0,S.add(D);const k=new ne(new Ai(.22,.28,20),new $t({color:A.color,side:Tt,transparent:!0,opacity:0}));k.rotation.x=-Math.PI/2,k.position.set(h.x,qn+.006,h.z),e.add(k),t.push({def:A,tile:S,top:R,icon:D,halo:k,glow:0})});const a=new st,o=new ne(new Nt(.045,.065,.11,10),Rn(16043368,{metalness:.45,roughness:.3}));o.position.y=.055,o.castShadow=!0,a.add(o);const l=new ne(new _t(.048,10,8),Rn(16249311,{emissive:16043368,emissiveIntensity:.3}));l.position.y=.14,l.castShadow=!0,a.add(l),a.position.copy(n[0]),e.add(a);const c=[];function d(A,b){const h=A%t.length,S=Math.floor(b/2)%3;if(c[h*3+S])return;const R=new st;R.add(Ja(.055,.045,.055,Rn(8368233),0,.022,0));const w=new ne(new _n(.042,.035,4),Rn(14252652));w.position.y=.06,w.rotation.y=Math.PI/4,R.add(w);const D=n[h];R.position.set(D.x-.15+S*.15,qn+.028,D.z+.11),e.add(R),c[h*3+S]=R}let u=0,f=a.position.clone(),p=a.position.clone(),g=1;function x(A){const b=ed.findIndex(h=>h.key===A);b<0||b===u||(u=b,f=a.position.clone(),p=n[b].clone(),g=0)}function _(A,b){g<1?(g=Math.min(1,g+A*3.2),a.position.lerpVectors(f,p,g),a.position.y=qn+.03+Math.sin(g*Math.PI)*.16):a.position.y=qn+.03+Math.sin(b*3)*.012,a.rotation.y+=A*1.1,t.forEach((h,S)=>{const R=S===u?1:0;h.glow+=(R-h.glow)*Math.min(1,A*7),h.halo.material.opacity=h.glow*.85,h.top.material.emissive.setHex(h.def.color),h.top.material.emissiveIntensity=h.glow*.35,h.icon.rotation.y+=A*(.6+h.glow*2.5),h.icon.position.y=.065+h.glow*.02+Math.sin(b*2+S)*.005})}function m(A,b){const h=new st,S=new ne(new Nt(.045,.07,.1,10),Rn(A,{roughness:.5}));S.position.y=.05,S.castShadow=!0,h.add(S);const R=new ne(new _t(.048,10,8),Rn(b,{roughness:.5}));return R.position.y=.14,R.castShadow=!0,h.add(R),h.visible=!1,e.add(h),h}const v={player:m(14252652,16043368),banker:m(9260467,16043368)};function E(A){v.player.visible=!!A,v.banker.visible=!!A}function M(A,b){const h=(S,R,w)=>{const D=ra(R%5)+w*.14;S.position.set(Math.cos(D)*(Wr+w),qn+.03,Math.sin(D)*(Xr+w*.4))};h(v.player,A,-.12),h(v.banker,b,.12)}return{group:e,tiles:t,tilePositions:n,setActive:x,update:_,houseFor:d,setRaceMode:E,setRacePositions:M}}const td=["WEDGE & WHIM MARKET","THE BACKROOM","MARKET STREET","THE BALANCED LIFE","SCOOP & SMILE","MOON & MANTLE","SWEET PEACH","THE WHEEL & WRAP","FRESH SQUEEZE","THE READING NOOK"],nd=["#d97a6c","#3d9ecb","#8d4db3","#f4cd68","#f4a6bd","#9b6dc3","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function Rx(i,e){const t=td[e]||td[0],n=nd[e%nd.length],s=`SHOP ${String(e+1).padStart(2,"0")} · ${t}`;i.children.forEach(d=>{!d.isMesh||!d.geometry?.parameters?.width||d.geometry.parameters.width>=6&&d.position.y>4.5&&(d.visible=!1)});const r=new st;r.position.set(0,5.35,-10.3),r.rotation.z=e%2?.012:-.012,i.add(r);const a=Ex(s,{bg:n,ink:"#fffdf0",accent:"#f4cd68"}),o=new ne(new nn(6.2,1.3),new $t({toneMapped:!1,map:a,transparent:!0,side:Tt,depthWrite:!1}));o.castShadow=!1,r.add(o);const l=new tt({color:3811868,roughness:.9});for(const d of[-1.7,1.7]){const u=new ne(new Nt(.022,.022,.55,6),l);u.position.set(d,.9,0),r.add(u)}const c=new ne(new _t(.07,10,8),new tt({color:16043368,metalness:.6,roughness:.3}));return c.position.set(0,.75,.03),r.add(c),{group:r,banner:o}}const Cx=[0,1,2,3,4,5,6,9],id=[{bg:"#2f7d79",fg:"#f4cd68",label:"FRESH AISLE",accent:16043368,tile:"#efe9da",grid:"#c9bda4"},{bg:"#3d4a52",fg:"#f4cd68",label:"RECEIVING",accent:10135464,tile:"#d5d8d4",grid:"#a5aaa4"},{bg:"#253b3a",fg:"#f4cd68",label:"MAIN STREET",accent:14252652,tile:"#e8ded0",grid:"#bdae96"},{bg:"#5a3d68",fg:"#ffe9a8",label:"LIFE BALANCE",accent:15255946,tile:"#ece2e6",grid:"#c4b0bd"},{bg:"#f4a6bd",fg:"#253b3a",label:"SCOOP LINE",accent:10148296,tile:"#fff3f5",grid:"#e9cdd7"},{bg:"#8d4db3",fg:"#f4cd68",label:"MOON HOURS",accent:16043368,tile:"#e9e0f0",grid:"#c4b3d3"},{bg:"#e38fa5",fg:"#fffaf2",label:"FROSTING",accent:16043368,tile:"#fff1f2",grid:"#e8cfd5"},{bg:"#9b6b4a",fg:"#fffaf2",label:"LISTEN UP",accent:4038347,tile:"#eee0c8",grid:"#c8b497"}];function mn(i,e={}){return new tt({color:i,roughness:.82,metalness:.04,...e})}function on(i,e,t,n,s=0,r=0,a=0,o=!1){const l=new ne(new Dt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}const Za=new Map;function Px(i,e){const t=i+e;if(Za.has(t))return Za.get(t);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,128,128),s.fillStyle=i,s.fillRect(5,5,118,118),s.fillStyle="rgba(90,80,65,.12)";for(let a=0;a<40;a++)s.fillRect(10+a*37%108,10+a*53%108,2,2);const r=new Oi(n);return r.colorSpace=Ot,r.wrapS=r.wrapT=$r,r.repeat.set(16,18),r.minFilter=Pn,r.magFilter=Ht,r.anisotropy=8,r.needsUpdate=!0,Za.set(t,r),r}function Lx(i,e,t){const n=mn(2439994),s=mn(e.accent,{emissive:e.accent,emissiveIntensity:.18}),r=3.85,a=-6.6,o=new st;o.position.set(0,r,a),i.add(o);for(const d of[-1.9,1.9])o.add(on(.035,1.27,.035,n,d,1.295,0));o.add(on(4.35,.1,.14,n,0,.66,0)),o.add(on(4.05,.06,.1,s,0,-.5,0));const l=new ne(new nn(3.7,.72),new $t({toneMapped:!1,map:xl(e.label,e.bg,e.fg,1024,192,76),side:Tt}));l.position.set(0,.06,.03),o.add(l);const c=(d,u,f,p=0)=>{const g=new ne(new _n(.18,.38,12),mn(d));g.position.set(u,f,.02),g.rotation.z=p,o.add(g)};switch(t){case 0:o.add(on(.54,.42,.03,mn(16183520),-2.35,.05,0)),o.add(on(.54,.42,.03,mn(16183520),2.35,.05,0));break;case 1:o.add(on(.5,.62,.04,mn(14264428),-2.35,.02,0)),o.add(on(.42,.12,.02,mn(2439994),-2.35,.24,.03));break;case 2:for(const d of[-2.35,2.35])o.add(on(.05,.7,.05,n,d,.05,0)),o.add(new ne(new _t(.12,10,8),s.clone())),o.children[o.children.length-1].position.set(d,.42,0);break;case 3:o.add(on(.9,.035,.035,n,0,-.72,0));for(const d of[-.34,.34])o.add(on(.18,.18,.02,mn(d<0?16043368:14252652),d,-.9,0));break;case 4:c(15909198,-2.35,0,Math.PI),c(16033469,2.35,0,Math.PI);break;case 5:for(const d of[-2.35,2.35]){const u=new ne(new ms(.2,0),mn(10186179,{roughness:.3}));u.position.set(d,0,0),o.add(u)}break;case 6:for(const d of[-2.35,2.35])o.add(new ne(new Nt(.2,.14,.25,12),mn(14913445))),o.children[o.children.length-1].position.set(d,0,0);break;case 9:for(const d of[-2.35,2.35])o.add(on(.44,.05,.3,mn(15984592),d,0,0));break}}function Ix(i,e){const t=id[e]||id[0],n=new st;n.name="ceilingKit",n.userData.ceilingKit=!0,i.add(n);const s=new ne(new nn(19.4,21.4),new tt({map:Px(t.tile,t.grid),roughness:.95,side:Tt}));s.rotation.x=Math.PI/2,s.position.set(0,5.78,0),s.receiveShadow=!0,n.add(s);const r=mn(7301728);for(const l of[-6,-2,2,6])n.add(on(.07,.09,21,r,l,5.72,0));for(const l of[-8,-3,2,7])n.add(on(19,.09,.07,r,0,5.71,l));const a=mn(10135464,{metalness:.35,roughness:.45}),o=new tt({color:16775394,emissive:16774352,emissiveIntensity:.75,roughness:.5});for(const l of[-5.4,0,5.4])for(const c of[-7.2,1.2])n.add(on(2,.1,.72,a,l,5.62,c)),n.add(on(1.82,.03,.56,o,l,5.55,c));Lx(n,t,e)}const sd=[[{kind:"cheese",color:15906107,accent:14252652},{kind:"box",color:16043368,accent:4038347},{kind:"carton",color:16183520,accent:4038347},{kind:"loaf",color:14264428,accent:8368233}],[{kind:"crate",color:13146986,accent:2439994},{kind:"jar",color:14252652,accent:16043368},{kind:"box",color:4038347,accent:16043368},{kind:"cheese",color:15906107,accent:9260467}],[{kind:"fruit",color:14252652,accent:8368233},{kind:"cheese",color:15906107,accent:2439994},{kind:"cup",color:4038347,accent:16043368},{kind:"loaf",color:14264428,accent:14252652}],[{kind:"cheese",color:16043368,accent:9260467},{kind:"fruit",color:8368233,accent:14252652},{kind:"jar",color:9260467,accent:16043368},{kind:"cup",color:16183520,accent:4038347}],[{kind:"cone",color:14197598,accent:16033469},{kind:"cup",color:10148296,accent:16043368},{kind:"fruit",color:16033469,accent:8368233},{kind:"carton",color:16773877,accent:16033469}],[{kind:"gem",color:10186179,accent:16043368},{kind:"jar",color:15181764,accent:8376772},{kind:"gem",color:8376772,accent:16043368},{kind:"cup",color:16181200,accent:16765286}],[{kind:"cupcake",color:14913445,accent:16043368},{kind:"carton",color:16774642,accent:14913445},{kind:"fruit",color:14241628,accent:8368233},{kind:"cup",color:16049072,accent:14252652}],[{kind:"taco",color:15909198,accent:8368233},{kind:"jar",color:14241597,accent:16043368},{kind:"fruit",color:15895595,accent:8368233},{kind:"cup",color:16183520,accent:14241597}],[{kind:"fruit",color:15902298,accent:8368233},{kind:"cup",color:9425077,accent:16043368},{kind:"carton",color:16249311,accent:15902298},{kind:"fruit",color:10212203,accent:14241628}],[{kind:"book",color:12872538,accent:16043368},{kind:"cup",color:15984592,accent:10185546},{kind:"book",color:7045032,accent:16043368},{kind:"cheese",color:16043368,accent:9260467}]];function pi(i,e={}){return new tt({color:i,roughness:e.roughness??.72,metalness:e.metalness??.04,...e})}function Ut(i,e,t,n,s=0,r=0,a=0){const o=new ne(new Dt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function is(i,e,t,n,s=0,r=0,a=0,o=12){const l=new ne(new Nt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Dx(i,e,t){const n=new st,s=pi(e),r=pi(t);switch(i){case"cheese":{const c=is(.02,.17,.28,s,0,.24,0,3);c.rotation.y=Math.PI/6,n.add(c);for(const[d,u]of[[.05,.22],[-.06,.3]]){const f=new ne(new _t(.025,8,6),r);f.position.set(d,u,.08),n.add(f)}break}case"box":n.add(Ut(.22,.32,.14,s,0,.26,0)),n.add(Ut(.18,.07,.012,r,0,.34,.075));break;case"carton":n.add(Ut(.17,.26,.16,s,0,.23,0));const a=new ne(new _n(.12,.1,4),r);a.position.set(0,.41,0),a.rotation.y=Math.PI/4,n.add(a);break;case"cone":n.add(new ne(new _n(.1,.26,12),s)),n.children[0].position.y=.2;const o=new ne(new _t(.11,12,10),r);o.position.y=.36,o.castShadow=!0,n.add(o);break;case"cup":n.add(is(.11,.08,.28,s,0,.24,0)),n.add(Ut(.02,.14,.02,r,.04,.42,0));break;case"loaf":n.add(Ut(.24,.2,.16,s,0,.22,0)),n.add(Ut(.25,.05,.17,r,0,.33,0));break;case"jar":n.add(is(.11,.11,.26,s,0,.22,0)),n.add(is(.115,.115,.05,r,0,.37,0));break;case"gem":{const c=new ne(new ms(.16,0),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Ut(.08,.04,.08,r,0,.44,0));break}case"cupcake":n.add(is(.09,.12,.17,r,0,.16,0));const l=new ne(new _t(.13,12,10),s);l.position.y=.3,l.castShadow=!0,n.add(l);break;case"taco":{const c=new ne(new Nt(.15,.15,.2,12,1,!1,0,Math.PI),s);c.rotation.z=Math.PI/2,c.rotation.y=Math.PI/2,c.position.y=.22,c.castShadow=!0,n.add(c),n.add(Ut(.22,.04,.1,r,0,.24,.04));break}case"book":n.add(Ut(.22,.32,.07,s,0,.26,0)),n.add(Ut(.18,.24,.012,pi(16183520),0,.26,.042)),n.add(Ut(.05,.02,.08,r,.04,.12,0));break;default:{const c=new ne(new _t(.14,12,10),s);c.position.y=.26,c.castShadow=!0,n.add(c),n.add(Ut(.07,.02,.04,r,.03,.41,0))}}return n}function Nx(){const i=new st;i.position.set(0,0,.36);const e=pi(10135464,{metalness:.35,roughness:.45}),t=pi(2439994);i.add(Ut(.26,.018,.32,e,0,.07,0));for(const n of[-.12,.12])for(const s of[-.15,.15]){i.add(Ut(.014,.18,.014,e,n,.16,s));const r=is(.035,.035,.02,t,n,.035,s,8);r.rotation.z=Math.PI/2,i.add(r)}i.add(Ut(.26,.014,.014,e,0,.25,-.15)),i.add(Ut(.26,.014,.014,e,0,.25,.15));for(const n of[-.12,.12])i.add(Ut(.014,.014,.32,e,n,.25,0)),i.add(Ut(.014,.16,.014,e,n,.32,-.16));return i.add(Ut(.26,.02,.02,pi(14252652),0,.4,-.16)),i}function Ux(i){const e=new st;e.userData.aisleShopper=!0;const t=new st;e.add(t),t.add(Dx(i.kind,i.color,i.accent));const n=pi(16775920),s=pi(2439994);for(const r of[-.045,.045]){const a=new ne(new _t(.026,8,6),n);a.position.set(r,.29,.11),t.add(a);const o=new ne(new _t(.012,6,5),s);o.position.set(r,.29,.132),t.add(o)}for(const r of[-.07,.07]){t.add(Ut(.05,.1,.05,s,r,.05,0));const a=Ut(.04,.04,.16,n,r*2.1,.26,.1);t.add(a)}return t.add(Nx()),e}function Ox(i,e){const t=sd[e%sd.length],n=[];return[-4.25,4.25].forEach((r,a)=>{for(let o=0;o<2;o++){const l=t[(a*2+o)%t.length],c=Ux(l),d=(a+o)%2?1:-1,u=a===0?o?3.2:-3.4:o?-4:1.8;c.position.set(r+(o?.16:-.16),0,u),c.rotation.y=d>0?0:Math.PI,i.add(c),n.push({root:c,walk:c.children[0],dir:d,speed:.85+(a+o)%3*.22,pause:0,phase:a*2.1+o*1.3})}}),{update(r,a){for(const o of n)o.pause>0?o.pause-=r:(o.root.position.z+=o.dir*o.speed*r,o.root.position.z>4.8&&(o.root.position.z=4.8,o.dir=-1,o.pause=.65),o.root.position.z<-6&&(o.root.position.z=-6,o.dir=1,o.pause=.65),o.root.rotation.y=o.dir>0?0:Math.PI),o.walk.position.y=Math.abs(Math.sin(a*6+o.phase))*.022,o.walk.rotation.z=Math.sin(a*6+o.phase)*.03}}}const ie={ink:2439994,cream:15984592,kraft:14264428,yellow:16043368,salmon:14252652,teal:3112313,cheddar:15906107,blue:4038347,green:8368233,concrete:12105133},Fx=["Tier 1 · Wedge & Whim Market","Tier 2 · The Backroom","Tier 3 · Market Street","Tier 4 · The Balanced Life","Shop 5 · Scoop & Smile Ice Cream","Shop 6 · Moon & Mantle Crystals","Shop 7 · Sweet Peach Cake Shop","Cart 8 · The Wheel & Wrap Taco Truck","Cart 9 · Fresh Squeeze Juice Van","Shop 10 · The Reading Nook"],Bx=[1911852,2304815,8828879,3810376,16178148,2366003,15982566,13227997,14084825,3812384];function ke(i,e={}){return new tt({color:i,roughness:e.roughness??.85,metalness:e.metalness??.04,...e})}function Ae(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new ne(new Dt(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function en(i,e,t,n,s=0,r=0,a=0,o=14){const l=new ne(new Nt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function dn(i,e,t,n,s,r,a,o,l=0){const c=new ne(new nn(e,t),new $t({toneMapped:!1,map:xl(i,n,s),side:Tt}));return c.position.set(r,a,o),c.rotation.y=l,c}const kx=[["CRUNCH WEDGES","AGED & CRISPY","#e8a52c","#253b3a","wedges"],["OAT WHIMS","BREAKFAST DELIGHT","#3d9ecb","#f4cd68","stars"],["CHEDDAR POP","SHARP & PUFFY","#d97a6c","#253b3a","wedges"],["HOLEY O'S","GOLDEN RINGS","#f4cd68","#2f7d79","o"],["BRIE BITS","SOFT & SAVORY","#8d4db3","#f4cd68","stars"],["SUNNY CRISP","MORNING CHEER","#7fb069","#253b3a","stars"]];function zx(){return kx.map(([i,e,t,n,s])=>new tt({map:ox(i,e,t,n,s),roughness:.55}))}function Ml(i,e,t,n,s,r){const a=new st;a.position.set(i,0,e);for(const o of[-n/2+.2,0,n/2-.2])a.add(Ae(.1,t*.98+.3,.1,s,-.55,(t*.98+.3)/2,o)),a.add(Ae(.1,t*.98+.3,.1,s,.55,(t*.98+.3)/2,o));for(let o=0;o<t;o++){const l=.42+o*.98;a.add(Ae(1.24,.09,n,r,0,l,0)),a.add(Ae(.03,.07,n,ke(ie.cream),i<0?.62:-.62,l-.06,0,!1))}return a}function Hx(i,e){return .47+Math.floor(i/2)*.9+e/2}function Gx(i,e){const t=ke(fn("#c69a62")),n=ke(ie.ink),s=[{w:.23,h:.58},{w:.28,h:.7},{w:.33,h:.82},{w:.39,h:.96}],r=[0,3,1,4,2,5];for(const a of[-5.6,-7.9]){const o=Ml(a,-1.2,3,13.5,n,t);i.add(o);for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<16;u++){const f=-7.2+u*.92,p=r[Math.floor(u/4)%r.length],g=c===0?3-u%2:u%4,x=s[g];for(const _ of[-1,1]){for(let m=0;m<2;m++){const v=Ae(x.w,x.h,.16,e[p],a+_*.28,d+x.h/2,f+(m-.5)*.22);v.rotation.y=(m?-.04:.04)*_,i.add(v)}c===0&&u%3===0&&i.add(Ae(x.w*.9,x.h*.9,.14,e[p],a+_*.28,d+x.h/2+.02,f-.26))}if(u%4===2)for(const _ of[-1,1]){const m=new ne(new nn(.64,.18),new $t({toneMapped:!1,map:wi(["$3.49","$4.29","$2.99","$5.99"][p%4],"#f4cd68","#253b3a"),side:Tt}));m.position.set(a+_*.64,d+.06,f),m.rotation.y=_*Math.PI/2,i.add(m)}}}const l=5.7;for(let c=0;c<6;c++){const d=r[c%3+1],u=s[c<2?3:1];i.add(Ae(u.w,u.h,.3,e[d],a-.34+c%2*.6,Hx(c,u.h),l))}i.add(dn("SALE!",1.2,.4,ie.salmon,"#fff",a,3.4,l+.2,0))}i.add(dn("AISLE 1 · BREAKFAST & CEREAL",3.2,.56,ie.ink,ie.yellow,-6.7,4.25,-1.2,Math.PI/2))}function Vx(i){const e=ke(fn("#c69a62")),t=ke(ie.ink),n=["#d97a6c","#3d9ecb","#7fb069","#f4cd68"].map((o,l)=>new tt({map:wi(["TOMATO","BEANS","PEAS","CORN"][l],"WEDGE & WHIM","#f6f0e0",o),roughness:.45})),s=["#e8a52c","#8d4db3","#d97a6c"].map((o,l)=>new tt({map:wi(["JAM","PICKLES","HONEY"][l],"SMALL BATCH","#f6f0e0",o),roughness:.35})),r=ke(14131290),a=new tt({map:wi("MILK","FRESH","#fbf7ea","#3d9ecb")});for(const o of[5.6,7.9]){i.add(Ml(o,-1.2,3,13.5,t,e));const l=[[2,4,2,4,2,4],[0,0,0,1,1,1],[3,3,3,3,3,3]];for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<18;u++){const f=-7.2+u*.86,p=l[c][Math.floor(u/3)%6];for(const g of[-1,1]){const x=o+g*.28;for(let _=0;_<3;_++){const m=f+(_-1)*.19;if(p===0)i.add(en(.14,.14,.44,n[Math.floor(u/3)%4],x,d+.22,m));else if(p===1)i.add(en(.13,.13,.3,s[Math.floor(u/3)%3],x,d+.15,m)),i.add(en(.14,.14,.05,ke(ie.ink),x,d+.32,m));else if(p===2){i.add(Ae(.22,.52,.22,a,x,d+.26,m));const v=new ne(new _n(.16,.14,4),a);v.position.set(x,d+.59,m),v.rotation.y=Math.PI/4,i.add(v)}else p===3?(i.add(Ae(.3,.24,.42,r,x,d+.12,m)),i.add(Ae(.32,.05,.44,ke(8368233),x,d+.25,m))):(i.add(en(.08,.1,.56,ke(3894090,{roughness:.25,metalness:.1}),x,d+.28,m)),i.add(en(.04,.04,.14,ke(ie.ink),x,d+.62,m)))}if(u%6===0){const _=new ne(new nn(.7,.2),new $t({toneMapped:!1,map:wi(["$2.49","$3.99","$1.99","$4.49"][u%4],"#f4cd68","#253b3a"),side:Tt}));_.position.set(o+g*.64,d+.05,f),_.rotation.y=g*Math.PI/2,i.add(_)}}}}}i.add(dn("AISLE 2 · PANTRY & PRESERVES",3.2,.56,ie.ink,ie.yellow,6.7,4.25,-1.2,-Math.PI/2))}function Wx(i,e){const t=new tt({map:Gn("#f2e6cd","#dfd0b2"),roughness:.8});i.add(Ae(20,.2,22,t,0,-.1,0,!1));const n=new tt({map:lx("#c99a68"),roughness:.92});i.add(Ae(20,6.2,.3,n,0,3.1,-10.8,!1)),i.add(Ae(.3,6.2,22,n,-9.9,3.1,0,!1)),i.add(Ae(.3,6.2,22,n,9.9,3.1,0,!1)),i.add(Ae(20,.28,.34,ke(ie.teal),0,2.3,-10.6)),i.add(dn("WEDGE & WHIM · FRESH DAILY",7.4,1.25,ie.ink,ie.cream,0,5.35,-10.58)),i.add(dn("SAMPLE THE CHEESE",2.5,.52,ie.yellow,ie.ink,-4.5,3.6,-10.57)),i.add(dn("NO BAD DECISIONS",2.5,.52,ie.salmon,"#fff",4.5,3.6,-10.57)),Gx(i,e),Vx(i);const s=[{x:-3.3,color:14241597,r:.16},{x:-2,color:15901242,r:.17},{x:2,color:8368233,r:.2},{x:3.3,color:12597547,r:.15}];for(const r of s){i.add(Ae(1.2,.35,1.5,ke(fn("#b88953")),r.x,.55,-8.3)),i.add(Ae(1.1,.08,1.4,ke(ie.green),r.x,.74,-8.3));for(let a=0;a<12;a++){const o=new ne(new _t(r.r,12,10),ke(r.color,{roughness:.55}));o.position.set(r.x-.4+a%4*.26,.84+Math.floor(a/4)*.16,-8.8+Math.floor(a/4)*.45),o.castShadow=!0,i.add(o)}}i.add(Ae(3.2,1,1.1,ke(ie.teal),0,.5,-6.4)),i.add(Ae(3.4,.12,1.25,ke(ie.cream),0,1.06,-6.4)),i.add(Ae(3.2,.55,.06,new tt({color:14676720,transparent:!0,opacity:.32,roughness:.1}),0,1.38,-6.05,!1)),i.add(Ae(.06,.55,1.1,new tt({color:14676720,transparent:!0,opacity:.32}),-1.6,1.38,-6.4,!1)),i.add(Ae(.06,.55,1.1,new tt({color:14676720,transparent:!0,opacity:.32}),1.6,1.38,-6.4,!1));for(let r=0;r<3;r++){const a=en(.32,.32,.22,ke(ie.cheddar,{roughness:.55}),-.9+r*.9,1.22,-6.4);i.add(a)}i.add(dn("DELI · AGED WEDGES",2.8,.5,ie.ink,ie.yellow,0,3.5,-10.56)),i.add(Ae(2.6,.88,.9,ke(ie.kraft),6.2,.44,-9)),i.add(Ae(2.6,.1,.85,ke(4871509,{roughness:.5}),6.2,.92,-9)),i.add(Ae(.9,.55,.6,ke(13214537,{metalness:.6,roughness:.3}),7.1,1.25,-9)),i.add(Ae(.6,.22,.04,ke(1652526,{emissive:3112313,emissiveIntensity:.5}),7.1,1.42,-8.68)),i.add(dn("CHECKOUT · NO CHEATING",2.5,.48,ie.salmon,"#fff",6.2,3.5,-10.56));for(const[r,a,o]of[[4.2,3.4,-.4],[-4.5,5,.3]]){const l=new st,c=ke(12568520,{metalness:.45,roughness:.4});l.add(Ae(1,.08,.7,c,0,.45,0)),l.add(Ae(1,.58,.06,c,0,.76,-.33)),l.add(Ae(.06,.58,.7,c,-.48,.76,0)),l.add(Ae(.06,.58,.7,c,.48,.76,0));for(const d of[-.38,.38])for(const u of[-.26,.26]){const f=en(.11,.11,.07,ke(ie.ink),d,.12,u);f.rotation.z=Math.PI/2,l.add(f)}l.position.set(r,0,a),l.rotation.y=o,i.add(l)}for(const r of[-6.5,-1.5,3.5])i.add(Ae(.7,.14,.7,ke(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.6}),0,5.5,r,!1))}function Xx(i){const e=new tt({map:Gn("#a9ada8","#969b96","#7d827d"),roughness:.95});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=ke(ie.concrete,{roughness:.98});i.add(Ae(20,6.2,.3,t,0,3.1,-10.8,!1)),i.add(Ae(.3,6.2,22,t,-9.9,3.1,0,!1)),i.add(Ae(.3,6.2,22,t,9.9,3.1,0,!1)),i.add(dn("THE BACKROOM · MIDNIGHT RESTOCK",7.4,1.25,ie.ink,ie.salmon,0,5.35,-10.58)),i.add(dn("EMPLOYEES ONLY",2.4,.55,ie.yellow,ie.ink,-4.6,3.6,-10.57)),i.add(dn("SCAN EVERYTHING",2.4,.55,ie.salmon,"#fff",4.6,3.6,-10.57));const n=ke(6911610,{metalness:.4,roughness:.55}),s=ke(13146986,{roughness:.95}),r=ke(12093270,{roughness:.95});for(const a of[-6.2,-8.2,6.2,8.2]){i.add(Ml(a,-1,4,14,n,n));for(let o=0;o<4;o++){const l=.47+o*.98;for(let c=0;c<8;c++){const d=-6.8+c*1.7;for(const u of[-1,1]){const f=.4+(c+o)%3*.1,p=.45+(c*2+o)%3*.14;i.add(Ae(f,p,.7,(c+o)%2?s:r,a+u*.28,l+p/2,d))}}}}i.add(Ae(9.5,.85,1.2,n,0,.42,-8.4)),i.add(Ae(9.4,.1,1,ke(3160122,{roughness:.6}),0,.9,-8.4));for(let a=0;a<5;a++)i.add(Ae(.55,.45,.55,s,-3.6+a*1.8,1.18,-8.4));i.add(Ae(3.6,4,.15,ke(7240832,{metalness:.3}),0,2,-10.62));for(let a=0;a<8;a++)i.add(Ae(3.6,.06,.18,n,0,.3+a*.5,-10.52));for(const a of[-6,-1,4])i.add(Ae(4.2,.12,.28,ke(15267583,{emissive:14217471,emissiveIntensity:.9}),0,5.6,a,!1))}function Yx(i){const e=new tt({map:Gn("#cfc3ad","#bfb29c","#9c917e"),roughness:.95});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=[{x:-6.5,w:6,color:15120296,label:"THE CHEESE SHOP"},{x:0,w:6,color:15980448,label:"WEDGE & WHIM"},{x:6.5,w:6,color:11127234,label:"CORNER CAFÉ"}];for(const s of t){i.add(Ae(s.w,5.6,.4,ke(s.color),s.x,2.8,-10.4)),i.add(Ae(s.w+.3,.3,.9,ke(ie.ink),s.x,5.7,-10.2));const r=new ne(new Dt(s.w+.4,.08,1.6),new tt({map:sa(s.color===11127234?"#3d9ecb":"#d97a6c","#f3e7d0"),roughness:.85}));r.position.set(s.x,3.6,-9.5),r.rotation.x=.22,r.castShadow=!0,i.add(r),i.add(dn(s.label,s.w-.6,.65,ie.ink,ie.yellow,s.x,4.6,-10.18)),i.add(Ae(s.w-1.4,1.8,.06,ke(10407892,{transparent:!0,opacity:.5}),s.x,1.7,-10.15)),i.add(Ae(s.w-1.2,.12,.16,ke(ie.ink),s.x,.85,-10.12))}i.add(dn("MARKET STREET · RUSH HOUR",7.4,1.25,ie.ink,ie.yellow,0,6,-10.15));for(const s of[-8.2,8.2]){i.add(en(.09,.11,4.4,ke(ie.ink,{metalness:.4}),s,2.2,-4.5));const r=new ne(new _t(.28,14,12),ke(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.8}));r.position.set(s,4.5,-4.5),i.add(r)}const n=new st;n.add(Ae(1.5,.55,.9,ke(fn("#c69a62")),0,.45,0));for(let s=0;s<12;s++){const r=new ne(new _t(.13,10,8),ke([14252652,16043368,9260467,8368233][s%4]));r.position.set(-.55+s%4*.36,.85,-.25+Math.floor(s/4)*.25),n.add(r)}n.position.set(-7.2,0,2.5),i.add(n);for(const[s,r]of[[6.8,2.2],[-6.8,-3.2]]){i.add(en(.06,.06,.9,ke(ie.ink),s,.45,r)),i.add(en(.55,.55,.08,ke(ie.cream),s,.92,r,20));const a=new ne(new _n(.95,.42,12),new tt({map:sa("#d97a6c","#f3e7d0")}));a.position.set(s,2.05,r),i.add(a)}for(let s=0;s<14;s++){const r=Ae(.24,.3,.02,ke([ie.yellow,ie.salmon,ie.blue,ie.green][s%4]),-6.5+s*1,4.3-Math.sin(s/13*Math.PI)*.4,-7,!1);r.rotation.z=s%2?.15:-.15,i.add(r)}}function $x(i){const e=new tt({map:Gn("#efe5f2","#dcd0e4","#b8a6c4"),roughness:.45,metalness:.08});i.add(Ae(20,.2,22,e,0,-.1,0,!1));const t=ke(15260911,{roughness:.7});i.add(Ae(20,7,.3,t,0,3.5,-10.8,!1)),i.add(Ae(.3,7,22,t,-9.9,3.5,0,!1)),i.add(Ae(.3,7,22,t,9.9,3.5,0,!1)),i.add(dn("THE BALANCED LIFE · JACKPOT",7.8,1.35,"#4b2768",ie.yellow,0,5.8,-10.58));for(const r of[-7.4,-4.2,4.2,7.4])i.add(en(.34,.38,5.6,ke(15984592,{roughness:.4}),r,2.8,-9.6,16)),i.add(Ae(.95,.24,.95,ke(ie.yellow,{metalness:.5,roughness:.3}),r,5.65,-9.6)),i.add(Ae(.95,.24,.95,ke(ie.yellow,{metalness:.5,roughness:.3}),r,.12,-9.6));const n=ke(ie.yellow,{metalness:.7,roughness:.25});i.add(en(.14,.22,3.2,n,0,1.6,-8.6)),i.add(Ae(3.4,.12,.12,n,0,3.2,-8.6));for(const r of[-1.5,1.5]){i.add(en(.02,.02,1,n,r,2.65,-8.6));const a=en(.55,.45,.08,n,r,2.1,-8.6,20);i.add(a)}const s=[ie.yellow,ie.salmon,ie.blue,ie.purple||9260467];for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=Ae(.7,1.05,.04,ke(s[r%4],{roughness:.4}),Math.cos(a)*6.2,3.2+Math.sin(r*1.7)*.5,-5+Math.sin(a)*2.2);o.rotation.set(.1,a,Math.sin(r)*.2),i.add(o)}for(let r=0;r<40;r++){const a=Ae(.06,.06,.02,ke([ie.yellow,ie.salmon,ie.blue,9260467][r%4]),(Math.random()-.5)*16,1.5+Math.random()*4.5,-9+Math.random()*12,!1);i.add(a)}}const qx=[[{id:"jar_0",station:"stock",color:ie.salmon,from:[-1.85,1.22,-.55],to:[-.42,1.56,-1.65],shape:"jar"},{id:"jar_1",station:"stock",color:ie.yellow,from:[-1.3,1.22,-.55],to:[0,1.56,-1.65],shape:"jar"},{id:"jar_2",station:"stock",color:ie.green,from:[-.75,1.22,-.55],to:[.42,1.56,-1.65],shape:"jar"},{id:"bag_0",station:"bag",color:ie.blue,from:[-2.7,1.16,.75],to:[-2.03,1.72,.55],shape:"box"},{id:"bag_1",station:"bag",color:ie.cheddar,from:[-2.25,1.16,.75],to:[-1.85,1.72,.55],shape:"box"},{id:"bag_2",station:"bag",color:ie.salmon,from:[-1.8,1.16,.75],to:[-1.67,1.72,.55],shape:"box"},{id:"sample_0",station:"sample",color:ie.cheddar,from:[1.55,1.22,.35],to:[2.5,1.22,.35],shape:"cube"},{id:"sample_1",station:"sample",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"cube"},{id:"sample_2",station:"sample",color:ie.cheddar,from:[2.25,1.22,.35],to:[2.9,1.22,.35],shape:"cube"}],[{id:"crate_0",station:"sort",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"crate"},{id:"crate_1",station:"sort",color:ie.kraft,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"crate"},{id:"crate_2",station:"sort",color:ie.kraft,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"crate"},{id:"scan_0",station:"scan",color:ie.cream,from:[-2.6,1.2,.7],to:[-1.9,1.48,.55],shape:"box"},{id:"scan_1",station:"scan",color:ie.cream,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"box"},{id:"scan_2",station:"scan",color:ie.cream,from:[-1.6,1.2,.7],to:[-1.8,1.48,.55],shape:"box"},{id:"pkg_0",station:"conveyor",color:ie.blue,from:[1.5,1.22,.35],to:[2.5,1.22,.35],shape:"crate"},{id:"pkg_1",station:"conveyor",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"crate"},{id:"pkg_2",station:"conveyor",color:ie.salmon,from:[2.3,1.22,.35],to:[2.9,1.22,.35],shape:"crate"}],[{id:"bagA_0",station:"deliver",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"box"},{id:"bagA_1",station:"deliver",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"box"},{id:"bagA_2",station:"deliver",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"box"},{id:"coin_0",station:"tips",color:ie.yellow,from:[-2.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_1",station:"tips",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_2",station:"tips",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"flyer_0",station:"flyers",color:ie.cream,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"flyer_1",station:"flyers",color:ie.cream,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"flyer_2",station:"flyers",color:ie.cream,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"token_0",station:"weigh",color:ie.yellow,from:[-2.2,1.22,-.5],to:[-.4,1.56,-1.6],shape:"coin"},{id:"token_1",station:"weigh",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.56,-1.6],shape:"coin"},{id:"token_2",station:"weigh",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.56,-1.6],shape:"coin"},{id:"weight_0",station:"balance",color:ie.yellow,from:[-2.6,1.2,.7],to:[-2.03,1.7,.55],shape:"cube"},{id:"weight_1",station:"balance",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.7,.55],shape:"cube"},{id:"weight_2",station:"balance",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.67,1.7,.55],shape:"cube"},{id:"jack_0",station:"jackpot",color:ie.yellow,from:[1.5,1.22,.35],to:[2.5,1.45,.35],shape:"coin"},{id:"jack_1",station:"jackpot",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.45,.35],shape:"coin"},{id:"jack_2",station:"jackpot",color:ie.yellow,from:[2.3,1.22,.35],to:[2.9,1.45,.35],shape:"coin"}],[{id:"scoop_0",station:"scoop",color:16167108,from:[-2.2,1.22,-.5],to:[-.4,1.6,-1.6],shape:"cube"},{id:"scoop_1",station:"scoop",color:11985097,from:[-1.6,1.22,-.5],to:[0,1.6,-1.6],shape:"cube"},{id:"scoop_2",station:"scoop",color:16043368,from:[-1,1.22,-.5],to:[.4,1.6,-1.6],shape:"cube"},{id:"top_0",station:"toppings",color:16033469,from:[-2.6,1.2,.7],to:[-2.03,1.55,.55],shape:"jar"},{id:"top_1",station:"toppings",color:10148296,from:[-2.1,1.2,.7],to:[-1.85,1.55,.55],shape:"jar"},{id:"top_2",station:"toppings",color:9260467,from:[-1.6,1.2,.7],to:[-1.67,1.55,.55],shape:"jar"},{id:"wipe_0",station:"counter",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"wipe_1",station:"counter",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"wipe_2",station:"counter",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"chakra_0",station:"chakra",color:10186179,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"chakra_1",station:"chakra",color:15181764,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"chakra_2",station:"chakra",color:16044938,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"candle_0",station:"candles",color:16181200,from:[-2.6,1.2,.7],to:[-2.03,1.52,.55],shape:"jar"},{id:"candle_1",station:"candles",color:16181200,from:[-2.1,1.2,.7],to:[-1.85,1.52,.55],shape:"jar"},{id:"candle_2",station:"candles",color:16181200,from:[-1.6,1.2,.7],to:[-1.67,1.52,.55],shape:"jar"},{id:"tarot_0",station:"tarot",color:15984592,from:[1.5,1.22,.35],to:[2.5,1.32,.35],shape:"cube"},{id:"tarot_1",station:"tarot",color:15984592,from:[1.9,1.22,.35],to:[2.7,1.32,.35],shape:"cube"},{id:"tarot_2",station:"tarot",color:15984592,from:[2.3,1.22,.35],to:[2.9,1.32,.35],shape:"cube"}],[{id:"dec_0",station:"decorate",color:16176864,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"dec_1",station:"decorate",color:16049072,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"dec_2",station:"decorate",color:14084304,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"case_0",station:"case",color:16176864,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"cube"},{id:"case_1",station:"case",color:14084304,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"cube"},{id:"case_2",station:"case",color:15061742,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"cube"},{id:"box_0",station:"box",color:16043368,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"box_1",station:"box",color:16043368,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"box_2",station:"box",color:16043368,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"taco_0",station:"taco",color:15909198,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"cube"},{id:"taco_1",station:"taco",color:15246636,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"cube"},{id:"taco_2",station:"taco",color:16181192,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"cube"},{id:"salsa_0",station:"salsa",color:14241597,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"jar"},{id:"salsa_1",station:"salsa",color:15246636,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"jar"},{id:"salsa_2",station:"salsa",color:8368233,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"jar"},{id:"order_0",station:"order",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"order_1",station:"order",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"order_2",station:"order",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"blend_0",station:"blend",color:15902298,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"jar"},{id:"blend_1",station:"blend",color:10212203,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"jar"},{id:"blend_2",station:"blend",color:14241628,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"jar"},{id:"fruit_0",station:"fruit",color:15902298,from:[-2.6,1.2,.7],to:[-2.03,1.45,.55],shape:"cube"},{id:"fruit_1",station:"fruit",color:10212203,from:[-2.1,1.2,.7],to:[-1.85,1.45,.55],shape:"cube"},{id:"fruit_2",station:"fruit",color:15909198,from:[-1.6,1.2,.7],to:[-1.67,1.45,.55],shape:"cube"},{id:"cup_0",station:"cups",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.36,.35],shape:"jar"},{id:"cup_1",station:"cups",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.36,.35],shape:"jar"},{id:"cup_2",station:"cups",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.36,.35],shape:"jar"}],[{id:"shelve_0",station:"shelve",color:12872538,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"book"},{id:"shelve_1",station:"shelve",color:6130294,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"book"},{id:"shelve_2",station:"shelve",color:13738570,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"book"},{id:"display_0",station:"display",color:7045032,from:[-2.6,1.2,.7],to:[-2.03,1.42,.55],shape:"book"},{id:"display_1",station:"display",color:10185626,from:[-2.1,1.2,.7],to:[-1.85,1.42,.55],shape:"book"},{id:"display_2",station:"display",color:11903367,from:[-1.6,1.2,.7],to:[-1.67,1.42,.55],shape:"book"},{id:"stamp_0",station:"stamp",color:2439994,from:[1.5,1.22,.35],to:[2.5,1.33,.35],shape:"cube"},{id:"stamp_1",station:"stamp",color:2439994,from:[1.9,1.22,.35],to:[2.7,1.33,.35],shape:"cube"},{id:"stamp_2",station:"stamp",color:2439994,from:[2.3,1.22,.35],to:[2.9,1.33,.35],shape:"cube"}]],Kx={stock:"STOCK THE SHELF — click the 3 jars",bag:"PACK THE BAG — click the 3 groceries",sample:"SERVE SAMPLES — click the 3 cheese cubes",sort:"SORT THE CRATES — click the 3 crates",scan:"SCAN THE BOXES — click the 3 packages",conveyor:"LOAD THE CONVEYOR — click the 3 parcels",deliver:"DELIVER THE ORDER — click the 3 bags",tips:"COLLECT THE TIPS — click the 3 coins",flyers:"HAND OUT FLYERS — click the 3 flyers",weigh:"WEIGH THE CHOICES — click the 3 tokens",balance:"BALANCE THE SCALES — click the 3 weights",jackpot:"CLAIM THE JACKPOT — click the 3 gold coins",scoop:"SCOOP THE FLAVORS — click the 3 scoops",toppings:"FILL THE TOPPING BAR — click the 3 jars",counter:"WIPE THE COUNTER — click the 3 cloths",chakra:"SORT BY CHAKRA — click the 3 stones",candles:"LIGHT THE CANDLES — click the 3 candles",tarot:"LAY THE TAROT — click the 3 cards",decorate:"DECORATE THE CAKE — click the 3 tiers",case:"STOCK THE CASE — click the 3 cakes",box:"BOX THE PASTRY — click the 3 boxes",taco:"ASSEMBLE THE TACOS — click the 3 shells",salsa:"STOCK THE SALSA — click the 3 jars",order:"HAND OFF THE ORDER — click the 3 trays",blend:"BLEND THE SMOOTHIE — click the 3 blenders",fruit:"STACK THE FRUIT — click the 3 crates",cups:"CUP THE JUICE — click the 3 cups",shelve:"SHELVE THE BOOKS — click the 3 books",display:"BUILD THE DISPLAY — click the 3 feature books",stamp:"STAMP THE COVER — click the 3 stamps"};function Jx(i){let e;const t=ke(i.color,{roughness:.55,metalness:i.shape==="coin"?.65:.05});return i.shape==="coin"?(e=en(.14,.14,.05,t,0,0,0,16),e.rotation.x=Math.PI/2):i.shape==="jar"?e=en(.13,.13,.32,t):i.shape==="crate"?e=Ae(.34,.32,.34,ke(fn("#c69a62"))):i.shape==="book"?(e=Ae(.26,.38,.1,t),e.add(Ae(.2,.32,.012,ke(15984592),0,0,.056,!1))):i.shape==="cube"?e=Ae(.22,.22,.22,t):e=Ae(.28,.34,.28,t),e}function Zx(i){const e=new st;i.add(e);const t=zx(),n=[];for(let L=0;L<10;L++){const U=new st;U.visible=L===0,e.add(U),n.push(U)}Wx(n[0],t),Xx(n[1]),Yx(n[2]),$x(n[3]),["ice","crystal","cake","taco","juice","books"].forEach((L,U)=>_x(L,n[4+U])),Cx.forEach(L=>Ix(n[L],L));const r=[];n.forEach((L,U)=>{Sx(L,U,U+1),Rx(L,U),r.push(Ox(L,U))});function a(){}const o=new st;e.add(o),o.add(Ae(4.8,.9,2.7,ke(13808780),0,.45,0));const l=Ae(5.1,.13,3,ke(ie.teal),0,.88,0);o.add(l),o.add(Ae(5,.14,2.9,ke(ie.cream),0,.97,0));const c=new ne(new nn(3.2,1.55),new $t({toneMapped:!1,map:Tx("SLAP HERE · MATCH WINS THE PILE"),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(0,1.046,.1),o.add(c);const d=new ne(new Ai(.48,.58,36),new $t({color:ie.yellow,side:Tt}));d.rotation.x=-Math.PI/2,d.position.set(0,1.055,.15),o.add(d);const u=new st;e.add(u),u.add(Ae(1.5,.1,.45,ke(ie.ink),0,1.32,-1.65)),u.add(Ae(.1,.32,.1,ke(ie.ink),-.65,1.16,-1.65)),u.add(Ae(.1,.32,.1,ke(ie.ink),.65,1.16,-1.65));const f=Ae(.75,.85,.45,ke(13146986),-1.85,1.42,.55);f.material.transparent=!0,f.material.opacity=.72,u.add(f),u.add(Ae(1.1,.08,.65,ke(ie.ink),1.9,1.08,.35)),u.add(Ae(.75,.05,.45,ke(ie.cream),2.7,1.08,.35));const p=new st;p.position.set(0,1,-1.68),u.add(p),p.add(Ae(1.05,.44,.38,ke(ie.ink),0,.22,0)),p.add(Ae(1.15,.06,.46,ke(ie.kraft),0,.46,0)),p.add(Ae(.3,.16,.3,ke(5989480),0,.55,-.05));const g=new tt({color:ie.yellow,emissive:ie.yellow,emissiveIntensity:.35,roughness:.45}),x=new tt({color:16774096,emissive:16774096,emissiveIntensity:.55,roughness:.3}),_=Ae(.92,.07,.04,g,0,.3,.21);p.add(_);for(const L of[-.42,.42]){const U=new ne(new _t(.055,10,8),x);U.position.set(L,.3,.22),p.add(U)}const m=new N(0,1.58,-1.68);let v=0;const E=qx.map(L=>L.map(U=>{const z=Jx(U);z.position.set(...U.from),z.userData={id:U.id,station:U.station},u.add(z);const Y=new ne(new Ai(.17,.23,24),new $t({color:ie.yellow,side:Tt,transparent:!0,opacity:.9}));return Y.rotation.x=-Math.PI/2,Y.position.set(...U.from),Y.position.y+=.02,Y.visible=!1,u.add(Y),{id:U.id,station:U.station,mesh:z,glow:Y,restPos:new N(...U.from),targetPos:new N(...U.to),done:!1}})),M=Ax(e),A=new nu(16773586,26,22,1.6);A.position.set(0,5.3,0),e.add(A);let b=0;function h(){return E[b]}function S(L){b=Math.max(0,Math.min(9,L)),n.forEach((U,z)=>{U.visible=z===b}),l.material.color.setHex([ie.teal,14252652,4038347,9260467,16033469,10186179,14913445,15909198,9425077,10185546][b]),A.color.setHex([16773586,14280430,16770756,16769266,16770026,13678824,16768230,16769200,14217442,16769984][b]),k()}function R(L){for(const U of h())U.glow.visible=!!L&&U.station===L&&!U.done,U.mesh.material.emissive?.setHex(U.glow.visible?5981453:0);g.emissive.setHex(L?4038347:ie.yellow),g.color.setHex(L?4038347:ie.yellow)}function w(){v=1.15,g.emissive.setHex(8368233),g.color.setHex(8368233)}function D(L){return L.done=!0,L.glow.visible=!1,L.mesh.material.emissive?.setHex(0),L.mesh.position.copy(L.targetPos),h().filter(U=>U.station===L.station&&U.done).length>=3}function k(){for(const L of h())L.done=!1,L.mesh.position.copy(L.restPos),L.mesh.rotation.set(0,0,0),L.glow.visible=!1,L.mesh.material.emissive?.setHex(0)}return{root:e,island:o,lamp:A,boardLoop:M,setLandmarkLevels:a,setTier:S,setJobActive:R,completeProp:D,resetProps:k,celebrateJob:w,heroPos:m,update(L,U){if(r[b]?.update(L,U),v>0){v=Math.max(0,v-L);const z=v/1.15,Y=.35+Math.abs(Math.sin(U*14))*2.4*z;g.emissiveIntensity=Y,x.emissiveIntensity=.55+Y,_.scale.y=1+z*.7,v===0&&(g.emissive.setHex(ie.yellow),g.color.setHex(ie.yellow),x.emissiveIntensity=.55,_.scale.y=1)}},get props(){return h()},get tierName(){return Fx[b]},get tierSky(){return Bx[b]},jobLabel(L){return Kx[L]||L},pilePos:new N(0,1.09,.15),bankerPos:new N(0,0,-2.55)}}const Qx="modulepreload",jx=function(i,e){return new URL(i,e).href},rd={},ev=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=jx(d,n),d in rd)return;rd[d]=!0;const u=d.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const x=a[g];if(x.href===d&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Qx,u||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((g,x)=>{p.addEventListener("load",g),p.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function tv(i){let e=null,t=null;const n=[],s=[],r=[];let a=!1;try{e=await(await ev(()=>import("./box3d-CCH25xsQ.js"),[],import.meta.url)).default({locateFile:()=>"./assets/box3d.wasm"}),t=new e.World({gravity:{x:0,y:-9.81,z:0},enableSleep:!0,enableContinuous:!0}),a=!0,t.createBody({type:"static",position:{x:0,y:-.1,z:0}}).createBox({halfExtents:{x:10,y:.1,z:11},friction:.7}),t.createBody({type:"static",position:{x:0,y:.52,z:0}}).createBox({halfExtents:{x:2.45,y:.45,z:1.45},friction:.6});const _=t.createBody({type:"dynamic",position:{x:3.9,y:.45,z:3.4},linearDamping:.6,angularDamping:.6});_.createBox({halfExtents:{x:.55,y:.35,z:.38},density:.5,friction:.5,restitution:.2}),n.push({body:_,mesh:i.cart,offset:new N(0,-.35,0)})}catch(p){console.warn("[physics] Box3D WASM unavailable, using custom solver fallback:",p),window.__physicsError=String(p&&p.stack||p),t=null}function o(p,g){const x=i.pilePos;s.push({mesh:p,from:g.clone(),to:x.clone(),t:0,delay:.24,spin:(Math.random()-.5)*6,body:null}),p.userData.pendingBody=!0}function l(p){if(a&&t)try{const g=t.createBody({type:"dynamic",position:{x:p.to.x,y:p.to.y+.5+Math.random()*.12,z:p.to.z},rotation:{x:0,y:0,z:0,w:1},linearDamping:.35,angularDamping:.55});g.createBox({halfExtents:{x:.34,y:.015,z:.5},density:.25,friction:.55,restitution:.12}),n.push({body:g,mesh:p.mesh})}catch(g){console.warn("[physics] card body failed",g)}}function c(){if(!(!a||!t)){for(const p of n)try{p.mesh.userData.isCard&&p.body.applyLinearImpulseToCenter({x:(Math.random()-.5)*.25,y:.35,z:(Math.random()-.5)*.25},!0)}catch{}d(.55)}}function d(p=1){if(!a||!t)return;const g=n.find(x=>x.mesh===i.cart);if(g)try{g.body.applyLinearImpulseToCenter({x:-.4*p,y:.15*p,z:.25*p},!0),g.body.applyTorque({x:0,y:.4*p,z:0},!0)}catch{}}function u(p){r.push({prop:p,t:0,from:p.mesh.position.clone(),to:p.targetPos.clone()}),a&&t&&d(.25)}function f(p){for(let g=s.length-1;g>=0;g--){const x=s[g];if(x.t+=p,x.t<x.delay)continue;const _=Math.min(1,(x.t-x.delay)/.22);x.mesh.position.lerpVectors(x.from,x.to,_),x.mesh.position.y+=Math.sin(_*Math.PI)*.55,x.mesh.rotation.z=(1-_)*x.spin,x.mesh.rotation.x=(1-_)*.4,_>=1&&(x.mesh.rotation.set(-Math.PI/2,0,(Math.random()-.5)*.16),l(x),s.splice(g,1))}for(let g=r.length-1;g>=0;g--){const x=r[g];x.t+=p*4.5;const _=Math.min(1,x.t);x.prop.mesh.position.lerpVectors(x.from,x.to,_),x.prop.mesh.position.y+=Math.sin(_*Math.PI)*.35,x.prop.mesh.rotation.y+=p*4,_>=1&&(x.prop.mesh.position.copy(x.to),r.splice(g,1))}if(a&&t){try{t.step(1/60,2)}catch(g){console.warn("[physics] step error",g)}for(const g of n)try{const x=g.body.getPosition(),_=g.body.getRotation();g.mesh.position.set(x.x,x.y,x.z),g.offset&&g.mesh.position.add(g.offset),g.mesh.quaternion.set(_.x,_.y,_.z,_.w)}catch{}}}return{step:f,addCardBody:o,slapPile:c,nudgeCart:d,placeProp:u,get engine(){return a?"Box3D WASM":"Custom solver"}}}const Qa=["I only charge what the market will bear.","Aged, not outdated. There is a difference.","Fine goods, fair price. The price is what I say it is.","Step right up. I sell quality, not discounts.","That card is pasteurized. Mine is aged. We are not the same.","I would never overcharge a friend. We are not friends yet.","A happy customer pays twice. It is basic arithmetic.","Mind the rind, and the bottom line.","I built this counter one honest wedge at a time.","You look like a negotiator. I love negotiators."],nv=["Beautiful play. I applaud the craftsmanship.","A sharp mind. I respect that.","Well played — almost worth the discount."],iv=["Nobody slam? Then nobody gets a deal.","Fine. I will wipe the counter and rebuild my margins.","That was a strategic pause. Do not call it hesitation."];function nt(i,e={}){return new tt({color:i,roughness:e.roughness??.65,metalness:e.metalness??.05,...e})}function St(i,e,t,n,s=0,r=0,a=0){const o=new ne(new Dt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function sv(){const e=new qd;e.absarc(0,0,1.06,0,Math.PI*2,!1);const t=[[-.7,.36,.18],[.72,.3,.16],[-.78,-.18,.17],[.78,-.22,.16],[-.46,-.56,.17],[.46,-.58,.16],[0,-.74,.14],[-.56,.72,.13],[.56,.72,.12]];for(const[l,c,d]of t){const u=new ko;u.absarc(l,c,d,0,Math.PI*2,!0),e.holes.push(u)}const n=new ul(e,{depth:.82,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.07,bevelThickness:.07,curveSegments:36});n.center();const s=new ne(n,nt(15906107,{map:cx(),roughness:.58,metalness:.02}));s.castShadow=!0,s.receiveShadow=!0;const r=nt(13206556,{roughness:.85});for(const l of[-.42,.42]){const c=new ne(new si(1.04,.065,10,48),r);c.position.z=l,c.castShadow=!0,s.add(c)}const a=new ne(new Nt(1.06-.01,1.06-.01,.8,48,1,!0),nt(14257186,{roughness:.82,side:Tt}));a.rotation.x=Math.PI/2,a.castShadow=!0,s.add(a);const o=nt(11037202,{roughness:1,side:Tt});for(const[l,c,d]of t){const u=new ne(new si(d,.028,8,20),o);u.position.set(l,c,.43),s.add(u)}return s}function rv(){const i=new st,e=nt(3351579,{roughness:.92}),t=new ne(new _t(.1,14,10),e);t.scale.set(1.5,.62,.7),t.position.set(0,-.01,.02),t.castShadow=!0,i.add(t);for(const n of[-1,1]){const s=new Gd([new N(n*.06,.01,.02),new N(n*.2,-.03,.05),new N(n*.36,.02,.06),new N(n*.49,.14,.05),new N(n*.52,.25,.02),new N(n*.44,.31,0)]),r=new ne(new hl(s,26,.052,9,!1),e);r.castShadow=!0,i.add(r);const a=new ne(new _t(.05,10,8),e);a.position.set(n*.44,.31,0),i.add(a)}return i}function ad(i){const e=new st,t=nt(3811871,{roughness:.95}),n=new ne(new oa(.038,.2,4,10),t);return n.rotation.z=i*.34-.18,n.castShadow=!0,e.add(n),e}function av(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=16;for(let a=0;a<128;a+=t)for(let o=0;o<128;o+=t)e.fillStyle=(o/t+a/t)%2?"#d9534f":"#fbf6ea",e.fillRect(o,a,t,t);const n=new Oi(i);n.colorSpace=Ot;const s=new st,r=new ne(new nn(.44,.34),new tt({map:n,side:Tt,roughness:.95}));return r.castShadow=!0,s.add(r),s.visible=!1,s}function ov(i){const e=new st,t=nt(16447210,{roughness:.7}),n=nt(2439994,{roughness:.8});e.add(St(.28,.3,.17,t,0,0,0)),e.add(St(.3,.1,.19,n,0,-.18,0)),e.add(St(.08,.32,.09,t,-i*.06,.26,.03));for(let s=0;s<3;s++)e.add(St(.07,.17-s*.02,.08,t,i*(.04+s*.06),.16-s*.02,.02));return e}function od(i,e,t=null){const n=new st;n.add(St(.56,.18,.18,e,i*.28,0,0));const s=St(.09,.2,.2,nt(15984592),i*.56,0,0);n.add(s);const r=ov(i);return r.position.set(i*.72,-.02,.06),n.add(r),t&&(t.position.set(i*.72,-.05,.22),n.add(t)),{arm:n,glove:r}}function lv(){const i=new st,e=nt(16513002),t=nt(14252652),n=new ne(new Nt(.44,.4,.22,20),e);n.position.y=.11,n.castShadow=!0,i.add(n);const s=new ne(new Nt(.52,.52,.04,22),t);return s.castShadow=!0,i.add(s),i}function cv(){const i=new st,e=nt(2828851,{roughness:.85}),t=new ne(new _t(.4,20,14,0,Math.PI*2,0,Math.PI/2),e);t.scale.y=1.15,t.position.y=.04,t.castShadow=!0,i.add(t);const n=new ne(new Nt(.54,.54,.05,24),e);n.castShadow=!0,i.add(n);const s=new ne(new Nt(.1,.1,.06,8),nt(15906107,{metalness:.4}));return s.rotation.x=Math.PI/2,s.position.set(0,.2,.37),i.add(s),i}function dv(){const i=new st;i.add(St(.52,.1,.1,nt(2439994),0,0,0));const e=new ne(new Nt(.11,.11,.12,14),nt(16043368,{emissive:16043368,emissiveIntensity:.6}));return e.rotation.x=Math.PI/2,e.position.set(0,0,.08),i.add(e),i}function uv(){const i=new st,e=nt(16043368,{metalness:.6,roughness:.3}),t=new ne(new Nt(.36,.38,.1,16),e);i.add(t);for(let n=0;n<3;n++){const s=new ne(new _n(.16,.3,4),nt(15906107));s.position.set((n-1)*.22,.18,0),s.rotation.y=Math.PI/4,i.add(s)}return i}function fv(){const i=new st;return i.add(St(.34,.44,.04,nt(10185534),0,0,0)),i.add(St(.28,.36,.02,nt(16183778),0,0,.03)),i.add(St(.12,.05,.05,nt(13214537,{metalness:.6}),0,.2,.04)),i}function hv(){const i=new st,e=new ne(new Nt(.025,.025,1.3,10),nt(3811352));e.position.y=-.55,i.add(e);const t=new ne(new _t(.075,14,10),nt(16043368,{metalness:.7,roughness:.25}));return t.position.y=.1,i.add(t),i}function pv(i,e){const t=new st;t.position.copy(e),i.add(t);const n=nt(2964042,{map:Jc()}),s=nt(1909284,{roughness:.35,metalness:.15});for(const se of[-.36,.36]){t.add(St(.28,.52,.28,n,se,.28,0));const ue=St(.34,.14,.48,s,se,.07,.09);t.add(ue)}const r=new st;r.position.set(0,1.48,0),t.add(r);const a=sv();a.scale.setScalar(1.02),r.add(a);const o=new st;o.position.set(0,.3,.5),r.add(o);const l=nt(16579055),c=nt(1780266),d=[];for(const se of[-.24,.24]){const ue=new st;ue.position.set(se,.18,0);const Ie=new ne(new _t(.13,16,12),l);Ie.scale.set(1,1.15,.45),ue.add(Ie);const Ye=new ne(new _t(.055,12,10),c);Ye.position.set(0,0,.055),ue.add(Ye),o.add(ue),d.push({eye:ue,pupil:Ye})}const u=ad(-1),f=ad(1);u.position.set(-.25,.38,.035),f.position.set(.25,.38,.035),o.add(u,f);const p=rv();p.position.set(0,-.02,.05),p.scale.setScalar(1.22),o.add(p);const g=[];for(let se=0;se<6;se++){const ue=new ne(new _t(.045,8,6),nt(16043368,{roughness:.25,emissive:15246636,emissiveIntensity:.25}));ue.position.set(-.62+se%3*.62,.14+Math.floor(se/3)*.28,.42),ue.visible=!1,ue.userData.phase=se*.7,o.add(ue),g.push(ue)}const x=St(.14,.03,.03,c,0,-.16,.02);o.add(x);const _=nt(13214537,{metalness:.65,roughness:.3}),m=new st;m.position.set(0,-.6,.58),r.add(m),m.add(St(.64,.34,.14,_,0,0,0));const v=new tt({map:wi("BARON","AGED CHEDDAR","#19372e","#c9a349"),roughness:.4});m.add(St(.52,.24,.03,v,0,0,.08));for(let se=0;se<3;se++){const ue=new ne(new Nt(.045,.045,.03,12),_);ue.rotation.x=Math.PI/2,ue.position.set(.44,.15-se*.22,.42),r.add(ue)}const E=[],M=[];let A,b;const h=[{sleeve:nt(15984592),vest:nt(16513002,{roughness:.85})},{sleeve:nt(2964042),vest:nt(15105570,{roughness:.6})},{sleeve:nt(7021620,{roughness:.6}),vest:nt(2964042,{map:Jc()})},{sleeve:nt(6171256,{roughness:.5}),vest:nt(16043368,{metalness:.4,roughness:.35})}];for(let se=0;se<4;se++){const ue=new st;ue.visible=se===0,r.add(ue),E.push(ue);const Ie=h[se];if(se===0){const K=St(1.24,.64,.07,Ie.vest,0,-.56,.5);ue.add(K);for(const pe of[-.46,-.24,.24,.46])ue.add(St(.06,.64,.08,nt(14252652),pe,-.56,.52));const he=St(.32,.14,.04,new tt({map:wi("BARON","DELI","#faf6ea","#d97a6c")}),0,-.4,.55);ue.add(he);const de=lv();de.position.set(.36,1.06,-.05),de.rotation.z=-.16,ue.add(de),ue.add(St(.2,.12,.06,nt(14252652),-.12,-.12,.53)),ue.add(St(.2,.12,.06,nt(14252652),.12,-.12,.53))}else if(se===1){ue.add(St(1.26,.88,.07,Ie.vest,0,-.34,.5)),ue.add(St(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.18,.52)),ue.add(St(1.28,.1,.08,nt(15265004,{metalness:.3}),0,-.58,.52));const K=dv();K.position.set(0,.82,.42),ue.add(K)}else if(se===2){ue.add(St(1.28,.96,.08,Ie.vest,0,-.3,.49)),ue.add(St(.2,.6,.09,nt(7021620),-.72,-.42,.16)),ue.add(St(.2,.6,.09,nt(7021620),.72,-.42,.16)),ue.add(St(.16,.26,.06,nt(15984592),0,-.24,.53));const K=cv();K.position.set(.36,.94,-.04),K.rotation.z=-.12,ue.add(K);const he=new ne(new si(.15,.022,10,24),_);he.position.set(.24,.34,.54),ue.add(he)}else{ue.add(St(1.34,1.02,.08,Ie.vest,0,-.28,.49));const K=St(.18,1.1,.1,nt(9260467),0,-.26,.54);K.rotation.z=.52,ue.add(K);for(const pe of[-.72,.72])ue.add(St(.3,.12,.3,_,pe,.55,0));const he=uv();he.position.set(0,1.02,0),ue.add(he);const de=new ne(new si(.28,.015,8,24,Math.PI),_);de.position.set(.3,-.3,.56),de.rotation.z=-.3,ue.add(de)}const Ye=se===1?fv():se===2?hv():null;A=od(-1,Ie.sleeve,Ye),b=od(1,Ie.sleeve,null),A.arm.position.set(-.94,-.06,.12),b.arm.position.set(.94,-.06,.12);const Ze=av();Ze.position.set(-.72,-.16,.18),Ze.rotation.x=-.35,A.arm.add(Ze),ue.add(A.arm,b.arm),M.push({leftArm:A,rightArm:b,towel:Ze})}let S=0,R=0,w=0,D=-1,k=0,L="idle",U=0,z=!1,Y=()=>{};function H(se){Y=se}function X(se){k=(se%E.length+E.length)%E.length,E.forEach((ue,Ie)=>{ue.visible=Ie===k})}function F(){let se=Math.floor(Math.random()*Qa.length);se===D&&(se=(se+1)%Qa.length),D=se,Y(Qa[se]),w=2.4,R=1.4}function O(){S=.45}function j(se){z=!!se,z&&L!=="clap"&&L!=="angry"&&(L="impatient",U=0)}function re(se){return se[Math.floor(Math.random()*se.length)]}function Ue(){L="clap",U=0,z=!1,Y(re(nv)),w=2.2,R=1.4}function q(){L="angry",U=0,z=!1,Y(re(iv)),w=2.4}function ge(){L="celebrate",U=0,z=!1,Y(re(["MATCH! Mind the rind!","Exactly the price I had in mind.","A deal beautifully aged."])),w=2,R=1.2}function Ne(se){const ue=se==="vice"||se==="action";r.scale.setScalar(ue?1.05:1),d.forEach(Ie=>Ie.pupil.scale.setScalar(ue?1.35:1))}function We(se){const ue=((se??k)%4+4)%4;return([.95,.82,.68,.55][ue]??.95)+Math.random()*.32}function xe(se,ue,Ie){U+=se,r.position.y=1.48+Math.sin(ue*1.7)*.045+Math.sin(ue*.45)*.02,r.rotation.y=Math.sin(ue*.55)*.1,r.rotation.z=Math.sin(ue*.38+1.2)*.045,r.rotation.x=Math.sin(ue*.31)*.02;const Ye=L==="angry"?Math.max(0,1-U/1.6):0,Ze=L==="clap"?Math.max(0,1-U/1.1):0,K=L==="celebrate"?Math.max(0,1-U/1.2):0,he=z?.2:Ye?-.24:0;u.rotation.z=-.18+he+Math.sin(ue*.9)*.02,f.rotation.z=.34-he+Math.sin(ue*.8+1)*.02;for(const pe of M){const fe=pe.leftArm.arm,Xe=pe.rightArm.arm;if(fe.rotation.set(Math.sin(ue*.9)*.05,Math.sin(ue*.6)*.06,Math.sin(ue*1.4)*.1),Xe.rotation.set(Math.sin(ue*1.25+1)*.07,Math.sin(ue*.8+2)*.05,Math.sin(ue*1.05+.5)*.06),fe.position.set(-.94,-.06,.12),Xe.position.set(.94,-.06,.12),pe.leftArm.glove.rotation.z=Math.sin(ue*2.1)*.12,pe.rightArm.glove.rotation.x=Math.sin(ue*1.7+1)*.1,pe.towel&&(pe.towel.visible=Ye>0),z&&(fe.rotation.x-=.28,fe.rotation.z+=Math.sin(ue*7)*.12,Xe.rotation.z-=.2,Xe.rotation.x+=Math.sin(ue*9)*.08),Ze>0){const Fe=Ze*Math.abs(Math.sin(U*13));fe.position.x=-.94+.46*Ze,Xe.position.x=.94-.46*Ze,fe.rotation.y+=.85*Ze+Fe*.15,Xe.rotation.y-=.85*Ze+Fe*.15,fe.rotation.z+=Fe*.25,Xe.rotation.z-=Fe*.25}K>0&&(Xe.rotation.x-=.9*K,fe.rotation.y+=.6*K),Ye>0&&(fe.rotation.x-=1*Ye,fe.position.z+=.34*Ye,Xe.rotation.z-=.55*Ye)}const de=M[k];if(S>0){S-=se;const pe=Math.max(0,S/.45);de.rightArm.arm.rotation.x-=1.25*pe,de.rightArm.arm.position.z+=(1-pe)*.55}g.forEach((pe,fe)=>{pe.visible=z||Ye>0,pe.visible&&(pe.position.y=.14+Math.floor(fe/3)*.28+Math.sin(ue*3+pe.userData.phase)*.03)}),R>0?(R-=se,p.rotation.z=Math.sin(R*16)*.22*Math.min(1,R)):p.rotation.z*=.9,d.forEach((pe,fe)=>{pe.pupil.position.x=Math.sin(ue*(1+fe*.2))*.025,pe.pupil.position.y=Math.sin(ue*.8+fe)*.012,pe.pupil.scale.lerp(new N(1,1,1),se*4)}),r.scale.lerp(new N(1,1,1),se*4),w>0&&(w-=se),Ie&&w<=0&&Math.random()<se*.05&&F()}return{root:t,onSay:H,setTier:X,taunt:F,slap:O,celebrate:ge,clap:Ue,angry:q,setImpatient:j,reactToCall:Ne,reactionDelay:We,update:xe}}const mv={market:"./assets/audio/market_loop.ogg",upbeat:"./assets/audio/upbeat_loop.ogg",vice:"./assets/audio/vice_tension.ogg",vendor:"./assets/audio/vendor_sting.mp3",march:"./assets/audio/march.mp3",victories:"./assets/audio/victories.mp3"};function gv(){let i=null,e=!1,t=null;const n={};for(const[d,u]of Object.entries(mv)){const f=new Audio(u);f.loop=!0,f.volume=d==="market"?.28:.25,n[d]=f}function s(){if(!i){const d=window.AudioContext||window.webkitAudioContext;d&&(i=new d)}i&&i.state==="suspended"&&i.resume()}function r(d){if(e&&(s(),!(t===d&&n[d].paused===!1))){for(const[u,f]of Object.entries(n))u!==d&&(f.pause(),f.currentTime=0);t=d,n[d].play().catch(()=>{})}}function a(){for(const d of Object.values(n))d.pause();t=null}function o(){return e=!e,e?t&&n[t].play().catch(()=>{}):a(),e}function l(d,u,f="triangle",p=.12,g=0){if(!e&&p>0||(s(),!i))return;const x=i.createOscillator(),_=i.createGain();x.type=f,x.frequency.setValueAtTime(d,i.currentTime),g&&x.frequency.exponentialRampToValueAtTime(Math.max(40,d+g),i.currentTime+u),_.gain.setValueAtTime(p,i.currentTime),_.gain.exponentialRampToValueAtTime(.001,i.currentTime+u),x.connect(_),_.connect(i.destination),x.start(),x.stop(i.currentTime+u)}function c(d=.08,u=.16){if(s(),!i)return;const f=i.createBuffer(1,Math.floor(i.sampleRate*d),i.sampleRate),p=f.getChannelData(0);for(let _=0;_<p.length;_++)p[_]=(Math.random()*2-1)*(1-_/p.length);const g=i.createBufferSource(),x=i.createGain();x.gain.value=u,g.buffer=f,g.connect(x),x.connect(i.destination),g.start()}return{play:r,stop:a,toggle:o,get enabled(){return e},sfx:{card:()=>{c(.06,.12),l(280,.07,"triangle",.07,-80)},slap:()=>{c(.12,.28),l(160,.12,"square",.09,-90)},match:()=>{l(523,.14,"triangle",.14),setTimeout(()=>l(784,.22,"triangle",.14),90)},win:()=>{[523,659,784,1046].forEach((d,u)=>setTimeout(()=>l(d,.24,"triangle",.13),u*85))},fail:()=>{l(220,.22,"sawtooth",.09,-90)},register:()=>{l(1046,.1,"sine",.12),setTimeout(()=>l(1318,.14,"sine",.1),70)},job:()=>{l(440,.1,"triangle",.12),setTimeout(()=>l(660,.16,"triangle",.12),70)},wheel:()=>{for(let d=0;d<6;d++)setTimeout(()=>l(360+d*55,.05,"square",.05),d*60)},jobStart:()=>{l(330,.09,"square",.07),setTimeout(()=>l(494,.14,"triangle",.09),85)},tension:()=>{l(880,.04,"square",.045)},taunt:()=>{l(196,.18,"sawtooth",.06,40)}}}}function _v(i,e){const r=new Nt(.09,.09,.02,12),a=new tt({color:16043368,metalness:.65,roughness:.28,emissive:7031301,emissiveIntensity:.25}),o=new Dt(.09,.09,.012),l=new tt({color:16777215,roughness:.7}),c=new rs(new Dt(.22,.32,.012),new tt({color:15984592,roughness:.6}),16);c.instanceMatrix.setUsage(er),i.add(c);const d=new rs(r,a,48),u=new rs(o,l,64),f=new rs(new _t(.075,8,6),new $t({color:16775920,transparent:!0,opacity:.55,depthWrite:!1}),28);d.instanceMatrix.setUsage(er),u.instanceMatrix.setUsage(er),f.instanceMatrix.setUsage(er),i.add(d,u,f);const p=[],g=[],x=[],_=[],m=new qt,v=new rt;let E=0,M=0;const A=document.createElement("div");A.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;",document.getElementById("app").appendChild(A);function b(){return new N(.88,.94,.6).unproject(e)}function h(X,F=12,O=16043368){const j=b();for(let re=0;re<F&&p.length<48;re++){const Ue=j.clone().sub(X).multiplyScalar(.55+Math.random()*.35);Ue.x+=(Math.random()-.5)*3.2,Ue.y+=2.5+Math.random()*2.2,Ue.z+=(Math.random()-.5)*2,p.push({p:X.clone().add(new N((Math.random()-.5)*.5,.1,(Math.random()-.5)*.4)),v:Ue,life:0,max:.85+Math.random()*.3,spin:Math.random()*8,color:O})}}function S(X,F=4){for(let O=0;O<F&&x.length<16;O++)x.push({p:X.clone(),v:new N((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*2.5),life:0,max:1+Math.random()*.4,spin:(Math.random()-.5)*10})}function R(X,F=12){for(let O=0;O<F&&_.length<28;O++)_.push({p:X.clone().add(new N((Math.random()-.5)*.5,Math.random()*.08,(Math.random()-.5)*.3)),v:new N((Math.random()-.5)*.35,.6+Math.random()*.5,(Math.random()-.5)*.3),life:0,max:1.1+Math.random()*.5})}function w(X,F=28){const O=[16043368,14252652,4038347,8368233,9260467,15984592];for(let j=0;j<F&&g.length<64;j++)g.push({p:X.clone().add(new N((Math.random()-.5)*3,2.6+Math.random(),(Math.random()-.5)*2)),v:new N((Math.random()-.5)*1.6,-.6-Math.random(),(Math.random()-.5)*1.2),life:0,max:2+Math.random(),spin:Math.random()*10,color:O[j%O.length]})}const D=new Map,k=[];function L(X,F){const O=X+(F?"g":"b");if(D.has(O))return D.get(O);const j=document.createElement("canvas");j.width=512,j.height=256;const re=j.getContext("2d"),Ue=F?"#f4cd68":"#d97a6c",q="#253b3a";re.textAlign="center",re.textBaseline="middle",re.font='700 34px "Special Elite", monospace',re.fillStyle="#f6f0e0",re.fillText(F?"BALANCE +":"BALANCE −",256,52),re.font='900 132px "Bowlby One SC", "Trebuchet MS", sans-serif',re.lineWidth=14,re.lineJoin="round",re.strokeStyle=q,re.strokeText(X,256,148),re.fillStyle=Ue,re.fillText(X,256,148);const ge=new Oi(j);return ge.colorSpace=Ot,ge.minFilter=Pn,ge.magFilter=Ht,ge.anisotropy=16,ge.needsUpdate=!0,D.set(O,ge),ge}function U(X,F,O=!0){const j=`${F>=0?"+":"−"}${Math.abs(F)}`,re=new Ud({map:L(j,O),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ue=new Jf(re);Ue.scale.set(2,1,1),Ue.position.copy(X).add(new N(1.6,1.25,.4)),Ue.renderOrder=30,i.add(Ue),k.push({sprite:Ue,life:0,max:1.6,baseY:Ue.position.y,drift:(Math.random()-.5)*.5})}function z(X="rgba(244,205,104,.32)"){A.style.background=X,A.style.opacity="1",setTimeout(()=>{A.style.opacity="0"},90)}function Y(X=.08){E=Math.max(E,X),M=.28}function H(X){for(let F=p.length-1;F>=0;F--){const O=p[F];if(O.life+=X,O.v.y-=9*X,O.p.addScaledVector(O.v,X),O.life>=O.max){p.splice(F,1);continue}}for(let F=0;F<48;F++)if(F<p.length){const O=p[F];m.position.copy(O.p),m.rotation.set(Math.PI/2+O.spin*O.life,O.spin*O.life*.6,0),m.scale.setScalar(1),m.updateMatrix(),d.setMatrixAt(F,m.matrix),v.setHex(O.color),d.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),d.setMatrixAt(F,m.matrix);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);for(let F=x.length-1;F>=0;F--){const O=x[F];O.life+=X,O.v.y-=7*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&x.splice(F,1)}for(let F=0;F<16;F++){if(F<x.length){const O=x[F];m.position.copy(O.p),m.rotation.set(.2,O.spin*O.life,O.spin*O.life*.4),m.scale.setScalar(1)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),c.setMatrixAt(F,m.matrix)}c.instanceMatrix.needsUpdate=!0;for(let F=g.length-1;F>=0;F--){const O=g[F];O.life+=X,O.v.y-=2.2*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&g.splice(F,1)}for(let F=0;F<64;F++)if(F<g.length){const O=g[F];m.position.copy(O.p),m.rotation.set(O.spin*O.life,O.spin*O.life,0),m.scale.setScalar(1),m.updateMatrix(),u.setMatrixAt(F,m.matrix),v.setHex(O.color),u.setColorAt(F,v)}else m.position.set(0,-999,0),m.scale.setScalar(0),m.updateMatrix(),u.setMatrixAt(F,m.matrix);u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);for(let F=_.length-1;F>=0;F--){const O=_[F];O.life+=X,O.v.y-=.12*X,O.p.addScaledVector(O.v,X),O.life>=O.max&&_.splice(F,1)}for(let F=0;F<28;F++){if(F<_.length){const O=_[F],j=O.life/O.max,re=(.45+j*1.5)*(j>.72?Math.max(0,(1-j)/.28):1);m.position.copy(O.p),m.rotation.set(0,O.life*.8,0),m.scale.setScalar(re)}else m.position.set(0,-999,0),m.scale.setScalar(0);m.updateMatrix(),f.setMatrixAt(F,m.matrix)}f.instanceMatrix.needsUpdate=!0;for(let F=k.length-1;F>=0;F--){const O=k[F];O.life+=X;const j=O.life/O.max;if(j>=1){i.remove(O.sprite),O.sprite.material.dispose(),k.splice(F,1);continue}O.sprite.position.y=O.baseY+j*.9,O.sprite.position.x+=O.drift*X;const re=j<.18?.6+j/.18*.55:1.15-(j-.18)*.12;O.sprite.scale.set(2*re,1*re,1),O.sprite.material.opacity=j>.6?Math.max(0,(1-j)/.4):1}E>0&&(E-=X/M*E,E<.002&&(E=0),e.position.x+=(Math.random()-.5)*E,e.position.y+=(Math.random()-.5)*E)}return{spawnCoins:h,spawnCards:S,spawnConfetti:w,spawnSteam:R,spawnRewardNumber:U,flash:z,shakeScreen:Y,update:H}}const Tu="vv_meta_v1",xv=[["fortune","FORTUNE","FORTUNE cards",15,16043368],["vice","VICE","VICE cards",25,9260467],["badbreak","BAD BREAK","BAD BREAK cards",15,13222596],["lifestyle","LIFESTYLE","LIFESTYLE cards",53,14252652],["action","WILD","WILD cards",10,4038347]],vv=[["SHOP SIGN",120],["DISPLAY CASE",180],["COOLER",260],["CHECKOUT",380],["REGISTER",520]],Sv=["Neighborhood Grocery","Discount Market","Corner Bodega","Farmers Market","Butcher Shop","Fishmonger","Cheese Shop","Health Co-op","Asian Grocery","Gas-Station Convenience","Pastel Ice Cream","Gelateria","Bubble Tea Parlour","Cookie Store","Cake Boutique","Macaron Shop","Donut Shop","Chocolate Shop","Crystal & Reiki","Apothecary","Bath & Body","Fragrance Counter","Yoga Studio Shop","Tea Shop","Barbershop","Bookstore","Vinyl Shop","Comics","Toy Store","Art Supply","Fabric & Craft","Hardware","Flower Shop","Pet Store","Post Office","Bank Branch","Laundromat","Pharmacy","Museum Gift Shop","Airport Kiosk","Taco Truck","Juice Van","Coffee Cart","Night Market","Street Bazaar","Stadium Concession","Holiday Pop-Up","Flea Market"];function Mv(){try{return JSON.parse(localStorage.getItem(Tu))||{}}catch{return{}}}function Nr(i){try{localStorage.setItem(Tu,JSON.stringify(i))}catch{}}function yv({scene:i,market:e,game:t,audio:n,onTierPick:s}){const r=Object.assign({album:{},maxTier:0,landmarks:[0,0,0,0,0],lastSpin:"",rolls:0,spent:0},Mv()),a=document.createElement("div");a.className="meta-panel hidden",a.innerHTML=`
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`,document.getElementById("app").appendChild(a);function o(){r.landmarks.forEach((g,x)=>{for(let _=0;_<Math.min(g,6);_++)e.boardLoop.houseFor(x,_)}),e.setLandmarkLevels(r.landmarks)}function l(){const g=document.getElementById("meta-body");g.innerHTML=xv.map(([x,_,m,v,E])=>{const M=Math.min(v,r.album[x]||0),A=Math.round(M/v*100),b=Array.from({length:Math.min(9,v)},(h,S)=>`<span class="slot ${S<Math.round(M/v*9)?"filled":""}" style="--c:#${E.toString(16).padStart(6,"0")}"></span>`).join("");return`<div class="set-row"><div class="set-title">${_} <small>${m}</small></div>
        <div class="slots">${b}</div><div class="set-prog">${M} / ${v} · ${A}%</div></div>`}).join("")+'<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>'}function c(){const g=document.getElementById("meta-body");g.innerHTML=`<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${Sv.map((x,_)=>{const m=[0,1,2,3,10,14,18,40,41,25].includes(_),v=m&&_<=r.maxTier;return`<div class="shop-cell ${v?"open":""}" ${v?`data-shop="${_}"`:""}>
          <b>${_+1}. ${x}</b><small>${v?"PLAYABLE":m?"LOCKED":"SPEC ONLY"}</small></div>`}).join("")}</div>`,g.querySelectorAll("[data-shop]").forEach(x=>x.addEventListener("click",()=>{const _=+x.dataset.shop,m=[0,1,2,3,4,6,5,7,8,9][_]??0;s(m),a.classList.add("hidden")}))}function d(){const g=document.getElementById("meta-body"),x=Math.max(0,t.state.score.player);g.innerHTML=vv.map(([_,m],v)=>{const E=r.landmarks[v],M=m*(E+1);return`<div class="set-row"><div class="set-title">${_} <small>Lv ${E}/6</small></div>
        <div class="set-prog">${"■".repeat(E)}${"□".repeat(6-E)}</div>
        <button class="buy-land" data-i="${v}" data-price="${M}" ${x<M||E>=6?"disabled":""}>UPGRADE · ${M} pts</button></div>`}).join("")+`<p class="meta-note">Balance: ${x} pts · each upgrade drops a house on the table.</p>`,g.querySelectorAll(".buy-land").forEach(_=>_.addEventListener("click",()=>{const m=+_.dataset.i,v=+_.dataset.price;r.landmarks[m]>=6||(t.spendPoints(v),r.landmarks[m]++,r.spent+=v,Nr(r),o(),d(),n.sfx.register())}))}function u(){const g=document.getElementById("meta-body"),x=new Date().toISOString().slice(0,10),_=r.lastSpin!==x;g.innerHTML=`<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${_?"One free spin per day.":"Come back tomorrow for another spin."}</p>
      <button id="spin-btn" ${_?"":"disabled"}>SPIN</button>
      <div id="wheel-result">${r.lastResult||""}</div></div>`;const m=document.getElementById("spin-btn");m&&m.addEventListener("click",()=>{r.lastSpin=x;const v=["SHIELD +1","BONUS SLAM +1","DRAW 3 CARDS","+25 BALANCE","ROLLS +5"],E=v[Math.floor(Math.random()*v.length)];r.lastResult="YOU WON: "+E,E.startsWith("SHIELD")?t.reward("shield"):E.startsWith("BONUS")?t.reward("bonus"):E.startsWith("DRAW")?t.reward("draw"):E.startsWith("+25")?t.reward("points"):r.rolls+=5,Nr(r),n.sfx.wheel(),u()})}const f={album:l,map:c,upgrades:d,wheel:u};a.querySelectorAll(".meta-tab").forEach(g=>g.addEventListener("click",()=>{a.querySelectorAll(".meta-tab").forEach(x=>x.classList.remove("active")),g.classList.add("active"),f[g.dataset.tab]()})),a.querySelector("#meta-close").addEventListener("click",()=>a.classList.add("hidden"));const p=document.createElement("button");return p.className="btn meta-open",p.textContent="🏆 TYCOON FILES",p.addEventListener("click",()=>{a.classList.toggle("hidden"),f[a.querySelector(".meta-tab.active").dataset.tab]()}),document.querySelector("#left").appendChild(p),o(),{onCardWon(g){r.album[g.type]=(r.album[g.type]||0)+1,Nr(r)},onTierComplete(g){r.maxTier=Math.max(r.maxTier,g),Nr(r)},refresh(){a.classList.contains("hidden")||f[a.querySelector(".meta-tab.active").dataset.tab]()},panel:a}}const Ur=["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"];function ld(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function bv({decks:i,market:e,physics:t,banker:n,audio:s,ui:r,vfx:a}){let o=i.master,l=[],c=[];const d={player:[],banker:[]},u=[],f=[],p=new Dt(.62,.014,.93),g={player:0,banker:0},x={player:0,banker:0},_={player:0,banker:0};let m=0,v=0,E="player",M="idle",A=!1,b=0,h=null,S=null,R=0,w=0,D=0,k=null,L=0,U=null,z="",Y="hand";const H={player:0,banker:0,laps:3,steps:15},X=i.callCycle;function F(){return X[v%X.length]}function O(ae){r.log(ae)}function j(ae,P=!1){r.banner(ae,P)}function re(){r.stats({deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,score:g.player,bankerScore:g.banker,shield:R,bonusSlam:w,tier:m,mode:Y,race:{...H},tableInfo:{lastPlay:U,pile:u.length,pilePoints:u.reduce((ae,P)=>ae+(P.points||0),0),score:g.player,bankerScore:g.banker},why:z}),r.hand(d.player),r.call(F()),r.slapHot(!!h),r.job(S)}function Ue(ae=!1){for(l=ld(o.map(P=>({...P}))),d.player=[],d.banker=[],c=[],u.length=0;f.length;){const P=f.pop();P.parent?.remove(P),P.material?.dispose()}ae&&(g.player=g.banker=0,x.player=x.banker=0,_.player=_.banker=0),v=0,E="player",M="choose",h=null,S=null,R=0,w=0,D=0,k=null,U=null,z=`Tier ${m+1} begins. Call starts with ${F().toUpperCase()} — slap a matching card.`;for(let P=0;P<5;P++)d.player.push(l.pop()),d.banker.push(l.pop());Y==="racer"?(H.player=0,H.banker=0,e.boardLoop.setRaceMode(!0),e.boardLoop.setRacePositions(0,0)):e.boardLoop.setRaceMode(!1),e.resetProps(),e.setJobActive(null),n.setTier(m),s.play(Ur[m%Ur.length]),j("Your turn — slap a card down!"),O(`Tier ${m+1} begins. Call starts with ${F().toUpperCase()}.`),n.taunt(),re()}function q(){A=!0,Ue(!0)}function ge(ae){o=ae==="deck1"?i.deck1:i.master,Ue(!0),r.log(`Deck switched to ${o.length} cards.`)}function Ne(ae){m=Math.max(0,Math.min(9,ae)),e.setTier(m),n.setTier(m),Ue(!1)}function We(ae,P){const Ke=xu(ae),Pe=new tt({map:Ke,roughness:.6,side:Tt}),De=new ne(p,Pe);De.userData.isCard=!0,De.castShadow=!0;const ee=P==="player"?new N(0,1.15,2.2):new N(0,1.6,-1.9);return De.position.copy(ee),e.root.parent.add(De),f.push(De),t.addCardBody(De,ee),De}function xe(ae,P=1){for(let Ke=0;Ke<P;Ke++){if(!l.length){if(!c.length)break;l=ld(c.splice(0))}const Pe=l.pop();Pe&&d[ae].push(Pe)}}const se=[["stock","bag","sample"],["sort","scan","conveyor"],["deliver","tips","flyers"],["weigh","balance","jackpot"],["scoop","toppings","counter"],["chakra","candles","tarot"],["decorate","case","box"],["taco","salsa","order"],["blend","fruit","cups"],["shelve","display","stamp"]],ue=[3,4,4,3,3,4,3,3,4,3];function Ie(){if(S||(D++,D<ue[m]))return;D=0;const ae=se[m][Math.floor(Math.random()*3)],P=Math.random()<.55?"shield":"bonus";e.resetProps(),e.setJobActive(ae),S={station:ae,reward:P,until:performance.now()+12e3,done:0};const Ke=e.jobLabel(ae);O(`JOB: ${Ke} → +${P==="shield"?"Shield":"Bonus Slam"}`),j(`JOB! ${Ke}`,!1),s.sfx.jobStart(),re()}function Ye(ae){return!S||S.station!==ae.station||ae.done?!1:(e.completeProp(ae),t.placeProp(ae),s.sfx.job(),S.done++,S.done>=3&&(S.reward==="shield"?(R++,O("Job complete! +1 Shield (cancels next penalty draw).")):(w++,O("Job complete! +1 Bonus Slam (auto-wins next match).")),z=S.reward==="shield"?"Job complete! +1 Shield — cancels your next penalty draw.":"Job complete! +1 Bonus Slam — auto-wins your next match.",j(S.reward==="shield"?"SHIELD EARNED!":"BONUS SLAM EARNED!",!0),s.sfx.register(),e.setJobActive(null),e.celebrateJob(),a.spawnSteam(e.heroPos,14),a.spawnConfetti(new N(0,1.4,0),24),a.flash("rgba(127,176,105,.24)"),r.pulse(),S=null),re(),!0)}function Ze(ae,P){const Ke=P==="player"?"banker":"player",Pe=(ae.text||"").toLowerCase();if(Pe.includes("swap lives"))[d[P],d[Ke]]=[d[Ke],d[P]],O(`WILD · SWAP LIVES! ${P==="player"?"You":"The Banker"} swapped entire hands.`),j("SWAP LIVES!",!0);else if(Pe.includes("fortune hijack")){const De=d[Ke].findIndex(ee=>ee.type==="fortune");if(De>=0){const[ee]=d[Ke].splice(De,1);d[P].push(ee),O(`WILD · FORTUNE HIJACK! Stole "${ee.text}".`)}else O("WILD · FORTUNE HIJACK! No fortune to steal.");j("FORTUNE HIJACK!",!0)}else if(Pe.includes("pass misfortune")){const De=d[P].findIndex(ee=>ee.type==="vice"||ee.type==="badbreak");if(De>=0){const[ee]=d[P].splice(De,1);d[Ke].push(ee),O(`WILD · PASS MISFORTUNE! Passed "${ee.text}".`)}else O("WILD · PASS MISFORTUNE! Nothing to pass.");j("PASS MISFORTUNE!",!0)}else if(Pe.includes("bury the past")){const De=d[P].findIndex(ee=>ee.type==="vice");if(De>=0){const[ee]=d[P].splice(De,1);ee.points=Math.abs(ee.points),ee.type="fortune",ee.text="Virtue Restored: "+ee.text,l.unshift(ee),O("WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.")}else O("WILD · BURY THE PAST! No vice to bury.");j("BURY THE PAST!",!0)}else if(Pe.includes("virtue signal")){const De=d[P].findIndex(ee=>ee.type==="vice");if(De>=0){const ee=d[P][De];ee.type="fortune",ee.points=Math.abs(ee.points),ee.text="Virtue Signal: "+ee.text,O("WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue."),j("VICE → VIRTUE!",!0)}else O("WILD · VIRTUE SIGNAL! No vice to flip.")}else O(`WILD · ${ae.text}!`),j("WILD CARD!",!0);s.sfx.wheel()}function K(ae,P="player"){if(!A||M==="tierEnd"||E!==P||M==="slapWindow")return!1;const Ke=d[P],Pe=Ke.findIndex(y=>y.id===ae);if(Pe<0)return!1;const[De]=Ke.splice(Pe,1);u.push(De),We(De,P),s.sfx.card(),n.reactToCall(De.type);const ee=F(),Mt=De.type==="action",Oe=De.type===ee||Mt,qe=P==="player"?"You":"The Banker",C=De.points>=0?`+${De.points}`:`${De.points}`;return U={who:P,card:De},r.focusPulse?.(),z=Oe?`${qe} played ${De.type.toUpperCase()} ${C} — matches ${ee.toUpperCase()}! Slam the pile to take ${u.length} cards.`:`${qe} played ${De.type.toUpperCase()} ${C} — no match for ${ee.toUpperCase()}. Call rotates.`,O(`${qe} slap "${De.text}" (${De.points>=0?"+":""}${De.points}) · called ${ee.toUpperCase()}`),Mt&&Ze(De,P),Oe?(M="slapWindow",h={until:performance.now()+1350,bankerAt:performance.now()+n.reactionDelay(m),card:De,actor:P},n.setImpatient(!0),j(Mt?"WILD! SLAM THE PILE!":"MATCH! SLAM THE PILE!",!0),s.sfx.match(),s.play(Ur[(m+1)%Ur.length])):(v=(v+1)%X.length,E=P==="player"?"banker":"player",j(P==="player"?"No match — Banker’s turn":"No match — your turn!"),Ie(),fe(P)),re(),!0}function he(ae){h=null,M="choose";const P=u.splice(0);for(const Oe of f)Oe.parent?.remove(Oe),Oe.material?.dispose();f.length=0;const Ke=ae==="player"?"banker":"player";let Pe=0,De=0;for(const Oe of P)Pe+=Oe.points||0,Oe.points<0&&De++,c.push(Oe);U=null;const ee=Pe>=0?"+":"";z=ae==="player"?`You won ${P.length} cards (${ee}${Pe} pts) → ${ee}${Pe} added to YOUR BALANCE. Banker draws ${P.length>4?2:1}.`:`Banker won ${P.length} cards (${ee}${Pe} pts) → ${ee}${Pe} added to BANKER BALANCE. You draw ${P.length>4?2:1}.`,R>0&&Ke==="player"&&(z+=" Shield blocked the draw!"),g[ae]+=Pe,x[ae]+=De,_[ae]+=1,ae==="player"&&P.forEach(Oe=>r.onCardWon?.(Oe));let Mt=P.length>4?2:1;if(R>0&&Ke==="player"&&(R--,Mt=0,O("Shield blocked the penalty draw!")),xe(Ke,Mt),s.sfx.slap(),s.sfx.win(),t.slapPile(),a.spawnCoins(e.pilePos,Math.min(20,8+P.length),ae==="player"?16043368:13214537),a.spawnCards(e.pilePos,3),a.spawnRewardNumber(e.pilePos,Pe,ae==="player"),a.flash(ae==="player"?"rgba(244,205,104,.32)":"rgba(141,77,179,.28)"),a.shakeScreen(ae==="player"?.07:.045),r.pulse(),n.setImpatient(!1),Y==="racer"){const Oe=P.some(qe=>qe.type==="action")?2:1;if(H[ae]=Math.min(H.steps,H[ae]+Oe),e.boardLoop.setRacePositions(H.player,H.banker),O(`RACE: ${ae==="player"?"You":"The Banker"} advance ${Oe} — ${H.player}/${H.steps} to ${H.banker}/${H.steps}.`),H.player>=H.steps||H.banker>=H.steps){pe(H.player>=H.steps,"RACE FINISH");return}}ae==="player"?(n.clap(),j(`YOU WIN THE PILE! +${Pe} pts`,!0),O(`You won ${P.length} cards (${Pe>=0?"+":""}${Pe} pts).`)):(n.celebrate(),j(`BANKER WINS THE PILE! ${Pe} pts`,!0),O(`The Banker won ${P.length} cards (${Pe} pts).`)),v=(v+1)%X.length,E=ae,Ie(),fe(ae),re()}function de(ae="player"){return!h||M!=="slapWindow"?!1:ae==="player"&&w>0?(w--,O("Bonus Slam used — instant pile victory!"),he("player"),!0):(he(ae),!0)}function pe(ae,P="LIFE BALANCE"){M="tierEnd";const Ke=g.player,Pe=g.banker;k=ae?"player":"banker",r.onTierComplete?.(m),j(ae?`${P}! YOU WIN!`:`THE BANKER WINS — ${P}`,!0),s.sfx.win(),a.spawnConfetti(new N(0,2,0),56),a.flash("rgba(244,205,104,.4)"),a.shakeScreen(.1),r.pulse(),r.tierEnd({tier:m,winner:k,playerScore:Ke,bankerScore:Pe,playerNeg:x.player,bankerNeg:x.banker,hasNext:m<9,reason:P})}function fe(ae){if(Y!=="racer"&&!(d[ae].length>0)&&(xe(ae,Math.min(5,l.length)),d[ae].length===0)){const P=g.player>g.banker||g.player===g.banker&&x.player<=x.banker;pe(P)}}function Xe(ae,P){if(!(!A||M==="tierEnd")){if(S&&P>S.until&&(e.setJobActive(null),O("Job expired — the market moves on."),S=null),h){if(h.until-P<420&&P-L>140&&(L=P,s.sfx.tension()),P>=h.bankerAt){n.slap(),de("banker");return}if(P>=h.until){const Ke=h.actor;n.setImpatient(!1),n.angry(),s.sfx.fail(),j("Too slow! Both players draw."),O("Nobody slammed — both draw 1."),xe("player",1),xe("banker",1),h=null,M="choose",v=(v+1)%X.length,E=Ke==="banker"?"player":"banker",re()}return}if(E==="banker"&&M==="choose"){if(b-=ae,b<=0){b=1.15+Math.random()*.45;const Ke=F();let Pe=d.banker.find(De=>De.type===Ke)||d.banker.find(De=>De.type==="action");(!Pe||Math.random()<.35)&&(Pe=d.banker[Math.floor(Math.random()*d.banker.length)]),Pe?K(Pe.id,"banker"):(E="player",re())}}else E==="player"&&(b=1.15+Math.random()*.45)}}function Fe(ae){g.player=Math.max(0,g.player-ae),re()}function ot(ae){ae==="shield"?R++:ae==="bonus"?w++:ae==="draw"?xe("player",3):ae==="points"&&(g.player+=25),re()}function ut(ae){const P=ae||se[m][0],Ke="shield";e.resetProps(),e.setJobActive(P),S={station:P,reward:Ke,until:performance.now()+12e3,done:0},O(`JOB: ${e.jobLabel(P)} → +Shield`),re()}return{start:q,sync:re,playCard:K,slam:de,handlePropClick:Ye,update:Xe,setDeck:ge,setTier:Ne,newRound:Ue,forceJob:ut,spendPoints:Fe,reward:ot,setMode(ae){return Y=ae==="racer"?"racer":"hand",Ue(!1),j(Y==="racer"?"RUSH HOUR RACERS — first to 15 tiles wins!":"HAND RACE — empty your hand!"),Y},get state(){return{phase:M,turn:E,call:F(),tier:m,score:g,negative:x,wins:_,job:S,slapWindow:h,mode:Y,race:{...H},deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,shield:R,bonusSlam:w}}}}const Ev=document.getElementById("app"),un=new $_({antialias:!0,powerPreference:"high-performance"});un.setPixelRatio(Math.min(window.devicePixelRatio,2));un.setSize(window.innerWidth,window.innerHeight);un.shadowMap.enabled=!0;un.shadowMap.type=cd;un.outputColorSpace=Ot;un.toneMapping=qo;un.toneMappingExposure=.94;Ev.appendChild(un.domElement);const ln=new Id,Tv=new Js(un);ln.environment=Tv.fromScene(new q_,.04).texture;ln.background=new rt(1911852);ln.fog=new ol(1911852,14,30);const Un=new vn(56,window.innerWidth/window.innerHeight,.1,60);Un.position.set(0,2.65,5.1);Un.lookAt(0,1.15,-.8);const wv=new Vh(16774108,7044473,.85);ln.add(wv);const gi=new Yh(16771522,1.25);gi.position.set(5,9,6);gi.castShadow=!0;gi.shadow.mapSize.set(2048,2048);gi.shadow.camera.left=-12;gi.shadow.camera.right=12;gi.shadow.camera.top=12;gi.shadow.camera.bottom=-12;ln.add(gi);const Et=i=>document.getElementById(i),zs=Et("modal"),Ps=Et("banner"),ja=Et("log"),Wo=Et("hand"),Xo=Et("banker-say"),wu=Et("slap");let Yr=0,Ls=!1,ss=0,kt,jt;const Ti={stats(i){Et("stat-deck").textContent=i.deck,Et("stat-pile").textContent=i.pile,Et("stat-hand").textContent=i.hand,Et("stat-score").textContent=i.score+(i.shield?" 🛡":"")+(i.bonusSlam?" ⚡":""),Et("stat-banker").textContent=i.bankerScore,Et("tier-name").textContent=jt.tierName;const e=Et("racebar");i.mode==="racer"?(e.classList.remove("hidden"),Et("race-you").textContent=i.race.player,Et("race-bank").textContent=i.race.banker,Et("race-fill").style.width=Math.round(i.race.player/i.race.steps*100)+"%",Et("race-banker-mark").style.left=Math.round(i.race.banker/i.race.steps*100)+"%"):e.classList.add("hidden"),i.tableInfo&&Ti.table(i.tableInfo),i.why&&Ti.why(i.why)},table(i){const e=Et("table-ticket");if(!i.lastPlay){e.innerHTML=`<span class="pile-pts">ON THE TABLE</span> · Pile empty · <span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`;return}const t=i.lastPlay,n=t.card.points>=0?`+${t.card.points}`:`${t.card.points}`,s=t.who==="player"?"YOU":"BANKER",r=t.who==="player"?"who you":"who";e.innerHTML=`<span class="${r}">${s}</span> played <span class="card-name">${t.card.text}</span> · ${t.card.type.toUpperCase()} ${n} pts · <span class="pile-pts">PILE ${i.pile} (${i.pilePoints>=0?"+":""}${i.pilePoints})</span><span class="scores">YOU <span class="you">${i.score}</span> · BANKER <span class="bank">${i.bankerScore}</span></span>`},why(i){Et("why").textContent=i},focusPulse(){ss=1.25},hand(i){Wo.innerHTML="";const e=Math.min(152,Math.floor((window.innerWidth*.94-(i.length-1)*10)/Math.max(1,i.length))),t=Math.max(74,e),n=Math.round(t*1.5),s=Et("preview");s.classList.remove("on"),i.forEach((r,a)=>{const o=rx(r),l=document.createElement("div");l.className="hand-card",l.dataset.cardId=r.id,l.style.width=t+"px",l.style.height=n+"px",l.style.backgroundImage=`url(${o})`,l.title=`${r.text} (${r.points>=0?"+":""}${r.points})`;const c=document.createElement("div");c.className="tag",c.textContent=`${a+1} · ${r.type.toUpperCase()} ${r.points>=0?"+":""}${r.points}`,l.appendChild(c),l.addEventListener("mouseenter",()=>{s.style.backgroundImage=`url(${o})`,s.innerHTML=`<div class="cap">${r.text} · ${r.points>=0?"+":""}${r.points} pts</div>`,s.classList.add("on")}),l.addEventListener("mouseleave",()=>s.classList.remove("on")),l.addEventListener("click",()=>{s.classList.remove("on"),kt.playCard(r.id,"player")}),Wo.appendChild(l)})},call(i){document.querySelectorAll(".call-word").forEach(e=>{e.classList.toggle("active",e.dataset.type===i)}),jt?.boardLoop.setActive(i)},banner(i,e){Ps.textContent=i,Ps.className=e?"match":"",e&&(Ps.style.animation="none",Ps.offsetWidth,Ps.style.animation="")},log(i){const e=document.createElement("div");for(e.textContent=i,ja.prepend(e);ja.children.length>30;)ja.lastChild.remove()},say(i){Xo.textContent=i,Xo.classList.add("on"),Yr=2.6},slapHot(i){wu.classList.toggle("hot",i)},pulse(){const i=Et("stat-score");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse"),setTimeout(()=>i.classList.remove("pulse"),500)},job(i){const e=Et("job");if(!i){e.classList.remove("on");return}e.classList.add("on"),e.innerHTML=`<b>JOB (${i.done}/3)</b><br>${jt.jobLabel(i.station)}<br><small>Reward: ${i.reward==="shield"?"Shield":"Bonus Slam"}</small>`},tierEnd(i){const e=i.winner==="player"?"You cleared the tier!":"The Cheese-Wheel Banker takes this tier.";zs.classList.remove("hidden"),zs.querySelector(".card-modal").innerHTML=`
      <h2>${i.winner==="player"?"Delightful!":"Aged & Smug!"}</h2>
      <div class="sub">${e}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${i.playerScore}</b> pts (${i.playerNeg} negative cards)<br/>
        The Banker: <b>${i.bankerScore}</b> pts (${i.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${i.hasNext?"Enter Next Tier":"Play Again from Tier 1"}</button>
    `,Et("next-tier").addEventListener("click",()=>{if(zs.classList.add("hidden"),i.hasNext){const t=i.tier+1;document.querySelectorAll("#tiers .btn").forEach(n=>n.classList.toggle("active",+n.dataset.tier===t)),applyTierAtmosphere(t),kt.setTier(t)}else document.querySelectorAll("#tiers .btn").forEach(t=>t.classList.toggle("active",+t.dataset.tier==0)),applyTierAtmosphere(0),kt.setTier(0)})}};async function Av(){try{await document.fonts.ready}catch{}await ex(),jt=Zx(ln);const i=await tv(jt),e=pv(ln,jt.bankerPos),t=gv(),n=_v(ln,Un);kt=bv({decks:$c,market:jt,physics:i,banker:e,audio:t,ui:Ti,vfx:n});const s=yv({scene:ln,market:jt,game:kt,audio:t,onTierPick(h){r(h),document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.toggle("active",+S.dataset.tier===h)),kt.setTier(h)}});Ti.onCardWon=h=>s.onCardWon(h),Ti.onTierComplete=h=>s.onTierComplete(h),e.onSay(h=>{Ti.say(h),t.sfx.taunt()}),Ti.log(`Physics: ${i.engine}. Deck: ${$c.master.length} cards.`),kt.sync(),window.__vv={camera:Un,scene:ln,market:jt,banker:e,physics:i,game:kt,audio:t};function r(h){const S=jt.tierSky;ln.background=new rt(S),ln.fog.color.setHex(S),ln.fog.near=h===2?18:14,ln.fog.far=h===2?38:30}r(0);const a=new qh,o=new me;function l(h,S,R="point"){return o.x=h/window.innerWidth*2-1,o.y=-(S/window.innerHeight)*2+1,a.setFromCamera(o,Un),{origin:a.ray.origin.clone(),direction:a.ray.direction.clone(),action:R}}function c(h){a.set(h.origin,h.direction);const S=jt.props.filter(w=>!w.done).map(w=>w.mesh),R=a.intersectObjects([...S,jt.island,e.root],!0);for(const w of R){let D=w.object;for(;D;){if(D.userData?.id){const k=jt.props.find(L=>L.id===D.userData.id);if(k&&kt.handlePropClick(k))return"job"}D=D.parent}if(d(w.object,e.root))return e.taunt(),"taunt";if(d(w.object,jt.island)&&kt.slam("player"))return"slap"}return"none"}function d(h,S){let R=h;for(;R;){if(R===S)return!0;R=R.parent}return!1}window.__vvInteract=(h,S,R)=>c(l(h,S,R)),un.domElement.addEventListener("pointerdown",h=>{zs.classList.contains("hidden")&&c(l(h.clientX,h.clientY,"slap"))});let u=0,f=0,p=0,g=0,x=!1,_=0,m=0;un.domElement.addEventListener("pointermove",h=>{x&&(f=tr.clamp(f-(h.clientX-_)*.004,-.55,.55),g=tr.clamp(g-(h.clientY-m)*.003,-.18,.25),_=h.clientX,m=h.clientY)}),un.domElement.addEventListener("pointerdown",h=>{x=!0,_=h.clientX,m=h.clientY}),window.addEventListener("pointerup",()=>{x=!1});const v={};window.addEventListener("keydown",h=>{v[h.code]=!0,h.code==="Space"&&(h.preventDefault(),kt.slam("player"));const S=/^Digit([1-9])$/.exec(h.code);if(S){const R=Wo.children[+S[1]-1];R&&R.click()}}),window.addEventListener("keyup",h=>{v[h.code]=!1}),wu.addEventListener("click",()=>kt.slam("player")),Et("start").addEventListener("click",()=>{zs.classList.add("hidden"),t.play("market"),kt.start()}),Et("music-btn").addEventListener("click",h=>{const S=t.toggle();h.target.textContent=`Music: ${S?"On":"Off"}`,S&&t.play(["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"][kt.state.tier])}),Et("view-btn").addEventListener("click",h=>{Ls=!Ls,h.target.textContent=Ls?"View: Table Focus":"View: Wide",h.target.classList.toggle("active",Ls)}),Et("mode-btn").addEventListener("click",h=>{const S=kt.state.mode==="racer"?"hand":"racer";kt.setMode(S),h.target.textContent=S==="racer"?"Mode: Rush Hour":"Mode: Hand Race"}),Et("deck-btn").addEventListener("click",h=>{const S=h.target.textContent.includes("118");h.target.textContent=S?"Deck: 58":"Deck: 118",kt.setDeck(S?"deck1":"master")}),document.querySelectorAll("#tiers .btn").forEach(h=>{h.addEventListener("click",()=>{document.querySelectorAll("#tiers .btn").forEach(S=>S.classList.remove("active")),h.classList.add("active"),r(+h.dataset.tier),kt.setTier(+h.dataset.tier)})}),window.addEventListener("resize",()=>{Un.aspect=window.innerWidth/window.innerHeight,Un.updateProjectionMatrix(),un.setSize(window.innerWidth,window.innerHeight)});const E=new Kh;let M=0;const A=new N(0,1.15,-.8);function b(){requestAnimationFrame(b);const h=Math.min(E.getDelta(),.05);M+=h;const S=performance.now();u+=(f-u)*h*6,p+=(g-p)*h*6;const R=new N(0,2.65,5.1);v.KeyA&&(R.x-=h*2.4),v.KeyD&&(R.x+=h*2.4),v.KeyW&&(R.z-=h*2),v.KeyS&&(R.z+=h*2),R.x=tr.clamp(R.x,-3.2,3.2),R.z=tr.clamp(R.z,3,6.2),ss>0&&(ss=Math.max(0,ss-h));const w=ss>0?Math.sin((1.25-ss)/1.25*Math.PI)*.8:0,D=Ls?1:w,k=new N(R.x*.75,2.15,3.35+(R.z-5.1)*.5),L=R.lerp(k,D),U=new N(Math.sin(u)*5*(1-D*.65),1.15+p*3-D*.12,-.8+D*.42);Un.position.lerp(L,h*6),A.lerp(U,h*6),Un.lookAt(A),i.step(h),n.update(h),jt.boardLoop.update(h,M),jt.update(h,M),e.update(h,M,kt.state.phase!=="tierEnd"),kt.update(h,S),Yr>0&&(Yr-=h,Yr<=0&&Xo.classList.remove("on")),un.render(ln,Un)}b()}Av();export{ev as _};
