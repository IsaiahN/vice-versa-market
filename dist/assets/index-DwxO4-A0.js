(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const bo="188",iu=0,ll=1,su=2,xr=1,Nc=2,ps=3,Si=0,nn=1,bt=2,qi=0,_s=1,cl=2,dl=3,ul=4,ru=5,Vi=100,au=101,ou=102,lu=103,cu=104,du=200,uu=201,hu=202,fu=203,Uc=204,Oc=205,pu=206,mu=207,gu=208,_u=209,xu=210,vu=211,Su=212,Mu=213,yu=214,Pa=0,La=1,Ia=2,bs=3,Da=4,Na=5,Ua=6,Oa=7,To=0,Eu=1,bu=2,$n=0,Fc=1,Bc=2,kc=3,Ao=4,zc=5,Hc=6,Gc=7,Vc=300,ci=301,Mi=302,vr=303,Sr=304,Fa=1e3,Yn=1001,Ba=1002,Lt=1003,Yr=1004,hl=1005,Xt=1006,Tu=1007,Jn=1008,hn=1009,Wc=1010,Xc=1011,Ts=1012,wo=1013,On=1014,mn=1015,Fn=1016,Ro=1017,Co=1018,Ki=1020,Yc=35902,qc=35899,$c=1021,Kc=1022,Nn=1023,Zn=1026,Xn=1027,Po=1028,Lo=1029,yi=1030,Io=1031,Do=1033,Mr=33776,yr=33777,Er=33778,br=33779,ka=35840,za=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,Ya=37488,qa=37489,wr=37490,$a=37491,Ka=37808,Ja=37809,Za=37810,Qa=37811,ja=37812,eo=37813,to=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,uo=36494,ho=36495,fo=36283,po=36284,Rr=36285,mo=36286,Au=3200,Cr=0,wu=1,ai="",Ft="srgb",Pr="srgb-linear",Lr="linear",vt="srgb",qr=7680,Ru=519,Cu=512,Pu=513,Lu=514,Jc=515,Iu=516,Du=517,Zc=518,Qc=519,Nu=35044,$r=35048,fl="300 es",bn=2e3,As=2001;function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){const i=ws("canvas");return i.style.display="block",i}const pl={};function ml(...i){const e="THREE."+i.shift();console.log(e,...i)}function jc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){const e=i.join(" ");e in pl||(pl[e]=!0,Ze(...i))}function Fu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Bu={[Pa]:Pa,[Ia]:Ua,[Da]:Da,[bs]:Na,[La]:La,[Ua]:Ia,[Oa]:Oa,[Na]:bs};class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const xs=Math.PI/180,Rs=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function No(i,e){return(i%e+e)%e}function ku(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function vs(i,e,t){return(1-t)*i+t*e}function Hu(i,e,t,n){return vs(i,e,1-Math.exp(-t*n))}function Gu(i,e=1){return e-Math.abs(No(i,e*2)-e)}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yu(i,e){return i+Math.random()*(e-i)}function qu(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(gl=i);let e=gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ku(i){return i*xs}function Ju(i){return i*Rs}function Zu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ir(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ju(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*d,o*c);break;case"XZX":i.set(o*d,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*d,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ks={DEG2RAD:xs,RAD2DEG:Rs,generateUUID:Ai,clamp:lt,euclideanModulo:No,mapLinear:ku,inverseLerp:zu,lerp:vs,damp:Hu,pingpong:Gu,smoothstep:Vu,smootherstep:Wu,randInt:Xu,randFloat:Yu,randFloatSpread:qu,seededRandom:$u,degToRad:Ku,radToDeg:Ju,isPowerOfTwo:Zu,ceilPowerOfTwo:Qu,floorPowerOfTwo:Ir,setQuaternionFromProperEuler:ju,normalize:td,denormalize:ed};class _e{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==h||c!==f||d!==p){let g=l*h+c*f+d*p+u*v;g<0&&(h=-h,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const S=Math.acos(g),E=Math.sin(S);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E,l=l*m+h*o,c=c*m+f*o,d=d*m+p*o,u=u*m+v*o}else{l=l*m+h*o,c=c*m+f*o,d=d*m+p*o,u=u*m+v*o;const S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+d*u+l*f-c*h,e[t+1]=l*p+d*h+c*u-o*f,e[t+2]=c*p+d*f+o*h-l*u,e[t+3]=d*p-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"YZX":this._x=h*d*u+c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u-h*f*p;break;case"XZY":this._x=h*d*u-c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u+h*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kr.copy(this).projectOnVector(e),this.sub(Kr)}reflect(e){return this.sub(Kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new D,_l=new ji;class tt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],S=s[1],E=s[4],y=s[7],w=s[2],x=s[5],_=s[8];return r[0]=a*v+o*S+l*w,r[3]=a*g+o*E+l*x,r[6]=a*m+o*y+l*_,r[1]=c*v+d*S+u*w,r[4]=c*g+d*E+u*x,r[7]=c*m+d*y+u*_,r[2]=h*v+f*S+p*w,r[5]=h*g+f*E+p*x,r[8]=h*m+f*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,p=t*u+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(s*c-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jr.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jr.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new tt,xl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eh(){const i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const ht=eh();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class th{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ri===void 0&&(Ri=ws("canvas")),Ri.width=e.width,Ri.height=e.height;const s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nh=0;class Oo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zr(s[a].image)):r.push(Zr(s[a]))}else r=Zr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let ih=0;const Qr=new D;class Vt extends Ti{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Yn,s=Yn,r=Xt,a=Jn,o=Nn,l=hn,c=Vt.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Ai(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Vc;Vt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=lt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(f+1)/2,w=(m+1)/2,x=(d+h)/4,_=(u+v)/4,M=(p+g)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=x/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-v)/S,this.z=(h-d)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sh extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends sh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nd extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rh extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class St{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,h,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,f,p,v,g)}set(e,t,n,s,r,a,o,l,c,d,u,h,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,f=a*u,p=o*d,v=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,p=c*d,v=c*u;t[0]=h+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,p=c*d,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,f=a*u,p=o*d,v=o*u;t[0]=l*d,t[4]=p*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*d,t[4]=v-h*u,t[8]=p*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+p,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=a*d,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ah,e,oh)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ti.crossVectors(n,dn),ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ti.crossVectors(n,dn)),ti.normalize(),zs.crossVectors(dn,ti),s[0]=ti.x,s[4]=zs.x,s[8]=dn.x,s[1]=ti.y,s[5]=zs.y,s[9]=dn.y,s[2]=ti.z,s[6]=zs.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],S=n[3],E=n[7],y=n[11],w=n[15],x=s[0],_=s[4],M=s[8],C=s[12],A=s[1],P=s[5],I=s[9],N=s[13],F=s[2],k=s[6],V=s[10],B=s[14],J=s[3],Y=s[7],ee=s[11],pe=s[15];return r[0]=a*x+o*A+l*F+c*J,r[4]=a*_+o*P+l*k+c*Y,r[8]=a*M+o*I+l*V+c*ee,r[12]=a*C+o*N+l*B+c*pe,r[1]=d*x+u*A+h*F+f*J,r[5]=d*_+u*P+h*k+f*Y,r[9]=d*M+u*I+h*V+f*ee,r[13]=d*C+u*N+h*B+f*pe,r[2]=p*x+v*A+g*F+m*J,r[6]=p*_+v*P+g*k+m*Y,r[10]=p*M+v*I+g*V+m*ee,r[14]=p*C+v*N+g*B+m*pe,r[3]=S*x+E*A+y*F+w*J,r[7]=S*_+E*P+y*k+w*Y,r[11]=S*M+E*I+y*V+w*ee,r[15]=S*C+E*N+y*B+w*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],S=l*f-c*h,E=o*f-c*u,y=o*h-l*u,w=a*f-c*d,x=a*h-l*d,_=a*u-o*d;return t*(v*S-g*E+m*y)-n*(p*S-g*w+m*x)+s*(p*E-v*w+m*_)-r*(p*y-v*x+g*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],S=t*o-n*a,E=t*l-s*a,y=t*c-r*a,w=n*l-s*o,x=n*c-r*o,_=s*c-r*l,M=d*v-u*p,C=d*g-h*p,A=d*m-f*p,P=u*g-h*v,I=u*m-f*v,N=h*m-f*g,F=S*N-E*I+y*P+w*A-x*C+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/F;return e[0]=(o*N-l*I+c*P)*k,e[1]=(s*I-n*N-r*P)*k,e[2]=(v*_-g*x+m*w)*k,e[3]=(h*x-u*_-f*w)*k,e[4]=(l*A-a*N-c*C)*k,e[5]=(t*N-s*A+r*C)*k,e[6]=(g*y-p*_-m*E)*k,e[7]=(d*_-h*y+f*E)*k,e[8]=(a*I-o*A+c*M)*k,e[9]=(n*A-t*I-r*M)*k,e[10]=(p*x-v*y+m*S)*k,e[11]=(u*y-d*x-f*S)*k,e[12]=(o*C-a*P-l*M)*k,e[13]=(t*P-n*C+s*M)*k,e[14]=(v*E-p*w-g*S)*k,e[15]=(d*w-u*E+h*S)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,p=r*u,v=a*d,g=a*u,m=o*u,S=l*c,E=l*d,y=l*u,w=n.x,x=n.y,_=n.z;return s[0]=(1-(v+m))*w,s[1]=(f+y)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(f-y)*x,s[5]=(1-(h+m))*x,s[6]=(g+S)*x,s[7]=0,s[8]=(p+E)*_,s[9]=(g-S)*_,s[10]=(1-(h+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length();const o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);const c=1/a,d=1/o,u=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=d,vn.elements[5]*=d,vn.elements[6]*=d,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bn,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===bn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===As)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===bn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===As)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ci=new D,vn=new St,ah=new D(0,0,0),oh=new D(1,1,1),ti=new D,zs=new D,dn=new D,Sl=new St,Ml=new ji;class Qn{constructor(e=0,t=0,n=0,s=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class Fo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lh=0;const yl=new D,Pi=new ji,zn=new St,Hs=new D,ss=new D,ch=new D,dh=new ji,El=new D(1,0,0),bl=new D(0,1,0),Tl=new D(0,0,1),Al={type:"added"},uh={type:"removed"},Li={type:"childadded",child:null},jr={type:"childremoved",child:null};let ea=!0,ta=!0;class Zt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new D,t=new Qn,n=new ji,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=ea,this.matrixWorldAutoUpdate=ta,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ss,Hs,this.up):zn.lookAt(Hs,ss,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(zn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),Li.child=e,this.dispatchEvent(Li),Li.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uh),jr.child=e,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,dh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ea}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ea=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ta}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ta=e}}Zt.DEFAULT_UP=new D(0,1,0);class ut extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hh={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=No(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ia(a,r,e+1/3),this.g=ia(a,r,e),this.b=ia(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ht.workingToColorSpace(Kt.copy(this),e),Math.round(lt(Kt.r*255,0,255))*65536+Math.round(lt(Kt.g*255,0,255))*256+Math.round(lt(Kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Kt.copy(this),t);const n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ft){ht.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,s=Kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(pi),Sn.s===0&&(Sn.h=pi.h),pi.s===0&&(pi.h=Sn.h);const n=vs(Sn.h,pi.h,t),s=vs(Sn.s,pi.s,t),r=vs(Sn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new nt;nt.NAMES=id;class Bo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new Bo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sd extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mn=new D,Hn=new D,sa=new D,Gn=new D,Ii=new D,Di=new D,wl=new D,ra=new D,aa=new D,oa=new D,la=new Tt,ca=new Tt,da=new Tt;class oi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Hn.subVectors(n,t),sa.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Hn),l=Mn.dot(sa),c=Hn.dot(Hn),d=Hn.dot(sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-o*d)*h,p=(a*d-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return la.setScalar(0),ca.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),da.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(la,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(da,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Hn.subVectors(e,t),Mn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return oi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ii.subVectors(s,n),Di.subVectors(r,n),ra.subVectors(e,n);const l=Ii.dot(ra),c=Di.dot(ra);if(l<=0&&c<=0)return t.copy(n);aa.subVectors(e,s);const d=Ii.dot(aa),u=Di.dot(aa);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Ii,a);oa.subVectors(e,r);const f=Ii.dot(oa),p=Di.dot(oa);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Di,o);const g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return wl.subVectors(r,s),o=(u-d)/(u-d+(f-p)),t.copy(s).addScaledVector(wl,o);const m=1/(g+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(Ii,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),Vs.subVectors(this.max,rs),Ni.subVectors(e.a,rs),Ui.subVectors(e.b,rs),Oi.subVectors(e.c,rs),!ua(fh,Ni,Ui,Oi,Vs)))return!1;ni.subVectors(Ui,Ni),ii.subVectors(Oi,Ui),mi.subVectors(Ni,Oi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-mi.z,mi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,mi.z,0,-mi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-mi.y,mi.x,0];return ua(t,Ni,Ui,Oi,Vs)?(Ws.crossVectors(ni,ii),t=[Ws.x,Ws.y,Ws.z],ua(t,Ni,Ui,Oi,Vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new D,new D,new D,new D,new D,new D,new D,new D],yn=new D,Gs=new wi,Ni=new D,Ui=new D,Oi=new D,ni=new D,ii=new D,mi=new D,rs=new D,Vs=new D,Ws=new D,gi=new D,fh=[1,0,0,0,1,0,0,0,1];function ua(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),d=n.dot(gi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Nt=new D,Xs=new _e;let ph=0;class li extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Uo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}}class rd extends li{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ad extends li{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends li{constructor(e,t,n){super(new Float32Array(e),t,n)}}const mh=new wi,as=new D,ha=new D;class Us{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(ha)),this.expandByPoint(as.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gh=0;const fn=new St,fa=new Zt,Fi=new D,un=new wi,os=new wi,Rn=new D,Ys=new D,qs=new D;class rn extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?ad:rd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,un.min),qs.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(qs)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ys.addVectors(un.min,os.min),qs.addVectors(un.max,os.max),un.expandByPoint(Ys),un.expandByPoint(qs)):(un.expandByPoint(os.min),un.expandByPoint(os.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Rn.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(e,c),Rn.add(Fi)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const d=new D,u=new D,h=new D,f=new _e,p=new _e,v=new _e,g=new D,m=new D;function S(C,A,P){c[C]=c[A]=c[P]=1,d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(d),h.sub(d),p.sub(f),v.sub(f);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(I),o[C].add(g),o[A].add(g),o[P].add(g),l[C].add(m),l[A].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,A=E.length;C<A;++C){const P=E[C],I=P.start,N=P.count;for(let F=I,k=Math.min(e.count,I+N);F<k;F+=3)S(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new D,w=new D,x=new D,_=new D;function M(C){x.fromBufferAttribute(s,C),_.copy(x);const A=o[C];y.copy(A),y.sub(x.multiplyScalar(x.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);const I=w.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new li(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,u=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let m=0;m<d;m++)h[p++]=c[f++]}return new li(h,d,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pa=new D,_h=new D,xh=new tt;class ri{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pa.subVectors(n,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(pa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xh.getNormalMatrix(e),s=this.coplanarPoint(pa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vh=0;class es extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=_s,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Wn=new D,ma=new D,$s=new D,Ks=new D;class od{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ma.copy(e).add(t).multiplyScalar(.5),$s.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(ma);const r=e.distanceTo(t)*.5,a=-this.direction.dot($s),o=Ks.dot(this.direction),l=-Ks.dot($s),c=Ks.lengthSq(),d=Math.abs(1-a*a);let u,h,f,p;if(d>0)if(u=a*l-o,h=a*o-l,p=r*d,u>=0)if(h>=-p)if(h<=p){const v=1/d;u*=v,h*=v,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector($s,h),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,S=n.y-a.y,E=n.z-a.z,y=Math.abs(l),w=Math.abs(c),x=Math.abs(d);let _,M,C,A,P,I,N,F,k,V,B,J;if(y>=w&&y>=x?(C=l,I=u,k=p,J=m,l>=0?(_=c,M=d,A=h,P=f,N=v,F=g,V=S,B=E):(_=d,M=c,A=f,P=h,N=g,F=v,V=E,B=S)):w>=x?(C=c,I=h,k=v,J=S,c>=0?(_=d,M=l,A=f,P=u,N=g,F=p,V=E,B=m):(_=l,M=d,A=u,P=f,N=p,F=g,V=m,B=E)):(C=d,I=f,k=g,J=E,d>=0?(_=l,M=c,A=u,P=h,N=p,F=v,V=m,B=S):(_=c,M=l,A=h,P=u,N=v,F=p,V=S,B=m)),C===0)return null;const Y=_/C,ee=M/C,pe=1/C,we=A-Y*I,qe=P-ee*I,q=N-Y*k,ve=F-ee*k,Ne=V-Y*J,Ve=B-ee*J,Se=Ne*ve-Ve*q,ne=we*Ve-qe*Ne,le=q*qe-ve*we;if(s){if(Se<0||ne<0||le<0)return null}else if((Se<0||ne<0||le<0)&&(Se>0||ne>0||le>0))return null;const De=Se+ne+le;if(De===0)return null;const We=pe*(Se*I+ne*k+le*J);return(De>0?We<0:We>0)?null:this.at(We/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rl=new St,_i=new od,Js=new Us,Cl=new D,Zs=new D,Qs=new D,js=new D,Pl=new D,Ll=new D,Il=new D,er=new _e,tr=new _e,nr=new _e,ga=new Tt,ir=new Tt,Dl=new D,sr=new D;class oe extends Zt{constructor(e=new rn,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ir.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(ga.fromBufferAttribute(a[c],t),o?ir.addScaledVector(ga,u):ir.addScaledVector(ga.sub(n),u))}n.add(ir)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Js.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Js,Cl)===null||_i.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Rl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const g=h[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=E;y<w;y+=3){const x=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);s=rr(this,m,e,n,c,d,u,x,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const S=o.getX(g),E=o.getX(g+1),y=o.getX(g+2);s=rr(this,a,e,n,c,d,u,S,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const g=h[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=E;y<w;y+=3){const x=y,_=y+1,M=y+2;s=rr(this,m,e,n,c,d,u,x,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const S=g,E=g+1,y=g+2;s=rr(this,a,e,n,c,d,u,S,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Sh(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,Qs),i.getVertexAttribute("position",c,js);const d=Sh(i,e,t,n,Zs,Qs,js,Dl);if(d){const u=new D;oi.getBarycoord(Dl,Zs,Qs,js,u),s&&(i.getVertexAttribute("uv",o,er),i.getVertexAttribute("uv",l,tr),i.getVertexAttribute("uv",c,nr),d.uv=new _e().addScaledVector(er,u.x).addScaledVector(tr,u.y).addScaledVector(nr,u.z)),r&&(i.getVertexAttribute("uv1",o,er),i.getVertexAttribute("uv1",l,tr),i.getVertexAttribute("uv1",c,nr),d.uv1=new _e().addScaledVector(er,u.x).addScaledVector(tr,u.y).addScaledVector(nr,u.z)),a&&(i.getVertexAttribute("normal",o,Pl),i.getVertexAttribute("normal",l,Ll),i.getVertexAttribute("normal",c,Il),d.normal=new D().addScaledVector(Pl,u.x).addScaledVector(Ll,u.y).addScaledVector(Il,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};oi.getNormal(Zs,Qs,js,h.normal),d.face=h,d.barycoord=u}return d}class ld extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,d=Lt,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nl extends li{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new St,Ul=new St,ar=[],Ol=new wi,Mh=new St,ls=new oe,cs=new Us;class Ss extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),Ol.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ol)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),cs.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Ul.multiplyMatrices(n,Bi),ls.matrixWorld=Ul,ls.raycast(e,ar);for(let a=0,o=ar.length;a<o;a++){const l=ar[a];l.instanceId=r,l.object=this,t.push(l)}ar.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ld(new Float32Array(s*this.count),s,this.count,Po,mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const xi=new Us,yh=new _e(.5,.5),or=new D;class Cs{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],S=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-d,m-p,w-S).normalize(),s[1].setComponents(c+a,f+d,m+p,w+S).normalize(),s[2].setComponents(c+o,f+u,m+v,w+E).normalize(),s[3].setComponents(c-o,f-u,m-v,w-E).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,f-h,m-g,w-y).normalize();else if(s[4].setComponents(c-l,f-h,m-g,w-y).normalize(),t===bn)s[5].setComponents(c+l,f+h,m+g,w+y).normalize();else if(t===As)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);const t=yh.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(or.x=s.normal.x>0?e.max.x:e.min.x,or.y=s.normal.y>0?e.max.y:e.min.y,or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fl=new St;class ko{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new ko().copy(this)}}class cd extends Vt{constructor(e=[],t=ci,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Os extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends Vt{constructor(e,t,n=On,s,r,a,o=Lt,l=Lt,c,d=Zn,u=1){if(d!==Zn&&d!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dd extends Ji{constructor(e,t=On,n=ci,s,r,a=Lt,o=Lt,l,c=Zn){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ud extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class It extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2));function p(v,g,m,S,E,y,w,x,_,M,C){const A=y/_,P=w/M,I=y/2,N=w/2,F=x/2,k=_+1,V=M+1;let B=0,J=0;const Y=new D;for(let ee=0;ee<V;ee++){const pe=ee*P-N;for(let we=0;we<k;we++){const qe=we*A-I;Y[v]=qe*S,Y[g]=pe*E,Y[m]=F,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=x>0?1:-1,d.push(Y.x,Y.y,Y.z),u.push(we/_),u.push(1-ee/M),B+=1}}for(let ee=0;ee<M;ee++)for(let pe=0;pe<_;pe++){const we=h+pe+k*ee,qe=h+pe+k*(ee+1),q=h+(pe+1)+k*(ee+1),ve=h+(pe+1)+k*ee;l.push(we,qe,ve),l.push(qe,q,ve),J+=6}o.addGroup(f,J,C),f+=J,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Br extends rn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,f=2*u+h,p=n*2+r,v=s+1,g=new D,m=new D;for(let S=0;S<=p;S++){let E=0,y=0,w=0,x=0;if(S<=n){const C=S/n,A=C*Math.PI/2;y=-d-e*Math.cos(A),w=e*Math.sin(A),x=-e*Math.cos(A),E=C*u}else if(S<=n+r){const C=(S-n)/r;y=-d+C*t,w=e,x=0,E=u+C*h}else{const C=(S-n-r)/n,A=C*Math.PI/2;y=d+e*Math.sin(A),w=e*Math.cos(A),x=e*Math.sin(A),E=u+h+C*u}const _=Math.max(0,Math.min(1,E/f));let M=0;S===0?M=-.5/s:S===p&&(M=.5/s);for(let C=0;C<=s;C++){const A=C/s,P=A*Math.PI*2,I=Math.sin(P),N=Math.cos(P);m.x=-w*N,m.y=y,m.z=w*I,o.push(m.x,m.y,m.z),g.set(-w*N,x,w*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,_)}if(S>0){const C=(S-1)*v;for(let A=0;A<s;A++){const P=C+A,I=C+A+1,N=S*v+A,F=S*v+A+1;a.push(P,I,N),a.push(I,F,N)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Wt extends rn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let p=0;const v=[],g=n/2;let m=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function S(){const y=new D,w=new D;let x=0;const _=(t-e)/n;for(let M=0;M<=r;M++){const C=[],A=M/r,P=A*(t-e)+e;for(let I=0;I<=s;I++){const N=I/s,F=N*l+o,k=Math.sin(F),V=Math.cos(F);w.x=P*k,w.y=-A*n+g,w.z=P*V,u.push(w.x,w.y,w.z),y.set(k,_,V).normalize(),h.push(y.x,y.y,y.z),f.push(N,1-A),C.push(p++)}v.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){const A=v[C][M],P=v[C+1][M],I=v[C+1][M+1],N=v[C][M+1];(e>0||C!==0)&&(d.push(A,P,N),x+=3),(t>0||C!==r-1)&&(d.push(P,I,N),x+=3)}c.addGroup(m,x,0),m+=x}function E(y){const w=p,x=new _e,_=new D;let M=0;const C=y===!0?e:t,A=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*A,0),h.push(0,A,0),f.push(.5,.5),p++;const P=p;for(let I=0;I<=s;I++){const F=I/s*l+o,k=Math.cos(F),V=Math.sin(F);_.x=C*V,_.y=g*A,_.z=C*k,u.push(_.x,_.y,_.z),h.push(0,A,0),x.x=k*.5+.5,x.y=V*.5*A+.5,f.push(x.x,x.y),p++}for(let I=0;I<s;I++){const N=w+I,F=P+I;y===!0?d.push(F,F+1,N):d.push(F+1,F,N),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class An extends Wt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new An(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends rn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new D,y=new D,w=new D;for(let x=0;x<t.length;x+=3)f(t[x+0],E),f(t[x+1],y),f(t[x+2],w),l(E,y,w,S)}function l(S,E,y,w){const x=w+1,_=[];for(let M=0;M<=x;M++){_[M]=[];const C=S.clone().lerp(y,M/x),A=E.clone().lerp(y,M/x),P=x-M;for(let I=0;I<=P;I++)I===0&&M===x?_[M][I]=C:_[M][I]=C.clone().lerp(A,I/P)}for(let M=0;M<x;M++)for(let C=0;C<2*(x-M)-1;C++){const A=Math.floor(C/2);C%2===0?(h(_[M][A+1]),h(_[M+1][A]),h(_[M][A])):(h(_[M][A+1]),h(_[M+1][A+1]),h(_[M+1][A]))}}function c(S){const E=new D;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function d(){const S=new D;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const y=g(S)/2/Math.PI+.5,w=m(S)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let S=0;S<a.length;S+=6){const E=a[S+0],y=a[S+2],w=a[S+4],x=Math.max(E,y,w),_=Math.min(E,y,w);x>.9&&_<.1&&(E<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function f(S,E){const y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function p(){const S=new D,E=new D,y=new D,w=new D,x=new _e,_=new _e,M=new _e;for(let C=0,A=0;C<r.length;C+=9,A+=6){S.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),x.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),w.copy(S).add(E).add(y).divideScalar(3);const P=g(w);v(x,A+0,S,P),v(_,A+2,E,P),v(M,A+4,y,P)}}function v(S,E,y,w){w<0&&S.x===1&&(a[E]=S.x-1),y.x===0&&y.z===0&&(a[E]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.vertices,e.indices,e.radius,e.detail)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const d=n[s],h=n[s+1]-d,f=(a-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new St;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class zo extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Eh extends zo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ho(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,f*=d,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Bl=new D,kl=new D,_a=new Ho,xa=new Ho,va=new Ho;class go extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(kl.subVectors(s[0],s[1]).add(s[0]),c=kl);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),_a.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,p,v,g),xa.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,p,v,g),va.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,p,v,g)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),xa.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),va.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(_a.calc(l),xa.calc(l),va.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function bh(i,e){const t=1-i;return t*t*e}function Th(i,e){return 2*(1-i)*i*e}function Ah(i,e){return i*i*e}function Ms(i,e,t,n){return bh(i,e)+Th(i,t)+Ah(i,n)}function wh(i,e){const t=1-i;return t*t*t*e}function Rh(i,e){const t=1-i;return 3*t*t*i*e}function Ch(i,e){return 3*(1-i)*i*i*e}function Ph(i,e){return i*i*i*e}function ys(i,e,t,n,s){return wh(i,e)+Rh(i,t)+Ch(i,n)+Ph(i,s)}class hd extends Bn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,s.x,r.x,a.x,o.x),ys(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lh extends Bn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,s.x,r.x,a.x,o.x),ys(e,s.y,r.y,a.y,o.y),ys(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fd extends Bn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends Bn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pd extends Bn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class md extends Bn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y),Ms(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gd extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(zl(o,l.x,c.x,d.x,u.x),zl(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var Dr=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:go,CubicBezierCurve:hd,CubicBezierCurve3:Lh,EllipseCurve:zo,LineCurve:fd,LineCurve3:Ih,QuadraticBezierCurve:pd,QuadraticBezierCurve3:md,SplineCurve:gd});class Dh extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Dr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class _o extends Dh{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new fd(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new pd(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new hd(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new zo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _d extends _o{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new _o().fromJSON(s))}return this}}function Nh(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=xd(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=kh(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<s;h+=t){const f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>d&&(d=f),p>u&&(u=p)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Ps(r,a,t,o,l,c,0),a}function xd(i,e,t,n,s){let r;if(s===Jh(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hl(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hl(a/n|0,i[a],i[a+1],r);return r&&Zi(r,r.next)&&(Is(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zi(t,t.next)||At(t.prev,t,t.next)===0)){if(Is(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ps(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Wh(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Oh(i,n,s,r):Uh(i)){e.push(l.i,i.i,c.i),Is(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fh(Ei(i),e),Ps(i,e,t,n,s,r,2)):a===2&&Bh(i,e,t,n,s,r):Ps(Ei(i),e,t,n,s,r,1);break}}}function Uh(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=d&&p.x<=h&&p.y>=u&&p.y<=f&&ms(s,o,r,l,a,c,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Oh(i,e,t,n){const s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(d,u,h),v=Math.max(o,l,c),g=Math.max(d,u,h),m=xo(f,p,e,t,n),S=xo(v,g,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=S;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&ms(o,d,l,u,c,h,E.x,E.y)&&At(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ms(o,d,l,u,c,h,y.x,y.y)&&At(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&ms(o,d,l,u,c,h,E.x,E.y)&&At(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ms(o,d,l,u,c,h,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fh(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Zi(n,s)&&Sd(n,t,t.next,s)&&Ls(n,s)&&Ls(s,n)&&(e.push(n.i,t.i,s.i),Is(t),Is(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function Bh(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qh(a,o)){let l=Md(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Ps(a,e,t,n,s,r,0),Ps(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kh(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=xd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yh(c))}s.sort(zh);for(let r=0;r<s.length;r++)t=Hh(s[r],t);return t}function zh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hh(i,e){const t=Gh(i,e);if(!t)return e;const n=Md(t,i);return Ei(n,n.next),Ei(t,t.next)}function Gh(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Zi(i,t))return t;do{if(Zi(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ls(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Vh(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Vh(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Wh(i,e,t,n){let s=i;do s.z===0&&(s.z=xo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xh(s)}function Xh(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ms(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vd(i,e,t,n,s,r,a,o)}function qh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$h(i,e)&&(Ls(i,e)&&Ls(e,i)&&Kh(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Zi(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zi(i,e){return i.x===e.x&&i.y===e.y}function Sd(i,e,t,n){const s=cr(At(i,e,t)),r=cr(At(i,e,n)),a=cr(At(t,n,i)),o=cr(At(t,n,e));return!!(s!==r&&a!==o||s===0&&lr(i,t,e)||r===0&&lr(i,n,e)||a===0&&lr(t,i,n)||o===0&&lr(t,e,n))}function lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cr(i){return i>0?1:i<0?-1:0}function $h(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function Kh(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Md(i,e){const t=vo(i.i,i.x,i.y),n=vo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hl(i,e,t,n){const s=vo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jh(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Zh{static triangulate(e,t,n=2){return Nh(e,t,n)}}class Wi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Wi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Gl(e),Vl(n,e);let a=e.length;t.forEach(Gl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vl(n,t[l]);const o=Zh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Gl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Go extends rn{constructor(e=new _d([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Qh;let E,y=!1,w,x,_,M;if(m){E=m.getSpacedPoints(d),y=!0,h=!1;const $=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(d,$),x=new D,_=new D,M=new D}h||(g=0,f=0,p=0,v=0);const C=o.extractPoints(c);let A=C.shape;const P=C.holes;!Wi.isClockWise(A)&&(A=A.reverse());for(let $=0,de=P.length;$<de;$++){const ce=P[$];Wi.isClockWise(ce)&&(P[$]=ce.reverse())}function N($){const ce=10000000000000001e-36;let he=$[0];for(let W=1;W<=$.length;W++){const te=W%$.length,ue=$[te],Oe=ue.x-he.x,Ce=ue.y-he.y,Ue=Oe*Oe+Ce*Ce,U=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(he.x),Math.abs(he.y)),Rt=ce*U*U;if(Ue<=Rt){$.splice(te,1),W--;continue}he=ue}}N(A),P.forEach(N);const F=P.length,k=A;for(let $=0;$<F;$++){const de=P[$];A=A.concat(de)}function V($,de,ce){return de||pt("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(de,ce)}const B=A.length;function J($,de,ce){let he,W,te;const ue=$.x-de.x,Oe=$.y-de.y,Ce=ce.x-$.x,Ue=ce.y-$.y,U=ue*ue+Oe*Oe,Rt=ue*Ue-Oe*Ce;if(Math.abs(Rt)>Number.EPSILON){const ot=Math.sqrt(U),xt=Math.sqrt(Ce*Ce+Ue*Ue),me=de.x-Oe/ot,Ct=de.y+ue/ot,Ye=ce.x-Ue/xt,Qe=ce.y+Ce/xt,R=((Ye-me)*Ue-(Qe-Ct)*Ce)/(ue*Ue-Oe*Ce);he=me+ue*R-$.x,W=Ct+Oe*R-$.y;const b=he*he+W*W;if(b<=2)return new _e(he,W);te=Math.sqrt(b/2)}else{let ot=!1;ue>Number.EPSILON?Ce>Number.EPSILON&&(ot=!0):ue<-Number.EPSILON?Ce<-Number.EPSILON&&(ot=!0):Math.sign(Oe)===Math.sign(Ue)&&(ot=!0),ot?(he=-Oe,W=ue,te=Math.sqrt(U)):(he=ue,W=Oe,te=Math.sqrt(U/2))}return new _e(he/te,W/te)}const Y=[];for(let $=0,de=k.length,ce=de-1,he=$+1;$<de;$++,ce++,he++)ce===de&&(ce=0),he===de&&(he=0),Y[$]=J(k[$],k[ce],k[he]);const ee=[];let pe,we=Y.concat();for(let $=0,de=F;$<de;$++){const ce=P[$];pe=[];for(let he=0,W=ce.length,te=W-1,ue=he+1;he<W;he++,te++,ue++)te===W&&(te=0),ue===W&&(ue=0),pe[he]=J(ce[he],ce[te],ce[ue]);ee.push(pe),we=we.concat(pe)}let qe;if(g===0)qe=Wi.triangulateShape(k,P);else{const $=[],de=[];for(let ce=0;ce<g;ce++){const he=ce/g,W=f*Math.cos(he*Math.PI/2),te=p*Math.sin(he*Math.PI/2)+v;for(let ue=0,Oe=k.length;ue<Oe;ue++){const Ce=V(k[ue],Y[ue],te);ne(Ce.x,Ce.y,-W),he===0&&$.push(Ce)}for(let ue=0,Oe=F;ue<Oe;ue++){const Ce=P[ue];pe=ee[ue];const Ue=[];for(let U=0,Rt=Ce.length;U<Rt;U++){const ot=V(Ce[U],pe[U],te);ne(ot.x,ot.y,-W),he===0&&Ue.push(ot)}he===0&&de.push(Ue)}}qe=Wi.triangulateShape($,de)}const q=qe.length,ve=p+v;for(let $=0;$<B;$++){const de=h?V(A[$],we[$],ve):A[$];y?(_.copy(w.normals[0]).multiplyScalar(de.x),x.copy(w.binormals[0]).multiplyScalar(de.y),M.copy(E[0]).add(_).add(x),ne(M.x,M.y,M.z)):ne(de.x,de.y,0)}for(let $=1;$<=d;$++)for(let de=0;de<B;de++){const ce=h?V(A[de],we[de],ve):A[de];y?(_.copy(w.normals[$]).multiplyScalar(ce.x),x.copy(w.binormals[$]).multiplyScalar(ce.y),M.copy(E[$]).add(_).add(x),ne(M.x,M.y,M.z)):ne(ce.x,ce.y,u/d*$)}for(let $=g-1;$>=0;$--){const de=$/g,ce=f*Math.cos(de*Math.PI/2),he=p*Math.sin(de*Math.PI/2)+v;for(let W=0,te=k.length;W<te;W++){const ue=V(k[W],Y[W],he);ne(ue.x,ue.y,u+ce)}for(let W=0,te=P.length;W<te;W++){const ue=P[W];pe=ee[W];for(let Oe=0,Ce=ue.length;Oe<Ce;Oe++){const Ue=V(ue[Oe],pe[Oe],he);y?ne(Ue.x,Ue.y+E[d-1].y,E[d-1].x+ce):ne(Ue.x,Ue.y,u+ce)}}}Ne(),Ve();function Ne(){const $=s.length/3;if(h){let de=0,ce=B*de;for(let he=0;he<q;he++){const W=qe[he];le(W[2]+ce,W[1]+ce,W[0]+ce)}de=d+g*2,ce=B*de;for(let he=0;he<q;he++){const W=qe[he];le(W[0]+ce,W[1]+ce,W[2]+ce)}}else{for(let de=0;de<q;de++){const ce=qe[de];le(ce[2],ce[1],ce[0])}for(let de=0;de<q;de++){const ce=qe[de];le(ce[0]+B*d,ce[1]+B*d,ce[2]+B*d)}}n.addGroup($,s.length/3-$,0)}function Ve(){const $=s.length/3;let de=0;Se(k,de),de+=k.length;for(let ce=0,he=P.length;ce<he;ce++){const W=P[ce];Se(W,de),de+=W.length}n.addGroup($,s.length/3-$,1)}function Se($,de){let ce=$.length;for(;--ce>=0;){const he=ce;let W=ce-1;W<0&&(W=$.length-1);for(let te=0,ue=d+g*2;te<ue;te++){const Oe=B*te,Ce=B*(te+1),Ue=de+he+Oe,U=de+W+Oe,Rt=de+W+Ce,ot=de+he+Ce;De(Ue,U,Rt,ot)}}}function ne($,de,ce){l.push($),l.push(de),l.push(ce)}function le($,de,ce){We($),We(de),We(ce);const he=s.length/3,W=S.generateTopUV(n,s,he-3,he-2,he-1);$e(W[0]),$e(W[1]),$e(W[2])}function De($,de,ce,he){We($),We(de),We(he),We(de),We(ce),We(he);const W=s.length/3,te=S.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);$e(te[0]),$e(te[1]),$e(te[3]),$e(te[1]),$e(te[2]),$e(te[3])}function We($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function $e($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jh(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dr[s.type]().fromJSON(s)),new Go(n,e.options)}}const Qh={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-u),new _e(h,1-p),new _e(v,1-m)]:[new _e(o,1-l),new _e(d,1-u),new _e(f,1-p),new _e(g,1-m)]}};function jh(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zr extends kr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zr(e.radius,e.detail)}}class Vo extends kr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vo(e.radius,e.detail)}}class an extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<d;m++){const S=m*h-a;for(let E=0;E<c;E++){const y=E*u-r;p.push(y,-S,0),v.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const E=S+c*m,y=S+c*(m+1),w=S+1+c*(m+1),x=S+1+c*m;f.push(E,y,x),f.push(y,w,x)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ds extends rn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,f=new D,p=new _e;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,d.push(p.x,p.y)}u+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const S=m+g,E=S,y=S+n+1,w=S+n+2,x=S+1;o.push(E,y,x),o.push(y,w,x)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class wt extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new D,h=new D,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const S=[],E=m/n,y=a+E*o,w=e*Math.cos(y),x=Math.sqrt(e*e-w*w);let _=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const C=M/t,A=s+C*r;u.x=-x*Math.cos(A),u.y=w,u.z=x*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(C+_,1-E),S.push(c++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const E=d[m][S+1],y=d[m][S],w=d[m+1][S],x=d[m+1][S+1];(m!==0||a>0)&&f.push(E,y,x),(m!==n-1||l<Math.PI)&&f.push(y,w,x)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],u=[],h=new D,f=new D,p=new D;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let m=0;m<=s;m++){const S=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(S),f.y=(e+t*Math.cos(g))*Math.sin(S),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),p.subVectors(f,h).normalize(),d.push(p.x,p.y,p.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const m=(s+1)*v+g-1,S=(s+1)*(v-1)+g-1,E=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,S,y),l.push(S,E,y)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Nr extends rn{constructor(e=new md(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new _e;let d=new D;const u=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function v(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),S(),m()}function g(E){d=e.getPointAt(E/t,d);const y=a.normals[E],w=a.binormals[E];for(let x=0;x<=s;x++){const _=x/s*Math.PI*2,M=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+M*w.x,l.y=C*y.y+M*w.y,l.z=C*y.z+M*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){const w=(s+1)*(E-1)+(y-1),x=(s+1)*E+(y-1),_=(s+1)*E+y,M=(s+1)*(E-1)+y;p.push(w,x,M),p.push(x,_,M)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nr(new Dr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Qi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Wl(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){const e={};for(let t=0;t<i.length;t++){const n=Qi(i[t]);for(const s in n)e[s]=n[s]}return e}function Wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ef(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const tf={clone:Qi,merge:jt};var nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rf extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cr,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class af extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cr,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=To,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class of extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lf extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class cf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const df=new cf;class Wo{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ki=new WeakMap;class uf extends Wo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ki.get(a);u===void 0&&(u=[],ki.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=ws("img");function l(){d(),t&&t(this);const u=ki.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}ki.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Sa.remove(`image:${e}`);const h=ki.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onError&&p.onError(u)}ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class hf extends Wo{constructor(e){super(e)}load(e,t,n,s){const r=new Vt,a=new uf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Xo extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ff extends Xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ma=new St,Yl=new D,ql=new D;class Ed{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yl),ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ql),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ma,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===As||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const dr=new D,ur=new ji,Cn=new D;class bd extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dr,ur,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,ur,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dr,ur,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dr,ur,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const si=new D,$l=new _e,Kl=new _e;class pn extends bd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Kl),t.subVectors(Kl,$l)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pf extends Ed{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Td extends Xo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ad extends bd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mf extends Ed{constructor(){super(new Ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gf extends Xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const zi=-90,Hi=1;class Yo extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(zi,Hi,e,t);s.layers=this.layers,this.add(s);const r=new pn(zi,Hi,e,t);r.layers=this.layers,this.add(r);const a=new pn(zi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new pn(zi,Hi,e,t);o.layers=this.layers,this.add(o);const l=new pn(zi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new pn(zi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class _f extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Jl=new St;class xf{constructor(e,t,n=0,s=1/0){this.ray=new od(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(e,t=!0,n=[]){return So(e,this,n,t),n.sort(Zl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)So(e[s],this,n,t);return n.sort(Zl),n}}function Zl(i,e){return i.distance-e.distance}function So(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)So(r[a],e,t,!0)}}class vf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ql(i,e,t,n){const s=Sf(n);switch(t){case $c:return i*e;case Po:return i*e/s.components*s.byteLength;case Lo:return i*e/s.components*s.byteLength;case yi:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case Kc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Do:return i*e*4/s.components*s.byteLength;case Mr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case ka:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Va:case Wa:case Ya:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case wr:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case co:case uo:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rr:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sf(i){switch(i){case hn:case Wc:return{byteLength:1,components:1};case Ts:case Xc:case Fn:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case On:case wo:case mn:return{byteLength:4,components:1};case Yc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);function wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),l.onUploadCallback();let p;if(d instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=i.HALF_FLOAT;else if(d instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=i.SHORT;else if(d instanceof Uint32Array)p=i.UNSIGNED_INT;else if(d instanceof Int32Array)p=i.INT;else if(d instanceof Int8Array)p=i.BYTE;else if(d instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){const v=h[f],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){const g=h[p];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,Sp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform float backgroundBlurriness;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,$0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:yf,alphahash_pars_fragment:Ef,alphamap_fragment:bf,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:wf,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:Pf,batching_vertex:Lf,begin_vertex:If,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:Uf,bumpmap_pars_fragment:Of,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:zf,color_fragment:Hf,color_pars_fragment:Gf,color_pars_vertex:Vf,color_vertex:Wf,common:Xf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:qf,displacementmap_vertex:$f,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:Zf,colorspace_pars_fragment:Qf,envmap_fragment:jf,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:up,lights_pars_begin:hp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:_p,lights_physical_fragment:xp,lights_physical_pars_fragment:vp,lights_fragment_begin:Sp,lights_fragment_maps:Mp,lights_fragment_end:yp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:wp,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Op,morphtarget_pars_vertex:Fp,morphtarget_vertex:Bp,normal_fragment_begin:kp,normal_fragment_maps:zp,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:$p,opaque_fragment:Kp,packing:Jp,premultiplied_alpha_fragment:Zp,project_vertex:Qp,dithering_fragment:jp,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:d0,specularmap_fragment:u0,specularmap_pars_fragment:h0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:S0,background_vert:M0,background_frag:y0,backgroundCube_vert:E0,backgroundCube_frag:b0,cube_vert:T0,cube_frag:A0,depth_vert:w0,depth_frag:R0,distance_vert:C0,distance_frag:P0,equirect_vert:L0,equirect_frag:I0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:O0,meshlambert_vert:F0,meshlambert_frag:B0,meshmatcap_vert:k0,meshmatcap_frag:z0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:Y0,meshtoon_vert:q0,meshtoon_frag:$0,points_vert:K0,points_frag:J0,shadow_vert:Z0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:em};class qo extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:qi});r.uniforms.tEquirect.value=t;const a=new oe(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Xt),new Yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Rd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new oe(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ur(i,e,t){return new qo(i,{minFilter:Jn,generateMipmaps:e,type:Fn,colorSpace:Pr,depthBuffer:t})}function ts(i,e,t){return new bi({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:nn,blending:qi,depthTest:!1,depthWrite:!1})}function jl(i){return ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ec(i){return ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const tm=256,tc=256,nm=512;class im{constructor(e){this._cubeMapGenerator=new Rd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ir(6/r),16),tm),o=Math.min(2*a,tc),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ur(a,!1,!1),n.texture.minFilter=Xt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sm());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ci||e.mapping===Mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ir(s),tc),nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ur(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function sm(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Re={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Dn={basic:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new nt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:jt([Re.points,Re.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:jt([Re.common,Re.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:jt([Re.sprite,Re.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:jt([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:jt([Re.lights,Re.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Dn.physical={uniforms:jt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const hr={r:0,b:0,g:0},rm=new St,Cd=new tt;Cd.set(-1,0,0,0,1,0,0,0,1);function am(i,e,t,n,s,r){const a=new nt(0);let o=s===!0?0:1,l,c,d=null,u=0,h=null,f=new WeakMap,p=null;function v(w){let x=w.isScene===!0?w.background:null;if(x&&x.isTexture){const _=x.mapping;(_===ci||_===Mi||_===vr||_===Sr)&&w.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(w):x=e.get(x)}return x}function g(w){const x=w.background;let _=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));const M=w.backgroundBlurriness;if(_.texture!==x||_.version!==x.pmremVersion||_.blurriness!==M){const C=x.image;if(!(C&&(x.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new im(i)),_.renderTarget=p.fromTexture(x,M,_.renderTarget),_.texture!==x&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),x.addEventListener("dispose",_.onTextureDispose),_.texture=x),_.version=x.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(w){let x=!1;const _=v(w);_===null?E(a,o):_&&_.isColor&&(E(_,1),x=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,x){const _=v(x);_&&_.isCubeTexture?(c===void 0&&(c=new oe(new It(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Qi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,(d!==_||u!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new an(2,2),new bi({name:"BackgroundMaterial",uniforms:Qi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,x){w.getRGB(hr,yd(i)),t.buffers.color.setClear(hr.r,hr.g,hr.b,x,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),o=x,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:m,addToRenderList:S,dispose:y}}function om(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(P,I,N,F,k){let V=!1;const B=u(P,F,N,I);r!==B&&(r=B,c(r.object)),V=f(P,F,N,k),V&&p(P,F,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(P,I,N,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function u(P,I,N,F){const k=F.wireframe===!0;let V=n[I.id];V===void 0&&(V={},n[I.id]=V);const B=P.isInstancedMesh===!0?P.id:0;let J=V[B];J===void 0&&(J={},V[B]=J);let Y=J[N.id];Y===void 0&&(Y={},J[N.id]=Y);let ee=Y[k];return ee===void 0&&(ee=h(l()),Y[k]=ee),ee}function h(P){const I=[],N=[],F=[];for(let k=0;k<t;k++)I[k]=0,N[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,I,N,F){const k=r.attributes,V=I.attributes;let B=0;const J=N.getAttributes();for(const Y in J)if(J[Y].location>=0){const pe=k[Y];let we=V[Y];if(we===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(we=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(we=P.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function p(P,I,N,F){const k={},V=I.attributes;let B=0;const J=N.getAttributes();for(const Y in J)if(J[Y].location>=0){let pe=V[Y];pe===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor));const we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),k[Y]=we,B++}r.attributes=k,r.attributesNum=B,r.index=F}function v(){const P=r.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function g(P){m(P,0)}function m(P,I){const N=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;N[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),k[P]!==I&&(i.vertexAttribDivisor(P,I),k[P]=I)}function S(){const P=r.newAttributes,I=r.enabledAttributes;for(let N=0,F=I.length;N<F;N++)I[N]!==P[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function E(P,I,N,F,k,V,B){B===!0?i.vertexAttribIPointer(P,I,N,k,V):i.vertexAttribPointer(P,I,N,F,k,V)}function y(P,I,N,F){v();const k=F.attributes,V=N.getAttributes(),B=I.defaultAttributeValues;for(const J in V){const Y=V[J];if(Y.location>=0){let ee=k[J];if(ee===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){const pe=ee.normalized,we=ee.itemSize,qe=e.get(ee);if(qe===void 0)continue;const q=qe.buffer,ve=qe.type,Ne=qe.bytesPerElement,Ve=ve===i.INT||ve===i.UNSIGNED_INT||ee.gpuType===wo;if(ee.isInterleavedBufferAttribute){const Se=ee.data,ne=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,le=ee.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let De=0;De<Y.locationSize;De++)m(Y.location+De,Se.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let De=0;De<Y.locationSize;De++)g(Y.location+De);i.bindBuffer(i.ARRAY_BUFFER,q);for(let De=0;De<Y.locationSize;De++)E(Y.location+De,we/Y.locationSize,ve,pe,ne*Ne,(le+we/Y.locationSize*De)*Ne,Ve)}else{if(ee.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)m(Y.location+Se,ee.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Se=0;Se<Y.locationSize;Se++)g(Y.location+Se);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Se=0;Se<Y.locationSize;Se++)E(Y.location+Se,we/Y.locationSize,ve,pe,we*Ne,we/Y.locationSize*Se*Ne,Ve)}}else if(B!==void 0){const pe=B[J];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(Y.location,pe);break;case 3:i.vertexAttrib3fv(Y.location,pe);break;case 4:i.vertexAttrib4fv(Y.location,pe);break;default:i.vertexAttrib1fv(Y.location,pe)}}}}S()}function w(){C();for(const P in n){const I=n[P];for(const N in I){const F=I[N];for(const k in F){const V=F[k];for(const B in V)d(V[B].object),delete V[B];delete F[k]}}delete n[P]}}function x(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const N in I){const F=I[N];for(const k in F){const V=F[k];for(const B in V)d(V[B].object),delete V[B];delete F[k]}}delete n[P.id]}function _(P){for(const I in n){const N=n[I];for(const F in N){const k=N[F];if(k[P.id]===void 0)continue;const V=k[P.id];for(const B in V)d(V[B].object),delete V[B];delete k[P.id]}}}function M(P){for(const I in n){const N=n[I],F=P.isInstancedMesh===!0?P.id:0,k=N[F];if(k!==void 0){for(const V in k){const B=k[V];for(const J in B)d(B[J].object),delete B[J];delete k[V]}delete N[F],Object.keys(N).length===0&&delete n[I]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function lm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==hn&&_!==mn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:x}}function dm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ri,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?d(null):c();else{const S=r?0:n,E=S*4;let y=m.clippingState||null;l.value=y,y=d(p,h,E,f);for(let w=0;w!==E;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,y=f;E!==v;++E,y+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const nc=256,um=3,hm=20,Pd=256,Ld=16,fm=3,pm=new D,mm=new nt;class Ns{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=pm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(mm));const g=new Yo(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nc,Ir(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===Mi?this._setSize(e.image.length===0?nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ur(e,!1,!1),n=Math.log2(e)-um;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ur(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gm(),this._integrationMaterial=_m());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ld);for(let a=0;a<=n;a++){const o=Ns.lodToRoughness(a,n);if(a>n-fm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function gm(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function _m(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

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
	`)}function xm(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hm}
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
	`)}function vm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===vr||f===Sr)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new qo(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,p=f===vr||f===Sr,v=f===ci||f===Mi;if(p||v){let g=t.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Ns(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const S=h.image;return p&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Ns(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,f){return f===vr?h.mapping=ci:f===Sr&&(h.mapping=Mi),h}function l(h){let f=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){const f=h.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Sm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(p){const v=p.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function u(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const S=v!==null?v.count:g.count-1,E=g.count>=65535?ad:rd,y=new E(Math.ceil(S/3)*6,1),w=y.array;if(v!==null){const _=v.array;m=v.version;for(let M=0,C=0;M<S;M+=3){const A=_[M+0],P=_[M+1],I=_[M+2];w[C++]=A,w[C++]=P,w[C++]=P,w[C++]=I,w[C++]=I,w[C++]=A}}else{m=g.version;for(let _=0,M=0;_<S;_+=3){const C=_+0,A=_+1,P=_+2;w[M++]=C,w[M++]=A,w[M++]=A,w[M++]=P,w[M++]=P,w[M++]=C}}y.version=m;const x=r.get(p);x&&e.remove(x),r.set(p,y)}function h(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function ym(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*a,f),t.update(h,n,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Em(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){const n=new WeakMap,s=new Tt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let y=o.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const x=new Float32Array(y*w*4*u),_=new nd(x,y,w,u);_.type=mn,_.needsUpdate=!0;const M=E*4;for(let A=0;A<u;A++){const P=g[A],I=m[A],N=S[A],F=y*w*4*A;for(let k=0;k<P.count;k++){const V=k*M;f===!0&&(s.fromBufferAttribute(P,k),x[F+V+0]=s.x,x[F+V+1]=s.y,x[F+V+2]=s.z,x[F+V+3]=0),p===!0&&(s.fromBufferAttribute(I,k),x[F+V+4]=s.x,x[F+V+5]=s.y,x[F+V+6]=s.z,x[F+V+7]=0),v===!0&&(s.fromBufferAttribute(N,k),x[F+V+8]=s.x,x[F+V+9]=s.y,x[F+V+10]=s.z,x[F+V+11]=N.itemSize===4?s.w:1)}}h={count:u,texture:_,size:new _e(y,w)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Tm(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Am={[Fc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function wm(i,e,t,n,s,r){const a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new rn;d.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new mt([0,2,0,0,2,0],2));const u=new rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new oe(d,u),f=new Ad(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,S=null,E=[],y=!1,w=performance.now();this.setSize=function(x,_){a.setSize(x,_),o!==null&&o.setSize(x,_),l!==null&&l.setSize(x,_);for(let M=0;M<E.length;M++){const C=E[M];C.setSize&&C.setSize(x,_)}},this.setEffects=function(x){E=x,y=E.length>0&&E[0].isRenderPass===!0;const _=a.width,M=a.height;E.length>0&&o===null&&(o=new Un(_,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(_,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ji(_,M),r===!0&&(c.format=Xn,c.type=Ki)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){const P=E[A];P.setSize&&P.setSize(_,M),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(x,_){if(g||x.toneMapping===$n&&E.length===0)return!1;if(S=_,_!==null){const M=_.width,C=_.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return y===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(x){x.toneMapping=m,g=!0;const _=performance.now(),M=(_-w)/1e3;w=_;let C=a,A=o;for(let P=0;P<E.length;P++){const I=E[P];I.enabled!==!1&&(I.render(x,A,C,M),I.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==x.outputColorSpace||v!==x.toneMapping){p=x.outputColorSpace,v=x.toneMapping,u.defines={},ht.getTransfer(p)===vt&&(u.defines.SRGB_TRANSFER="");const P=Am[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,x.setRenderTarget(S),x.render(h,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Id=new Vt,Dd=new Ji(1,1),Nd=new dd(1),Ud=new nd,Od=new rh,Fd=new cd,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function ns(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ic[s];if(r===void 0&&(r=new Float32Array(s),ic[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hr(i,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Im(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;oc.set(n),i.uniformMatrix2fv(this.addr,!1,oc),kt(t,n)}}function Dm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),kt(t,n)}}function Nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),kt(t,n)}}function Um(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function km(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Gr(i){return i.version===0&&(i.compareFunction=Qc,i.needsUpdate=!0),i}function Vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gr(Dd):r=Id,t.setTexture2D(e||r,s)}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Od,s)}function Xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gr(Nd):r=Fd,t.setTextureCube(e||r,s)}function Ym(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ud,s)}function qm(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Im;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return zm;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}function $m(i,e){i.uniform1fv(this.addr,e)}function Km(i,e){const t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Jm(i,e){const t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){const t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Qm(i,e){const t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jm(i,e){const t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eg(i,e){const t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tg(i,e){i.uniform1iv(this.addr,e)}function ng(i,e){i.uniform2iv(this.addr,e)}function ig(i,e){i.uniform3iv(this.addr,e)}function sg(i,e){i.uniform4iv(this.addr,e)}function rg(i,e){i.uniform1uiv(this.addr,e)}function ag(i,e){i.uniform2uiv(this.addr,e)}function og(i,e){i.uniform3uiv(this.addr,e)}function lg(i,e){i.uniform4uiv(this.addr,e)}function cg(i,e,t){const n=this.cache,s=e.length,r=Hr(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gr(Dd):a=Id;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dg(i,e,t){const n=this.cache,s=e.length,r=Hr(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Od,r[a])}function ug(i,e,t){const n=this.cache,s=e.length,r=Hr(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gr(Nd):a=Fd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function hg(i,e,t){const n=this.cache,s=e.length,r=Hr(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ud,r[a])}function fg(i){switch(i){case 5126:return $m;case 35664:return Km;case 35665:return Jm;case 35666:return Zm;case 35674:return Qm;case 35675:return jm;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return hg}}class pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qm(t.type)}}class mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}}class gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function lc(i,e){i.seq.push(e),i.map[e.id]=e}function _g(i,e,t){const n=i.name,s=n.length;for(ya.lastIndex=0;;){const r=ya.exec(n),a=ya.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lc(t,c===void 0?new pg(o,i,e):new mg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gg(o),lc(t,u)),t=u}}}class Tr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_g(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function cc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const xg=37297;let vg=0;function Sg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const dc=new tt;function Mg(i){ht._getMatrix(dc,ht.workingColorSpace,i);const e=`mat3( ${dc.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sg(i.getShaderSource(e),o)}else return r}function yg(i,e){const t=Mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Eg={[Fc]:"Linear",[Bc]:"Reinhard",[kc]:"Cineon",[Ao]:"ACESFilmic",[Hc]:"AgX",[Gc]:"Neutral",[zc]:"Custom"};function bg(i,e){const t=Eg[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fr=new D;function Tg(){ht.getLuminanceCoefficients(fr);const i=fr.x.toFixed(4),e=fr.y.toFixed(4),t=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function wg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gs(i){return i!==""}function hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(i){return i.replace(Cg,Pg)}function Pg(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mo(t)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(i){return i.replace(Lg,Ig)}function Ig(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Dg={[xr]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function Ng(i){return Dg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ug={[Mi]:"ENVMAP_MODE_REFRACTION"};function Og(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fg={[To]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function kg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ng(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Og(t),u=Bg(t),h=Ag(t),f=wg(r),p=s.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gs).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gs).join(`
`),g.length>0&&(g+=`
`)):(v=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),g=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?at.tonemapping_pars_fragment:"",t.toneMapping!==$n?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gs).join(`
`)),a=Mo(a),a=hc(a,t),a=fc(a,t),o=Mo(o),o=hc(o,t),o=fc(o,t),a=pc(a),o=pc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+v+a,E=m+g+o,y=cc(s,s.VERTEX_SHADER,S),w=cc(s,s.FRAGMENT_SHADER,E);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(A){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",F=P.trim(),k=I.trim(),V=N.trim();let B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{const Y=uc(s,y,"vertex"),ee=uc(s,w,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+Y+`
`+ee)}else F!==""?Ze("WebGLProgram: Program Info Log:",F):(k===""||V==="")&&(J=!1);J&&(A.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(w),_=new Tr(s,p),M=Rg(s,p)}let _;this.getUniforms=function(){return _===void 0&&x(this),_};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,xg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}let zg=0;class Hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Gg(e),t.set(e,n)),n}}class Gg{constructor(e){this.id=zg++,this.code=e,this.usedTimes=0}}function Vg(i){return i===yi||i===wr||i===Rr}function Wg(i,e,t,n,s,r){const a=new Fo,o=new Hg,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,C,A,P,I){const N=A.fog,F=P.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||k,V),J=h[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=ee!==void 0?ee.length:0;let we=0;F.morphAttributes.position!==void 0&&(we=1),F.morphAttributes.normal!==void 0&&(we=2),F.morphAttributes.color!==void 0&&(we=3);let qe,q,ve,Ne;if(J){const Ae=Dn[J];qe=Ae.vertexShader,q=Ae.fragmentShader}else{qe=_.vertexShader,q=_.fragmentShader;const Ae=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,Ae,rt),ve=Ae.id,Ne=rt.id}const Ve=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ne=P.isInstancedMesh===!0,le=P.isBatchedMesh===!0,De=!!_.map,We=!!_.matcap,$e=!!B,$=$e&&B.isPMREMTexture===!0,de=!!_.aoMap,ce=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,W=!!_.normalMap,te=!!_.displacementMap,ue=!!_.emissiveMap,Oe=!!_.metalnessMap,Ce=!!_.roughnessMap,Ue=_.anisotropy>0,U=_.clearcoat>0,Rt=_.diffuseRoughness>0,ot=_.dispersion>0,xt=_.retroreflectivity>0,me=_.iridescence>0,Ct=_.sheen>0,Ye=_.transmission>0,Qe=Ue&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,b=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,se=Rt&&!!_.diffuseRoughnessMap,j=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,Me=Ct&&!!_.sheenColorMap,Z=Ct&&!!_.sheenRoughnessMap,Q=!!_.specularMap,xe=!!_.specularColorMap,Fe=!!_.specularIntensityMap,L=Ye&&!!_.transmissionMap,K=Ye&&!!_.thicknessMap,re=!!_.gradientMap,fe=!!_.alphaMap,be=_.alphaTest>0,Te=!!_.alphaHash,Ke=!!_.extensions;let ae=$n;_.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ae=i.toneMapping);const it=$?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:q,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:le,batchingColor:le&&P._colorsTexture!==null,instancing:ne,instancingColor:ne&&P.instanceColor!==null,instancingMorph:ne&&P.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:We,envMap:$e,envMapMode:$e&&B.mapping,envMapPMREM:$,envMapMaxLod:$?it.length-1:null,envMapSize:$?it[0].width:null,aoMap:de,lightMap:ce,bumpMap:he,normalMap:W,displacementMap:te,emissiveMap:ue,normalMapObjectSpace:W&&_.normalMapType===wu,normalMapTangentSpace:W&&_.normalMapType===Cr,packedNormalMap:W&&_.normalMapType===Cr&&Vg(_.normalMap.format),metalnessMap:Oe,roughnessMap:Ce,anisotropy:Ue,anisotropyMap:Qe,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Rt,diffuseRoughnessMap:se,dispersion:ot,retroreflection:xt,iridescence:me,iridescenceMap:j,iridescenceThicknessMap:ge,sheen:Ct,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:xe,specularIntensityMap:Fe,transmission:Ye,transmissionMap:L,thicknessMap:K,gradientMap:re,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:Te,combine:_.combine,mapUv:De&&f(_.map.channel),aoMapUv:de&&f(_.aoMap.channel),lightMapUv:ce&&f(_.lightMap.channel),bumpMapUv:he&&f(_.bumpMap.channel),normalMapUv:W&&f(_.normalMap.channel),displacementMapUv:te&&f(_.displacementMap.channel),emissiveMapUv:ue&&f(_.emissiveMap.channel),metalnessMapUv:Oe&&f(_.metalnessMap.channel),roughnessMapUv:Ce&&f(_.roughnessMap.channel),anisotropyMapUv:Qe&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:xe&&f(_.specularColorMap.channel),specularIntensityMapUv:Fe&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(W||Ue),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(De||fe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&W===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:we,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bt,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){const M=h[_.type];let C;if(M){const A=Dn[M];C=tf.clone(A.uniforms)}else C=_.uniforms;return C}function E(_,M){let C=d.get(M);return C!==void 0?++C.usedTimes:(C=new kg(i,M,_,s),c.push(C),d.set(M,C)),C}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function x(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:S,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:x}}function Xg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _c(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,g,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=p,S.materialVariant=a(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=g,S.group=m),e++,S}function l(h,f,p,v,g,m,S){S.reversedDepth===!0&&(g=-g);const E=o(h,f,p,v,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(h,f,p,v,g,m){const S=o(h,f,p,v,g,m);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function d(h,f){t.length>1&&t.sort(h||Yg),n.length>1&&n.sort(f||gc),s.length>1&&s.sort(f||gc)}function u(){for(let h=e,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new _c,i.set(n,[a])):s>=r.length?(a=new _c,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new nt};break;case"SpotLight":t={position:new D,direction:new D,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jg=0;function Zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qg(i){const e=new $g,t=Kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new St,a=new St;function o(c){let d=0,u=0,h=0,f=0,p=0,v=0,g=0,m=0,S=0,E=0,y=0,w=0,x=0,_=0,M=0,C=0;c.sort(Zg);for(let P=0,I=c.length;P<I;P++){const N=c[P],F=N.color,k=N.intensity,V=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===yi?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=F.r*k,u+=F.g*k,h+=F.b*k;else if(N.isSunLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=B;const pe=Y.getViewportCount();for(let we=0;we<pe;we++)n.sunShadowMatrix[v+we]=Y.getMatrix(we),n.sunShadowCascade[v+we]=Y._cascadeData[we];v+=pe,p++}n.sun[f]=J,f++}else if(N.isDirectionalLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=N.shadow.matrix,w++}n.directional[g]=J,g++}else if(N.isSpotLight){const J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(F).multiplyScalar(k),J.distance=V,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[S]=J;const Y=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,Y.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[S]=Y.matrix,N.castShadow){const ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=B,_++}S++}else if(N.isRectAreaLight){const J=e.get(N);J.color.copy(F).multiplyScalar(k),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=J,E++}else if(N.isPointLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){const Y=N.shadow,ee=t.get(N);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=N.shadow.matrix,x++}n.point[m]=J,m++}else if(N.isHemisphereLight){const J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(k),J.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[y]=J,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==S||A.rectAreaLength!==E||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=S,A.rectAreaLength=E,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=M,n.version=Jg++)}function l(c,d){let u=0,h=0,f=0,p=0,v=0,g=0;const m=d.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){const y=c[S];if(y.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(y.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function xc(i){const e=new Qg(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xc(i),e.set(s,[o])):r>=a.length?(o=new xc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,n_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],i_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],vc=new St,ds=new D,Ea=new D;function s_(i,e,t){let n=new Cs;const s=new _e,r=new _e,a=new Tt,o=new of,l=new lf,c={},d=t.maxTextureSize,u={[Si]:nn,[nn]:Si,[bt]:bt},h=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const p=new rn;p.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let m=this.type;this.render=function(x,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===Nc&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(qi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=m!==this.type;N&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=x.length;F<k;F++){const V=x[F],B=V.shadow;if(B===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ps){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Un(s.x,s.y,{format:yi,type:Fn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ji(s.x,s.y,mn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt}else V.isPointLight?(B.map=new qo(s.x),B.map.depthTexture=new dd(s.x,On)):(B.map=new Un(s.x,s.y),B.map.depthTexture=new Ji(s.x,s.y,On)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Zn,this.type===xr?(B.map.depthTexture.compareFunction=Y?Zc:Jc,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);const pe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let we=0;we<ee;we++){const qe=B.getCamera(we);if(V.isPointLight){const q=B.camera,ve=B.matrix,Ne=V.distance||q.far;Ne!==q.far&&(q.far=Ne,q.updateProjectionMatrix()),ds.setFromMatrixPosition(V.matrixWorld),q.position.copy(ds),Ea.copy(q.position),Ea.add(n_[we]),q.up.copy(i_[we]),q.lookAt(Ea),q.updateMatrixWorld(),ve.makeTranslation(-ds.x,-ds.y,-ds.z),vc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vc,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,we),i.clear();else{we===0&&(i.setRenderTarget(B.map),i.clear());const q=B.getViewport(we);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}n=B.getFrustum(we),y(_,M,qe,V,pe,this.type)}B.isPointLightShadow!==!0&&this.type===ps&&S(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,P)};function S(x,_){const M=e.update(v);h.defines.VSM_SAMPLES!==x.blurSamples&&(h.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new Un(s.x,s.y,{format:yi,type:Fn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),h.uniforms.shadow_pass.value=x.map.depthTexture,h.uniforms.resolution.value.set(x.map.width,x.map.height),h.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(_,null,M,f,v,null)}function E(x,_,M,C){let A=null;const P=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=A.uuid,N=_.uuid;let F=c[I];F===void 0&&(F={},c[I]=F);let k=F[N];k===void 0&&(k=A.clone(),F[N]=k,_.addEventListener("dispose",w)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,C===ps?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=M}return A}function y(x,_,M,C,A,P){if(x.visible===!1)return;if(x.layers.test(A)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===ps)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);const F=e.update(x),k=x.material;if(Array.isArray(k)){const V=F.groups;for(let B=0,J=V.length;B<J;B++){const Y=V[B],ee=k[Y.materialIndex];if(ee&&ee.visible){const pe=E(x,ee,C,P);x.onBeforeShadow(i,x,_,M,F,pe,Y),i.renderBufferDirect(M,null,F,pe,x,Y),x.onAfterShadow(i,x,_,M,F,pe,Y)}}}else if(k.visible){const V=E(x,k,C,P);x.onBeforeShadow(i,x,_,M,F,V,null),i.renderBufferDirect(M,null,F,V,x,null),x.onAfterShadow(i,x,_,M,F,V,null)}}const N=x.children;for(let F=0,k=N.length;F<k;F++)y(N[F],_,M,C,A,P)}function w(x){x.target.removeEventListener("dispose",w);for(const M in c){const C=c[M],A=x.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function r_(i,e){function t(){let L=!1;const K=new Tt;let re=null;const fe=new Tt(0,0,0,0);return{setMask:function(be){re!==be&&!L&&(i.colorMask(be,be,be,be),re=be)},setLocked:function(be){L=be},setClear:function(be,Te,Ke,ae,it){it===!0&&(be*=ae,Te*=ae,Ke*=ae),K.set(be,Te,Ke,ae),fe.equals(K)===!1&&(i.clearColor(be,Te,Ke,ae),fe.copy(K))},reset:function(){L=!1,re=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,re=null,fe=null,be=null;return{setReversed:function(Te){if(K!==Te){const Ke=e.get("EXT_clip_control");Te?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),K=Te;const ae=be;be=null,this.setClear(ae)}},getReversed:function(){return K},setTest:function(Te){Te?Se(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Te){re!==Te&&!L&&(i.depthMask(Te),re=Te)},setFunc:function(Te){if(K&&(Te=Bu[Te]),fe!==Te){switch(Te){case Pa:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Te}},setLocked:function(Te){L=Te},setClear:function(Te){be!==Te&&(be=Te,K&&(Te=1-Te),i.clearDepth(Te))},reset:function(){L=!1,re=null,fe=null,be=null,K=!1}}}function s(){let L=!1,K=null,re=null,fe=null,be=null,Te=null,Ke=null,ae=null,it=null;return{setTest:function(Ge){L||(Ge?Se(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ge){K!==Ge&&!L&&(i.stencilMask(Ge),K=Ge)},setFunc:function(Ge,Ae,rt){(re!==Ge||fe!==Ae||be!==rt)&&(i.stencilFunc(Ge,Ae,rt),re=Ge,fe=Ae,be=rt)},setOp:function(Ge,Ae,rt){(Te!==Ge||Ke!==Ae||ae!==rt)&&(i.stencilOp(Ge,Ae,rt),Te=Ge,Ke=Ae,ae=rt)},setLocked:function(Ge){L=Ge},setClear:function(Ge){it!==Ge&&(i.clearStencil(Ge),it=Ge)},reset:function(){L=!1,K=null,re=null,fe=null,be=null,Te=null,Ke=null,ae=null,it=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},u={},h={},f=new WeakMap,p=[],v=null,g=!1,m=null,S=null,E=null,y=null,w=null,x=null,_=null,M=new nt(0,0,0),C=0,A=!1,P=null,I=null,N=null,F=null,k=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=J>=2);let ee=null,pe={};const we=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),q=new Tt().fromArray(we),ve=new Tt().fromArray(qe);function Ne(L,K,re,fe){const be=new Uint8Array(4),Te=i.createTexture();i.bindTexture(L,Te),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<re;Ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(K+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Te}const Ve={};Ve[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(bs),W(!1),te(ll),Se(i.CULL_FACE),ce(qi);function Se(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function ne(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function le(L,K){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[L]===K?!1:(i.bindFramebuffer(L,K),h[L]=K,!0)}function De(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function We(L,K){let re=p,fe=!1;if(L){re=f.get(K),re===void 0&&(re=[],f.set(K,re));const be=L.textures;if(re.length!==be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ke=be.length;Te<Ke;Te++)re[Te]=i.COLOR_ATTACHMENT0+Te;re.length=be.length,fe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,fe=!0);fe&&i.drawBuffers(re)}function $e(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const $={[Vi]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[ou]:i.FUNC_REVERSE_SUBTRACT};$[lu]=i.MIN,$[cu]=i.MAX;const de={[du]:i.ZERO,[uu]:i.ONE,[hu]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(L,K,re,fe,be,Te,Ke,ae,it,Ge){if(L===qi){g===!0&&(ne(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),L!==ru){if(L!==m||Ge!==A){if((S!==Vi||w!==Vi)&&(i.blendEquation(i.FUNC_ADD),S=Vi,w=Vi),Ge)switch(L){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",L);break}else switch(L){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",L);break}E=null,y=null,x=null,_=null,M.set(0,0,0),C=0,m=L,A=Ge}return}be=be||K,Te=Te||re,Ke=Ke||fe,(K!==S||be!==w)&&(i.blendEquationSeparate($[K],$[be]),S=K,w=be),(re!==E||fe!==y||Te!==x||Ke!==_)&&(i.blendFuncSeparate(de[re],de[fe],de[Te],de[Ke]),E=re,y=fe,x=Te,_=Ke),(ae.equals(M)===!1||it!==C)&&(i.blendColor(ae.r,ae.g,ae.b,it),M.copy(ae),C=it),m=L,A=!1}function he(L,K){L.side===bt?ne(i.CULL_FACE):Se(i.CULL_FACE);let re=L.side===nn;K&&(re=!re),W(re),L.blending===_s&&L.transparent===!1?ce(qi):ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function te(L){L!==iu?(Se(i.CULL_FACE),L!==I&&(L===ll?i.cullFace(i.BACK):L===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),I=L}function ue(L){L!==N&&(B&&i.lineWidth(L),N=L)}function Oe(L,K,re){L?(Se(i.POLYGON_OFFSET_FILL),(F!==K||k!==re)&&(F=K,k=re,a.getReversed()&&(K=-K,re=-re),i.polygonOffset(K,re))):ne(i.POLYGON_OFFSET_FILL)}function Ce(L){L?Se(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Ue(L){L===void 0&&(L=i.TEXTURE0+V-1),ee!==L&&(i.activeTexture(L),ee=L)}function U(L,K,re){re===void 0&&(ee===null?re=i.TEXTURE0+V-1:re=ee);let fe=pe[re];fe===void 0&&(fe={type:void 0,texture:void 0},pe[re]=fe),(fe.type!==L||fe.texture!==K)&&(ee!==re&&(i.activeTexture(re),ee=re),i.bindTexture(L,K||Ve[L]),fe.type=L,fe.texture=K)}function Rt(){const L=pe[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function me(){try{i.texSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function j(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ge(L,K){u[L]!==K&&(i.pixelStorei(L,K),u[L]=K)}function Me(L){q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function Z(L){ve.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function Q(L,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let fe=re.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,fe,fe),re.set(L,fe))}function xe(L,K,re){const be=c.get(K).get(L);l[be]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,re),l[be]=re)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},ee=null,pe={},h={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,S=null,E=null,y=null,w=null,x=null,_=null,M=new nt(0,0,0),C=0,A=!1,P=null,I=null,N=null,F=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:ne,bindFramebuffer:le,getBoundFramebuffer:De,drawBuffers:We,useProgram:$e,setBlending:ce,setMaterial:he,setFlipSided:W,setCullFace:te,setLineWidth:ue,setPolygonOffset:Oe,setScissorTest:Ce,activeTexture:Ue,bindTexture:U,unbindTexture:Rt,compressedTexImage2D:ot,compressedTexImage3D:xt,texImage2D:z,texImage3D:se,pixelStorei:ge,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:xe,texStorage2D:R,texStorage3D:b,texSubImage2D:me,texSubImage3D:Ct,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Qe,scissor:Me,viewport:Z,reset:Fe}}function a_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,d=new WeakMap,u=new Set;let h;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return g?new OffscreenCanvas(R,b):ws("canvas")}function S(R,b,z){let se=1;const j=Qe(R);if((j.width>z||j.height>z)&&(se=z/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ge=Math.floor(se*j.width),Me=Math.floor(se*j.height);h===void 0&&(h=m(ge,Me));const Z=b?m(ge,Me):h;return Z.width=ge,Z.height=Me,Z.getContext("2d").drawImage(R,0,0,ge,Me),Ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ge+"x"+Me+")."),Z}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,b,z,se,j,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;se&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&Me&&(Z=Me.R16_EXT),z===i.SHORT&&Me&&(Z=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),b===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&Me&&(Z=Me.RG16_EXT),z===i.SHORT&&Me&&(Z=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGB16_EXT),z===i.SHORT&&Me&&(Z=Me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){const Q=ge?Lr:ht.getTransfer(j);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=Q===vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGBA16_EXT),z===i.SHORT&&Me&&(Z=Me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,b){let z;return R?b===null||b===On||b===Ki?z=i.DEPTH24_STENCIL8:b===mn?z=i.DEPTH32F_STENCIL8:b===Ts&&(z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===On||b===Ki?z=i.DEPTH_COMPONENT24:b===mn?z=i.DEPTH_COMPONENT32F:b===Ts&&(z=i.DEPTH_COMPONENT16),z}function M(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Lt&&R.minFilter!==Xt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){const b=new WeakRef(R);n.get(R).__ref=b,p.add(b),v.register(R,b,b)}function A(R){const b=n.get(R).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function P(R){N(R.target)}function I(R){F(R.target)}function N(R){R.removeEventListener("dispose",P),A(R),V(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",I),A(R),J(R)}function k(){for(const R of p){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):N(b))}p.clear(),u.clear()}function V(R){const b=n.get(R);if(b.__webglInit===void 0)return;const z=R.source,se=f.get(z);if(se){const j=se[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(se).length===0&&f.delete(z)}n.remove(R)}function B(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const z=R.source,se=f.get(z);delete se[b.__cacheKey],a.memory.textures--}function J(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&N(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ge=0;ge<b.__webglFramebuffer[j].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[j][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const se=R.textures;for(let j=0,ge=se.length;j<ge;j++){const Me=n.get(se[j]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(se[j])}n.remove(R)}let Y=0;function ee(){Y=0}function pe(){return Y}function we(R){Y=R}function qe(){const R=Y;return R>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ve(R,b){const z=n.get(R);if(R.isVideoTexture&&Ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const se=R.image;if(se===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function Ne(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ce(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Ve(R,b){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ce(z,R,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function Se(R,b){const z=n.get(R);if(R.version>0&&z.__version!==R.version){he(z,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const ne={[Fa]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},le={[Lt]:i.NEAREST,[Yr]:i.NEAREST_MIPMAP_NEAREST,[hl]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Tu]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},De={[Cu]:i.NEVER,[Qc]:i.ALWAYS,[Pu]:i.LESS,[Jc]:i.LEQUAL,[Lu]:i.EQUAL,[Zc]:i.GEQUAL,[Iu]:i.GREATER,[Du]:i.NOTEQUAL};function We(R,b){let z=b.magFilter,se=b.minFilter;if(b.type===mn&&b.format!==Zn&&b.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((z!==Lt||se!==Lt&&se!==Yr)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Lt,se=se!==Lt&&se!==Xt&&b.mipmaps.length>0?Yr:Lt),i.texParameteri(R,i.TEXTURE_WRAP_S,ne[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ne[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ne[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[se]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,De[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Lt||b.minFilter!==hl&&b.minFilter!==Jn||b.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $e(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",P),C(b));const se=b.source;let j=f.get(se);j===void 0&&(j={},f.set(se,j));const ge=q(b);if(ge!==R.__cacheKey){j[ge]===void 0&&(j[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ge].usedTimes++;const Me=j[R.__cacheKey];Me!==void 0&&(j[R.__cacheKey].usedTimes--,Me.usedTimes===0&&B(b)),R.__cacheKey=ge,R.__webglTexture=j[ge].texture}return z}function $(R,b,z){return Math.floor(Math.floor(R/z)/b)}function de(R,b,z,se){const ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,se,b.data);else{ge.sort((Fe,L)=>Fe.start-L.start);let Me=0;for(let Fe=1;Fe<ge.length;Fe++){const L=ge[Me],K=ge[Fe],re=L.start+L.count,fe=$(K.start,b.width,4),be=$(L.start,b.width,4);K.start<=re+1&&fe===be&&$(K.start+K.count-1,b.width,4)===fe?L.count=Math.max(L.count,K.start+K.count-L.start):(++Me,ge[Me]=K)}ge.length=Me+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Fe=0,L=ge.length;Fe<L;Fe++){const K=ge[Fe],re=Math.floor(K.start/4),fe=Math.ceil(K.count/4),be=re%b.width,Te=Math.floor(re/b.width),Ke=fe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,be,Te,Ke,ae,z,se,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ce(R,b,z){let se=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=i.TEXTURE_3D);const j=$e(R,b),ge=b.source;t.bindTexture(se,R.__webglTexture,i.TEXTURE0+z);const Me=n.get(ge);if(ge.version!==Me.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ae=ht.getPrimaries(ht.workingColorSpace),it=b.colorSpace===ai?null:ht.getPrimaries(b.colorSpace),Ge=b.colorSpace===ai||ae===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=S(b.image,!1,s.maxTextureSize);Q=Ye(b,Q);const xe=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type);let L=x(b.internalFormat,xe,Fe,b.normalized,b.colorSpace,b.isVideoTexture);We(se,b);let K;const re=b.mipmaps,fe=b.isVideoTexture!==!0,be=Me.__version===void 0||j===!0,Te=ge.dataReady,Ke=M(b,Q);if(b.isDepthTexture)L=_(b.format===Xn,b.type),be&&(fe?t.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,xe,Fe,null));else if(b.isDataTexture)if(re.length>0){fe&&be&&t.texStorage2D(i.TEXTURE_2D,Ke,L,re[0].width,re[0].height);for(let ae=0,it=re.length;ae<it;ae++)K=re[ae],fe?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,xe,Fe,K.data):t.texImage2D(i.TEXTURE_2D,ae,L,K.width,K.height,0,xe,Fe,K.data);b.generateMipmaps=!1}else fe?(be&&t.texStorage2D(i.TEXTURE_2D,Ke,L,Q.width,Q.height),Te&&de(b,Q,xe,Fe)):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,xe,Fe,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,L,re[0].width,re[0].height,Q.depth);for(let ae=0,it=re.length;ae<it;ae++)if(K=re[ae],b.format!==Nn)if(xe!==null)if(fe){if(Te)if(b.layerUpdates.size>0){const Ge=Ql(K.width,K.height,b.format,b.type);for(const Ae of b.layerUpdates){const rt=K.data.subarray(Ae*Ge/K.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ae,K.width,K.height,1,xe,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Q.depth,xe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,L,K.width,K.height,Q.depth,0,K.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Q.depth,xe,Fe,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,L,K.width,K.height,Q.depth,0,xe,Fe,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&be&&t.texStorage2D(i.TEXTURE_2D,Ke,L,re[0].width,re[0].height);for(let ae=0,it=re.length;ae<it;ae++)K=re[ae],b.format!==Nn?xe!==null?fe?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,xe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,L,K.width,K.height,0,K.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,K.width,K.height,xe,Fe,K.data):t.texImage2D(i.TEXTURE_2D,ae,L,K.width,K.height,0,xe,Fe,K.data)}else if(b.isDataArrayTexture)if(fe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,L,Q.width,Q.height,Q.depth),Te)if(b.layerUpdates.size>0){const ae=Ql(Q.width,Q.height,b.format,b.type);for(const it of b.layerUpdates){const Ge=Q.data.subarray(it*ae/Q.data.BYTES_PER_ELEMENT,(it+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Q.width,Q.height,1,xe,Fe,Ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xe,Fe,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,xe,Fe,Q.data);else if(b.isData3DTexture)fe?(be&&t.texStorage3D(i.TEXTURE_3D,Ke,L,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xe,Fe,Q.data)):t.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,xe,Fe,Q.data);else if(b.isFramebufferTexture){if(be)if(fe)t.texStorage2D(i.TEXTURE_2D,Ke,L,Q.width,Q.height);else{let ae=Q.width,it=Q.height;for(let Ge=0;Ge<Ke;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,L,ae,it,0,xe,Fe,null),ae>>=1,it>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ae){ae.appendChild(Q),u.add(b),ae.onpaint=rt=>{const Dt=rt.changedElements;for(const _n of u)Dt.includes(_n.image)&&(_n.needsUpdate=!0)},ae.requestPaint();return}let it;try{it=ae.getElementImageDefaultSize(Q)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ae.requestPaint();return}const Ge=Math.ceil(it.width),Ae=Math.ceil(it.height);if(Ge===0||Ae===0)return;(be||R.__width!==Ge||R.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ge,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(fe&&be){const ae=Qe(re[0]);t.texStorage2D(i.TEXTURE_2D,Ke,L,ae.width,ae.height)}for(let ae=0,it=re.length;ae<it;ae++)K=re[ae],fe?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe,Fe,K):t.texImage2D(i.TEXTURE_2D,ae,L,xe,Fe,K);b.generateMipmaps=!1}else if(fe){if(be){const ae=Qe(Q);t.texStorage2D(i.TEXTURE_2D,Ke,L,ae.width,ae.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Fe,Q)}else t.texImage2D(i.TEXTURE_2D,0,L,xe,Fe,Q);E(b)&&b.mipmapsAutoUpdate===!0&&y(se),Me.__version=ge.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function he(R,b,z){if(b.image.length!==6)return;const se=$e(R,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);const ge=n.get(j);if(j.version!==ge.__version||se===!0){t.activeTexture(i.TEXTURE0+z);const Me=ht.getPrimaries(ht.workingColorSpace),Z=b.colorSpace===ai?null:ht.getPrimaries(b.colorSpace),Q=b.colorSpace===ai||Me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const xe=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Fe?L[Ae]=S(b.image[Ae],!0,s.maxCubemapSize):L[Ae]=Fe?b.image[Ae].image:b.image[Ae],L[Ae]=Ye(b,L[Ae]);const K=L[0],re=r.convert(b.format,b.colorSpace),fe=r.convert(b.type);let be=x(b.internalFormat,re,fe,b.normalized,b.colorSpace);const Te=b.isVideoTexture!==!0,Ke=ge.__version===void 0||se===!0,ae=j.dataReady;let it=M(b,K);We(i.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(be=_(b.format===Xn,b.type),Ke)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,K.width,K.height,0,re,fe,null)}else if(xe){Te&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,be,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Ge=L[Ae].mipmaps;for(let rt=0;rt<Ge.length;rt++){const Dt=Ge[rt];b.format!==Nn?re!==null?Te?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,Dt.width,Dt.height,re,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,be,Dt.width,Dt.height,0,Dt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,Dt.width,Dt.height,re,fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,be,Dt.width,Dt.height,0,re,fe,Dt.data)}}}else{if(Ge=b.mipmaps,Te&&Ke){Ge.length>0&&it++;const Ae=Qe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,be,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Fe){Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,re,fe,L[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,L[Ae].width,L[Ae].height,0,re,fe,L[Ae].data);for(let rt=0;rt<Ge.length;rt++){const _n=Ge[rt].image[Ae].image;Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,_n.width,_n.height,re,fe,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,be,_n.width,_n.height,0,re,fe,_n.data)}}else{Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re,fe,L[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,re,fe,L[Ae]);for(let rt=0;rt<Ge.length;rt++){const Dt=Ge[rt];Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,re,fe,Dt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,be,re,fe,Dt.image[Ae])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function W(R,b,z,se,j,ge){const Me=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),Q=x(z.internalFormat,Me,Z,z.normalized,z.colorSpace),xe=n.get(b),Fe=n.get(z);if(Fe.__renderTarget=b,!xe.__hasExternalTextures){const L=Math.max(1,b.width>>ge),K=Math.max(1,b.height>>ge);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ge,Q,L,K,b.depth,0,Me,Z,null):t.texImage2D(j,ge,Q,L,K,0,Me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,Fe.__webglTexture,0,xt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,j,Fe.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(R,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const se=b.depthTexture,j=se&&se.isDepthTexture?se.type:null,ge=_(b.stencilBuffer,j),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),ge,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,R)}else{const se=b.textures;for(let j=0;j<se.length;j++){const ge=se[j],Me=r.convert(ge.format,ge.colorSpace),Z=r.convert(ge.type),Q=x(ge.internalFormat,Me,Z,ge.normalized,ge.colorSpace);me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),Q,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(R,b,z){const se=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(b.depthTexture);j.__renderTarget=b;const ge=se?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),se?Se(b.depthTexture,0):ve(b.depthTexture,0);const Me=j.__webglTexture,Z=xt(b),Q=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,xe=b.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zn)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,xe,Q,Me,0);else if(b.depthTexture.format===Xn)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,Q,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,xe,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(R){const b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const se=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),se){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=se}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)ue(b.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?ue(b.__webglFramebuffer[0],R,0):ue(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=i.createRenderbuffer(),te(b.__webglDepthbuffer[se],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),te(b.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,b,z){const se=n.get(R);b!==void 0&&W(se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Oe(R)}function Ue(R){const b=R.texture,z=n.get(R),se=n.get(b);R.addEventListener("dispose",I),C(R);const j=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Me=j.length>1;if(Me||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=b.version,a.memory.textures++),ge){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let Q=0;Q<b.mipmaps.length;Q++)z.__webglFramebuffer[Z][Q]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Z=0,Q=j.length;Z<Q;Z++){const xe=n.get(j[Z]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const Q=j[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const xe=r.convert(Q.format,Q.colorSpace),Fe=r.convert(Q.type),L=x(Q.internalFormat,xe,Fe,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),te(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)W(z.__webglFramebuffer[Z][Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else W(z.__webglFramebuffer[Z],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Z=0,Q=j.length;Z<Q;Z++){const xe=j[Z],Fe=n.get(xe);let L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),We(L,xe),W(z.__webglFramebuffer,R,xe,i.COLOR_ATTACHMENT0+Z,L,0),E(xe)&&y(L)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),We(Z,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)W(z.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,Z,Q);else W(z.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Z,0);E(b)?y(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Oe(R)}function U(R){const b=R.textures;for(let z=0,se=b.length;z<se;z++){const j=b[z];if(E(j)&&j.mipmapsAutoUpdate===!0){const ge=w(R),Me=n.get(j).__webglTexture;t.bindTexture(ge,Me),y(ge),t.unbindTexture()}}}const Rt=[];function ot(R){if(R.samples>0){if(me(R)===!1){const b=R.textures,z=R.width,se=R.height;let j=i.COLOR_BUFFER_BIT;const ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(R),Z=b.length>1;if(Z)for(let xe=0;xe<b.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let xe=0;xe<b.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);const Fe=n.get(b[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,z,se,0,0,z,se,j,i.NEAREST),l===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Rt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let xe=0;xe<b.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);const Fe=n.get(b[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function me(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(R){const b=a.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function Ye(R,b){const z=R.colorSpace,se=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Pr&&z!==ai&&(ht.getTransfer(z)===vt?(se!==Nn||j!==hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",z)),b}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ee,this.getTextureUnits=pe,this.setTextureUnits=we,this.setTexture2D=ve,this.setTexture2DArray=Ne,this.setTexture3D=Ve,this.setTextureCube=Se,this.rebindTextures=Ce,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=W,this.useMultisampledRTT=me,this.dispose=k}function o_(i,e){function t(n,s=ai){let r;const a=ht.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Nn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===Mr||n===yr||n===Er||n===br)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===za||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===wr||n===$a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Ja||n===Za||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===uo||n===ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===Rr||n===mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class d_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ud(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bi({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Ti{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new d_,m={},S=t.getContextAttributes();let E=null,y=null;const w=[],x=[],_=new _e;let M=null,C=null;const A=new pn;A.viewport=new Tt;const P=new pn;P.viewport=new Tt;const I=[A,P],N=new _f;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ve=w[q];return ve===void 0&&(ve=new na,w[q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(q){let ve=w[q];return ve===void 0&&(ve=new na,w[q]=ve),ve.getGripSpace()},this.getHand=function(q){let ve=w[q];return ve===void 0&&(ve=new na,w[q]=ve),ve.getHandSpace()};function V(q){const ve=x.indexOf(q.inputSource);if(ve===-1)return;const Ne=w[ve];Ne!==void 0&&(Ne.update(q.inputSource,q.frame,c||a),Ne.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let q=0;q<w.length;q++){const ve=x[q];ve!==null&&(x[q]=null,w[q].disconnect(ve))}F=null,k=null,g.reset();for(const q in m)delete m[q];if(e.setRenderTarget(E),f=null,h=null,u=null,s=null,y=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),C!==null){const q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ve=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Xn:Zn,Ve=S.stencil?Ki:On);const ne={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Un(h.textureWidth,h.textureHeight,{format:Nn,type:hn,depthTexture:new Ji(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Un(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(q){for(let ve=0;ve<q.removed.length;ve++){const Ne=q.removed[ve],Ve=x.indexOf(Ne);Ve>=0&&(x[Ve]=null,w[Ve].disconnect(Ne))}for(let ve=0;ve<q.added.length;ve++){const Ne=q.added[ve];let Ve=x.indexOf(Ne);if(Ve===-1){for(let ne=0;ne<w.length;ne++)if(ne>=x.length){x.push(Ne),Ve=ne;break}else if(x[ne]===null){x[ne]=Ne,Ve=ne;break}if(Ve===-1)break}const Se=w[Ve];Se&&Se.connect(Ne)}}function Y(q,ve){ve===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ve.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ve=q.near,Ne=q.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),N.near=P.near=A.near=ve,N.far=P.far=A.far=Ne,(F!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,k=N.far),N.layers.mask=q.layers.mask|6,A.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const Ve=q.parent,Se=N.cameras;Y(N,Ve);for(let ne=0;ne<Se.length;ne++)Y(Se[ne],Ve);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),ee(q,N,Ve)};function ee(q,ve,Ne){Ne===null?q.matrix.copy(ve.matrixWorld):(q.matrix.copy(Ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(ve.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ve.projectionMatrix),q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(q){return m[q]};let pe=null;function we(q,ve){if(d=ve.getViewerPose(c||a),p=ve,d!==null){const Ne=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ve=!1;Ne.length!==N.cameras.length&&(N.cameras.length=0,Ve=!0);for(let De=0;De<Ne.length;De++){const We=Ne[De];let $e=null;if(f!==null)$e=f.getViewport(We);else{const de=u.getViewSubImage(h,We);$e=de.viewport,De===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let $=I[De];$===void 0&&($=new pn,$.layers.enable(De),$.viewport=new Tt,I[De]=$),$.matrix.fromArray(We.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(We.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set($e.x,$e.y,$e.width,$e.height),De===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ve===!0&&N.cameras.push($)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const De=u.getDepthInformation(Ne[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<Ne.length;De++){const We=Ne[De].camera;if(We){let $e=m[We];$e||($e=new ud,m[We]=$e);const $=u.getCameraImage(We);$e.sourceTexture=$}}}}for(let Ne=0;Ne<w.length;Ne++){const Ve=x[Ne],Se=w[Ne];Ve!==null&&Se!==void 0&&Se.update(Ve,ve,c||a)}pe&&pe(q,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}const qe=new wd;qe.setAnimationLoop(we),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}}const h_=new St,Bd=new tt;Bd.set(-1,0,0,0,1,0,0,0,1);function f_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,yd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,e,t,n){let s={},r={};function a(S,E){const y=E.program;n.uniformBlockBinding(S,y,s[S.id])}function o(S,E){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",g));const w=E.program;n.updateUBOMapping(S,w);const x=e.render.frame;r[S.id]!==x&&(c(S),r[S.id]=x)}function l(S){const E=i.createBuffer(),y=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){const E=s[S.id],y=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,_=y.length;x<_;x++){const M=y[x];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)d(M[C],x,C,w);else d(M,x,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,y,w){if(h(S,E,y,w)===!0){const x=S.__offset,_=S.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){const A=_[C],P=v(A,!0);u(A,S.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function u(S,E,y){typeof S=="number"||typeof S=="boolean"?E[y]=S:S.isMatrix3?(E[y]=S.elements[0],E[y+1]=S.elements[1],E[y+2]=S.elements[2],E[y+3]=0,E[y+4]=S.elements[3],E[y+5]=S.elements[4],E[y+6]=S.elements[5],E[y+7]=0,E[y+8]=S.elements[6],E[y+9]=S.elements[7],E[y+10]=S.elements[8],E[y+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-y),y):S.toArray(E,y)}function h(S,E,y,w){const x=S.value,_=E+"_"+y;if(Array.isArray(x)){w[_]===void 0&&(w[_]=[]);const M=w[_];let C=!1;for(let A=0;A<x.length;A++)f(x[A],M,A)===!0&&(C=!0);return C}return f(x,w,_)}function f(S,E,y){if(E[y]===void 0)return typeof S=="number"||typeof S=="boolean"?E[y]=S:ArrayBuffer.isView(S)?E[y]=S.slice():E[y]=S.clone(),!0;{const w=E[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return E[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){const E=S.uniforms;let y=0;const w=16;for(let _=0,M=E.length;_<M;_++){const C=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,P=C.length;A<P;A++){const I=C[A],N=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(E[_])||Array.isArray(I.value);let k=y;for(let B=0,J=N.length;B<J;B++){const Y=N[B],ee=v(Y,F),pe=y%w,we=pe%ee.boundary,qe=pe+we;y+=we,qe!==0&&w-qe<ee.storage&&(y+=w-qe),B===0&&(k=y),y+=ee.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const x=y%w;return x>0&&(y+=w-x),S.__size=y,S.__cache={},this}function v(S,E){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(S){const E=S.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function g_(){return Pn===null&&(Pn=new ld(m_,16,16,yi,Fn),Pn.name="DFG_LUT",Pn.minFilter=Xt,Pn.magFilter=Xt,Pn.wrapS=Yn,Pn.wrapT=Yn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class __{constructor(e={}){const{canvas:t=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=f,g=new Set([Do,Io,Lo]),m=new Set([hn,On,Ts,Ki,Ro,Co]),S=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,x=null;const _=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,I=null,N=null,F=null,k=null;this._outputColorSpace=Ft;let V=0,B=0,J=null,Y=-1,ee=null;const pe=new Tt,we=new Tt;let qe=null;const q=new nt(0);let ve=0,Ne=t.width,Ve=t.height,Se=1,ne=null,le=null;const De=new Tt(0,0,Ne,Ve),We=new Tt(0,0,Ne,Ve);let $e=!1;const $=new Cs,de=new ko;let ce=!1,he=!1;const W=new St,te=new D,ue=new Tt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Ue(){return J===null?Se:1}let U=n;function Rt(T,O){return t.getContext(T,O)}let ot,xt,me,Ct,Ye,Qe,R,b,z,se,j,ge,Me,Z,Q,xe,Fe,L,K,re,fe,be,Te;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bo}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){const O="webgl2";if(U=Rt(O,T),U===null)throw Rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),pt("WebGLRenderer: "+T.message),T}function Ke(){ot=new Sm(U),ot.init(),fe=new o_(U,ot),xt=new cm(U,ot,e,fe),me=new r_(U,ot),xt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),N=U.createFramebuffer(),F=U.createFramebuffer(),k=U.createFramebuffer(),Ct=new Em(U),Ye=new Xg,Qe=new a_(U,ot,me,Ye,xt,fe,Ct),R=new vm(A),b=new Mf(U),be=new om(U,b),z=new Mm(U,b,Ct,be),se=new Tm(U,z,b,be,Ct),L=new bm(U,xt,Qe),Q=new dm(Ye),j=new Wg(A,R,ot,xt,be,Q),ge=new f_(A,Ye),Me=new qg,Z=new jg(ot),Fe=new am(A,R,me,se,p,l),xe=new s_(A,se,xt),Te=new p_(U,Ct,xt,me),K=new lm(U,ot,Ct),re=new ym(U,ot,Ct),Ct.programs=j.programs,A.capabilities=xt,A.extensions=ot,A.properties=Ye,A.renderLists=Me,A.shadowMap=xe,A.state=me,A.info=Ct}v!==hn&&(C=new wm(v,t.width,t.height,o,s,r));const ae=new u_(A,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(T){T===void 0||T===Se||(Se=T,this.setSize(Ne,Ve,!1))},this.getSize=function(T){return T.set(Ne,Ve)},this.setSize=function(T,O,X=!0){if(ae.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=T,Ve=O,t.width=Math.floor(T*Se),t.height=Math.floor(O*Se),X===!0&&(t.style.width=T+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Ne*Se,Ve*Se).floor()},this.setDrawingBufferSize=function(T,O,X){Ne=T,Ve=O,Se=X,t.width=Math.floor(T*X),t.height=Math.floor(O*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===hn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(pe)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,O,X,H){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,O,X,H),me.viewport(pe.copy(De).multiplyScalar(Ue()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,O,X,H){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,O,X,H),me.scissor(we.copy(We).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){me.setScissorTest($e=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,X=!0){let H=0;if(T){let G=!1;if(J!==null){const ye=J.texture.format;G=g.has(ye)}if(G){const ye=J.texture.type,Be=m.has(ye),Ee=Fe.getClearColor(),Le=Fe.getClearAlpha(),Xe=Ee.r,Je=Ee.g,dt=Ee.b;Be?(S[0]=Xe,S[1]=Je,S[2]=dt,S[3]=Le,U.clearBufferuiv(U.COLOR,0,S)):(E[0]=Xe,E[1]=Je,E[2]=dt,E[3]=Le,U.clearBufferiv(U.COLOR,0,E))}else H|=U.COLOR_BUFFER_BIT}O&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),C!==null&&C.dispose(),Fe.dispose(),Me.dispose(),Z.dispose(),Qe.dispose(),Ye.dispose(),R.dispose(),se.dispose(),z.dispose(),be.dispose(),Te.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qo),ae.removeEventListener("sessionend",jo),ui.stop()};function it(T){T.preventDefault(),ml("WebGLRenderer: Context Lost."),P=!0}function Ge(){ml("WebGLRenderer: Context Restored."),P=!1;const T=Ct.autoReset,O=xe.enabled,X=xe.autoUpdate,H=xe.needsUpdate,G=xe.type;Ke(),Ct.autoReset=T,xe.enabled=O,xe.autoUpdate=X,xe.needsUpdate=H,xe.type=G}function Ae(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function rt(T){const O=T.target;O.removeEventListener("dispose",rt),Dt(O)}function Dt(T){_n(T),Ye.remove(T)}function _n(T){const O=Ye.get(T).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,H,G,ye){O===null&&(O=Oe);const Be=G.isMesh&&G.matrixWorld.determinantAffine()<0,Ee=eu(T,O,X,H,G);me.setMaterial(H,Be);let Le=X.index,Xe=1;if(H.wireframe===!0){if(Le=z.getWireframeAttribute(X),Le===void 0)return;Xe=2}const Je=X.drawRange,dt=X.attributes.position;let He=Je.start*Xe,ct=(Je.start+Je.count)*Xe;ye!==null&&(He=Math.max(He,ye.start*Xe),ct=Math.min(ct,(ye.start+ye.count)*Xe)),Le!==null?(He=Math.max(He,0),ct=Math.min(ct,Le.count)):dt!=null&&(He=Math.max(He,0),ct=Math.min(ct,dt.count));const Pt=ct-He;if(Pt<0||Pt===1/0)return;be.setup(G,H,Ee,X,Le);let yt,Mt=K;if(Le!==null&&(yt=b.get(Le),Mt=re,Mt.setIndex(yt)),G.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*Ue()),Mt.setMode(U.LINES)):Mt.setMode(U.TRIANGLES);else if(G.isLine){let Yt=H.linewidth;Yt===void 0&&(Yt=1),me.setLineWidth(Yt*Ue()),G.isLineSegments?Mt.setMode(U.LINES):G.isLineLoop?Mt.setMode(U.LINE_LOOP):Mt.setMode(U.LINE_STRIP)}else G.isPoints?Mt.setMode(U.POINTS):G.isSprite&&Mt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Yt=G._multiDrawStarts,ke=G._multiDrawCounts,Qt=G._multiDrawCount,gt=Le?b.get(Le).bytesPerElement:1,hi=Ye.get(H).currentProgram.getUniforms();for(let qt=0;qt<Qt;qt++)hi.setValue(U,"_gl_DrawID",qt),Mt.render(Yt[qt]/gt,ke[qt])}else if(G.isInstancedMesh)Mt.renderInstances(He,Pt,G.count);else if(X.isInstancedBufferGeometry){const Yt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,Yt);Mt.renderInstances(He,Pt,ke)}else Mt.render(He,Pt)};function Zo(T,O,X,H){I!==null&&T.isNodeMaterial&&I.setObject(H,T),ce===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===bt&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,is(T,O,H),T.side=Si,T.needsUpdate=!0,is(T,O,H),T.side=bt):is(T,O,H)}this.compile=function(T,O,X=null){X===null&&(X=T),I!==null&&I.renderStart(T,O,X),x=Z.get(X),x.init(O),M.push(x),X.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(x.pushLight(G),G.castShadow&&x.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(x.pushLight(G),G.castShadow&&x.pushShadow(G))}),x.setupLights(),I!==null&&I.updateLights(x.state.lightsArray),he=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,he),ce===!0&&Q.setGlobalState(this.clippingPlanes,O),I!==null&&xe.render(x.state.shadowsArray,X,O);const H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ye=G.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){const Ee=ye[Be];Zo(Ee,X,O,G),H.add(Ee)}else Zo(ye,X,O,G),H.add(ye)}),x=M.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(T,O,X=null){const H=this.compile(T,O,X);return new Promise(G=>{function ye(){if(H.forEach(function(Be){const Le=Ye.get(Be).currentProgram;(Le===void 0||Le.isReady())&&H.delete(Be)}),H.size===0){G(T);return}setTimeout(ye,10)}ot.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Wr=null;function Qd(T){Wr&&Wr(T)}function Qo(){ui.stop()}function jo(){ui.start()}const ui=new wd;ui.setAnimationLoop(Qd),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){Wr=T,ae.setAnimationLoop(T),T===null?ui.stop():ui.start()},ae.addEventListener("sessionstart",Qo),ae.addEventListener("sessionend",jo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,O);const X=ae.enabled===!0&&ae.isPresenting===!0,H=C!==null&&(J===null||X)&&C.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,J),x=Z.get(T,M.length),x.init(O),x.state.textureUnits=Qe.getTextureUnits(),M.push(x),W.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):$.setFromProjectionMatrix(W,bn,O.reversedDepth),he=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,he),w=Me.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Be=A.xr.getDepthSensingMesh();Be!==null&&Xr(Be,O,-1/0,A.sortObjects)}Xr(T,O,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(x.state.lightsArray),A.sortObjects===!0&&w.sort(ne,le),Ce=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ce&&Fe.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Q.beginShadows();const G=x.state.shadowsArray;if(xe.render(G,T,O),ce===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){const Be=w.opaque,Ee=w.transmissive;if(x.setupLights(),O.isArrayCamera){const Le=O.cameras;if(Ee.length>0)for(let Xe=0,Je=Le.length;Xe<Je;Xe++){const dt=Le[Xe];tl(Be,Ee,T,dt)}Ce&&Fe.render(T);for(let Xe=0,Je=Le.length;Xe<Je;Xe++){const dt=Le[Xe];el(w,T,dt,dt.viewport)}}else Ee.length>0&&tl(Be,Ee,T,O),Ce&&Fe.render(T),el(w,T,O)}J!==null&&B===0&&(Qe.updateMultisampleRenderTarget(J),Qe.updateRenderTargetMipmap(J)),H&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),be.resetDefaultState(),Y=-1,ee=null,M.pop(),M.length>0?(x=M[M.length-1],Qe.setTextureUnits(x.state.textureUnits),ce===!0&&Q.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,I!==null&&I.renderEnd()};function Xr(T,O,X,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){const Be=O.isArrayCamera?de:$;if(!T.frustumCulled||T.intersectsFrustum(Be)){H&&ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(W);const Ee=se.update(T),Le=T.material;Le.visible&&w.push(T,Ee,Le,X,ue.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Be=O.isArrayCamera?de:$;if(!T.frustumCulled||T.intersectsFrustum(Be)){const Ee=se.update(T),Le=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ue.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ue.copy(Ee.boundingSphere.center)),ue.applyMatrix4(T.matrixWorld).applyMatrix4(W)),Array.isArray(Le)){const Xe=Ee.groups;for(let Je=0,dt=Xe.length;Je<dt;Je++){const He=Xe[Je],ct=Le[He.materialIndex];ct&&ct.visible&&w.push(T,Ee,ct,X,ue.z,He,O)}}else Le.visible&&w.push(T,Ee,Le,X,ue.z,null,O)}}}const ye=T.children;for(let Be=0,Ee=ye.length;Be<Ee;Be++)Xr(ye[Be],O,X,H)}function el(T,O,X,H){const{opaque:G,transmissive:ye,transparent:Be}=T;x.setupLightsView(X),ce===!0&&Q.setGlobalState(A.clippingPlanes,X),H&&me.viewport(pe.copy(H)),G.length>0&&Fs(G,O,X),ye.length>0&&Fs(ye,O,X),Be.length>0&&Fs(Be,O,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function tl(T,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[H.id]===void 0){const He=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:He?Fn:hn,minFilter:Jn,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const ye=x.state.transmissionRenderTarget[H.id],Be=H.viewport||pe;ye.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);const Ee=A.getRenderTarget(),Le=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(q),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),Ce&&Fe.render(X);const Je=A.toneMapping;A.toneMapping=$n;const dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),x.setupLightsView(H),ce===!0&&Q.setGlobalState(A.clippingPlanes,H),Fs(T,X,H),Qe.updateMultisampleRenderTarget(ye),Qe.updateRenderTargetMipmap(ye),ot.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ct=0,Pt=O.length;ct<Pt;ct++){const yt=O[ct],{object:Mt,geometry:Yt,material:ke,group:Qt}=yt;if(ke.side===bt&&Mt.layers.test(H.layers)){const gt=ke.side;ke.side=nn,ke.needsUpdate=!0,nl(Mt,X,H,Yt,ke,Qt),ke.side=gt,ke.needsUpdate=!0,He=!0}}He===!0&&(Qe.updateMultisampleRenderTarget(ye),Qe.updateRenderTargetMipmap(ye))}A.setRenderTarget(Ee,Le,Xe),A.setClearColor(q,ve),dt!==void 0&&(H.viewport=dt),A.toneMapping=Je}function Fs(T,O,X){const H=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ye=T.length;G<ye;G++){const Be=T[G],{object:Ee,geometry:Le,group:Xe}=Be;let Je=Be.material;Je.allowOverride===!0&&H!==null&&(Je=H),Ee.layers.test(X.layers)&&nl(Ee,O,X,Le,Je,Xe)}}function nl(T,O,X,H,G,ye){I!==null&&G.isNodeMaterial&&I.setObject(T,G),T.onBeforeRender(A,O,X,H,G,ye),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,O,X,H,T,ye),G.transparent===!0&&G.side===bt&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,A.renderBufferDirect(X,O,H,G,T,ye),G.side=Si,G.needsUpdate=!0,A.renderBufferDirect(X,O,H,G,T,ye),G.side=bt):A.renderBufferDirect(X,O,H,G,T,ye),T.onAfterRender(A,O,X,H,G,ye)}function il(T){let O=0;for(const X of T)X.texture!==null&&O++;return O}function is(T,O,X){O.isScene!==!0&&(O=Oe);const H=Ye.get(T),G=x.state.lights,ye=x.state.shadowsArray,Be=G.state.version,Ee=j.getParameters(T,G.state,ye,O,X,x.state.lightProbeGridArray),Le=j.getProgramCacheKey(Ee);let Xe=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,Je),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",rt),Xe=new Map,H.programs=Xe,H.programVariants=new Map);let dt=Xe.get(Le);if(dt!==void 0){if(H.currentProgram===dt&&H.lightsStateVersion===Be)return rl(T,Ee),dt}else Ee.uniforms=j.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,X,Ee),T.onBeforeCompile(Ee,A),dt=j.acquireProgram(Ee,Le),Xe.set(Le,dt),H.uniforms=Ee.uniforms;const He=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=Q.uniform),rl(T,Ee),H.needsLights=nu(T),H.lightsStateVersion=Be,H.needsLights&&(He.ambientLightColor.value=G.state.ambient,He.sunLights.value=G.state.sun,He.sunLightShadows.value=G.state.sunShadow,He.directionalLights.value=G.state.directional,He.directionalLightShadows.value=G.state.directionalShadow,He.spotLights.value=G.state.spot,He.spotLightShadows.value=G.state.spotShadow,He.rectAreaLights.value=G.state.rectArea,He.ltc_1.value=G.state.rectAreaLTC1,He.ltc_2.value=G.state.rectAreaLTC2,He.pointLights.value=G.state.point,He.pointLightShadows.value=G.state.pointShadow,He.hemisphereLights.value=G.state.hemi,He.sunShadowMatrix.value=G.state.sunShadowMatrix,He.sunShadowCascade.value=G.state.sunShadowCascade,He.directionalShadowMatrix.value=G.state.directionalShadowMatrix,He.spotLightMatrix.value=G.state.spotLightMatrix,He.spotLightMap.value=G.state.spotLightMap,He.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=il(x.state.lightProbeGridArray),H.currentProgram=dt,H.uniformsList=null,dt}function jd(T,O,X,H,G){const ye=Ye.get(T),Be=ye.currentProgram.id+","+H+","+G;let Ee=ye.programVariants.get(Be);return Ee===void 0?(Ee=is(T,O,X),ye.programVariants.set(Be,Ee)):(ye.currentProgram=Ee,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=G),Ee}function sl(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Tr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function rl(T,O){const X=Ye.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function eu(T,O,X,H,G){O.isScene!==!0&&(O=Oe),Qe.resetTextureUnits();const ye=O.fog,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,Ee=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ht.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Xe=R.get(H.envMap||Be,Le),Je=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,dt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),He=!!X.morphAttributes.position,ct=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color;let yt=$n;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(yt=A.toneMapping);const Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Yt=Mt!==void 0?Mt.length:0,ke=Ye.get(H),Qt=x.state.lights;if(ce===!0&&(he===!0||T!==ee)){const Et=T===ee&&H.id===Y;Q.setState(H,T,Et)}let gt=!1,hi=!1;H.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Qt.state.version||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Xe||H.fog===!0&&ke.fog!==ye||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Q.numPlanes||ke.numIntersection!==Q.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==dt||ke.morphTargets!==He||ke.morphNormals!==ct||ke.morphColors!==Pt||ke.morphTargetsCount!==Yt||ke.numLightProbeGrids!==il(x.state.lightProbeGridArray)?gt=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==yt)&&(hi=!0):(gt=!0,ke.__version=H.version);let qt=ke.currentProgram;(gt===!0||hi===!0)&&(qt=hi===!0?jd(H,O,G,Ee,yt):is(H,O,G),I&&H.isNodeMaterial&&I.onUpdateProgram(H,qt,ke));let Bs=!1,ei=!1,fi=!1;const ft=qt.getUniforms(),zt=ke.uniforms;if(me.useProgram(qt.program)&&(Bs=!0,ei=!0,fi=!0),H.id!==Y&&(Y=H.id,ei=!0),Bs||ee!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(U,"projectionMatrix",T.projectionMatrix),ft.setValue(U,"viewMatrix",T.matrixWorldInverse);const Ut=ft.map.cameraPosition;Ut!==void 0&&Ut.setValue(U,te.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&ft.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,ei=!0,fi=!0)}if(ke.needsLights&&(Qt.state.sunShadowMap.length>0&&ft.setValue(U,"sunShadowMap",Qt.state.sunShadowMap,Qe),Qt.state.directionalShadowMap.length>0&&ft.setValue(U,"directionalShadowMap",Qt.state.directionalShadowMap,Qe),Qt.state.spotShadowMap.length>0&&ft.setValue(U,"spotShadowMap",Qt.state.spotShadowMap,Qe),Qt.state.pointShadowMap.length>0&&ft.setValue(U,"pointShadowMap",Qt.state.pointShadowMap,Qe)),G.isSkinnedMesh){ft.setOptional(U,G,"bindMatrix"),ft.setOptional(U,G,"bindMatrixInverse");const Et=G.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ft.setValue(U,"boneTexture",Et.boneTexture,Qe))}G.isBatchedMesh&&(ft.setOptional(U,G,"batchingTexture"),ft.setValue(U,"batchingTexture",G._matricesTexture,Qe),ft.setOptional(U,G,"batchingIdTexture"),ft.setValue(U,"batchingIdTexture",G._indirectTexture,Qe),ft.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ft.setValue(U,"batchingColorTexture",G._colorsTexture,Qe));const xn=X.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&L.update(G,X,qt),(ei||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,ft.setValue(U,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(zt.envMapIntensity.value=O.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=g_()),ei){if(ft.setValue(U,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&tu(zt,fi),ye&&H.fog===!0&&ge.refreshFogUniforms(zt,ye),ge.refreshMaterialUniforms(zt,H,Se,Ve,x.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Et=y;let Ut=0;for(const wn of x.state.lightProbeGridArray)wn.texture!==null&&(Et.textures[Ut]=wn.texture,Et.min[Ut]=wn.boundingBox.min,Et.max[Ut]=wn.boundingBox.max,Et.resolution[Ut]=wn.resolution,Et.intensity[Ut]=wn.intensity,Ut++);for(const wn in Et)Et[wn].length=Ut;zt.probesSH.value=Et.textures,zt.probesMin.value=Et.min,zt.probesMax.value=Et.max,zt.probesResolution.value=Et.resolution,zt.probesIntensity.value=Et.intensity}Tr.upload(U,sl(ke),zt,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tr.upload(U,sl(ke),zt,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(U,"center",G.center),ft.setValue(U,"modelViewMatrix",G.modelViewMatrix),ft.setValue(U,"normalMatrix",G.normalMatrix),ft.setValue(U,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){const Et=H.uniformsGroups;for(let Ut=0,wn=Et.length;Ut<wn;Ut++){const ol=Et[Ut];Te.update(ol,qt),Te.bind(ol,qt)}}return qt}function tu(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function nu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,O,X){const H=Ye.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ye.get(T.texture).__webglTexture=O,Ye.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const X=Ye.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){J=T,V=O,B=X;let H=null,G=!1,ye=!1;if(T){const Ee=Ye.get(T);if(Ee.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,Ee.__webglFramebuffer),pe.copy(T.viewport),we.copy(T.scissor),qe=T.scissorTest,me.viewport(pe),me.scissor(we),me.setScissorTest(qe),Y=-1;return}else if(Ee.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Qe.rebindTextures(T,Ye.get(T.texture).__webglTexture,Ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Je=T.depthTexture;if(Ee.__boundDepthTexture!==Je){if(Je!==null&&Ye.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}const Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const Xe=Ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?H=Xe[O][X]:H=Xe[O],G=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?H=Ye.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?H=Xe[X]:H=Xe,pe.copy(T.viewport),we.copy(T.scissor),qe=T.scissorTest}else pe.copy(De).multiplyScalar(Se).round(),we.copy(We).multiplyScalar(Se).round(),qe=$e;if(X!==0&&(H=N),me.bindFramebuffer(U.FRAMEBUFFER,H)&&me.drawBuffers(T,H),me.viewport(pe),me.scissor(we),me.setScissorTest(qe),G){const Ee=Ye.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,X)}else if(ye){const Ee=O;for(let Le=0;Le<T.textures.length;Le++){const Xe=Ye.get(T.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,Xe.__webglTexture,X,Ee)}}else if(T!==null&&X!==0){const Ee=Ye.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,X)}Y=-1};function al(T){const O=Ye.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=xt.textureFormatReadable(T.format),O.__typeReadable=xt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,X,H,G,ye,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le){const Xe=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Le);try{const Je=T.textures[Ee],dt=Je.format,He=Je.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);const ct=al(Je);if(ct.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&X>=0&&X<=T.height-G&&U.readPixels(O,X,H,G,fe.convert(dt),fe.convert(He),ye)}finally{me.bindFramebuffer(U.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,H,G,ye,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le)if(O>=0&&O<=T.width-H&&X>=0&&X<=T.height-G){const Xe=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Le);const Je=T.textures[Ee],dt=Je.format,He=Je.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);const ct=al(Je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(O,X,H,G,fe.convert(dt),fe.convert(He),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(U.READ_FRAMEBUFFER,Xe);const yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fu(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,X=0){const H=Math.pow(2,-X),G=Math.floor(T.image.width*H),ye=Math.floor(T.image.height*H),Be=O!==null?O.x:0,Ee=O!==null?O.y:0;Qe.setTexture2D(T,0),me.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Be,Ee,G,ye),me.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,H=null,G=0,ye=0){let Be,Ee,Le,Xe,Je,dt,He,ct,Pt;const yt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(X!==null)Be=X.max.x-X.min.x,Ee=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,Xe=X.min.x,Je=X.min.y,dt=X.isBox3?X.min.z:0;else{const ft=Math.pow(2,-G);Be=Math.floor(T.width*ft),Ee=Math.floor(T.height*ft),T.isDataArrayTexture?Le=yt.depth:T.isData3DTexture?Le=Math.floor(yt.depth*ft):Le=1,Xe=0,Je=0,dt=0}H!==null?(He=H.x,ct=H.y,Pt=H.z):(He=0,ct=0,Pt=0);const Mt=fe.convert(O.format),Yt=fe.convert(O.type);let ke;O.isData3DTexture?(Qe.setTexture3D(O,0),ke=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Qe.setTexture2DArray(O,0),ke=U.TEXTURE_2D_ARRAY):(Qe.setTexture2D(O,0),ke=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Qt=me.getParameter(U.UNPACK_ROW_LENGTH),gt=me.getParameter(U.UNPACK_IMAGE_HEIGHT),hi=me.getParameter(U.UNPACK_SKIP_PIXELS),qt=me.getParameter(U.UNPACK_SKIP_ROWS),Bs=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(U.UNPACK_SKIP_ROWS,Je),me.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);const ei=T.isDataArrayTexture||T.isData3DTexture,fi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ft=Ye.get(T),zt=Ye.get(O),xn=Ye.get(ft.__renderTarget),Et=Ye.get(zt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<Le;Ut++)ei&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(T).__webglTexture,G,dt+Ut),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(O).__webglTexture,ye,Pt+Ut)),U.blitFramebuffer(Xe,Je,Xe+Be,Je+Ee,He,ct,He+Be,ct+Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ye.has(T)){const ft=Ye.get(T),zt=Ye.get(O);me.bindFramebuffer(U.READ_FRAMEBUFFER,F),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let xn=0;xn<Le;xn++)ei?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.__webglTexture,G,dt+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,G),fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,ye,Pt+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,ye),G!==0?U.blitFramebuffer(Xe,Je,Xe+Be,Je+Ee,He,ct,He+Be,ct+Ee,U.COLOR_BUFFER_BIT,U.NEAREST):fi?U.copyTexSubImage3D(ke,ye,He,ct,Pt+xn,Xe,Je,Be,Ee):U.copyTexSubImage2D(ke,ye,He,ct,Xe,Je,Be,Ee);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(ke,ye,He,ct,Pt,Be,Ee,Le,Mt,Yt,yt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,ye,He,ct,Pt,yt.width,yt.height,Le,Mt,yt.data):U.texSubImage3D(ke,ye,He,ct,Pt,Be,Ee,Le,Mt,Yt,yt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,He,ct,Be,Ee,Mt,Yt,yt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,He,ct,yt.width,yt.height,Mt,yt.data):U.texSubImage2D(U.TEXTURE_2D,ye,He,ct,Be,Ee,Mt,Yt,yt);me.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt),me.pixelStorei(U.UNPACK_SKIP_PIXELS,hi),me.pixelStorei(U.UNPACK_SKIP_ROWS,qt),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Bs),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(T){Ye.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){V=0,B=0,J=null,me.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}class x_ extends sd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new It;e.deleteAttribute("uv");const t=new st({side:nn}),n=new st,s=new Td(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new oe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Ss(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new oe(e,Gi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new oe(e,Gi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new oe(e,Gi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new oe(e,Gi(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new oe(e,Gi(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new oe(e,Gi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Gi(i){return new af({color:0,emissive:16777215,emissiveIntensity:i})}const v_=JSON.parse(`[{"id":"vv_001","type":"lifestyle","text":"Become a Highly-Respected Doctor","points":25},{"id":"vv_002","type":"lifestyle","text":"Create Cutting-Edge Software","points":20},{"id":"vv_003","type":"lifestyle","text":"Become an Inspirational Teacher","points":25},{"id":"vv_004","type":"lifestyle","text":"Design Architectural Masterpieces","points":20},{"id":"vv_005","type":"lifestyle","text":"Join the Thriving Gig Economy","points":10},{"id":"vv_006","type":"lifestyle","text":"Build a Profitable Online Business","points":15},{"id":"vv_007","type":"lifestyle","text":"Create Innovative Mobile Apps","points":20},{"id":"vv_008","type":"lifestyle","text":"Develop and Sell Engaging Online Courses","points":20},{"id":"vv_009","type":"lifestyle","text":"Write a Best-Selling Novel or Memoir","points":15},{"id":"vv_010","type":"lifestyle","text":"Launch a Popular Podcast","points":15},{"id":"vv_011","type":"lifestyle","text":"Master Homebrewing and Share Your Craft","points":10},{"id":"vv_012","type":"lifestyle","text":"Become a Talented Amateur Photographer","points":10},{"id":"vv_013","type":"lifestyle","text":"Teach and Perform Salsa Dancing","points":10},{"id":"vv_014","type":"lifestyle","text":"Create and Sell Urban Gardening Kits","points":15},{"id":"vv_015","type":"lifestyle","text":"Design and Market Unique Board Games","points":15},{"id":"vv_016","type":"lifestyle","text":"Learn Calligraphy and Sell Custom Artwork","points":10},{"id":"vv_017","type":"lifestyle","text":"Become a Skilled Chef and Sell Recipe Books","points":15},{"id":"vv_018","type":"lifestyle","text":"Travel, Blog, and Sell Travel Guides","points":15},{"id":"vv_019","type":"lifestyle","text":"Restore and Sell Vintage Cars","points":10},{"id":"vv_020","type":"lifestyle","text":"Teach and Sell Scuba Diving Experiences","points":10},{"id":"vv_021","type":"lifestyle","text":"Own and Operate a Luxury Vineyard","points":10},{"id":"vv_022","type":"lifestyle","text":"Explore the World on a Private Yacht","points":10},{"id":"vv_023","type":"lifestyle","text":"Invest in and Restore Historic Properties","points":20},{"id":"vv_024","type":"lifestyle","text":"Establish a High-end Art Gallery and Collection","points":15},{"id":"vv_025","type":"lifestyle","text":"Host Exclusive Charity Galas and Events","points":20},{"id":"vv_026","type":"lifestyle","text":"Enjoy a World Tour of Prestigious Golf Courses","points":10},{"id":"vv_027","type":"lifestyle","text":"Indulge in Gourmet Culinary Tours Around the Globe","points":10},{"id":"vv_028","type":"lifestyle","text":"Start a Creative Writing Circle and Share Stories","points":10},{"id":"vv_029","type":"lifestyle","text":"Engage in Daily Meditation and Mindfulness Practices","points":10},{"id":"vv_030","type":"lifestyle","text":"Explore Hiking Trails and Discover Nature's Beauty","points":10},{"id":"vv_031","type":"lifestyle","text":"Join a Local Community Service Group and Volunteer","points":15},{"id":"vv_032","type":"lifestyle","text":"Learn and Practice Origami with Recycled Paper","points":10},{"id":"vv_033","type":"lifestyle","text":"Attend Exclusive Film Premieres and Red Carpet Events","points":10},{"id":"vv_034","type":"lifestyle","text":"Embark on a Luxury African Safari Adventure","points":10},{"id":"vv_035","type":"lifestyle","text":"Learn to Fly a Private Plane","points":10},{"id":"vv_036","type":"lifestyle","text":"Enjoy Private Ski Chalet Getaways in Exclusive Resorts","points":10},{"id":"vv_037","type":"lifestyle","text":"Become a Professional Meme Creator","points":5},{"id":"vv_038","type":"lifestyle","text":"Open an Art Gallery for Paintings by Animals","points":5},{"id":"vv_039","type":"lifestyle","text":"Start a Disco Dance Club for Robots","points":5},{"id":"vv_040","type":"lifestyle","text":"Launch a Detective Agency for Lost Socks","points":5},{"id":"vv_041","type":"lifestyle","text":"Participate in Illegal Street Racing","points":-15},{"id":"vv_042","type":"lifestyle","text":"Quit Your Job to Become a Full-Time Conspiracy Theorist","points":-20},{"id":"vv_043","type":"lifestyle","text":"Start a Collection of Exotic, Venomous Pets","points":-10},{"id":"vv_044","type":"lifestyle","text":"Putting Your Entire Fortune in a Shady Cryptocurrency","points":-20},{"id":"vv_045","type":"lifestyle","text":"Attempt to Break World Records for Unhealthy Food Consumption","points":-10},{"id":"vv_046","type":"lifestyle","text":"Pursue a Career as a Professional Couch Potato","points":-15},{"id":"vv_047","type":"lifestyle","text":"Being a Self-Proclaimed Vampire Hunter","points":-15},{"id":"vv_048","type":"lifestyle","text":"Doing World Tours of Haunted Dollhouses","points":-20},{"id":"vv_049","type":"lifestyle","text":"Having a Collection of Over 10,000 Socks with Faces","points":-10},{"id":"vv_050","type":"lifestyle","text":"Training a Team of Squirrels to Become Your Personal Assistants","points":-15},{"id":"vv_051","type":"lifestyle","text":"Investing Your Life Savings in Inflatable Bouncy Castles","points":-20},{"id":"vv_052","type":"lifestyle","text":"Attempting to Set a World Record for Most Expired Food Consumed","points":-10},{"id":"vv_053","type":"lifestyle","text":"Organizing Spontaneous Karaoke Flash Mobs at Random Public Spaces","points":-15},{"id":"vv_054","type":"vice","text":"Procrastinate Like There's No Tomorrow","points":-20},{"id":"vv_055","type":"vice","text":"Get Involved in High-stakes Gambling","points":-20},{"id":"vv_056","type":"vice","text":"Gossip Like You're a Tabloid Reporter","points":-20},{"id":"vv_057","type":"vice","text":"Neglect Personal Relationships Like a Hermit","points":-20},{"id":"vv_058","type":"vice","text":"Spend Money Like It's Going Out of Style","points":-20},{"id":"vv_059","type":"vice","text":"Work So Much You Forget Your Own Name","points":-10},{"id":"vv_060","type":"vice","text":"Take on So Many Projects, You Need a Project Manager for Your Life","points":-10},{"id":"vv_061","type":"vice","text":"Be So Competitive, You'd Race Your Own Shadow","points":-10},{"id":"vv_062","type":"vice","text":"Obsess Over Social Media Like a Digital Sherlock Holmes","points":-10},{"id":"vv_063","type":"vice","text":"Develop an Unhealthy Obsession with Garden Gnomes","points":-10},{"id":"vv_064","type":"vice","text":"Start a Spontaneous Dance Party Everywhere You Go","points":-10},{"id":"vv_065","type":"vice","text":"Attempt to Pet Every Squirrel You See","points":-10},{"id":"vv_066","type":"vice","text":"Dress Like a Superhero and Fight Imaginary Villains in Public","points":-10},{"id":"vv_067","type":"vice","text":"Become a Mime and Trap Yourself in an Invisible Box","points":-10},{"id":"vv_068","type":"vice","text":"Pretend to Be a Time Traveler and Give Ridiculous Predictions","points":-10},{"id":"vv_069","type":"vice","text":"Collect Bottle Caps, But Only from 1998","points":-5},{"id":"vv_070","type":"vice","text":"Insist on Communicating Exclusively Through Limericks","points":-5},{"id":"vv_071","type":"vice","text":"Become a Diehard Fan of an Obscure Sport","points":-5},{"id":"vv_072","type":"vice","text":"Sing Karaoke in the Middle of the Grocery Store","points":-5},{"id":"vv_073","type":"vice","text":"Obsess Over Elvish Language and Insist on Speaking It Exclusively","points":-5},{"id":"vv_074","type":"vice","text":"Napping as a Competitive Sport","points":-10},{"id":"vv_075","type":"vice","text":"Developing an Unhealthy Obsession with Cat Memes","points":-5},{"id":"vv_076","type":"vice","text":"Becoming a Professional Whistler in a Quiet Library","points":-15},{"id":"vv_077","type":"vice","text":"Collecting Every Edition of the Same Self-help Book","points":-10},{"id":"vv_078","type":"vice","text":"Hiding Dozens of Rubber Ducks in Public Fountains","points":-5},{"id":"vv_079","type":"fortune","text":"Inherit a Fortune From a Relative","points":30},{"id":"vv_080","type":"fortune","text":"Win the Lottery","points":30},{"id":"vv_081","type":"fortune","text":"Find a Rare Collectible Worth a Small Fortune","points":20},{"id":"vv_082","type":"fortune","text":"Get Promoted at Work","points":10},{"id":"vv_083","type":"fortune","text":"Land a High-paying Job","points":10},{"id":"vv_084","type":"fortune","text":"Invest in a Booming Business","points":10},{"id":"vv_085","type":"fortune","text":"Receive a Generous Gift from a Friend","points":10},{"id":"vv_086","type":"fortune","text":"Go on a Luxury Vacation Courtesy of a Sweepstakes Win","points":5},{"id":"vv_087","type":"fortune","text":"Find a $100 Bill on the Street","points":5},{"id":"vv_088","type":"fortune","text":"Get a Scholarship for an Educational Program","points":5},{"id":"vv_089","type":"fortune","text":"Discover a Hidden Talent","points":10},{"id":"vv_090","type":"fortune","text":"Receive a Lucrative Freelance Gig","points":10},{"id":"vv_091","type":"fortune","text":"Create a Viral Social Media Post","points":5},{"id":"vv_092","type":"fortune","text":"Win a Valuable Prize in a Contest","points":5},{"id":"vv_093","type":"fortune","text":"Find a Long-lost Valuable Heirloom","points":25},{"id":"vv_094","type":"badbreak","text":"Your Car Was Stolen","points":-10},{"id":"vv_095","type":"badbreak","text":"Unexpectedly Owe Back Taxes","points":-10},{"id":"vv_096","type":"badbreak","text":"You Cracked Your Smartphone Screen","points":-5},{"id":"vv_097","type":"badbreak","text":"Had Minor Fender Bender","points":-10},{"id":"vv_098","type":"badbreak","text":"Lost an Important Document","points":-5},{"id":"vv_099","type":"badbreak","text":"Bitten by an Exotic Spider","points":-10},{"id":"vv_100","type":"badbreak","text":"Fell into a Manhole","points":-10},{"id":"vv_101","type":"badbreak","text":"Accidentally Deleted Important Files","points":-5},{"id":"vv_102","type":"badbreak","text":"Locked Out of Your House","points":-5},{"id":"vv_103","type":"badbreak","text":"Spilled Coffee on Your Digital Device","points":-5},{"id":"vv_104","type":"badbreak","text":"Got Lost in a New City","points":-5},{"id":"vv_105","type":"badbreak","text":"Accidentally Dyed Hair Green","points":-5},{"id":"vv_106","type":"badbreak","text":"Lost Your Wedding Ring","points":-10},{"id":"vv_107","type":"badbreak","text":"Forgotten Anniversary","points":-5},{"id":"vv_108","type":"badbreak","text":"Stubbed Your Toe on a Solid Oak Table","points":-5},{"id":"vv_109","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_110","type":"action","text":"Swap Lives","description":"Swap entire set of cards with another player","points":0},{"id":"vv_111","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_112","type":"action","text":"Virtue Signal","description":"Discard a Fortune card, others do the same or draw.","points":0},{"id":"vv_113","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_114","type":"action","text":"Fortune Hijack","description":"Steal a Fortune card from any other player.","points":0},{"id":"vv_115","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_116","type":"action","text":"Pass Misfortune","description":"Pass one of your vice/bad break cards to another player.","points":0},{"id":"vv_117","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0},{"id":"vv_118","type":"action","text":"Bury the Past","description":"Rid yourself of one of your vices, and put it at the deck’s bottom","points":0}]`),S_=[{id:"d1_001",type:"vice",text:"Procrastinate Like There's No Tomorrow",points:-20},{id:"d1_002",type:"vice",text:"Spend Money Like It's Going Out of Style",points:-20},{id:"d1_003",type:"vice",text:"Work So Much That You Sleep Under Your Desk",points:-20},{id:"d1_004",type:"vice",text:"Be So Competitive, You'd Race Your Own Shadow",points:-10},{id:"d1_005",type:"vice",text:"Game So Much That You Treat Real People Like NPCs (Game Characters)",points:-10},{id:"d1_006",type:"vice",text:"You Howl Obscure Karaoke Songs Every Ten Minutes",points:-10},{id:"d1_007",type:"vice",text:"You Attempt to Pet Every Squirrel That You See",points:-10},{id:"d1_008",type:"vice",text:"Dress Like a Superhero and Fight Imaginary Villains in Public",points:-10},{id:"d1_009",type:"vice",text:"Pretend to Be a Time Traveler and Give Ridiculous Predictions",points:-10},{id:"d1_010",type:"vice",text:"You Wish That Napping Was A Competitive Sport",points:-10},{id:"d1_011",type:"badbreak",text:"Your Car Was Stolen",points:-10},{id:"d1_012",type:"badbreak",text:"Unexpectedly Owe Back Taxes",points:-10},{id:"d1_013",type:"badbreak",text:"You Cracked Your Smartphone Screen",points:-5},{id:"d1_014",type:"badbreak",text:"Had Minor Fender Bender",points:-10},{id:"d1_015",type:"badbreak",text:"Lost An Important Document",points:-5},{id:"d1_016",type:"badbreak",text:"You Lost Your Keys",points:-5},{id:"d1_017",type:"badbreak",text:"Spilled Coffee On Your Digital Device",points:-5},{id:"d1_018",type:"badbreak",text:"Stubbed Your Toe",points:-5},{id:"d1_019",type:"fortune",text:"Receive An Inheritance From A Distant Relative",points:25},{id:"d1_020",type:"fortune",text:"Win The Lottery",points:25},{id:"d1_021",type:"fortune",text:"Go on a Luxury Vacation Courtesy of a Sweepstakes Win",points:15},{id:"d1_022",type:"fortune",text:"You Become A Local Celebrity",points:15},{id:"d1_023",type:"fortune",text:"Receive Multiple Scholarships For An Educational Program",points:15},{id:"d1_024",type:"fortune",text:"Land A High-Paying Job",points:15},{id:"d1_025",type:"fortune",text:"Invest In A Booming Business",points:15},{id:"d1_026",type:"fortune",text:"Receive A Generous Gift From Your Best Friend",points:5},{id:"d1_027",type:"fortune",text:"Discover A Hidden Talent",points:5},{id:"d1_028",type:"fortune",text:"Start A Lucrative Side Hustle",points:5},{id:"d1_029",type:"lifestyle",text:"You Host Charity Galas For Non-Profit Organizations",points:25},{id:"d1_030",type:"lifestyle",text:"Become A World Renown Artist",points:25},{id:"d1_031",type:"lifestyle",text:"Become A Highly-Respected Doctor",points:25},{id:"d1_032",type:"lifestyle",text:"Create Cutting-Edge Software",points:20},{id:"d1_033",type:"lifestyle",text:"Design Architectural Masterpieces",points:20},{id:"d1_034",type:"lifestyle",text:"Become A Popular Content Creator",points:20},{id:"d1_035",type:"lifestyle",text:"Write A Best-Selling Novel Or Memoir",points:15},{id:"d1_036",type:"lifestyle",text:"Launch A Popular Podcast",points:15},{id:"d1_037",type:"lifestyle",text:"Travel The World And Share Your Experiences",points:10},{id:"d1_038",type:"lifestyle",text:"Create And Sell Urban Gardening Kits",points:15},{id:"d1_039",type:"lifestyle",text:"Design And Market Unique Board Games",points:15},{id:"d1_040",type:"lifestyle",text:"Explore The Seven Seas On A Private Yacht",points:10},{id:"d1_041",type:"lifestyle",text:"Master Homebrewing And Share Your Craft",points:10},{id:"d1_042",type:"lifestyle",text:"Restore And Sell Vintage Cars",points:10},{id:"d1_043",type:"lifestyle",text:"Teach And Sell Scuba Diving Experiences",points:10},{id:"d1_044",type:"lifestyle",text:"Learn Calligraphy And Sell Custom Artwork",points:10},{id:"d1_045",type:"lifestyle",text:"Become A Talented Amateur Photographer",points:10},{id:"d1_046",type:"lifestyle",text:"Indulge In Gourmet Culinary Tours Around The Globe",points:10},{id:"d1_047",type:"lifestyle",text:"Quit Your Job To Become A Full-Time Conspiracy Theorist",points:-20},{id:"d1_048",type:"lifestyle",text:"Launch a Detective Agency for Lost Socks",points:10},{id:"d1_049",type:"lifestyle",text:"Doing World Tours Of Haunted Dollhouses",points:-20},{id:"d1_050",type:"lifestyle",text:"Participate In Illegal Street Racing",points:-15},{id:"d1_051",type:"lifestyle",text:"Pursue A Career As A Professional Couch Potato",points:-15},{id:"d1_052",type:"lifestyle",text:"Start A Collection Of Bizzare And Venomous Pets",points:-10},{id:"d1_053",type:"lifestyle",text:"Set a World Record for Most Expired Food Consumed",points:-15},{id:"d1_054",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_055",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_056",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_057",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0},{id:"d1_058",type:"action",text:"Wild Card",description:"Invoke immediately or hold for the right moment.",points:0}],M_=["fortune","vice","badbreak","lifestyle","action"],Sc={master:v_,deck1:S_,callCycle:M_},y_=new hf,Xi={},ba=new Map,E_={fortune:"/assets/templates/fortune_blank.png",vice:"/assets/templates/vice_blank.png",vice_n10:"/assets/templates/vice_n10.png",badbreak:"/assets/templates/badbreak_blank.png",life_p25:"/assets/templates/lifestyle_p25.png",life_p20:"/assets/templates/lifestyle_p20.png",life_p10:"/assets/templates/lifestyle_p10.png",life_n10:"/assets/templates/lifestyle_n10.png",life_n15:"/assets/templates/lifestyle_n15.png",wild_trade:"/assets/templates/wild_trade.png",wild_hijack:"/assets/templates/wild_hijack.png",wild_pass:"/assets/templates/wild_pass.png",wild_virtue:"/assets/templates/wild_virtue.png",wild_bury:"/assets/templates/wild_bury.png",back:"/assets/templates/docx_image3.png"};function b_(){return Promise.all(Object.entries(E_).map(([i,e])=>new Promise(t=>{y_.load(e,n=>{n.colorSpace=Ft,Xi[i]=n.image,t()},void 0,()=>t())})))}function T_(i){return i>=25?"life_p25":i>=18?"life_p20":i>=5?"life_p10":i>=-12?"life_n10":"life_n15"}function A_(i=""){const e=i.toLowerCase();return e.includes("swap")?"wild_trade":e.includes("hijack")?"wild_hijack":e.includes("pass")?"wild_pass":e.includes("virtue")?"wild_virtue":e.includes("bury")?"wild_bury":"wild_trade"}function Or(i,e,t){const n=document.createElement("canvas");n.width=1,n.height=1;const s=n.getContext("2d");s.drawImage(i,Math.floor(e),Math.floor(t),1,1,0,0,1,1);const r=s.getImageData(0,0,1,1).data;return`rgb(${r[0]},${r[1]},${r[2]})`}function kd(i,e,t,n,s,r,a){const o=e.toUpperCase().split(/\s+/),l=[];let c="";for(const d of o){const u=c?`${c} ${d}`:d;i.measureText(u).width>t&&c?(l.push(c),c=d):c=u}if(c&&l.push(c),l.length>n){const d=l.slice(0,n);let u=d[n-1];for(;i.measureText(u+"…").width>t&&u.length>4;)u=u.slice(0,-1);d[n-1]=u+"…",l.length=0,l.push(...d)}l.forEach((d,u)=>i.fillText(d,a,s+u*r))}function zd(i,e,t,n,s,r="#253b3a"){const[a,o,l,c]=s;i.save(),i.font=`900 ${Math.round(e*.082)}px 'Trebuchet MS', sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=e*.01,i.strokeStyle=r,i.strokeText(n,a+l/2,o+c/2),i.fillStyle="#fffdf0",i.fillText(n,a+l/2,o+c/2),i.restore()}function w_(i){const e=Xi.fortune;if(!e)return null;const t=e.width,n=e.height,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");r.drawImage(e,0,0);const a=Or(e,t*.5,n*.53),o=Or(e,t*.2,n*.1);r.fillStyle=a,r.fillRect(t*.14,n*.54,t*.72,n*.2);for(let c=0;c<500;c++)r.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,r.fillRect(t*.14+Math.random()*t*.72,n*.54+Math.random()*n*.2,3,3);r.fillStyle=o,r.fillRect(t*.05,n*.055,t*.38,n*.115);const l=`${i.points>=0?"+":""}${i.points} pts`;return zd(r,t,n,l,[t*.05,n*.055,t*.38,n*.115]),r.fillStyle="#1b2222",r.font=`800 ${Math.round(t*.052)}px 'Trebuchet MS', sans-serif`,r.textAlign="center",kd(r,i.text,t*.66,4,n*.6,n*.05,t/2),s}function R_(i){if(i.type==="action"){const p=A_(i.text);if(Xi[p])return Xi[p]}let e="fortune";i.type==="lifestyle"?e=T_(i.points):i.type==="vice"?e=i.points>=-10?"vice_n10":"vice":i.type==="badbreak"&&(e="badbreak");const t=Xi[e]||Xi.fortune;if(!t)return w_(i);const n=t.width,s=t.height,r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.drawImage(t,0,0);let o,l,c,d,u;i.type==="fortune"?(o=[n*.04,s*.05,n*.4,s*.13],d=[n*.14,s*.54,n*.72,s*.21],l=[n*.5,s*.52],c=[s*.6,s*.052],u="#1b2222"):i.type==="lifestyle"?(o=[n*.26,s*.85,n*.48,s*.105],d=[n*.14,s*.55,n*.72,s*.22],l=[n*.5,s*.52],c=[s*.6,s*.054],u="#1b2222"):i.type==="badbreak"?(o=[n*.04,s*.05,n*.4,s*.13],d=[n*.15,s*.55,n*.7,s*.22],l=[n*.5,s*.52],c=[s*.6,s*.054],u="#1b2222"):(o=[n*.54,s*.855,n*.42,s*.115],d=[n*.15,s*.55,n*.7,s*.22],l=[n*.5,s*.52],c=[s*.6,s*.054],u="#f7f3ea");const h=Or(t,o[0]+12,o[1]+12);a.fillStyle=h,a.fillRect(...o);const f=`${i.points>=0?"+":""}${i.points} pts`;zd(a,n,s,f,o,i.type==="vice"?"#1b2222":"#253b3a"),a.fillStyle=Or(t,l[0],l[1]),a.fillRect(...d);for(let p=0;p<600;p++)a.fillStyle=`rgba(0,0,0,${Math.random()*.025})`,a.fillRect(d[0]+Math.random()*d[2],d[1]+Math.random()*d[3],3,3);return a.fillStyle=u,a.font=`800 ${Math.round(n*.052)}px 'Trebuchet MS', sans-serif`,a.textAlign="center",kd(a,i.text,n*.68,4,c[0],c[1],n/2),r}function Hd(i){if(ba.has(i.id))return ba.get(i.id);const e=R_(i);let t;return e instanceof HTMLCanvasElement?t=new Os(e):(t=new Vt(e),t.needsUpdate=!0),t.colorSpace=Ft,t.minFilter=Jn,t.magFilter=Xt,t.anisotropy=16,t.needsUpdate=!0,ba.set(i.id,t),t}function C_(i){const e=Hd(i);return e.image instanceof HTMLCanvasElement?e.image.toDataURL("image/jpeg",.86):e.image.src}const Ta=new Map;function P_(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Os(n);return s.colorSpace=Ft,s.minFilter=Jn,s.magFilter=Xt,s.generateMipmaps=!0,s.anisotropy=16,s.needsUpdate=!0,s}function jn(i,e,t,n){return Ta.has(i)||Ta.set(i,P_(e,t,n)),Ta.get(i)}function kn(i="#f0e2c6",e="#d8c8a6",t="#c4b392"){return jn("tile_"+i+e,512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);const a=4,o=s/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){n.fillStyle=(c+l)%2?i:e,n.fillRect(c*o+3,l*o+3,o-6,o-6);for(let d=0;d<60;d++)n.fillStyle=`rgba(90,70,40,${Math.random()*.04})`,n.fillRect(c*o+4+Math.random()*(o-8),l*o+4+Math.random()*(o-8),2,2)}})}const Mc=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function Gd(i,e="#253b3a",t="#f3e7d0",n=2048,s=384,r=108){const a=Mc(e),o=Mc(t);return jn("chalk_"+i+a+o,n,s,(l,c,d)=>{l.fillStyle=a,l.fillRect(0,0,c,d);for(let m=0;m<800;m++)l.fillStyle=`rgba(255,255,255,${Math.random()*.025})`,l.fillRect(Math.random()*c,Math.random()*d,2,2);for(let m=0;m<8;m++)l.fillStyle=`rgba(255,255,255,${.006+Math.random()*.012})`,l.beginPath(),l.ellipse(Math.random()*c,Math.random()*d,50+Math.random()*120,14,Math.random(),0,Math.PI*2),l.fill();let u=r;for(l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;l.measureText(i).width>c-90&&u>22;)u-=3,l.font=`${u}px "Patrick Hand", "Comic Sans MS", cursive`;const h=i.split(/\s+/),f=h.map(m=>l.measureText(m).width),p=f.reduce((m,S)=>m+S,0)+(h.length-1)*u*.26;let v=c/2-p/2;l.textAlign="center",l.textBaseline="middle",h.forEach((m,S)=>{l.save(),l.translate(v+f[S]/2,d/2+(Math.random()-.5)*u*.12),l.rotate((Math.random()-.5)*.09),l.lineWidth=Math.max(3,u*.1),l.lineJoin="round",l.strokeStyle=o,l.strokeText(m,0,0),l.fillStyle=o,l.fillText(m,0,0),l.restore(),v+=f[S]+u*.26}),l.strokeStyle="#f4cd68",l.lineWidth=6,l.lineCap="round",l.beginPath();const g=d*.78;l.moveTo(c*.18,g);for(let m=c*.18;m<=c*.82;m+=24)l.lineTo(m,g+Math.sin(m*.045)*4);l.stroke()})}function L_(i,e,t,n,s="stars"){return jn("cereal_"+i,512,640,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=n,r.fillRect(0,0,a,110),r.strokeStyle="#253b3a",r.lineWidth=10,r.strokeRect(6,6,a-12,o-12),r.fillStyle="#f3e7d0",r.fillRect(0,100,a,12),r.fillRect(0,o-40,a,12),r.save(),r.fillStyle="#fff6df",r.strokeStyle="#253b3a",r.lineWidth=5;for(let c=0;c<11;c++){const d=60+Math.random()*(a-120),u=160+Math.random()*(o-260),h=10+Math.random()*16;if(s==="o")r.beginPath(),r.arc(d,u,h,0,Math.PI*2),r.stroke();else if(s==="wedges")r.beginPath(),r.moveTo(d-h,u+h),r.lineTo(d+h,u+h),r.lineTo(d,u-h),r.closePath(),r.fill(),r.stroke();else{r.beginPath();for(let f=0;f<10;f++){const p=f*Math.PI/5,v=f%2?h*.45:h;f?r.lineTo(d+Math.cos(p)*v,u+Math.sin(p)*v):r.moveTo(d+Math.cos(p)*v,u+Math.sin(p)*v)}r.closePath(),r.fill(),r.stroke()}}r.restore(),r.textAlign="center",r.fillStyle="#fffdf0",r.strokeStyle="#253b3a",r.lineWidth=8;let l=74;for(r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.measureText(i).width>a-40&&l>30;)l-=3,r.font=`900 ${l}px "Trebuchet MS", sans-serif`;r.strokeText(i,a/2,78),r.fillText(i,a/2,78),r.fillStyle="#253b3a",r.beginPath(),r.moveTo(a*.22,o*.63),r.quadraticCurveTo(a*.5,o*.78,a*.78,o*.63),r.lineTo(a*.72,o*.72),r.quadraticCurveTo(a*.5,o*.8,a*.28,o*.72),r.closePath(),r.fill(),r.fillStyle="#253b3a",r.font='900 32px "Trebuchet MS", sans-serif',r.fillText(e,a/2,o*.88)})}function vi(i,e,t="#f3e7d0",n="#2f7d79"){return jn("label_"+i,256,256,(s,r,a)=>{s.fillStyle=t,s.fillRect(0,0,r,a),s.fillStyle=n,s.fillRect(0,0,r,54),s.fillRect(0,a-34,r,34),s.strokeStyle="#253b3a",s.lineWidth=7,s.strokeRect(5,5,r-10,a-10),s.fillStyle="#fffdf0",s.textAlign="center",s.font='900 28px "Trebuchet MS", sans-serif',s.fillText(i,r/2,38),s.fillStyle="#253b3a",s.font='800 26px "Trebuchet MS", sans-serif',s.fillText(e,r/2,a*.58)})}function cn(i="#c69a62"){return jn("wood_"+i,256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);for(let s=0;s<50;s++){e.strokeStyle=`rgba(80,50,20,${.03+Math.random()*.06})`,e.lineWidth=1+Math.random()*3,e.beginPath();const r=Math.random()*n;e.moveTo(0,r),e.bezierCurveTo(t*.3,r+6,t*.6,r-6,t,r+2),e.stroke()}})}function I_(i="#c99a68"){return jn("woodpanel_"+i,512,512,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);const s=12,r=t/s;for(let a=0;a<s;a++){const o=.92+a*7%5*.035;e.fillStyle=`rgba(${Math.round(201*o)},${Math.round(154*o)},${Math.round(104*o)},1)`,e.fillRect(a*r+2,0,r-4,n),e.fillStyle="rgba(60,38,20,.45)",e.fillRect(a*r,0,2,n),e.fillRect(a*r+r-2,0,2,n);for(let l=0;l<10;l++){e.strokeStyle=`rgba(80,48,22,${.03+Math.random()*.05})`,e.lineWidth=1+Math.random()*2;const c=a*r+6+Math.random()*(r-12);e.beginPath(),e.moveTo(c,0),e.bezierCurveTo(c+5,n*.3,c-5,n*.7,c+2,n),e.stroke()}e.fillStyle="rgba(50,34,20,.5)";for(const l of[12,n-12])e.beginPath(),e.arc(a*r+r/2,l,2.5,0,Math.PI*2),e.fill()}})}function yc(i="#2d3a4a",e="#6a7686"){return jn("pin_"+i+e,256,256,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.strokeStyle=e,t.lineWidth=3;for(let r=10;r<n;r+=26)t.beginPath(),t.moveTo(r,0),t.lineTo(r,s),t.stroke()})}function Fr(i="#d97a6c",e="#f3e7d0"){return jn("awning_"+i+e,512,256,(t,n,s)=>{for(let r=0;r<n;r+=64)t.fillStyle=r/64%2?i:e,t.fillRect(r,0,64,s);t.strokeStyle="#253b3a",t.lineWidth=6,t.beginPath(),t.moveTo(0,s-10),t.lineTo(n,s-10),t.stroke()})}function D_(){return jn("rind",512,512,(i,e,t)=>{const n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#f7c85c"),n.addColorStop(.5,"#efb03b"),n.addColorStop(1,"#d99224"),i.fillStyle=n,i.fillRect(0,0,e,t);for(let s=0;s<900;s++)i.fillStyle=`rgba(140,80,10,${Math.random()*.05})`,i.fillRect(Math.random()*e,Math.random()*t,3,3)})}function Pe(i,e={}){return new st({color:i,roughness:e.roughness??.8,metalness:e.metalness??.04,...e})}function je(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new oe(new It(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Gt(i,e,t,n,s=0,r=0,a=0,o=16){const l=new oe(new Wt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function gn(i,e,t,n,s,r,a,o,l=70){const c=new oe(new an(e,t),new sn({toneMapped:!1,map:Gd(i,n,s,1024,192,l),side:bt}));return c.position.set(r,a,o),c}function Vr(i,e,t,n,s,r=6.2){i.add(je(20,.2,22,new st({map:e,roughness:.85}),0,-.1,0,!1));const a=Pe(t);i.add(je(20,r,.3,a,0,r/2,-10.8,!1)),i.add(je(.3,r,22,a,-9.9,r/2,0,!1)),i.add(je(.3,r,22,a,9.9,r/2,0,!1)),i.add(je(20,.28,.34,Pe(s),0,2.3,-10.6)),i.add(gn(n,7.4,1.25,2439994,15984592,0,r-.85,-10.58,64))}function Vd(i,e,t,n,s,r,a){const o=Pe(2439994),l=Pe(cn(r));for(const c of[-s/2+.2,0,s/2-.2])i.add(je(.1,n*.98+.3,.1,o,e-.55,(n*.98+.3)/2,c+t)),i.add(je(.1,n*.98+.1,.1,o,e+.55,(n*.98+.3)/2,c+t));for(let c=0;c<n;c++){const d=.42+c*.98;i.add(je(1.24,.09,s,l,e,d,t)),a&&a(i,e,d+.09,t,s,c)}}function Wd(i,e,t){for(const[n,s]of t){i.add(Gt(.02,.02,.9,Pe(2439994),n,5,s));const r=new oe(new wt(.24,16,12),Pe(e,{emissive:e,emissiveIntensity:.55}));r.position.set(n,4.5,s),i.add(r)}}function Xd(i,e=16043368){for(let t=0;t<13;t++){const n=new oe(new wt(.06,8,6),Pe(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-6.4+t*1.05,4.5-Math.sin(t/12*Math.PI)*.45,-7.2),i.add(n)}}function N_(i){Vr(i,kn("#fbe9ef","#f6dbe4","#e8bccd"),16773875,"SCOOP & SMILE · ICE CREAM",16033469),i.add(gn("SAMPLE THE SCOOPS",2.6,.5,16033469,"#253b3a",-4.6,3.6,-10.57)),i.add(gn("WAFFLE CONES!",2.6,.5,10148296,"#253b3a",4.6,3.6,-10.57));const e=[16172738,15971008,15378120,14133464,12039908];for(let s=0;s<5;s++)i.add(je(.92,.95,1.5,Pe(e[s],{roughness:.55}),-2.1+s*1.05,.48,-6.3));i.add(je(5.3,.12,1.65,Pe(16775922,{roughness:.4}),0,1.02,-6.3));const t=[16377766,16167108,11985097,14136296,15976074,15262680];for(let s=0;s<6;s++){const r=Gt(.3,.28,.14,Pe(12568780,{metalness:.5}),-2+s%3*1.35,1.1,-6.5+Math.floor(s/3)*.55,18);i.add(r);for(let a=0;a<3;a++){const o=new oe(new wt(.16,12,10),Pe(t[s],{roughness:.7}));o.position.set(r.position.x+(a-1)*.16,1.24,r.position.z),o.castShadow=!0,i.add(o)}}for(let s=0;s<8;s++){const r=new oe(new An(.1,.3,12),Pe(14197598));r.position.set(2.6+s%4*.22,1.18,-6.7+Math.floor(s/4)*.3),r.rotation.x=Math.PI,i.add(r)}const n=[16033469,10148296,16043368,9260467];for(let s=0;s<4;s++){i.add(Gt(.16,.16,.34,Pe(15398644,{transparent:!0,opacity:.55,roughness:.1}),3.1+s*.4,1.2,-5.4));for(let r=0;r<5;r++){const a=je(.05,.05,.05,Pe(n[s]),3.1+(s-2)*.04+(Math.random()-.5)*.2,1.08+r*.05,-5.4,!1);i.add(a)}}for(const[s,r]of[[-4.2,3.2],[4.4,4],[-5,-2.5]])i.add(Gt(.06,.06,.78,Pe(16033469),s,.39,r)),i.add(Gt(.62,.62,.08,Pe(16775922,{roughness:.4}),s,.8,r,20));i.add(je(14,.5,.06,Pe(16043368),0,3.3,-10.55,!1)),Wd(i,16769712,[[-3.5,-4],[0,-4],[3.5,-4]])}function U_(i){Vr(i,kn("#d9cde4","#c7b6d8","#a997bd"),15260911,"MOON & MANTLE · CRYSTALS & REIKI",9260467,6.6),i.add(gn("AMETHYST · ROSE QUARTZ · CITRINE",3,.5,9260467,"#fff",-4.4,3.6,-10.57,46)),i.add(gn("REIKI SESSIONS",2.4,.5,16043368,"#253b3a",4.4,3.6,-10.57,56));const e=[10186179,15181764,16044938,8376772,9680866,14275302];for(const n of[-6.4,-8.2,6.4,8.2])Vd(i,n,-1,4,13,"#6b5b6e",(s,r,a,o,l,c)=>{for(let d=0;d<11;d++){const u=o-l/2+.7+d*1.2,h=e[(d+c+n)%e.length];if((d+c)%3===0){const f=new oe(new An(.16,.55,6),Pe(h,{roughness:.2,metalness:.1,transparent:!0,opacity:.9}));f.position.set(r,a+.28,u),f.castShadow=!0,s.add(f)}else{const f=new oe(new zr(.14+d%3*.03,0),Pe(h,{roughness:.25}));f.position.set(r,a+.12,u),f.castShadow=!0,s.add(f)}}});for(let n=0;n<12;n++){const s=.2+n%4*.11;i.add(Gt(.09,.09,s,Pe(16181200),-3+n*.55,1+s/2,-9.9));const r=new oe(new wt(.035,8,6),Pe(16765286,{emissive:16756794,emissiveIntensity:1.2}));r.position.set(-3+n*.55,1.02+s,-9.9),i.add(r)}i.add(Gt(.42,.3,.22,Pe(13214537,{metalness:.6,roughness:.3}),-2.6,1.18,-5.2,20)),i.add(je(2,.12,1.4,Pe(cn("#7a6758")),2.4,.86,-5.2));for(let n=0;n<5;n++){const s=je(.3,.02,.46,Pe(15984592),1.9+n*.28,.94,-5.2,!1);s.rotation.y=(n-2)*.12,i.add(s)}const t=new oe(new Tn(.7,.09,10,28,Math.PI*1.3),Pe(16043368,{metalness:.5}));t.position.set(0,4.6,-10.5),t.rotation.z=-.4,i.add(t);for(const[n,s]of[[-5.6,4.2],[-4.2,4.8]]){const r=Gt(.55,.55,.16,Pe(11967188),n,.1,s,20);i.add(r)}}function O_(i){Vr(i,kn("#f6e3e9","#ecd2dc","#dcb8c6"),16774642,"SWEET PEACH · CAKES & PASTRIES",14913445);const e=new oe(new Tn(2.2,.22,10,32,Math.PI),Pe(15976916));e.position.set(0,2.6,-10.4),i.add(e),i.add(je(4.8,1,1.2,Pe(16445931),0,.5,-6.4)),i.add(je(4.9,.9,1.25,Pe(13625060,{transparent:!0,opacity:.35,roughness:.1}),0,1.45,-6.4));const t=[16176864,16049072,14084304,15061742];for(let n=0;n<4;n++){const s=-1.8+n*1.2;i.add(Gt(.38,.42,.22,Pe(16777215),s,1.06,-6.4,18)),i.add(Gt(.32,.36,.2,Pe(t[n]),s,1.25,-6.4,18)),i.add(Gt(.2,.24,.18,Pe(t[n]),s,1.44,-6.4,18));const r=new oe(new wt(.07,10,8),Pe(14241628));r.position.set(s,1.58,-6.4),i.add(r)}for(let n=0;n<3;n++){const s=new oe(new An(.12,.36,12),Pe(15984592));s.position.set(-3.2+n*.3,1.2,-5.2),s.rotation.x=Math.PI,i.add(s)}i.add(Gt(.5,.5,.08,Pe(16043368,{metalness:.4}),3,1,-5,20)),i.add(je(3.4,.12,.7,Pe(cn("#c69a62")),4.2,.92,2.6)),i.add(gn("SWEET PEACH",3.2,.6,14913445,"#fff",0,4.5,-10.5,76)),Wd(i,16767392,[[-3,-4],[3,-4]])}function Yd(i,e){const t=new oe(new an(60,26),new sn({color:1846342,side:bt}));t.position.set(0,11,-19),i.add(t),i.add(je(40,2.6,.6,Pe(3104074),0,1.3,-13.5)),i.add(je(40,.45,.7,Pe(e),0,2.35,-13.4));for(const s of[-1,1])for(let r=0;r<4;r++){const a=s*(7.5+r*1.15),o=.55+r*.62;i.add(je(1.15,.22,17,Pe(r%2?9133628:10316613),a,o,0));for(let l=0;l<9;l++){const c=new oe(new Br(.16,.22,4,8),Pe([16043368,14252652,4038347,15984592][l%4]));c.position.set(a,o+.36,-7+l*1.7),i.add(c)}}for(let s=0;s<3;s++)i.add(je(20,.22,1.1,Pe(9133628),0,.55+s*.62,-11-s*1.1));const n=je(5.2,2.4,.3,Pe(1909284),0,4.6,-13.1);i.add(n),i.add(je(4.6,.35,.06,Pe(e,{emissive:e,emissiveIntensity:.4}),0,5.1,-12.92,!1));for(let s=0;s<6;s++)i.add(je(.45,.45,.06,Pe(16043368,{emissive:16043368,emissiveIntensity:.35}),-1.7+s*.7,4.3,-12.92,!1));for(const s of[-11,11]){i.add(Gt(.12,.16,8,Pe(5989480),s,4,-9));const r=je(2.4,.7,.4,Pe(15266047,{emissive:14215423,emissiveIntensity:.7}),s,8.1,-9);i.add(r)}}function F_(i){i.add(je(20,.2,22,new st({map:kn("#6f7375","#666a6c","#585c5e"),roughness:.95}),0,-.1,0,!1)),Yd(i,14241597);const e=Pe(15909198,{roughness:.55});i.add(je(6.4,3.2,2.6,e,0,1.7,-7.6)),i.add(je(6.6,.18,2.8,Pe(15246636),0,3.35,-7.6)),i.add(je(4.2,1.6,.1,Pe(1911852),0,2.1,-6.27,!1));const t=new oe(new It(5,.1,1.3),new st({map:Fr("#d94f3d","#f6e7c8")}));t.position.set(0,3,-5.6),t.rotation.x=.28,t.castShadow=!0,i.add(t),i.add(gn("TACOS · 3 FOR $5 · FRESH DAILY",4,.7,2439994,16043368,0,4.1,-6.2,48)),i.add(je(4.6,.12,.7,Pe(cn("#b88953")),0,1.28,-5.9));for(let n=0;n<5;n++)i.add(Gt(.11,.11,.24,Pe([14241597,15246636,8368233,12597547,16043368][n]),-1.7+n*.85,1.46,-5.9));i.add(je(1.6,.1,.6,Pe(4869970,{metalness:.5}),1.5,1.42,-6));for(let n=0;n<12;n++){const s=new oe(new wt(.09,8,6),Pe(15895595));s.position.set(-2.6+n*.48,3.2-Math.sin(n/11*Math.PI)*.25,-5.55),i.add(s)}for(const n of[1.5,4]){i.add(je(3,.12,1,Pe(cn("#a87c4c")),-3.6,.8,n)),i.add(je(3,.12,1,Pe(cn("#a87c4c")),3.6,.8,n));for(const s of[-4.6,-2.6,2.6,4.6])i.add(je(.12,.8,.12,Pe(7032628),s,.4,n))}Xd(i,16764006),i.add(gn("THE WHEEL & WRAP · STREET KITCHEN",7,1,2439994,16043368,0,5.3,-10.6,50))}function B_(i){i.add(je(20,.2,22,new st({map:kn("#dfe8d8","#d0dcc9","#b8c6b0"),roughness:.9}),0,-.1,0,!1)),Yd(i,9425077);const e=Pe(9425077,{roughness:.5});i.add(je(6,3,2.5,e,0,1.6,-7.6)),i.add(je(6.2,.18,2.7,Pe(7059096),0,3.15,-7.6)),i.add(je(4,1.5,.1,Pe(1911852),0,2.05,-6.32,!1));const t=new oe(new It(4.8,.1,1.2),new st({map:Fr("#f2a65a","#f7f1df")}));t.position.set(0,2.9,-5.6),t.rotation.x=.3,i.add(t),i.add(gn("SQUEEZE · BLEND · SMILE",4.2,.65,3112313,"#fff",0,3.9,-6.2,54)),i.add(je(4.4,.12,.65,Pe(cn("#c69a62")),0,1.25,-5.9));for(let s=0;s<3;s++)i.add(Gt(.18,.16,.3,Pe(15398644,{transparent:!0,opacity:.6}),-1.4+s*1.4,1.48,-5.9)),i.add(je(.16,.12,.16,Pe(12568780,{metalness:.4}),-1.4+s*1.4,1.7,-5.9));const n=[15902298,14241628,10212203,15909198];for(let s=0;s<4;s++){const r=-4.5+s*3;i.add(je(1.3,.42,.9,Pe(cn("#b88953")),r,.32,-4.4));for(let a=0;a<7;a++){const o=new oe(new wt(.13,10,8),Pe(n[s]));o.position.set(r-.45+a%4*.28,.58+Math.floor(a/4)*.16,-4.6+Math.floor(a/4)*.3),o.castShadow=!0,i.add(o)}}for(let s=0;s<6;s++)i.add(Gt(.08,.06,.24,Pe(16249311),2.2,1.5+s*.02,-5.7,10));Xd(i,11069135),i.add(gn("FRESH SQUEEZE CORNER",6.6,.9,2439994,9425077,0,5.1,-10.6,56))}function k_(i){Vr(i,kn("#d8c3a5","#c9b291","#a68d6e"),15326406,"THE READING NOOK · BOOKS & RECORDS",10185546),i.add(gn("STAFF PICKS · USED & NEW",3,.5,10185546,"#fff",-4.4,3.6,-10.57,48)),i.add(gn("LISTENING CORNER",2.6,.5,4038347,"#fff",4.4,3.6,-10.57,54));const e=[12872538,6130294,13738570,7045032,10185626,11903367];for(const n of[-6.2,-8.2,6.2,8.2])Vd(i,n,-1,4,13,"#8b6547",(s,r,a,o,l,c)=>{for(let d=0;d<15;d++){const u=o-l/2+.5+d*.82,h=.3+(d*3+c)%4*.07,f=je(.22,h,.5,Pe(e[(d+c+n)%e.length]),r,a+h/2,u);f.rotation.z=d%7===0?.12:0,s.add(f)}});i.add(je(3.2,.12,1.8,Pe(cn("#a87c4c")),0,.92,0));for(let n=0;n<6;n++){const s=je(.7,.04,.5,Pe(e[n]),-1.1+n%3*1.1,1,-.4+Math.floor(n/3)*.8,!1);s.rotation.y=(n-2)*.08,i.add(s)}i.add(je(1.1,.5,1.1,Pe(8084108,{roughness:.95}),-5.4,.35,3.8)),i.add(je(1,.7,.2,Pe(8084108),-5.4,.75,4.3)),i.add(je(.9,.12,.7,Pe(5981750),5,1.1,-5));const t=Gt(.32,.32,.02,Pe(1909284),5,1.18,-5,24);i.add(t);for(const[n,s]of[[-3.5,-4],[0,-4],[3.5,-4]]){i.add(Gt(.02,.02,.8,Pe(2439994),n,5,s));const r=new oe(new An(.36,.28,14),Pe(15255946,{emissive:15255946,emissiveIntensity:.35}));r.position.set(n,4.5,s),r.rotation.x=Math.PI,i.add(r)}}const z_={ice:N_,crystal:U_,cake:O_,taco:F_,juice:B_,books:k_};function H_(i,e){const t=z_[i];t&&t(e)}function G_(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}const us="#253b3a";function V_(i,e,t,n=1024,s=288){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d");a.fillStyle=e,a.beginPath(),a.moveTo(8,14),a.lineTo(n-14,6),a.lineTo(n-6,s-14),a.lineTo(n*.62,s-5),a.lineTo(n*.3,s-8),a.lineTo(6,s-10),a.closePath(),a.fill();for(let c=0;c<500;c++)a.fillStyle=`rgba(90,65,35,${Math.random()*.035})`,a.fillRect(Math.random()*n,Math.random()*s,2,2);a.save(),a.translate(52,8),a.rotate(-.35),a.fillStyle="rgba(244,237,214,.7)",a.fillRect(-28,-7,56,14),a.restore(),a.save(),a.translate(n-52,s-8),a.rotate(.3),a.fillStyle="rgba(244,237,214,.65)",a.fillRect(-28,-7,56,14),a.restore();let o=92;for(a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.measureText(i).width>n-54&&o>22;)o-=3,a.font=`${o}px "Patrick Hand", "Comic Sans MS", cursive`;a.textAlign="center",a.textBaseline="middle",a.lineWidth=Math.max(3,o*.1),a.lineJoin="round",a.strokeStyle=t,a.strokeText(i,n/2,s/2),a.fillStyle=t,a.fillText(i,n/2,s/2),a.strokeStyle="#d97a6c",a.lineWidth=4,a.beginPath();for(let c=0;c<8;c++){const d=c*Math.PI/4,u=c%2?4:10,h=n-40,f=22;c?a.lineTo(h+Math.cos(d)*u,f+Math.sin(d)*u):a.moveTo(h+Math.cos(d)*u,f+Math.sin(d)*u)}a.closePath(),a.stroke();const l=new Os(r);return l.colorSpace=Ft,l}function pr(i,e,t,n,s,r,a,o,l,c=0){const d=new oe(new an(o,l),new sn({toneMapped:!1,map:V_(e,t,n),side:bt}));return d.position.set(s,r,a),d.rotation.y=c,i.add(d),d}const Ec=[["LOST SOCKS DETECTIVE AGENCY","NO BAD DECISIONS","PROFESSIONAL COUCH POTATO"],["SHADY CRYPTO NOT ACCEPTED","EVERYTHING MUST GO","EMPLOYEES ONLY"],["BURNING BONUSES","ASK ABOUT OUR GNOMES","CAFFEINE IS A VIRTUE"],["BALANCED LIFE IN PROGRESS","JACKPOT TUESDAY","WIN A LUXURY VACATION"],["ONE SCOOP = ONE CHOICE","FREE SPRINKLES FRIDAY","CONE-SEQUENCE: DELICIOUS"],["AURA PHOTOS WHILE YOU WAIT","SAGE SALE TODAY","NO REFUNDS ON VIRTUES"],["CAKE +25 PTS","FROSTING IS A LIFESTYLE","EAT THE RIND, GAIN WISDOM"],["FRESH TORTILLAS 24/7","ELOTE IS A LIFESTYLE","TIP YOUR BANKER"],["SQUEEZE THE DAY","BLEND RESPONSIBLY","NO ADDED SUGAR, HONEST"],["BOOKS: 3 FOR $5","PLEASE RETURN ON TIME","SILENCE IS A VIRTUE"]],bc=["#f4cd68","#8d4db3","#d97a6c","#3d9ecb","#f4a6bd","#9ad9c8","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function Aa(i,e,t,n,s){if(!n.length)return;const r=new Ss(e,t,n.length),a=new Zt,o=new nt;n.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,l.ry||0,0),a.scale.set(l.sx??l.s??1,l.sy??l.s??1,l.sz??l.s??1),a.updateMatrix(),r.setMatrixAt(c,a.matrix),s&&(o.setHex(s[c]),r.setColorAt(c,o))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!0,r.receiveShadow=!0,i.add(r)}function W_(i,e,t=1){const n=G_(t*7919+13),s=Ec[e%Ec.length],r=bc[e%bc.length],a=e===7||e===8;a||s.forEach((S,E)=>{pr(i,S,E===1?r:E===0?us:"#f6f0e0",E===0?"#f4cd68":E===1?"#fffdf0":us,-5.6+E*5.6,4.24,-10.52,3.3,.52)}),a||pr(i,["TODAY ONLY · 25% OFF","BUY 2 GET 1","SPECIAL: 99¢","FRESH DAILY","ALL SALES FINAL","DOUBLE POINTS","FREE SAMPLE","CASH ONLY","OPEN 24 HR","MEMBER DEAL"][e%10],"#f4cd68",us,7,2.45,-10.51,2.8,.52);const o=[16043368,9260467,14252652,4038347,16033469,10148296,14913445,15909198,8376772,12872538],l=o[e%o.length],c=new ut;c.position.set(-3.9,0,-4.6);const d=new oe(new It(1.1,1.55,.8),new st({color:l,roughness:.55}));d.position.y=.78,d.castShadow=!0,c.add(d);const u=new oe(new It(.78,.55,.06),new st({color:1911852,emissive:3112313,emissiveIntensity:.35}));u.position.set(0,1.14,.43),c.add(u);for(let S=0;S<3;S++){const E=new oe(new wt(.09,12,10),new st({color:[14241597,8368233,16043368][S],roughness:.4}));E.position.set(-.27+S*.27,.62,.43),c.add(E)}pr(c,["SLUSH-E","REIKI","JUMBO","SLAM-O-MATIC","SCOOP-O-MATIC","AURA-CAM","FROST-O-MATIC","SALSA-O-MATIC","BLEND-O-MATIC","STAMP-O-MATIC"][e%10],us,"#f4cd68",0,1.56,0,1,.32),i.add(c);const h=[],f=[];for(let S=0;S<6;S++){const E=S%2?1:-1;h.push({x:E*(1.75+n()*.5),y:1.16,z:-1.3+n()*2.6,s:.14+n()*.05}),f.push([16183520,16043368,4038347,14252652][S%4])}Aa(i,new Wt(.5,.5,1,12),new st({color:16777215,roughness:.5}),h,f);const p=[],v=[];for(let S=0;S<5;S++)p.push({x:-2.2+S*1.1,y:1.06,z:-.5+n()*1.5,ry:(n()-.5)*.5}),v.push(S%2?16183520:16043368);Aa(i,new It(.34,.014,.5),new st({color:16777215,roughness:.9}),p,v);const g=[],m=[];for(let S=0;S<4;S++){const E=S%2?1:-1;g.push({x:E*(4.2+n()*3),y:.25,z:3+n()*4.5,s:.42,ry:(n()-.5)*.4}),m.push([13146986,12093270,14264428,13146986][S])}Aa(i,new It(1,1,1),new st({color:16777215,roughness:.95}),g,m),pr(i,"ORDER UP!",us,"#f4cd68",3.1,2.15,-4.55,1.3,.44)}const wa=new Map,qd=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Tc='"Patrick Hand", "Comic Sans MS", cursive',X_='"Special Elite", "Courier New", monospace';function $o(i,e,t,n){if(wa.has(i))return wa.get(i);const s=document.createElement("canvas");s.width=e,s.height=t,n(s.getContext("2d"),e,t);const r=new Os(s);return r.colorSpace=Ft,r.minFilter=Jn,r.magFilter=Xt,r.generateMipmaps=!0,r.anisotropy=16,r.needsUpdate=!0,wa.set(i,r),r}function Y_(i,e,t,n=!1){for(let s=0;s<900;s++)i.fillStyle=`rgba(${n?"255,255,255":"90,65,35"},${Math.random()*.035})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}function Ko(i,e,t,n,s,r,a,o=1){const l=qd(o+e.length*31),c=e.split(/\s+/);for(i.font=`${r}px ${Tc}`;i.measureText(e).width>s&&r>26;)r-=3,i.font=`${r}px ${Tc}`;i.textAlign="center",i.textBaseline="middle";const d=c.map(f=>i.measureText(f).width),u=d.reduce((f,p)=>f+p,0)+(c.length-1)*r*.28;let h=t-u/2;return c.forEach((f,p)=>{i.save(),i.translate(h+d[p]/2,n+(l()-.5)*r*.13),i.rotate((l()-.5)*.1),i.lineWidth=Math.max(3,r*.1),i.strokeStyle=a,i.lineJoin="round",i.strokeText(f,0,0),i.fillStyle=a,i.fillText(f,0,0),i.restore(),h+=d[p]+r*.28}),r}function $d(i,e,t,n,s=3){const r=qd(s),a=5;for(let o=0;o<a;o++){const l=30+r()*(e-60),c=o%2?20+r()*22:t-22-r()*20;if(i.strokeStyle=n[o%n.length],i.lineWidth=4,i.lineCap="round",o%3===0)i.beginPath(),i.moveTo(l-14,c),i.quadraticCurveTo(l-7,c-8,l,c),i.quadraticCurveTo(l+7,c+8,l+14,c),i.stroke();else if(o%3===1)i.beginPath(),i.arc(l,c,8,.4,Math.PI*1.7),i.stroke();else{i.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:10;d?i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h):i.moveTo(l+Math.cos(u)*h,c+Math.sin(u)*h)}i.closePath(),i.stroke()}}}function Kd(i,e={}){const{bg:t="#e8d6b2",ink:n="#253b3a",accent:s="#d97a6c",sub:r="",w:a=640,h:o=180}=e;return $o(`paper_${i}_${r}_${t}`,a,o,l=>{l.fillStyle=t,l.beginPath(),l.moveTo(8,14),l.lineTo(a-16,7),l.lineTo(a-6,o-18),l.lineTo(a*.6,o-5),l.lineTo(a*.3,o-9),l.lineTo(6,o-12),l.closePath(),l.fill(),Y_(l,a,o),l.save(),l.translate(58,10),l.rotate(-.35),l.fillStyle="rgba(244,237,214,.65)",l.fillRect(-30,-8,60,16),l.restore(),l.save(),l.translate(a-60,o-10),l.rotate(.3),l.fillStyle="rgba(244,237,214,.6)",l.fillRect(-30,-8,60,16),l.restore();const c=Ko(l,i,a/2,o*(r?.42:.5),a-70,Math.min(72,o*.42),n,i.length+2);return r&&(l.font=`26px ${X_}`,l.fillStyle=s,l.textAlign="center",l.fillText(r,a/2,o*.78)),$d(l,a,o,[s,n],i.length+11),c})}function q_(i,e={}){const{bg:t="#d97a6c",ink:n="#fffdf0",accent:s="#f4cd68",w:r=1024,h:a=256}=e;return $o(`ribbon_${i}_${t}`,r,a,o=>{o.clearRect(0,0,r,a);const l=34;o.fillStyle=t,o.beginPath(),o.moveTo(l,20),o.lineTo(r-l,20),o.lineTo(r-l,a-20),o.lineTo(l,a-20),o.closePath(),o.fill(),o.fillStyle="#a84f56",o.beginPath(),o.moveTo(l,20),o.lineTo(4,52),o.lineTo(38,80),o.lineTo(l,70),o.closePath(),o.fill(),o.beginPath(),o.moveTo(r-l,20),o.lineTo(r-4,52),o.lineTo(r-38,80),o.lineTo(r-l,70),o.closePath(),o.fill(),o.strokeStyle="rgba(255,253,240,.5)",o.lineWidth=3,o.setLineDash([10,8]),o.strokeRect(l+12,32,r-(l+12)*2,a-64),o.setLineDash([]),Ko(o,i,r/2,a/2+4,r-140,Math.min(74,a*.42),n,i.length+5),o.strokeStyle=s,o.lineWidth=4;for(const c of[70,r-70]){o.beginPath();for(let d=0;d<8;d++){const u=d*Math.PI/4,h=d%2?4:11;d?o.lineTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h):o.moveTo(c+Math.cos(u)*h,a/2+Math.sin(u)*h)}o.closePath(),o.stroke()}})}function $_(i="SLAP HERE · MATCH WINS THE PILE"){return $o("tablemat_"+i,1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle="rgba(243,231,208,.85)",e.lineWidth=10,e.setLineDash([26,18]),e.beginPath(),e.ellipse(t/2,n/2,t*.45,n*.42,0,0,Math.PI*2),e.stroke(),e.setLineDash([]),Ko(e,i,t/2,n/2,t*.78,76,"#f4cd68",i.length),$d(e,t,n,["#f4cd68","#f3e7d0","#d97a6c"],21)})}const Ac=[{key:"fortune",label:"FORTUNE",color:16043368,ink:"#253b3a",accent:"#d97a6c"},{key:"vice",label:"VICE",color:9260467,ink:"#fffdf0",accent:"#f4cd68"},{key:"badbreak",label:"BAD BREAK",color:13222596,ink:"#253b3a",accent:"#3d9ecb"},{key:"lifestyle",label:"LIFESTYLE",color:14252652,ink:"#fffdf0",accent:"#f4cd68"},{key:"action",label:"WILD",color:4038347,ink:"#fffdf0",accent:"#f4cd68"}];function En(i,e={}){return new st({color:i,roughness:.65,...e})}function mr(i,e,t,n,s,r,a){const o=new oe(new It(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function K_(i){const e=new ut;i.add(e);const t=[],n=[],s=[-Math.PI/2,-Math.PI/2+2*Math.PI/5,-Math.PI/2+4*Math.PI/5,-Math.PI/2+6*Math.PI/5,-Math.PI/2+8*Math.PI/5];Ac.forEach((m,S)=>{const E=s[S],y=Math.cos(E)*3.15,w=Math.sin(E)*1.95+.1;n.push(new D(y,1.2,w));const x=new ut;x.position.set(y,0,w),x.rotation.y=-E-Math.PI/2,e.add(x),x.add(mr(1.18,.14,.96,En(7031346),0,.18,0)),x.add(mr(.2,.88,.2,En(2439994),0,.65,0));const _=mr(1.16,.14,.82,En(m.color,{roughness:.5}),0,1.15,0);x.add(_);const M=new oe(new an(1.12,.36),new sn({toneMapped:!1,map:Kd(m.label,{bg:"#f6f0e0",ink:m.ink,accent:m.accent,w:640,h:180}),side:bt,transparent:!0}));M.position.set(y,1.52,w-.06),M.rotation.x=-.22,e.add(M);const C=S===0?new oe(new Vo(.13),En(16774879,{emissive:16043368,emissiveIntensity:.2})):S===4?new oe(new Tn(.12,.04,8,16),En(16774879)):new oe(new zr(.12,0),En(16774879));C.position.set(0,1.25,.14),C.castShadow=!0,x.add(C);const A=new oe(new Ds(.68,.8,28),new sn({color:m.color,side:bt,transparent:!0,opacity:0}));A.rotation.x=-Math.PI/2,A.position.set(y,1.23,w),e.add(A),t.push({def:m,tile:x,top:_,icon:C,halo:A,glow:0})});const r=new ut,a=new oe(new Wt(.12,.17,.3,12),En(16043368,{metalness:.45,roughness:.3}));a.position.y=.15,a.castShadow=!0,r.add(a);const o=new oe(new wt(.13,14,10),En(16249311,{emissive:16043368,emissiveIntensity:.3}));o.position.y=.39,o.castShadow=!0,r.add(o);const l=new oe(new Tn(.22,.025,8,20),En(13214537,{metalness:.7}));l.rotation.x=Math.PI/2,l.position.y=.04,r.add(l),r.position.copy(n[0]),r.position.y=1.25,e.add(r);const c=[];function d(m,S){const E=m%t.length,y=Math.floor(S/2)%3;if(c[E*3+y])return;const w=new ut;w.add(mr(.13,.11,.13,En(8368233),0,.055,0));const x=new oe(new An(.1,.08,4),En(14252652));x.position.y=.14,x.rotation.y=Math.PI/4,w.add(x);const _=n[E];w.position.set(_.x-.4+y*.4,1.25,_.z+.3),e.add(w),c[E*3+y]=w}let u=0,h=r.position.clone(),f=r.position.clone(),p=1;function v(m){const S=Ac.findIndex(E=>E.key===m);S<0||S===u||(u=S,h=r.position.clone(),f=n[S].clone(),p=0)}function g(m,S){p<1?(p=Math.min(1,p+m*3.2),r.position.lerpVectors(h,f,p),r.position.y=1.25+Math.sin(p*Math.PI)*.45):r.position.y=1.25+Math.sin(S*3)*.035,r.rotation.y+=m*1.1,t.forEach((E,y)=>{const w=y===u?1:0;E.glow+=(w-E.glow)*Math.min(1,m*7),E.halo.material.opacity=E.glow*.9,E.top.material.emissive.setHex(E.def.color),E.top.material.emissiveIntensity=E.glow*.35,E.icon.rotation.y+=m*(.6+E.glow*2.5),E.icon.position.y=1.25+E.glow*.05+Math.sin(S*2+y)*.01})}return r.position.copy(n[0]),r.position.y=1.25,{group:e,tiles:t,tilePositions:n,setActive:v,update:g,houseFor:d}}const wc=["WEDGE & WHIM MARKET","THE BACKROOM","MARKET STREET","THE BALANCED LIFE","SCOOP & SMILE","MOON & MANTLE","SWEET PEACH","THE WHEEL & WRAP","FRESH SQUEEZE","THE READING NOOK"],Rc=["#d97a6c","#3d9ecb","#8d4db3","#f4cd68","#f4a6bd","#9b6dc3","#e38fa5","#f2c14e","#7fd1c4","#c46b5a"];function J_(i,e){const t=wc[e]||wc[0],n=Rc[e%Rc.length],s=`SHOP ${String(e+1).padStart(2,"0")} · ${t}`;i.children.forEach(d=>{!d.isMesh||!d.geometry?.parameters?.width||d.geometry.parameters.width>=6&&d.position.y>4.5&&(d.visible=!1)});const r=new ut;r.position.set(0,5.35,-10.3),r.rotation.z=e%2?.012:-.012,i.add(r);const a=q_(s,{bg:n,ink:"#fffdf0",accent:"#f4cd68"}),o=new oe(new an(6.2,1.3),new sn({toneMapped:!1,map:a,transparent:!0,side:bt,depthWrite:!1}));o.castShadow=!1,r.add(o);const l=new st({color:3811868,roughness:.9});for(const d of[-1.7,1.7]){const u=new oe(new Wt(.022,.022,.55,6),l);u.position.set(d,.9,0),r.add(u)}const c=new oe(new wt(.07,10,8),new st({color:16043368,metalness:.6,roughness:.3}));return c.position.set(0,.75,.03),r.add(c),{group:r,banner:o}}const Cc=[{name:"MARKET",colors:[14252652,16043368,3112313,9260467,8368233],labels:["DELIVERY DEPOT","SAMPLE SILO","PRODUCE ARCH","CHECKOUT HUT","PRICE TOWER"]},{name:"BACKROOM",colors:[15105570,10135464,16043368,4038347,14252652],labels:["PALLET STACK","LOADING DOME","SCAN GATE","COOLER SHACK","DISPATCH MAST"]},{name:"STREET",colors:[14257266,9260467,16043368,4038347,8368233],labels:["CORNER CLOCK","KAIOSK DOME","MAIN GATE","NEWS STAND","TRAM SIGNAL"]},{name:"LIFE",colors:[16043368,9260467,14252652,4038347,8368233],labels:["FORTUNE HALL","BALANCE DOME","TRIUMPH ARCH","GIFT PAVILION","JACKPOT SPIRE"]},{name:"ICE CREAM",colors:[16167108,10148296,16043368,14252652,9260467],labels:["CONE TOWER","SUNDAE DOME","WAFER ARCH","SCOOP HUT","SPRINKLE SPIRE"]},{name:"CRYSTALS",colors:[10186179,15181764,8376772,16043368,11967188],labels:["AMETHYST SPIRE","MOON DOME","CHAKRA ARCH","CANDLE SHRINE","TAROT TOWER"]},{name:"CAKE",colors:[14913445,16176864,16043368,14084304,9260467],labels:["TIERED TOWER","FROSTING DOME","SUGAR ARCH","PASTRY HUT","CHERRY SPIRE"]},{name:"TACO",colors:[15909198,14241597,8368233,16043368,4038347],labels:["GRILL TOWER","TORTILLA DOME","FIESTA ARCH","SALSA HUT","MARIGOLD MAST"]},{name:"JUICE",colors:[9425077,15902298,14241628,16043368,8368233],labels:["BLEND TOWER","CITRUS DOME","SQUEEZE ARCH","FRUIT HUT","STRAW SPIRE"]},{name:"BOOKS",colors:[12872538,6130294,13738570,7045032,10185626],labels:["BOOK SPIRE","READING DOME","STORY ARCH","ZINE HUT","LAMP TOWER"]}];function Yi(i,e={}){return new st({color:i,roughness:.6,...e})}function Ln(i,e,t,n,s=0,r=0,a=0){const o=new oe(new It(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function Z_(i,e,t,n,s){for(let h=i.children.length-1;h>=0;h--){const f=i.children[h];f.userData?.keep||(i.children.splice(h,1),f.traverse?.(p=>{p.geometry?.dispose?.()}))}const r=Yi(n,{roughness:.7}),a=new nt(n).multiplyScalar(.62),o=Yi(a,{roughness:.75}),l=t>=6?Yi(16771496,{emissive:16043368,emissiveIntensity:.5}):o,c=.6+t*.42,d=.72+(e===2?.12:0);if(i.add(Ln(d+.22,.12,d+.22,o,0,.06,0)),e===1||e===5){const h=new oe(new wt(d*.62,14,10,0,Math.PI*2,0,Math.PI/2),r);h.position.y=.12,h.scale.y=Math.max(.5,c/.9),h.castShadow=!0,i.add(h)}else if(e===2)i.add(Ln(.14,c,.34,r,-d*.55,.12+c/2,0)),i.add(Ln(.14,c,.34,r,d*.55,.12+c/2,0)),i.add(Ln(d*1.3,.14,.38,o,0,.12+c,0));else for(let h=0;h<=t;h++){const f=h/Math.max(1,t),p=d*(1-f*.32),v=c/(t+1);i.add(Ln(p,v,p,h%3===0?o:r,0,.12+v*(h+.5),0))}for(let h=1;h<=t;h++){if(e===2)continue;const f=.12+c*h/7;i.add(Ln(d*1.06,.035,d*1.06,o,0,f,0))}if(t>=3&&e!==2){const h=new oe(new An(.18,.28,8),l);h.position.y=.12+c+.14,h.castShadow=!0,i.add(h)}if(t>=5){const h=Ln(.03,.4,.03,o,0,.12+c+.45,0),f=Ln(.26,.14,.02,Yi(14252652),.14,.12+c+.55,0);i.add(h,f)}if(t>=6){const h=new oe(new wt(.09,10,8),new sn({color:16773304}));h.position.y=.12+c+.72,i.add(h)}const u=new oe(new an(.92,.28),new sn({toneMapped:!1,map:Kd(s,{bg:"#f6f0e0",ink:"#253b3a",accent:"#d97a6c"}),side:bt,transparent:!0}));u.position.set(0,.26,d*.62),i.add(u)}function Q_(i,e){const t=Cc[e%Cc.length],n=new ut;i.add(n);const s=[];t.labels.forEach((a,o)=>{const c=(o<3?-1:1)*4.55,d=(o%3-1)*2.5,u=new ut;u.position.set(c,1.35,d),u.scale.setScalar(1.25);const h=Ln(.16,1.35,.16,Yi(7031346),0,-.68,0),f=Ln(.56,.1,.56,Yi(9135431),0,-1.3,0);h.userData.keep=f.userData.keep=!0,u.add(h,f),n.add(u),s.push({slot:u,label:a,kind:o,color:t.colors[o],level:-1})});function r(a){s.forEach((o,l)=>{const c=Math.max(0,Math.min(6,a?.[l]??0));c!==o.level&&(o.level=c,Z_(o.slot,o.kind,c,o.color,o.label))})}return r([0,0,0,0,0]),{group:n,setLevels:r,labels:t.labels}}const ie={ink:2439994,cream:15984592,kraft:14264428,yellow:16043368,salmon:14252652,teal:3112313,cheddar:15906107,blue:4038347,green:8368233,concrete:12105133},j_=["Tier 1 · Wedge & Whim Market","Tier 2 · The Backroom","Tier 3 · Market Street","Tier 4 · The Balanced Life","Shop 5 · Scoop & Smile Ice Cream","Shop 6 · Moon & Mantle Crystals","Shop 7 · Sweet Peach Cake Shop","Cart 8 · The Wheel & Wrap Taco Truck","Cart 9 · Fresh Squeeze Juice Van","Shop 10 · The Reading Nook"],ex=[1911852,2304815,8828879,3810376,16178148,2366003,15982566,13227997,14084825,3812384];function ze(i,e={}){return new st({color:i,roughness:e.roughness??.85,metalness:e.metalness??.04,...e})}function Ie(i,e,t,n,s=0,r=0,a=0,o=!0){const l=new oe(new It(i,e,t),n);return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Jt(i,e,t,n,s=0,r=0,a=0,o=14){const l=new oe(new Wt(i,e,t,o),n);return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function on(i,e,t,n,s,r,a,o,l=0){const c=new oe(new an(e,t),new sn({toneMapped:!1,map:Gd(i,n,s),side:bt}));return c.position.set(r,a,o),c.rotation.y=l,c}const tx=[["CRUNCH WEDGES","AGED & CRISPY","#e8a52c","#253b3a","wedges"],["OAT WHIMS","BREAKFAST DELIGHT","#3d9ecb","#f4cd68","stars"],["CHEDDAR POP","SHARP & PUFFY","#d97a6c","#253b3a","wedges"],["HOLEY O'S","GOLDEN RINGS","#f4cd68","#2f7d79","o"],["BRIE BITS","SOFT & SAVORY","#8d4db3","#f4cd68","stars"],["SUNNY CRISP","MORNING CHEER","#7fb069","#253b3a","stars"]];function nx(){return tx.map(([i,e,t,n,s])=>new st({map:L_(i,e,t,n,s),roughness:.55}))}function Jo(i,e,t,n,s,r){const a=new ut;a.position.set(i,0,e);for(const o of[-n/2+.2,0,n/2-.2])a.add(Ie(.1,t*.98+.3,.1,s,-.55,(t*.98+.3)/2,o)),a.add(Ie(.1,t*.98+.3,.1,s,.55,(t*.98+.3)/2,o));for(let o=0;o<t;o++){const l=.42+o*.98;a.add(Ie(1.24,.09,n,r,0,l,0)),a.add(Ie(.03,.07,n,ze(ie.cream),i<0?.62:-.62,l-.06,0,!1))}return a}function ix(i,e){return .47+Math.floor(i/2)*.9+e/2}function sx(i,e){const t=ze(cn("#c69a62")),n=ze(ie.ink),s=[{w:.23,h:.58},{w:.28,h:.7},{w:.33,h:.82},{w:.39,h:.96}],r=[0,3,1,4,2,5];for(const a of[-5.6,-7.9]){const o=Jo(a,-1.2,3,13.5,n,t);i.add(o);for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<16;u++){const h=-7.2+u*.92,f=r[Math.floor(u/4)%r.length],p=c===0?3-u%2:u%4,v=s[p];for(const g of[-1,1]){for(let m=0;m<2;m++){const S=Ie(v.w,v.h,.16,e[f],a+g*.28,d+v.h/2,h+(m-.5)*.22);S.rotation.y=(m?-.04:.04)*g,i.add(S)}c===0&&u%3===0&&i.add(Ie(v.w*.9,v.h*.9,.14,e[f],a+g*.28,d+v.h/2+.02,h-.26))}if(u%4===2)for(const g of[-1,1]){const m=new oe(new an(.64,.18),new sn({toneMapped:!1,map:vi(["$3.49","$4.29","$2.99","$5.99"][f%4],"#f4cd68","#253b3a"),side:bt}));m.position.set(a+g*.64,d+.06,h),m.rotation.y=g*Math.PI/2,i.add(m)}}}const l=5.7;for(let c=0;c<6;c++){const d=r[c%3+1],u=s[c<2?3:1];i.add(Ie(u.w,u.h,.3,e[d],a-.34+c%2*.6,ix(c,u.h),l))}i.add(on("SALE!",1.2,.4,ie.salmon,"#fff",a,3.4,l+.2,0))}i.add(on("AISLE 1 · BREAKFAST & CEREAL",3.2,.56,ie.ink,ie.yellow,-6.7,4.25,-1.2,Math.PI/2))}function rx(i){const e=ze(cn("#c69a62")),t=ze(ie.ink),n=["#d97a6c","#3d9ecb","#7fb069","#f4cd68"].map((o,l)=>new st({map:vi(["TOMATO","BEANS","PEAS","CORN"][l],"WEDGE & WHIM","#f6f0e0",o),roughness:.45})),s=["#e8a52c","#8d4db3","#d97a6c"].map((o,l)=>new st({map:vi(["JAM","PICKLES","HONEY"][l],"SMALL BATCH","#f6f0e0",o),roughness:.35})),r=ze(14131290),a=new st({map:vi("MILK","FRESH","#fbf7ea","#3d9ecb")});for(const o of[5.6,7.9]){i.add(Jo(o,-1.2,3,13.5,t,e));const l=[[2,4,2,4,2,4],[0,0,0,1,1,1],[3,3,3,3,3,3]];for(let c=0;c<3;c++){const d=.47+c*.98;for(let u=0;u<18;u++){const h=-7.2+u*.86,f=l[c][Math.floor(u/3)%6];for(const p of[-1,1]){const v=o+p*.28;for(let g=0;g<3;g++){const m=h+(g-1)*.19;if(f===0)i.add(Jt(.14,.14,.44,n[Math.floor(u/3)%4],v,d+.22,m));else if(f===1)i.add(Jt(.13,.13,.3,s[Math.floor(u/3)%3],v,d+.15,m)),i.add(Jt(.14,.14,.05,ze(ie.ink),v,d+.32,m));else if(f===2){i.add(Ie(.22,.52,.22,a,v,d+.26,m));const S=new oe(new An(.16,.14,4),a);S.position.set(v,d+.59,m),S.rotation.y=Math.PI/4,i.add(S)}else f===3?(i.add(Ie(.3,.24,.42,r,v,d+.12,m)),i.add(Ie(.32,.05,.44,ze(8368233),v,d+.25,m))):(i.add(Jt(.08,.1,.56,ze(3894090,{roughness:.25,metalness:.1}),v,d+.28,m)),i.add(Jt(.04,.04,.14,ze(ie.ink),v,d+.62,m)))}if(u%6===0){const g=new oe(new an(.7,.2),new sn({toneMapped:!1,map:vi(["$2.49","$3.99","$1.99","$4.49"][u%4],"#f4cd68","#253b3a"),side:bt}));g.position.set(o+p*.64,d+.05,h),g.rotation.y=p*Math.PI/2,i.add(g)}}}}}i.add(on("AISLE 2 · PANTRY & PRESERVES",3.2,.56,ie.ink,ie.yellow,6.7,4.25,-1.2,-Math.PI/2))}function ax(i,e){const t=new st({map:kn("#f2e6cd","#dfd0b2"),roughness:.8});i.add(Ie(20,.2,22,t,0,-.1,0,!1));const n=new st({map:I_("#c99a68"),roughness:.92});i.add(Ie(20,6.2,.3,n,0,3.1,-10.8,!1)),i.add(Ie(.3,6.2,22,n,-9.9,3.1,0,!1)),i.add(Ie(.3,6.2,22,n,9.9,3.1,0,!1)),i.add(Ie(20,.28,.34,ze(ie.teal),0,2.3,-10.6)),i.add(on("WEDGE & WHIM · FRESH DAILY",7.4,1.25,ie.ink,ie.cream,0,5.35,-10.58)),i.add(on("SAMPLE THE CHEESE",2.5,.52,ie.yellow,ie.ink,-4.5,3.6,-10.57)),i.add(on("NO BAD DECISIONS",2.5,.52,ie.salmon,"#fff",4.5,3.6,-10.57)),sx(i,e),rx(i);const s=[{x:-3.3,color:14241597,r:.16},{x:-2,color:15901242,r:.17},{x:2,color:8368233,r:.2},{x:3.3,color:12597547,r:.15}];for(const r of s){i.add(Ie(1.2,.35,1.5,ze(cn("#b88953")),r.x,.55,-8.3)),i.add(Ie(1.1,.08,1.4,ze(ie.green),r.x,.74,-8.3));for(let a=0;a<12;a++){const o=new oe(new wt(r.r,12,10),ze(r.color,{roughness:.55}));o.position.set(r.x-.4+a%4*.26,.84+Math.floor(a/4)*.16,-8.8+Math.floor(a/4)*.45),o.castShadow=!0,i.add(o)}}i.add(Ie(3.2,1,1.1,ze(ie.teal),0,.5,-6.4)),i.add(Ie(3.4,.12,1.25,ze(ie.cream),0,1.06,-6.4)),i.add(Ie(3.2,.55,.06,new st({color:14676720,transparent:!0,opacity:.32,roughness:.1}),0,1.38,-6.05,!1)),i.add(Ie(.06,.55,1.1,new st({color:14676720,transparent:!0,opacity:.32}),-1.6,1.38,-6.4,!1)),i.add(Ie(.06,.55,1.1,new st({color:14676720,transparent:!0,opacity:.32}),1.6,1.38,-6.4,!1));for(let r=0;r<3;r++){const a=Jt(.32,.32,.22,ze(ie.cheddar,{roughness:.55}),-.9+r*.9,1.22,-6.4);i.add(a)}i.add(on("DELI · AGED WEDGES",2.8,.5,ie.ink,ie.yellow,0,3.5,-10.56)),i.add(Ie(2.6,.88,.9,ze(ie.kraft),6.2,.44,-9)),i.add(Ie(2.6,.1,.85,ze(4871509,{roughness:.5}),6.2,.92,-9)),i.add(Ie(.9,.55,.6,ze(13214537,{metalness:.6,roughness:.3}),7.1,1.25,-9)),i.add(Ie(.6,.22,.04,ze(1652526,{emissive:3112313,emissiveIntensity:.5}),7.1,1.42,-8.68)),i.add(on("CHECKOUT · NO CHEATING",2.5,.48,ie.salmon,"#fff",6.2,3.5,-10.56));for(const[r,a,o]of[[4.2,3.4,-.4],[-4.5,5,.3]]){const l=new ut,c=ze(12568520,{metalness:.45,roughness:.4});l.add(Ie(1,.08,.7,c,0,.45,0)),l.add(Ie(1,.58,.06,c,0,.76,-.33)),l.add(Ie(.06,.58,.7,c,-.48,.76,0)),l.add(Ie(.06,.58,.7,c,.48,.76,0));for(const d of[-.38,.38])for(const u of[-.26,.26]){const h=Jt(.11,.11,.07,ze(ie.ink),d,.12,u);h.rotation.z=Math.PI/2,l.add(h)}l.position.set(r,0,a),l.rotation.y=o,i.add(l)}for(const r of[-6.5,-1.5,3.5])i.add(Ie(.7,.14,.7,ze(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.6}),0,5.5,r,!1))}function ox(i){const e=new st({map:kn("#a9ada8","#969b96","#7d827d"),roughness:.95});i.add(Ie(20,.2,22,e,0,-.1,0,!1));const t=ze(ie.concrete,{roughness:.98});i.add(Ie(20,6.2,.3,t,0,3.1,-10.8,!1)),i.add(Ie(.3,6.2,22,t,-9.9,3.1,0,!1)),i.add(Ie(.3,6.2,22,t,9.9,3.1,0,!1)),i.add(on("THE BACKROOM · MIDNIGHT RESTOCK",7.4,1.25,ie.ink,ie.salmon,0,5.35,-10.58)),i.add(on("EMPLOYEES ONLY",2.4,.55,ie.yellow,ie.ink,-4.6,3.6,-10.57)),i.add(on("SCAN EVERYTHING",2.4,.55,ie.salmon,"#fff",4.6,3.6,-10.57));const n=ze(6911610,{metalness:.4,roughness:.55}),s=ze(13146986,{roughness:.95}),r=ze(12093270,{roughness:.95});for(const a of[-6.2,-8.2,6.2,8.2]){i.add(Jo(a,-1,4,14,n,n));for(let o=0;o<4;o++){const l=.47+o*.98;for(let c=0;c<8;c++){const d=-6.8+c*1.7;for(const u of[-1,1]){const h=.4+(c+o)%3*.1,f=.45+(c*2+o)%3*.14;i.add(Ie(h,f,.7,(c+o)%2?s:r,a+u*.28,l+f/2,d))}}}}i.add(Ie(9.5,.85,1.2,n,0,.42,-8.4)),i.add(Ie(9.4,.1,1,ze(3160122,{roughness:.6}),0,.9,-8.4));for(let a=0;a<5;a++)i.add(Ie(.55,.45,.55,s,-3.6+a*1.8,1.18,-8.4));i.add(Ie(3.6,4,.15,ze(7240832,{metalness:.3}),0,2,-10.62));for(let a=0;a<8;a++)i.add(Ie(3.6,.06,.18,n,0,.3+a*.5,-10.52));for(const a of[-6,-1,4])i.add(Ie(4.2,.12,.28,ze(15267583,{emissive:14217471,emissiveIntensity:.9}),0,5.6,a,!1))}function lx(i){const e=new st({map:kn("#cfc3ad","#bfb29c","#9c917e"),roughness:.95});i.add(Ie(20,.2,22,e,0,-.1,0,!1));const t=[{x:-6.5,w:6,color:15120296,label:"THE CHEESE SHOP"},{x:0,w:6,color:15980448,label:"WEDGE & WHIM"},{x:6.5,w:6,color:11127234,label:"CORNER CAFÉ"}];for(const s of t){i.add(Ie(s.w,5.6,.4,ze(s.color),s.x,2.8,-10.4)),i.add(Ie(s.w+.3,.3,.9,ze(ie.ink),s.x,5.7,-10.2));const r=new oe(new It(s.w+.4,.08,1.6),new st({map:Fr(s.color===11127234?"#3d9ecb":"#d97a6c","#f3e7d0"),roughness:.85}));r.position.set(s.x,3.6,-9.5),r.rotation.x=.22,r.castShadow=!0,i.add(r),i.add(on(s.label,s.w-.6,.65,ie.ink,ie.yellow,s.x,4.6,-10.18)),i.add(Ie(s.w-1.4,1.8,.06,ze(10407892,{transparent:!0,opacity:.5}),s.x,1.7,-10.15)),i.add(Ie(s.w-1.2,.12,.16,ze(ie.ink),s.x,.85,-10.12))}i.add(on("MARKET STREET · RUSH HOUR",7.4,1.25,ie.ink,ie.yellow,0,6,-10.15));for(const s of[-8.2,8.2]){i.add(Jt(.09,.11,4.4,ze(ie.ink,{metalness:.4}),s,2.2,-4.5));const r=new oe(new wt(.28,14,12),ze(ie.yellow,{emissive:ie.yellow,emissiveIntensity:.8}));r.position.set(s,4.5,-4.5),i.add(r)}const n=new ut;n.add(Ie(1.5,.55,.9,ze(cn("#c69a62")),0,.45,0));for(let s=0;s<12;s++){const r=new oe(new wt(.13,10,8),ze([14252652,16043368,9260467,8368233][s%4]));r.position.set(-.55+s%4*.36,.85,-.25+Math.floor(s/4)*.25),n.add(r)}n.position.set(-7.2,0,2.5),i.add(n);for(const[s,r]of[[6.8,2.2],[-6.8,-3.2]]){i.add(Jt(.06,.06,.9,ze(ie.ink),s,.45,r)),i.add(Jt(.55,.55,.08,ze(ie.cream),s,.92,r,20));const a=new oe(new An(.95,.42,12),new st({map:Fr("#d97a6c","#f3e7d0")}));a.position.set(s,2.05,r),i.add(a)}for(let s=0;s<14;s++){const r=Ie(.24,.3,.02,ze([ie.yellow,ie.salmon,ie.blue,ie.green][s%4]),-6.5+s*1,4.3-Math.sin(s/13*Math.PI)*.4,-7,!1);r.rotation.z=s%2?.15:-.15,i.add(r)}}function cx(i){const e=new st({map:kn("#efe5f2","#dcd0e4","#b8a6c4"),roughness:.45,metalness:.08});i.add(Ie(20,.2,22,e,0,-.1,0,!1));const t=ze(15260911,{roughness:.7});i.add(Ie(20,7,.3,t,0,3.5,-10.8,!1)),i.add(Ie(.3,7,22,t,-9.9,3.5,0,!1)),i.add(Ie(.3,7,22,t,9.9,3.5,0,!1)),i.add(on("THE BALANCED LIFE · JACKPOT",7.8,1.35,"#4b2768",ie.yellow,0,5.8,-10.58));for(const r of[-7.4,-4.2,4.2,7.4])i.add(Jt(.34,.38,5.6,ze(15984592,{roughness:.4}),r,2.8,-9.6,16)),i.add(Ie(.95,.24,.95,ze(ie.yellow,{metalness:.5,roughness:.3}),r,5.65,-9.6)),i.add(Ie(.95,.24,.95,ze(ie.yellow,{metalness:.5,roughness:.3}),r,.12,-9.6));const n=ze(ie.yellow,{metalness:.7,roughness:.25});i.add(Jt(.14,.22,3.2,n,0,1.6,-8.6)),i.add(Ie(3.4,.12,.12,n,0,3.2,-8.6));for(const r of[-1.5,1.5]){i.add(Jt(.02,.02,1,n,r,2.65,-8.6));const a=Jt(.55,.45,.08,n,r,2.1,-8.6,20);i.add(a)}const s=[ie.yellow,ie.salmon,ie.blue,ie.purple||9260467];for(let r=0;r<8;r++){const a=r/8*Math.PI*2,o=Ie(.7,1.05,.04,ze(s[r%4],{roughness:.4}),Math.cos(a)*6.2,3.2+Math.sin(r*1.7)*.5,-5+Math.sin(a)*2.2);o.rotation.set(.1,a,Math.sin(r)*.2),i.add(o)}for(let r=0;r<40;r++){const a=Ie(.06,.06,.02,ze([ie.yellow,ie.salmon,ie.blue,9260467][r%4]),(Math.random()-.5)*16,1.5+Math.random()*4.5,-9+Math.random()*12,!1);i.add(a)}}const dx=[[{id:"jar_0",station:"stock",color:ie.salmon,from:[-1.85,1.22,-.55],to:[-.42,1.56,-1.65],shape:"jar"},{id:"jar_1",station:"stock",color:ie.yellow,from:[-1.3,1.22,-.55],to:[0,1.56,-1.65],shape:"jar"},{id:"jar_2",station:"stock",color:ie.green,from:[-.75,1.22,-.55],to:[.42,1.56,-1.65],shape:"jar"},{id:"bag_0",station:"bag",color:ie.blue,from:[-2.7,1.16,.75],to:[-2.03,1.72,.55],shape:"box"},{id:"bag_1",station:"bag",color:ie.cheddar,from:[-2.25,1.16,.75],to:[-1.85,1.72,.55],shape:"box"},{id:"bag_2",station:"bag",color:ie.salmon,from:[-1.8,1.16,.75],to:[-1.67,1.72,.55],shape:"box"},{id:"sample_0",station:"sample",color:ie.cheddar,from:[1.55,1.22,.35],to:[2.5,1.22,.35],shape:"cube"},{id:"sample_1",station:"sample",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"cube"},{id:"sample_2",station:"sample",color:ie.cheddar,from:[2.25,1.22,.35],to:[2.9,1.22,.35],shape:"cube"}],[{id:"crate_0",station:"sort",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"crate"},{id:"crate_1",station:"sort",color:ie.kraft,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"crate"},{id:"crate_2",station:"sort",color:ie.kraft,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"crate"},{id:"scan_0",station:"scan",color:ie.cream,from:[-2.6,1.2,.7],to:[-1.9,1.48,.55],shape:"box"},{id:"scan_1",station:"scan",color:ie.cream,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"box"},{id:"scan_2",station:"scan",color:ie.cream,from:[-1.6,1.2,.7],to:[-1.8,1.48,.55],shape:"box"},{id:"pkg_0",station:"conveyor",color:ie.blue,from:[1.5,1.22,.35],to:[2.5,1.22,.35],shape:"crate"},{id:"pkg_1",station:"conveyor",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.22,.35],shape:"crate"},{id:"pkg_2",station:"conveyor",color:ie.salmon,from:[2.3,1.22,.35],to:[2.9,1.22,.35],shape:"crate"}],[{id:"bagA_0",station:"deliver",color:ie.kraft,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"box"},{id:"bagA_1",station:"deliver",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"box"},{id:"bagA_2",station:"deliver",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"box"},{id:"coin_0",station:"tips",color:ie.yellow,from:[-2.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_1",station:"tips",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"coin_2",station:"tips",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.85,1.6,.55],shape:"coin"},{id:"flyer_0",station:"flyers",color:ie.cream,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"flyer_1",station:"flyers",color:ie.cream,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"flyer_2",station:"flyers",color:ie.cream,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"token_0",station:"weigh",color:ie.yellow,from:[-2.2,1.22,-.5],to:[-.4,1.56,-1.6],shape:"coin"},{id:"token_1",station:"weigh",color:ie.salmon,from:[-1.6,1.22,-.5],to:[0,1.56,-1.6],shape:"coin"},{id:"token_2",station:"weigh",color:ie.blue,from:[-1,1.22,-.5],to:[.4,1.56,-1.6],shape:"coin"},{id:"weight_0",station:"balance",color:ie.yellow,from:[-2.6,1.2,.7],to:[-2.03,1.7,.55],shape:"cube"},{id:"weight_1",station:"balance",color:ie.yellow,from:[-2.1,1.2,.7],to:[-1.85,1.7,.55],shape:"cube"},{id:"weight_2",station:"balance",color:ie.yellow,from:[-1.6,1.2,.7],to:[-1.67,1.7,.55],shape:"cube"},{id:"jack_0",station:"jackpot",color:ie.yellow,from:[1.5,1.22,.35],to:[2.5,1.45,.35],shape:"coin"},{id:"jack_1",station:"jackpot",color:ie.yellow,from:[1.9,1.22,.35],to:[2.7,1.45,.35],shape:"coin"},{id:"jack_2",station:"jackpot",color:ie.yellow,from:[2.3,1.22,.35],to:[2.9,1.45,.35],shape:"coin"}],[{id:"scoop_0",station:"scoop",color:16167108,from:[-2.2,1.22,-.5],to:[-.4,1.6,-1.6],shape:"cube"},{id:"scoop_1",station:"scoop",color:11985097,from:[-1.6,1.22,-.5],to:[0,1.6,-1.6],shape:"cube"},{id:"scoop_2",station:"scoop",color:16043368,from:[-1,1.22,-.5],to:[.4,1.6,-1.6],shape:"cube"},{id:"top_0",station:"toppings",color:16033469,from:[-2.6,1.2,.7],to:[-2.03,1.55,.55],shape:"jar"},{id:"top_1",station:"toppings",color:10148296,from:[-2.1,1.2,.7],to:[-1.85,1.55,.55],shape:"jar"},{id:"top_2",station:"toppings",color:9260467,from:[-1.6,1.2,.7],to:[-1.67,1.55,.55],shape:"jar"},{id:"wipe_0",station:"counter",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"cube"},{id:"wipe_1",station:"counter",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"cube"},{id:"wipe_2",station:"counter",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"cube"}],[{id:"chakra_0",station:"chakra",color:10186179,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"chakra_1",station:"chakra",color:15181764,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"chakra_2",station:"chakra",color:16044938,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"candle_0",station:"candles",color:16181200,from:[-2.6,1.2,.7],to:[-2.03,1.52,.55],shape:"jar"},{id:"candle_1",station:"candles",color:16181200,from:[-2.1,1.2,.7],to:[-1.85,1.52,.55],shape:"jar"},{id:"candle_2",station:"candles",color:16181200,from:[-1.6,1.2,.7],to:[-1.67,1.52,.55],shape:"jar"},{id:"tarot_0",station:"tarot",color:15984592,from:[1.5,1.22,.35],to:[2.5,1.32,.35],shape:"cube"},{id:"tarot_1",station:"tarot",color:15984592,from:[1.9,1.22,.35],to:[2.7,1.32,.35],shape:"cube"},{id:"tarot_2",station:"tarot",color:15984592,from:[2.3,1.22,.35],to:[2.9,1.32,.35],shape:"cube"}],[{id:"dec_0",station:"decorate",color:16176864,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"cube"},{id:"dec_1",station:"decorate",color:16049072,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"cube"},{id:"dec_2",station:"decorate",color:14084304,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"cube"},{id:"case_0",station:"case",color:16176864,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"cube"},{id:"case_1",station:"case",color:14084304,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"cube"},{id:"case_2",station:"case",color:15061742,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"cube"},{id:"box_0",station:"box",color:16043368,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"box_1",station:"box",color:16043368,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"box_2",station:"box",color:16043368,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"taco_0",station:"taco",color:15909198,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"cube"},{id:"taco_1",station:"taco",color:15246636,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"cube"},{id:"taco_2",station:"taco",color:16181192,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"cube"},{id:"salsa_0",station:"salsa",color:14241597,from:[-2.6,1.2,.7],to:[-2.03,1.48,.55],shape:"jar"},{id:"salsa_1",station:"salsa",color:15246636,from:[-2.1,1.2,.7],to:[-1.85,1.48,.55],shape:"jar"},{id:"salsa_2",station:"salsa",color:8368233,from:[-1.6,1.2,.7],to:[-1.67,1.48,.55],shape:"jar"},{id:"order_0",station:"order",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.35,.35],shape:"crate"},{id:"order_1",station:"order",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.35,.35],shape:"crate"},{id:"order_2",station:"order",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.35,.35],shape:"crate"}],[{id:"blend_0",station:"blend",color:15902298,from:[-2.2,1.22,-.5],to:[-.4,1.58,-1.6],shape:"jar"},{id:"blend_1",station:"blend",color:10212203,from:[-1.6,1.22,-.5],to:[0,1.58,-1.6],shape:"jar"},{id:"blend_2",station:"blend",color:14241628,from:[-1,1.22,-.5],to:[.4,1.58,-1.6],shape:"jar"},{id:"fruit_0",station:"fruit",color:15902298,from:[-2.6,1.2,.7],to:[-2.03,1.45,.55],shape:"cube"},{id:"fruit_1",station:"fruit",color:10212203,from:[-2.1,1.2,.7],to:[-1.85,1.45,.55],shape:"cube"},{id:"fruit_2",station:"fruit",color:15909198,from:[-1.6,1.2,.7],to:[-1.67,1.45,.55],shape:"cube"},{id:"cup_0",station:"cups",color:16249311,from:[1.5,1.22,.35],to:[2.5,1.36,.35],shape:"jar"},{id:"cup_1",station:"cups",color:16249311,from:[1.9,1.22,.35],to:[2.7,1.36,.35],shape:"jar"},{id:"cup_2",station:"cups",color:16249311,from:[2.3,1.22,.35],to:[2.9,1.36,.35],shape:"jar"}],[{id:"shelve_0",station:"shelve",color:12872538,from:[-2.2,1.22,-.5],to:[-.4,1.55,-1.6],shape:"book"},{id:"shelve_1",station:"shelve",color:6130294,from:[-1.6,1.22,-.5],to:[0,1.55,-1.6],shape:"book"},{id:"shelve_2",station:"shelve",color:13738570,from:[-1,1.22,-.5],to:[.4,1.55,-1.6],shape:"book"},{id:"display_0",station:"display",color:7045032,from:[-2.6,1.2,.7],to:[-2.03,1.42,.55],shape:"book"},{id:"display_1",station:"display",color:10185626,from:[-2.1,1.2,.7],to:[-1.85,1.42,.55],shape:"book"},{id:"display_2",station:"display",color:11903367,from:[-1.6,1.2,.7],to:[-1.67,1.42,.55],shape:"book"},{id:"stamp_0",station:"stamp",color:2439994,from:[1.5,1.22,.35],to:[2.5,1.33,.35],shape:"cube"},{id:"stamp_1",station:"stamp",color:2439994,from:[1.9,1.22,.35],to:[2.7,1.33,.35],shape:"cube"},{id:"stamp_2",station:"stamp",color:2439994,from:[2.3,1.22,.35],to:[2.9,1.33,.35],shape:"cube"}]],ux={stock:"STOCK THE SHELF — click the 3 jars",bag:"PACK THE BAG — click the 3 groceries",sample:"SERVE SAMPLES — click the 3 cheese cubes",sort:"SORT THE CRATES — click the 3 crates",scan:"SCAN THE BOXES — click the 3 packages",conveyor:"LOAD THE CONVEYOR — click the 3 parcels",deliver:"DELIVER THE ORDER — click the 3 bags",tips:"COLLECT THE TIPS — click the 3 coins",flyers:"HAND OUT FLYERS — click the 3 flyers",weigh:"WEIGH THE CHOICES — click the 3 tokens",balance:"BALANCE THE SCALES — click the 3 weights",jackpot:"CLAIM THE JACKPOT — click the 3 gold coins",scoop:"SCOOP THE FLAVORS — click the 3 scoops",toppings:"FILL THE TOPPING BAR — click the 3 jars",counter:"WIPE THE COUNTER — click the 3 cloths",chakra:"SORT BY CHAKRA — click the 3 stones",candles:"LIGHT THE CANDLES — click the 3 candles",tarot:"LAY THE TAROT — click the 3 cards",decorate:"DECORATE THE CAKE — click the 3 tiers",case:"STOCK THE CASE — click the 3 cakes",box:"BOX THE PASTRY — click the 3 boxes",taco:"ASSEMBLE THE TACOS — click the 3 shells",salsa:"STOCK THE SALSA — click the 3 jars",order:"HAND OFF THE ORDER — click the 3 trays",blend:"BLEND THE SMOOTHIE — click the 3 blenders",fruit:"STACK THE FRUIT — click the 3 crates",cups:"CUP THE JUICE — click the 3 cups",shelve:"SHELVE THE BOOKS — click the 3 books",display:"BUILD THE DISPLAY — click the 3 feature books",stamp:"STAMP THE COVER — click the 3 stamps"};function hx(i){let e;const t=ze(i.color,{roughness:.55,metalness:i.shape==="coin"?.65:.05});return i.shape==="coin"?(e=Jt(.14,.14,.05,t,0,0,0,16),e.rotation.x=Math.PI/2):i.shape==="jar"?e=Jt(.13,.13,.32,t):i.shape==="crate"?e=Ie(.34,.32,.34,ze(cn("#c69a62"))):i.shape==="book"?(e=Ie(.26,.38,.1,t),e.add(Ie(.2,.32,.012,ze(15984592),0,0,.056,!1))):i.shape==="cube"?e=Ie(.22,.22,.22,t):e=Ie(.28,.34,.28,t),e}function fx(i){const e=new ut;i.add(e);const t=nx(),n=[];for(let x=0;x<10;x++){const _=new ut;_.visible=x===0,e.add(_),n.push(_)}ax(n[0],t),ox(n[1]),lx(n[2]),cx(n[3]),["ice","crystal","cake","taco","juice","books"].forEach((x,_)=>H_(x,n[4+_]));const r=[];n.forEach((x,_)=>{W_(x,_,_+1),J_(x,_),r.push(Q_(x,_))});function a(x){r.forEach(_=>_.setLevels(x))}const o=new ut;e.add(o),o.add(Ie(4.8,.9,2.7,ze(13808780),0,.45,0));const l=Ie(5.1,.13,3,ze(ie.teal),0,.88,0);o.add(l),o.add(Ie(5,.14,2.9,ze(ie.cream),0,.97,0));const c=new oe(new an(3.2,1.55),new sn({toneMapped:!1,map:$_("SLAP HERE · MATCH WINS THE PILE"),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(0,1.046,.1),o.add(c);const d=new oe(new Ds(.48,.58,36),new sn({color:ie.yellow,side:bt}));d.rotation.x=-Math.PI/2,d.position.set(0,1.055,.15),o.add(d);const u=new ut;e.add(u),u.add(Ie(1.5,.1,.45,ze(ie.ink),0,1.32,-1.65)),u.add(Ie(.1,.32,.1,ze(ie.ink),-.65,1.16,-1.65)),u.add(Ie(.1,.32,.1,ze(ie.ink),.65,1.16,-1.65));const h=Ie(.75,.85,.45,ze(13146986),-1.85,1.42,.55);h.material.transparent=!0,h.material.opacity=.72,u.add(h),u.add(Ie(1.1,.08,.65,ze(ie.ink),1.9,1.08,.35)),u.add(Ie(.75,.05,.45,ze(ie.cream),2.7,1.08,.35));const f=dx.map(x=>x.map(_=>{const M=hx(_);M.position.set(..._.from),M.userData={id:_.id,station:_.station},u.add(M);const C=new oe(new Ds(.17,.23,24),new sn({color:ie.yellow,side:bt,transparent:!0,opacity:.9}));return C.rotation.x=-Math.PI/2,C.position.set(..._.from),C.position.y+=.02,C.visible=!1,u.add(C),{id:_.id,station:_.station,mesh:M,glow:C,restPos:new D(..._.from),targetPos:new D(..._.to),done:!1}})),p=K_(e),v=new Td(16773586,26,22,1.6);v.position.set(0,5.3,0),e.add(v);let g=0;function m(){return f[g]}function S(x){g=Math.max(0,Math.min(9,x)),n.forEach((_,M)=>{_.visible=M===g}),l.material.color.setHex([ie.teal,14252652,4038347,9260467,16033469,10186179,14913445,15909198,9425077,10185546][g]),v.color.setHex([16773586,14280430,16770756,16769266,16770026,13678824,16768230,16769200,14217442,16769984][g]),w()}function E(x){for(const _ of m())_.glow.visible=!!x&&_.station===x&&!_.done,_.mesh.material.emissive?.setHex(_.glow.visible?5981453:0)}function y(x){return x.done=!0,x.glow.visible=!1,x.mesh.material.emissive?.setHex(0),x.mesh.position.copy(x.targetPos),m().filter(_=>_.station===x.station&&_.done).length>=3}function w(){for(const x of m())x.done=!1,x.mesh.position.copy(x.restPos),x.mesh.rotation.set(0,0,0),x.glow.visible=!1,x.mesh.material.emissive?.setHex(0)}return{root:e,island:o,lamp:v,boardLoop:p,setLandmarkLevels:a,setTier:S,setJobActive:E,completeProp:y,resetProps:w,get props(){return m()},get tierName(){return j_[g]},get tierSky(){return ex[g]},jobLabel(x){return ux[x]||x},pilePos:new D(0,1.09,.15),bankerPos:new D(0,0,-2.55)}}const px="modulepreload",mx=function(i,e){return new URL(i,e).href},Pc={},gx=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=mx(d,n),d in Pc)return;Pc[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const v=a[p];if(v.href===d&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":px,u||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((p,v)=>{f.addEventListener("load",p),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function _x(i){let e=null,t=null;const n=[],s=[],r=[];let a=!1;try{e=await(await gx(()=>import("./box3d-POHr7LkD.js"),[],import.meta.url)).default({locateFile:()=>"./assets/box3d.wasm"}),t=new e.World({gravity:{x:0,y:-9.81,z:0},enableSleep:!0,enableContinuous:!0}),a=!0,t.createBody({type:"static",position:{x:0,y:-.1,z:0}}).createBox({halfExtents:{x:10,y:.1,z:11},friction:.7}),t.createBody({type:"static",position:{x:0,y:.52,z:0}}).createBox({halfExtents:{x:2.45,y:.45,z:1.45},friction:.6});const g=t.createBody({type:"dynamic",position:{x:3.9,y:.45,z:3.4},linearDamping:.6,angularDamping:.6});g.createBox({halfExtents:{x:.55,y:.35,z:.38},density:.5,friction:.5,restitution:.2}),n.push({body:g,mesh:i.cart,offset:new D(0,-.35,0)})}catch(f){console.warn("[physics] Box3D WASM unavailable, using custom solver fallback:",f),window.__physicsError=String(f&&f.stack||f),t=null}function o(f,p){const v=i.pilePos;s.push({mesh:f,from:p.clone(),to:v.clone(),t:0,delay:.24,spin:(Math.random()-.5)*6,body:null}),f.userData.pendingBody=!0}function l(f){if(a&&t)try{const p=t.createBody({type:"dynamic",position:{x:f.to.x,y:f.to.y+.5+Math.random()*.12,z:f.to.z},rotation:{x:0,y:0,z:0,w:1},linearDamping:.35,angularDamping:.55});p.createBox({halfExtents:{x:.34,y:.015,z:.5},density:.25,friction:.55,restitution:.12}),n.push({body:p,mesh:f.mesh})}catch(p){console.warn("[physics] card body failed",p)}}function c(){if(!(!a||!t)){for(const f of n)try{f.mesh.userData.isCard&&f.body.applyLinearImpulseToCenter({x:(Math.random()-.5)*.25,y:.35,z:(Math.random()-.5)*.25},!0)}catch{}d(.55)}}function d(f=1){if(!a||!t)return;const p=n.find(v=>v.mesh===i.cart);if(p)try{p.body.applyLinearImpulseToCenter({x:-.4*f,y:.15*f,z:.25*f},!0),p.body.applyTorque({x:0,y:.4*f,z:0},!0)}catch{}}function u(f){r.push({prop:f,t:0,from:f.mesh.position.clone(),to:f.targetPos.clone()}),a&&t&&d(.25)}function h(f){for(let p=s.length-1;p>=0;p--){const v=s[p];if(v.t+=f,v.t<v.delay)continue;const g=Math.min(1,(v.t-v.delay)/.22);v.mesh.position.lerpVectors(v.from,v.to,g),v.mesh.position.y+=Math.sin(g*Math.PI)*.55,v.mesh.rotation.z=(1-g)*v.spin,v.mesh.rotation.x=(1-g)*.4,g>=1&&(v.mesh.rotation.set(-Math.PI/2,0,(Math.random()-.5)*.16),l(v),s.splice(p,1))}for(let p=r.length-1;p>=0;p--){const v=r[p];v.t+=f*4.5;const g=Math.min(1,v.t);v.prop.mesh.position.lerpVectors(v.from,v.to,g),v.prop.mesh.position.y+=Math.sin(g*Math.PI)*.35,v.prop.mesh.rotation.y+=f*4,g>=1&&(v.prop.mesh.position.copy(v.to),r.splice(p,1))}if(a&&t){try{t.step(1/60,2)}catch(p){console.warn("[physics] step error",p)}for(const p of n)try{const v=p.body.getPosition(),g=p.body.getRotation();p.mesh.position.set(v.x,v.y,v.z),p.offset&&p.mesh.position.add(p.offset),p.mesh.quaternion.set(g.x,g.y,g.z,g.w)}catch{}}}return{step:h,addCardBody:o,slapPile:c,nudgeCart:d,placeProp:u,get engine(){return a?"Box3D WASM":"Custom solver"}}}const Ra=["I only charge what the market will bear.","Aged, not outdated. There is a difference.","Fine goods, fair price. The price is what I say it is.","Step right up. I sell quality, not discounts.","That card is pasteurized. Mine is aged. We are not the same.","I would never overcharge a friend. We are not friends yet.","A happy customer pays twice. It is basic arithmetic.","Mind the rind, and the bottom line.","I built this counter one honest wedge at a time.","You look like a negotiator. I love negotiators."],xx=["Beautiful play. I applaud the craftsmanship.","A sharp mind. I respect that.","Well played — almost worth the discount."],vx=["Nobody slam? Then nobody gets a deal.","Fine. I will wipe the counter and rebuild my margins.","That was a strategic pause. Do not call it hesitation."];function et(i,e={}){return new st({color:i,roughness:e.roughness??.65,metalness:e.metalness??.05,...e})}function _t(i,e,t,n,s=0,r=0,a=0){const o=new oe(new It(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function Sx(){const e=new _d;e.absarc(0,0,1.06,0,Math.PI*2,!1);const t=[[-.7,.36,.18],[.72,.3,.16],[-.78,-.18,.17],[.78,-.22,.16],[-.46,-.56,.17],[.46,-.58,.16],[0,-.74,.14],[-.56,.72,.13],[.56,.72,.12]];for(const[l,c,d]of t){const u=new _o;u.absarc(l,c,d,0,Math.PI*2,!0),e.holes.push(u)}const n=new Go(e,{depth:.82,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.07,bevelThickness:.07,curveSegments:36});n.center();const s=new oe(n,et(15906107,{map:D_(),roughness:.58,metalness:.02}));s.castShadow=!0,s.receiveShadow=!0;const r=et(13206556,{roughness:.85});for(const l of[-.42,.42]){const c=new oe(new Tn(1.04,.065,10,48),r);c.position.z=l,c.castShadow=!0,s.add(c)}const a=new oe(new Wt(1.06-.01,1.06-.01,.8,48,1,!0),et(14257186,{roughness:.82,side:bt}));a.rotation.x=Math.PI/2,a.castShadow=!0,s.add(a);const o=et(11037202,{roughness:1,side:bt});for(const[l,c,d]of t){const u=new oe(new Tn(d,.028,8,20),o);u.position.set(l,c,.43),s.add(u)}return s}function Mx(){const i=new ut,e=et(3351579,{roughness:.92}),t=et(4863271,{roughness:.9});for(let n=-2;n<=2;n++){const s=new oe(new Tn(.07+n*.005,.018,8,14),n%2?t:e);s.position.set(n*.035,-.01,.02),s.rotation.z=n*.18,i.add(s)}for(const n of[-1,1]){const s=new go([new D(n*.06,.01,.02),new D(n*.2,-.03,.05),new D(n*.36,.02,.06),new D(n*.49,.14,.05),new D(n*.52,.25,.02),new D(n*.44,.31,0)]),r=new oe(new Nr(s,26,.052,9,!1),e);r.castShadow=!0,i.add(r);for(const o of[-.035,.035]){const l=new go([new D(n*.14,.01+o,.05),new D(n*.32,.05+o,.07),new D(n*.47,.18+o,.04),new D(n*.45,.27+o,.01)]),c=new oe(new Nr(l,18,.014,6,!1),t);i.add(c)}const a=new oe(new wt(.05,10,8),e);a.position.set(n*.44,.31,0),i.add(a)}return i}function Lc(i){const e=new ut,t=et(3811871,{roughness:.95}),n=new oe(new Br(.038,.2,4,10),t);return n.rotation.z=i*.34-.18,n.castShadow=!0,e.add(n),e}function yx(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=16;for(let a=0;a<128;a+=t)for(let o=0;o<128;o+=t)e.fillStyle=(o/t+a/t)%2?"#d9534f":"#fbf6ea",e.fillRect(o,a,t,t);const n=new Os(i);n.colorSpace=Ft;const s=new ut,r=new oe(new an(.44,.34),new st({map:n,side:bt,roughness:.95}));return r.castShadow=!0,s.add(r),s.visible=!1,s}function Ex(i){const e=new ut,t=et(16447210,{roughness:.7}),n=et(2439994,{roughness:.8});e.add(_t(.28,.3,.17,t,0,0,0)),e.add(_t(.3,.1,.19,n,0,-.18,0)),e.add(_t(.08,.32,.09,t,-i*.06,.26,.03));for(let s=0;s<3;s++)e.add(_t(.07,.17-s*.02,.08,t,i*(.04+s*.06),.16-s*.02,.02));return e}function Ic(i,e,t=null){const n=new ut;n.add(_t(.56,.18,.18,e,i*.28,0,0));const s=_t(.09,.2,.2,et(15984592),i*.56,0,0);n.add(s);const r=Ex(i);return r.position.set(i*.72,-.02,.06),n.add(r),t&&(t.position.set(i*.72,-.05,.22),n.add(t)),{arm:n,glove:r}}function bx(){const i=new ut,e=et(16513002),t=et(14252652),n=new oe(new Wt(.44,.4,.22,20),e);n.position.y=.11,n.castShadow=!0,i.add(n);const s=new oe(new Wt(.52,.52,.04,22),t);return s.castShadow=!0,i.add(s),i}function Tx(){const i=new ut,e=et(2828851,{roughness:.85}),t=new oe(new wt(.4,20,14,0,Math.PI*2,0,Math.PI/2),e);t.scale.y=1.15,t.position.y=.04,t.castShadow=!0,i.add(t);const n=new oe(new Wt(.54,.54,.05,24),e);n.castShadow=!0,i.add(n);const s=new oe(new Wt(.1,.1,.06,8),et(15906107,{metalness:.4}));return s.rotation.x=Math.PI/2,s.position.set(0,.2,.37),i.add(s),i}function Ax(){const i=new ut;i.add(_t(.52,.1,.1,et(2439994),0,0,0));const e=new oe(new Wt(.11,.11,.12,14),et(16043368,{emissive:16043368,emissiveIntensity:.6}));return e.rotation.x=Math.PI/2,e.position.set(0,0,.08),i.add(e),i}function wx(){const i=new ut,e=et(16043368,{metalness:.6,roughness:.3}),t=new oe(new Wt(.36,.38,.1,16),e);i.add(t);for(let n=0;n<3;n++){const s=new oe(new An(.16,.3,4),et(15906107));s.position.set((n-1)*.22,.18,0),s.rotation.y=Math.PI/4,i.add(s)}return i}function Rx(){const i=new ut;return i.add(_t(.34,.44,.04,et(10185534),0,0,0)),i.add(_t(.28,.36,.02,et(16183778),0,0,.03)),i.add(_t(.12,.05,.05,et(13214537,{metalness:.6}),0,.2,.04)),i}function Cx(){const i=new ut,e=new oe(new Wt(.025,.025,1.3,10),et(3811352));e.position.y=-.55,i.add(e);const t=new oe(new wt(.075,14,10),et(16043368,{metalness:.7,roughness:.25}));return t.position.y=.1,i.add(t),i}function Px(i,e){const t=new ut;t.position.copy(e),i.add(t);const n=et(2964042,{map:yc()}),s=et(1909284,{roughness:.35,metalness:.15});for(const ne of[-.36,.36]){t.add(_t(.28,.52,.28,n,ne,.28,0));const le=_t(.34,.14,.48,s,ne,.07,.09);t.add(le)}const r=new ut;r.position.set(0,1.48,0),t.add(r);const a=Sx();a.scale.setScalar(1.02),r.add(a);const o=new ut;o.position.set(0,.3,.5),r.add(o);const l=et(16579055),c=et(1780266),d=[];for(const ne of[-.24,.24]){const le=new ut;le.position.set(ne,.18,0);const De=new oe(new wt(.13,16,12),l);De.scale.set(1,1.15,.45),le.add(De);const We=new oe(new wt(.055,12,10),c);We.position.set(0,0,.055),le.add(We),o.add(le),d.push({eye:le,pupil:We})}const u=Lc(-1),h=Lc(1);u.position.set(-.25,.38,.035),h.position.set(.25,.38,.035),o.add(u,h);const f=Mx();f.position.set(0,-.02,.05),f.scale.setScalar(1.22),o.add(f);const p=[];for(let ne=0;ne<6;ne++){const le=new oe(new wt(.045,8,6),et(16043368,{roughness:.25,emissive:15246636,emissiveIntensity:.25}));le.position.set(-.62+ne%3*.62,.14+Math.floor(ne/3)*.28,.42),le.visible=!1,le.userData.phase=ne*.7,o.add(le),p.push(le)}const v=_t(.14,.03,.03,c,0,-.16,.02);o.add(v);const g=et(13214537,{metalness:.65,roughness:.3}),m=new ut;m.position.set(0,-.6,.58),r.add(m),m.add(_t(.64,.34,.14,g,0,0,0));const S=new st({map:vi("BARON","AGED CHEDDAR","#19372e","#c9a349"),roughness:.4});m.add(_t(.52,.24,.03,S,0,0,.08));for(let ne=0;ne<3;ne++){const le=new oe(new Wt(.045,.045,.03,12),g);le.rotation.x=Math.PI/2,le.position.set(.44,.15-ne*.22,.42),r.add(le)}const E=[],y=[];let w,x;const _=[{sleeve:et(15984592),vest:et(16513002,{roughness:.85})},{sleeve:et(2964042),vest:et(15105570,{roughness:.6})},{sleeve:et(7021620,{roughness:.6}),vest:et(2964042,{map:yc()})},{sleeve:et(6171256,{roughness:.5}),vest:et(16043368,{metalness:.4,roughness:.35})}];for(let ne=0;ne<4;ne++){const le=new ut;le.visible=ne===0,r.add(le),E.push(le);const De=_[ne];if(ne===0){const $=_t(1.24,.64,.07,De.vest,0,-.56,.5);le.add($);for(const he of[-.46,-.24,.24,.46])le.add(_t(.06,.64,.08,et(14252652),he,-.56,.52));const de=_t(.32,.14,.04,new st({map:vi("BARON","DELI","#faf6ea","#d97a6c")}),0,-.4,.55);le.add(de);const ce=bx();ce.position.set(.36,1.06,-.05),ce.rotation.z=-.16,le.add(ce),le.add(_t(.2,.12,.06,et(14252652),-.12,-.12,.53)),le.add(_t(.2,.12,.06,et(14252652),.12,-.12,.53))}else if(ne===1){le.add(_t(1.26,.88,.07,De.vest,0,-.34,.5)),le.add(_t(1.28,.1,.08,et(15265004,{metalness:.3}),0,-.18,.52)),le.add(_t(1.28,.1,.08,et(15265004,{metalness:.3}),0,-.58,.52));const $=Ax();$.position.set(0,.82,.42),le.add($)}else if(ne===2){le.add(_t(1.28,.96,.08,De.vest,0,-.3,.49)),le.add(_t(.2,.6,.09,et(7021620),-.72,-.42,.16)),le.add(_t(.2,.6,.09,et(7021620),.72,-.42,.16)),le.add(_t(.16,.26,.06,et(15984592),0,-.24,.53));const $=Tx();$.position.set(.36,.94,-.04),$.rotation.z=-.12,le.add($);const de=new oe(new Tn(.15,.022,10,24),g);de.position.set(.24,.34,.54),le.add(de)}else{le.add(_t(1.34,1.02,.08,De.vest,0,-.28,.49));const $=_t(.18,1.1,.1,et(9260467),0,-.26,.54);$.rotation.z=.52,le.add($);for(const he of[-.72,.72])le.add(_t(.3,.12,.3,g,he,.55,0));const de=wx();de.position.set(0,1.02,0),le.add(de);const ce=new oe(new Tn(.28,.015,8,24,Math.PI),g);ce.position.set(.3,-.3,.56),ce.rotation.z=-.3,le.add(ce)}const We=ne===1?Rx():ne===2?Cx():null;w=Ic(-1,De.sleeve,We),x=Ic(1,De.sleeve,null),w.arm.position.set(-.94,-.06,.12),x.arm.position.set(.94,-.06,.12);const $e=yx();$e.position.set(-.72,-.16,.18),$e.rotation.x=-.35,w.arm.add($e),le.add(w.arm,x.arm),y.push({leftArm:w,rightArm:x,towel:$e})}let M=0,C=0,A=0,P=-1,I=0,N="idle",F=0,k=!1,V=()=>{};function B(ne){V=ne}function J(ne){I=(ne%E.length+E.length)%E.length,E.forEach((le,De)=>{le.visible=De===I})}function Y(){let ne=Math.floor(Math.random()*Ra.length);ne===P&&(ne=(ne+1)%Ra.length),P=ne,V(Ra[ne]),A=2.4,C=1.4}function ee(){M=.45}function pe(ne){k=!!ne,k&&N!=="clap"&&N!=="angry"&&(N="impatient",F=0)}function we(ne){return ne[Math.floor(Math.random()*ne.length)]}function qe(){N="clap",F=0,k=!1,V(we(xx)),A=2.2,C=1.4}function q(){N="angry",F=0,k=!1,V(we(vx)),A=2.4}function ve(){N="celebrate",F=0,k=!1,V(we(["MATCH! Mind the rind!","Exactly the price I had in mind.","A deal beautifully aged."])),A=2,C=1.2}function Ne(ne){const le=ne==="vice"||ne==="action";r.scale.setScalar(le?1.05:1),d.forEach(De=>De.pupil.scale.setScalar(le?1.35:1))}function Ve(ne){const le=((ne??I)%4+4)%4;return([.95,.82,.68,.55][le]??.95)+Math.random()*.32}function Se(ne,le,De){F+=ne,r.position.y=1.48+Math.sin(le*1.7)*.045+Math.sin(le*.45)*.02,r.rotation.y=Math.sin(le*.55)*.1,r.rotation.z=Math.sin(le*.38+1.2)*.045,r.rotation.x=Math.sin(le*.31)*.02;const We=N==="angry"?Math.max(0,1-F/1.6):0,$e=N==="clap"?Math.max(0,1-F/1.1):0,$=N==="celebrate"?Math.max(0,1-F/1.2):0,de=k?.2:We?-.24:0;u.rotation.z=-.18+de+Math.sin(le*.9)*.02,h.rotation.z=.34-de+Math.sin(le*.8+1)*.02;for(const he of y){const W=he.leftArm.arm,te=he.rightArm.arm;if(W.rotation.set(Math.sin(le*.9)*.05,Math.sin(le*.6)*.06,Math.sin(le*1.4)*.1),te.rotation.set(Math.sin(le*1.25+1)*.07,Math.sin(le*.8+2)*.05,Math.sin(le*1.05+.5)*.06),W.position.set(-.94,-.06,.12),te.position.set(.94,-.06,.12),he.leftArm.glove.rotation.z=Math.sin(le*2.1)*.12,he.rightArm.glove.rotation.x=Math.sin(le*1.7+1)*.1,he.towel&&(he.towel.visible=We>0),k&&(W.rotation.x-=.28,W.rotation.z+=Math.sin(le*7)*.12,te.rotation.z-=.2,te.rotation.x+=Math.sin(le*9)*.08),$e>0){const ue=$e*Math.abs(Math.sin(F*13));W.position.x=-.94+.46*$e,te.position.x=.94-.46*$e,W.rotation.y+=.85*$e+ue*.15,te.rotation.y-=.85*$e+ue*.15,W.rotation.z+=ue*.25,te.rotation.z-=ue*.25}$>0&&(te.rotation.x-=.9*$,W.rotation.y+=.6*$),We>0&&(W.rotation.x-=1*We,W.position.z+=.34*We,te.rotation.z-=.55*We)}const ce=y[I];if(M>0){M-=ne;const he=Math.max(0,M/.45);ce.rightArm.arm.rotation.x-=1.25*he,ce.rightArm.arm.position.z+=(1-he)*.55}p.forEach((he,W)=>{he.visible=k||We>0,he.visible&&(he.position.y=.14+Math.floor(W/3)*.28+Math.sin(le*3+he.userData.phase)*.03)}),C>0?(C-=ne,f.rotation.z=Math.sin(C*16)*.22*Math.min(1,C)):f.rotation.z*=.9,d.forEach((he,W)=>{he.pupil.position.x=Math.sin(le*(1+W*.2))*.025,he.pupil.position.y=Math.sin(le*.8+W)*.012,he.pupil.scale.lerp(new D(1,1,1),ne*4)}),r.scale.lerp(new D(1,1,1),ne*4),A>0&&(A-=ne),De&&A<=0&&Math.random()<ne*.05&&Y()}return{root:t,onSay:B,setTier:J,taunt:Y,slap:ee,celebrate:ve,clap:qe,angry:q,setImpatient:pe,reactToCall:Ne,reactionDelay:Ve,update:Se}}const Lx={market:"/assets/audio/market_loop.ogg",upbeat:"/assets/audio/upbeat_loop.ogg",vice:"/assets/audio/vice_tension.ogg",vendor:"/assets/audio/vendor_sting.mp3",march:"/assets/audio/march.mp3",victories:"/assets/audio/victories.mp3"};function Ix(){let i=null,e=!0,t=null;const n={};for(const[d,u]of Object.entries(Lx)){const h=new Audio(u);h.loop=!0,h.volume=d==="market"?.28:.25,n[d]=h}function s(){if(!i){const d=window.AudioContext||window.webkitAudioContext;d&&(i=new d)}i&&i.state==="suspended"&&i.resume()}function r(d){if(e&&(s(),!(t===d&&n[d].paused===!1))){for(const[u,h]of Object.entries(n))u!==d&&(h.pause(),h.currentTime=0);t=d,n[d].play().catch(()=>{})}}function a(){for(const d of Object.values(n))d.pause();t=null}function o(){return e=!e,e?t&&n[t].play().catch(()=>{}):a(),e}function l(d,u,h="triangle",f=.12,p=0){if(!e&&f>0||(s(),!i))return;const v=i.createOscillator(),g=i.createGain();v.type=h,v.frequency.setValueAtTime(d,i.currentTime),p&&v.frequency.exponentialRampToValueAtTime(Math.max(40,d+p),i.currentTime+u),g.gain.setValueAtTime(f,i.currentTime),g.gain.exponentialRampToValueAtTime(.001,i.currentTime+u),v.connect(g),g.connect(i.destination),v.start(),v.stop(i.currentTime+u)}function c(d=.08,u=.16){if(s(),!i)return;const h=i.createBuffer(1,Math.floor(i.sampleRate*d),i.sampleRate),f=h.getChannelData(0);for(let g=0;g<f.length;g++)f[g]=(Math.random()*2-1)*(1-g/f.length);const p=i.createBufferSource(),v=i.createGain();v.gain.value=u,p.buffer=h,p.connect(v),v.connect(i.destination),p.start()}return{play:r,stop:a,toggle:o,get enabled(){return e},sfx:{card:()=>{c(.06,.12),l(280,.07,"triangle",.07,-80)},slap:()=>{c(.12,.28),l(160,.12,"square",.09,-90)},match:()=>{l(523,.14,"triangle",.14),setTimeout(()=>l(784,.22,"triangle",.14),90)},win:()=>{[523,659,784,1046].forEach((d,u)=>setTimeout(()=>l(d,.24,"triangle",.13),u*85))},fail:()=>{l(220,.22,"sawtooth",.09,-90)},register:()=>{l(1046,.1,"sine",.12),setTimeout(()=>l(1318,.14,"sine",.1),70)},job:()=>{l(440,.1,"triangle",.12),setTimeout(()=>l(660,.16,"triangle",.12),70)},wheel:()=>{for(let d=0;d<6;d++)setTimeout(()=>l(360+d*55,.05,"square",.05),d*60)},jobStart:()=>{l(330,.09,"square",.07),setTimeout(()=>l(494,.14,"triangle",.09),85)},tension:()=>{l(880,.04,"square",.045)},taunt:()=>{l(196,.18,"sawtooth",.06,40)}}}}function Dx(i,e){const s=new Wt(.09,.09,.02,12),r=new st({color:16043368,metalness:.65,roughness:.28,emissive:7031301,emissiveIntensity:.25}),a=new It(.09,.09,.012),o=new st({color:16777215,roughness:.7}),l=new Ss(new It(.22,.32,.012),new st({color:15984592,roughness:.6}),16);l.instanceMatrix.setUsage($r),i.add(l);const c=new Ss(s,r,48),d=new Ss(a,o,64);c.instanceMatrix.setUsage($r),d.instanceMatrix.setUsage($r),i.add(c,d);const u=[],h=[],f=[],p=new Zt,v=new nt;let g=0,m=0;const S=document.createElement("div");S.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:15;opacity:0;transition:opacity .18s;",document.getElementById("app").appendChild(S);function E(){return new D(.88,.94,.6).unproject(e)}function y(A,P=12,I=16043368){const N=E();for(let F=0;F<P&&u.length<48;F++){const k=N.clone().sub(A).multiplyScalar(.55+Math.random()*.35);k.x+=(Math.random()-.5)*3.2,k.y+=2.5+Math.random()*2.2,k.z+=(Math.random()-.5)*2,u.push({p:A.clone().add(new D((Math.random()-.5)*.5,.1,(Math.random()-.5)*.4)),v:k,life:0,max:.85+Math.random()*.3,spin:Math.random()*8,color:I})}}function w(A,P=4){for(let I=0;I<P&&f.length<16;I++)f.push({p:A.clone(),v:new D((Math.random()-.5)*4,2.5+Math.random()*2,(Math.random()-.5)*2.5),life:0,max:1+Math.random()*.4,spin:(Math.random()-.5)*10})}function x(A,P=28){const I=[16043368,14252652,4038347,8368233,9260467,15984592];for(let N=0;N<P&&h.length<64;N++)h.push({p:A.clone().add(new D((Math.random()-.5)*3,2.6+Math.random(),(Math.random()-.5)*2)),v:new D((Math.random()-.5)*1.6,-.6-Math.random(),(Math.random()-.5)*1.2),life:0,max:2+Math.random(),spin:Math.random()*10,color:I[N%I.length]})}function _(A="rgba(244,205,104,.32)"){S.style.background=A,S.style.opacity="1",setTimeout(()=>{S.style.opacity="0"},90)}function M(A=.08){g=Math.max(g,A),m=.28}function C(A){for(let P=u.length-1;P>=0;P--){const I=u[P];if(I.life+=A,I.v.y-=9*A,I.p.addScaledVector(I.v,A),I.life>=I.max){u.splice(P,1);continue}}for(let P=0;P<48;P++)if(P<u.length){const I=u[P];p.position.copy(I.p),p.rotation.set(Math.PI/2+I.spin*I.life,I.spin*I.life*.6,0),p.scale.setScalar(1),p.updateMatrix(),c.setMatrixAt(P,p.matrix),v.setHex(I.color),c.setColorAt(P,v)}else p.position.set(0,-999,0),p.scale.setScalar(0),p.updateMatrix(),c.setMatrixAt(P,p.matrix);c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0);for(let P=f.length-1;P>=0;P--){const I=f[P];I.life+=A,I.v.y-=7*A,I.p.addScaledVector(I.v,A),I.life>=I.max&&f.splice(P,1)}for(let P=0;P<16;P++){if(P<f.length){const I=f[P];p.position.copy(I.p),p.rotation.set(.2,I.spin*I.life,I.spin*I.life*.4),p.scale.setScalar(1)}else p.position.set(0,-999,0),p.scale.setScalar(0);p.updateMatrix(),l.setMatrixAt(P,p.matrix)}l.instanceMatrix.needsUpdate=!0;for(let P=h.length-1;P>=0;P--){const I=h[P];I.life+=A,I.v.y-=2.2*A,I.p.addScaledVector(I.v,A),I.life>=I.max&&h.splice(P,1)}for(let P=0;P<64;P++)if(P<h.length){const I=h[P];p.position.copy(I.p),p.rotation.set(I.spin*I.life,I.spin*I.life,0),p.scale.setScalar(1),p.updateMatrix(),d.setMatrixAt(P,p.matrix),v.setHex(I.color),d.setColorAt(P,v)}else p.position.set(0,-999,0),p.scale.setScalar(0),p.updateMatrix(),d.setMatrixAt(P,p.matrix);d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),g>0&&(g-=A/m*g,g<.002&&(g=0),e.position.x+=(Math.random()-.5)*g,e.position.y+=(Math.random()-.5)*g)}return{spawnCoins:y,spawnCards:w,spawnConfetti:x,flash:_,shakeScreen:M,update:C}}const Jd="vv_meta_v1",Nx=[["fortune","FORTUNE","FORTUNE cards",15,16043368],["vice","VICE","VICE cards",25,9260467],["badbreak","BAD BREAK","BAD BREAK cards",15,13222596],["lifestyle","LIFESTYLE","LIFESTYLE cards",53,14252652],["action","WILD","WILD cards",10,4038347]],Ux=[["SHOP SIGN",120],["DISPLAY CASE",180],["COOLER",260],["CHECKOUT",380],["REGISTER",520]],Ox=["Neighborhood Grocery","Discount Market","Corner Bodega","Farmers Market","Butcher Shop","Fishmonger","Cheese Shop","Health Co-op","Asian Grocery","Gas-Station Convenience","Pastel Ice Cream","Gelateria","Bubble Tea Parlour","Cookie Store","Cake Boutique","Macaron Shop","Donut Shop","Chocolate Shop","Crystal & Reiki","Apothecary","Bath & Body","Fragrance Counter","Yoga Studio Shop","Tea Shop","Barbershop","Bookstore","Vinyl Shop","Comics","Toy Store","Art Supply","Fabric & Craft","Hardware","Flower Shop","Pet Store","Post Office","Bank Branch","Laundromat","Pharmacy","Museum Gift Shop","Airport Kiosk","Taco Truck","Juice Van","Coffee Cart","Night Market","Street Bazaar","Stadium Concession","Holiday Pop-Up","Flea Market"];function Fx(){try{return JSON.parse(localStorage.getItem(Jd))||{}}catch{return{}}}function gr(i){try{localStorage.setItem(Jd,JSON.stringify(i))}catch{}}function Bx({scene:i,market:e,game:t,audio:n,onTierPick:s}){const r=Object.assign({album:{},maxTier:0,landmarks:[0,0,0,0,0],lastSpin:"",rolls:0,spent:0},Fx()),a=document.createElement("div");a.className="meta-panel hidden",a.innerHTML=`
    <div class="meta-head"><h2>TYCOON FILES</h2><button id="meta-close">CLOSE ✕</button></div>
    <div class="meta-tabs">
      <button class="meta-tab active" data-tab="album">STICKER ALBUM</button>
      <button class="meta-tab" data-tab="map">SHOP MAP</button>
      <button class="meta-tab" data-tab="upgrades">LANDMARKS</button>
      <button class="meta-tab" data-tab="wheel">DAILY WHEEL</button>
    </div>
    <div id="meta-body"></div>`,document.getElementById("app").appendChild(a);function o(){r.landmarks.forEach((p,v)=>{for(let g=0;g<Math.min(p,6);g++)e.boardLoop.houseFor(v,g)}),e.setLandmarkLevels(r.landmarks)}function l(){const p=document.getElementById("meta-body");p.innerHTML=Nx.map(([v,g,m,S,E])=>{const y=Math.min(S,r.album[v]||0),w=Math.round(y/S*100),x=Array.from({length:Math.min(9,S)},(_,M)=>`<span class="slot ${M<Math.round(y/S*9)?"filled":""}" style="--c:#${E.toString(16).padStart(6,"0")}"></span>`).join("");return`<div class="set-row"><div class="set-title">${g} <small>${m}</small></div>
        <div class="slots">${x}</div><div class="set-prog">${y} / ${S} · ${w}%</div></div>`}).join("")+'<p class="meta-note">Win cards in the hand-race to fill sets. Completing a set grants bonus rolls.</p>'}function c(){const p=document.getElementById("meta-body");p.innerHTML=`<p class="meta-note">Finish a tier to unlock the next shop. 48 layouts are spec'd; 10 are playable now.</p>
      <div class="shop-grid">${Ox.map((v,g)=>{const m=[0,1,2,3,10,14,18,40,41,25].includes(g),S=m&&g<=r.maxTier;return`<div class="shop-cell ${S?"open":""}" ${S?`data-shop="${g}"`:""}>
          <b>${g+1}. ${v}</b><small>${S?"PLAYABLE":m?"LOCKED":"SPEC ONLY"}</small></div>`}).join("")}</div>`,p.querySelectorAll("[data-shop]").forEach(v=>v.addEventListener("click",()=>{const g=+v.dataset.shop,m=[0,1,2,3,4,6,5,7,8,9][g]??0;s(m),a.classList.add("hidden")}))}function d(){const p=document.getElementById("meta-body"),v=Math.max(0,t.state.score.player);p.innerHTML=Ux.map(([g,m],S)=>{const E=r.landmarks[S],y=m*(E+1);return`<div class="set-row"><div class="set-title">${g} <small>Lv ${E}/6</small></div>
        <div class="set-prog">${"■".repeat(E)}${"□".repeat(6-E)}</div>
        <button class="buy-land" data-i="${S}" data-price="${y}" ${v<y||E>=6?"disabled":""}>UPGRADE · ${y} pts</button></div>`}).join("")+`<p class="meta-note">Balance: ${v} pts · each upgrade drops a house on the table.</p>`,p.querySelectorAll(".buy-land").forEach(g=>g.addEventListener("click",()=>{const m=+g.dataset.i,S=+g.dataset.price;r.landmarks[m]>=6||(t.spendPoints(S),r.landmarks[m]++,r.spent+=S,gr(r),o(),d(),n.sfx.register())}))}function u(){const p=document.getElementById("meta-body"),v=new Date().toISOString().slice(0,10),g=r.lastSpin!==v;p.innerHTML=`<div class="wheel-box">
      <div class="wheel-disc">🎡</div>
      <p class="meta-note">${g?"One free spin per day.":"Come back tomorrow for another spin."}</p>
      <button id="spin-btn" ${g?"":"disabled"}>SPIN</button>
      <div id="wheel-result">${r.lastResult||""}</div></div>`;const m=document.getElementById("spin-btn");m&&m.addEventListener("click",()=>{r.lastSpin=v;const S=["SHIELD +1","BONUS SLAM +1","DRAW 3 CARDS","+25 BALANCE","ROLLS +5"],E=S[Math.floor(Math.random()*S.length)];r.lastResult="YOU WON: "+E,E.startsWith("SHIELD")?t.reward("shield"):E.startsWith("BONUS")?t.reward("bonus"):E.startsWith("DRAW")?t.reward("draw"):E.startsWith("+25")?t.reward("points"):r.rolls+=5,gr(r),n.sfx.wheel(),u()})}const h={album:l,map:c,upgrades:d,wheel:u};a.querySelectorAll(".meta-tab").forEach(p=>p.addEventListener("click",()=>{a.querySelectorAll(".meta-tab").forEach(v=>v.classList.remove("active")),p.classList.add("active"),h[p.dataset.tab]()})),a.querySelector("#meta-close").addEventListener("click",()=>a.classList.add("hidden"));const f=document.createElement("button");return f.className="btn meta-open",f.textContent="🏆 TYCOON FILES",f.addEventListener("click",()=>{a.classList.toggle("hidden"),h[a.querySelector(".meta-tab.active").dataset.tab]()}),document.querySelector("#left").appendChild(f),o(),{onCardWon(p){r.album[p.type]=(r.album[p.type]||0)+1,gr(r)},onTierComplete(p){r.maxTier=Math.max(r.maxTier,p),gr(r)},refresh(){a.classList.contains("hidden")||h[a.querySelector(".meta-tab.active").dataset.tab]()},panel:a}}const _r=["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"];function Dc(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function kx({decks:i,market:e,physics:t,banker:n,audio:s,ui:r,vfx:a}){let o=i.master,l=[],c=[];const d={player:[],banker:[]},u=[],h=[],f=new It(.62,.014,.93),p={player:0,banker:0},v={player:0,banker:0},g={player:0,banker:0};let m=0,S=0,E="player",y="idle",w=!1,x=0,_=null,M=null,C=0,A=0,P=0,I=null,N=0;const F=i.callCycle;function k(){return F[S%F.length]}function V(W){r.log(W)}function B(W,te=!1){r.banner(W,te)}function J(){r.stats({deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,score:p.player,bankerScore:p.banker,shield:C,bonusSlam:A,tier:m}),r.hand(d.player),r.call(k()),r.slapHot(!!_),r.job(M)}function Y(W=!1){for(l=Dc(o.map(te=>({...te}))),d.player=[],d.banker=[],c=[],u.length=0;h.length;){const te=h.pop();te.parent?.remove(te),te.material?.dispose()}W&&(p.player=p.banker=0,v.player=v.banker=0,g.player=g.banker=0),S=0,E="player",y="choose",_=null,M=null,C=0,A=0,P=0,I=null;for(let te=0;te<5;te++)d.player.push(l.pop()),d.banker.push(l.pop());e.resetProps(),e.setJobActive(null),n.setTier(m),s.play(_r[m%_r.length]),B("Your turn — slap a card down!"),V(`Tier ${m+1} begins. Call starts with ${k().toUpperCase()}.`),n.taunt(),J()}function ee(){w=!0,Y(!0)}function pe(W){o=W==="deck1"?i.deck1:i.master,Y(!0),r.log(`Deck switched to ${o.length} cards.`)}function we(W){m=Math.max(0,Math.min(9,W)),e.setTier(m),n.setTier(m),Y(!1)}function qe(W,te){const ue=Hd(W),Oe=new st({map:ue,roughness:.6,side:bt}),Ce=new oe(f,Oe);Ce.userData.isCard=!0,Ce.castShadow=!0;const Ue=te==="player"?new D(0,1.15,2.2):new D(0,1.6,-1.9);return Ce.position.copy(Ue),e.root.parent.add(Ce),h.push(Ce),t.addCardBody(Ce,Ue),Ce}function q(W,te=1){for(let ue=0;ue<te;ue++){if(!l.length){if(!c.length)break;l=Dc(c.splice(0))}const Oe=l.pop();Oe&&d[W].push(Oe)}}const ve=[["stock","bag","sample"],["sort","scan","conveyor"],["deliver","tips","flyers"],["weigh","balance","jackpot"],["scoop","toppings","counter"],["chakra","candles","tarot"],["decorate","case","box"],["taco","salsa","order"],["blend","fruit","cups"],["shelve","display","stamp"]],Ne=[3,4,4,3,3,4,3,3,4,3];function Ve(){if(M||(P++,P<Ne[m]))return;P=0;const W=ve[m][Math.floor(Math.random()*3)],te=Math.random()<.55?"shield":"bonus";e.resetProps(),e.setJobActive(W),M={station:W,reward:te,until:performance.now()+12e3,done:0};const ue=e.jobLabel(W);V(`JOB: ${ue} → +${te==="shield"?"Shield":"Bonus Slam"}`),B(`JOB! ${ue}`,!1),s.sfx.jobStart(),J()}function Se(W){return!M||M.station!==W.station||W.done?!1:(e.completeProp(W),t.placeProp(W),s.sfx.job(),M.done++,M.done>=3&&(M.reward==="shield"?(C++,V("Job complete! +1 Shield (cancels next penalty draw).")):(A++,V("Job complete! +1 Bonus Slam (auto-wins next match).")),B(M.reward==="shield"?"SHIELD EARNED!":"BONUS SLAM EARNED!",!0),s.sfx.register(),a.spawnConfetti(new D(0,1.4,0),24),a.flash("rgba(127,176,105,.24)"),r.pulse(),e.setJobActive(null),M=null),J(),!0)}function ne(W,te){const ue=te==="player"?"banker":"player",Oe=(W.text||"").toLowerCase();if(Oe.includes("swap lives"))[d[te],d[ue]]=[d[ue],d[te]],V(`WILD · SWAP LIVES! ${te==="player"?"You":"The Banker"} swapped entire hands.`),B("SWAP LIVES!",!0);else if(Oe.includes("fortune hijack")){const Ce=d[ue].findIndex(Ue=>Ue.type==="fortune");if(Ce>=0){const[Ue]=d[ue].splice(Ce,1);d[te].push(Ue),V(`WILD · FORTUNE HIJACK! Stole "${Ue.text}".`)}else V("WILD · FORTUNE HIJACK! No fortune to steal.");B("FORTUNE HIJACK!",!0)}else if(Oe.includes("pass misfortune")){const Ce=d[te].findIndex(Ue=>Ue.type==="vice"||Ue.type==="badbreak");if(Ce>=0){const[Ue]=d[te].splice(Ce,1);d[ue].push(Ue),V(`WILD · PASS MISFORTUNE! Passed "${Ue.text}".`)}else V("WILD · PASS MISFORTUNE! Nothing to pass.");B("PASS MISFORTUNE!",!0)}else if(Oe.includes("bury the past")){const Ce=d[te].findIndex(Ue=>Ue.type==="vice");if(Ce>=0){const[Ue]=d[te].splice(Ce,1);Ue.points=Math.abs(Ue.points),Ue.type="fortune",Ue.text="Virtue Restored: "+Ue.text,l.unshift(Ue),V("WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.")}else V("WILD · BURY THE PAST! No vice to bury.");B("BURY THE PAST!",!0)}else if(Oe.includes("virtue signal")){const Ce=d[te].findIndex(Ue=>Ue.type==="vice");if(Ce>=0){const Ue=d[te][Ce];Ue.type="fortune",Ue.points=Math.abs(Ue.points),Ue.text="Virtue Signal: "+Ue.text,V("WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue."),B("VICE → VIRTUE!",!0)}else V("WILD · VIRTUE SIGNAL! No vice to flip.")}else V(`WILD · ${W.text}!`),B("WILD CARD!",!0);s.sfx.wheel()}function le(W,te="player"){if(!w||y==="tierEnd"||E!==te||y==="slapWindow")return!1;const ue=d[te],Oe=ue.findIndex(xt=>xt.id===W);if(Oe<0)return!1;const[Ce]=ue.splice(Oe,1);u.push(Ce),qe(Ce,te),s.sfx.card(),n.reactToCall(Ce.type);const Ue=k(),U=Ce.type==="action",Rt=Ce.type===Ue||U;return V(`${te==="player"?"You":"The Banker"} slap "${Ce.text}" (${Ce.points>=0?"+":""}${Ce.points}) · called ${Ue.toUpperCase()}`),U&&ne(Ce,te),Rt?(y="slapWindow",_={until:performance.now()+1350,bankerAt:performance.now()+n.reactionDelay(m),card:Ce,actor:te},n.setImpatient(!0),B(U?"WILD! SLAM THE PILE!":"MATCH! SLAM THE PILE!",!0),s.sfx.match(),s.play(_r[(m+1)%_r.length])):(S=(S+1)%F.length,E=te==="player"?"banker":"player",B(te==="player"?"No match — Banker’s turn":"No match — your turn!"),Ve(),$e(te)),J(),!0}function De(W){_=null,y="choose";const te=u.splice(0);for(const U of h)U.parent?.remove(U),U.material?.dispose();h.length=0;const ue=W==="player"?"banker":"player";let Oe=0,Ce=0;for(const U of te)Oe+=U.points||0,U.points<0&&Ce++,c.push(U);p[W]+=Oe,v[W]+=Ce,g[W]+=1,W==="player"&&te.forEach(U=>r.onCardWon?.(U));let Ue=te.length>4?2:1;C>0&&ue==="player"&&(C--,Ue=0,V("Shield blocked the penalty draw!")),q(ue,Ue),s.sfx.slap(),s.sfx.win(),t.slapPile(),a.spawnCoins(e.pilePos,Math.min(20,8+te.length),W==="player"?16043368:13214537),a.spawnCards(e.pilePos,3),a.flash(W==="player"?"rgba(244,205,104,.32)":"rgba(141,77,179,.28)"),a.shakeScreen(W==="player"?.07:.045),r.pulse(),n.setImpatient(!1),W==="player"?(n.clap(),B(`YOU WIN THE PILE! +${Oe} pts`,!0),V(`You won ${te.length} cards (${Oe>=0?"+":""}${Oe} pts).`)):(n.celebrate(),B(`BANKER WINS THE PILE! ${Oe} pts`,!0),V(`The Banker won ${te.length} cards (${Oe} pts).`)),S=(S+1)%F.length,E=W,Ve(),$e(W),J()}function We(W="player"){return!_||y!=="slapWindow"?!1:W==="player"&&A>0?(A--,V("Bonus Slam used — instant pile victory!"),De("player"),!0):(De(W),!0)}function $e(W){if(!(d[W].length>0)&&(q(W,Math.min(5,l.length)),d[W].length===0)){y="tierEnd";const te=p.player,ue=p.banker,Oe=te>ue||te===ue&&v.player<=v.banker;I=Oe?"player":"banker",r.onTierComplete?.(m),B(Oe?"TIER CLEARED! YOU WIN!":"THE BANKER WINS THIS TIER",!0),s.sfx.win(),a.spawnConfetti(new D(0,2,0),56),a.flash("rgba(244,205,104,.4)"),a.shakeScreen(.1),r.pulse(),r.tierEnd({tier:m,winner:I,playerScore:te,bankerScore:ue,playerNeg:v.player,bankerNeg:v.banker,hasNext:m<9})}}function $(W,te){if(!(!w||y==="tierEnd")){if(M&&te>M.until&&(e.setJobActive(null),V("Job expired — the market moves on."),M=null),_){if(_.until-te<420&&te-N>140&&(N=te,s.sfx.tension()),te>=_.bankerAt){n.slap(),We("banker");return}if(te>=_.until){const ue=_.actor;n.setImpatient(!1),n.angry(),s.sfx.fail(),B("Too slow! Both players draw."),V("Nobody slammed — both draw 1."),q("player",1),q("banker",1),_=null,y="choose",S=(S+1)%F.length,E=ue==="banker"?"player":"banker",J()}return}if(E==="banker"&&y==="choose"){if(x-=W,x<=0){x=1.15+Math.random()*.45;const ue=k();let Oe=d.banker.find(Ce=>Ce.type===ue)||d.banker.find(Ce=>Ce.type==="action");(!Oe||Math.random()<.35)&&(Oe=d.banker[Math.floor(Math.random()*d.banker.length)]),Oe?le(Oe.id,"banker"):(E="player",J())}}else E==="player"&&(x=1.15+Math.random()*.45)}}function de(W){p.player=Math.max(0,p.player-W),J()}function ce(W){W==="shield"?C++:W==="bonus"?A++:W==="draw"?q("player",3):W==="points"&&(p.player+=25),J()}function he(W){const te=W||ve[m][0],ue="shield";e.resetProps(),e.setJobActive(te),M={station:te,reward:ue,until:performance.now()+12e3,done:0},V(`JOB: ${e.jobLabel(te)} → +Shield`),J()}return{start:ee,sync:J,playCard:le,slam:We,handlePropClick:Se,update:$,setDeck:pe,setTier:we,newRound:Y,forceJob:he,spendPoints:de,reward:ce,get state(){return{phase:y,turn:E,call:k(),tier:m,score:p,negative:v,wins:g,job:M,slapWindow:_,deck:l.length,pile:u.length,hand:d.player.length,bankerHand:d.banker.length,shield:C,bonusSlam:A}}}}const zx=document.getElementById("app"),ln=new __({antialias:!0,powerPreference:"high-performance"});ln.setPixelRatio(Math.min(window.devicePixelRatio,2));ln.setSize(window.innerWidth,window.innerHeight);ln.shadowMap.enabled=!0;ln.shadowMap.type=Nc;ln.outputColorSpace=Ft;ln.toneMapping=Ao;ln.toneMappingExposure=.94;zx.appendChild(ln.domElement);const tn=new sd,Hx=new Ns(ln);tn.environment=Hx.fromScene(new x_,.04).texture;tn.background=new nt(1911852);tn.fog=new Bo(1911852,14,30);const In=new pn(56,window.innerWidth/window.innerHeight,.1,60);In.position.set(0,2.65,5.1);In.lookAt(0,1.15,-.8);const Gx=new ff(16774108,7044473,.85);tn.add(Gx);const di=new gf(16771522,1.25);di.position.set(5,9,6);di.castShadow=!0;di.shadow.mapSize.set(2048,2048);di.shadow.camera.left=-12;di.shadow.camera.right=12;di.shadow.camera.top=12;di.shadow.camera.bottom=-12;tn.add(di);const Ot=i=>document.getElementById(i),Es=Ot("modal"),hs=Ot("banner"),Ca=Ot("log"),yo=Ot("hand"),Eo=Ot("banker-say"),Zd=Ot("slap");let Ar=0,Ht,en;const fs={stats(i){Ot("stat-deck").textContent=i.deck,Ot("stat-pile").textContent=i.pile,Ot("stat-hand").textContent=i.hand,Ot("stat-score").textContent=i.score+(i.shield?" 🛡":"")+(i.bonusSlam?" ⚡":""),Ot("stat-banker").textContent=i.bankerScore,Ot("tier-name").textContent=en.tierName},hand(i){yo.innerHTML="";const e=Math.min(152,Math.floor((window.innerWidth*.94-(i.length-1)*10)/Math.max(1,i.length))),t=Math.max(74,e),n=Math.round(t*1.5),s=Ot("preview");s.classList.remove("on"),i.forEach((r,a)=>{const o=C_(r),l=document.createElement("div");l.className="hand-card",l.dataset.cardId=r.id,l.style.width=t+"px",l.style.height=n+"px",l.style.backgroundImage=`url(${o})`,l.title=`${r.text} (${r.points>=0?"+":""}${r.points})`;const c=document.createElement("div");c.className="tag",c.textContent=`${a+1} · ${r.type.toUpperCase()} ${r.points>=0?"+":""}${r.points}`,l.appendChild(c),l.addEventListener("mouseenter",()=>{s.style.backgroundImage=`url(${o})`,s.innerHTML=`<div class="cap">${r.text} · ${r.points>=0?"+":""}${r.points} pts</div>`,s.classList.add("on")}),l.addEventListener("mouseleave",()=>s.classList.remove("on")),l.addEventListener("click",()=>{s.classList.remove("on"),Ht.playCard(r.id,"player")}),yo.appendChild(l)})},call(i){document.querySelectorAll(".call-word").forEach(e=>{e.classList.toggle("active",e.dataset.type===i)}),en?.boardLoop.setActive(i)},banner(i,e){hs.textContent=i,hs.className=e?"match":"",e&&(hs.style.animation="none",hs.offsetWidth,hs.style.animation="")},log(i){const e=document.createElement("div");for(e.textContent=i,Ca.prepend(e);Ca.children.length>30;)Ca.lastChild.remove()},say(i){Eo.textContent=i,Eo.classList.add("on"),Ar=2.6},slapHot(i){Zd.classList.toggle("hot",i)},pulse(){const i=Ot("stat-score");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse"),setTimeout(()=>i.classList.remove("pulse"),500)},job(i){const e=Ot("job");if(!i){e.classList.remove("on");return}e.classList.add("on"),e.innerHTML=`<b>JOB (${i.done}/3)</b><br>${en.jobLabel(i.station)}<br><small>Reward: ${i.reward==="shield"?"Shield":"Bonus Slam"}</small>`},tierEnd(i){const e=i.winner==="player"?"You cleared the tier!":"The Cheese-Wheel Banker takes this tier.";Es.classList.remove("hidden"),Es.querySelector(".card-modal").innerHTML=`
      <h2>${i.winner==="player"?"Delightful!":"Aged & Smug!"}</h2>
      <div class="sub">${e}</div>
      <div class="rules">
        <b>LIFE BALANCE</b><br/>
        You: <b>${i.playerScore}</b> pts (${i.playerNeg} negative cards)<br/>
        The Banker: <b>${i.bankerScore}</b> pts (${i.bankerNeg} negative cards)<br/>
        <br/>Tie-break: fewest negative-point cards wins.
      </div>
      <button id="next-tier">${i.hasNext?"Enter Next Tier":"Play Again from Tier 1"}</button>
    `,Ot("next-tier").addEventListener("click",()=>{if(Es.classList.add("hidden"),i.hasNext){const t=i.tier+1;document.querySelectorAll("#tiers .btn").forEach(n=>n.classList.toggle("active",+n.dataset.tier===t)),applyTierAtmosphere(t),Ht.setTier(t)}else document.querySelectorAll("#tiers .btn").forEach(t=>t.classList.toggle("active",+t.dataset.tier==0)),applyTierAtmosphere(0),Ht.setTier(0)})}};async function Vx(){try{await document.fonts.ready}catch{}await b_(),en=fx(tn);const i=await _x(en),e=Px(tn,en.bankerPos),t=Ix(),n=Dx(tn,In);Ht=kx({decks:Sc,market:en,physics:i,banker:e,audio:t,ui:fs,vfx:n});const s=Bx({scene:tn,market:en,game:Ht,audio:t,onTierPick(x){r(x),document.querySelectorAll("#tiers .btn").forEach(_=>_.classList.toggle("active",+_.dataset.tier===x)),Ht.setTier(x)}});fs.onCardWon=x=>s.onCardWon(x),fs.onTierComplete=x=>s.onTierComplete(x),e.onSay(x=>{fs.say(x),t.sfx.taunt()}),fs.log(`Physics: ${i.engine}. Deck: ${Sc.master.length} cards.`),Ht.sync(),window.__vv={camera:In,scene:tn,market:en,banker:e,physics:i,game:Ht,audio:t};function r(x){const _=en.tierSky;tn.background=new nt(_),tn.fog.color.setHex(_),tn.fog.near=x===2?18:14,tn.fog.far=x===2?38:30}r(0);const a=new xf,o=new _e;function l(x,_,M="point"){return o.x=x/window.innerWidth*2-1,o.y=-(_/window.innerHeight)*2+1,a.setFromCamera(o,In),{origin:a.ray.origin.clone(),direction:a.ray.direction.clone(),action:M}}function c(x){a.set(x.origin,x.direction);const _=en.props.filter(C=>!C.done).map(C=>C.mesh),M=a.intersectObjects([..._,en.island,e.root],!0);for(const C of M){let A=C.object;for(;A;){if(A.userData?.id){const P=en.props.find(I=>I.id===A.userData.id);if(P&&Ht.handlePropClick(P))return"job"}A=A.parent}if(d(C.object,e.root))return e.taunt(),"taunt";if(d(C.object,en.island)&&Ht.slam("player"))return"slap"}return"none"}function d(x,_){let M=x;for(;M;){if(M===_)return!0;M=M.parent}return!1}window.__vvInteract=(x,_,M)=>c(l(x,_,M)),ln.domElement.addEventListener("pointerdown",x=>{Es.classList.contains("hidden")&&c(l(x.clientX,x.clientY,"slap"))});let u=0,h=0,f=0,p=0,v=!1,g=0,m=0;ln.domElement.addEventListener("pointermove",x=>{v&&(h=ks.clamp(h-(x.clientX-g)*.004,-.55,.55),p=ks.clamp(p-(x.clientY-m)*.003,-.18,.25),g=x.clientX,m=x.clientY)}),ln.domElement.addEventListener("pointerdown",x=>{v=!0,g=x.clientX,m=x.clientY}),window.addEventListener("pointerup",()=>{v=!1});const S={};window.addEventListener("keydown",x=>{S[x.code]=!0,x.code==="Space"&&(x.preventDefault(),Ht.slam("player"));const _=/^Digit([1-9])$/.exec(x.code);if(_){const M=yo.children[+_[1]-1];M&&M.click()}}),window.addEventListener("keyup",x=>{S[x.code]=!1}),Zd.addEventListener("click",()=>Ht.slam("player")),Ot("start").addEventListener("click",()=>{Es.classList.add("hidden"),t.play("market"),Ht.start()}),Ot("music-btn").addEventListener("click",x=>{const _=t.toggle();x.target.textContent=`Music: ${_?"On":"Off"}`,_&&t.play(["market","upbeat","market","victories","march","vice","march","vendor","upbeat","victories"][Ht.state.tier])}),Ot("deck-btn").addEventListener("click",x=>{const _=x.target.textContent.includes("118");x.target.textContent=_?"Deck: 58":"Deck: 118",Ht.setDeck(_?"deck1":"master")}),document.querySelectorAll("#tiers .btn").forEach(x=>{x.addEventListener("click",()=>{document.querySelectorAll("#tiers .btn").forEach(_=>_.classList.remove("active")),x.classList.add("active"),r(+x.dataset.tier),Ht.setTier(+x.dataset.tier)})}),window.addEventListener("resize",()=>{In.aspect=window.innerWidth/window.innerHeight,In.updateProjectionMatrix(),ln.setSize(window.innerWidth,window.innerHeight)});const E=new vf;let y=0;function w(){requestAnimationFrame(w);const x=Math.min(E.getDelta(),.05);y+=x;const _=performance.now();u+=(h-u)*x*6,f+=(p-f)*x*6;const M=new D(0,2.65,5.1);S.KeyA&&(M.x-=x*2.4),S.KeyD&&(M.x+=x*2.4),S.KeyW&&(M.z-=x*2),S.KeyS&&(M.z+=x*2),M.x=ks.clamp(M.x,-3.2,3.2),M.z=ks.clamp(M.z,3,6.2);const C=new D(Math.sin(u)*5,1.15+f*3,-.8);In.position.lerp(M,x*8),In.lookAt(C),i.step(x),n.update(x),en.boardLoop.update(x,y),e.update(x,y,Ht.state.phase!=="tierEnd"),Ht.update(x,_),Ar>0&&(Ar-=x,Ar<=0&&Eo.classList.remove("on")),ln.render(tn,In)}w()}Vx();export{gx as _};
