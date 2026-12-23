(()=>{var y0=0,kf=1,v0=2;var kc=1,M0=2,uo=3,es=0,gn=1,dn=2,sa=0,fo=1,Bf=2,zf=3,Hf=4,S0=5;var ra=100,w0=101,E0=102,T0=103,A0=104,R0=200,C0=201,I0=202,P0=203,Gf=204,Vf=205,L0=206,D0=207,N0=208,F0=209,O0=210,U0=211,k0=212,B0=213,z0=214,_h=0,yh=1,vh=2,Va=3,Mh=4,Sh=5,Wa=6,wh=7,Kh=0,H0=1,G0=2,ts=0,Wf=1,qf=2,Xf=3,$f=4,jf=5,Kf=6,Bc=7,vf="attached",V0="detached",Yf=300,Fs=301,cr=302,zc=303,Hc=304,Ki=1e3,gi=1001,qa=1002,Gt=1003,po=1004;var Gc=1005;var on=1006,Yh=1007;var yi=1008;var Qn=1009,Jf=1010,Zf=1011,mo=1012,Jh=1013,Ni=1014,Nn=1015,Fi=1016,Zh=1017,Qh=1018,aa=1020,Qf=35902,ep=35899,tp=1021,np=1022,vi=1023,Yi=1026,ns=1027,eu=1028,tu=1029,lr=1030,nu=1031;var iu=1033,Vc=33776,Wc=33777,qc=33778,Xc=33779,su=35840,ru=35841,au=35842,ou=35843,cu=36196,lu=37492,hu=37496,uu=37488,du=37489,$c=37490,fu=37491,pu=37808,mu=37809,gu=37810,xu=37811,bu=37812,_u=37813,yu=37814,vu=37815,Mu=37816,Su=37817,wu=37818,Eu=37819,Tu=37820,Au=37821,Ru=36492,Cu=36494,Iu=36495,Pu=36283,Lu=36284,jc=36285,Du=36286;var Vr=2300,Wr=2301,xh=2302,Mf=2303,Sf=2400,wf=2401,Ef=2402,W0=2500;var ip=0,Kc=1,go=2,q0=3200;var Yc=0,X0=1,Os="",Nt="srgb",Gn="srgb-linear",lc="linear",Et="srgb";var bh=7680;var $0=519,j0=512,K0=513,Y0=514,sp=515,J0=516,Z0=517,rp=518,ap=519,op=35044;var cp="300 es",xi=2e3,Xa=2001;function ey(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ty={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ty.Float16Array=Float16Array);function ny(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Q0(){let i=$a("canvas");return i.style.display="block",i}var vg={},ja=null;function hc(...i){let e="THREE."+i.shift();ja?ja("log",e,...i):console.log(e,...i)}function ex(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=ex(i);let e="THREE."+i.shift();if(ja)ja("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=ex(i);let e="THREE."+i.shift();if(ja)ja("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in vg||(vg[e]=!0,Be(...i))}function tx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nx={[_h]:_h,[vh]:Wa,[Mh]:Mh,[Va]:Sh,[yh]:yh,[Wa]:vh,[wh]:wh,[Sh]:Va},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mg=1234567,rc=Math.PI/180,qr=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function lp(i,e){return(i%e+e)%e}function iy(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sy(i,e,t){return i!==e?(t-i)/(e-i):0}function ac(i,e,t){return(1-t)*i+t*e}function ry(i,e,t,n){return ac(i,e,1-Math.exp(-t*n))}function ay(i,e=1){return e-Math.abs(lp(i,e*2)-e)}function oy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ly(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hy(i,e){return i+Math.random()*(e-i)}function uy(i){return i*(.5-Math.random())}function dy(i){i!==void 0&&(Mg=i);let e=Mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fy(i){return i*rc}function py(i){return i*qr}function my(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gy(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Jc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xy(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ei={DEG2RAD:rc,RAD2DEG:qr,generateUUID:Oi,clamp:ct,euclideanModulo:lp,mapLinear:iy,inverseLerp:sy,lerp:ac,damp:ry,pingpong:ay,smoothstep:oy,smootherstep:cy,randInt:ly,randFloat:hy,randFloatSpread:uy,seededRandom:dy,degToRad:fy,radToDeg:py,isPowerOfTwo:my,ceilPowerOfTwo:gy,floorPowerOfTwo:Jc,setQuaternionFromProperEuler:xy,normalize:up,denormalize:hp},xp=class xp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xp.prototype.isVector2=!0;var ie=xp,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=Math.sin(o*_)/v,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-o*d,e[t+2]=l*p+h*d+o*f-c*u,e[t+3]=h*p-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bp=class bp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bp.prototype.isVector3=!0;var I=bp,Wd=new I,Sg=new Jt,_p=class _p{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*x+o*_+c*w,r[3]=a*g+o*v+c*M,r[6]=a*m+o*y+c*b,r[1]=l*x+h*_+u*w,r[4]=l*g+h*v+u*M,r[7]=l*m+h*y+u*b,r[2]=f*x+d*_+p*w,r[5]=f*g+d*v+p*M,r[8]=f*m+d*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qd.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qd.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_p.prototype.isMatrix3=!0;var Ze=_p,qd=new Ze,wg=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eg=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function by(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Ga(s.r),s.g=Ga(s.g),s.b=Ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:lc,toXYZ:wg,fromXYZ:Eg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:wg,fromXYZ:Eg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ut=by();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wa,Eh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wa===void 0&&(wa=$a("canvas")),wa.width=e.width,wa.height=e.height;let s=wa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_y=0,Ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xd(s[a].image)):r.push(Xd(s[a]))}else r=Xd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var yy=0,$d=new I,mn=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=on,a=yi,o=vi,c=Qn,l=i.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Oi(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Yf;mn.DEFAULT_ANISOTROPY=1;var yp=class yp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,w=(m+1)/2,M=(h+f)/4,b=(u+x)/4,E=(p+g)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=b/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yp.prototype.isVector4=!0;var Mt=yp,Th=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ka(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uc=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ah=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jh=class jh{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,p,x,g)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ea.setFromMatrixColumn(e,0).length(),r=1/Ea.setFromMatrixColumn(e,1).length(),a=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vy,e,My)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ys.crossVectors(n,ii),Ys.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ys.crossVectors(n,ii)),Ys.normalize(),Ol.crossVectors(ii,Ys),s[0]=Ys.x,s[4]=Ol.x,s[8]=ii.x,s[1]=Ys.y,s[5]=Ol.y,s[9]=ii.y,s[2]=Ys.z,s[6]=Ol.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],w=n[15],M=s[0],b=s[4],E=s[8],L=s[12],C=s[1],N=s[5],U=s[9],O=s[13],z=s[2],W=s[6],K=s[10],V=s[14],te=s[3],$=s[7],ne=s[11],xe=s[15];return r[0]=a*M+o*C+c*z+l*te,r[4]=a*b+o*N+c*W+l*$,r[8]=a*E+o*U+c*K+l*ne,r[12]=a*L+o*O+c*V+l*xe,r[1]=h*M+u*C+f*z+d*te,r[5]=h*b+u*N+f*W+d*$,r[9]=h*E+u*U+f*K+d*ne,r[13]=h*L+u*O+f*V+d*xe,r[2]=p*M+x*C+g*z+m*te,r[6]=p*b+x*N+g*W+m*$,r[10]=p*E+x*U+g*K+m*ne,r[14]=p*L+x*O+g*V+m*xe,r[3]=_*M+v*C+y*z+w*te,r[7]=_*b+v*N+y*W+w*$,r[11]=_*E+v*U+y*K+w*ne,r[15]=_*L+v*O+y*V+w*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=c*d-l*f,v=o*d-l*u,y=o*f-c*u,w=a*d-l*h,M=a*f-c*h,b=a*u-o*h;return t*(x*_-g*v+m*y)-n*(p*_-g*w+m*M)+s*(p*v-x*w+m*b)-r*(p*y-x*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,v=t*c-s*a,y=t*l-r*a,w=n*c-s*o,M=n*l-r*o,b=s*l-r*c,E=h*x-u*p,L=h*g-f*p,C=h*m-d*p,N=u*g-f*x,U=u*m-d*x,O=f*m-d*g,z=_*O-v*U+y*N+w*C-M*L+b*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(o*O-c*U+l*N)*W,e[1]=(s*U-n*O-r*N)*W,e[2]=(x*b-g*M+m*w)*W,e[3]=(f*M-u*b-d*w)*W,e[4]=(c*C-a*O-l*L)*W,e[5]=(t*O-s*C+r*L)*W,e[6]=(g*y-p*b-m*v)*W,e[7]=(h*b-f*y+d*v)*W,e[8]=(a*U-o*C+l*E)*W,e[9]=(n*C-t*U-r*E)*W,e[10]=(p*M-x*y+m*_)*W,e[11]=(u*y-h*M-d*_)*W,e[12]=(o*L-a*N-c*E)*W,e[13]=(t*N-n*L+s*E)*W,e[14]=(x*v-p*w-g*_)*W,e[15]=(h*w-u*v+f*_)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,_=c*l,v=c*h,y=c*u,w=n.x,M=n.y,b=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+y)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+v)*b,s[9]=(g-_)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ea.set(s[0],s[1],s[2]).length(),o=Ea.set(s[4],s[5],s[6]).length(),c=Ea.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let l=1/a,h=1/o,u=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,t.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=xi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===xi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===xi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Xa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jh.prototype.isMatrix4=!0;var $e=jh,Ea=new I,Ii=new $e,vy=new I(0,0,0),My=new I(1,1,1),Ys=new I,Ol=new I,ii=new I,Tg=new $e,Ag=new Jt,_i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ag.setFromEuler(this),this.setFromQuaternion(Ag,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sy=0,Rg=new I,Ta=new Jt,gs=new $e,Ul=new I,qo=new I,wy=new I,Ey=new Jt,Cg=new I(1,0,0),Ig=new I(0,1,0),Pg=new I(0,0,1),Lg={type:"added"},Ty={type:"removed"},Aa={type:"childadded",child:null},jd={type:"childremoved",child:null},Kd=!0,Yd=!0,Tt=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new _i,n=new Jt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ze}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Kd,this.matrixWorldAutoUpdate=Yd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(Cg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Pg,e)}translateOnAxis(e,t){return Rg.copy(e).applyQuaternion(this.quaternion),this.position.add(Rg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ul.copy(e):Ul.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(qo,Ul,this.up):gs.lookAt(Ul,qo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Ta.setFromRotationMatrix(gs),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lg),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ty),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lg),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,wy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yd=e}};Tt.DEFAULT_UP=new I(0,1,0);var It=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},Ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Jd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=lp(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jd(a,r,e+1/3),this.g=Jd(a,r,e),this.b=Jd(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=ix[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ut.workingToColorSpace(Ln.copy(this),e),Math.round(ct(Ln.r*255,0,255))*65536+Math.round(ct(Ln.g*255,0,255))*256+Math.round(ct(Ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Nt){ut.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(kr),Pi.s===0&&(Pi.h=kr.h),kr.s===0&&(kr.h=Pi.h);let n=ac(Pi.h,kr.h,t),s=ac(Pi.s,kr.s,t),r=ac(Pi.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ie;Ie.NAMES=ix;var dc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xr=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new I,xs=new I,Zd=new I,bs=new I,Ra=new I,Ca=new I,Dg=new I,Qd=new I,ef=new I,tf=new I,nf=new Mt,sf=new Mt,rf=new Mt,Za=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),xs.subVectors(n,t),Zd.subVectors(e,t);let a=Li.dot(Li),o=Li.dot(xs),c=Li.dot(Zd),l=xs.dot(xs),h=xs.dot(Zd),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bs.x),c.addScaledVector(a,bs.y),c.addScaledVector(o,bs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return nf.setScalar(0),sf.setScalar(0),rf.setScalar(0),nf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,n),rf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nf,r.x),a.addScaledVector(sf,r.y),a.addScaledVector(rf,r.z),a}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),xs.subVectors(e,t),Li.cross(xs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Li.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ra.subVectors(s,n),Ca.subVectors(r,n),Qd.subVectors(e,n);let c=Ra.dot(Qd),l=Ca.dot(Qd);if(c<=0&&l<=0)return t.copy(n);ef.subVectors(e,s);let h=Ra.dot(ef),u=Ca.dot(ef);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ra,a);tf.subVectors(e,r);let d=Ra.dot(tf),p=Ca.dot(tf);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Ca,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Dg.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Dg,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Ra,a).addScaledVector(Ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xo),Bl.subVectors(this.max,Xo),Ia.subVectors(e.a,Xo),Pa.subVectors(e.b,Xo),La.subVectors(e.c,Xo),!af(Ry,Ia,Pa,La,Bl)))return!1;Js.subVectors(Pa,Ia),Zs.subVectors(La,Pa),Br.subVectors(Ia,La);let t=[0,-Js.z,Js.y,0,-Zs.z,Zs.y,0,-Br.z,Br.y,Js.z,0,-Js.x,Zs.z,0,-Zs.x,Br.z,0,-Br.x,-Js.y,Js.x,0,-Zs.y,Zs.x,0,-Br.y,Br.x,0];return af(t,Ia,Pa,La,Bl)?(zl.crossVectors(Js,Zs),t=[zl.x,zl.y,zl.z],af(t,Ia,Pa,La,Bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new I,new I,new I,new I,new I,new I,new I,new I],Di=new I,kl=new oi,Ia=new I,Pa=new I,La=new I,Js=new I,Zs=new I,Br=new I,Xo=new I,Bl=new I,zl=new I,zr=new I,Ry=[1,0,0,0,1,0,0,0,1];function af(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zr.fromArray(i,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),c=e.dot(zr),l=t.dot(zr),h=n.dot(zr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var un=new I,Hl=new ie,Cy=0,an=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=op,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):up(e,this.array)}};var Qa=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Iy=new oi,$o=new I,of=new I,Kn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Iy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(of)),this.expandByPoint($o.copy(e.center).sub(of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Py=0,mi=new $e,cf=new Tt,Da=new I,si=new oi,jo=new oi,qi=new I,Gl=new I,Vl=new I,At=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return cf.lookAt(e),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,si.min),Vl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Vl)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jo.setFromBufferAttribute(o),this.morphTargetsRelative?(Gl.addVectors(si.min,jo.min),Vl.addVectors(si.max,jo.max),si.expandByPoint(Gl),si.expandByPoint(Vl)):(si.expandByPoint(jo.min),si.expandByPoint(jo.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qi.fromBufferAttribute(o,l),c&&(Da.fromBufferAttribute(e,l),qi.add(Da)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,c[L]=new I;let h=new I,u=new I,f=new I,d=new ie,p=new ie,x=new ie,g=new I,m=new I;function _(L,C,N){l[L]=l[C]=l[N]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[L].add(g),o[C].add(g),o[N].add(g),c[L].add(m),c[C].add(m),c[N].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,C=v.length;L<C;++L){let N=v[L],U=N.start,O=N.count;for(let z=U,W=Math.min(e.count,U+O);z<W;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new I,w=new I,M=new I,b=new I;function E(L){M.fromBufferAttribute(s,L),b.copy(M);let C=o[L];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),w.crossVectors(b,C);let U=w.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,C=n.count;L<C;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qi.fromBufferAttribute(e,t),qi.normalize(),e.setXYZ(t,qi.x,qi.y,qi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new an(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=op,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ng(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new I,tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){hc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):up(e,this.data.array)}},lf=new I,Ly=new I,Dy=new Ze,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lf.subVectors(n,t).cross(Ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dy.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ny=0,Dn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=fo,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Vf,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bh,this.stencilZFail=bh,this.stencilZPass=bh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},to=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Na,Ko=new I,Fa=new I,Oa=new I,Ua=new ie,Yo=new ie,sx=new $e,Wl=new I,Jo=new I,ql=new I,Fg=new ie,hf=new ie,Og=new ie,fc=class extends Tt{constructor(e=new to){if(super(),this.isSprite=!0,this.type="Sprite",Na===void 0){Na=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(t,5);Na.setIndex([0,1,2,0,2,3]),Na.setAttribute("position",new tr(n,3,0,!1)),Na.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Na,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fa.setFromMatrixScale(this.matrixWorld),sx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fa.multiplyScalar(-Oa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xl(Wl.set(-.5,-.5,0),Oa,a,Fa,s,r),Xl(Jo.set(.5,-.5,0),Oa,a,Fa,s,r),Xl(ql.set(.5,.5,0),Oa,a,Fa,s,r),Fg.set(0,0),hf.set(1,0),Og.set(1,1);let o=e.ray.intersectTriangle(Wl,Jo,ql,!1,Ko);if(o===null&&(Xl(Jo.set(-.5,.5,0),Oa,a,Fa,s,r),hf.set(0,1),o=e.ray.intersectTriangle(Wl,ql,Jo,!1,Ko),o===null))return;let c=e.ray.origin.distanceTo(Ko);c<e.near||c>e.far||t.push({distance:c,point:Ko.clone(),uv:Za.getInterpolation(Ko,Wl,Jo,ql,Fg,hf,Og,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Xl(i,e,t,n,s,r){Ua.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*Ua.x-s*Ua.y,Yo.y=s*Ua.x+r*Ua.y):Yo.copy(Ua),i.copy(e),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(sx)}var ys=new I,uf=new I,$l=new I,jl=new I,nr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uf.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(uf);let r=e.distanceTo(t)*.5,a=-this.direction.dot($l),o=jl.dot(this.direction),c=-jl.dot($l),l=jl.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uf).addScaledVector($l,f),d}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(c),w=Math.abs(l),M=Math.abs(h),b,E,L,C,N,U,O,z,W,K,V,te;if(y>=w&&y>=M?(L=c,U=u,W=p,te=m,c>=0?(b=l,E=h,C=f,N=d,O=x,z=g,K=_,V=v):(b=h,E=l,C=d,N=f,O=g,z=x,K=v,V=_)):w>=M?(L=l,U=f,W=x,te=_,l>=0?(b=h,E=c,C=d,N=u,O=g,z=p,K=v,V=m):(b=c,E=h,C=u,N=d,O=p,z=g,K=m,V=v)):(L=h,U=d,W=g,te=v,h>=0?(b=c,E=l,C=u,N=f,O=p,z=x,K=m,V=_):(b=l,E=c,C=f,N=u,O=x,z=p,K=_,V=m)),L===0)return null;let $=b/L,ne=E/L,xe=1/L,Ce=C-$*U,tt=N-ne*U,Y=O-$*W,Se=z-ne*W,De=K-$*te,We=V-ne*te,we=De*Se-We*Y,qe=Ce*We-tt*De,Xt=Y*tt-Se*Ce;if(s){if(we<0||qe<0||Xt<0)return null}else if((we<0||qe<0||Xt<0)&&(we>0||qe>0||Xt>0))return null;let je=we+qe+Xt;if(je===0)return null;let ht=xe*(we*U+qe*W+Xt*te);return(je>0?ht<0:ht>0)?null:this.at(ht/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ug=new $e,Hr=new nr,Kl=new Kn,kg=new I,Yl=new I,Jl=new I,Zl=new I,Bg=new I,zg=new I,Hg=new I,Ql=new ie,eh=new ie,th=new ie,df=new Mt,nh=new Mt,Gg=new I,ih=new I,Le=class extends Tt{constructor(e=new At,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){nh.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(df.fromBufferAttribute(a[l],t),o?nh.addScaledVector(df,u):nh.addScaledVector(df.sub(n),u))}n.add(nh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(r),Hr.copy(e.ray).recast(e.near),!(Kl.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Kl,kg)===null||Hr.origin.distanceToSquared(kg)>(e.far-e.near)**2))&&(Ug.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(Ug),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let M=o.getX(y),b=o.getX(y+1),E=o.getX(y+2);s=sh(this,m,e,n,l,h,u,M,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=sh(this,a,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let M=y,b=y+1,E=y+2;s=sh(this,m,e,n,l,h,u,M,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=sh(this,a,e,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Fy(i,e,t,n,s,r,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===es,o),c===null)return null;ih.copy(o),ih.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ih);return l<t.near||l>t.far?null:{distance:l,point:ih.clone(),object:i}}function sh(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Yl),i.getVertexAttribute("position",c,Jl),i.getVertexAttribute("position",l,Zl);let h=Fy(i,e,t,n,Yl,Jl,Zl,Gg);if(h){let u=new I;Za.getBarycoord(Gg,Yl,Jl,Zl,u),s&&(i.getVertexAttribute("uv",o,Ql),i.getVertexAttribute("uv",c,eh),i.getVertexAttribute("uv",l,th),h.uv=new ie().addScaledVector(Ql,u.x).addScaledVector(eh,u.y).addScaledVector(th,u.z)),r&&(i.getVertexAttribute("uv1",o,Ql),i.getVertexAttribute("uv1",c,eh),i.getVertexAttribute("uv1",l,th),h.uv1=new ie().addScaledVector(Ql,u.x).addScaledVector(eh,u.y).addScaledVector(th,u.z)),a&&(i.getVertexAttribute("normal",o,Bg),i.getVertexAttribute("normal",c,zg),i.getVertexAttribute("normal",l,Hg),h.normal=new I().addScaledVector(Bg,u.x).addScaledVector(zg,u.y).addScaledVector(Hg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Za.getNormal(Yl,Jl,Zl,f.normal),h.face=f,h.barycoord=u}return h}var Zo=new Mt,Vg=new Mt,Wg=new Mt,qg=new Mt,Qo=new Mt,rh=new I,ff=new Kn,Xg=new $e,pf=new nr,ir=class extends Le{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rh),this.boundingBox.expandByPoint(rh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rh),this.boundingSphere.expandByPoint(rh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ff.copy(this.boundingSphere),ff.applyMatrix4(s),e.ray.intersectsSphere(ff)!==!1&&(Xg.copy(s).invert(),pf.copy(e.ray).applyMatrix4(Xg),!(this.boundingBox!==null&&pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qo),n.x=Qo.x,n.y=Qo.y,n.z=Qo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vg.fromBufferAttribute(s.attributes.skinIndex,e),Wg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zo.copy(t),t.set(0,0,0,0)):(Zo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Wg.getComponent(r);if(a!==0){let o=Vg.getComponent(r);qg.copy(Zo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(qg,a)}}return t.isVector4&&(t.w=Zo.w),t.applyMatrix4(this.bindMatrixInverse)}},no=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Gt,h=Gt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$g=new $e,Oy=new $e,jr=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Oy;$g.multiplyMatrices(o,t[r]),$g.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sr(t,e,e,vi,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new no),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ss=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ka=new $e,jg=new $e,ah=[],Kg=new oi,Uy=new $e,ec=new Le,tc=new Kn,nn=class extends Le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),Kg.copy(e.boundingBox).applyMatrix4(ka),this.boundingBox.union(Kg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),tc.copy(e.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ec.geometry=this.geometry,ec.material=this.material,ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(n),e.ray.intersectsSphere(tc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ka),jg.multiplyMatrices(n,ka),ec.matrixWorld=jg,ec.raycast(e,ah);for(let a=0,o=ah.length;a<o;a++){let c=ah[a];c.instanceId=r,c.object=this,t.push(c)}ah.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,eu,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gr=new Kn,ky=new ie(.5,.5),oh=new I,rr=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,d-h,m-p,w-_).normalize(),s[1].setComponents(l+a,d+h,m+p,w+_).normalize(),s[2].setComponents(l+o,d+u,m+x,w+v).normalize(),s[3].setComponents(l-o,d-u,m-x,w-v).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,m-g,w-y).normalize();else if(s[4].setComponents(l-c,d-f,m-g,w-y).normalize(),t===xi)s[5].setComponents(l+c,d+f,m+g,w+y).normalize();else if(t===Xa)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=ky.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oh.x=s.normal.x>0?e.max.x:e.min.x,oh.y=s.normal.y>0?e.max.y:e.min.y,oh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yg=new $e,Rh=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rr),n[s].setFromProjectionMatrix(Yg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var io=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ch=new I,Ih=new I,Jg=new $e,nc=new nr,ch=new Kn,mf=new I,Zg=new I,Kr=class extends Tt{constructor(e=new At,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ch.fromBufferAttribute(t,s-1),Ih.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ch.distanceTo(Ih);e.setAttribute("lineDistance",new nt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(s),ch.radius+=r,e.ray.intersectsSphere(ch)===!1)return;Jg.copy(s).invert(),nc.copy(e.ray).applyMatrix4(Jg);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),v=lh(this,e,nc,c,m,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=lh(this,e,nc,c,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=lh(this,e,nc,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=lh(this,e,nc,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lh(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ch.fromBufferAttribute(o,s),Ih.fromBufferAttribute(o,r),t.distanceSqToSegment(Ch,Ih,mf,Zg)>n)return;mf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mf);if(!(l<e.near||l>e.far))return{distance:l,point:Zg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qg=new I,e0=new I,pc=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qg.fromBufferAttribute(t,s),e0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qg.distanceTo(e0);e.setAttribute("lineDistance",new nt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},mc=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},t0=new $e,Tf=new nr,hh=new Kn,uh=new I,gc=class extends Tt{constructor(e=new At,t=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(s),hh.radius+=r,e.ray.intersectsSphere(hh)===!1)return;t0.copy(s).invert(),Tf.copy(e.ray).applyMatrix4(t0);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);uh.fromBufferAttribute(u,g),n0(uh,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)uh.fromBufferAttribute(u,p),n0(uh,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function n0(i,e,t,n,s,r,a){let o=Tf.distanceSqToPoint(i);if(o<t){let c=new I;Tf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xc=class extends mn{constructor(e=[],t=Fs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ar=class extends mn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends mn{constructor(e,t,n=Ni,s,r,a,o=Gt,c=Gt,l,h=Yi,u=1){if(h!==Yi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bc=class extends ws{constructor(e,t=Ni,n=Fs,s,r,a=Gt,o=Gt,c,l=Yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_c=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(x,g,m,_,v,y,w,M,b,E,L){let C=y/b,N=w/E,U=y/2,O=w/2,z=M/2,W=b+1,K=E+1,V=0,te=0,$=new I;for(let ne=0;ne<K;ne++){let xe=ne*N-O;for(let Ce=0;Ce<W;Ce++){let tt=Ce*C-U;$[x]=tt*_,$[g]=xe*v,$[m]=z,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=M>0?1:-1,h.push($.x,$.y,$.z),u.push(Ce/b),u.push(1-ne/E),V+=1}}for(let ne=0;ne<E;ne++)for(let xe=0;xe<b;xe++){let Ce=f+xe+W*ne,tt=f+xe+W*(ne+1),Y=f+(xe+1)+W*(ne+1),Se=f+(xe+1)+W*ne;c.push(Ce,tt,Se),c.push(tt,Y,Se),te+=6}o.addGroup(d,te,L),d+=te,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yc=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function _(){let y=new I,w=new I,M=0,b=(t-e)/n;for(let E=0;E<=r;E++){let L=[],C=E/r,N=C*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,z=O*c+o,W=Math.sin(z),K=Math.cos(z);w.x=N*W,w.y=-C*n+g,w.z=N*K,u.push(w.x,w.y,w.z),y.set(W,b,K).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-C),L.push(p++)}x.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let C=x[L][E],N=x[L+1][E],U=x[L+1][E+1],O=x[L][E+1];(e>0||L!==0)&&(h.push(C,N,O),M+=3),(t>0||L!==r-1)&&(h.push(N,U,O),M+=3)}l.addGroup(m,M,0),m+=M}function v(y){let w=p,M=new ie,b=new I,E=0,L=y===!0?e:t,C=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let N=p;for(let U=0;U<=s;U++){let z=U/s*c+o,W=Math.cos(z),K=Math.sin(z);b.x=L*K,b.y=g*C,b.z=L*W,u.push(b.x,b.y,b.z),f.push(0,C,0),M.x=W*.5+.5,M.y=K*.5*C+.5,d.push(M.x,M.y),p++}for(let U=0;U<s;U++){let O=w+U,z=N+U;y===!0?h.push(z,z+1,O):h.push(z+1,z,O),E+=3}l.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class i extends Vt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new I,y=new I,w=new I;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],y),d(t[M+2],w),c(v,y,w,_)}function c(_,v,y,w){let M=w+1,b=[];for(let E=0;E<=M;E++){b[E]=[];let L=_.clone().lerp(y,E/M),C=v.clone().lerp(y,E/M),N=M-E;for(let U=0;U<=N;U++)U===0&&E===M?b[E][U]=L:b[E][U]=L.clone().lerp(C,U/N)}for(let E=0;E<M;E++)for(let L=0;L<2*(M-E)-1;L++){let C=Math.floor(L/2);L%2===0?(f(b[E][C+1]),f(b[E+1][C]),f(b[E][C])):(f(b[E][C+1]),f(b[E+1][C+1]),f(b[E+1][C]))}}function l(_){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],w=a[_+4],M=Math.max(v,y,w),b=Math.min(v,y,w);M>.9&&b<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function p(){let _=new I,v=new I,y=new I,w=new I,M=new ie,b=new ie,E=new ie;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(a[C+0],a[C+1]),b.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),w.copy(_).add(v).add(y).divideScalar(3);let N=g(w);x(M,C+0,_,N),x(b,C+2,v,N),x(E,C+4,y,N)}}function x(_,v,y,w){w<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Es=class i extends ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ie:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new $e;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ph=class extends ao{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dp(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var i0=new I,s0=new I,gf=new dp,xf=new dp,bf=new dp,Lh=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(s0.subVectors(s[0],s[1]).add(s[0]),l=s0);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(i0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=i0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),gf.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),xf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),bf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(gf.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),xf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(gf.calc(c),xf.calc(c),bf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function r0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function By(i,e){let t=1-i;return t*t*e}function zy(i,e){return 2*(1-i)*i*e}function Hy(i,e){return i*i*e}function oc(i,e,t,n){return By(i,e)+zy(i,t)+Hy(i,n)}function Gy(i,e){let t=1-i;return t*t*t*e}function Vy(i,e){let t=1-i;return 3*t*t*i*e}function Wy(i,e){return 3*(1-i)*i*i*e}function qy(i,e){return i*i*i*e}function cc(i,e,t,n,s){return Gy(i,e)+Vy(i,t)+Wy(i,n)+qy(i,s)}var vc=class extends ci{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cc(e,s.x,r.x,a.x,o.x),cc(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dh=class extends ci{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cc(e,s.x,r.x,a.x,o.x),cc(e,s.y,r.y,a.y,o.y),cc(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends ci{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nh=class extends ci{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends ci{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oc(e,s.x,r.x,a.x),oc(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fh=class extends ci{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oc(e,s.x,r.x,a.x),oc(e,s.y,r.y,a.y),oc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(r0(o,c.x,l.x,h.x,u.x),r0(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Af=Object.freeze({__proto__:null,ArcCurve:Ph,CatmullRomCurve3:Lh,CubicBezierCurve:vc,CubicBezierCurve3:Dh,EllipseCurve:ao,LineCurve:Mc,LineCurve3:Nh,QuadraticBezierCurve:Sc,QuadraticBezierCurve3:Fh,SplineCurve:wc}),Oh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Af[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Af[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ec=class extends Oh{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mc(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sc(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new vc(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ao(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends Ec{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ec().fromJSON(s))}return this}};function Xy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rx(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Jy(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Tc(r,a,t,o,c,l,0),a}function rx(i,e,t,n,s){let r;if(s===cv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=a0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=a0(a/n|0,i[a],i[a+1],r);return r&&oo(r,r.next)&&(Rc(r),r=r.next),r}function Yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Rc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&nv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jy(i,n,s,r):$y(i)){e.push(c.i,i.i,l.i),Rc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ky(Yr(i),e),Tc(i,e,t,n,s,r,2)):a===2&&Yy(i,e,t,n,s,r):Tc(Yr(i),e,t,n,s,r,1);break}}}function $y(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ic(s,o,r,c,a,l,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function jy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),x=Math.max(o,c,l),g=Math.max(h,u,f),m=Rf(d,p,e,t,n),_=Rf(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&ic(o,h,c,u,l,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ic(o,h,c,u,l,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&ic(o,h,c,u,l,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ic(o,h,c,u,l,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ky(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oo(n,s)&&ox(n,t,t.next,s)&&Ac(n,s)&&Ac(s,n)&&(e.push(n.i,t.i,s.i),Rc(t),Rc(t.next),t=i=s),t=t.next}while(t!==i);return Yr(t)}function Yy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rv(a,o)){let c=cx(a,o);a=Yr(a,a.next),c=Yr(c,c.next),Tc(a,e,t,n,s,r,0),Tc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jy(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=rx(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sv(l))}s.sort(Zy);for(let r=0;r<s.length;r++)t=Qy(s[r],t);return t}function Zy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qy(i,e){let t=ev(i,e);if(!t)return e;let n=cx(t,i);return Yr(n,n.next),Yr(t,t.next)}function ev(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ax(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ac(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&tv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function tv(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function nv(i,e,t,n){let s=i;do s.z===0&&(s.z=Rf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,iv(s)}function iv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ax(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ic(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ax(i,e,t,n,s,r,a,o)}function rv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!av(i,e)&&(Ac(i,e)&&Ac(e,i)&&ov(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||oo(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function ox(i,e,t,n){let s=fh(Yt(i,e,t)),r=fh(Yt(i,e,n)),a=fh(Yt(t,n,i)),o=fh(Yt(t,n,e));return!!(s!==r&&a!==o||s===0&&dh(i,t,e)||r===0&&dh(i,n,e)||a===0&&dh(t,i,n)||o===0&&dh(t,e,n))}function dh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fh(i){return i>0?1:i<0?-1:0}function av(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ox(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ac(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function ov(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cx(i,e){let t=Cf(i.i,i.x,i.y),n=Cf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function a0(i,e,t,n){let s=Cf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var If=class{static triangulate(e,t,n=2){return Xy(e,t,n)}},$i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];o0(e),c0(n,e);let a=e.length;t.forEach(o0);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,c0(n,t[c]);let o=If.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function o0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function c0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ts=class i extends At{constructor(e=new Vn([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:lv,v,y=!1,w,M,b,E;if(m){v=m.getSpacedPoints(h),y=!0,f=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ee),M=new I,b=new I,E=new I}f||(g=0,d=0,p=0,x=0);let L=o.extractPoints(l),C=L.shape,N=L.holes;!$i.isClockWise(C)&&(C=C.reverse());for(let ee=0,pe=N.length;ee<pe;ee++){let he=N[ee];$i.isClockWise(he)&&(N[ee]=he.reverse())}function O(ee){let he=10000000000000001e-36,Pe=ee[0];for(let ve=1;ve<=ee.length;ve++){let st=ve%ee.length,He=ee[st],pt=He.x-Pe.x,xt=He.y-Pe.y,St=pt*pt+xt*xt,F=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Pe.x),Math.abs(Pe.y)),ln=he*F*F;if(St<=ln){ee.splice(st,1),ve--;continue}Pe=He}}O(C),N.forEach(O);let z=N.length,W=C;for(let ee=0;ee<z;ee++){let pe=N[ee];C=C.concat(pe)}function K(ee,pe,he){return pe||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,he)}let V=C.length;function te(ee,pe,he){let Pe,ve,st,He=ee.x-pe.x,pt=ee.y-pe.y,xt=he.x-ee.x,St=he.y-ee.y,F=He*He+pt*pt,ln=He*St-pt*xt;if(Math.abs(ln)>Number.EPSILON){let mt=Math.sqrt(F),Ut=Math.sqrt(xt*xt+St*St),de=pe.x-pt/mt,en=pe.y+He/mt,Ke=he.x-St/Ut,Qe=he.y+xt/Ut,A=((Ke-de)*St-(Qe-en)*xt)/(He*St-pt*xt);Pe=de+He*A-ee.x,ve=en+pt*A-ee.y;let S=Pe*Pe+ve*ve;if(S<=2)return new ie(Pe,ve);st=Math.sqrt(S/2)}else{let mt=!1;He>Number.EPSILON?xt>Number.EPSILON&&(mt=!0):He<-Number.EPSILON?xt<-Number.EPSILON&&(mt=!0):Math.sign(pt)===Math.sign(St)&&(mt=!0),mt?(Pe=-pt,ve=He,st=Math.sqrt(F)):(Pe=He,ve=pt,st=Math.sqrt(F/2))}return new ie(Pe/st,ve/st)}let $=[];for(let ee=0,pe=W.length,he=pe-1,Pe=ee+1;ee<pe;ee++,he++,Pe++)he===pe&&(he=0),Pe===pe&&(Pe=0),$[ee]=te(W[ee],W[he],W[Pe]);let ne=[],xe,Ce=$.concat();for(let ee=0,pe=z;ee<pe;ee++){let he=N[ee];xe=[];for(let Pe=0,ve=he.length,st=ve-1,He=Pe+1;Pe<ve;Pe++,st++,He++)st===ve&&(st=0),He===ve&&(He=0),xe[Pe]=te(he[Pe],he[st],he[He]);ne.push(xe),Ce=Ce.concat(xe)}let tt;if(g===0)tt=$i.triangulateShape(W,N);else{let ee=[],pe=[];for(let he=0;he<g;he++){let Pe=he/g,ve=d*Math.cos(Pe*Math.PI/2),st=p*Math.sin(Pe*Math.PI/2)+x;for(let He=0,pt=W.length;He<pt;He++){let xt=K(W[He],$[He],st);qe(xt.x,xt.y,-ve),Pe===0&&ee.push(xt)}for(let He=0,pt=z;He<pt;He++){let xt=N[He];xe=ne[He];let St=[];for(let F=0,ln=xt.length;F<ln;F++){let mt=K(xt[F],xe[F],st);qe(mt.x,mt.y,-ve),Pe===0&&St.push(mt)}Pe===0&&pe.push(St)}}tt=$i.triangulateShape(ee,pe)}let Y=tt.length,Se=p+x;for(let ee=0;ee<V;ee++){let pe=f?K(C[ee],Ce[ee],Se):C[ee];y?(b.copy(w.normals[0]).multiplyScalar(pe.x),M.copy(w.binormals[0]).multiplyScalar(pe.y),E.copy(v[0]).add(b).add(M),qe(E.x,E.y,E.z)):qe(pe.x,pe.y,0)}for(let ee=1;ee<=h;ee++)for(let pe=0;pe<V;pe++){let he=f?K(C[pe],Ce[pe],Se):C[pe];y?(b.copy(w.normals[ee]).multiplyScalar(he.x),M.copy(w.binormals[ee]).multiplyScalar(he.y),E.copy(v[ee]).add(b).add(M),qe(E.x,E.y,E.z)):qe(he.x,he.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let pe=ee/g,he=d*Math.cos(pe*Math.PI/2),Pe=p*Math.sin(pe*Math.PI/2)+x;for(let ve=0,st=W.length;ve<st;ve++){let He=K(W[ve],$[ve],Pe);qe(He.x,He.y,u+he)}for(let ve=0,st=N.length;ve<st;ve++){let He=N[ve];xe=ne[ve];for(let pt=0,xt=He.length;pt<xt;pt++){let St=K(He[pt],xe[pt],Pe);y?qe(St.x,St.y+v[h-1].y,v[h-1].x+he):qe(St.x,St.y,u+he)}}}De(),We();function De(){let ee=s.length/3;if(f){let pe=0,he=V*pe;for(let Pe=0;Pe<Y;Pe++){let ve=tt[Pe];Xt(ve[2]+he,ve[1]+he,ve[0]+he)}pe=h+g*2,he=V*pe;for(let Pe=0;Pe<Y;Pe++){let ve=tt[Pe];Xt(ve[0]+he,ve[1]+he,ve[2]+he)}}else{for(let pe=0;pe<Y;pe++){let he=tt[pe];Xt(he[2],he[1],he[0])}for(let pe=0;pe<Y;pe++){let he=tt[pe];Xt(he[0]+V*h,he[1]+V*h,he[2]+V*h)}}n.addGroup(ee,s.length/3-ee,0)}function We(){let ee=s.length/3,pe=0;we(W,pe),pe+=W.length;for(let he=0,Pe=N.length;he<Pe;he++){let ve=N[he];we(ve,pe),pe+=ve.length}n.addGroup(ee,s.length/3-ee,1)}function we(ee,pe){let he=ee.length;for(;--he>=0;){let Pe=he,ve=he-1;ve<0&&(ve=ee.length-1);for(let st=0,He=h+g*2;st<He;st++){let pt=V*st,xt=V*(st+1),St=pe+Pe+pt,F=pe+ve+pt,ln=pe+ve+xt,mt=pe+Pe+xt;je(St,F,ln,mt)}}}function qe(ee,pe,he){c.push(ee),c.push(pe),c.push(he)}function Xt(ee,pe,he){ht(ee),ht(pe),ht(he);let Pe=s.length/3,ve=_.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);_t(ve[0]),_t(ve[1]),_t(ve[2])}function je(ee,pe,he,Pe){ht(ee),ht(pe),ht(Pe),ht(pe),ht(he),ht(Pe);let ve=s.length/3,st=_.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);_t(st[0]),_t(st[1]),_t(st[3]),_t(st[1]),_t(st[2]),_t(st[3])}function ht(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function _t(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Af[s.type]().fromJSON(s)),new i(n,e.options)}},lv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ie(a,1-c),new ie(l,1-u),new ie(f,1-p),new ie(x,1-m)]:[new ie(o,1-c),new ie(h,1-u),new ie(d,1-p),new ie(g,1-m)]}};function hv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var As=class i extends ro{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rs=class i extends ro{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cs=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let v=0;v<l;v++){let y=v*u-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let v=_+l*m,y=_+l*(m+1),w=_+1+l*(m+1),M=_+1+l*m;d.push(v,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new I,p=new ie;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,y=_+n+1,w=_+n+2,M=_+1;o.push(v,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zr=class i extends At{constructor(e=new Vn([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;$i.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];$i.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=$i.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],v=_[0]+u,y=_[1]+u,w=_[2]+u;n.push(v,y,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return uv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function uv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yn=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,y=a+v*o,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let L=E/t,C=s+L*r;u.x=-M*Math.cos(C),u.y=w,u.z=M*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(L+b,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=h[m][_+1],y=h[m][_],w=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&d.push(v,y,M),(m!==n-1||c<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rn=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new I,d=new I,p=new I;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,y=(s+1)*x+g;c.push(m,_,y),c.push(_,v,y)}this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function oa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(l0(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(l0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=oa(i[t]);for(let s in n)e[s]=n[s]}return e}function l0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var lx={clone:oa,merge:Fn},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=dv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uh=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cc=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kh=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bh=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function mv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function h0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function gv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wf:r=e,o=2*t-n;break;case Ef:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wf:a=e,c=2*n-t;break;case Ef:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[l+w]+v*a[c+w]+y*a[u+w];return r}},Hh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Gh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vh=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=d*f+p*2,_=u[m],v=u[m+1],y=e*f+p*2,w=h[y],M=h[y+1],b=bv(n,t,_,w,s);r[p]=hx(b,x,v,M,g)}return r}};function hx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hx(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=xv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sc(e.settings)&&(n.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case xh:t=this.InterpolantFactoryMethodSmooth;break;case Mf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return xh;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sc(this.settings)&&(u0(this.settings.inTangents,e),u0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sc(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ny(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xh,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function u0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function d0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Wr;var Is=class extends Zn{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Vr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="color";var Ps=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Ps.prototype.ValueTypeName="number";var Wh=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ls=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Zn{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Vr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};or.prototype.ValueTypeName="vector";var Pc=class{constructor(e="",t=-1,n=[],s=W0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(yv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=mv(c);c=h0(c,1,h),l=h0(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ps(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _v(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ps;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return Ic;case"quaternion":return Ls;case"bool":case"boolean":return Is;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function yv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_v(i.type);if(i.times===void 0){let n=[],s=[];gv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),sc(i.settings)&&(t.settings={inTangents:er(i.settings.inTangents,Float32Array),outTangents:er(i.settings.outTangents,Float32Array)}),t}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(f0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!f0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function f0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ux=new qh,Qi=class{constructor(e){this.manager=e!==void 0?e:ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs={},Pf=class extends Error{constructor(e,t){super(e),this.response=t}},co=class extends Qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:n,onError:s});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=vs[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let M=0,b=h.length;M<b;M++){let E=h[M];E.onProgress&&E.onProgress(w)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Pf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ji.add(`file:${e}`,l);let h=vs[e];delete vs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=vs[e];if(h===void 0)throw this.manager.itemError(e),l;delete vs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ba=new WeakMap,Xh=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ba.get(a);u===void 0&&(u=[],Ba.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=$a("img");function c(){h(),t&&t(this);let u=Ba.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ba.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ji.remove(`image:${e}`);let f=Ba.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ba.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Lc=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new mn,a=new Xh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qr=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Dc=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_f=new $e,p0=new I,m0=new I,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;p0.setFromMatrixPosition(e.matrixWorld),t.position.copy(p0),m0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(m0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_f,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(_f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ph=new I,mh=new Jt,Xi=new I,Nc=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ph,mh,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ph,mh,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qs=new I,g0=new ie,x0=new ie,pn=class extends Nc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,g0,x0),t.subVectors(x0,g0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lf=class extends lo{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fc=class extends Qr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Df=class extends lo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},ea=class extends Qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ta=class extends Nc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nf=class extends lo{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yf=new WeakMap,Oc=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{yf.has(a)===!0?(s&&s(yf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),yf.set(c,l),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var za=-90,Ha=1,ho=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(za,Ha,e,t);s.layers=this.layers,this.add(s);let r=new pn(za,Ha,e,t);r.layers=this.layers,this.add(r);let a=new pn(za,Ha,e,t);a.layers=this.layers,this.add(a);let o=new pn(za,Ha,e,t);o.layers=this.layers,this.add(o);let c=new pn(za,Ha,e,t);c.layers=this.layers,this.add(c);let l=new pn(za,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$h=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Uc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vv(){this._document.hidden===!1&&this.reset()}var pp="\\[\\]\\.:\\/",Mv=new RegExp("["+pp+"]","g"),mp="[^"+pp+"]",Sv="[^"+pp.replace("\\.","")+"]",wv=/((?:WC+[\/:])*)/.source.replace("WC",mp),Ev=/(WCOD+)?/.source.replace("WCOD",Sv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mp),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mp),Rv=new RegExp("^"+wv+Ev+Tv+Av+"$"),Cv=["material","materials","bones","map"],gh=["__proto__","constructor","prototype"],Ff=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(e){let t=Rv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(gh.includes(n)||gh.includes(t.objectIndex)||gh.includes(s)||gh.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ff;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mR=new Float32Array(1);var b0=new $e,ia=class{constructor(e,t,n=0,s=1/0){this.ray=new nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return b0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b0),this}intersectObject(e,t=!0,n=[]){return Of(e,this,n,t),n.sort(_0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Of(e[s],this,n,t);return n.sort(_0),n}};function _0(i,e){return i.distance-e.distance}function Of(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Of(r[a],e,t,!0)}}var vp=class vp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};vp.prototype.isMatrix2=!0;var Uf=vp;function gp(i,e,t,n){let s=Iv(n);switch(t){case tp:return i*e;case eu:return i*e/s.components*s.byteLength;case tu:return i*e/s.components*s.byteLength;case lr:return i*e*2/s.components*s.byteLength;case nu:return i*e*2/s.components*s.byteLength;case np:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case iu:return i*e*4/s.components*s.byteLength;case Vc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:case ou:return Math.max(i,16)*Math.max(e,8)/4;case su:case au:return Math.max(i,8)*Math.max(e,8)/2;case cu:case lu:case uu:case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hu:case $c:case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ru:case Cu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pu:case Lu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Du:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iv(i){switch(i){case Qn:case Jf:return{byteLength:1,components:1};case mo:case Zf:case Fi:return{byteLength:2,components:1};case Zh:case Qh:return{byteLength:2,components:4};case Ni:case Jh:case Nn:return{byteLength:4,components:1};case Qf:case ep:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dx(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lv(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv=`#ifdef USE_BATCHING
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
#endif`,Gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nM=`#define PI 3.141592653589793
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
} // validated`,iM=`vec3 transformedNormal = objectNormal;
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
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_M=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wM=`#ifdef USE_ANISOTROPY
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
#endif`,EM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,IM=`uniform sampler2D dfgLUT;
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
}`,PM=`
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,FM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GM=`#if defined( USE_POINTS_UV )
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
#endif`,VM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XM=`#if defined( USE_MORPHCOLORS )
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
#endif`,$M=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jM=`#ifdef USE_MORPHTARGETS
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
#endif`,KM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform float backgroundBlurriness;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,eS=`#define PHONG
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
}`,tS=`#define PHONG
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
}`,nS=`#define STANDARD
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
}`,iS=`#define STANDARD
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
}`,sS=`#define TOON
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
}`,rS=`#define TOON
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
}`,aS=`uniform float size;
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
}`,oS=`uniform vec3 diffuse;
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
}`,cS=`#include <common>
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
}`,lS=`uniform vec3 color;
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
}`,hS=`uniform float rotation;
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
}`,uS=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Dv,alphahash_pars_fragment:Nv,alphamap_fragment:Fv,alphamap_pars_fragment:Ov,alphatest_fragment:Uv,alphatest_pars_fragment:kv,aomap_fragment:Bv,aomap_pars_fragment:zv,batching_pars_vertex:Hv,batching_vertex:Gv,begin_vertex:Vv,beginnormal_vertex:Wv,bsdfs:qv,iridescence_fragment:Xv,bumpmap_pars_fragment:$v,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:Jv,color_fragment:Zv,color_pars_fragment:Qv,color_pars_vertex:eM,color_vertex:tM,common:nM,defaultnormal_vertex:iM,displacementmap_pars_vertex:sM,displacementmap_vertex:rM,emissivemap_fragment:aM,emissivemap_pars_fragment:oM,colorspace_fragment:cM,colorspace_pars_fragment:lM,envmap_fragment:hM,envmap_common_pars_fragment:uM,envmap_pars_fragment:dM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:wM,envmap_vertex:pM,fog_vertex:mM,fog_pars_vertex:gM,fog_fragment:xM,fog_pars_fragment:bM,gradientmap_pars_fragment:_M,lightmap_pars_fragment:yM,lights_lambert_fragment:vM,lights_lambert_pars_fragment:MM,lights_pars_begin:SM,lights_toon_fragment:EM,lights_toon_pars_fragment:TM,lights_phong_fragment:AM,lights_phong_pars_fragment:RM,lights_physical_fragment:CM,lights_physical_pars_fragment:IM,lights_fragment_begin:PM,lights_fragment_maps:LM,lights_fragment_end:DM,lightprobes_pars_fragment:NM,logdepthbuf_fragment:FM,logdepthbuf_pars_fragment:OM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:kM,map_fragment:BM,map_pars_fragment:zM,map_particle_fragment:HM,map_particle_pars_fragment:GM,metalnessmap_fragment:VM,metalnessmap_pars_fragment:WM,morphinstance_vertex:qM,morphcolor_vertex:XM,morphnormal_vertex:$M,morphtarget_pars_vertex:jM,morphtarget_vertex:KM,normal_fragment_begin:YM,normal_fragment_maps:JM,normal_pars_fragment:ZM,normal_pars_vertex:QM,normal_vertex:e1,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:a1,packing:o1,premultiplied_alpha_fragment:c1,project_vertex:l1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:b1,skinning_pars_vertex:_1,skinning_vertex:y1,skinnormal_vertex:v1,specularmap_fragment:M1,specularmap_pars_fragment:S1,tonemapping_fragment:w1,tonemapping_pars_fragment:E1,transmission_fragment:T1,transmission_pars_fragment:A1,uv_pars_fragment:R1,uv_pars_vertex:C1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:F1,cube_vert:O1,cube_frag:U1,depth_vert:k1,depth_frag:B1,distance_vert:z1,distance_frag:H1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:W1,linedashed_frag:q1,meshbasic_vert:X1,meshbasic_frag:$1,meshlambert_vert:j1,meshlambert_frag:K1,meshmatcap_vert:Y1,meshmatcap_frag:J1,meshnormal_vert:Z1,meshnormal_frag:Q1,meshphong_vert:eS,meshphong_frag:tS,meshphysical_vert:nS,meshphysical_frag:iS,meshtoon_vert:sS,meshtoon_frag:rS,points_vert:aS,points_frag:oS,shadow_vert:cS,shadow_frag:lS,sprite_vert:hS,sprite_frag:uS},el=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:sa});r.uniforms.tEquirect.value=t;let a=new Le(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=on),new ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ho(1,10,null),this._boxMesh=new Le(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fs||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=fx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ku(i,e,t){return new el(i,{minFilter:yi,generateMipmaps:e,type:Fi,colorSpace:Gn,depthBuffer:t})}function _o(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:gn,blending:sa,depthTest:!1,depthWrite:!1})}function dx(i){return _o(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fx(i){return _o(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dS=256,px=256,fS=512,wp=class{constructor(e){this._cubeMapGenerator=new Uu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jc(6/r),16),dS),o=Math.min(2*a,px),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ku(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pS());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fs||e.mapping===cr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jc(s),px),fS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ku(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pS(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ss={basic:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Fn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Fn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Fn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Fn([Ae.points,Ae.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Fn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Fn([Ae.common,Ae.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Fn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Fn([Ae.sprite,Ae.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Fn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Fn([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ss.physical={uniforms:Fn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Fu={r:0,b:0,g:0},mS=new $e,Nx=new Ze;Nx.set(-1,0,0,0,1,0,0,0,1);function gS(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let b=M.mapping;(b===Fs||b===cr||b===zc||b===Hc)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=e.get(M)}return M}function g(w){let M=w.background,b=d.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(w,b));let E=w.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==E){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new wp(i)),b.renderTarget=p.fromTexture(M,E,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=E}return b.renderTarget.texture}function m(w){let M=!1,b=x(w);b===null?v(a,o):b&&b.isColor&&(v(b,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,M){let b=x(M);b&&b.isCubeTexture?(l===void 0&&(l=new Le(new Ft(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:oa(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mS.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nx),l.material.toneMapped=ut.getTransfer(b.colorSpace)!==Et,(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Le(new Cs(2,2),new Jn({name:"BackgroundMaterial",uniforms:oa(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==Et,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function v(w,M){w.getRGB(Fu,fp(i)),t.buffers.color.setClear(Fu.r,Fu.g,Fu.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:_,dispose:y}}function xS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,O,z,W){let K=!1,V=u(N,z,O,U);r!==V&&(r=V,l(r.object)),K=d(N,z,O,W),K&&p(N,z,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(N,U,O,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,O,z){let W=z.wireframe===!0,K=n[U.id];K===void 0&&(K={},n[U.id]=K);let V=N.isInstancedMesh===!0?N.id:0,te=K[V];te===void 0&&(te={},K[V]=te);let $=te[O.id];$===void 0&&($={},te[O.id]=$);let ne=$[W];return ne===void 0&&(ne=f(c()),$[W]=ne),ne}function f(N){let U=[],O=[],z=[];for(let W=0;W<t;W++)U[W]=0,O[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:z,object:N,attributes:{},index:null}}function d(N,U,O,z){let W=r.attributes,K=U.attributes,V=0,te=O.getAttributes();for(let $ in te)if(te[$].location>=0){let xe=W[$],Ce=K[$];if(Ce===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),xe===void 0||xe.attribute!==Ce||Ce&&xe.data!==Ce.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(N,U,O,z){let W={},K=U.attributes,V=0,te=O.getAttributes();for(let $ in te)if(te[$].location>=0){let xe=K[$];xe===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor));let Ce={};Ce.attribute=xe,xe&&xe.data&&(Ce.data=xe.data),W[$]=Ce,V++}r.attributes=W,r.attributesNum=V,r.index=z}function x(){let N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function g(N){m(N,0)}function m(N,U){let O=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;O[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),W[N]!==U&&(i.vertexAttribDivisor(N,U),W[N]=U)}function _(){let N=r.newAttributes,U=r.enabledAttributes;for(let O=0,z=U.length;O<z;O++)U[O]!==N[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function v(N,U,O,z,W,K,V){V===!0?i.vertexAttribIPointer(N,U,O,W,K):i.vertexAttribPointer(N,U,O,z,W,K)}function y(N,U,O,z){x();let W=z.attributes,K=O.getAttributes(),V=U.defaultAttributeValues;for(let te in K){let $=K[te];if($.location>=0){let ne=W[te];if(ne===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor)),ne!==void 0){let xe=ne.normalized,Ce=ne.itemSize,tt=e.get(ne);if(tt===void 0)continue;let Y=tt.buffer,Se=tt.type,De=tt.bytesPerElement,We=Se===i.INT||Se===i.UNSIGNED_INT||ne.gpuType===Jh;if(ne.isInterleavedBufferAttribute){let we=ne.data,qe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Xt=ne.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)m($.location+je,we.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let je=0;je<$.locationSize;je++)g($.location+je);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let je=0;je<$.locationSize;je++)v($.location+je,Ce/$.locationSize,Se,xe,qe*De,(Xt+Ce/$.locationSize*je)*De,We)}else{if(ne.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)m($.location+we,ne.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<$.locationSize;we++)g($.location+we);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let we=0;we<$.locationSize;we++)v($.location+we,Ce/$.locationSize,Se,xe,Ce*De,Ce/$.locationSize*we*De,We)}}else if(V!==void 0){let xe=V[te];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv($.location,xe);break;case 3:i.vertexAttrib3fv($.location,xe);break;case 4:i.vertexAttrib4fv($.location,xe);break;default:i.vertexAttrib1fv($.location,xe)}}}}_()}function w(){L();for(let N in n){let U=n[N];for(let O in U){let z=U[O];for(let W in z){let K=z[W];for(let V in K)h(K[V].object),delete K[V];delete z[W]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let O in U){let z=U[O];for(let W in z){let K=z[W];for(let V in K)h(K[V].object),delete K[V];delete z[W]}}delete n[N.id]}function b(N){for(let U in n){let O=n[U];for(let z in O){let W=O[z];if(W[N.id]===void 0)continue;let K=W[N.id];for(let V in K)h(K[V].object),delete K[V];delete W[N.id]}}}function E(N){for(let U in n){let O=n[U],z=N.isInstancedMesh===!0?N.id:0,W=O[z];if(W!==void 0){for(let K in W){let V=W[K];for(let te in V)h(V[te].object),delete V[te];delete W[K]}delete O[z],Object.keys(O).length===0&&delete n[U]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function bS(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _S(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==vi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Qn&&b!==Nn&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:M}}function yS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=m.clippingState||null;c.value=y,y=h(p,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var mx=256,vS=3,MS=20,Fx=256,Ox=16,SS=3,wS=new I,ES=new Ie,bo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wS}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(ES));let g=new ho(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mx,Jc(e))}_fromTexture(e,t){e.mapping===Fs||e.mapping===cr?this._setSize(e.image.length===0?mx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-vS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=TS(),this._integrationMaterial=AS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ox);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-SS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Fx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function TS(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fx}u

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
	`)}function AS(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ox}},`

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
	`)}function RS(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MS}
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
	`)}function CS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===zc||d===Hc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new el(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===zc||d===Hc,x=d===Fs||d===cr;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new bo(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new bo(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===zc?f.mapping=Fs:d===Hc&&(f.mapping=cr),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function IS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function PS(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,v=g.count>=65535?eo:Qa,y=new v(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let b=x.array;m=x.version;for(let E=0,L=0;E<_;E+=3){let C=b[E+0],N=b[E+1],U=b[E+2];w[L++]=C,w[L++]=N,w[L++]=N,w[L++]=U,w[L++]=U,w[L++]=C}}else{m=g.version;for(let b=0,E=0;b<_;b+=3){let L=b+0,C=b+1,N=b+2;w[E++]=L,w[E++]=C,w[E++]=C,w[E++]=N,w[E++]=N,w[E++]=L}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function LS(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function DS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function NS(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*u),b=new uc(M,y,w,u);b.type=Nn,b.needsUpdate=!0;let E=v*4;for(let C=0;C<u;C++){let N=g[C],U=m[C],O=_[C],z=y*w*4*C;for(let W=0;W<N.count;W++){let K=W*E;d===!0&&(s.fromBufferAttribute(N,W),M[z+K+0]=s.x,M[z+K+1]=s.y,M[z+K+2]=s.z,M[z+K+3]=0),p===!0&&(s.fromBufferAttribute(U,W),M[z+K+4]=s.x,M[z+K+5]=s.y,M[z+K+6]=s.z,M[z+K+7]=0),x===!0&&(s.fromBufferAttribute(O,W),M[z+K+8]=s.x,M[z+K+9]=s.y,M[z+K+10]=s.z,M[z+K+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new ie(y,w)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function FS(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var OS={[Wf]:"LINEAR_TONE_MAPPING",[qf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[jf]:"CUSTOM_TONE_MAPPING"};function US(i,e,t,n,s,r){let a=new ai(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new At;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Le(h,u),d=new ta(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,v=[],y=!1,w=performance.now();this.setSize=function(M,b){a.setSize(M,b),o!==null&&o.setSize(M,b),c!==null&&c.setSize(M,b);for(let E=0;E<v.length;E++){let L=v[E];L.setSize&&L.setSize(M,b)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let b=a.width,E=a.height;v.length>0&&o===null&&(o=new ai(b,E,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new ai(b,E,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&v.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new ws(b,E),r===!0&&(l.format=ns,l.type=aa)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<v.length;C++){let N=v[C];N.setSize&&N.setSize(b,E),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(M,b){if(g||M.toneMapping===ts&&v.length===0)return!1;if(_=b,b!==null){let E=b.width,L=b.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ts,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),E=(b-w)/1e3;w=b;let L=a,C=o;for(let N=0;N<v.length;N++){let U=v[N];U.enabled!==!1&&(U.render(M,C,L,E),U.needsSwap!==!1&&(L=C,C=C===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ut.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let N=OS[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ux=new mn,kx=new ws(1,1),Bx=new bc(1),zx=new uc,Hx=new Ah,Gx=new xc,gx=[],xx=[],bx=new Float32Array(16),_x=new Float32Array(9),yx=new Float32Array(4);function yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gx[s];if(r===void 0&&(r=new Float32Array(s),gx[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zu(i,e){let t=xx[e];t===void 0&&(t=new Int32Array(e),xx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function BS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function GS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;yx.set(n),i.uniformMatrix2fv(this.addr,!1,yx),bn(t,n)}}function VS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;_x.set(n),i.uniformMatrix3fv(this.addr,!1,_x),bn(t,n)}}function WS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;bx.set(n),i.uniformMatrix4fv(this.addr,!1,bx),bn(t,n)}}function qS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function jS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function KS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Hu(i){return i.version===0&&(i.compareFunction=ap,i.needsUpdate=!0),i}function QS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hu(kx):r=Ux,t.setTexture2D(e||r,s)}function ew(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hx,s)}function tw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hu(Bx):r=Gx,t.setTextureCube(e||r,s)}function nw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zx,s)}function iw(i){switch(i){case 5126:return kS;case 35664:return BS;case 35665:return zS;case 35666:return HS;case 35674:return GS;case 35675:return VS;case 35676:return WS;case 5124:case 35670:return qS;case 35667:case 35671:return XS;case 35668:case 35672:return $S;case 35669:case 35673:return jS;case 5125:return KS;case 36294:return YS;case 36295:return JS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return QS;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return nw}}function sw(i,e){i.uniform1fv(this.addr,e)}function rw(i,e){let t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function aw(i,e){let t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function ow(i,e){let t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function cw(i,e){let t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lw(i,e){let t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hw(i,e){let t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uw(i,e){i.uniform1iv(this.addr,e)}function dw(i,e){i.uniform2iv(this.addr,e)}function fw(i,e){i.uniform3iv(this.addr,e)}function pw(i,e){i.uniform4iv(this.addr,e)}function mw(i,e){i.uniform1uiv(this.addr,e)}function gw(i,e){i.uniform2uiv(this.addr,e)}function xw(i,e){i.uniform3uiv(this.addr,e)}function bw(i,e){i.uniform4uiv(this.addr,e)}function _w(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hu(kx):a=Ux;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yw(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hx,r[a])}function vw(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hu(Bx):a=Gx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mw(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zx,r[a])}function Sw(i){switch(i){case 5126:return sw;case 35664:return rw;case 35665:return aw;case 35666:return ow;case 35674:return cw;case 35675:return lw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return xw;case 36296:return bw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return vw;case 36289:case 36303:case 36311:case 36292:return Mw}}var Ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iw(t.type)}},Tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sw(t.type)}},Ap=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mp=/(\w+)(\])?(\[|\.)?/g;function vx(i,e){i.seq.push(e),i.map[e.id]=e}function ww(i,e,t){let n=i.name,s=n.length;for(Mp.lastIndex=0;;){let r=Mp.exec(n),a=Mp.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vx(t,l===void 0?new Ep(o,i,e):new Tp(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ap(o),vx(t,u)),t=u}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ww(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ew=37297,Tw=0;function Aw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Sx=new Ze;function Rw(i){ut._getMatrix(Sx,ut.workingColorSpace,i);let e=`mat3( ${Sx.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case lc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Aw(i.getShaderSource(e),o)}else return r}function Cw(i,e){let t=Rw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iw={[Wf]:"Linear",[qf]:"Reinhard",[Xf]:"Cineon",[$f]:"ACESFilmic",[Kf]:"AgX",[Bc]:"Neutral",[jf]:"Custom"};function Pw(i,e){let t=Iw[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ou=new I;function Lw(){ut.getLuminanceCoefficients(Ou);let i=Ou.x.toFixed(4),e=Ou.y.toFixed(4),t=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qc).join(`
`)}function Nw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qc(i){return i!==""}function Ex(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ow=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(i){return i.replace(Ow,Uw)}function Uw(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rp(t)}var kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ax(i){return i.replace(kw,Bw)}function Bw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zw={[kc]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function Hw(i){return zw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gw={[cr]:"ENVMAP_MODE_REFRACTION"};function Vw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ww={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[G0]:"ENVMAP_BLENDING_ADD"};function qw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ww[i.combine]||"ENVMAP_BLENDING_NONE"}function Xw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vw(t),u=qw(t),f=Dw(t),d=Nw(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qc).join(`
`),g.length>0&&(g+=`
`)):(x=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qc).join(`
`),g=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?lt.tonemapping_pars_fragment:"",t.toneMapping!==ts?Pw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Cw("linearToOutputTexel",t.outputColorSpace),Lw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qc).join(`
`)),a=Rp(a),a=Ex(a,t),a=Tx(a,t),o=Rp(o),o=Ex(o,t),o=Tx(o,t),a=Ax(a),o=Ax(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,v=m+g+o,y=Mx(s,s.VERTEX_SHADER,_),w=Mx(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(w)||"",z=N.trim(),W=U.trim(),K=O.trim(),V=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let $=wx(s,y,"vertex"),ne=wx(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+$+`
`+ne)}else z!==""?Be("WebGLProgram: Program Info Log:",z):(W===""||K==="")&&(te=!1);te&&(C.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:x},fragmentShader:{log:K,prefix:g}})}s.deleteShader(y),s.deleteShader(w),b=new xo(s,p),E=Fw(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Ew)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var $w=0,Cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ip(e),t.set(e,n)),n}},Ip=class{constructor(e){this.id=$w++,this.code=e,this.usedTimes=0}};function jw(i){return i===lr||i===$c||i===jc}function Kw(i,e,t,n,s,r){let a=new Ya,o=new Cp,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,E,L,C,N,U){let O=C.fog,z=N.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,K=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||W,K),te=f[b.type],$=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&Be("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xe=ne!==void 0?ne.length:0,Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let tt,Y,Se,De;if(te){let Te=ss[te];tt=Te.vertexShader,Y=Te.fragmentShader}else{tt=b.vertexShader,Y=b.fragmentShader;let Te=o.getVertexShaderStage(b),ot=o.getFragmentShaderStage(b);o.update(b,Te,ot),Se=Te.id,De=ot.id}let We=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),qe=N.isInstancedMesh===!0,Xt=N.isBatchedMesh===!0,je=!!b.map,ht=!!b.matcap,_t=!!V,ee=_t&&V.isPMREMTexture===!0,pe=!!b.aoMap,he=!!b.lightMap,Pe=!!b.bumpMap&&b.wireframe===!1,ve=!!b.normalMap,st=!!b.displacementMap,He=!!b.emissiveMap,pt=!!b.metalnessMap,xt=!!b.roughnessMap,St=b.anisotropy>0,F=b.clearcoat>0,ln=b.diffuseRoughness>0,mt=b.dispersion>0,Ut=b.retroreflectivity>0,de=b.iridescence>0,en=b.sheen>0,Ke=b.transmission>0,Qe=St&&!!b.anisotropyMap,A=F&&!!b.clearcoatMap,S=F&&!!b.clearcoatNormalMap,k=F&&!!b.clearcoatRoughnessMap,se=ln&&!!b.diffuseRoughnessMap,Q=de&&!!b.iridescenceMap,fe=de&&!!b.iridescenceThicknessMap,be=en&&!!b.sheenColorMap,J=en&&!!b.sheenRoughnessMap,Z=!!b.specularMap,me=!!b.specularColorMap,Ne=!!b.specularIntensityMap,P=Ke&&!!b.transmissionMap,j=Ke&&!!b.thicknessMap,re=!!b.gradientMap,le=!!b.alphaMap,Me=b.alphaTest>0,Ee=!!b.alphaHash,Ye=!!b.extensions,ae=ts;b.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ae=i.toneMapping);let at=ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ke={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:Y,defines:b.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:Xt,batchingColor:Xt&&N._colorsTexture!==null,instancing:qe,instancingColor:qe&&N.instanceColor!==null,instancingMorph:qe&&N.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:ht,envMap:_t,envMapMode:_t&&V.mapping,envMapPMREM:ee,envMapMaxLod:ee?at.length-1:null,envMapSize:ee?at[0].width:null,aoMap:pe,lightMap:he,bumpMap:Pe,normalMap:ve,displacementMap:st,emissiveMap:He,normalMapObjectSpace:ve&&b.normalMapType===X0,normalMapTangentSpace:ve&&b.normalMapType===Yc,packedNormalMap:ve&&b.normalMapType===Yc&&jw(b.normalMap.format),metalnessMap:pt,roughnessMap:xt,anisotropy:St,anisotropyMap:Qe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:ln,diffuseRoughnessMap:se,dispersion:mt,retroreflection:Ut,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:en,sheenColorMap:be,sheenRoughnessMap:J,specularMap:Z,specularColorMap:me,specularIntensityMap:Ne,transmission:Ke,transmissionMap:P,thicknessMap:j,gradientMap:re,opaque:b.transparent===!1&&b.blending===fo&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Me,alphaHash:Ee,combine:b.combine,mapUv:je&&d(b.map.channel),aoMapUv:pe&&d(b.aoMap.channel),lightMapUv:he&&d(b.lightMap.channel),bumpMapUv:Pe&&d(b.bumpMap.channel),normalMapUv:ve&&d(b.normalMap.channel),displacementMapUv:st&&d(b.displacementMap.channel),emissiveMapUv:He&&d(b.emissiveMap.channel),metalnessMapUv:pt&&d(b.metalnessMap.channel),roughnessMapUv:xt&&d(b.roughnessMap.channel),anisotropyMapUv:Qe&&d(b.anisotropyMap.channel),clearcoatMapUv:A&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(b.sheenRoughnessMap.channel),specularMapUv:Z&&d(b.specularMap.channel),specularColorMapUv:me&&d(b.specularColorMap.channel),specularIntensityMapUv:Ne&&d(b.specularIntensityMap.channel),transmissionMapUv:P&&d(b.transmissionMap.channel),thicknessMapUv:j&&d(b.thicknessMap.channel),alphaMapUv:le&&d(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||St),vertexNormals:!!z.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(je||le),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||z.attributes.normal===void 0&&ve===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:He&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||Xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function x(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)E.push(L),E.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(g(E,b),m(E,b)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function m(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let E=f[b.type],L;if(E){let C=ss[E];L=lx.clone(C.uniforms)}else L=b.uniforms;return L}function v(b,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new Xw(i,E,b,s),l.push(L),h.set(E,L)),L}function y(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:M}}function Yw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ix(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function c(f,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let v=o(f,d,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(f,d,p,x,g,m){let _=o(f,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||Jw),n.length>1&&n.sort(d||Cx),s.length>1&&s.sort(d||Cx)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Zw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ix,i.set(n,[a])):s>=r.length?(a=new Ix,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ie};break;case"SpotLight":t={position:new I,direction:new I,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function eE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tE=0;function nE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iE(i){let e=new Qw,t=eE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new $e,a=new $e;function o(l){let h=0,u=0,f=0,d=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,w=0,M=0,b=0,E=0,L=0;l.sort(nE);for(let N=0,U=l.length;N<U;N++){let O=l[N],z=O.color,W=O.intensity,K=O.distance,V=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===lr?V=O.shadow.map.texture:V=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=z.r*W,u+=z.g*W,f+=z.b*W;else if(O.isSunLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ne=t.get(O);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=V;let xe=$.getViewportCount();for(let Ce=0;Ce<xe;Ce++)n.sunShadowMatrix[x+Ce]=$.getMatrix(Ce),n.sunShadowCascade[x+Ce]=$._cascadeData[Ce];x+=xe,p++}n.sun[d]=te,d++}else if(O.isDirectionalLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ne=t.get(O);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=O.shadow.matrix,w++}n.directional[g]=te,g++}else if(O.isSpotLight){let te=e.get(O);te.position.setFromMatrixPosition(O.matrixWorld),te.color.copy(z).multiplyScalar(W),te.distance=K,te.coneCos=Math.cos(O.angle),te.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),te.decay=O.decay,n.spot[_]=te;let $=O.shadow;if(O.map&&(n.spotLightMap[E]=O.map,E++,$.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[_]=$.matrix,O.castShadow){let ne=t.get(O);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,n.spotShadow[_]=ne,n.spotShadowMap[_]=V,b++}_++}else if(O.isRectAreaLight){let te=e.get(O);te.color.copy(z).multiplyScalar(W),te.halfWidth.set(O.width*.5,0,0),te.halfHeight.set(0,O.height*.5,0),n.rectArea[v]=te,v++}else if(O.isPointLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),te.distance=O.distance,te.decay=O.decay,O.castShadow){let $=O.shadow,ne=t.get(O);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,ne.shadowCameraNear=$.camera.near,ne.shadowCameraFar=$.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=O.shadow.matrix,M++}n.point[m]=te,m++}else if(O.isHemisphereLight){let te=e.get(O);te.skyColor.copy(O.color).multiplyScalar(W),te.groundColor.copy(O.groundColor).multiplyScalar(W),n.hemi[y]=te,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==b||C.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=b,C.numSpotMaps=E,n.version=tE++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let y=l[_];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Px(i){let e=new iE(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Px(i),e.set(s,[o])):r>=a.length?(o=new Px(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aE=`uniform sampler2D shadow_pass;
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
}`,oE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],cE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lx=new $e,Zc=new I,Sp=new I;function lE(i,e,t){let n=new rr,s=new ie,r=new ie,a=new Mt,o=new kh,c=new Bh,l={},h=t.maxTextureSize,u={[es]:gn,[gn]:es,[dn]:dn},f=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:rE,fragmentShader:aE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new At;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let m=this.type;this.render=function(M,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===M0&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kc);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(sa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&b.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=M.length;z<W;z++){let K=M[z],V=K.shadow;if(V===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===uo){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ai(s.x,s.y,{format:lr,type:Fi,minFilter:on,magFilter:on,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new ws(s.x,s.y,Nn),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt}else K.isPointLight?(V.map=new el(s.x),V.map.depthTexture=new bc(s.x,Ni)):(V.map=new ai(s.x,s.y),V.map.depthTexture=new ws(s.x,s.y,Ni)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Yi,this.type===kc?(V.map.depthTexture.compareFunction=$?rp:sp,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,E);let xe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let Ce=0;Ce<ne;Ce++){let tt=V.getCamera(Ce);if(K.isPointLight){let Y=V.camera,Se=V.matrix,De=K.distance||Y.far;De!==Y.far&&(Y.far=De,Y.updateProjectionMatrix()),Zc.setFromMatrixPosition(K.matrixWorld),Y.position.copy(Zc),Sp.copy(Y.position),Sp.add(oE[Ce]),Y.up.copy(cE[Ce]),Y.lookAt(Sp),Y.updateMatrixWorld(),Se.makeTranslation(-Zc.x,-Zc.y,-Zc.z),Lx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Lx,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(Ce);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=V.getFrustum(Ce),y(b,E,tt,K,xe,this.type)}V.isPointLightShadow!==!0&&this.type===uo&&_(V,E),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,C,N)};function _(M,b){let E=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ai(s.x,s.y,{format:lr,type:Fi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,E,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,E,d,x,null)}function v(M,b,E,L){let C=null,N=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)C=N;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=C.uuid,O=b.uuid,z=l[U];z===void 0&&(z={},l[U]=z);let W=z[O];W===void 0&&(W=C.clone(),z[O]=W,b.addEventListener("dispose",w)),C=W}if(C.visible=b.visible,C.wireframe=b.wireframe,L===uo?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=E}return C}function y(M,b,E,L,C,N){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===uo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let z=e.update(M),W=M.material;if(Array.isArray(W)){let K=z.groups;for(let V=0,te=K.length;V<te;V++){let $=K[V],ne=W[$.materialIndex];if(ne&&ne.visible){let xe=v(M,ne,L,N);M.onBeforeShadow(i,M,b,E,z,xe,$),i.renderBufferDirect(E,null,z,xe,M,$),M.onAfterShadow(i,M,b,E,z,xe,$)}}}else if(W.visible){let K=v(M,W,L,N);M.onBeforeShadow(i,M,b,E,z,K,null),i.renderBufferDirect(E,null,z,K,M,null),M.onAfterShadow(i,M,b,E,z,K,null)}}let O=M.children;for(let z=0,W=O.length;z<W;z++)y(O[z],b,E,L,C,N)}function w(M){M.target.removeEventListener("dispose",w);for(let E in l){let L=l[E],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function hE(i,e){function t(){let P=!1,j=new Mt,re=null,le=new Mt(0,0,0,0);return{setMask:function(Me){re!==Me&&!P&&(i.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){P=Me},setClear:function(Me,Ee,Ye,ae,at){at===!0&&(Me*=ae,Ee*=ae,Ye*=ae),j.set(Me,Ee,Ye,ae),le.equals(j)===!1&&(i.clearColor(Me,Ee,Ye,ae),le.copy(j))},reset:function(){P=!1,re=null,le.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,re=null,le=null,Me=null;return{setReversed:function(Ee){if(j!==Ee){let Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),j=Ee;let ae=Me;Me=null,this.setClear(ae)}},getReversed:function(){return j},setTest:function(Ee){Ee?we(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!P&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(j&&(Ee=nx[Ee]),le!==Ee){switch(Ee){case _h:i.depthFunc(i.NEVER);break;case yh:i.depthFunc(i.ALWAYS);break;case vh:i.depthFunc(i.LESS);break;case Va:i.depthFunc(i.LEQUAL);break;case Mh:i.depthFunc(i.EQUAL);break;case Sh:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case wh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,j&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){P=!1,re=null,le=null,Me=null,j=!1}}}function s(){let P=!1,j=null,re=null,le=null,Me=null,Ee=null,Ye=null,ae=null,at=null;return{setTest:function(ke){P||(ke?we(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(ke){j!==ke&&!P&&(i.stencilMask(ke),j=ke)},setFunc:function(ke,Te,ot){(re!==ke||le!==Te||Me!==ot)&&(i.stencilFunc(ke,Te,ot),re=ke,le=Te,Me=ot)},setOp:function(ke,Te,ot){(Ee!==ke||Ye!==Te||ae!==ot)&&(i.stencilOp(ke,Te,ot),Ee=ke,Ye=Te,ae=ot)},setLocked:function(ke){P=ke},setClear:function(ke){at!==ke&&(i.clearStencil(ke),at=ke)},reset:function(){P=!1,j=null,re=null,le=null,Me=null,Ee=null,Ye=null,ae=null,at=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,y=null,w=null,M=null,b=null,E=new Ie(0,0,0),L=0,C=!1,N=null,U=null,O=null,z=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec($)[1]),V=te>=1):$.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=te>=2);let ne=null,xe={},Ce=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),Y=new Mt().fromArray(Ce),Se=new Mt().fromArray(tt);function De(P,j,re,le){let Me=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(P,Ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<re;Ye++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(j+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ee}let We={};We[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Va),ve(!1),st(kf),we(i.CULL_FACE),he(sa);function we(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function qe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Xt(P,j){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[P]===j?!1:(i.bindFramebuffer(P,j),f[P]=j,!0)}function je(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function ht(P,j){let re=p,le=!1;if(P){re=d.get(j),re===void 0&&(re=[],d.set(j,re));let Me=P.textures;if(re.length!==Me.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Me.length;Ee<Ye;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=Me.length,le=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,le=!0);le&&i.drawBuffers(re)}function _t(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let ee={[ra]:i.FUNC_ADD,[w0]:i.FUNC_SUBTRACT,[E0]:i.FUNC_REVERSE_SUBTRACT};ee[T0]=i.MIN,ee[A0]=i.MAX;let pe={[R0]:i.ZERO,[C0]:i.ONE,[I0]:i.SRC_COLOR,[Gf]:i.SRC_ALPHA,[O0]:i.SRC_ALPHA_SATURATE,[N0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[Vf]:i.ONE_MINUS_SRC_ALPHA,[F0]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[U0]:i.CONSTANT_COLOR,[k0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[z0]:i.ONE_MINUS_CONSTANT_ALPHA};function he(P,j,re,le,Me,Ee,Ye,ae,at,ke){if(P===sa){g===!0&&(qe(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),P!==S0){if(P!==m||ke!==C){if((_!==ra||w!==ra)&&(i.blendEquation(i.FUNC_ADD),_=ra,w=ra),ke)switch(P){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFunc(i.ONE,i.ONE);break;case zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zf:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}v=null,y=null,M=null,b=null,E.set(0,0,0),L=0,m=P,C=ke}return}Me=Me||j,Ee=Ee||re,Ye=Ye||le,(j!==_||Me!==w)&&(i.blendEquationSeparate(ee[j],ee[Me]),_=j,w=Me),(re!==v||le!==y||Ee!==M||Ye!==b)&&(i.blendFuncSeparate(pe[re],pe[le],pe[Ee],pe[Ye]),v=re,y=le,M=Ee,b=Ye),(ae.equals(E)===!1||at!==L)&&(i.blendColor(ae.r,ae.g,ae.b,at),E.copy(ae),L=at),m=P,C=!1}function Pe(P,j){P.side===dn?qe(i.CULL_FACE):we(i.CULL_FACE);let re=P.side===gn;j&&(re=!re),ve(re),P.blending===fo&&P.transparent===!1?he(sa):he(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let le=P.stencilWrite;o.setTest(le),le&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function st(P){P!==y0?(we(i.CULL_FACE),P!==U&&(P===kf?i.cullFace(i.BACK):P===v0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),U=P}function He(P){P!==O&&(V&&i.lineWidth(P),O=P)}function pt(P,j,re){P?(we(i.POLYGON_OFFSET_FILL),(z!==j||W!==re)&&(z=j,W=re,a.getReversed()&&(j=-j,re=-re),i.polygonOffset(j,re))):qe(i.POLYGON_OFFSET_FILL)}function xt(P){P?we(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function St(P){P===void 0&&(P=i.TEXTURE0+K-1),ne!==P&&(i.activeTexture(P),ne=P)}function F(P,j,re){re===void 0&&(ne===null?re=i.TEXTURE0+K-1:re=ne);let le=xe[re];le===void 0&&(le={type:void 0,texture:void 0},xe[re]=le),(le.type!==P||le.texture!==j)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(P,j||We[P]),le.type=P,le.texture=j)}function ln(){let P=xe[ne];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function de(){try{i.texSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function en(){try{i.texSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function se(){try{i.texImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Q(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function fe(P,j){u[P]!==j&&(i.pixelStorei(P,j),u[P]=j)}function be(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function J(P){Se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function Z(P,j){let re=l.get(j);re===void 0&&(re=new WeakMap,l.set(j,re));let le=re.get(P);le===void 0&&(le=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,le,le),re.set(P,le))}function me(P,j,re){let Me=l.get(j).get(P);c[Me]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,re),c[Me]=re)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,xe={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,v=null,y=null,w=null,M=null,b=null,E=new Ie(0,0,0),L=0,C=!1,N=null,U=null,O=null,z=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:qe,bindFramebuffer:Xt,getBoundFramebuffer:je,drawBuffers:ht,useProgram:_t,setBlending:he,setMaterial:Pe,setFlipSided:ve,setCullFace:st,setLineWidth:He,setPolygonOffset:pt,setScissorTest:xt,activeTexture:St,bindTexture:F,unbindTexture:ln,compressedTexImage2D:mt,compressedTexImage3D:Ut,texImage2D:k,texImage3D:se,pixelStorei:fe,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:me,texStorage2D:A,texStorage3D:S,texSubImage2D:de,texSubImage3D:en,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Qe,scissor:be,viewport:J,reset:Ne}}function uE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):$a("canvas")}function _(A,S,k){let se=1,Q=Qe(A);if((Q.width>k||Q.height>k)&&(se=k/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(se*Q.width),be=Math.floor(se*Q.height);f===void 0&&(f=m(fe,be));let J=S?m(fe,be):f;return J.width=fe,J.height=be,J.getContext("2d").drawImage(A,0,0,fe,be),Be("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+be+")."),J}else return"data"in A&&Be("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function v(A){return A.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,k,se,Q,fe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let be;se&&(be=e.get("EXT_texture_norm16"),be||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&be&&(J=be.R16_EXT),k===i.SHORT&&be&&(J=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),S===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&be&&(J=be.RG16_EXT),k===i.SHORT&&be&&(J=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&be&&(J=be.RGB16_EXT),k===i.SHORT&&be&&(J=be.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Z=fe?lc:ut.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Z===Et?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&be&&(J=be.RGBA16_EXT),k===i.SHORT&&be&&(J=be.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(A,S){let k;return A?S===null||S===Ni||S===aa?k=i.DEPTH24_STENCIL8:S===Nn?k=i.DEPTH32F_STENCIL8:S===mo&&(k=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===aa?k=i.DEPTH_COMPONENT24:S===Nn?k=i.DEPTH_COMPONENT32F:S===mo&&(k=i.DEPTH_COMPONENT16),k}function E(A,S){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),x.register(A,S,S)}function C(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function N(A){O(A.target)}function U(A){z(A.target)}function O(A){A.removeEventListener("dispose",N),C(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function z(A){A.removeEventListener("dispose",U),C(A),te(A)}function W(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):O(S))}p.clear(),u.clear()}function K(A){let S=n.get(A);if(S.__webglInit===void 0)return;let k=A.source,se=d.get(k);if(se){let Q=se[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(A),Object.keys(se).length===0&&d.delete(k)}n.remove(A)}function V(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let k=A.source,se=d.get(k);delete se[S.__cacheKey],a.memory.textures--}function te(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&O(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let fe=0;fe<S.__webglFramebuffer[Q].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[Q][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=A.textures;for(let Q=0,fe=se.length;Q<fe;Q++){let be=n.get(se[Q]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(se[Q])}n.remove(A)}let $=0;function ne(){$=0}function xe(){return $}function Ce(A){$=A}function tt(){let A=$;return A>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function Y(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Se(A,S){let k=n.get(A);if(A.isVideoTexture&&en(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let se=A.image;if(se===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,A,S);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function De(A,S){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,S);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function We(A,S){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){he(k,A,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function we(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Pe(k,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let qe={[Ki]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Xt={[Gt]:i.NEAREST,[po]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Yh]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},je={[j0]:i.NEVER,[ap]:i.ALWAYS,[K0]:i.LESS,[sp]:i.LEQUAL,[Y0]:i.EQUAL,[rp]:i.GEQUAL,[J0]:i.GREATER,[Z0]:i.NOTEQUAL};function ht(A,S){let k=S.magFilter,se=S.minFilter;if(S.type===Nn&&S.format!==Yi&&S.format!==ns&&e.has("OES_texture_float_linear")===!1&&((k!==Gt||se!==Gt&&se!==po)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Gt,se=se!==Gt&&se!==on&&S.mipmaps.length>0?po:Gt),i.texParameteri(A,i.TEXTURE_WRAP_S,qe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Xt[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Xt[se]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gt||S.minFilter!==Gc&&S.minFilter!==yi||S.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function _t(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),L(S));let se=S.source,Q=d.get(se);Q===void 0&&(Q={},d.set(se,Q));let fe=Y(S);if(fe!==A.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[fe].usedTimes++;let be=Q[A.__cacheKey];be!==void 0&&(Q[A.__cacheKey].usedTimes--,be.usedTimes===0&&V(S)),A.__cacheKey=fe,A.__webglTexture=Q[fe].texture}return k}function ee(A,S,k){return Math.floor(Math.floor(A/k)/S)}function pe(A,S,k,se){let fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,se,S.data);else{fe.sort((Ne,P)=>Ne.start-P.start);let be=0;for(let Ne=1;Ne<fe.length;Ne++){let P=fe[be],j=fe[Ne],re=P.start+P.count,le=ee(j.start,S.width,4),Me=ee(P.start,S.width,4);j.start<=re+1&&le===Me&&ee(j.start+j.count-1,S.width,4)===le?P.count=Math.max(P.count,j.start+j.count-P.start):(++be,fe[be]=j)}fe.length=be+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ne=0,P=fe.length;Ne<P;Ne++){let j=fe[Ne],re=Math.floor(j.start/4),le=Math.ceil(j.count/4),Me=re%S.width,Ee=Math.floor(re/S.width),Ye=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Me,Ee,Ye,ae,k,se,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function he(A,S,k){let se=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=i.TEXTURE_3D);let Q=_t(A,S),fe=S.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+k);let be=n.get(fe);if(fe.version!==be.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),at=S.colorSpace===Os?null:ut.getPrimaries(S.colorSpace),ke=S.colorSpace===Os||ae===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=_(S.image,!1,s.maxTextureSize);Z=Ke(S,Z);let me=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),P=M(S.internalFormat,me,Ne,S.normalized,S.colorSpace,S.isVideoTexture);ht(se,S);let j,re=S.mipmaps,le=S.isVideoTexture!==!0,Me=be.__version===void 0||Q===!0,Ee=fe.dataReady,Ye=E(S,Z);if(S.isDepthTexture)P=b(S.format===ns,S.type),Me&&(le?t.texStorage2D(i.TEXTURE_2D,1,P,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,me,Ne,null));else if(S.isDataTexture)if(re.length>0){le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ye,P,re[0].width,re[0].height);for(let ae=0,at=re.length;ae<at;ae++)j=re[ae],le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,me,Ne,j.data):t.texImage2D(i.TEXTURE_2D,ae,P,j.width,j.height,0,me,Ne,j.data);S.generateMipmaps=!1}else le?(Me&&t.texStorage2D(i.TEXTURE_2D,Ye,P,Z.width,Z.height),Ee&&pe(S,Z,me,Ne)):t.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,me,Ne,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,P,re[0].width,re[0].height,Z.depth);for(let ae=0,at=re.length;ae<at;ae++)if(j=re[ae],S.format!==vi)if(me!==null)if(le){if(Ee)if(S.layerUpdates.size>0){let ke=gp(j.width,j.height,S.format,S.type);for(let Te of S.layerUpdates){let ot=j.data.subarray(Te*ke/j.data.BYTES_PER_ELEMENT,(Te+1)*ke/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Te,j.width,j.height,1,me,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,Z.depth,me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,P,j.width,j.height,Z.depth,0,j.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,Z.depth,me,Ne,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,P,j.width,j.height,Z.depth,0,me,Ne,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&Me&&t.texStorage2D(i.TEXTURE_2D,Ye,P,re[0].width,re[0].height);for(let ae=0,at=re.length;ae<at;ae++)j=re[ae],S.format!==vi?me!==null?le?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,P,j.width,j.height,0,j.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,me,Ne,j.data):t.texImage2D(i.TEXTURE_2D,ae,P,j.width,j.height,0,me,Ne,j.data)}else if(S.isDataArrayTexture)if(le){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,P,Z.width,Z.height,Z.depth),Ee)if(S.layerUpdates.size>0){let ae=gp(Z.width,Z.height,S.format,S.type);for(let at of S.layerUpdates){let ke=Z.data.subarray(at*ae/Z.data.BYTES_PER_ELEMENT,(at+1)*ae/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,Z.width,Z.height,1,me,Ne,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,me,Ne,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,me,Ne,Z.data);else if(S.isData3DTexture)le?(Me&&t.texStorage3D(i.TEXTURE_3D,Ye,P,Z.width,Z.height,Z.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,me,Ne,Z.data)):t.texImage3D(i.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,me,Ne,Z.data);else if(S.isFramebufferTexture){if(Me)if(le)t.texStorage2D(i.TEXTURE_2D,Ye,P,Z.width,Z.height);else{let ae=Z.width,at=Z.height;for(let ke=0;ke<Ye;ke++)t.texImage2D(i.TEXTURE_2D,ke,P,ae,at,0,me,Ne,null),ae>>=1,at>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ae){ae.appendChild(Z),u.add(S),ae.onpaint=ot=>{let hn=ot.changedElements;for(let Ri of u)hn.includes(Ri.image)&&(Ri.needsUpdate=!0)},ae.requestPaint();return}let at;try{at=ae.getElementImageDefaultSize(Z)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ae.requestPaint();return}let ke=Math.ceil(at.width),Te=Math.ceil(at.height);if(ke===0||Te===0)return;(Me||A.__width!==ke||A.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=ke,A.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:ke,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&Me){let ae=Qe(re[0]);t.texStorage2D(i.TEXTURE_2D,Ye,P,ae.width,ae.height)}for(let ae=0,at=re.length;ae<at;ae++)j=re[ae],le?Ee&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me,Ne,j):t.texImage2D(i.TEXTURE_2D,ae,P,me,Ne,j);S.generateMipmaps=!1}else if(le){if(Me){let ae=Qe(Z);t.texStorage2D(i.TEXTURE_2D,Ye,P,ae.width,ae.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ne,Z)}else t.texImage2D(i.TEXTURE_2D,0,P,me,Ne,Z);v(S)&&S.mipmapsAutoUpdate===!0&&y(se),be.__version=fe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Pe(A,S,k){if(S.image.length!==6)return;let se=_t(A,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let fe=n.get(Q);if(Q.version!==fe.__version||se===!0){t.activeTexture(i.TEXTURE0+k);let be=ut.getPrimaries(ut.workingColorSpace),J=S.colorSpace===Os?null:ut.getPrimaries(S.colorSpace),Z=S.colorSpace===Os||be===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,Ne=S.image[0]&&S.image[0].isDataTexture,P=[];for(let Te=0;Te<6;Te++)!me&&!Ne?P[Te]=_(S.image[Te],!0,s.maxCubemapSize):P[Te]=Ne?S.image[Te].image:S.image[Te],P[Te]=Ke(S,P[Te]);let j=P[0],re=r.convert(S.format,S.colorSpace),le=r.convert(S.type),Me=M(S.internalFormat,re,le,S.normalized,S.colorSpace),Ee=S.isVideoTexture!==!0,Ye=fe.__version===void 0||se===!0,ae=Q.dataReady,at=E(S,j);ht(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(Me=b(S.format===ns,S.type),Ye)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,j.width,j.height,0,re,le,null)}else if(me){Ee&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Me,j.width,j.height);for(let Te=0;Te<6;Te++){ke=P[Te].mipmaps;for(let ot=0;ot<ke.length;ot++){let hn=ke[ot];S.format!==vi?re!==null?Ee?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,hn.width,hn.height,re,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Me,hn.width,hn.height,0,hn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,0,0,hn.width,hn.height,re,le,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot,Me,hn.width,hn.height,0,re,le,hn.data)}}}else{if(ke=S.mipmaps,Ee&&Ye){ke.length>0&&at++;let Te=Qe(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ne){Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,P[Te].width,P[Te].height,re,le,P[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,P[Te].width,P[Te].height,0,re,le,P[Te].data);for(let ot=0;ot<ke.length;ot++){let Ri=ke[ot].image[Te].image;Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,Ri.width,Ri.height,re,le,Ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Me,Ri.width,Ri.height,0,re,le,Ri.data)}}else{Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re,le,P[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,re,le,P[Te]);for(let ot=0;ot<ke.length;ot++){let hn=ke[ot];Ee?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,0,0,re,le,hn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ot+1,Me,re,le,hn.image[Te])}}}v(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),fe.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ve(A,S,k,se,Q,fe){let be=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Z=M(k.internalFormat,be,J,k.normalized,k.colorSpace),me=n.get(S),Ne=n.get(k);if(Ne.__renderTarget=S,!me.__hasExternalTextures){let P=Math.max(1,S.width>>fe),j=Math.max(1,S.height>>fe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,fe,Z,P,j,S.depth,0,be,J,null):t.texImage2D(Q,fe,Z,P,j,0,be,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Q,Ne.__webglTexture,0,Ut(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Q,Ne.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let se=S.depthTexture,Q=se&&se.isDepthTexture?se.type:null,fe=b(S.stencilBuffer,Q),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(S),fe,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,A)}else{let se=S.textures;for(let Q=0;Q<se.length;Q++){let fe=se[Q],be=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),Z=M(fe.internalFormat,be,J,fe.normalized,fe.colorSpace);de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(S),Z,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(S),Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(A,S,k){let se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let fe=se?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),se?we(S.depthTexture,0):Se(S.depthTexture,0);let be=Q.__webglTexture,J=Ut(S),Z=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,me=S.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yi)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,be,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,be,0);else if(S.depthTexture.format===ns)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,be,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(A){let S=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=se}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)He(S.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?He(S.__webglFramebuffer[0],A,0):He(S.__webglFramebuffer,A,0);else if(k){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=i.createRenderbuffer(),st(S.__webglDepthbuffer[se],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),st(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(A,S,k){let se=n.get(A);S!==void 0&&ve(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pt(A)}function St(A){let S=A.texture,k=n.get(A),se=n.get(S);A.addEventListener("dispose",U),L(A);let Q=A.textures,fe=A.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=S.version,a.memory.textures++),fe){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Z=0;Z<S.mipmaps.length;Z++)k.__webglFramebuffer[J][Z]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(be)for(let J=0,Z=Q.length;J<Z;J++){let me=n.get(Q[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let Z=Q[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let me=r.convert(Z.format,Z.colorSpace),Ne=r.convert(Z.type),P=M(Z.internalFormat,me,Ne,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),j=Ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),st(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ht(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ve(k.__webglFramebuffer[J][Z],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ve(k.__webglFramebuffer[J],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let J=0,Z=Q.length;J<Z;J++){let me=Q[J],Ne=n.get(me),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Ne.__webglTexture),ht(P,me),ve(k.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+J,P,0),v(me)&&y(P)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ht(J,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ve(k.__webglFramebuffer[Z],A,S,i.COLOR_ATTACHMENT0,J,Z);else ve(k.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,J,0);v(S)?y(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&pt(A)}function F(A){let S=A.textures;for(let k=0,se=S.length;k<se;k++){let Q=S[k];if(v(Q)&&Q.mipmapsAutoUpdate===!0){let fe=w(A),be=n.get(Q).__webglTexture;t.bindTexture(fe,be),y(fe),t.unbindTexture()}}}let ln=[];function mt(A){if(A.samples>0){if(de(A)===!1){let S=A.textures,k=A.width,se=A.height,Q=i.COLOR_BUFFER_BIT,fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(A),J=S.length>1;if(J)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<S.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let Ne=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,k,se,0,0,k,se,Q,i.NEAREST),c===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ln.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let Ne=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ut(A){return Math.min(s.maxSamples,A.samples)}function de(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function en(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Ke(A,S){let k=A.colorSpace,se=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Gn&&k!==Os&&(ut.getTransfer(k)===Et?(se!==vi||Q!==Qn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",k)),S}function Qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=ne,this.getTextureUnits=xe,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=We,this.setTextureCube=we,this.rebindTextures=xt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=de,this.dispose=W}function dE(i,e){function t(n,s=Os){let r,a=ut.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ep)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jf)return i.BYTE;if(n===Zf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Jh)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===tp)return i.ALPHA;if(n===np)return i.RGB;if(n===vi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===eu)return i.RED;if(n===tu)return i.RED_INTEGER;if(n===lr)return i.RG;if(n===nu)return i.RG_INTEGER;if(n===iu)return i.RGBA_INTEGER;if(n===Vc||n===Wc||n===qc||n===Xc)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===su||n===ru||n===au||n===ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cu||n===lu||n===hu||n===uu||n===du||n===$c||n===fu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cu||n===lu)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uu)return r.COMPRESSED_R11_EAC;if(n===du)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$c)return r.COMPRESSED_RG11_EAC;if(n===fu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pu||n===mu||n===gu||n===xu||n===bu||n===_u||n===yu||n===vu||n===Mu||n===Su||n===wu||n===Eu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Su)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ru||n===Cu||n===Iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ru)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pu||n===Lu||n===jc||n===Du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===aa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`,Pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:fE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lp=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Pp,m={},_=t.getContextAttributes(),v=null,y=null,w=[],M=[],b=new ie,E=null,L=null,C=new pn;C.viewport=new Mt;let N=new pn;N.viewport=new Mt;let U=[C,N],O=new $h,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Ja,w[Y]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Ja,w[Y]=Se),Se.getGripSpace()},this.getHand=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Ja,w[Y]=Se),Se.getHandSpace()};function K(Y){let Se=M.indexOf(Y.inputSource);if(Se===-1)return;let De=w[Se];De!==void 0&&(De.update(Y.inputSource,Y.frame,l||a),De.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let Y=0;Y<w.length;Y++){let Se=M[Y];Se!==null&&(M[Y]=null,w[Y].disconnect(Se))}z=null,W=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,We=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=_.stencil?ns:Yi,We=_.stencil?aa:Ni);let qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ai(f.textureWidth,f.textureHeight,{format:vi,type:Qn,depthTexture:new ws(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let De={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ai(d.framebufferWidth,d.framebufferHeight,{format:vi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Y){for(let Se=0;Se<Y.removed.length;Se++){let De=Y.removed[Se],We=M.indexOf(De);We>=0&&(M[We]=null,w[We].disconnect(De))}for(let Se=0;Se<Y.added.length;Se++){let De=Y.added[Se],We=M.indexOf(De);if(We===-1){for(let qe=0;qe<w.length;qe++)if(qe>=M.length){M.push(De),We=qe;break}else if(M[qe]===null){M[qe]=De,We=qe;break}if(We===-1)break}let we=w[We];we&&we.connect(De)}}function $(Y,Se){Se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Se=Y.near,De=Y.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(De=g.depthFar)),O.near=N.near=C.near=Se,O.far=N.far=C.far=De,(z!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,W=O.far),O.layers.mask=Y.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let We=Y.parent,we=O.cameras;$(O,We);for(let qe=0;qe<we.length;qe++)$(we[qe],We);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),ne(Y,O,We)};function ne(Y,Se,De){De===null?Y.matrix.copy(Se.matrixWorld):(Y.matrix.copy(De.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Se.projectionMatrix),Y.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let xe=null;function Ce(Y,Se){if(h=Se.getViewerPose(l||a),p=Se,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let We=!1;De.length!==O.cameras.length&&(O.cameras.length=0,We=!0);for(let je=0;je<De.length;je++){let ht=De[je],_t=null;if(d!==null)_t=d.getViewport(ht);else{let pe=u.getViewSubImage(f,ht);_t=pe.viewport,je===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let ee=U[je];ee===void 0&&(ee=new pn,ee.layers.enable(je),ee.viewport=new Mt,U[je]=ee),ee.matrix.fromArray(ht.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ht.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(_t.x,_t.y,_t.width,_t.height),je===0&&(O.matrix.copy(ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),We===!0&&O.cameras.push(ee)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let je=u.getDepthInformation(De[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<De.length;je++){let ht=De[je].camera;if(ht){let _t=m[ht];_t||(_t=new _c,m[ht]=_t);let ee=u.getCameraImage(ht);_t.sourceTexture=ee}}}}for(let De=0;De<w.length;De++){let We=M[De],we=w[De];We!==null&&we!==void 0&&we.update(We,Se,l||a)}xe&&xe(Y,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}let tt=new Dx;tt.setAnimationLoop(Ce),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},mE=new $e,Vx=new Ze;Vx.set(-1,0,0,0,1,0,0,0,1);function gE(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,fp(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(mE.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xE(i,e,t,n){let s={},r={};function a(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,v){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(_,w);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let v=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,b=y.length;M<b;M++){let E=y[M];if(Array.isArray(E))for(let L=0,C=E.length;L<C;L++)h(E[L],M,L,w);else h(E,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,w){if(f(_,v,y,w)===!0){let M=_.__offset,b=_.value;if(Array.isArray(b)){let E=0;for(let L=0;L<b.length;L++){let C=b[L],N=x(C,!0);u(C,_.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function f(_,v,y,w){let M=_.value,b=v+"_"+y;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let E=w[b],L=!1;for(let C=0;C<M.length;C++)d(M[C],E,C)===!0&&(L=!0);return L}return d(M,w,b)}function d(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let w=v[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let v=_.uniforms,y=0,w=16;for(let b=0,E=v.length;b<E;b++){let L=Array.isArray(v[b])?v[b]:[v[b]];for(let C=0,N=L.length;C<N;C++){let U=L[C],O=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(v[b])||Array.isArray(U.value),W=y;for(let V=0,te=O.length;V<te;V++){let $=O[V],ne=x($,z),xe=y%w,Ce=xe%ne.boundary,tt=xe+Ce;y+=Ce,tt!==0&&w-tt<ne.storage&&(y+=w-tt),V===0&&(W=y),y+=ne.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((y-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let v=_.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var bE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function _E(){return is===null&&(is=new sr(bE,16,16,lr,Fi),is.name="DFG_LUT",is.minFilter=on,is.magFilter=on,is.wrapS=gi,is.wrapT=gi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Bu=class{constructor(e={}){let{canvas:t=Q0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([iu,nu,tu]),m=new Set([Qn,Ni,mo,aa,Zh,Qh]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,b=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,O=null,z=null,W=null;this._outputColorSpace=Nt;let K=0,V=0,te=null,$=-1,ne=null,xe=new Mt,Ce=new Mt,tt=null,Y=new Ie(0),Se=0,De=t.width,We=t.height,we=1,qe=null,Xt=null,je=new Mt(0,0,De,We),ht=new Mt(0,0,De,We),_t=!1,ee=new rr,pe=new Rh,he=!1,Pe=!1,ve=new $e,st=new I,He=new Mt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function St(){return te===null?we:1}let F=n;function ln(T,D){return t.getContext(T,D)}let mt,Ut,de,en,Ke,Qe,A,S,k,se,Q,fe,be,J,Z,me,Ne,P,j,re,le,Me,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){let D="webgl2";if(F=ln(D,T),F===null)throw ln(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+T.message),T}function Ye(){mt=new IS(F),mt.init(),le=new dE(F,mt),Ut=new _S(F,mt,e,le),de=new hE(F,mt),Ut.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),O=F.createFramebuffer(),z=F.createFramebuffer(),W=F.createFramebuffer(),en=new DS(F),Ke=new Yw,Qe=new uE(F,mt,de,Ke,Ut,le,en),A=new CS(C),S=new Lv(F),Me=new xS(F,S),k=new PS(F,S,en,Me),se=new FS(F,k,S,Me,en),P=new NS(F,Ut,Qe),Z=new yS(Ke),Q=new Kw(C,A,mt,Ut,Me,Z),fe=new gE(C,Ke),be=new Zw,J=new sE(mt),Ne=new gS(C,A,de,se,p,c),me=new lE(C,se,Ut),Ee=new xE(F,en,Ut,de),j=new bS(F,mt,en),re=new LS(F,mt,en),en.programs=Q.programs,C.capabilities=Ut,C.extensions=mt,C.properties=Ke,C.renderLists=be,C.shadowMap=me,C.state=de,C.info=en}x!==Qn&&(L=new US(x,t.width,t.height,o,s,r));let ae=new Lp(C,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(T){T===void 0||T===we||(we=T,this.setSize(De,We,!1))},this.getSize=function(T){return T.set(De,We)},this.setSize=function(T,D,X=!0){if(ae.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}De=T,We=D,t.width=Math.floor(T*we),t.height=Math.floor(D*we),X===!0&&(t.style.width=T+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(De*we,We*we).floor()},this.setDrawingBufferSize=function(T,D,X){De=T,We=D,we=X,t.width=Math.floor(T*X),t.height=Math.floor(D*X),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===Qn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xe)},this.getViewport=function(T){return T.copy(je)},this.setViewport=function(T,D,X,B){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,D,X,B),de.viewport(xe.copy(je).multiplyScalar(St()).round())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,D,X,B){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,D,X,B),de.scissor(Ce.copy(ht).multiplyScalar(St()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){de.setScissorTest(_t=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){Xt=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,X=!0){let B=0;if(T){let H=!1;if(te!==null){let _e=te.texture.format;H=g.has(_e)}if(H){let _e=te.texture.type,Fe=m.has(_e),ye=Ne.getClearColor(),Re=Ne.getClearAlpha(),Ge=ye.r,Je=ye.g,bt=ye.b;Fe?(_[0]=Ge,_[1]=Je,_[2]=bt,_[3]=Re,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=Ge,v[1]=Je,v[2]=bt,v[3]=Re,F.clearBufferiv(F.COLOR,0,v))}else B|=F.COLOR_BUFFER_BIT}D&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),L!==null&&L.dispose(),Ne.dispose(),be.dispose(),J.dispose(),Qe.dispose(),Ke.dispose(),A.dispose(),se.dispose(),k.dispose(),Me.dispose(),Ee.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ug),ae.removeEventListener("sessionend",dg),Fr.stop()};function at(T){T.preventDefault(),hc("WebGLRenderer: Context Lost."),N=!0}function ke(){hc("WebGLRenderer: Context Restored."),N=!1;let T=en.autoReset,D=me.enabled,X=me.autoUpdate,B=me.needsUpdate,H=me.type;Ye(),en.autoReset=T,me.enabled=D,me.autoUpdate=X,me.needsUpdate=B,me.type=H}function Te(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let D=T.target;D.removeEventListener("dispose",ot),hn(D)}function hn(T){Ri(T),Ke.remove(T)}function Ri(T){let D=Ke.get(T).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,X,B,H,_e){D===null&&(D=pt);let Fe=H.isMesh&&H.matrixWorld.determinantAffine()<0,ye=J_(T,D,X,B,H);de.setMaterial(B,Fe);let Re=X.index,Ge=1;if(B.wireframe===!0){if(Re=k.getWireframeAttribute(X),Re===void 0)return;Ge=2}let Je=X.drawRange,bt=X.attributes.position,Ue=Je.start*Ge,gt=(Je.start+Je.count)*Ge;_e!==null&&(Ue=Math.max(Ue,_e.start*Ge),gt=Math.min(gt,(_e.start+_e.count)*Ge)),Re!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Re.count)):bt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,bt.count));let tn=gt-Ue;if(tn<0||tn===1/0)return;Me.setup(H,B,ye,X,Re);let Ht,kt=j;if(Re!==null&&(Ht=S.get(Re),kt=re,kt.setIndex(Ht)),H.isMesh)B.wireframe===!0?(de.setLineWidth(B.wireframeLinewidth*St()),kt.setMode(F.LINES)):kt.setMode(F.TRIANGLES);else if(H.isLine){let Cn=B.linewidth;Cn===void 0&&(Cn=1),de.setLineWidth(Cn*St()),H.isLineSegments?kt.setMode(F.LINES):H.isLineLoop?kt.setMode(F.LINE_LOOP):kt.setMode(F.LINE_STRIP)}else H.isPoints?kt.setMode(F.POINTS):H.isSprite&&kt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))kt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Cn=H._multiDrawStarts,Oe=H._multiDrawCounts,zn=H._multiDrawCount,wt=Re?S.get(Re).bytesPerElement:1,Or=Ke.get(B).currentProgram.getUniforms();for(let In=0;In<zn;In++)Or.setValue(F,"_gl_DrawID",In),kt.render(Cn[In]/wt,Oe[In])}else if(H.isInstancedMesh)kt.renderInstances(Ue,tn,H.count);else if(X.isInstancedBufferGeometry){let Cn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Oe=Math.min(X.instanceCount,Cn);kt.renderInstances(Ue,tn,Oe)}else kt.render(Ue,tn)};function hg(T,D,X,B){U!==null&&T.isNodeMaterial&&U.setObject(B,T),he===!0&&Z.setState(T,X,!1),T.transparent===!0&&T.side===dn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Wo(T,D,B),T.side=es,T.needsUpdate=!0,Wo(T,D,B),T.side=dn):Wo(T,D,B)}this.compile=function(T,D,X=null){X===null&&(X=T),U!==null&&U.renderStart(T,D,X),M=J.get(X),M.init(D),E.push(M),X.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Pe=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Pe),he===!0&&Z.setGlobalState(this.clippingPlanes,D),U!==null&&me.render(M.state.shadowsArray,X,D);let B=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Fe=0;Fe<_e.length;Fe++){let ye=_e[Fe];hg(ye,X,D,H),B.add(ye)}else hg(_e,X,D,H),B.add(_e)}),M=E.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(T,D,X=null){let B=this.compile(T,D,X);return new Promise(H=>{function _e(){if(B.forEach(function(Fe){let Re=Ke.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&B.delete(Fe)}),B.size===0){H(T);return}setTimeout(_e,10)}mt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Gd=null;function K_(T){Gd&&Gd(T)}function ug(){Fr.stop()}function dg(){Fr.start()}let Fr=new Dx;Fr.setAnimationLoop(K_),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(T){Gd=T,ae.setAnimationLoop(T),T===null?Fr.stop():Fr.start()},ae.addEventListener("sessionstart",ug),ae.addEventListener("sessionend",dg),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(T,D);let X=ae.enabled===!0&&ae.isPresenting===!0,B=L!==null&&(te===null||X)&&L.begin(C,te);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,D,te),M=J.get(T,E.length),M.init(D),M.state.textureUnits=Qe.getTextureUnits(),E.push(M),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?pe.setFromArrayCamera(D):ee.setFromProjectionMatrix(ve,xi,D.reversedDepth),Pe=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Pe),w=be.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=C.xr.getDepthSensingMesh();Fe!==null&&Vd(Fe,D,-1/0,C.sortObjects)}Vd(T,D,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(qe,Xt),xt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,xt&&Ne.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&Z.beginShadows();let H=M.state.shadowsArray;if(me.render(H,T,D),he===!0&&Z.endShadows(),(B&&L.hasRenderPass())===!1){let Fe=w.opaque,ye=w.transmissive;if(M.setupLights(),D.isArrayCamera){let Re=D.cameras;if(ye.length>0)for(let Ge=0,Je=Re.length;Ge<Je;Ge++){let bt=Re[Ge];pg(Fe,ye,T,bt)}xt&&Ne.render(T);for(let Ge=0,Je=Re.length;Ge<Je;Ge++){let bt=Re[Ge];fg(w,T,bt,bt.viewport)}}else ye.length>0&&pg(Fe,ye,T,D),xt&&Ne.render(T),fg(w,T,D)}te!==null&&V===0&&(Qe.updateMultisampleRenderTarget(te),Qe.updateRenderTargetMipmap(te)),B&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,D),Me.resetDefaultState(),$=-1,ne=null,E.pop(),E.length>0?(M=E[E.length-1],Qe.setTextureUnits(M.state.textureUnits),he===!0&&Z.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,U!==null&&U.renderEnd()};function Vd(T,D,X,B){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Fe=D.isArrayCamera?pe:ee;if(!T.frustumCulled||T.intersectsFrustum(Fe)){B&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);let ye=se.update(T),Re=T.material;Re.visible&&w.push(T,ye,Re,X,He.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=D.isArrayCamera?pe:ee;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let ye=se.update(T),Re=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),He.copy(ye.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(Re)){let Ge=ye.groups;for(let Je=0,bt=Ge.length;Je<bt;Je++){let Ue=Ge[Je],gt=Re[Ue.materialIndex];gt&&gt.visible&&w.push(T,ye,gt,X,He.z,Ue,D)}}else Re.visible&&w.push(T,ye,Re,X,He.z,null,D)}}}let _e=T.children;for(let Fe=0,ye=_e.length;Fe<ye;Fe++)Vd(_e[Fe],D,X,B)}function fg(T,D,X,B){let{opaque:H,transmissive:_e,transparent:Fe}=T;M.setupLightsView(X),he===!0&&Z.setGlobalState(C.clippingPlanes,X),B&&de.viewport(xe.copy(B)),H.length>0&&Nl(H,D,X),_e.length>0&&Nl(_e,D,X),Fe.length>0&&Nl(Fe,D,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function pg(T,D,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let Ue=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new ai(1,1,{generateMipmaps:!0,type:Ue?Fi:Qn,minFilter:yi,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let _e=M.state.transmissionRenderTarget[B.id],Fe=B.viewport||xe;_e.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Re=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(Y),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),xt&&Ne.render(X);let Je=C.toneMapping;C.toneMapping=ts;let bt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),he===!0&&Z.setGlobalState(C.clippingPlanes,B),Nl(T,X,B),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,tn=D.length;gt<tn;gt++){let Ht=D[gt],{object:kt,geometry:Cn,material:Oe,group:zn}=Ht;if(Oe.side===dn&&kt.layers.test(B.layers)){let wt=Oe.side;Oe.side=gn,Oe.needsUpdate=!0,mg(kt,X,B,Cn,Oe,zn),Oe.side=wt,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e))}C.setRenderTarget(ye,Re,Ge),C.setClearColor(Y,Se),bt!==void 0&&(B.viewport=bt),C.toneMapping=Je}function Nl(T,D,X){let B=D.isScene===!0?D.overrideMaterial:null;for(let H=0,_e=T.length;H<_e;H++){let Fe=T[H],{object:ye,geometry:Re,group:Ge}=Fe,Je=Fe.material;Je.allowOverride===!0&&B!==null&&(Je=B),ye.layers.test(X.layers)&&mg(ye,D,X,Re,Je,Ge)}}function mg(T,D,X,B,H,_e){U!==null&&H.isNodeMaterial&&U.setObject(T,H),T.onBeforeRender(C,D,X,B,H,_e),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(C,D,X,B,T,_e),H.transparent===!0&&H.side===dn&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,C.renderBufferDirect(X,D,B,H,T,_e),H.side=es,H.needsUpdate=!0,C.renderBufferDirect(X,D,B,H,T,_e),H.side=dn):C.renderBufferDirect(X,D,B,H,T,_e),T.onAfterRender(C,D,X,B,H,_e)}function gg(T){let D=0;for(let X of T)X.texture!==null&&D++;return D}function Wo(T,D,X){D.isScene!==!0&&(D=pt);let B=Ke.get(T),H=M.state.lights,_e=M.state.shadowsArray,Fe=H.state.version,ye=Q.getParameters(T,H.state,_e,D,X,M.state.lightProbeGridArray),Re=Q.getProgramCacheKey(ye),Ge=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=A.get(T.envMap||B.environment,Je),B.envMapRotation=B.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ot),Ge=new Map,B.programs=Ge,B.programVariants=new Map);let bt=Ge.get(Re);if(bt!==void 0){if(B.currentProgram===bt&&B.lightsStateVersion===Fe)return bg(T,ye),bt}else ye.uniforms=Q.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,X,ye),T.onBeforeCompile(ye,C),bt=Q.acquireProgram(ye,Re),Ge.set(Re,bt),B.uniforms=ye.uniforms;let Ue=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=Z.uniform),bg(T,ye),B.needsLights=Q_(T),B.lightsStateVersion=Fe,B.needsLights&&(Ue.ambientLightColor.value=H.state.ambient,Ue.sunLights.value=H.state.sun,Ue.sunLightShadows.value=H.state.sunShadow,Ue.directionalLights.value=H.state.directional,Ue.directionalLightShadows.value=H.state.directionalShadow,Ue.spotLights.value=H.state.spot,Ue.spotLightShadows.value=H.state.spotShadow,Ue.rectAreaLights.value=H.state.rectArea,Ue.ltc_1.value=H.state.rectAreaLTC1,Ue.ltc_2.value=H.state.rectAreaLTC2,Ue.pointLights.value=H.state.point,Ue.pointLightShadows.value=H.state.pointShadow,Ue.hemisphereLights.value=H.state.hemi,Ue.sunShadowMatrix.value=H.state.sunShadowMatrix,Ue.sunShadowCascade.value=H.state.sunShadowCascade,Ue.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ue.spotLightMatrix.value=H.state.spotLightMatrix,Ue.spotLightMap.value=H.state.spotLightMap,Ue.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=gg(M.state.lightProbeGridArray),B.currentProgram=bt,B.uniformsList=null,bt}function Y_(T,D,X,B,H){let _e=Ke.get(T),Fe=_e.currentProgram.id+","+B+","+H,ye=_e.programVariants.get(Fe);return ye===void 0?(ye=Wo(T,D,X),_e.programVariants.set(Fe,ye)):(_e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=B,_e.toneMapping=H),ye}function xg(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function bg(T,D){let X=Ke.get(T);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function J_(T,D,X,B,H){D.isScene!==!0&&(D=pt),Qe.resetTextureUnits();let _e=D.fog,Fe=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,ye=te===null?C.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ut.workingColorSpace,Re=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ge=A.get(B.envMap||Fe,Re),Je=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,bt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ue=!!X.morphAttributes.position,gt=!!X.morphAttributes.normal,tn=!!X.morphAttributes.color,Ht=ts;B.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ht=C.toneMapping);let kt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Cn=kt!==void 0?kt.length:0,Oe=Ke.get(B),zn=M.state.lights;if(he===!0&&(Pe===!0||T!==ne)){let $t=T===ne&&B.id===$;Z.setState(B,T,$t)}let wt=!1,Or=!1;B.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==zn.state.version||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==Ge||B.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Z.numPlanes||Oe.numIntersection!==Z.numIntersection)||Oe.vertexAlphas!==Je||Oe.vertexTangents!==bt||Oe.morphTargets!==Ue||Oe.morphNormals!==gt||Oe.morphColors!==tn||Oe.morphTargetsCount!==Cn||Oe.numLightProbeGrids!==gg(M.state.lightProbeGridArray)?wt=!0:(Oe.outputColorSpace!==ye||Oe.toneMapping!==Ht)&&(Or=!0):(wt=!0,Oe.__version=B.version);let In=Oe.currentProgram;(wt===!0||Or===!0)&&(In=Or===!0?Y_(B,D,H,ye,Ht):Wo(B,D,H),U&&B.isNodeMaterial&&U.onUpdateProgram(B,In,Oe));let Fl=!1,Ks=!1,Ur=!1,vt=In.getUniforms(),Sn=Oe.uniforms;if(de.useProgram(In.program)&&(Fl=!0,Ks=!0,Ur=!0),B.id!==$&&($=B.id,Ks=!0),Fl||ne!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",T.projectionMatrix),vt.setValue(F,"viewMatrix",T.matrixWorldInverse);let fn=vt.map.cameraPosition;fn!==void 0&&fn.setValue(F,st.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&vt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),ne!==T&&(ne=T,Ks=!0,Ur=!0)}if(Oe.needsLights&&(zn.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",zn.state.sunShadowMap,Qe),zn.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",zn.state.directionalShadowMap,Qe),zn.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",zn.state.spotShadowMap,Qe),zn.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",zn.state.pointShadowMap,Qe)),H.isSkinnedMesh){vt.setOptional(F,H,"bindMatrix"),vt.setOptional(F,H,"bindMatrixInverse");let $t=H.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),vt.setValue(F,"boneTexture",$t.boneTexture,Qe))}H.isBatchedMesh&&(vt.setOptional(F,H,"batchingTexture"),vt.setValue(F,"batchingTexture",H._matricesTexture,Qe),vt.setOptional(F,H,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",H._indirectTexture,Qe),vt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",H._colorsTexture,Qe));let Ci=X.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&P.update(H,X,In),(Ks||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,vt.setValue(F,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(Sn.envMapIntensity.value=D.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=_E()),Ks){if(vt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&Z_(Sn,Ur),_e&&B.fog===!0&&fe.refreshFogUniforms(Sn,_e),fe.refreshMaterialUniforms(Sn,B,we,We,M.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let $t=y,fn=0;for(let Wi of M.state.lightProbeGridArray)Wi.texture!==null&&($t.textures[fn]=Wi.texture,$t.min[fn]=Wi.boundingBox.min,$t.max[fn]=Wi.boundingBox.max,$t.resolution[fn]=Wi.resolution,$t.intensity[fn]=Wi.intensity,fn++);for(let Wi in $t)$t[Wi].length=fn;Sn.probesSH.value=$t.textures,Sn.probesMin.value=$t.min,Sn.probesMax.value=$t.max,Sn.probesResolution.value=$t.resolution,Sn.probesIntensity.value=$t.intensity}xo.upload(F,xg(Oe),Sn,Qe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(xo.upload(F,xg(Oe),Sn,Qe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&vt.setValue(F,"center",H.center),vt.setValue(F,"modelViewMatrix",H.modelViewMatrix),vt.setValue(F,"normalMatrix",H.normalMatrix),vt.setValue(F,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let $t=B.uniformsGroups;for(let fn=0,Wi=$t.length;fn<Wi;fn++){let yg=$t[fn];Ee.update(yg,In),Ee.bind(yg,In)}}return In}function Z_(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function Q_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(T,D,X){let B=Ke.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ke.get(T.texture).__webglTexture=D,Ke.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let X=Ke.get(T);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,X=0){te=T,K=D,V=X;let B=null,H=!1,_e=!1;if(T){let ye=Ke.get(T);if(ye.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,ye.__webglFramebuffer),xe.copy(T.viewport),Ce.copy(T.scissor),tt=T.scissorTest,de.viewport(xe),de.scissor(Ce),de.setScissorTest(tt),$=-1;return}else if(ye.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(ye.__hasExternalTextures)Qe.rebindTextures(T,Ke.get(T.texture).__webglTexture,Ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(ye.__boundDepthTexture!==Je){if(Je!==null&&Ke.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let Ge=Ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?B=Ge[D][X]:B=Ge[D],H=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?B=Ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?B=Ge[X]:B=Ge,xe.copy(T.viewport),Ce.copy(T.scissor),tt=T.scissorTest}else xe.copy(je).multiplyScalar(we).round(),Ce.copy(ht).multiplyScalar(we).round(),tt=_t;if(X!==0&&(B=O),de.bindFramebuffer(F.FRAMEBUFFER,B)&&de.drawBuffers(T,B),de.viewport(xe),de.scissor(Ce),de.setScissorTest(tt),H){let ye=Ke.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,X)}else if(_e){let ye=D;for(let Re=0;Re<T.textures.length;Re++){let Ge=Ke.get(T.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Ge.__webglTexture,X,ye)}}else if(T!==null&&X!==0){let ye=Ke.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,X)}$=-1};function _g(T){let D=Ke.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Ut.textureFormatReadable(T.format),D.__typeReadable=Ut.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,X,B,H,_e,Fe,ye=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ge=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,Re);try{let Je=T.textures[ye],bt=Je.format,Ue=Je.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let gt=_g(Je);if(gt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-B&&X>=0&&X<=T.height-H&&F.readPixels(D,X,B,H,le.convert(bt),le.convert(Ue),_e)}finally{de.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,D,X,B,H,_e,Fe,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(D>=0&&D<=T.width-B&&X>=0&&X<=T.height-H){let Ge=de.getBoundFramebuffer(F.READ_FRAMEBUFFER);de.bindFramebuffer(F.READ_FRAMEBUFFER,Re);let Je=T.textures[ye],bt=Je.format,Ue=Je.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let gt=_g(Je);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tn),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(D,X,B,H,le.convert(bt),le.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tx(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tn),F.deleteSync(Ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,X=0){let B=Math.pow(2,-X),H=Math.floor(T.image.width*B),_e=Math.floor(T.image.height*B),Fe=D!==null?D.x:0,ye=D!==null?D.y:0;Qe.setTexture2D(T,0),de.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Fe,ye,H,_e),de.unbindTexture()},this.copyTextureToTexture=function(T,D,X=null,B=null,H=0,_e=0){let Fe,ye,Re,Ge,Je,bt,Ue,gt,tn,Ht=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(X!==null)Fe=X.max.x-X.min.x,ye=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,Je=X.min.y,bt=X.isBox3?X.min.z:0;else{let vt=Math.pow(2,-H);Fe=Math.floor(T.width*vt),ye=Math.floor(T.height*vt),T.isDataArrayTexture?Re=Ht.depth:T.isData3DTexture?Re=Math.floor(Ht.depth*vt):Re=1,Ge=0,Je=0,bt=0}B!==null?(Ue=B.x,gt=B.y,tn=B.z):(Ue=0,gt=0,tn=0);let kt=le.convert(D.format),Cn=le.convert(D.type),Oe;D.isData3DTexture?(Qe.setTexture3D(D,0),Oe=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qe.setTexture2DArray(D,0),Oe=F.TEXTURE_2D_ARRAY):(Qe.setTexture2D(D,0),Oe=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let zn=de.getParameter(F.UNPACK_ROW_LENGTH),wt=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Or=de.getParameter(F.UNPACK_SKIP_PIXELS),In=de.getParameter(F.UNPACK_SKIP_ROWS),Fl=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),de.pixelStorei(F.UNPACK_SKIP_ROWS,Je),de.pixelStorei(F.UNPACK_SKIP_IMAGES,bt);let Ks=T.isDataArrayTexture||T.isData3DTexture,Ur=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let vt=Ke.get(T),Sn=Ke.get(D),Ci=Ke.get(vt.__renderTarget),$t=Ke.get(Sn.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,Ci.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let fn=0;fn<Re;fn++)Ks&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(T).__webglTexture,H,bt+fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(D).__webglTexture,_e,tn+fn)),F.blitFramebuffer(Ge,Je,Ge+Fe,Je+ye,Ue,gt,Ue+Fe,gt+ye,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ke.has(T)){let vt=Ke.get(T),Sn=Ke.get(D);de.bindFramebuffer(F.READ_FRAMEBUFFER,z),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Ci=0;Ci<Re;Ci++)Ks?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,H,bt+Ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,H),Ur?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,_e,tn+Ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,_e),H!==0?F.blitFramebuffer(Ge,Je,Ge+Fe,Je+ye,Ue,gt,Ue+Fe,gt+ye,F.COLOR_BUFFER_BIT,F.NEAREST):Ur?F.copyTexSubImage3D(Oe,_e,Ue,gt,tn+Ci,Ge,Je,Fe,ye):F.copyTexSubImage2D(Oe,_e,Ue,gt,Ge,Je,Fe,ye);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ur?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Oe,_e,Ue,gt,tn,Fe,ye,Re,kt,Cn,Ht.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Oe,_e,Ue,gt,tn,Ht.width,Ht.height,Re,kt,Ht.data):F.texSubImage3D(Oe,_e,Ue,gt,tn,Fe,ye,Re,kt,Cn,Ht):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Ue,gt,Fe,ye,kt,Cn,Ht.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Ue,gt,Ht.width,Ht.height,kt,Ht.data):F.texSubImage2D(F.TEXTURE_2D,_e,Ue,gt,Fe,ye,kt,Cn,Ht);de.pixelStorei(F.UNPACK_ROW_LENGTH,zn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Or),de.pixelStorei(F.UNPACK_SKIP_ROWS,In),de.pixelStorei(F.UNPACK_SKIP_IMAGES,Fl),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Oe),de.unbindTexture()},this.initRenderTarget=function(T){Ke.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){K=0,V=0,te=null,de.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function wn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new At;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Wx(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Wx(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new an(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var yE=new Float64Array(1),qC=new Int32Array(yE.buffer);function Dp(i,e){if(e===ip)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===go||e===Kc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===go)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qx(i){let e=new Map,t=new Map,n=i.clone();return Xx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xx(i.children[n],e.children[n],t)}var Gu=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Vu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new em(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ns.extractUrlBase(e);a=Ns.resolveURL(l,this.path)}else a=Ns.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new co(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Jx){try{a[dt.KHR_BINARY_GLTF]=new tm(e)}catch(u){s&&s(u);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:a[u]=new kp;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[u]=new nm(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[u]=new im;break;case dt.KHR_MESH_QUANTIZATION:a[u]=new sm;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function vE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Up=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Gn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new na(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ea(h),l.distance=u;break;case"spot":l=new Fc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),rs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},kp=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Bp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(s)}},Hp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Gp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Xp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},$p=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},jp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},Kp=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Yp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Jp=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Zp=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Qp=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},em=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Mi.TRIANGLES&&l.mode!==Mi.TRIANGLE_STRIP&&l.mode!==Mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let x=new $e,g=new I,m=new Jt,_=new I(1,1,1),v=new nn(p.geometry,p.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&_.fromBufferAttribute(c.SCALE,w),v.setMatrixAt(w,x.compose(g,m,_));let y=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];v.instanceColor=new Ss(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let b=v.geometry;y=new At,y.name=b.name;for(let E in b.attributes)y.setAttribute(E,b.attributes[E]);for(let E in b.morphAttributes)y.morphAttributes[E]=b.morphAttributes[E];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let E of b.groups)y.addGroup(E.start,E.count,E.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),v.geometry=y}let M=c[w];y.setAttribute(w,new Ss(M.array,M.itemSize,M.normalized))}Tt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Jx="glTF",tl=12,$x={JSON:1313821514,BIN:5130562},tm=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,tl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-tl,r=new DataView(e,tl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===$x.JSON){let l=new Uint8Array(e,tl+a,o);this.content=n.decode(l)}else if(c===$x.BIN){let l=tl+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=am[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=am[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=vo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(d)},o,l,Gn,f)})})}},im=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sm=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Wu=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,x=p-l,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+u;for(let y=0;y!==o;y++){let w=a[x+y+o],M=a[x+y+c]*h,b=a[p+y+o],E=a[p+y]*h;r[y]=_*w+v*M+g*b+m*E}return r}},ME=new Jt,rm=class extends Wu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ME.fromArray(r).normalize().toArray(r),r}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jx={9728:Gt,9729:on,9984:po,9985:Yh,9986:Gc,9987:yi},Kx={33071:gi,33648:qa,10497:Ki},Np={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},am={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SE={CUBICSPLINE:void 0,LINEAR:Wr,STEP:Vr},Fp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:es})),i.DefaultMaterial}function ca(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function EE(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function TE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AE(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Op(t.attributes):e=i.indices+":"+Op(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Op(i.targets[n]);return e}function Op(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function om(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function RE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CE=new $e,cm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Lc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Oc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new co(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ca(r,o,s),rs(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ns.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Np[s.type],o=vo[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new an(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Np[s.type],l=vo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(_);v||(x=new l(o,m*d,s.count*d/h),v=new $r(x,d/h),t.cache.add(_,v)),g=new tr(v,c,f%d/h,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),g=new an(x,c,p);if(s.sparse!==void 0){let m=Np.SCALAR,_=vo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new _(a[1],v,s.sparse.count*m),M=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new an(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,E=w.length;b<E;b++){let L=w[b];if(g.setX(L,M[b*c]),c>=2&&g.setY(L,M[b*c+1]),c>=3&&g.setZ(L,M[b*c+2]),c>=4&&g.setW(L,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=jx[f.magFilter]||on,h.minFilter=jx[f.minFilter]||yi,h.wrapS=Kx[f.wrapS]||Ki,h.wrapT=Kx[f.wrapT]||Ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==on,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new mn(g);m.needsUpdate=!0,d(m)}),t.load(Ns.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),rs(f,a),f.userData.mimeType=a.mimeType||RE(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new so,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new io,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Gn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);let h=r.alphaMode||Fp.OPAQUE;if(h===Fp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fp.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==zt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==zt){let u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],Gn)}return r.emissiveTexture!==void 0&&a!==zt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&ca(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Yx(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=AE(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Yx(new At,l,t),l.mode===Mi.TRIANGLE_STRIP?f=f.then(d=>Dp(d,Kc)):l.mode===Mi.TRIANGLE_FAN&&(f=f.then(d=>Dp(d,go))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?wE(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,_=l[d];if(g.mode===Mi.TRIANGLES||g.mode===Mi.TRIANGLE_STRIP||g.mode===Mi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&y?new ir(x,_):new Le(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Mi.LINES)m=new pc(x,_);else if(g.mode===Mi.LINE_STRIP)m=new Kr(x,_);else if(g.mode===Mi.LINE_LOOP)m=new mc(x,_);else if(g.mode===Mi.POINTS)m=new gc(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&TE(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),rs(m,r),g.extensions&&ca(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ca(s,u[0],r),u[0];let f=new It;r.extensions&&ca(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(ei.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ta(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,y=f.length;v<y;v++){let w=f[v],M=d[v],b=p[v],E=x[v],L=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,M,b,E,L);if(C)for(let N=0;N<C.length;N++)m.push(C[N])}let _=new Pc(r,void 0,m);return rs(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,CE)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new no:l.length>1?h=new It:l.length===1?h=l[0]:h=new Tt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),rs(h,r),r.extensions&&ca(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),rs(r,n),n.extensions&&ca(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(qx(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Dn||f instanceof mn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}hr[r.path]===hr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(hr[r.path]){case hr.weights:h=Ps;break;case hr.rotation:h=Ls;break;case hr.translation:case hr.scale:h=or;break;default:n.itemSize===1?h=Ps:h=or;break}let u=s.interpolation!==void 0?SE[s.interpolation]:Wr,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new h(c[d]+"."+hr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=om(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ls?rm:Wu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function IE(i,e,t){let n=e.attributes,s=new oi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=om(vo[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=om(vo[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Kn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Yx(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=am[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),rs(i,e),IE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?EE(i,e.targets,t):i})}var Zx=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),v=0;v<m.length;++v){var y=m.charCodeAt(v);_[v]=y>96?y-97:y>64?y-39:y+4}for(var w=0,v=0;v<m.length;++v)_[w++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,w)}function c(m,_,v,y,w,M,b){var E=m.exports.sbrk,L=y+3&-4,C=E(L*w),N=E(M.length),U=new Uint8Array(m.exports.memory.buffer);U.set(M,N);var O=_(C,y,w,N,M.length);if(O==0&&b&&b(C,L,w),v.set(U.subarray(C,C+y*w)),E(C-E(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(v){var y=v.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(v),w=u.length;w<m;++w)u[w]=d(y);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function x(m,_,v,y,w){for(var M=u[0],b=1;b<u.length;++b)u[b].pending<M.pending&&(M=u[b]);return new Promise(function(E,L){var C=new Uint8Array(v),N=++f;M.pending+=m,M.requests[N]={resolve:E,reject:L},M.object.postMessage({id:N,count:m,size:_,source:C,mode:y,filter:w},[C.buffer])})}function g(m){var _=m.data;self.ready.then(function(v){if(!_.id)return self.close();try{var y=new Uint8Array(_.count*_.size);c(v,v.exports[_.mode],y,_.count,_.size,_.source,v.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,v,y,w){c(r,r.exports.meshopt_decodeVertexBuffer,m,_,v,y,r.exports[l[w]])},decodeIndexBuffer:function(m,_,v,y){c(r,r.exports.meshopt_decodeIndexBuffer,m,_,v,y)},decodeIndexSequence:function(m,_,v,y){c(r,r.exports.meshopt_decodeIndexSequence,m,_,v,y)},decodeGltfBuffer:function(m,_,v,y,w,M){c(r,r.exports[h[w]],m,_,v,y,r.exports[l[M]])},decodeGltfBufferAsync:function(m,_,v,y,w){return u.length>0?x(m,_,v,h[y],l[w]):a.then(function(){var M=new Uint8Array(m*_);return c(r,r.exports[h[y]],M,m,_,v,r.exports[l[w]]),M})}}})();var qu=class extends Xr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ft;e.deleteAttribute("uv");let t=new Rt({side:gn}),n=new Rt,s=new ea(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Le(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new nn(e,n,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Le(e,Mo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Le(e,Mo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Le(e,Mo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Le(e,Mo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Le(e,Mo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Le(e,Mo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Mo(i){return new Cc({color:0,emissive:16777215,emissiveIntensity:i})}var ue=(i,e="",t="",n={})=>Object.assign(document.createElement(i),{className:e,textContent:t,...n}),ze=(i,e,t="",n)=>{let s=ue("button",`card ${t}`,i,{type:"button",onclick:()=>e(s)});return n&&s.setAttribute("aria-label",n),s},So=i=>Number(String(i).replace(/[^\d.\-−]/g,"").replace("\u2212","-"));function PE({options:i},{before:e,after:t},n){let s=ue("input","card","",{inputMode:"none",autocomplete:"off",maxLength:12});s.setAttribute("aria-label",`Your answer${t?` in ${t}`:""}`);let r=ze("Check",()=>{let h=So(s.value);if(!/\d/.test(s.value)||Number.isNaN(h))return s.focus();n(i.findIndex(u=>So(u)===h),`${e}${s.value}${t?` ${t}`:""}`)},"go");s.oninput=()=>{s.value=s.value.replace(/[^\d.,\-− ]/g,"")},s.onkeydown=h=>{h.key==="Enter"&&r.click()};let a=h=>()=>{s.value.length<12&&(s.value+=h)},o=h=>i.some(u=>u.includes(h)),c=ue("div","typed");c.append(ue("span","",e),s,ue("span","",t));let l=ue("div","keys");return l.append(...[1,2,3,4,5,6,7,8,9].map(h=>ze(h,a(h))),o("\u2212")||o("-")?ze("\u2212",a("\u2212"),"","minus"):o(".")?ze(".",a("."),"","point"):ue("span"),ze(0,a(0)),ze("\u232B",()=>{s.value=s.value.slice(0,-1)},"","Delete the last one")),(o("\u2212")||o("-"))&&o(".")&&l.append(ze(".",a("."),"","point")),{nodes:[c,l,r],first:s,clear:()=>{s.value=""}}}function Xu({options:i},{kind:e,items:t},n){let s=e==="spell",r=e==="events",a=s?"":e==="words"?" ":", ",o=m=>(e==="words"?m.replace(".",""):m).toLowerCase(),c=m=>r?"ABCD"[t.indexOf(m.textContent)]:m.textContent,l=ue("div",`slots ${r?"tall":""}`),h=ue("div",`slots bank ${r?"tall":""}`);l.setAttribute("role","status");let u=[],f=[...t].sort(()=>Math.random()-.5).map(m=>ze(m,_=>{u.push(_),x()},s?"letter":""));h.append(...f);let d=ze("Undo",()=>{u.pop(),x()}),p=ze("Check",()=>{let m=u.map(c).join(a);n(i.findIndex(_=>o(_)===o(m)),r?"that order":m)},"go"),x=()=>{l.replaceChildren(...u.map(m=>ue("b","",m.textContent))),l.setAttribute("aria-label",u.length?`So far: ${u.map(m=>m.textContent).join(" ")}`:"Nothing yet"),f.forEach(m=>{m.disabled=u.includes(m)}),d.disabled=!u.length,p.disabled=s?u.length<2:e==="words"?u.length<3:u.length<f.length};x();let g=ue("div","pair");return g.append(d,p),{nodes:[l,h,g],first:f[0],clear:()=>{u=[],x()},key:m=>{if(m.key==="Backspace")return d.click();s&&m.key.length===1&&f.find(_=>!_.disabled&&_.textContent.toLowerCase()===m.key.toLowerCase())?.click()}}}function LE({options:i},{left:e,items:t},n){let s=ue("div","match"),r=null,a=[],o=d=>a.find(p=>p.includes(d)),c=d=>{a=a.filter(p=>!p.includes(d)),r&&r!==d&&l.includes(r)!==l.includes(d)?(a.push(l.includes(d)?[d,r]:[r,d]),r=null):r=r===d?null:d,f()},l=e.map(d=>ze(d,c)),h=t.map(d=>ze(d,c));l.forEach((d,p)=>s.append(d,h[p]));let u=ze("Check",()=>{let d=l.map(p=>`${p.textContent} \u2013 ${o(p)[1].textContent}`).join(", ");n(i.indexOf(d),d)},"go"),f=()=>{for(let d of[...l,...h]){let p=o(d),x=p&&l.indexOf(p[0])+1;d.dataset.pair=x??"",d.classList.toggle("on",d===r),d.setAttribute("aria-pressed",d===r),d.setAttribute("aria-label",p?`${d.textContent}, matched with ${p[p[0]===d?1:0].textContent}`:d.textContent)}u.disabled=a.length<e.length};return f(),{nodes:[s,u],first:l[0],clear:()=>{a=[],r=null,f()}}}var DE={",":"Comma",".":"Full stop","?":"Question mark","!":"Exclamation mark",";":"Semicolon",":":"Colon"},Qx=i=>i.replace(/, and /g," and ").replace(/; (\w)/g,(e,t)=>`. ${t.toUpperCase()}`);function NE({options:i},{start:e,marks:t,speech:n,capital:s,apostrophe:r},a){let o,c,l=()=>{o=e.split(" ").map(v=>{let[,y,w,M,b]=/^("?)(.*?)([,.;:!?]?)("?)$/.exec(v);return{open:!!y,core:w.replace("'",""),apos:w.indexOf("'"),mark:M,close:!!b}}),c=o.length>1?-1:0},h=v=>`${v.open?'"':""}${v.apos<0?v.core:`${v.core.slice(0,v.apos)}'${v.core.slice(v.apos)}`}${v.mark}${v.close?'"':""}`,u=ue("div","sentence"),f=ue("div","slots bank");u.setAttribute("role","status");let d=(v,y,w,M)=>{let b=ze(v,()=>{M(o[c]),_()},"",y);return Object.assign(b,{on:w})},p=v=>v!==v.toLowerCase(),x=[...s?[d("Aa","Capital letter",v=>p(v.core[0]),v=>{v.core=(p(v.core[0])?v.core[0].toLowerCase():v.core[0].toUpperCase())+v.core.slice(1)})]:[],...t.map(v=>d(v,DE[v],y=>y.mark===v,y=>{y.mark=y.mark===v?"":v})),...n?[d("\u201C\u2026","Speech mark before",v=>v.open,v=>{v.open=!v.open}),d("\u2026\u201D","Speech mark after",v=>v.close,v=>{v.close=!v.close})]:[],...r?[d("\u2019","Move the apostrophe",v=>v.apos>=0,v=>{let y=v.core.length,w=[-1,y-2,y-1,y].filter(M=>M>0||M===-1);v.apos=w[(w.indexOf(v.apos)+1)%w.length]})]:[]];f.append(...x);let g=ze("Check",()=>{let v=o.map(h).join(" ");a(i.findIndex(y=>Qx(y)===Qx(v)),v)},"go"),m=[],_=()=>{m.forEach((v,y)=>{v.textContent=h(o[y]),v.classList.toggle("on",y===c),v.setAttribute("aria-pressed",y===c)}),x.forEach(v=>{v.disabled=c<0,v.classList.toggle("on",c>=0&&v.on(o[c])),v.setAttribute("aria-pressed",c>=0&&v.on(o[c]))})};return l(),m=o.map((v,y)=>ze("",()=>{c=y,_()},"word")),m.forEach(v=>u.append(v," ")),_(),{nodes:[u,f,g],first:m[0],clear:()=>{l(),_()}}}function FE({question:i,options:e},{any:t},n){let s=ue("div","sentence"),r=e.map(a=>a.toLowerCase());for(let a of i.split(`
`).at(-1).split(/([A-Za-z'’-]+)/)){let o=r.indexOf(a.toLowerCase());if(!/[A-Za-z]/.test(a)||o<0&&!t){s.append(a);continue}o>=0&&(r[o]=null),s.append(ze(a,c=>{c.disabled=!0,c.classList.add("no"),n(o,a)},"word"))}return{nodes:[s],first:s.querySelector("button")}}function OE({correct:i},{sentences:e,right:t},n){let s=ue("div","passage"),r=-1,a=e.map((l,h)=>{let u=ue("span","",h===e.length-1?l.trim():l,{tabIndex:0,onclick:()=>c(h)});return u.setAttribute("role","button"),u.onkeydown=f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),c(h))},s.append(u,l.endsWith(`
`)?"":" "),u}),o=ze("Check",()=>n(t.includes(r)?i:-1,"that one"),"go"),c=l=>{r=l,a.forEach((h,u)=>{h.classList.toggle("on",u===l),h.setAttribute("aria-pressed",u===l)}),o.disabled=l<0};return c(-1),{nodes:[s,o],first:a[0],clear:()=>{a[r].classList.add("no"),c(-1)}}}function UE({options:i},{half:e,step:t},n){let s=12,r=0,a=!1,o="",c=ue("div","face");c.innerHTML=`<svg viewBox="-50 -50 100 100" role="img"><circle r="47" fill="#fff" stroke="#2b1c50" stroke-width="4"/>${Array.from({length:60},(M,b)=>`<line y1="-44" y2="${b%5?-42:-39}" stroke="#2b1c50" stroke-width="${b%5?.6:1.6}" transform="rotate(${b*6})"/>`).join("")}${Array.from({length:12},(M,b)=>`<text x="${Math.sin((b+1)*Math.PI/6)*32}" y="${-Math.cos((b+1)*Math.PI/6)*32+3.4}" text-anchor="middle" font-size="10" fill="#2b1c50">${b+1}</text>`).join("")}<line class="h" y2="-19" stroke="#2b1c50" stroke-width="5" stroke-linecap="round"/><line class="m" y2="-36" stroke="#e8413c" stroke-width="3" stroke-linecap="round"/><circle r="3.4" fill="#2b1c50"/></svg>`;let l=c.firstChild,h=ue("output","time"),u=()=>`${s}:${String(r).padStart(2,"0")}${e?a?" pm":" am":""}`,f=(M,b,E,L,C)=>{let N=ue("input","","",{type:"range",min:b,max:E,step:L,oninput:()=>{C(+N.value),_()}}),U=ue("label","",M);return U.append(N),[U,N]},[d,p]=f("Hour",1,12,1,M=>{s=M}),[x,g]=f("Minutes",0,60-t,t,M=>{r=M}),m=ze("",()=>{a=!a,_()}),_=()=>{l.querySelector(".h").setAttribute("transform",`rotate(${s*30+r/2})`),l.querySelector(".m").setAttribute("transform",`rotate(${r*6})`),p.value=s,g.value=r,h.textContent=u(),l.setAttribute("aria-label",`A clock showing ${u()}`),m.textContent=a?"Change to am":"Change to pm"},v=M=>{let b=l.getBoundingClientRect(),E=M.clientX-b.left-b.width/2,L=M.clientY-b.top-b.height/2,C=(Math.atan2(E,-L)/Math.PI*180+360)%360;o||(o=Math.hypot(E,L)<b.width*.24?"h":"m"),o==="h"?s=Math.round((C-r/2+360)%360/30)||12:r=Math.round(C/6/t)*t%60,s>12&&(s-=12),_()};l.onpointerdown=M=>{l.setPointerCapture(M.pointerId),o="",v(M)},l.onpointermove=M=>{l.hasPointerCapture(M.pointerId)&&v(M)},_();let y=ue("div","side");y.append(h,...e?[m]:[],d,x);let w=ue("div","clock");return w.append(c,y),{nodes:[w,ze("Check",()=>n(i.indexOf(u()),u()),"go")],first:p}}function kE({options:i},{from:e,to:t,steps:n,at:s,right:r},a){let o=ue("div","numline"),c=p=>24+p/n*312,l=0;o.innerHTML=`<svg viewBox="0 0 360 112" tabindex="0" role="slider" aria-label="Number line from ${e} to ${t}" aria-valuemin="0" aria-valuemax="${n}"><line x1="24" x2="336" y1="66" y2="66" stroke="#2b1c50" stroke-width="5" stroke-linecap="round"/>${Array.from({length:n+1},(p,x)=>`<line x1="${c(x)}" x2="${c(x)}" y1="${x%n?57:50}" y2="${x%n?75:82}" stroke="#2b1c50" stroke-width="${x%n?3:5}" stroke-linecap="round"/>`).join("")}<text x="${e.length>3?4:24}" y="104" text-anchor="${e.length>3?"start":"middle"}">${e}</text><text x="${t.length>3?356:336}" y="104" text-anchor="${t.length>3?"end":"middle"}">${t}</text><path class="pin" d="M0 -5 L-13 -25 A15.5 15.5 0 1 1 13 -25 Z" fill="#ff6b9d" stroke="#2b1c50" stroke-width="3.5" stroke-linejoin="round"/></svg>`;let h=o.firstChild,u=p=>{l=Math.min(n,Math.max(0,p)),h.querySelector(".pin").setAttribute("transform",`translate(${c(l)} 58)`),h.setAttribute("aria-valuenow",l),h.setAttribute("aria-valuetext",`${l} of ${n} steps after ${e}`)},f=p=>{let x=h.getBoundingClientRect();u(Math.round(((p.clientX-x.left)/x.width*360-24)/312*n))};h.onpointerdown=p=>{h.setPointerCapture(p.pointerId),f(p)},h.onpointermove=p=>{h.hasPointerCapture(p.pointerId)&&f(p)},h.onkeydown=p=>{let x={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,Home:-n,End:n}[p.key];x&&(p.preventDefault(),u(l+x))},u(0);let d=ue("div","nudge");return d.append(ze("\u25C0",()=>u(l-1),"","One step back"),ze("\u25B6",()=>u(l+1),"","One step on")),{nodes:[o,d,ze("Check",()=>a(l===s?i.indexOf(r):-1,"that spot"),"go")],first:h}}function lm({title:i,rows:e,key:t},n){let s=ue("div","graph"),r=Math.max(...e.map(a=>+a[1]||0));return s.append(ue("div","gtitle",i),...e.map(([a,o])=>{let c=n?ze("",u=>n(a,u),"row",`${a}: ${o}`):ue("div","row"),l=ue("span",typeof o=="number"?"mark":"signs",typeof o=="number"?"":o);typeof o=="number"&&(l.style.width=`${o/r*100}%`);let h=ue("span","track");return h.append(l,typeof o=="number"?ue("span","n",o):""),c.append(ue("span","label",a),h),c}),t?ue("div","gkey",t):""),s}function BE({options:i},{chart:e},t){let n=lm(e,(s,r)=>{r.disabled=!0,r.classList.add("no"),t(i.indexOf(s),s)});return{nodes:[n],first:n.querySelector("button")}}function zE({options:i},{at:e},t){let n=ue("div","squares"),s=[],r="",a=c=>{r=c;for(let l of s)l.classList.toggle("on",l.name===c),l.setAttribute("aria-pressed",l.name===c);o.disabled=!c};for(let c=7;c;c--){n.append(ue("span","",c));for(let l of"ABCDEF"){let h=l+c,u=ze(h===e?"\u2605":"",()=>a(h),"sq",h===e?`${h}, you are here`:h);u.name=h,u.tabIndex=h===e?0:-1,s.push(u),n.append(u)}}n.append(ue("span"),...[..."ABCDEF"].map(c=>ue("span","",c))),n.onkeydown=c=>{let l={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[c.key],h=s.indexOf(document.activeElement),u=h+l;!l||h<0||(c.preventDefault(),s[u]&&(Math.abs(l)>1||Math.floor(u/6)===Math.floor(h/6))&&(s[h].tabIndex=-1,s[u].tabIndex=0,s[u].focus()))};let o=ze("Check",()=>t(i.indexOf(r),r),"go");return a(""),{nodes:[n,o],first:s.find(c=>c.name===e),clear:()=>a("")}}var eb=["north","east","south","west"];function HE({options:i},{from:e},t){let n=ue("div","compass"),s=eb.indexOf(e),r=s;n.innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="#eaf4ff" stroke="#2b1c50" stroke-width="5"/>${["N","E","S","W"].map((f,d)=>`<text x="${100+[0,76,0,-76][d]}" y="${101+[-76,0,76,0][d]}" text-anchor="middle" dominant-baseline="central">${f}</text>`).join("")}<g class="arrow"><path d="M100 42L128 92H111V146H89V92H72Z" fill="#ffd23f" stroke="#2b1c50" stroke-width="4" stroke-linejoin="round"/></g></svg>`;let a=ue("output","time"),o=n.querySelector(".arrow"),c=()=>eb[(r%4+4)%4],l=f=>{r=f,o.style.transform=`rotate(${r*90}deg)`,a.textContent=`Facing ${c()}`},h=ue("div","nudge");h.append(ze("\u21BA Left",()=>l(r-1),"","Quarter turn left, anticlockwise"),ze("Right \u21BB",()=>l(r+1),"","Quarter turn right, clockwise"));let u=ze("Check",()=>t(i.indexOf(c()),c()),"go");return l(s),{nodes:[n,a,h,u],first:h.lastChild,clear:()=>l(s),key:f=>{let d={ArrowLeft:-1,ArrowRight:1}[f.key];d&&(f.preventDefault(),l(r+d))}}}var GE=[[5,"5c"],[10,"10c"],[20,"20c"],[50,"50c"],[100,"$1"],[200,"$2"],[500,"$5"],[1e3,"$10"],[2e3,"$20"]];function VE({options:i},e,t){let n=[],s=()=>n.reduce((d,[p])=>d+p,0),r=d=>`$${Math.floor(d/100)}.${String(d%100).padStart(2,"0")}`,a=([d,p],x,g)=>ze(p,x,`money ${d>=500?"note":d>=100?"gold":""} c${d}`,g),o=ue("div","slots"),c=ue("output","time"),l=()=>{o.replaceChildren(...n.map((d,p)=>a(d,()=>{n.splice(p,1),l()},`Take back ${d[1]}`))),c.textContent=r(s()),u.disabled=!n.length},h=ue("div","slots bank");h.append(...GE.map(d=>a(d,()=>{n.length<24&&(n.push(d),n.sort((p,x)=>x[0]-p[0]),l())},`Add ${d[1]}`)));let u=ze("Check",()=>t(i.findIndex(d=>Math.round(So(d)*100)===s()),r(s())),"go");l();let f=ue("div","counted");return f.append(o,c),{nodes:[f,h,u],first:h.firstChild,clear:()=>{n=[],l()}}}var WE=[[1e3,"thousand"],[100,"hundred"],[10,"ten"],[1,"one"]];function qE({options:i},{most:e},t){let n=WE.filter(([d])=>d<=e),s={},r=()=>n.reduce((d,[p])=>d+p*s[p],0),a=ue("div","base"),o=ue("output","time"),c=n.map(([d,p])=>{let x=ue("div","column"),g=ue("div",`stack b${d}`),m=ue("div","nudge"),_=ue("span","count"),v=ze("\u2212",()=>l(d,-1),"",`Take away one ${p}`),y=ze("+",()=>l(d,1),"",`Add one ${p}`);return m.append(y,v),x.append(g,_,m),{n:d,name:p,column:x,stack:g,count:_,less:v,more:y}}),l=(d,p)=>{s[d]=Math.min(12,Math.max(0,s[d]+p)),h()},h=()=>{for(let{n:d,name:p,stack:x,count:g,less:m,more:_}of c)x.replaceChildren(...Array.from({length:s[d]},()=>ue("i"))),g.textContent=`${s[d]} ${p}${s[d]===1?"":"s"}`,m.disabled=!s[d],_.disabled=s[d]===12;o.textContent=r(),f.disabled=!r()},u=()=>{for(let[d]of n)s[d]=0;h()},f=ze("Check",()=>t(i.findIndex(d=>So(d)===r()),String(r())),"go");return a.append(...c.map(d=>d.column)),u(),{nodes:[a,o,f],first:c[0].more,clear:u}}function XE({options:i},{total:e,each:t,row:n},s){let r=0,a=ue("div","array","",{role:"img"}),o=ue("output","time"),c=d=>{r=Math.min(12,Math.max(0,d)),a.replaceChildren(...Array.from({length:r},()=>{let p=ue("div");return p.append(...Array.from({length:t},()=>ue("i"))),p})),a.setAttribute("aria-label",`${r} rows of ${t}`),o.textContent=r?`${r} row${r===1?"":"s"} of ${t} make${r===1?"s":""} ${r*t}`:"No rows yet",l.disabled=u.disabled=!r,h.disabled=r===12},l=ze("\u2212 Row",()=>c(r-1),"","Take a row away"),h=ze("+ Row",()=>c(r+1),"","Add a row"),u=ze("Check",()=>s(i.findIndex(d=>So(d)===r),String(r)),"go"),f=ue("div","nudge");return f.append(l,h),c(0),{how:`${n}. Add rows until you reach ${e}`,nodes:[a,o,f,u],first:h,clear:()=>c(0)}}var $E=[1,5,10,50,100];function jE({options:i},{left:e,right:t},n){let s=[],r=()=>s.reduce((p,x)=>p+x,0),a=ue("div","scales");a.innerHTML=`<svg viewBox="0 0 360 142" aria-hidden="true"><path d="M180 38 L160 136 H200 Z" fill="#b98a5a" stroke="#2b1c50" stroke-width="3.5" stroke-linejoin="round"/><g class="beam"><line x1="60" x2="300" y1="38" y2="38" stroke="#2b1c50" stroke-width="7" stroke-linecap="round"/>${[[75,`${e} + ?`],[285,t]].map(([p,x])=>`<g class="pan"><path d="M${p} 38 L${p-40} 100 H${p+40} Z" fill="none" stroke="#2b1c50" stroke-width="2.5"/><rect x="${p-38}" y="62" width="76" height="36" rx="9" fill="#ffd23f" stroke="#2b1c50" stroke-width="3.5"/><text x="${p}" y="87" text-anchor="middle">${x}</text><path d="M${p-52} 100 H${p+52} Q${p+42} 118 ${p} 118 Q${p-42} 118 ${p-52} 100 Z" fill="#8fd3ff" stroke="#2b1c50" stroke-width="3.5"/></g>`).join("")}</g><circle cx="180" cy="38" r="9" fill="#ff6b9d" stroke="#2b1c50" stroke-width="3.5"/></svg>`;let o=p=>a.style.setProperty("--lean",`${Math.sign(p)*Math.min(11,4+Math.abs(p)*.7)}deg`),c=ue("output","time"),l=(p,x,g)=>ze(String(p),x,`weight w${p}`,g),h=()=>{c.textContent=s.length?`${s.length>1?`${s.join(" + ")} = `:""}${r()}`:"No weights yet",d.disabled=f.disabled=!s.length,o(0)},u=ue("div","slots bank");u.append(...$E.filter(p=>p===1||p<=t).map(p=>l(p,()=>{s.length<20&&(s.push(p),h())},`Add ${p}`)));let f=ze("Take the last one off",()=>{s.pop(),h()}),d=ze("Check",()=>{let p=t-e-r();o(p),n(i.findIndex(x=>So(x)===r()),String(r())),p&&(c.textContent=p>0?`${r()} is too light`:`${r()} is too heavy`)},"go");return h(),{nodes:[a,c,u,f,d],first:u.firstChild}}var KE={blocks:"Build the number with blocks",scales:"Add weights to the left so both sides will balance",type:"Type your answer",spell:"Build the word",order:"Tap them in order",events:"Tap what comes first, then what comes next",words:"Tap words to build the sentence. Some do not belong",match:"Tap a word, then its partner",fix:"Tap a word, then a mark to add it or take it away",tap:"Tap the word",evidence:"Tap the sentence that tells you",clock:"Set the clock",coins:"Count out the money",line:"Slide the marker to the right spot",bars:"Tap it on the graph",grid:"Tap the square where you end up. The star is your start",turn:"Turn the arrow, then check"},YE={blocks:qE,array:XE,scales:jE,type:PE,spell:Xu,order:Xu,events:Xu,words:Xu,match:LE,fix:NE,tap:FE,evidence:OE,clock:UE,coins:VE,line:kE,bars:BE,grid:zE,turn:HE};function tb(i,e){let t=YE[i.way?.kind]?.(i,i.way,e);return t&&{how:KE[i.way.kind],...t}}var li=i=>[i*37,0,i%2?-12:0],dr=()=>[-4.4,3.6],fr=()=>[7,3.8],ks=i=>i==="story-springs"?[-6,0]:[0,3],nl=()=>[-7.6,4.6],Us=i=>i==="adventure-arena"?null:[4.6,7.6],la=i=>i==="adventure-arena"?null:[-3.6,7.8],dm={"word-woods":[[0,0,1.05],[1.15,1.2,.42],[1.2,-1.15,.22]],"number-nebula":[[-.4,.55,1],[.35,-1.2,.5],[1.45,1.03,.5]],"math-facts":[[-.45,-1.1,.4],[-.45,-.4,.4],[-.45,.4,.4],[-.45,1.1,.4],[1,-1.15,.34],[1.35,-.35,.34],[1.05,.6,.34],[.95,1.35,.34]],"story-springs":[[-.7,-.9,.9],[-.7,.9,.9],[.85,0,1,!0],[.75,1.65,.2]],"science-explorers":[[-.45,.75,1.12],[.35,-1.05,.8]],"creative-corner":[[-.65,-.9,.4],[-.65,-.2,.4],[-.65,.5,.4],[-.1,1.4,.5]],"puzzle-peaks":[[-.5,0,1.3],[-.2,-1.1,.8],[-.2,1.1,.8],[.85,-.62,.4],[.85,0,.4],[.85,.62,.4]],"adventure-arena":[[0,0,.75],[1.2,-1.15,.42],[1.2,1.15,.42],...Array.from({length:14},(i,e)=>(2*e+1)*Math.PI/14).filter(i=>Math.cos(i)<=.72).map(i=>[Math.cos(i)*1.75,Math.sin(i)*1.75,.17])]},$u=Object.keys(dm),ur=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]);function il(i){let e=$u.indexOf(i),[t,,n]=li(e);return[e-1,e+1].filter(s=>$u[s]).map(s=>{let[r,,a]=li(s),o=Math.hypot(r-t,a-n);return[(r-t)/o*11.49,(a-n)/o*11.49]})}function JE(i){let e=[dr(i),fr(i),ks(i),nl(i),Us(i),la(i)].filter(Boolean),t=il(i),n=[];for(let s=0;s<300&&n.length<15;s++){let r=s*2.39996,a=7.2+s*5%9*.45,o=Math.cos(r)*a,c=Math.sin(r)*a,l=c>-1,h=[o,c];c>-1&&(c<6||n.filter(u=>u.low).length>4)||Math.abs(o)<5&&c<-5||t.some(u=>ur(h,u)<4||ur(h,[u[0]*.7,u[1]*.7])<3)||e.some(u=>ur(h,u)<2.6)||i==="story-springs"&&c>0&&Math.abs(o)<3||n.some(u=>ur(h,[u.x,u.z])<2.7)||dm[i].some(([u,f,d])=>ur(h,[f*3,(u-1)*3])<d*3+2)||n.push({x:o,z:c,low:l})}return n}var nb=Object.fromEntries($u.map(i=>[i,JE(i)])),ib=i=>nb[i],sl=Object.fromEntries($u.map(i=>[i,[...dm[i].map(([e,t,n,s])=>[t*3,(e-1)*3,n*3,s]),...nb[i].map(({x:e,z:t,low:n})=>[e,t,n?.75:.6,n]),[...nl(i),1.4,!1],...Us(i)?[[...Us(i),1.5,!0],[...la(i),1.05,!0]]:[]]])),rl=[-38,0,-10],pr=[0,-6.4],mr=[4.6,-3.4],gr=[[-3.8,3],[3.8,3],[-7.6,1.6],[7.6,1.6],[-6.2,6],[6.2,6],[-2.2,8],[2.2,8],[-8.6,-2.8],[8.6,-2.8]];function sb(i){sl.home=[[...pr,2.7,!1],[...mr,1.25,!0],...gr.flatMap((e,t)=>i[t]&&i[t]!=="home_stones"?[[...e,1.05,!0]]:[])]}var ki=(i,e,t,n=.45)=>Math.hypot(e,t)<=11.64&&sl[i].every(([s,r,a])=>Math.hypot(e-s,t-r)>=a+n),ju=.3,rb=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function fm(i,e,t){let n=d=>Math.round(d/ju),s=d=>d*ju,r=[n(e[0]),n(e[1])],a=new Map([[r.join(),null]]),o=[r],c=r,l=1/0;for(let d=0;d<o.length;d++){let p=o[d],x=Math.hypot(s(p[0])-t[0],s(p[1])-t[1]);x<l&&(l=x,c=p);for(let[g,m]of rb){let _=[p[0]+g,p[1]+m],v=_.join();!a.has(v)&&ki(i,s(_[0]),s(_[1]))&&(a.set(v,p),o.push(_))}}let h=[];for(let d=c;d;d=a.get(d.join()))h.unshift([s(d[0]),s(d[1])]);ki(i,...t)&&h.push(t),h[0]=e;let u=(d,p)=>{let x=Math.ceil(Math.hypot(p[0]-d[0],p[1]-d[1])/.15);for(let g=1;g<x;g++)if(!ki(i,d[0]+(p[0]-d[0])*g/x,d[1]+(p[1]-d[1])*g/x))return!1;return!0},f=[];for(let d=0;d<h.length-1;){let p=h.length-1;for(;p>d+1&&!u(h[d],h[p]);)p--;f.push(h[p]),d=p}return f}var hm={};function ab(i){if(hm[i])return hm[i];let e=r=>r*ju,t=dr(i).map(r=>Math.round(r/ju)),n=new Set([t.join()]),s=[t];for(let r of s)for(let[a,o]of rb){let c=[r[0]+a,r[1]+o],l=c.join();!n.has(l)&&ki(i,e(c[0]),e(c[1]))&&(n.add(l),s.push(c))}return hm[i]=s.filter(([r,a])=>r%2===0&&a%2===0).map(r=>r.map(e)).filter(([r,a])=>Math.hypot(r,a)<11.64-.8&&ki(i,r,a,.7))}function Ku(i,e,t){let n=[],s=ab(i).filter(r=>(r[1]>-4||Math.abs(r[0])>5)&&t.every(a=>ur(a,r)>1.8));for(;n.length<e&&s.length;){let r=a=>Math.min(...[...t,...n].map(o=>ur(a,o)));n.push(s.reduce((a,o)=>r(o)>r(a)?o:a))}return n}var Yu=i=>[dr(i),fr(i),ks(i),nl(i),pm(i),...il(i)],pm=i=>ab(i).filter(e=>Math.abs(e[0])>6&&il(i).every(t=>ur(t,e)>4)).reduce((e,t)=>t[1]<e[1]?t:e),Ju=i=>{let e={};return(t,n)=>{var s;return e[s=`${t} ${n}`]??(e[s]=i(t,n))}},al=Ju(i=>Ku(i,5,Yu(i))),ol=Ju((i,e)=>i==="word-woods"?[[3.6,4.4],[-8.4,.6],[8.2,.4]]:Ku(i,e,[...Yu(i),...al(i)])),ob=Ju(i=>Ku(i,3,[...Yu(i),...al(i),...ol(i,2),mm(i)])),mm=Ju(i=>Ku(i,1,[...Yu(i),...al(i),...ol(i,2),...Us(i)?[Us(i)]:[]])[0]),um=4.4;function cb(i,e){let[t,n]=fr(i),s=ol(i,e);for(let r=0;r<16;r++){let a=Math.ceil(r/2)*.2*(r%2?1:-1),o=t-Math.cos(a)*um,c=n+Math.sin(a)*um;if(ki(i,o,c,.45+.1)&&s.every(l=>Math.hypot(l[0]-o,l[1]-c)>1.5))return{x:o,z:c,yaw:a}}return{x:t-um,z:n,yaw:0}}var Zu={"word-woods":[["Lottie","fox","bow","#ff6b9d",["I read to the trees. They are very good listeners.","What do you call a sleepy word? A yawn-oun!",'My favourite word is "wombat". Say it slowly. Wommm-bat.']],["Freya","deer","star","#8b5cf6",["I am making a map of every flower on this island. I am up to forty-one.","Why did the letter A go to the beach? It wanted to C!","Race you to the big door! Ready, set, GO!"]],["Rosa","cat","crown","#ffb300",["I am queen of this tree stump. You may be a knight.","What does a cat read at bedtime? A furry tale!","If you get stuck, take a big breath and have another look. It works for me."]]],"number-nebula":[["Flynn","dragon","headphones","#2e9e6b",["I counted the stars last night. I got to 312, then I sneezed.","Why was six scared of seven? Because seven ate nine!","One day I will fly to that planet. I will bring you back a ring."]]],"math-facts":[["Addie","penguin","bow","#4dabff",["My name starts with ADD. I was born for this island!","Two penguins plus two penguins is one very good party.","I practise my times tables while I slide. Three, six, nine, wheee!"]]],"story-springs":[["Mabel","otter","explorer_hat","#e8590c",["I float on my back and make up stories about the clouds.","Once upon a time there was an otter who found a friend. That is you!",'What did the river say to the storyteller? "I love how you make things flow."']]],"science-explorers":[["Livvy","panda","glasses","#12a4b8",["I am testing which rock rolls best. Science is mostly rolling things.","A wombat does poos shaped like cubes. That is a real fact!","Good scientists get things wrong a lot. Then they get them right."]]],"creative-corner":[["Poppy","rabbit","star","#f03e3e",["I painted the sky once. I ran out of blue, so I did a sunset.","What is a rabbit's favourite kind of dance? Hip hop!","There are no mistakes in painting. Only surprise birds."]]],"puzzle-peaks":[["Leo","tiger","explorer_hat","#fab005",["I climbed to the very top. Then I forgot why, so I climbed down again.","What gets wetter the more it dries? A towel!","When a puzzle is too big, I just do a corner of it first."]]],"adventure-arena":[["Angus","wolf","pirate_hat","#1c7ed6",["I can hop on one foot for a whole minute. Time me!","Why did the football pitch end up as a triangle? Somebody took a corner!","My secret training trick is having a big drink of water."]],["Benny","quokka","headphones","#74b816",["Quokkas always look like they are smiling. I really am, though.","What do you call a kangaroo at a fun run? A jump start!","You looked fast coming over that bridge. Super fast."]]]};var ZE=.55,QE=i=>document.getElementById(i),lb=new Vn;for(let i=0;i<10;i++){let e=i*Math.PI/5+Math.PI/2,t=i%2?.28:.62;lb[i?"lineTo":"moveTo"](Math.cos(e)*t,Math.sin(e)*t)}var eT=new Ts(lb,{depth:.16,bevelSize:.06,bevelThickness:.06,bevelSegments:2}).center(),tT=new Rt({color:16765503,emissive:16754688,emissiveIntensity:.7,roughness:.3}),nT=new As(.45,3),iT=new Rt({color:5913256,roughness:.2}),Qu=class{constructor(e,t,n,s,r){let[a,,o]=li(e),c=cb(t,Zu[t]?.length??0);Object.assign(this,{index:e,id:t,npc:n,scene:s,still:r,yaw:c.yaw,flying:[],hurt:{hero:0,boss:0}}),this.stand=new I(a+c.x,0,o+c.z),this.home=n.at.clone(),this.mid=this.stand.clone().add(this.home).multiplyScalar(.5),document.body.classList.add("fighting")}show(e,t,n){let s=(r,a,o,c,l)=>{let h=document.createElement("div"),u=document.createElement("span");return h.className="card",h.setAttribute("role","img"),h.setAttribute("aria-label",`${r}: ${a} of ${o} ${l}`),u.className=l,u.append(...Array.from({length:o},(f,d)=>Object.assign(document.createElement("i"),{textContent:c,className:d<a?"":"gone"}))),h.append(r,u),h};QE("fight").replaceChildren(s(t,e.hearts,e.maxHearts,"\u2665","hearts"),s(n,e.health,e.maxHealth,"\u2605","stars"))}strike(e,t,n){let[s,r]=e==="boss"?[this.stand,this.home]:[this.home,this.stand];for(let a=0;a<t;a++){let o=e==="boss"?new Le(eT,tT):new Le(nT,iT);o.visible=!1,this.scene.add(o),this.flying.push({m:o,from:s,to:r,who:e,t:-a*.16,landed:a===t-1?n:null})}}animate(e,t,n){n.lerp(this.stand,this.still?1:1-Math.exp(-e*7)),this.flying=this.flying.filter(s=>(s.t+=e/ZE,s.t<1?(s.m.visible=s.t>0,s.m.position.lerpVectors(s.from,s.to,Math.max(0,s.t)).setY(1.5+Math.sin(Math.max(0,s.t)*Math.PI)*1.6),s.m.rotation.z-=e*14,!0):(this.scene.remove(s.m),this.hurt[s.who]=1,s.landed?.(),!1)));for(let[s,r,a]of[["hero",t.root,-1],["boss",this.npc.a.root,1]]){let o=this.hurt[s]=Math.max(0,this.hurt[s]-e*2.2),c=this.still?0:Math.sin(o*Math.PI)*.9*a,l=s==="hero"?this.stand:this.home;(s==="boss"||o)&&r.position.set(l.x+Math.cos(this.yaw)*c,o?Math.sin(o*Math.PI)*.5:0,l.z-Math.sin(this.yaw)*c),r.scale.y=1-(this.still?0:Math.sin(o*Math.PI)*.22)}}get facing(){return Math.atan2(this.home.x-this.stand.x,this.home.z-this.stand.z)}end(e){this.flying.forEach(t=>this.scene.remove(t.m)),e.root.scale.y=this.npc.a.root.scale.y=1,this.npc.a.root.position.copy(this.home),document.body.classList.remove("fighting")}};var sT={a:[1,.95],e:[.55,1.1],i:[.5,1.1],o:[.95,.62],u:[.6,.55],y:[.45,1.05],w:[.35,.5],q:[.35,.5],m:[0,.95],b:[0,.95],p:[0,.95],f:[.14,1],v:[.14,1],l:[.4,.9],r:[.35,.75]," ":[.12,.95]},rT=/[.,!?;:\n"()]/,aT=i=>sT[i?.toLowerCase()]??(!i||rT.test(i)?[0,1]:[.28,.95]),oT=i=>/[.!?]/.test(i)?.3:/[,;:\n]/.test(i)?.16:.042,ed=class{constructor(e,t){Object.assign(this,{text:e,each:t,at:0,wait:0,aloud:!1})}get done(){return this.at>=this.text.length}step(e){for(this.wait-=e;this.wait<=0&&!this.done;)this.wait+=oT(this.text[this.at++])*(this.aloud?1.65:1);return this.each?.(this.at),aT(this.text[this.at-1])}finish(){this.at=this.text.length,this.each?.(this.at)}};var td=Math.PI/4,fb=.43,Bs=(i,e,t)=>new I((i+e)*Math.SQRT1_2,fb+t,(i-e)*Math.SQRT1_2),zs=i=>new Rt({color:i}),cT=zs(3804958),pb=zs(16743822),lT=zs(15765532),hT=zs(5927304),uT=zs(2759214),ha=(i,e,t,n,s=12)=>{let r=new Le(new Yn(1,s,Math.round(s*.66)),i);return r.scale.set(e,t,n),r},dT={f:.655,y:-.262,w:.098},gm={f:.6,y:-.25,w:.08},fT={rabbit:gm,cat:gm,turtle:gm,koala:{f:.555,y:-.27,w:.1},penguin:{beak:!0},owl:{beak:!0},platypus:{bill:!0},kookaburra:{beak:!0,tint:15391152,long:2.1},cockatoo:{beak:!0,tint:3355453,long:.8},emu:{bill:!0,tint:3355453,size:.7},echidna:{f:.93,y:-.265,w:.05},lizard:{f:.69,y:-.27,w:.11}},pT=zs(9062954),mT=zs(1511452),gT={grin:{open:.8,wide:1.5,brow:.5},brave:{frown:1.3,brow:-.7,lid:.92},cheeky:{cocked:1.5,tongue:!0,wide:1.2},sleepy:{lid:.45,brow:-.4,frown:-.4},freckles:{dots:!0},lashes:{lashes:!0,brow:.4}},hb=new ia;function ub(i,e,t){i.updateWorldMatrix(!0,!0);let n=i.localToWorld(Bs(3,e,t)),s=i.localToWorld(Bs(0,e,t));hb.set(n,s.sub(n).normalize());let r=hb.intersectObject(i,!0)[0];return r?i.worldToLocal(r.point):Bs(.55,e,t)}function xT(i,e,t){let n=(s,r,a=0)=>{s.position.copy(r),s.rotation.set(0,td,a,"YXZ"),i.add(s)};for(let s of[-1,1]){if(e.dots)for(let[r,a]of[[.2,-.09],[.3,-.05],[.27,-.14]])n(ha(pT,.019,.019,.012,8),ub(i,s*r,a));if(e.lashes)for(let[r,a,o]of[[.075,.1,-.95],[.105,.055,-1.25],[.035,.135,-.5]])n(ha(mT,.012,.042,.012,6),Bs(.6,s*(.235+r),.06+a),s*o)}e.tongue&&!t&&n(ha(pb,.05,.07,.03),ub(i,.03,-.3).add(Bs(.015,0,-fb-.02)))}function mb(i,e,t){let n=gT[t]??{},s=fT[e]??dT,r=(l,h)=>{let u=new It;return u.name=l,u.position.copy(h),u.rotation.y=td,i.add(u),u},a=r("mouth",s.beak?Bs(.6,0,-.17):s.bill?Bs(.7,0,-.2):Bs(s.f,0,s.y));if(s.beak){let l=new Le(new sn(.095,.2,12).rotateX(Math.PI/2).translate(0,0,.1),s.tint?zs(s.tint):lT);l.scale.set(1,.5,s.long??1),a.add(l)}else if(s.bill){let l=s.size??1,h=ha(s.tint?zs(s.tint):hT,.3*l,.055,.27*l,16);h.position.set(0,-.045,.03),a.add(h)}else{let l=ha(pb,s.w*.6,.042,.03,8);l.position.set(0,-.032,.03),a.add(ha(cT,s.w,.075,.055),l)}a.userData.jaw=!!(s.beak||s.bill);let o=e==="owl"||e==="penguin"?.6:.535,c=[-1,1].map(l=>{let h=r("brow",Bs(o,l*.235,.245));return h.userData={side:l,y:h.position.y},h.add(ha(uT,.075,.017,.03,8)),h});return xT(i,n,a.userData.jaw),{mouth:a,brows:c,look:n}}var bT=new Jt,_T=new Jt,yT=new I(1,0,0),db=new I(0,1,0),vT=new I(0,0,1);function gb({mouth:i,brows:e,look:t},n,s,r,a){n=Math.max(n,t.open??0),s*=t.wide??1,r+=t.brow??0,a+=t.frown??0,i.userData.jaw?i.quaternion.setFromAxisAngle(db,td).multiply(bT.setFromAxisAngle(yT,n*.5)):i.scale.set(s,Math.max(.04,n),Math.min(1,.15+n*3));for(let o of e)o.position.y=o.userData.y+(r+(o.userData.side>0?t.cocked??0:0))*.06,o.quaternion.setFromAxisAngle(db,td).multiply(_T.setFromAxisAngle(vT,o.userData.side*(a*.4+.02)))}function xb({zones:i,at:e,stars:t,place:n,letters:s,trail:r}){if(s)return{kind:"letter",zone:e,text:r?"Go to a tall light":"Find a lost letter"};let a=i.map((l,h)=>h).filter(l=>i[l].unlocked).sort((l,h)=>(h===e)-(l===e)||l-h);for(let l of a){let h=i[l],u=l===e?"":` in ${h.name}`;if(h.guardian?.quests&&((h.crystal??0)<3||n))return{kind:"guardian",zone:l,text:`Talk to ${h.guardian.name}${u}`};if(h.boss&&!h.boss.beaten)return{kind:"boss",zone:l,text:`Challenge ${h.boss.name}${u}`}}let o=i.find(l=>!l.unlocked);if(!o)return null;let c=o.required-t;return{kind:"pad",zone:e,text:`Win ${c} more star${c===1?"":"s"} to open ${o.name}`}}function xm(i,e,t,n,s){let r=[],a=t,[o,c]=i;for(let[l,h]of e){let u=Math.hypot(l-o,h-c);for(;u>=a&&r.length<s;)o+=(l-o)/u*a,c+=(h-c)/u*a,u-=a,a=n,r.push([o,c]);a-=u,o=l,c=h}return r}var Hs=128;function MT(){let i=new Uint8Array(Hs*Hs*4),e=[1,2,3,4].map(s=>(r,a)=>{let o=Math.sin(r*127.1+a*311.7+s*74.7)*43758.5453;return o-Math.floor(o)}),t=(s,r,a,o)=>{let c=r/Hs*o,l=a/Hs*o,h=Math.floor(c),u=Math.floor(l),f=g=>g*g*(3-2*g),d=f(c-h),p=f(l-u),x=(g,m)=>s((h+g)%o,(u+m)%o);return(x(0,0)*(1-d)+x(1,0)*d)*(1-p)+(x(0,1)*(1-d)+x(1,1)*d)*p};for(let s=0;s<Hs;s++)for(let r=0;r<Hs;r++){let a=(s*Hs+r)*4;i[a]=255*(t(e[0],r,s,4)*.55+t(e[0],r,s,8)*.3+t(e[0],r,s,16)*.15),i[a+1]=255*(t(e[1],r,s,32)*.5+t(e[1],r,s,64)*.5),i[a+2]=255*(t(e[2],r,s,64)*.4+e[2](r,s>>2)*.6),i[a+3]=255}let n=new sr(i,Hs,Hs);return n.wrapS=n.wrapT=Ki,n.magFilter=on,n.minFilter=yi,n.generateMipmaps=!0,n.needsUpdate=!0,n}var ST={value:MT()},wT={fur:`float strand = triplanar(vGrain * 2.6).b; shade = .86 + strand * .28;
    float edge = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5); shade += edge * .35;`,land:`vec3 cloud = triplanar(vGrain * .11).rgb; vec3 speck = triplanar(vGrain * .62).rgb; float flat_ = smoothstep(.55, .85, vUpward);
    float lawn = .84 + cloud.r * .24 + speck.g * .1;
    float layer = sin(vGrain.y * 9. + cloud.r * 9.) * .5 + .5;
    float rock = .74 + layer * .16 + speck.r * .3;
    shade = vGrain.y > -.12 ? mix(.9 + speck.r * .2, lawn, flat_) : rock;`,prop:"vec3 patch_ = triplanar(vGrain * .34).rgb; shade = .8 + patch_.r * .28 + patch_.g * .12;"};function cl(i,e){return i.customProgramCacheKey=()=>`grain-${e}`,i.onBeforeCompile=t=>{t.uniforms.grainTile=ST,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGrain; varying vec3 vFacing; varying float vUpward;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = position; vFacing = normal; vUpward = normal.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vGrain; varying vec3 vFacing; varying float vUpward; uniform sampler2D grainTile;
      vec4 triplanar(vec3 p) {
        vec3 w = pow(abs(normalize(vFacing)), vec3(4.)); w /= w.x + w.y + w.z;
        return texture2D(grainTile, p.zy) * w.x + texture2D(grainTile, p.xz) * w.y + texture2D(grainTile, p.xy) * w.z;
      }`).replace("#include <color_fragment>",`#include <color_fragment>
      { float shade = 1.; ${wT[e]} diffuseColor.rgb *= shade; }`)},i}var bb=new Ie;function R(i,e,t=0,n=0,s=0,[r,a,o]=[1,1,1],c=0){let l=i.index?i.toNonIndexed():i,h=l.attributes.position.count;return l.deleteAttribute("uv"),l.scale(r,a,o).rotateZ(c).translate(t,n,s),bb.set(e),l.setAttribute("color",new nt(Array.from({length:h*3},(u,f)=>bb.toArray()[f%3]),3)),l}var ge=i=>new As(i,i<.3?1:2),ce=(i,e,t,n=12)=>new Vt(i,e,t,n),On=cl(new Rt({vertexColors:!0,roughness:.6}),"prop"),_b=(i,e,t,n)=>()=>[R(ce(.24,.38,2),i,0,1),R(ge(1.15),e,0,2.9),R(ge(.85),t,.75,2.5,.2),R(ge(.8),n,-.7,2.4,.1),R(ge(.75),n,.1,3.7)],ET={"word-woods":_b(8012832,5218108,8176202,3902004),"number-nebula":()=>[R(ce(.12,.16,2.2),13616895,0,1.1),R(ge(.95),16752717,0,3),R(new Rn(1.45,.13,8,40).rotateX(1.35),16765503,0,3)],"math-facts":()=>[[16761370,0],[2864544,1],[5078271,2]].map(([i,e])=>R(new Ft(1.35-e*.25,1.1,1.35-e*.25).rotateY(e*.5),i,0,.55+e*1.1)),"story-springs":_b(9067066,6080423,9167040,4173459),"science-explorers":()=>[R(ce(.3,.42,1.9),16774108,0,.95),R(ge(1.35),8154367,0,1.9,0,[1,.62,1]),R(ge(.26),16777215,.55,2.6,.5),R(ge(.2),16777215,-.55,2.55,.55),R(ge(.2),16777215,.05,2.72,-.3)],"creative-corner":()=>[R(ce(.5,.5,2.4),16735379,0,1.2),R(ce(.52,.52,.3),16777215,0,.7),R(ce(.14,.5,.8),16762586,0,2.8)],"puzzle-peaks":()=>[R(ce(.2,.28,1),7031434,0,.5),...[0,1,2].map(i=>R(ce(.06,1.25-i*.3,1.4),[6048176,8020950,10258158][i],0,1.5+i*.85))],"adventure-arena":()=>[R(ce(.09,.11,3.8),9067051,0,1.9),R(new Ft(1.5,.95,.08),15221052,.78,3.2),R(ge(.17),16765503,0,3.9),R(ce(.55,.75,.4),14267770,0,.2)]},TT=()=>[R(new Es(.62),10985368,0,.3,0,[1.1,.75,.9]),R(new Es(.36),12432813,.62,.2,.2,[1,.8,1])];function vb(i){let e=new It,t=new Tt,n=[],s=(r,a)=>{let o=new nn(r,On,a.length);a.forEach(([c,l,h,u],f)=>{t.position.set(c,0,l),t.rotation.y=u,t.scale.setScalar(h),t.updateMatrix(),o.setMatrixAt(f,t.matrix)}),o.castShadow=o.receiveShadow=!0,e.add(o)};return i.forEach((r,a)=>{let[o,,c]=li(a),l=[];ib(r.id).forEach((h,u)=>(h.low?n:l).push([o+h.x,c+h.z,.85+u*7%5*.1,u*2.1])),s(wn(ET[r.id]()),l)}),s(wn(TT()),n),e}var yb=[16758784,16735379,3523237,5090303];function bm(i,e){let t=e?yb[i%yb.length]:5917318,n=1905718,s=[-1,1].flatMap(a=>[R(ge(.2),16777215,a*.24,.78,.5),R(ge(.1),n,a*.22,.78,.67)]),r=new Le(wn([R(ge(.68),t,0,.62,0,[1,.92,.95]),R(ge(.17),t,-.3,.1,.2),R(ge(.17),t,.3,.1,.2),...e?[R(ce(.03,.05,.4),4168250,0,1.38),R(ge(.17),8313175,.13,1.6,0,[1.3,.7,1]),R(ge(.17),8313175,-.13,1.6,0,[1.3,.7,1])]:[R(ge(.2),t,.2,1.22,0,[.8,1.3,.8]),R(ge(.15),t,-.2,1.16,0,[.8,1.5,.8])],...s]),On);return r.castShadow=!0,r}function Mb(i){let e=new It,t=10114342,n=16761370,s=new Le(wn([R(new Ft(1.7,.85,1.1),t,0,.43),...[-.62,.62].map(a=>R(new Ft(.2,.9,1.16),n,a,.45)),R(ge(.42),16769658,0,.72,0,[1.6,.5,.9])]),On),r=new Le(wn([R(new Vt(.55,.55,1.7,20,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2),t,0,0,.55),...[-.62,.62].map(a=>R(new Vt(.58,.58,.2,20,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2),n,a,0,.55)),R(new Ft(.34,.4,.14),n,0,0,1.12)]),On);return r.position.set(0,.86,-.55),s.castShadow=r.castShadow=!0,e.add(s,r),e.lid=r,r.rotation.x=i?-1.9:0,e}function Sb(i,e){let t=new It,n=(l,h)=>wn([new Vt(l,l*.7,h,6).translate(0,h/2,0),new Vt(.02,l,l*1.5,6).translate(0,h+l*.75,0)]),s=new Ie(i).lerp(new Ie(16777215),.3),r=new Rt({color:10130603,roughness:.35,flatShading:!0}),a=new Rt({color:s,emissive:i,emissiveIntensity:.75,roughness:.15,flatShading:!0}),o=[[.62,2.3,0,0,0],[.42,1.4,-.68,.25,.28],[.42,1.5,.66,.2,-.26]].map(([l,h,u,f,d])=>{let p=new Le(n(l,h),r);return p.position.set(u,0,f),p.rotation.z=d,p.castShadow=!0,p}),c=new Le(wn([R(ce(1.25,1.45,.4,24),9275008,0,.15)]),On);return c.receiveShadow=!0,t.add(c,...o),t.light=l=>o.forEach((h,u)=>{h.material=u<l?a:r}),t.light(e),t}var ll=-15,as=(i,e,t)=>new Ft(i,e,t),xr=i=>new Le(wn(i),On),ym=(i,e,t=7323466)=>[R(new Vt(i*.92,i*1.12,e+2,11),10126456,0,e/2-1),R(new Vt(i*.8,i,.9,14),t,0,e+.2),R(new Es(i*.38),10982536,i*1.05,.1),R(new Es(i*.26),11772310,-i*1.1,0,i*.3)],_m=(i,e,t,n=.2)=>[R(ce(.16,.28,4,7),10119740,i,e+2,t,[1,1,1],n),...[0,1,2,3,4,5].map(s=>R(new sn(.42,2.7,4).scale(1,1,.25).rotateZ(-1.85).translate(1.25,-.25,0).rotateY(s*1.047),s%2?4169546:5879898,i-n*2,e+4.1,t))];function wb(){let i=xr([...ym(5,5),...[0,1,2,3,4].map(t=>R(ce(1.62-t*.17,1.8-t*.17,2,18),t%2?16777215:15221052,0,6.4+t*2)),R(ce(1.35,1.35,.3,18),3814736,0,15.6),R(ce(.7,.7,1.4,12),16769658,0,16.4),R(new sn(1.25,1.2,18),15221052,0,17.7),R(as(1,1.7,.3),7028514,0,6.3,1.75),R(as(3,1.9,2.4),16774108,3,6.4),R(new sn(2.3,1.4,4).rotateY(Math.PI/4),5078271,3,8)]),e=new zt({color:16773288,transparent:!0,opacity:.2,depthWrite:!1,side:dn,forceSinglePass:!0,fog:!1});return i.lamp=new Le(wn([1,-1].map(t=>new Vt(.3,2.6,18,12,1,!0).rotateZ(t*Math.PI/2).translate(t*9,0,0))),e),i.lamp.position.y=16.4,i.add(i.lamp),i}function Eb(){let i=xr([...ym(6,6,10276698),R(ce(1.3,2.1,6,10),16774108,0,9.4),R(new sn(1.8,1.9,10),13129021,0,13.3),R(as(1,1.8,.3),7028514,0,7.4,1.9),...[-3,-1.8,3.2].map((e,t)=>R(ge(.7),16761370,e,7,1.5-t)),..._m(-3.6,6.4,-1)]);return i.sails=xr([0,1,2,3].flatMap(e=>[R(as(.22,5,.16).translate(0,2.5,0).rotateZ(e*Math.PI/2),8014372),R(as(1.15,3.7,.08).translate(.65,2.9,0).rotateZ(e*Math.PI/2),e%2?16747100:16777215)])),i.sails.position.set(0,12,2.1),i.add(i.sails),i}var Tb=()=>xr([...ym(5.5,2.2,16046496),..._m(-1.5,2.6,0,.25),..._m(1.6,2.6,-1.2,-.3),R(as(2,1.4,1.8),13209426,2.2,3.4,1.4),R(new sn(1.9,1.3,4).rotateY(Math.PI/4),14266954,2.2,4.7,1.4)]),Ab=()=>xr([R(ce(1.7,2.6,13,9),11569780,-4.2,5.5),R(ce(1.5,2.3,13,9),10911594,4.2,5.5),R(new Rn(4.2,1.6,7,14,Math.PI),12161916,0,11.6),R(ge(2.4),7323466,0,16.4,0,[2,.5,1]),R(ge(1.3),5879898,-4.6,13.2,0,[1.3,.6,1.2])]);function AT(){let i=new Vt(2.1,1.1,8.5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI/2);return xr([R(i,9064235,0,1.6),R(as(8.6,.3,4.3),13209426,0,1.7),R(as(8.8,.5,.2),16761370,0,2,2.1),R(as(8.8,.5,.2),16761370,0,2,-2.1),R(ce(.14,.18,8.5,8),7028514,.6,6),R(ce(.12,.15,6,8),7028514,-2.6,4.8),R(new Yn(2.6,12,8,0,Math.PI).rotateY(Math.PI/2),16774886,.5,6.4,0,[.55,1,1]),R(new Yn(1.7,12,8,0,Math.PI).rotateY(Math.PI/2),16739197,-2.7,5.4,0,[.55,1,1]),R(as(1.5,.8,.06),5090303,1.4,10)])}var RT=()=>xr([R(ge(2.4),4159672,0,0,0,[1.75,.92,1]),R(ge(2.2),14478583,.35,-.55,0,[1.7,.75,.92]),R(new sn(1.15,4,10).rotateZ(1.35),4159672,-4.6,.55),...[-1,1].map(i=>R(ge(1),3500191,-6.6,1.2,i*1.05,[.7,.16,1.15])),...[-1,1].map(i=>R(ge(1),3500191,.9,-1.2,i*2.4,[.65,.16,1.2])),...[-1,1].flatMap(i=>[R(ge(.24),16777215,2.9,.3,i*1.62),R(ge(.14),1905718,3.02,.32,i*1.78)])]),CT=()=>[R(ge(.8),8363968,0,0,0,[1.9,.85,.8]),R(ge(.6),15134968,.25,-.22,0,[1.8,.7,.85]),R(new sn(.22,.8,8).rotateZ(-Math.PI/2),8363968,1.75,-.08),R(new sn(.4,.9,4).scale(1,1,.3).rotateZ(.5),7113902,-.2,.85),R(new sn(.34,1.4,8).rotateZ(1.5),8363968,-1.75,.1),R(ge(.5),7113902,-2.4,.2,0,[.7,.2,1.5])];function Rb(i,e){let n=[[wb,18,-56,.4],[Eb,74,-58,-.3],[Ab,128,-50,.5],[Tb,176,-46,.2],[wb,232,-58,0],[Tb,-34,-34,.8],[Eb,-46,34,.5],[Ab,292,-28,1.2]].map(([x,g,m,_])=>{let v=x();return v.position.set(g,ll,m),v.rotation.y=_,i.add(v),v}),s=AT(),r=RT(),a=new nn(wn(CT()),On,4),o=new Le(new Jr(.72,1,40).rotateX(-Math.PI/2),new zt({color:16777215,transparent:!0,depthWrite:!1})),c=new At().setAttribute("position",new nt([0,0,.28,0,0,-.28,1.5,.1,-.2],3)),l=new nn(c,new zt({color:16777215,side:dn}),24);a.frustumCulled=l.frustumCulled=!1,i.add(s,r,o,a,l);let h=e*37+80,u=new Tt,f=new Tt;f.rotation.order="YXZ";let d=0,p=-1;return(x,g)=>{n.forEach(y=>{y.lamp&&(y.lamp.rotation.y=x*.5),y.sails&&(y.sails.rotation.z=-x*.7)}),s.position.set((x*2.2+60)%h-40,ll-.3+Math.sin(x*.9)*.3,-36),s.rotation.set(Math.sin(x*.8)*.04,0,Math.sin(x*.9+1)*.05);let m=Math.floor(x/16),_=x%16/3.4;m!==p&&(p=m,d=g+(m%2?19:-19)),r.visible=_<1,_<1&&(r.position.set(d+(_-.5)*15,ll-4+Math.sin(_*Math.PI)*21,-24),r.rotation.set(0,0,Math.cos(_*Math.PI)*.95));let v=(_-.82)/.7;o.visible=v>0&&v<1,o.position.set(d+6,ll+.15,-24),o.scale.setScalar(1+v*8),o.material.opacity=Math.max(0,.85-v*.85);for(let y=0;y<4;y++){let w=x*.34+y*.09,M=w*2.6%1,b=w*26%70;u.position.set(g-35+b,ll-1.6+Math.sin(M*Math.PI)*4.4,-27-y*1.7),u.rotation.set(0,0,Math.cos(M*Math.PI)*.8),u.updateMatrix(),a.setMatrixAt(y,u.matrix)}a.instanceMatrix.needsUpdate=!0;for(let y=0;y<12;y++){let w=x*.16+y*.32+y%3,M=17+y%4*3,b=Math.sin(x*6+y)*.5*(Math.sin(x*.7+y)>-.3?1:.15)+.15;for(let E of[0,1])f.position.set(g*.9+4+Math.cos(w)*M,11+y%5*1.1+Math.sin(x*.6+y)*.6,-14+Math.sin(w)*M*.7),f.rotation.set(0,-w+E*Math.PI,b),f.scale.setScalar(.75),f.updateMatrix(),l.setMatrixAt(y*2+E,f.matrix)}l.instanceMatrix.needsUpdate=!0}}function Cb(i){let e=xr([R(ce(.42,.6,.5,14),16774108,0,.22),R(new Yn(1.15,20,8,0,Math.PI*2,0,Math.PI/2),i,0,.38,0,[1,.55,1]),...[0,1,2,3,4].map(t=>R(ge(.2),16777215,Math.cos(t*1.256)*.72,.82,Math.sin(t*1.256)*.72,[1,.45,1])),R(ge(.24),16777215,0,1,0,[1,.4,1])]);return e.castShadow=e.receiveShadow=!0,e}var yr="#2b1c50",Gs="#8fd3ff",Pb="#ffd23f",Tn=`stroke="${yr}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,ui=i=>i*Math.PI/180,Wt=i=>Math.round(i*10)/10,Mm=i=>i.map(e=>e.map(Wt).join()).join(" "),En=(i,e=Gs,t="")=>`<polygon points="${Mm(i)}" fill="${e}" ${Tn} ${t}/>`,Si=(i,e,t="")=>`<line x1="${Wt(i[0])}" y1="${Wt(i[1])}" x2="${Wt(e[0])}" y2="${Wt(e[1])}" ${Tn} ${t}/>`,qn=(i,e,t,n="")=>`<text x="${Wt(i)}" y="${Wt(e)}" text-anchor="middle" dominant-baseline="central" ${n}>${t}</text>`,hi=(i,e,t)=>`<svg viewBox="0 0 ${Wt(i)} ${Wt(e)}" aria-hidden="true">${t}</svg>`,nd=(i,e=44,t=-90+(i%2?0:180/i))=>Array.from({length:i},(n,s)=>[50+Math.cos(ui(t+s*360/i))*e,50+Math.sin(ui(t+s*360/i))*e]),IT={square:()=>En([[12,12],[88,12],[88,88],[12,88]]),rectangle:()=>En([[4,25],[96,25],[96,75],[4,75]]),triangle:()=>En([[50,8],[94,88],[6,88]]),"equilateral triangle":()=>En(nd(3,50).map(([i,e])=>[i,e+10])),circle:()=>`<circle cx="50" cy="50" r="42" fill="${Gs}" ${Tn}/>`,oval:()=>`<ellipse cx="50" cy="50" rx="46" ry="29" fill="${Gs}" ${Tn}/>`,pentagon:()=>En(nd(5)),hexagon:()=>En(nd(6)),octagon:()=>En(nd(8)),trapezium:()=>En([[28,22],[72,22],[96,78],[4,78]]),rhombus:()=>En([[50,6],[82,50],[50,94],[18,50]]),parallelogram:()=>En([[28,25],[98,25],[72,75],[2,75]]),kite:()=>En([[50,4],[80,36],[50,96],[20,36]])};function Sm(i,e,[t,n,s,r]){let a=g=>Array.from({length:i},(m,_)=>{let v=ui(r+_*360/i),y=Math.cos(v)*t,w=Math.sin(v)*n;return[50+y,g+w*.38]}),o=a(76),c=e?o.map(()=>[50,76-s]):a(76-s),l=o.map((g,m)=>{let _=(m+1)%i;return e?[g,o[_],c[0]]:[g,o[_],c[_],c[m]]}),h=g=>g.reduce((m,[_,v],y)=>{let[w,M]=g[(y+1)%g.length];return m+_*M-w*v},0),u=l.map(g=>h(g)>0),f=["#8fd3ff","#5fb4ee","#a9deff"],d=l.filter((g,m)=>!u[m]),p=l.filter((g,m)=>u[m]),x='stroke-dasharray="2 7" opacity=".75"';return p.map((g,m)=>En(g,f[m%3])).join("")+(e?"":En(c,"#d3efff"))+d.map(g=>Si(g[0],g[1],x)).join("")+o.map((g,m)=>!u[m]&&!u[(m+i-1)%i]?Si(g,c[m],x):"").join("")}var PT={square:[4,[36,36,62,20]],triangular:[3,[38,38,58,75]],rectangular:[4,[48,40,40,28]],pentagonal:[5,[38,38,52,10]],hexagonal:[6,[40,40,52,12]]},ua={cube:()=>Sm(4,!1,[36,36,50,20]),sphere:()=>`<circle cx="50" cy="50" r="42" fill="${Gs}" ${Tn}/><path d="M8 50a42 13 0 0 0 84 0" fill="none" ${Tn}/><path d="M8 50a42 13 0 0 1 84 0" fill="none" ${Tn} stroke-dasharray="2 7" opacity=".75"/>`,cylinder:()=>`<path d="M20 22v56a30 11 0 0 0 60 0v-56" fill="${Gs}" ${Tn}/><ellipse cx="50" cy="22" rx="30" ry="11" fill="#d3efff" ${Tn}/>`,cone:()=>`<path d="M16 78L50 8L84 78a34 12 0 0 1 -68 0" fill="${Gs}" ${Tn}/><path d="M16 78a34 12 0 0 1 68 0" fill="none" ${Tn} stroke-dasharray="2 7" opacity=".75"/>`};for(let[i,[e,t]]of Object.entries(PT))ua[`${i} prism`]=()=>Sm(e,!1,t),ua[`${i} pyramid`]=()=>Sm(e,!0,t);ua.pyramid=ua["square pyramid"];ua.box=ua["rectangular prism"];var Ib={...IT,...ua},wm=i=>Ib[i]?hi(100,100,Ib[i]()):null;function br([i,e],t,n,s,r=Pb){let a=(o,c=s)=>[i+Math.cos(ui(o))*c,e-Math.sin(ui(o))*c];return Math.round(n-t)===90?En([[i,e],a(t,s*.62),a(t+45,s*.62*Math.SQRT2),a(n,s*.62)],r,'stroke-width="2"'):`<path d="M${i} ${e}L${Mm([a(t)])}A${s} ${s} 0 ${n-t>180?1:0} 0 ${Mm([a(n)])}Z" fill="${r}" stroke="${yr}" stroke-width="2"/>`}var _r=([i,e],t,n)=>[i+Math.cos(ui(t))*n,e-Math.sin(ui(t))*n],id=(i,e,t,n)=>qn(..._r(i,e,t),n,n==="?"?'class="ask"':""),vm="#bfe6ff",LT={shape:({name:i})=>wm(i),angle({parts:i,marks:e}){let t=[130,116],n=i.reduce((a,o)=>a+o,0),s=0,r="";i.forEach((a,o)=>{let c=a<28;r+=br(t,s,s+a,c?56:38,o?vm:Pb)+id(t,s+a/2,c?80:64,e[o]),s+=a}),r+=Si(t,_r(t,0,108)),s=0;for(let a of i)r+=Si(t,_r(t,s+=a,108));return hi(260,n>180?226:130,r)},cross({n:i}){let e=[130,65],t=Math.min(i,180-i)<40,n=-i/2,s=i<40?74:52,r=i<40?48:30;return hi(260,130,br(e,n,n+i,r)+br(e,n+180,n+180+i,r,vm)+[n,n+i].map(a=>{let o=Math.min(118,60/Math.max(.01,Math.abs(Math.sin(ui(a)))));return Si(_r(e,a,o),_r(e,a+180,o))}).join("")+id(e,0,t&&i>90?48:s,`${i}\xB0`)+id(e,180,t&&i>90?48:s,"?"))},parallel({n:i,name:e}){let t=e==="co-interior",n=t?180-i:i,s=52,r=144,a=46/Math.tan(ui(n)),o=[130+a,s],c=[130-a,r],l=[c,0,n],h=t?[o,n-180,0]:e==="alternate"?[o,180,180+n]:[o,0,n],u=([f,d,p],x)=>id(f,(d+p)/2,p-d<45?62:44,x);return hi(260,188,br(...h,26)+br(...l,26,vm)+Si([20,s],[240,s])+Si([20,r],[240,r])+Si(_r(o,n,38),_r(c,n+180,38))+u(h,`${i}\xB0`)+u(l,"?"))},triangle({parts:[i,e,t],marks:n}){let s=Math.sin(ui(e))/Math.sin(ui(t)),r=Math.cos(ui(i))*s,a=Math.sin(ui(i))*s,o=Math.min(0,r),c=Math.max(1,r),l=Math.min(210/(c-o),112/a),h=(260-(c-o)*l)/2-o*l,u=[h,134],f=[h+l,134],d=[h+r*l,134-a*l],p=[(u[0]+f[0]+d[0])/3,(u[1]+f[1]+d[1])/3],x=(g,m)=>{let _=Math.hypot(g[0]-p[0],g[1]-p[1]);return qn(g[0]+(g[0]-p[0])/_*24,g[1]+(g[1]-p[1])/_*17,m,m==="?"?'class="ask"':"")};return`<svg viewBox="-34 -8 328 172" aria-hidden="true">${En([u,f,d])}${br(u,0,i,20)}${br(f,180-e,180,20)}${br(d,180+i,360-e,20)}${x(u,n[0])}${x(f,n[1])}${x(d,n[2])}</svg>`},bars({rows:i,marks:e}){let t=e?46:4,n=292-t;return hi(296,i.length*48+2,i.map(([s,r],a)=>Array.from({length:r},(o,c)=>`<rect x="${Wt(t+c*n/r)}" y="${a*48+4}" width="${Wt(n/r)}" height="38" fill="${c<s?"#ff8a5c":"#fff"}" stroke="${yr}" stroke-width="2.5"/>`).join("")+(e?qn(20,a*48+23,e[a]):"")).join(""))},pie:({n:i})=>hi(120,120,`<circle cx="60" cy="60" r="54" fill="#ffd9a0" ${Tn}/>${i===2?Si([60,6],[60,114]):Array.from({length:i},(e,t)=>Si([60,60],_r([60,60],90+t*360/i,54))).join("")}`),rect({w:i,h:e,unit:t,inner:n}){let s=Math.min(200/i,100/e),r=i*s,a=e*s,o=(300-r)/2-14,c=`<rect x="${Wt(o)}" y="4" width="${Wt(r)}" height="${Wt(a)}" fill="${n?"#a8e29a":Gs}" ${Tn}/>`+qn(o+r/2,a+20,`${i} ${t}`)+qn(o+r+32,a/2+4,`${e} ${t}`);if(n){let l=n[0]*s,h=n[1]*s,u=o+(r-l)/2,f=4+(a-h)/2;c+=`<rect x="${Wt(u)}" y="${Wt(f)}" width="${Wt(l)}" height="${Wt(h)}" fill="${Gs}" ${Tn}/>${qn(u+l/2,f+h/2,`${n[0]} \xD7 ${n[1]}`,'font-size="14"')}`}return hi(300,a+34,c)},height({w:i,h:e}){let t=Math.min(200/i,104/e),n=i*t,s=e*t,r=(300-n)/2,a=[r+n*.36,6];return hi(300,s+36,En([a,[r+n,s+6],[r,s+6]])+Si(a,[a[0],s+6],'stroke-dasharray="3 7"')+qn(r+n/2,s+23,`${i} cm`)+(n>110?qn(a[0]+28,s*.68+6,`${e} cm`):qn(r+n+30,s/2,`${e} cm`)))},right({w:i,h:e,marks:t}){let n=Math.min(190/i,104/e),s=i*n,r=e*n,a=(300-s)/2,o=(c,l,h)=>qn(c,l,h,h==="?"?'class="ask"':"");return hi(300,r+36,En([[a,6],[a,r+6],[a+s,r+6]])+`<path d="M${Wt(a)} ${Wt(r-8)}h14v14" fill="none" stroke="${yr}" stroke-width="2.5"/>`+qn(a+s/2,r+23,t[0])+o(a-30,r/2+6,t[1])+o(a+s/2+(t[2]==="?"?18:34),r/2-6,t[2]))},circle:({n:i})=>hi(130,124,`<circle cx="65" cy="62" r="56" fill="${Gs}" ${Tn}/><circle cx="65" cy="62" r="4" fill="${yr}"/>${Si([65,62],[121,62])}${qn(92,47,`${i} cm`,'font-size="16"')}`),ruler({from:i,to:e}){let t=Math.max(e+1,10),n=r=>14+r/t*292,s=t>18?5:t>11?2:1;return hi(320,92,`<rect x="${Wt(n(i))}" y="6" width="${Wt(n(e)-n(i))}" height="18" rx="4" fill="#c98544" ${Tn}/><rect x="2" y="34" width="316" height="52" rx="6" fill="#ffe9a8" ${Tn}/>`+Array.from({length:t+1},(r,a)=>`<line x1="${Wt(n(a))}" x2="${Wt(n(a))}" y1="35" y2="${a===i||a===e?56:48}" stroke="${yr}" stroke-width="${a===i||a===e?4:2}"/>`+(a%s&&a!==i&&a!==e||a!==i&&a!==e&&s>1&&(Math.abs(a-i)<2||Math.abs(a-e)<2)?"":qn(n(a),70,a,`font-size="${t>11?14:17}"`))).join(""))},clips({rows:i}){let e=Math.max(...i.map(n=>n[1])),t=296/e;return hi(300,i.length*58,i.map(([n,s],r)=>{let a=r*58,o=r?"#ff8fb0":"#ffd23f";return En([[2,a+6],[s*t-12,a+6],[s*t+2,a+17],[s*t-12,a+28],[2,a+28]],o)+qn(s*t/2-4,a+17,n,'font-size="15"')+Array.from({length:s},(c,l)=>`<rect x="${Wt(l*t+4)}" y="${a+36}" width="${Wt(t-4)}" height="11" rx="5.5" fill="none" stroke="#5b6b86" stroke-width="3"/>`).join("")}).join(""))},bag({rows:i}){let e={red:["#e8413c","#fff"],blue:["#2f6fd6","#fff"],green:["#1f8a4c","#fff"],yellow:["#ffd23f",yr]},t=i.flatMap(([r,a])=>Array(a).fill(r)),n=Math.min(10,Math.max(6,Math.ceil(t.length/2))),s=Math.ceil(t.length/n);return hi(n*29+20,s*29+16,`<rect x="2" y="2" width="${n*29+16}" height="${s*29+12}" rx="20" fill="#f3e3cc" ${Tn}/>`+t.map((r,a)=>{let o=24.5+a%n*29,c=22.5+Math.floor(a/n)*29;return`<circle cx="${o}" cy="${c}" r="12" fill="${e[r][0]}" stroke="${yr}" stroke-width="2"/>${qn(o,c+1,r[0].toUpperCase(),`font-size="14" style="fill:${e[r][1]}"`)}`}).join(""))}};function Lb(i){let e=document.createElement("div");return e.className=`pic ${i.draw}`,e.setAttribute("role","img"),e.setAttribute("aria-label",`Picture: ${i.says}`),e.innerHTML=LT[i.draw](i),e}var hl=new I;function wi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;hl.copy(e),hl[n]=0,hl.normalize();let l=.5*a/(a+o),h=1-hl.angleTo(i)/c;return Math.sign(hl[t])===1?h*l:o/(a+o)+l+l*(1-h)}var sd=class i extends Ft{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new I,g=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[_+0]=wi(x,l,"z","y",r,n),d[_+1]=1-wi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-wi(x,l,"z","y",r,n),d[_+1]=1-wi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-wi(x,l,"x","z",r,e),d[_+1]=wi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-wi(x,l,"x","z",r,e),d[_+1]=1-wi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-wi(x,l,"x","y",r,e),d[_+1]=1-wi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=wi(x,l,"x","y",r,e),d[_+1]=1-wi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var wo={value:0},Db={"word-woods":[4168250,16748480],"number-nebula":[8020950,16769126],"math-facts":[14248287,16773304],"story-springs":[4892250,9425919],"science-explorers":[3515788,14286730],"creative-corner":[14260810,16739229],"puzzle-peaks":[9068480,9433343],"adventure-arena":[13078341,16743004]},Am=(i,e,t)=>new Jn({vertexShader:i,fragmentShader:e,...t}),Nb=new $e,Em=new Jt,Tm=new I,Fb=new I,Ob=new _i;function Ub(i,e){let t=new Le(new Cs(800,460),Am("varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",`varying vec3 w; uniform vec3 top, low; uniform float t;
    void main(){
      vec2 p = w.xz * .16;
      float a = sin(p.x * 1.7 + t * .5 + sin(p.y * 1.3 + t * .3) * 1.6), b = sin(p.y * 2.1 - t * .45 + sin(p.x * 1.1 - t * .25) * 1.8);
      float foam = smoothstep(.9, .985, a * b), wave = a * .5 + b * .5;
      vec3 c = mix(top, low, .3 + wave * .1) + foam * .3;
      float far = smoothstep(50., 170., distance(w, cameraPosition));
      gl_FragColor = vec4(mix(c, low, far), 1.);
      #include <colorspace_fragment>
    }`,{uniforms:{top:{value:i},low:{value:e},t:wo}}));return t.rotation.x=-Math.PI/2,t.position.set(130,-15,0),t}function kb(i){let e=[],t=[];i.forEach((h,u)=>{let[f,,d]=li(u),p=il(h.id),x=[ks(h.id),dr(h.id),fr(h.id),...p,...p.map(_=>_.map(v=>v*.85))],[g,m]=Db[h.id]??Db["word-woods"];for(let _=0;_<420;_++){let v=_*2.39996,y=11.64*Math.sqrt((_+.5)/420)*1.02,w=Math.cos(v)*y,M=Math.sin(v)*y;!ki(h.id,w,M,.15)||h.id==="story-springs"&&M>0&&Math.abs(w)<1.7||x.some(b=>Math.hypot(w-b[0],M-b[1])<1.6)||(_%4?e:t).push([f+w,d+M,_,h.unlocked?_%4?g:m:10262179])}});for(let h=0;h<420;h++){let u=h*2.39996,f=11.64*Math.sqrt((h+.5)/420)*1.02,d=Math.cos(u)*f,p=Math.sin(u)*f;Math.hypot(d-pr[0],p-pr[1])<3.4||Math.abs(d)<1.3&&p<5.5||[mr,...gr].some(x=>Math.hypot(d-x[0],p-x[1])<1.7)||(h%4?e:t).push([rl[0]+d,rl[2]+p,h,h%4?6274885:[16748467,16765503,16777215][h/4%3]])}let n=h=>(h.onBeforeCompile=u=>{u.uniforms.sway=wo,u.vertexShader=`uniform float sway;
${u.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += sin(sway * 1.8 + instanceMatrix[3].x * .9 + instanceMatrix[3].z) * .22 * position.y;`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`normal = normalize(vNormal);
#include <normal_fragment_maps>`)},h),s=(h,u,f)=>{let d=new nn(h,n(new Rt({roughness:.8,side:dn})),u.length),p=new Ie;return u.forEach(([x,g,m,_],v)=>{let y=f*(.7+m*37%10/14);d.setMatrixAt(v,Nb.compose(Tm.set(x,0,g),Em.setFromEuler(Ob.set(0,m,0)),Fb.set(y,y,y))),d.setColorAt(v,p.set(_).offsetHSL(0,0,(m%5-2)*.025))}),d.receiveShadow=!0,d.renderOrder=3,d},r=[];for(let h=0;h<5;h++){let u=h*1.256,f=Math.cos(u)*.13,d=Math.sin(u)*.13;r.push(f-.07,0,d,f+.07,0,d,f*2.4,.55+h%2*.2,d*2.4)}let a=new At;a.setAttribute("position",new nt(r,3)),a.setAttribute("normal",new nt(r.map((h,u)=>u%3===1?1:0),3));let o=new Vn;for(let h=0;h<=20;h++){let u=h/20*Math.PI*2,f=.17+Math.abs(Math.cos(u*2.5))*.17;o[h?"lineTo":"moveTo"](Math.cos(u)*f,Math.sin(u)*f)}let c=new Zr(o).rotateX(-Math.PI/2+.45).translate(0,.34,0),l=new It;return l.add(s(a,e,1),s(c,t,1)),l}function ul(i){return new Le(new Vt(1.25,1.25,4.6,32,1,!0).translate(0,2.4,0),Am("varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",`varying vec2 u; uniform vec3 c; uniform float t; void main(){ float s = .75 + .25 * sin(u.x * 50. + t * 1.5); gl_FragColor = vec4(c, pow(1. - u.y, 2.) * .55 * s);
#include <colorspace_fragment>
}`,{uniforms:{c:{value:new Ie(i)},t:wo},transparent:!0,depthWrite:!1,side:dn,forceSinglePass:!0}))}function Bb(i){let e=Am("varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",`varying vec2 u; uniform float t;
    void main(){
      float s = sin(u.x * 34. + sin(u.y * 9. + t * 3.) * .6) * .5 + sin(u.y * 26. + t * 9. + u.x * 9.) * .5;
      float edge = smoothstep(0., .12, u.x) * smoothstep(1., .88, u.x);
      gl_FragColor = vec4(mix(vec3(.25, .68, .95), vec3(1.), smoothstep(.1, .9, s) * .8 + (1. - u.y) * .25), edge * .9);
      #include <colorspace_fragment>
    }`,{uniforms:{t:wo},transparent:!0,side:dn,forceSinglePass:!0}),t=new Cs(2.6,1,6,24),n=t.attributes.position;for(let r=0;r<n.count;r++){let a=.5-n.getY(r),o=Math.min(a*9,1);n.setXYZ(r,n.getX(r)*(1+a*.5),a<.06?.06:.06-(a-.06)*16,-.6+o*1.9+a*.8)}t.computeVertexNormals();let s=new Le(new Cs(2.6,i).rotateX(-Math.PI/2).translate(0,.05,-i/2-.5),e);return new It().add(new Le(t,e),s)}function zb(i,e){let t=e*4,n=new yc(.2,10).translate(.17,0,0).rotateX(-Math.PI/2),s=new nn(n,new zt({side:dn}),t*2),r=new Ie;for(let o=0;o<t*2;o++)s.setColorAt(o,r.set([16754237,16739229,6277375,16773242][(o>>1)%4]));s.frustumCulled=!1,i.add(s);let a=[16735581,16761370,8154367,3520672].map((o,c)=>{let l=new It,h=[o,16774886].map(f=>new Rt({color:f,roughness:.5}));for(let f=0;f<8;f++){let d=new Le(new Yn(3.2,6,20,f*Math.PI/4,Math.PI/4),h[f%2]);d.scale.y=1.15,l.add(d)}let u=new Le(new Vt(.8,.65,1.1,14),new Rt({color:11036730}));u.position.y=-5.4,l.add(u);for(let f of[-1,1]){let d=new Le(new Vt(.05,.05,2.6),u.material);d.position.set(f*.9,-3.9,0),d.rotation.z=f*-.18,l.add(d)}return l.position.set(20+c*70,9+c%2*7,-36-c%2*8),i.add(l),l});return o=>{for(let c=0;c<t;c++){let[l,,h]=li(c>>2),u=o*.35+c*1.7,f=6+Math.sin(o*.4+c)*3;Tm.set(l+Math.cos(u)*f,1.6+Math.sin(o*1.3+c*2)*.6,h+2+Math.sin(u)*f);for(let d of[0,1]){let p=Math.sin(o*16+c)*.9+.3;Em.setFromEuler(Ob.set(0,-u+d*Math.PI,p,"YXZ")),s.setMatrixAt(c*2+d,Nb.compose(Tm,Em,Fb.setScalar(1)))}}s.instanceMatrix.needsUpdate=!0,a.forEach((c,l)=>{c.position.y=9+l%2*7+Math.sin(o*.5+l*2)*1.2,c.rotation.y=o*.12+l})}}var Hb=.8,Gb=i=>document.getElementById(i),DT=new sd(1.35,1.35,1.35,3,.22);function NT(i,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#fff",n.fillRect(0,0,128,128),n.strokeStyle=e,n.lineWidth=14,n.strokeRect(10,10,108,108),n.fillStyle="#2b1c50",n.font="600 86px Fredoka, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,64,70);let s=new ar(t);return s.colorSpace=Nt,s}function Rm(i,e){let t=document.createElement("span");return t.className="tiles",t.setAttribute("aria-hidden","true"),t.append(...[...i].map((n,s)=>{let r=e.includes(s);return Object.assign(document.createElement("b"),{textContent:r?n:"",className:r?"on":""})})),t}var rd=class{constructor({zone:e,skill:t,word:n,found:s},r,[a,,o],c,l){Object.assign(this,{zone:e,skill:t,word:n,found:[...s],scene:l,flying:[]}),this.letters=al(e).flatMap(([h,u],f)=>{if(s.includes(f))return[];let d=new Le(DT,new Rt({map:NT(n[f],c),roughness:.45,emissive:c,emissiveIntensity:.12}));d.position.set(a+h,1.5,o+u),d.castShadow=!0;let p=ul(16765503);return p.position.set(a+h,0,o+u),p.scale.set(.7,2,.7),l.add(d,p),[{m:d,light:p,k:f,letter:n[f],id:`letter-${f}`,zone:r,done:!1}]}),this.show()}show(){let e=this.found.length,t=this.word.length,n=document.createElement("span");n.textContent=this.skill,Gb("quest").replaceChildren(n,Rm(this.word,this.found)),Gb("quest").setAttribute("aria-label",`Quest: ${this.skill}. ${e} of ${t} letters found.`),document.body.classList.add("questing")}take(e){e.done=!0,e.life=Hb,this.scene.remove(e.light),this.letters.splice(this.letters.indexOf(e),1),this.flying.push(e),this.found.push(e.k),this.show()}animate(e,t,n,s,r){for(let{m:a,k:o}of this.letters)a.rotation.y=n+(r?0:Math.sin(t*1.3+o)*.35),r||(a.position.y=1.5+Math.sin(t*2+o)*.18);this.flying=this.flying.filter(a=>(a.life-=e,r||a.life<=0?(this.drop(a),!1):(a.m.position.lerp(s.clone().setY(s.y+3.4),1-Math.exp(-e*7)),a.m.rotation.y+=e*12,a.m.scale.setScalar(Math.min(1,a.life/Hb*1.6)),!0)))}drop(e){this.scene.remove(e.m,e.light),e.m.material.map.dispose(),e.m.material.dispose()}end(){[...this.letters,...this.flying].forEach(e=>this.drop(e)),this.letters=[],this.flying=[],document.body.classList.remove("questing")}};var Vb=[16735581,16754237,16765503,3523194,5082367],vr=(i,e,t)=>new Ft(i,e,t),FT=()=>{let i=new Vn([[-.35,-.22],[1.25,-.22],[1.6,0],[1.25,.22],[-.35,.22]].map(e=>new ie(...e)));return new Ts(i,{depth:.14,bevelEnabled:!1}).translate(0,0,.17)},Cm=i=>Math.sin(i*Math.PI),Eo=(i,e)=>ei.clamp(i*2.2-e*.28,0,1),OT={"word-woods":{thing:"signpost",piece:"plank",pieces:"planks",broken:"The signpost has fallen apart, and nobody can find their way!",mended:"The signpost points the way again!",base:()=>[R(ce(.15,.19,3.5),8012832,0,1.75),R(ge(.24),16765503,0,3.55),R(ce(.7,1,.3),9275008,0,.12)],fit:i=>[R(FT(),[15905884,15044426,16174973,14253893,15905884][i])],at:i=>[0,.85+i*.54,0,[.25,2.7,-.35,3.4,.1][i]],end:(i,e,t,n)=>{i.rotation.y=n[3]+Eo(t,e)*Math.PI*4*(e%2?1:-1)}},"number-nebula":{thing:"little rocket",piece:"rocket part",pieces:"rocket parts",broken:"The little rocket came apart, and the stars are waiting!",mended:"We have lift-off!",base:()=>[R(ce(1.25,1.4,.3,24),7169192,0,.12),R(ce(.09,.11,3.6),16752717,-1.15,1.8),R(vr(.7,.1,.1),16752717,-.85,2.2),R(vr(.7,.1,.1),16752717,-.85,1.2)],fit:i=>[[R(ce(.34,.5,.4),4867942),...[0,1,2].map(e=>R(vr(.12,.75,.62).translate(0,.05,.62).rotateY(e*2.094),16735581))],[R(ce(.56,.56,.62,20),16777215)],[R(ce(.56,.56,.62,20),5082367)],[R(ce(.5,.56,.62,20),16777215),R(ge(.24),9428223,0,0,.44)],[R(ce(.02,.5,.95,20),16735581,0,.14)]][i],at:i=>[.1,[.55,1.05,1.67,2.29,2.92][i],0,0],end:(i,e,t,n)=>{let s=t<.12?0:(t-.12)/.88;i.position.y=n[1]+(t<.12?Math.random()*.05:Cm(Math.min(1,s))**1.5*15)},flame:!0},"math-facts":{thing:"counting lights",piece:"light",pieces:"lights",broken:"The counting lights have gone out, one, two, three, four, five!",mended:"One, two, three, four, five. All shining!",base:()=>[R(vr(3.5,.3,.9),9067051,0,.15),...[0,1,2,3,4].map(i=>R(ce(.09,.11,.5+i*.42),16773328,-1.4+i*.7,.5+i*.21))],fit:i=>[R(ge(.31),Vb[i])],at:i=>[-1.4+i*.7,.98+i*.42,0,0],glow:!0,end:(i,e,t,n)=>{let s=Math.max(0,Math.sin((t*5-e*.2)*Math.PI));i.position.y=n[1]+s*.55,i.scale.setScalar(1+s*.45)}},"story-springs":{thing:"story stones",piece:"story stone",pieces:"story stones",broken:"The story stones have tumbled away, and the story has holes in it!",mended:"The story is whole again!",base:()=>[R(ce(1.7,1.85,.22,28),12169380,0,.08),R(ce(.5,.6,.3,16),16747085,0,.2)],fit:i=>[R(vr(.72,1.15,.3),14209736,0,.55),R(ce(.36,.36,.3,18).rotateX(Math.PI/2),14209736,0,1.12),[R(ge(.2),16761370,0,.85,.16)],[R(ce(.01,.24,.5),3515226,0,.85,.18)],[R(ce(.24,.12,.2),15221052,0,.72,.2),R(vr(.05,.4,.05),8012832,0,.95,.2)],[R(new Rs(.23),8154367,0,.85,.16)],[R(ge(.15),16735379,-.1,.92,.16),R(ge(.15),16735379,.1,.92,.16),R(ge(.14),16735379,0,.78,.17)]].flatMap((e,t)=>t<2?[e]:t-2===i?e:[]),at:i=>{let e=(i-2)*.62;return[Math.sin(e)*1.4,.15,-Math.cos(e)*1.15+.25,-e*.8]},end:(i,e,t,n)=>{let s=Cm(Eo(t,e));i.position.y=n[1]+s*1.3,i.rotation.y=n[3]+Eo(t,e)*Math.PI*2}},"science-explorers":{thing:"bubble mixer",piece:"mixture",pieces:"mixtures",broken:"The bubble mixer is empty, and the experiment has stopped!",mended:"The experiment worked. Look at it bubble!",base:()=>[R(ce(1.1,1.3,.35,24),5926282,0,.15),R(new Rn(.86,.09,8,32).rotateX(Math.PI/2),16777215,0,3.05),R(ce(.07,.07,3),5926282,1.15,1.6),R(vr(.4,.12,.12),5926282,.98,2.7)],fit:i=>[R(ce(.74,.74,.5,24),[8154367,3520752,3523194,16765503,16739229][i])],at:i=>[0,.6+i*.5,0,0],glass:!0,end:(i,e,t,n)=>{i.position.y=n[1]+Math.sin(t*40+e)*.05,i.scale.x=i.scale.z=1+Math.sin(t*30+e*1.3)*.05},fizz:!0},"creative-corner":{thing:"rainbow gate",piece:"colour",pieces:"colours",broken:"The rainbow gate has lost its colours!",mended:"Every colour is back!",base:()=>[-1,1].map(i=>R(ge(.62),16777215,i*1.45,.3,0,[1.25,.75,1])),fit:i=>[R(new Rn(2-i*.24,.13,8,36,Math.PI),Vb[i])],at:()=>[0,.45,0,0],end:(i,e,t)=>{i.scale.setScalar(1+Cm(Eo(t,e))*.3)}},"puzzle-peaks":{thing:"puzzle tower",piece:"block",pieces:"blocks",broken:"The puzzle tower has come down, block by block!",mended:"Every block fits!",base:()=>[R(ce(1.15,1.35,.3,6),6048176,0,.12)],fit:i=>{let e=1.3-i*.17;return[R(vr(e,.6,e),[16739229,16761370,3523237,5082367,10251263][i]),R(ge(.16),16777215,0,0,e/2,[1,1,.4])]},at:i=>[0,.58+i*.61,0,[.5,-.4,.6,-.7,.3][i]],end:(i,e,t,n)=>{i.rotation.y=n[3]*(1-Eo(t,e))+Eo(t,e)*Math.PI*2}}},UT=new Rt({color:16777215,transparent:!0,opacity:.28,depthWrite:!1}),kT=new zt({vertexColors:!0}),Wb=3.2,ad=class{constructor(e,[t,n],s,r){Object.assign(this,OT[e],{id:e,x:t,z:n,grow:[],show:0}),this.group=new It,this.group.position.set(t,0,n);let a=(o,c)=>{let l=new Le(o.length>1?wn(o):o[0],c);return l.castShadow=l.receiveShadow=!0,this.group.add(l),l};if(a(this.base(),On),this.parts=[0,1,2,3,4].map(o=>{let c=a(this.fit(o),On);return c.home=this.at(o),c}),this.glass){let o=new Le(ce(.85,.85,2.75,28),new Rt({color:15268863,transparent:!0,opacity:.3,roughness:.1,depthWrite:!1}));o.position.y=1.7,this.group.add(o)}this.flame&&(this.fire=new Le(ce(.3,.02,1.3,12),new zt({color:16754237})),this.fire.visible=!1,this.group.add(this.fire)),s.add(this.group),this.set(r)}set(e){this.count=e,this.parts.forEach((t,n)=>{let[s,r,a,o]=t.home,c=n<e;t.position.set(s,r,a),t.rotation.y=o,t.scale.setScalar(1),t.material=c?this.glow?kT:On:UT,t.castShadow=c})}mend(e){this.set(Math.min(5,this.count+1)),e||(this.grow=[this.parts[this.count-1],0])}pop(e,t){t||(this.grow.length&&this.set(this.count),this.grow=[this.parts[e],0])}finale(e){e||(this.show=Wb)}animate(e,t){if(this.grow.length){let s=this.grow[1]=Math.min(1,this.grow[1]+e*2.2),[r]=this.grow;r.scale.setScalar(1+(1-s)**2*Math.cos(s*9)*1.4),r.position.y=r.home[1]+(1-s)**2*2.5,s===1&&(this.grow=[])}if(!this.show)return;this.show=Math.max(0,this.show-e);let n=1-this.show/Wb;this.parts.forEach((s,r)=>this.end(s,r,n,s.home)),this.fire&&(this.fire.visible=this.show>0,this.fire.position.set(.1,this.parts[0].position.y-.8,0),this.fire.scale.set(1,.7+Math.random()*.6,1),Math.random()<.6&&t(this.x,this.fire.position.y,this.z,[16765503,16777215,16747085],2,3)),this.fizz&&Math.random()<.5&&t(this.x,3.2,this.z,[16777215,16739229,9428223,16765503],3,7),this.show||this.set(5)}};var dl=i=>i[Math.floor(Math.random()*i.length)],Xn=(i,e)=>i+Math.floor(Math.random()*(e-i+1)),Mr=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Xn(0,t);[e[t],e[n]]=[e[n],e[t]]}return e},od=(i,e)=>e[Math.min(e.length-1,Math.max(0,(i-3)/2))],BT=[[["ant","bird","cat","dog","emu"],["beach","farm","lake","park","shop"],["gum","hill","nest","path","tree"]],[["beach","bird","boat","bridge","bush"],["cabin","cliff","corner","creek","cut"],["sand","shed","slope","spring","swamp"]],[["station","steep","stone","straight","stump"],["cascade","castle","cattle","caution","cavern"],["harbour","harvest","hazard","hedge","heritage"]]],zT=[["Mia finds a seed","She plants it in the soil","A green shoot pops up","A yellow flower opens","Bees come to visit the flower"],["A hen lays an egg","The egg starts to crack","A wet chick climbs out","Its feathers dry and fluff up","The fluffy chick goes exploring"],["Dark clouds roll in","Rain begins to fall","Puddles fill the path","The sun comes back out","The puddles dry up"],["Dad reads the cake recipe","We mix the batter","The cake bakes in the oven","We let the hot cake cool","We spread the icing on top"],["Somebody leaves the gate open","Biscuit the dog runs out","Everyone looks for Biscuit","A neighbour finds him","Biscuit comes home for dinner"],["Ruby carries her board to the sea","She paddles out past the waves","A big wave lifts her up","She rides it all the way in","She steps off onto the sand"]],qb=[["red","#e8413c",["The colour of a ripe strawberry","The colour of a stop sign","Scarlet is a shade of it"]],["orange","#ff9a3d",["Red and yellow mixed together","The colour of a ripe mandarin","Amber is a shade of it"]],["yellow","#ffd23f",["The colour of a lemon","The colour of wattle flowers","Mustard is a shade of it"]],["green","#35a35a",["Blue and yellow mixed together","The colour of fresh grass","Emerald is a shade of it"]],["blue","#3d7de0",["The colour of a clear daytime sky","It cannot be mixed from red and yellow","Navy is a shade of it"]]],Xb=[["leaf","\u{1F343}",!0],["key","\u{1F511}",!1],["apple","\u{1F34E}",!0],["spoon","\u{1F944}",!1],["beach ball","\u{1F3D0}",!0],["brick","\u{1F9F1}",!1],["toy duck","\u{1F986}",!0],["bolt","\u{1F529}",!1]];function cd(i,e,{tick:t,done:n,say:s},{keep:r,tall:a}={}){let o=0,c=0,l=ue("p","step"),h=ue("div",`slots bank ${a?"tall":""}`),u=()=>{l.textContent=i[o].ask,l.hidden=!i[o].ask};return h.append(...e.map(({text:f,colour:d})=>{let p=ze(f,()=>{if(f!==i[o].right){s(i[o].hint),++c>1&&[...h.children].find(x=>x.name===i[o].right).classList.add("hinted");return}p.classList.remove("hinted"),c=0,s(""),r||(p.disabled=!0,p.classList.add("on"),p.prepend(`${o+1}. `)),t(o),++o===i.length?n():u()});if(p.name=f,d){let x=ue("span","swatch");x.style.background=d,p.prepend(x)}return p})),u(),[l,h]}function HT(i){if(i>=7){let s=Xn(112,489);return{goal:s/10,words:`${s} tenths`,sizes:[10,1,.1]}}let e=Xn(i>=5?10:2,i>=5?16:8),t=Xn(2,9);if(i<5)return{goal:e*10+t,words:`${e} tens and ${t} ones`,sizes:[10,1]};let n=Xn(1,6);return{goal:n*100+e*10+t,words:`${n} hundreds, ${e} tens and ${t} ones`,sizes:[100,10,1]}}function GT(i,{tick:e,done:t,say:n}){let{goal:s,words:r,sizes:a}=HT(i),o=s*1.35,c=ue("div","tank"),l=ue("span"),h=ue("output","time");c.append(l);let u=0,f=0,d=x=>{u=Math.max(0,Math.round(x*10)/10),h.textContent=u,l.style.width=`${Math.min(100,u/o*100)}%`},p=ue("div","pumps");for(let x of a)p.append(ze(`\u2212 ${x}`,()=>d(u-x),"",`Take out ${x}`),ze(`+ ${x}`,()=>{d(u+x),e(Xn(0,4))},"",`Add ${x}`));return d(0),[ue("p","step",r),c,h,p,ze("Launch",()=>{if(u===s)return t();if(++f>2)return n(`You have ${u}. You need ${s}.`);n(u<s?"Not enough fuel yet. Check each part of the number.":"Too much fuel. Take some out.")},"go")]}var VT=["up","right","down","left"],ld=[[0,-1],[1,0],[0,1],[-1,0]];function WT(){let i=Xn(0,2),e=Xn(0,2),t=new Set,n=[],s=(o,c,l)=>{if(o===3&&c===e)return n.at(-1).push(1),!0;if(o<0||o>2||c<0||c>2||t.has(c*3+o))return!1;t.add(c*3+o);for(let h of Mr([0,1,2,3])){if(h===l||h===1&&o===2&&c!==e)continue;let u=[c*3+o,l];if(n.push(u),h===1&&o===2)return u.push(1),!0;if(u.push(h),s(o+ld[h][0],c+ld[h][1],(h+2)%4))return!0;n.splice(n.indexOf(u))}return t.delete(c*3+o),!1};s(0,i,3);let r=Object.fromEntries(n.map(([o,c,l])=>[o,[c,l]])),a=Array.from({length:9},(o,c)=>{let[l,h]=r[c]??dl([[0,1],[0,2]]),u=r[c]?Xn(1,(h-l+4)%4===2?1:3):Xn(0,3);return[(l+u)%4,(h+u)%4]});return{from:i,to:e,open:a,right:r}}function qT({from:i,to:e,open:t}){let n=[],s=0,r=i,a=3;for(;s>=0&&s<3&&r>=0&&r<3;){let o=r*3+s,c=t[o];if(!c.includes(a)||n.includes(o))return{lit:n,joined:!1};n.push(o);let l=c[0]===a?c[1]:c[0];s+=ld[l][0],r+=ld[l][1],a=(l+2)%4}return{lit:n,joined:s===3&&r===e}}function XT(i,{tick:e,done:t,say:n}){let s=WT(),r=ue("div","pathway"),a=s.open.map(()=>0),o=!1,c=d=>`Row ${Math.floor(d/3)+1}, tile ${d%3+1}`,l=s.open.map(([d,p],x)=>{let g=ze("",()=>u(x),"tile"),m=[[50,0],[100,50],[50,100],[0,50]];return g.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${m[d]}Q50 50 ${m[p]}" fill="none" stroke="currentColor" stroke-width="22"/></svg>`,g}),h=()=>{let{lit:d,joined:p}=qT(s);return l.forEach((x,g)=>{x.classList.toggle("on",d.includes(g)),x.firstChild.style.transform=`rotate(${a[g]*90}deg)`,x.setAttribute("aria-label",`${c(g)}, joins ${s.open[g].map(m=>VT[m]).join(" and ")}${d.includes(g)?", on the path":""}`)}),p},u=d=>{o||(s.open[d]=s.open[d].map(p=>(p+1)%4),a[d]++,e(d%5),h()&&(o=!0,t()))};for(let d=0;d<3;d++)r.append(ue("span","",d===s.from?"\u25B6":""),...l.slice(d*3,d*3+3),ue("span","",d===s.to?"\u2605":""));h();let f=d=>s.right[d].every(p=>s.open[d].includes(p));return[r,ze("Give me a clue",()=>{let d=Object.keys(s.right).find(p=>!f(p));if(!(d===void 0||o))for(n(`${c(+d)} has been turned for you.`);!f(d)&&!o;)u(+d)})]}function $T(i,{tick:e,done:t,say:n}){let s=Mr(Xb.filter(p=>p[2])),r=Mr(Xb.filter(p=>!p[2])),a=Xn(2,3),o=Mr([...s.slice(0,a),...r.slice(0,5-a)]),c=new Set,l=new Set,h=ue("p","step","Tap each thing to test it"),u=ue("div","water"),f=ue("div","slots bank");u.setAttribute("role","status");let d=ze("Record",()=>{if(o.every(([p,,x])=>x===l.has(p)))return t();n("Not quite. Look in the tank: which things are at the top?")},"go");return d.hidden=!0,f.append(...o.map(([p,x,g],m)=>ze(`${x} ${p}`,_=>{if(c.size<o.length){if(c.has(p))return;c.add(p);let v=ue("span",g?"floats":"sinks",x,{title:`${p} ${g?"floats":"sinks"}`});if(v.style.left=`${8+m*18}%`,v.setAttribute("role","img"),v.setAttribute("aria-label",`The ${p} ${g?"floats":"sinks"}.`),u.append(v),_.classList.add("done"),e(m),c.size===o.length){h.textContent="Now record it: tap everything that floated";for(let y of f.children)y.classList.remove("done"),y.setAttribute("aria-pressed",!1);d.hidden=!1}return}l.has(p)?l.delete(p):l.add(p),_.classList.toggle("on",l.has(p)),_.setAttribute("aria-pressed",l.has(p))}))),[h,u,f,d]}var jT={"word-woods":["Put up the signs","Tap the words in alphabetical order.",(i,e)=>{let t=dl(od(i,BT));return cd(t.map((n,s)=>({right:n,hint:i<5?"Say the alphabet. Which first letter comes next?":s?"When letters match, look at the next letter.":"The first letters match, so look at the second."})),Mr(t).map(n=>({text:n})),e)}],"number-nebula":["Fuel the rocket","Fill the tank to exactly this much.",GT],"math-facts":["Charge the lights","",(i,e)=>{let t=od(i,[Xn(2,5),Xn(6,9),Xn(12,15)]),n=t*Xn(0,od(i,[0,4,4])),s=[1,2,3,4,5].map(a=>n+t*a),r=new Set;for(;r.size<3;){let a=dl(s)+dl([-1,1,2]);a>0&&!s.includes(a)&&r.add(a)}return cd(s.map((a,o)=>({right:`${a}`,ask:o?`${a-t} + ${t} = ?`:`Count by ${t}s. Start at ${a}.`,hint:o?`Add ${t} to ${a-t}.`:`Tap ${a} to begin.`})),Mr([...s,...r]).map(a=>({text:`${a}`})),e)}],"story-springs":["Set the story stones","Tap what happens first, then what happens next.",(i,e)=>{let t=dl(zT);return cd(t.map((n,s)=>({right:n,hint:s?"What could only happen after the last stone?":"Which one starts the story?"})),Mr(t).map(n=>({text:n})),e,{tall:!0})}],"science-explorers":["Test and record","Which things float?",$T],"creative-corner":["Paint the rainbow","",(i,e)=>cd(qb.map(([t,,n],s)=>({right:t,ask:`${s+1}. ${od(i,n)}`,hint:"Read the clue again and picture it."})),Mr([...qb,["purple","#8a5cd6"]]).map(([t,n])=>({text:t,colour:n})),e)],"puzzle-peaks":["Join the path","Turn the tiles to join the arrow to the star.",XT]};function $b(i,e,t){let n=jT[i];return n&&{title:n[0],text:n[1],nodes:n[2](e,t)}}var KT=i=>`It starts with ${i.match(/^\W*\w?/)[0]}.`,YT={match:i=>i.split(", ")[0].replace(" \u2013 "," goes with ")+".",order:i=>`The first one is ${i.split(", ")[0]}.`,events:(i,e)=>`First: ${e.items["ABCDEFG".indexOf(i.match(/[A-G]/)?.[0])]}`,words:i=>`The first word is ${i.split(" ")[0]}.`,line:()=>null,evidence:()=>null,turn:()=>null,fix:()=>null};function jb(i,e,t=Math.random){let n=i.options[i.correct];if(!e){let a=(YT[i.way.kind]??(n.length>1?KT:()=>null))(n,i.way);return a&&{says:a}}let s=i.options.map((a,o)=>o).filter(a=>a!==i.correct),r=s[Math.floor(t()*s.length)];return{out:r,says:`I know it is not ${i.options[r]}${/[.!?]$/.test(i.options[r])?"":"."}`}}var _n=i=>document.getElementById(i),zi=i=>i&&i<20?`${i*5}c`:`$${(i/20).toFixed(2)}`,Bi=i=>`$${(i/20).toFixed(2)}`,Yb=["avatarAccessories","faces","neck"],JT=["outfits","fur","looks","voices","cheers"],ZT=[[400,"$20"],[200,"$10"],[100,"$5"],[40,"$2"],[20,"$1"],[10,"50c"],[4,"20c"],[2,"10c"],[1,"5c"]];function To({items:i},e,t){let n=i.filter(a=>a.on&&a.kind!==e?.kind);e&&n.push(e);let s=a=>n.find(o=>o.kind===a),r=a=>s(a)?.id.split("_")[1];return{skin:s("fur")?.color??t,outfit:(s("outfits")??i.find(a=>a.kind==="outfits")).color,wears:n.filter(a=>Yb.includes(a.kind)).map(a=>a.model),sky:s("backgrounds")?.id??"",trail:s("effects")?.id??"",face:r("looks"),voice:r("voices"),joy:r("cheers")}}function QT(i,e){let t=i.price;if(e<5){let a=t,o=ZT.flatMap(([c,l])=>{let h=Math.floor(a/c);return a-=h*c,Array(h).fill(l)});return{q:{question:`The ${i.name} costs ${Bi(t)}. Count out the money.`,options:[Bi(t)],way:{kind:"coins"}},hint:`One way is ${o.join(" + ")}.`,wrong(c){let l=Math.round(parseFloat(c.slice(1))*20)-t;return l<0?`${c} so far. You need ${zi(-l)} more.`:`${c} is ${zi(l)} too much.`}}}let n=[100,200,400,1e3].find(a=>a>t),s=Math.ceil(t/20)*20,r=[[s-t,s],[n-s,n]].filter(([a])=>a>0);return{q:{question:`The ${i.name} costs ${Bi(t)}. You pay with a $${n/20} note. How much change do you get?`,options:[Bi(n-t)],way:{kind:"type",before:"$",after:""}},hint:`Count up from ${Bi(t)}: ${r.map(([a,o])=>`${zi(a)} makes ${Bi(o)}`).join(", then ")}.${r.length>1?" Add those up.":""}`,wrong:a=>`Not ${a}. Try again!`}}function eA({model:i,color:e,emoji:t,kind:n}){let s=ue("span","thumb",e||i?"":t);if(s.setAttribute("aria-hidden","true"),e&&(s.style.background=e),i){let[r,a,o=128]={headphones:[130,88],bow:[260,86,152],star:[260,90,154]}[i]??{avatarAccessories:[170,66],faces:[250,92],neck:[250,141]}[n];s.style.background=`url(../assets/assets/images/heroes/${i}.webp) ${32-o/256*r}px ${28-a/256*r}px / ${r*5}px ${r}px no-repeat, #dff1ff`}return s}var os,Pt,fl="avatarAccessories",di,Jb=i=>{fl=i},tA=i=>os.items.find(e=>e.id===i),Sr=()=>_n("closet").classList.contains("on");function Zb(i,e){os=i,di=e,Pt=null,_n("closet").classList.add("on"),document.body.classList.add("shopping"),hd(),_n("cclose").onclick=di.done,_n("cclose").focus({preventScroll:!0})}function Qb(){Sr()&&(_n("closet").classList.remove("on"),document.body.classList.remove("shopping"),Pt=null)}function e_(i){os=i,Pt=Pt&&tA(Pt.id),hd(i.bought?`It is yours! You have ${Bi(i.purse)} left.`:"")}var Kb=i=>i.mine?0:i.need?1e4:i.price;function hd(i=""){_n("cpurse").textContent=Bi(os.purse),_n("ckinds").replaceChildren(...os.kinds.map(e=>{let t=ze(e.name,()=>{fl=e.id,Pt=null,di.look(null),hd(),_n("citems").scrollTop=0,_n("ckinds").querySelector(".on")?.focus({preventScroll:!0})});return t.classList.toggle("on",e.id===fl),t.setAttribute("aria-pressed",e.id===fl),t})),_n("ckinds").querySelector(".on")?.scrollIntoView({block:"nearest",inline:"center"}),_n("citems").replaceChildren(...os.items.filter(e=>e.kind===fl).sort((e,t)=>Kb(e)-Kb(t)).map(e=>{let t=e.on?"Wearing":e.mine?"Yours":e.need?`\u{1F512} ${Math.min(e.need.have,e.need.goal)} of ${e.need.goal}`:zi(e.price),n=ze("",()=>nA(e),`item${e.on?" worn":""}${e.id===Pt?.id?" on":""}`,`${e.name}, ${e.on&&!Yb.includes(e.kind)?"in use":t.replace("\u{1F512} ","")}`);return n.dataset.id=e.id,n.append(eA(e),ue("span","",e.name),ue("small",e.mine||os.purse>=e.price&&!e.need?"":"far",t)),n})),iA(i)}function nA(i){Pt=i,i.kind==="emotes"?di.move(i.id):di.look(i),di.sfx("click"),i.mine&&!i.on&&i.kind!=="emotes"&&i.kind!=="home"&&di.send("wear",{id:i.id,on:!0}),hd(),_n("citems").querySelector(`[data-id="${i.id}"]`)?.focus({preventScroll:!0})}function iA(i){let e=_n("cabout");if(e.hidden=!Pt,!Pt)return;let t=ue("p"),n=[];if(t.append(ue("b","",Pt.name),` ${i||Pt.says}`),Pt.need&&!Pt.mine){let s=ue("progress","","",{max:Pt.need.goal,value:Math.min(Pt.need.have,Pt.need.goal)});s.setAttribute("aria-label","How far you are"),n.push(ue("span","ask",`${Pt.need.ask} to earn this.`),s)}else if(Pt.mine)Pt.kind==="emotes"?n.push(ue("span","ask","Press Moves in the world to do this.")):Pt.kind==="home"?n.push(ue("span","ask","Walk to a spot on your island to put it there.")):Pt.on&&!JT.includes(Pt.kind)&&n.push(ze("Take it off",()=>{let{id:s}=Pt;Pt=null,di.send("wear",{id:s,on:!1})}));else{let s=Pt.price-os.purse;n.push(s>0?ue("span","ask",`It costs ${Bi(Pt.price)}. You have ${Bi(os.purse)}, so you need ${zi(s)} more.`):ze(`Buy for ${Bi(Pt.price)}`,()=>sA(Pt),"go"))}e.replaceChildren(t,...n)}function sA(i){let{q:e,hint:t,wrong:n}=QT(i,os.year),s=!1;di.pose("Time to pay",e,(r,a)=>{if(!s){if(r!==0){di.sfx("wrong"),_n("ptitle").textContent=n(a);return}s=!0,di.paid(),di.send("buy",{id:i.id})}}),_n("tip").hidden=!1,_n("tip").onclick=()=>{_n("phint").textContent=t,_n("tip").hidden=!0},_n("popts").append(ze("Not now",di.paid))}var $n=(i,e,t)=>new Ft(i,e,t),pl=10114342,Vs=16761370,wr=16777215,Er=16735581,ud=5082367,cs=4011360,dd={bench:()=>[R($n(1.7,.16,.6),pl,0,.6),R($n(1.7,.6,.14),pl,0,1.05,-.28),...[-.7,.7].map(i=>R($n(.16,.6,.5),8012832,i,.3)),R($n(.4,.1,.3),ud,.4,.74)],lantern:()=>[R(ce(.09,.13,1.9),cs,0,.95),R(ce(.3,.22,.6,6),16769658,0,2.15),R(ce(.04,.42,.3,6),cs,0,2.6)],telescope:()=>[...[0,1,2].map(i=>R(ce(.05,.05,1.3).rotateX(-.35).translate(0,0,.22).rotateY(i*2.094),cs,0,.62)),R(ce(.26,.18,1.5).rotateZ(1.1),8154367,0,1.5),R(ce(.3,.3,.16).rotateZ(1.1),Vs,-.62,1.82)],flag:()=>[R(ce(.06,.06,2.5),14209774,0,1.25),R($n(1.2,.75,.06),Er,.64,2.05),R(ge(.2),Vs,.64,2.05,.02,[1,1,.5])],bell:()=>[...[-.75,.75].map(i=>R($n(.16,2,.16),pl,i,1)),R($n(1.8,.18,.2),pl,0,2),R(ce(.2,.6,.85,18),Vs,0,1.35),R(ge(.17),cs,0,.85)],dice:()=>[R($n(1.2,1.2,1.2),wr,0,.6),...[[-.3,.9],[.3,.9],[-.3,.6],[.3,.6],[-.3,.3],[.3,.3]].map(([i,e])=>R(ge(.11),cs,i,e,.6)),R(ge(.17),Er,0,1.2,0)],boat:()=>[R(ge(.9),Er,0,.4,0,[1.1,.42,.55]),R($n(1.5,.08,.7),15905884,0,.62),R(ce(.05,.05,1.6),pl,0,1.4),R(new sn(.6,1.2,3),wr,.22,1.55,0,[.8,1,.15])],throne:()=>[R(ge(.75),3523194,0,.4,0,[1.1,.6,1]),R($n(1.2,1.3,.2),2792032,0,1.2,-.5),...[-.4,.4].flatMap(i=>[R(ge(.28),3523194,i,1.95,-.45),R(ge(.13),wr,i,2,-.2)]),R($n(.8,.14,.6),Vs,0,.85)],vane:()=>[R(ce(.08,.12,2),cs,0,1),...[0,1,2,3].map(i=>R($n(.95,.3,.06).translate(.5,0,.1).rotateZ(i*Math.PI/2),[Er,Vs,3523194,ud][i],0,1.95)),R(ge(.16),wr,0,1.95,.16)],magnet:()=>[R(new Rn(.62,.22,10,24,Math.PI),Er,0,1.3),...[-.62,.62].flatMap(i=>[R(ce(.22,.22,.6),Er,i,1),R(ce(.23,.23,.32),15133170,i,.55)]),R($n(1.8,.3,.7),cs,0,.2)],pencil:()=>[R(ce(.32,.32,1.6,6),Vs,0,1.2),R(ce(.32,.04,.5,6),16769720,0,.2),R(ce(.33,.33,.18,6),14209774,0,2.05),R(ce(.3,.32,.3),16748467,0,2.28)],pots:()=>[[-.6,Er,.1],[.6,ud,.1],[0,Vs,.6]].flatMap(([i,e,t])=>[R(ce(.42,.36,.75,16),wr,i,.38,t),R(ce(.36,.36,.08,16),e,i,.77,t),R(ge(.13),e,i+.2,.62,t+.36)]),snow:()=>[R(ge(.62),wr,0,.5),R(ge(.44),wr,0,1.3),R(ge(.32),wr,0,1.92),R(new sn(.08,.4,8).rotateX(Math.PI/2),16747069,0,1.92,.42),...[-.12,.12].map(i=>R(ge(.05),cs,i,2.02,.29)),R(ce(.4,.4,.14,16),Er,0,1.64),R(ce(.24,.24,.34,12),cs,0,2.3),R(ce(.4,.4,.06,12),cs,0,2.15)],kite:()=>[R(ce(.04,.04,1.9),14209774,0,.95,0),R($n(.95,.95,.06).rotateZ(Math.PI/4),16739229,0,2.3,0,[.85,1.1,1]),R($n(.45,.45,.08).rotateZ(Math.PI/4),Vs,0,2.3,.02),...[0,1,2].map(i=>R(ge(.1),[ud,Vs,3523194][i],.16*(i%2?1:-1),1.5-i*.32,.06))]};function Im(i){let e=new Le(wn([R(ce(1,1.15,.22,20),12169380,0,.06),...(dd[i]?.()??[]).map(t=>t.translate(0,.17,0))]),On);return e.castShadow=e.receiveShadow=!0,e}var Ot=(i,e,t)=>new Ft(i,e,t),ml=(i,e,t=12)=>new sn(i,e,t),Ar=10114342,Lm=15905884,cn=16761370,Tr=16777215,ti=16735581,Dm=5082367,fd=4011360,da=5218108,Ao=12169380,pd=()=>[R(ce(.6,.75,.5,8),Ao,0,.25),R(ce(.45,.5,.2,8),Tr,0,.6)],Pm=i=>{let e=new Vn(Array.from({length:10},(t,n)=>{let s=n*Math.PI/5+Math.PI/2,r=n%2?i*.48:i;return new ie(Math.cos(s)*r,Math.sin(s)*r)}));return new Ts(e,{depth:.22,bevelEnabled:!1}).translate(0,0,-.11)},rA={home_bench:dd.bench,home_lantern:dd.lantern,home_table:()=>[R(Ot(1.8,.14,.9),Lm,0,.95),...[-.6,.6].map(i=>R(Ot(.14,.95,.7),Ar,i,.47)),...[-.8,.8].map(i=>R(Ot(1.7,.12,.35),Lm,0,.5,i)),...[-.6,.6].flatMap(i=>[-.8,.8].map(e=>R(Ot(.12,.5,.28),Ar,i,.25,e))),R(ce(.2,.16,.22),ti,.4,1.13),R(ge(.2),da,-.35,1.15)],home_tent:()=>[R(ml(1.35,2,4).rotateY(Math.PI/4),16752717,0,1),R(ml(.62,1.25,3).rotateY(Math.PI),fd,0,.62,.52),R(ge(.13),cn,0,2.05)],home_swing:()=>[...[-1.05,1.05].flatMap(i=>[-.45,.45].map(e=>R(Ot(.12,2.4,.12).rotateX(e*.75).translate(0,0,e),ti,i,1.17))),R(Ot(2.3,.14,.14),ti,0,2.33),...[-.38,.38].map(i=>R(Ot(.05,1.55,.05),fd,i,1.55)),R(Ot(.95,.1,.4),cn,0,.76)],home_slide:()=>[R(Ot(.8,.12,2.1).rotateX(.72),Dm,0,.95,.35),...[-.43,.43].flatMap(i=>[R(Ot(.08,.3,2.1).rotateX(.72),ti,i,1.02,.35),R(Ot(.1,1.75,.1),ti,i,.87,-.85)]),...[.35,.8,1.25].map(i=>R(Ot(.8,.08,.12),cn,0,i,-.85)),R(Ot(.95,.1,.4),ti,0,1.72,-.68)],home_flowers:()=>[R(ce(1,1.05,.3,16),Ar,0,.15),R(ce(.9,.9,.08,16),7029286,0,.3),...[[-.5,.2,ti],[.05,.5,cn],[.55,.15,16748467],[-.15,-.4,8154367],[.45,-.45,Tr]].flatMap(([i,e,t])=>[R(ce(.03,.03,.5),da,i,.55,e),R(ge(.2),t,i,.85,e),R(ge(.09),fd,i,.87,e+.16)])],home_gum:()=>[R(ce(.16,.28,2.2),15130064,0,1.1),R(ce(.09,.12,1).rotateZ(-.7),15130064,.35,1.9),R(ge(.9),8233835,-.1,2.8,0,[1.1,.75,1]),R(ge(.6),9681021,.75,2.4,.1,[1.1,.8,1]),R(ge(.55),6984026,-.75,2.4,.15,[1,.8,1])],home_brush:()=>[R(ge(.7),da,0,.6,0,[1.2,.9,1]),...[[-.6,1,.3],[0,1.35,.1],[.6,1,.35],[-.25,.85,.75],[.35,.75,.75]].flatMap(([i,e,t])=>[R(ce(.13,.13,.5,8),15221052,i,e,t),R(ge(.13),cn,i,e+.27,t)])],home_veg:()=>[R(Ot(2,.3,1.5),Ar,0,.15),R(Ot(1.8,.08,1.3),7029286,0,.3),...[-.6,0,.6].flatMap(i=>[R(ml(.15,.3,8).rotateX(Math.PI),16747069,i,.4,.35),R(ge(.16),da,i,.62,.35),R(ge(.27),8176202,i,.5,-.3)])],home_pond:()=>[R(ce(1.15,1.2,.2,24),Ao,0,.08),R(ce(.98,.98,.08,24),6080752,0,.17),R(ge(.32),cn,-.1,.4,.1,[1.3,.85,1]),R(ge(.2),cn,.25,.72,.1),R(ml(.08,.2,6).rotateZ(-Math.PI/2),16747069,.5,.7,.1),R(ce(.24,.24,.04,10),da,-.45,.22,-.5),R(ce(.2,.2,.04,10),da,.55,.22,.5)],home_stones:()=>[[-.5,.5],[.35,.15],[-.25,-.5],[.6,-.75],[.5,.9]].map(([i,e],t)=>R(ce(.36,.4,.1,7),[Ao,13616824,11050899][t%3],i,.03,e)),home_arch:()=>[...[-.95,.95].map(i=>R(Ot(.16,1.9,.5),Tr,i,.95)),R(new Rn(.95,.11,8,20,Math.PI),Tr,0,1.85),...Array.from({length:9},(i,e)=>{let t=e*Math.PI/8;return R(ge(.2),[16748467,da,ti][e%3],Math.cos(t)*.98,1.85+Math.sin(t)*.98,.1)})],home_cup:()=>[...pd(),R(ce(.1,.3,.3),cn,0,.85),R(ce(.55,.2,.75,18),cn,0,1.35),...[-.58,.58].map(i=>R(new Rn(.22,.06,8,16),cn,i,1.4)),R(Pm(.22),Tr,0,1.38,.5)],home_statue:()=>[...pd(),R(ge(.42),cn,0,1.15,0,[1,1.05,.9]),R(ge(.42),cn,0,1.85),...[-.27,.27].map(i=>R(ge(.17),cn,i,2.2)),R(ce(.09,.09,.7).rotateZ(-.6),cn,.5,1.6),R(Pm(.32),cn,.75,2.1),R(ce(.09,.09,.5).rotateZ(-.7),cn,-.45,1.2)],home_crystal:()=>[...pd(),...[[0,1.4,.34,1.5,0],[-.35,1.05,.22,.9,.35],[.35,1,.22,.8,-.35]].map(([i,e,t,n,s],r)=>R(new Rs(t).scale(1,n/t/2,1).rotateZ(s),[8154367,3520752,16739229][r],i,e))],home_star:()=>[...pd(),R(ce(.07,.07,.6),fd,0,.95),R(Pm(.8),cn,0,1.9)],home_books:()=>[ti,Dm,3523194,cn,8154367].flatMap((i,e)=>{let t=1.5-e*.16,n=.2+e*.36,s=(e%2?.25:-.18)*(e+1)/2;return[R(Ot(t,.34,1).rotateY(s),i,0,n),R(Ot(t-.1,.24,.12).translate(.03,0,.48).rotateY(s),Tr,0,n)]})},md=(i,[e,t])=>{let n=new Le(wn(i),On);return n.position.set(e,0,t),n.castShadow=n.receiveShadow=!0,n},t_=(i,e)=>md(rA[i]?.()??[R(ce(.95,1,.1,20),13212267,0,0),...Array.from({length:8},(t,n)=>R(ge(.15),Ao,Math.cos(n*.785)*.97,.05,Math.sin(n*.785)*.97))],gr[e]);function n_(){let i=new It;return i.add(md([R(ce(11.64+.7,11.64-.2,.9,48),8313175,0,-.45),R(ce(11.64-.2,4,5,32),Ar,0,-3.4),R(ce(1.3,1.4,.06,20),14925965,0,0,pr[1]+3.4),...Array.from({length:6},(e,t)=>R(ce(.5,.55,.08,9),t%2?Ao:13616824,t%2?.3:-.3,.01,pr[1]+5+t*1.15))],[0,0]),md([R(Ot(4.2,2.6,3.4),16773328,0,1.3),R(ml(3.5,2.2,4).rotateY(Math.PI/4),5082367,0,3.7,0,[1.1,1,.95]),R(Ot(.5,1.3,.5),ti,1.2,4),R(Ot(1,1.8,.16),ti,0,.9,1.72),R(ge(.09),cn,.32,.9,1.84),R(Ot(1.4,.16,.6),Ao,0,.08,1.95),...[-1.4,1.4].flatMap(e=>[R(Ot(.95,.95,.12),Tr,e,1.45,1.7),R(Ot(.75,.75,.14),9428223,e,1.45,1.71),R(Ot(1,.22,.3),Ar,e,.86,1.82),...[-.3,0,.3].map(t=>R(ge(.15),[ti,cn,16748467][Math.round(t*3+1)],e+t,1.05,1.85))])],pr),md([R(Ot(1.9,.14,1),Lm,0,1),...[-.8,.8].flatMap(e=>[-.35,.35].map(t=>R(Ot(.12,1,.12),Ar,e,.5,t))),R(Ot(.7,.03,.5).rotateY(.2),Tr,-.1,1.09,.1),R(ce(.15,.13,.3),Dm,.65,1.22,-.15),...[-.05,.05].map((e,t)=>R(ce(.025,.025,.5).rotateZ(e*5),t?ti:cn,.65+e,1.5,-.15)),R(ce(.35,.35,.1,14),ti,0,.55,1.1),R(ce(.08,.1,.5),Ar,0,.25,1.1)],mr)),i}var Rr={"word-woods":{parts:["Last night a purple storm blew over the islands. We call it the Muddle. It mixed up all our words! Will you help me find them?","The words are waking up! But travellers are tired from walking in circles. What shall we make for them?","I saw someone in a pointy hat hiding letters behind the big tree. Let us find the last ones, quick!","The crystal is whole! Now, about that pointy hat. The Muddler is over by the path. I think the storm muddled them too."],end:"The woods are full of words again. The storm blew off to Number Nebula. Please follow it, explorer!",clue:'I was in the storm, and I heard a voice. It said, "Nobody ever asks me to play."',picks:{bench:["A reading bench","Everyone loves your reading bench. A wombat fell asleep on it."],lantern:["A tall lantern","Your lantern glows all night. Nobody gets lost now."]}},"number-nebula":{parts:["You made it! The Muddle shook the sky, and my numbers fell out of the stars. Can you help me pick them up?","The sky is brighter already! I want to watch where that storm goes. What should we put on the moon?","Strange. I found footprints up here. One set, hopping, all alone. Let us find the last numbers and see where they go.","Every star is back! But someone keeps counting out loud, and it is all wrong. Go and see Count Calamity."],end:"One, two, three, all the stars are home. The storm is spinning towards Maths Facts now.",clue:"I saw those footprints too. Somebody was playing hopscotch by themselves.",picks:{telescope:["A telescope","I saw the storm through your telescope. It looks smaller today!"],flag:["A moon flag","Your flag is easy to see from space. Three rockets waved at it!"]}},"math-facts":{parts:["Oh, hello! The Muddle rolled right through my counting lights. Now nothing adds up. Can you help me count again?","Much better! Now everyone needs to hear that the numbers are back. What should we use?","I found an old score card in the grass. Player one has 100 points. There is no player two. Who plays a game alone?","All my lights are lit! But Baron Takeaway still has the answers in a sack. Go and win them back."],end:"It all adds up again! The storm has blown down to Story Springs. Mind your step, it is wet there.",clue:"The score card fell out of the storm. I think somebody wanted a player two.",picks:{bell:["A big bell","Ding! Your bell rings once for every sum we get right."],dice:["A giant dice","We roll your giant dice every morning. It landed on six today!"]}},"story-springs":{parts:["Ribbit! The Muddle tipped all my stories into the water. The pages are everywhere. Can you help me fish them out?","The stories are drying nicely. While we wait, let us make something for the spring. What would you like?",'This page is odd. "Once there was a champion who always won. Then everybody stopped playing." The rest is missing.',"We have nearly every page! The Page Nabber has the last ones. Go and ask for them. You know how to be kind and brave."],end:"Every story has its ending again. All but one. The storm went to Science Explorers, and so did the rest of that page.",clue:"I read the page about the champion. It made me sad, so I hid it.",picks:{boat:["A little boat","Three ducks took your boat for a sail. They want to buy tickets now."],throne:["A frog throne","I sit on your throne to read. I feel very important."]}},"science-explorers":{parts:["Careful, that is hot! The Muddle mixed up my whole lab. A good scientist tests one thing at a time. Will you help?","Good testing! If we want to understand this storm, we need a tool. What should we build?","I have tested one drop of the storm. It is not magic at all. It is one part cross and nine parts sad.","My lab is working! But Professor Fizzle has the wrong instructions, and things keep going pop. Can you help them?"],end:"Now I know. You cannot fight a storm made of sadness. You have to cheer it up. It has gone to Creative Corner.",clue:"I looked at the storm up close. There was somebody in the middle of it, sitting down.",picks:{vane:["A wind spinner","Your spinner shows where the storm is going. It is slowing down!"],magnet:["A giant magnet","Your magnet pulled a lost spoon right out of the storm!"]}},"creative-corner":{parts:["The Muddle washed all my colours away! I can only paint grey clouds. Will you help me bring the colours home?","Oh, look at that blue! Let us make something so bright that the storm can see it. What will it be?","I painted the storm today. In the middle there is somebody with a crown. I think they are waving at us.","So many colours! But Blot keeps spilling ink. I do not think it is on purpose. Will you talk to them?"],end:'We painted the storm a card. It says "Come and play". It blew up to Puzzle Peaks, so the answer must be there.',clue:"Somebody with a crown gave me the ink. They wanted a friend, but they did not know what to say.",picks:{pencil:["A giant pencil","Everyone draws with your giant pencil. It takes four of us!"],pots:["Paint pots","Your paint pots never run out. I have painted my own feet!"]}},"puzzle-peaks":{parts:["Ho there! The Muddle knocked my puzzles down the mountain. I need a clever friend to help me put them back.","Strong thinking! It is cold and quiet up here. What would cheer the place up?","I put the clues in a row. A voice. Footprints. A game for two. A crown. They all point the same way. Can you see it?","The tower stands! The Tangler has tied the last clue in a knot. Go and help them undo it."],end:"The answer is the Adventure Arena. Somebody there has been waiting for you a long time. Go on, hero!",clue:"I followed one thread all the way to the end. It goes to the Adventure Arena.",picks:{snow:["A snow friend","Your snow friend is a good listener. I tell it all my riddles."],kite:["A bright kite","Your kite flies over the whole mountain. The storm stopped to look!"]}}},Nm=i=>i.replace(/^A /,"").toLowerCase(),aA="adventure-arena",oA=["No","One","Two","Three","Four","Five","Six","Seven"];function i_(i,e){let t=i[e],n=Rr[t.id],s=t.crystal??0;if(t.id===aA){let c=i.filter(f=>Rr[f.id]),l=c.filter(f=>f.boss?.beaten).length,h=c.map(f=>Rr[f.id].picks[f.pick]?.[0].toLowerCase()).filter(Boolean),u=h.length>1?`${h.slice(0,-1).join(", ")} and ${h.at(-1)}`:h[0];return{title:"The last chapter",says:t.boss?.beaten?`You asked the champion to play, and the storm just stopped. It was only a very bad day that got too big.${u?` Look what you leave behind: ${u}.`:""}${l<c.length?" Some islands still need you, though!":" Thank you, hero of every island!"}`:l===c.length?"You followed every clue! The Shadow Champion always won, so nobody would play. They have been alone up here. Will you play with them?":`The storm began right here. ${oA[l]} of the seven bosses ${l===1?"is":"are"} your friend${l===1?"":"s"} so far. Each one remembers a clue.`}}if(!n)return null;let r=n.picks[t.pick],a=s>0&&!r,o=t.boss?.beaten&&s>=3?4:a?1:Math.min(s,3);return{title:`Chapter\xA0${e+1}, ${o===4?"the\xA0end":`part\xA0${o+1}`}`,says:o===4?n.end:o===1&&r?`${n.parts[1].match(/^.*?[.!?]/)[0]} Thank you for the ${Nm(r[0])}. Let us find some more letters.`:o===2&&r?`${r[1]}

${n.parts[2]}`:n.parts[o],picks:a?Object.entries(n.picks).map(([c,[l]])=>[c,l]):null}}var oe=i=>document.getElementById(i),yt=(i,e={})=>parent.postMessage({bb:i,...e},location.origin),ft=i=>{if(q.sound)try{parent.BBSounds.play(i)}catch{}},Gm=1.5,Ad=8.5,lA=34,hA=13.5,Cr=new I(Math.SQRT1_2,0,-Math.SQRT1_2),fa=new I(Math.SQRT1_2,0,Math.SQRT1_2),r_={"":[4169200,14086655],bg_space:[854842,7028640],bg_rainbow:[6011135,16770035],bg_ocean:[688068,11137262],bg_forest:[2920298,15005637],bg_castle:[15764061,16770744]},m_={effect_sparkles:[16777215,16769126],effect_fireworks:[16731469,16761370,5090303],effect_rainbow:[16735581,16754237,16769357,6279272,5090303,11566335],effect_stars:[16765503]},q={sound:!1,zones:[]},An=!0,Vm=!1,eg=!0,Mn;try{Mn=new Bu({antialias:!0,powerPreference:"high-performance"})}catch(i){throw yt("failed",{why:String(i)}),i}document.body.prepend(Mn.domElement);Mn.shadowMap.enabled=!0;Mn.shadowMap.autoUpdate=!1;Mn.toneMapping=Bc;var it=new Xr,g_=new bo(Mn);it.environment=g_.fromScene(new qu,.04).texture;it.environmentIntensity=.4;g_.dispose();var Bn=new pn(42,1,.1,260),uA=new Gu().setMeshoptDecoder(Zx),Fm=new Map;async function x_(i,e=4){try{return await uA.loadAsync(`models/${i}.glb`)}catch(t){if(e<=1)throw t;return await new Promise(n=>setTimeout(n,400*(5-e))),x_(i,e-1)}}var Wm=i=>(Fm.has(i)||Fm.set(i,x_(i).then(e=>e.scene)),Fm.get(i)),ni=new na(16773328,2.9);ni.castShadow=!0;ni.shadow.mapSize.set(2048,2048);Object.assign(ni.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:90});ni.shadow.normalBias=.04;it.add(ni,ni.target,new Dc(14676479,11901574,1.25));var jn=(i,e={})=>new Rt({color:i,roughness:.6,...e}),Oo=(i,e,t,n,s,r=it)=>{let a=new Le(i,e);return a.position.set(t,n,s),a.castShadow=a.receiveShadow=!0,r.add(a),a},dA=new Ie(4860554);function b_(i,e){let t=g=>i.reduce((m,_)=>m+(g?_.geometry.attributes[g]:_.geometry.index).count,0),n=t("position"),s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint8Array(n*4),c=new Uint8Array(n*4),l=new Uint32Array(t()),h=new I,u=new Ze,f=0,d=0;for(let g of i){let{position:m,normal:_}=g.geometry.attributes,v=g.material.color,y=g;for(;!e.includes(y);)y=y.parent;let w=e.indexOf(y);u.getNormalMatrix(g.matrixWorld);for(let M of g.geometry.index.array)l[d++]=f+M;for(let M=0;M<m.count;M++,f++)h.fromBufferAttribute(m,M).applyMatrix4(g.matrixWorld).toArray(s,f*3),h.fromBufferAttribute(_,M).applyMatrix3(u).normalize().toArray(r,f*3),v.toArray(a,f*3),o[f*4]=w,c[f*4]=255}let p=new At().setIndex(new an(l,1)),x=(g,m,_,v)=>p.setAttribute(g,new an(m,_,v));return x("position",s,3),x("normal",r,3),x("color",a,3),e.length>1&&(x("skinIndex",o,4),x("skinWeight",c,4,!0)),p}function fA(i,e){i.updateMatrixWorld(!0);let t=[i,...e],n=[];i.traverse(r=>{r.isMesh&&n.push(r)});let s=new ir(b_(n,t),pA);return s.bind(new jr(t),new $e),s.computeBoundingSphere(),s.boundingSphere.radius*=1.3,s.castShadow=s.receiveShadow=!0,i.visible=!1,s}var pA=cl(jn(16777215,{vertexColors:!0,roughness:.55}),"fur"),mA=cl(jn(16777215,{vertexColors:!0,roughness:.75}),"land"),Rd=class i{static async make(e,t={}){let n=[t.accessory??[]].flat(),[s,...r]=await Promise.all([Wm(e),...n.map(a=>Wm(a).catch(()=>null))]);return new i(s,t,r,e)}constructor(e,{skin:t,outfit:n,shadow:s,face:r,voice:a,joy:o},c,l){this.root=new It;let h=e.clone(!0);h.rotation.y=-Math.PI/4,this.root.add(h),this.part={},this.eyes=[],h.traverse(u=>{if(/^(body|head|armL|armR|legL|legR|tail|earL|earR)$/.test(u.name)&&(this.part[u.name]=u),u.name.startsWith("eye")&&(this.eyes.push(u),u.userData.y=u.scale.y),!u.isMesh)return;if(s){u.material=u.material.clone(),u.material.color.lerp(dA,.72);return}let f={skin:t,outfit:n}[u.material.name];f&&(u.material=u.material.clone(),u.material.color.set(f),wA(u.material.color))}),this.base=this.part.body?.position.y??0;for(let u of c)for(let f of["head","body"]){let d=u?.getObjectByName(`${f}Mesh`);d&&this.part[f]?.add(d.clone(!0))}this.face=mb(this.part.head,l,r),this.root.add(fA(h,[...Object.values(this.part),...this.eyes,this.face.mouth,...this.face.brows])),this.voice=(gA[l]??1)*(xA[a]??1),this.tone=a==="robot"?"square":void 0,this.joy=bA[o],this.habit=_A[l],this.speech=null,this.fidget=3+Math.random()*6,this.phase=Math.random()*9,this.age=this.phase,this.cheer=this.wave=this.land=0,this.think=!1,this.stare=0,this.body=h,this.rest=h.quaternion.clone(),this.act=null,this.pose={split:0,legL:0,legR:0,swingL:0,swingR:0,liftL:0,liftR:0,nod:0,tip:0,turn:0,lean:0,bob:0,squash:0,ears:0,open:0,wide:1,brow:0,frown:0}}say(e,t){return this.speech=new ed(e,t),this.speech}animate(e,t,n){let s=Math.min(t/Ad,1);this.phase+=e*(s>.05?5+s*7:0),this.age+=e,this.wasUp&&!n&&(this.land=.28),this.wasUp=n;for(let w of["cheer","wave","land"])this[w]=Math.max(0,this[w]-e);let r=Math.sin(this.phase),a=this.age,o={split:0,legL:r*(.35+s*.65)*Math.min(s*4,1),legR:0,swingL:Math.sin(a*2.2)*.06,swingR:-Math.sin(a*2.2)*.06,liftL:0,liftR:0,nod:0,tip:Math.sin(a*1.1)*.05,turn:this.stare,lean:s*.2,bob:s>.05?Math.abs(r)*(.04+s*.1):Math.sin(a*2.2)*.02,squash:s>.05?0:Math.sin(a*2.2)*.012,ears:s>.05?-.35-Math.abs(r)*.25:Math.max(0,Math.sin(a*.9)-.93)*7*Math.sin(a*26),open:0,wide:1,brow:0,frown:0};o.legR=-o.legL,s>.05&&(o.swingL=-o.legL*.9,o.swingR=o.legL*.9);let c=16,l=null;if(n)Object.assign(o,{legL:.75,legR:-.55,liftL:-1.9,liftR:1.9,swingL:0,swingR:0,lean:.12,squash:.07,bob:0,ears:.5,open:.55,wide:.6,brow:1});else if(this.cheer&&this.joy)l=this.joy(o,a);else if(this.cheer){let w=Math.abs(Math.sin(a*9));Object.assign(o,{liftL:-1.75+Math.sin(a*18)*.3,liftR:1.75-Math.sin(a*18)*.3,nod:-.18,bob:w*.08,squash:w*.08-.03,ears:w*.5,open:.75+w*.25,wide:1.15,brow:.8}),l={up:w*.25}}else this.wave?Object.assign(o,{liftR:1.65+Math.sin(a*13)*.4,swingR:0,tip:-.16,open:.3+Math.max(0,Math.sin(a*9))*.35,wide:1.1,brow:.7}):this.think&&s<.05&&Object.assign(o,{swingR:-1.9,liftR:0,tip:.22,nod:Math.sin(a*1.6)*.06-.08,wide:.6,brow:.5,frown:.5});let h=this.speech;if(this.act?.idle&&(h||this.cheer||this.wave||this.think)&&(this.act=null),h){let w=h.at;[o.open,o.wide]=h.step(e),Math.floor(w/4)!==Math.floor(h.at/4)&&!h.aloud&&o.open>.1&&yA(this.voice,this.tone),s<.05&&!this.cheer&&!this.wave&&(o.liftL=-.25-Math.max(0,Math.sin(a*2.6))*.55,o.liftR=.25+Math.max(0,Math.sin(a*2.6+2.4))*.55,o.swingL=o.swingR=-.55,o.nod=Math.sin(a*5.2)*.05,o.tip=Math.sin(a*1.9)*.1,o.brow=.4+Math.sin(a*2.3)*.5),h.done&&(this.speech=null)}s>.05||n||h||this.act||this.think||this.cheer||this.wave?this.fidget=Math.max(this.fidget,3):!q.reduceMotion&&(this.fidget-=e)<0&&(this.fidget=6+Math.random()*8,this.act={name:this.habit&&Math.random()<.4?this.habit:a_[Math.floor(Math.random()*a_.length)],at:0,idle:!0});let{spin:u=0,flip:f=0,up:d=0,nap:p=!1}=l??{};if(this.act&&((s>.05||n)&&!this.act.air||(this.act.at+=e)>=o_[this.act.name][0])&&(this.act=null),this.act){let[w,M]=o_[this.act.name];({spin:u=0,flip:f=0,up:d=0,nap:p=!1}=M(o,this.act.at/w,this.act.at)??{})}this.land&&!n&&(o.squash-=Math.sin(this.land/.28*Math.PI)*.2,c=30);let x=this.pose,g=1-Math.exp(-e*c);for(let w in o)x[w]+=(o[w]-x[w])*g;let m=(w,M)=>this.part[w]?.quaternion.copy(M);m("legL",Ir.setFromAxisAngle(fa,-x.split).multiply(Pr.setFromAxisAngle(Cr,x.legL))),m("legR",Ir.setFromAxisAngle(fa,x.split).multiply(Pr.setFromAxisAngle(Cr,x.legR))),m("armL",Ir.setFromAxisAngle(fa,x.liftL).multiply(Pr.setFromAxisAngle(Cr,x.swingL))),m("armR",Ir.setFromAxisAngle(fa,x.liftR).multiply(Pr.setFromAxisAngle(Cr,x.swingR))),m("head",Ir.setFromAxisAngle(Um,x.turn).multiply(Pr.setFromAxisAngle(fa,x.tip)).multiply(MA.setFromAxisAngle(Cr,x.nod))),m("tail",Ir.setFromAxisAngle(Um,Math.sin(s>.05?this.phase:a*(this.cheer||this.wave?12:3.4))*.35)),m("earL",Ir.setFromAxisAngle(Cr,-x.ears*.5).multiply(Pr.setFromAxisAngle(fa,-x.ears*.35))),m("earR",Ir.setFromAxisAngle(Cr,-x.ears*.5).multiply(Pr.setFromAxisAngle(fa,x.ears*.35))),gb(this.face,x.open,x.wide,x.brow,x.frown),this.body.quaternion.setFromAxisAngle(Um,u).multiply(this.rest).multiply(Pr.setFromAxisAngle(Cr,x.lean+f)),this.body.position.set(0,f?1.1:0,0),f&&this.body.position.sub(vA.set(0,1.1,0).applyQuaternion(this.body.quaternion)),this.body.position.y+=d,this.body.scale.set(1-x.squash*.5,1+x.squash,1-x.squash*.5),this.part.body&&(this.part.body.position.y=this.base+x.bob);let _=a%9.3,y=p||_<.14||_>4&&_<4.12||_>4.24&&_<4.36?.15:(this.cheer?.72:1+x.brow*.08)*(this.face.look.lid??1);for(let w of this.eyes)w.scale.y=w.userData.y*y}},Om=i=>Math.sin(i*Math.PI),gA={bear:.75,wolf:.85,tiger:.85,dragon:.8,deer:1.2,fox:1.15,rabbit:1.5,cat:1.4,penguin:1.3,koala:.95,panda:.9,owl:1,otter:1.35,quokka:1.55,platypus:1.1,turtle:.7,kangaroo:1.05,echidna:1.2,wombat:.8,kookaburra:1.45,cockatoo:1.6,devil:.9,lizard:1.25,emu:.85},xA={deep:.6,squeaky:1.6,robot:.7},bA={pump:(i,e)=>{let t=Math.max(0,Math.sin(e*9));return Object.assign(i,{liftR:2.7,swingR:-t*.5,liftL:-.5,swingL:-.9,tip:-.12,nod:-.1,open:.5+t*.5,wide:1.15,brow:.6,squash:t*.08}),{up:t*.35}},hops:(i,e)=>{let t=Math.abs(Math.sin(e*6));return Object.assign(i,{swingL:-1.5,swingR:-1.5,legL:-t*.7,legR:-t*.7,squash:t*.12-.07,open:.4+t*.4,wide:1.1,brow:.8,ears:.8-t*1.6}),{up:t*.9}},wiggle:(i,e)=>{let t=Math.sin(e*11);return Object.assign(i,{tip:t*.3,liftL:-1.1-t*.5,liftR:1.1-t*.5,legL:t*.35,legR:-t*.35,open:.6,wide:1.25,brow:.7,bob:Math.abs(t)*.1}),{spin:t*.45}}},_A={fox:"spin",deer:"dance",cat:"nap",wolf:"star_jump",dragon:"flip",penguin:"dance",otter:"spin",panda:"nap",rabbit:"star_jump",tiger:"stretch",quokka:"dance",koala:"nap",owl:"bow",platypus:"robot",turtle:"yawn",bear:"dance",kangaroo:"hop",echidna:"scratch",wombat:"nap",kookaburra:"dance",cockatoo:"bow",devil:"spin",lizard:"star_jump",emu:"look"},yA=(i,e)=>{if(q.sound)try{parent.BBSounds.voice(i,e)}catch{}},pa=i=>Math.min(1,i*5,(1-i)*5),a_=["look","look","stretch","yawn","scratch","tap","sway","hop"],o_={look:[3.2,(i,e,t)=>{let n=Math.sin(e*Math.PI*2);Object.assign(i,{turn:n*.85,tip:0,brow:Math.abs(n)*.8,ears:Math.abs(n)*.4})}],stretch:[2.6,(i,e,t)=>{let n=pa(e);Object.assign(i,{liftL:-2.7*n,liftR:2.7*n,nod:-.25*n,squash:.09*n,tip:Math.sin(t*3)*.1*n,brow:n})}],yawn:[2.8,(i,e)=>{let t=pa(e);return Object.assign(i,{swingR:-2*t,nod:-.22*t,open:t,wide:.8,brow:t,ears:-.6*t,squash:.04*t}),{nap:t>.9}}],scratch:[2.2,(i,e,t)=>{let n=pa(e);Object.assign(i,{liftR:2.45*n,swingR:Math.sin(t*26)*.22*n,tip:.28*n,wide:1.15,frown:-.3*n})}],tap:[2.4,(i,e,t)=>{Object.assign(i,{legR:-Math.max(0,Math.sin(t*13))*.32,liftL:-.45*pa(e),liftR:.45*pa(e),turn:.3*pa(e)})}],sway:[3.6,(i,e,t)=>{let n=Math.sin(t*3.5)*pa(e);return Object.assign(i,{tip:n*.24,liftL:-.35-n*.35,liftR:.35-n*.35,wide:1.15,brow:.4}),{spin:n*.18}}],hop:[1.2,(i,e)=>{let t=Math.abs(Math.sin(e*Math.PI*2));return Object.assign(i,{liftL:-t,liftR:t,open:t*.5,wide:1.1,brow:t,ears:.6-t}),{up:t*.45}}],bow:[1.7,(i,e)=>{Object.assign(i,{lean:Om(e)*.42,nod:Om(e)*.3,swingR:-1.1,liftR:-.5})}],spin:[1.3,(i,e)=>(Object.assign(i,{liftL:-1.3,liftR:1.3,bob:.06}),{spin:e*e*(3-2*e)*Math.PI*4})],nap:[4.5,(i,e,t)=>(Object.assign(i,{legL:-1.45,legR:-1.45,tip:.42,nod:.3+Math.sin(t*2)*.05,swingL:-.5,swingR:-.5,squash:Math.sin(t*2)*.03,open:.25+Math.sin(t*2)*.2,wide:.6,ears:-.8}),{up:-.3*Math.min(1,e*9,(1-e)*9),nap:!0})],star_jump:[2.1,(i,e,t)=>{let n=Math.abs(Math.sin(t*Math.PI/.7));return Object.assign(i,{liftL:-2*n,liftR:2*n,split:.6*n,swingL:0,swingR:0}),{up:n*.75}}],dance:[4.2,(i,e,t)=>{let n=Math.sin(t*7.5);return Object.assign(i,{tip:n*.25,liftL:-.9-n*.9,liftR:.9-n*.9,legL:Math.max(0,n)*-.7,legR:Math.max(0,-n)*-.7,bob:Math.abs(n)*.14,squash:Math.abs(n)*.05}),{spin:Math.sin(t*3.75)*.5*Math.min(1,e*9,(1-e)*9)}}],robot:[3.6,(i,e,t)=>{let n=Math.floor(t/.45),s=n%2;Object.assign(i,{swingL:s?-1.57:0,swingR:s?0:-1.57,turn:[-.6,0,.6,0][n%4],tip:0,legL:s?-.4:0,legR:s?0:-.4,squash:0,bob:0})}],flip:[.95,(i,e)=>(Object.assign(i,{legL:-1.2,legR:-1.2,swingL:-.8,swingR:-.8}),{up:Om(e)*2,flip:-(e*e*(3-2*e))*Math.PI*2})]},vA=new I,Um=new I(0,1,0),Ir=new Jt,Pr=new Jt,MA=new Jt;function Fd(i,e,t){if(pi<0&&!Un)return 1/0;let n=Un?kn:ds[pi],s=1/0;for(let[r,a,o,c]of sl[Un?"home":q.zones[pi].id]){let l=n.x+r-i.x,h=n.z+a-i.z,u=l*Math.sin(e)+h*Math.cos(e);c||o<t||u<0||Math.abs(l*Math.cos(e)-h*Math.sin(e))>Math.max(o,1.2)||(s=Math.min(s,u-o))}return s}var Lt=null;function Od(i){let e=G.clone().add(i).multiplyScalar(.5),t=Math.atan2(i.x-G.x,i.z-G.z)+Math.PI/2,n=r=>Math.abs(Math.atan2(Math.sin(r-vn),Math.cos(r-vn))),s=[t,t+Math.PI].sort((r,a)=>n(r)-n(a)).find(r=>Fd(e,r,0)>14);s!==void 0&&(No=Lt={mid:e,yaw:s,at:i})}function SA(i){let e=G.x-i.at.x,t=G.z-i.at.z,n=Math.hypot(e,t)<5.5&&i!==Ve,s=Math.atan2(e,t)-i.a.root.rotation.y;i.a.stare=n?ei.clamp(Math.atan2(Math.sin(s),Math.cos(s)),-.9,.9):0,n&&!i.near&&!i.boss&&!rt&&(i.a.wave=1.5),Lt&&i.at===Lt.at&&(i.a.stare*=.25),i.near=n}var wA=i=>{let e=i.getHSL({},Nt);e.l<.16&&i.setHSL(e.h,e.s,.16,Nt)},EA=i=>(i.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),i),Ti=i=>new I(...li(i)),ba=[],Tl=[],Po=[],Vo=[],rn=[],Uo=[],ds=[],et,Md=null,tg,qm,Xm,_a=[],jt=new I,G=new I,Hi=!0,Gi=0,pi=-1,yn=null;function Ud(i,e="#fff",t="#2b1c50",n=7){let s=document.createElement("canvas");s.width=512,s.height=128;let r=s.getContext("2d");r.fillStyle=t,r.beginPath(),r.roundRect(4,4,504,120,44),r.fill(),r.lineWidth=8,r.strokeStyle=e,r.stroke();let a=62;do r.font=`600 ${a}px Fredoka, sans-serif`;while(r.measureText(i).width>450&&--a>20);r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,68);let o=new ar(s);o.colorSpace=Nt;let c=new fc(new to({map:o}));return c.scale.set(n,n/4,1),c}var Ws;function ng(i){Ws&&(it.remove(Ws),Ws.traverse(c=>{c.geometry?.dispose(),c.material?.dispose()})),Ws=new It,it.add(Ws);let[e,t]=(r_[i]??r_[""]).map(c=>new Ie(c)),n=new Le(new Yn(200,24,16),new Jn({side:gn,depthWrite:!1,uniforms:{top:{value:e},low:{value:t},edge:{value:i==="bg_space"?-.6:0}},vertexShader:"varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying float h; uniform vec3 top, low; uniform float edge; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(edge, .4, h)), 1.);
#include <colorspace_fragment>
}`}));n.onBeforeRender=()=>n.position.copy(Bn.position),n.frustumCulled=!1,Ws.add(n),it.fog=new dc(t,55,150);let s=i==="bg_space",r=s?150:70,a=new nn(new As(1,s?0:1),s?new zt({color:16773808,fog:!1}):jn(16777215,{roughness:1,emissive:10467532,emissiveIntensity:.35}),r),o=new $e;for(let c=0;c<r;c++){let l=Math.floor(c/5),h=Math.sin(l*12.99)*.5+.5;s?o.makeScale(.18,.18,.18).setPosition(Math.random()*310-20,Math.random()*60-30,-30-Math.random()*40):o.makeScale(3.4-c%5*.35,2-c%5*.18,2.2).setPosition(l*20-12+(c%5-2)*2.4,(l%2?-13:9)+c%3*.7+h*4,-42-h*14),a.setMatrixAt(c,o)}Ws.add(a),i==="bg_rainbow"&&m_.effect_rainbow.forEach((c,l)=>{let h=new Le(new Rn(46-l*2.1,1.05,8,60,Math.PI),new zt({color:c,fog:!1}));h.position.set(130,-16,-60),Ws.add(h)}),s||Ws.add(Ub(e,t)),tg=a}var TA=new Vt(.42,.42,.13,24).rotateX(Math.PI/2),AA=jn(16761370,{metalness:.35,roughness:.25,emissive:9065728,emissiveIntensity:.35});function __(i,e,t){if(!q.coins)return;let n=Oo(TA,AA,i,e,t);Po.push(n),Uo.push(n)}var km;function RA(i,e,t,n){km??(km=(()=>{let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d");o.fillStyle="#ffb800",o.fillRect(0,0,128,128),o.strokeStyle="#a65c00",o.lineWidth=12,o.strokeRect(6,6,116,116),o.fillStyle="#fff",o.font="600 96px Fredoka, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("?",64,70);let c=new ar(a);return c.colorSpace=Nt,c})());let r={m:Oo(new Ft(1.7,1.7,1.7),jn(16777215,{map:km,emissive:16758784,emissiveIntensity:.12}),i,5.1,e),id:`bridge-${t}`,zone:t,bump:0,done:n};n&&y_(r),Vo.push(r)}var y_=i=>{i.done=!0,i.m.material=jn(11569754)};function v_(i){let e=Ti(i),t=Ti(i+1),n=t.clone().sub(e).normalize(),s=e.distanceTo(t),r=q.zones[i+1].unlocked,a=new I(-n.z,0,n.x),o=new It;it.add(o),ba[i]={a:e,b:t,dir:n,len:s,open:r,group:o};let c=11.64+.1,l=s-11.64-.1,h=Math.round((l-c)/.95),u=new nn(new Ft(.82,.3,3.5),jn(16777215),h),f=new Jt().setFromAxisAngle(new I(0,1,0),-Math.atan2(n.z,n.x)),d=new $e,p=new I(1,1,1),x=new Ie;for(let M=0;M<h;M++){let b=e.clone().addScaledVector(n,c+(M+.5)*(l-c)/h);b.y=-.15,u.setMatrixAt(M,d.compose(b,f,p)),u.setColorAt(M,x.set(r?[13206852,12154426,14062927][M%3]:10129290))}u.castShadow=u.receiveShadow=!0,o.add(u);let g=new Vt(.14,.16,1.3,12),m=jn(8012832),_=new nn(g,m,6),v=new nn(new Vt(.06,.06,l-c,8).rotateZ(Math.PI/2),jn(15916982),2),y=(M,b,E)=>e.clone().addScaledVector(n,b).addScaledVector(a,M*1.8).setY(E);[-1,1].forEach((M,b)=>{[c,(c+l)/2,l].forEach((E,L)=>_.setMatrixAt(b*3+L,d.makeTranslation(y(M,E,.45)))),v.setMatrixAt(b,d.compose(y(M,s/2,.95),f,p))}),_.castShadow=v.castShadow=!0,o.add(_,v);let w=e.clone().addScaledVector(n,s/2);if(r){RA(w.x,w.z,i,q.done.includes(`bridge-${i}`));for(let M of[-4,-2.6,2.6,4]){let b=w.clone().addScaledVector(n,M);__(b.x,1.2,b.z)}}else{let M=e.clone().addScaledVector(n,c+1.6);Oo(new Ft(.35,1.9,3.7),jn(9133302),M.x,.95,M.z,o).quaternion.copy(f);let E=q.zones[i+1].required,L=Ud(`Needs ${E} stars`,"#ffd23f","#2b1c50",6);L.position.set(M.x,5,M.z),o.add(L)}}async function M_(i){let e=q.zones[i],t=Ti(i),n=(await Wm(e.id)).clone(!0);e.unlocked||n.traverse(c=>{if(!c.isMesh)return;c.material=c.material.clone();let l=c.material.color.getHSL({},Nt);c.material.color.setHSL(l.h,l.s*.4,l.l*.85+.06,Nt)}),n.updateMatrixWorld(!0);let s=[];n.traverse(c=>{c.isMesh&&!c.material.transparent&&!c.material.metalness&&!c.material.emissive.getHex()&&s.push(c)});let r=new Le(b_(s,[n]),mA);if(s.forEach(c=>c.removeFromParent()),n.add(r),EA(n),n.rotation.y=-Math.PI/4,n.scale.setScalar(3),n.position.set(t.x,-.11*3,t.z-3),it.add(n),Tl.push(n),e.id==="story-springs"){let c=Bb(11.64-2);c.position.set(t.x,0,t.z+11.64),it.add(c)}let a=Ud(e.name,"#fff",e.color,9);if(a.position.set(t.x,14.6,t.z-3),it.add(a),e.parts=[n,a],e.sign=a,!e.unlocked)return;let o=Oo(new Vt(1.3,1.45,.5,40),jn(16765503,{emissive:16757504,emissiveIntensity:.5}),t.x+ks(e.id)[0],.12,t.z+ks(e.id)[1]);o.castShadow=!1,e.pad=o.position;for(let c=0;c<16;c++){let l=c*Math.PI/8+.2,h=Math.cos(l)*9.6,u=Math.sin(l)*9.6;ki(e.id,h,u)&&__(t.x+h,1.2,t.z+u)}CA(i)}var Nr=[];function CA(i){let e=q.zones[i],t=Ti(i),n=(o,[c,l])=>(o.position.set(t.x+c,0,t.z+l),it.add(o),o);e.gem=n(Sb(e.color,e.crystal??0),nl(e.id)),_a.push(n(Cb(16735379),mm(e.id))),Us(e.id)&&(e.site=new ad(e.id,[t.x+Us(e.id)[0],t.z+Us(e.id)[1]],it,e.crystal?5:0)),la(e.id)&&(e.keep=n(Im(e.pick),la(e.id))),ob(e.id).forEach((o,c)=>{let l=`muddlet-${i}-${c}`,h=q.done.includes(l);Nr.push({id:l,zone:i,done:h,home:o,wait:c,m:n(bm(c,h),o),walks:!0,text:"Help the muddlet",title:"This muddlet is all mixed up",won:`The muddlet is happy again! +${zi(5)}`,win(){it.remove(this.m),this.m=n(bm(c,!0),[this.m.position.x-t.x,this.m.position.z-t.z]),this.cheer=2}})});let s=`chest-${i}`,r=q.done.includes(s),a=n(Mb(r),pm(e.id));Nr.push({id:s,zone:i,done:r,m:a,text:"Open the chest",title:"The chest has a question lock",won:`Click! +${zi(15)} to spend`,win(){this.opening=!0,Kt(a.position.x,1.4,a.position.z,[16765503,16774064],50,10)}})}function IA(i,e){for(let t of Nr){t.opening&&t.m.lid.rotation.x>-1.9&&(t.m.lid.rotation.x-=i*5);let n=t.m.position;if(!t.walks||Math.abs(n.x-G.x)>34)continue;let s=Ti(t.zone),r=Math.hypot(G.x-n.x,G.z-n.z);t.cheer=Math.max(0,(t.cheer??0)-i);let a=null,o=0;if(r<4.5&&!t.done||t.cheer)a=Math.atan2(G.x-n.x,G.z-n.z),o=t.cheer?Math.abs(Math.sin(e*9))*.9:0,t.to=null;else if(t.to){let c=t.to[0]-n.x,l=t.to[1]-n.z,h=Math.hypot(c,l),u=i*(t.done?2.4:1.4),f=n.x+c/h*u,d=n.z+l/h*u;h<.2||!ki(q.zones[t.zone].id,f-s.x,d-s.z,.7)||Math.hypot(f-_a[t.zone].position.x,d-_a[t.zone].position.z)<1.9?(t.to=null,t.wait=1+Math.random()*2):(n.x=f,n.z=d),a=Math.atan2(c,l),o=Math.abs(Math.sin(e*7+t.zone))*(t.done?.5:.28)}else if((t.wait-=i)<0&&!q.reduceMotion){let c=Math.random()*6.3,l=1+Math.random()*3;t.to=[s.x+t.home[0]+Math.cos(c)*l,s.z+t.home[1]+Math.sin(c)*l]}if(n.y=q.reduceMotion?0:o,a!==null){let c=a-t.m.rotation.y;t.m.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-i*8))}t.m.scale.y=1+(q.reduceMotion?0:Math.sin(e*4+t.home[0])*.04)}}function PA(i){let e=q.zones[i],t=e.crystal??0,n=e.guardian?.name;Qt(`The ${e.name} crystal`,t>=3?"All three shards are shining. You did that!":e.guardian?.quests?`${t} of 3 shards are lit. Finish a quest for ${n} to light the next one.`:"This crystal sleeps for now.",[["Keep exploring",Ct,"go"]])}function LA(i){let e=q.zones[i],t=Rr[e.id].picks[e.pick];Qt(t?t[0]:"An empty stone",t?`You chose this for ${e.name}. ${t[1]}`:`Something belongs here. ${e.crystal?`Ask ${e.guardian.name} what it could be.`:`Finish a quest for ${e.guardian.name}, and you can choose what.`}`,[["Keep exploring",Ct,"go"]])}function DA(i,e){let t=q.zones[i];t.pick=e,yt("story",{zone:t.id,pick:e}),it.remove(t.keep),t.keep.geometry.dispose();let n=t.keep=Im(e),[s,,r]=li(i);n.position.set(s+la(t.id)[0],0,r+la(t.id)[1]),it.add(n),Ct(),q.reduceMotion||(js.copy(n.position),js.y=1.4,ms=2.6),et.cheer=2,Kt(n.position.x,2,n.position.z,[t.color,16777215,16765503],60,9),ft("unlock"),ps(Rr[t.id].picks[e][0],`Made for ${t.name}, by you`,t.color,3e3)}function NA(i){let e=q.zones[i],t=e.site,n=Dt?.zone===e.id;Qt(`The ${t.thing}`,t.count===5?t.mended:n?`${t.count} of 5 ${t.pieces} are back. Look for the tall lights to find the rest.`:`${t.broken}

Talk to ${e.guardian.name} to help mend it.`,[["Keep exploring",Ct,"go"]])}var $s=null;function FA(i){let e=i.count+1,t=e===5,n=q.reduceMotion;$s=i,n||(js.set(i.x,1.6,i.z),ms=t?5:2.2),setTimeout(()=>{i.mend(n),Kt(i.x,2,i.z,[16765503,16777215,16739229],24,7),ft("unlock"),ps(`${e} of 5 ${i.pieces}`,t?"That is the last one!":`The ${i.thing} is coming together`,"#6b3fd4",1700)},500),setTimeout(t?()=>OA(i):()=>{$s=null,Vi()},2100)}function OA(i){let e=()=>{Pl()&&Ct(),document.body.classList.remove("working"),js.y=1.6,ms=4,i.finale(q.reduceMotion),ft("perfect"),ps(i.mended,"You did that!","#2d7d32",3e3),setTimeout(()=>{$s=null,Vi()},3600)},t=$b(i.id,q.shop?.year??3,{tick:n=>{ft("click"),i.pop(n,q.reduceMotion)},say:n=>{n&&ft("wrong"),oe("phint").textContent=n},done:e});if(!t)return e();Qt(t.title,t.text,[],!1),document.body.classList.add("working"),js.y=1.8,ms=4,oe("popts").className="does",oe("popts").replaceChildren(...t.nodes),oe("popts").querySelector("button")?.focus({preventScroll:!0})}async function $m(i,e,[t,n],{text:s,run:r,range:a,boss:o,stage:c,...l}){let h=await Rd.make(e.model,{accessory:e.wears,...l}),u=Ti(i);h.root.position.set(u.x+t,0,u.z+n),h.root.rotation.y=t<0?.5:-.5,it.add(h.root),c!=null&&h.root.scale.setScalar(N_[c]);let f=Ud(c==null?e.name:`${e.name} ${"\u2605".repeat(c+1)}`,l.shadow?"#ffd23f":"#2b1c50",l.shadow?"#4a2a8a":"#ffffff",3.4);f.position.set(u.x+t,3.9,u.z+n),it.add(f);let d={a:h,l:f,zone:i,home:i,spot:h.root.position.clone(),at:h.root.position,text:s,run:r,range:a,boss:o};return rn.push(d),d}function S_(i){let e=q.zones[i],t=e.guardian;if(!e.unlocked)return;t&&$m(i,t,dr(e.id),{text:`Talk to ${t.name}`,run:()=>og(i),range:2.6,outfit:e.color}).catch(()=>{}),w_(i)?.then(s=>{s&&q.friend===e.id&&(s.at.set(G.x-1.8,0,G.z+.8),Ve=s,kd())});let n=Zu[e.id]??[];ol(e.id,n.length).forEach((s,r)=>{let[a,o,c,l,h]=n[r];$m(i,{name:a,model:o,wears:c},s,{text:`Say hello to ${a}`,run:()=>D_(a),range:1.7,outfit:l}).then(u=>Object.assign(u,{name:a,lines:h,said:0})).catch(()=>{})})}function w_(i){let e=q.zones[i],t=e.boss;return t&&$m(i,t,fr(e.id),{text:t.beaten?`Talk to ${t.name}`:`Challenge ${t.name}`,run:()=>{if(e.boss.beaten)return zA(i);ft("whoosh"),yt("boss",{zone:e.id})},range:2.1,boss:!0,shadow:!t.beaten,stage:t.beaten?t.stage??0:null}).catch(()=>{})}async function E_(i){let e=q.zones[i],t=e.parts;e.unlocked=!0,await M_(i),it.remove(...t),Tl.splice(Tl.indexOf(t[0]),1),i&&(it.remove(ba[i-1].group),v_(i-1)),S_(i);let n=i?ba[i-1]:null,s=n?n.a.clone().add(n.b).multiplyScalar(.5):Ti(i);q.reduceMotion||(js.copy(s),ms=2.8),Kt(s.x,2.5,s.z,[16765503,16739229,5090303],60,11),ft("unlock"),ps(`${e.name} is open!`,"Walk over the bridge to visit.",e.color,4500)}var kn=new I(...rl),Co=[],Un=!1,c_=null;function UA(){q.home??(q.home={});let i=n_();i.position.copy(kn),it.add(i),Tl.push(i),gr.forEach((e,t)=>T_(t))}function T_(i){Co[i]&&(it.remove(Co[i]),Co[i].geometry.dispose());let e=Co[i]=t_(q.home[i],i);e.position.add(kn),it.add(e),sb(q.home)}function A_(){An||rt||$s||(fs(),Sa.clear(),Kt(G.x,1.6,G.z,[16777215,16765503,5090303],40,8),Un?G.copy(c_):(c_=G.clone().setY(0),G.set(kn.x,0,kn.z+1)),Un=!Un,jt.set(0,0,0),Gi=0,vn=0,ma.length=0,Ve&&Ve.at.set(G.x-1.6,0,G.z+.6),Kt(G.x,1.6,G.z,[16777215,16765503,5090303],40,8),ft("whoosh"),oe("home").textContent=Un?"\u{1F5FA}\uFE0F":"\u{1F3E0}",oe("home").setAttribute("aria-label",Un?"Back to the islands":"Go to my island"),Un&&ps("My island","Walk to a spot to put something there.","#2f7fd6",3e3))}oe("home").onclick=()=>{A_(),oe("home").blur()};var R_=i=>q.shop.items.find(e=>e.id===i),C_=()=>[[kA.set(kn.x+mr[0],0,kn.z+mr[1]),"Sit at the writing desk",L_],...gr.map((i,e)=>[Co[e].position,q.home[e]?`Look at the ${R_(q.home[e])?.name.toLowerCase()}`:"Put something here",()=>q.home[e]?BA(e):P_(e)])],kA=new I;function I_(i,e){e?q.home[i]=e:delete q.home[i],yt("place",{spot:i,id:e}),T_(i),Ct(),W_(G,G);let t=Co[i].position;Kt(t.x,1.6,t.z,[16765503,16777215,7332768],e?50:16,8),ft(e?"unlock":"click"),e&&(et.cheer=1.6)}function P_(i){let e=Object.values(q.home),t=q.shop.items.filter(n=>n.kind==="home"&&n.mine&&!e.includes(n.id));Qt("Put something here",t.length?"What would you like on this spot?":"You have nothing spare to put here. The shop has things for your island, and some you can earn.",[...t.map(n=>[`${n.emoji} ${n.name}`,()=>I_(i,n.id)]),["Visit the shop",()=>{Ct(),Jb("home"),yt("shop")},t.length?"":"go"],["Not now",Ct]]),oe("popts").classList.add("pairs")}function BA(i){let e=R_(q.home[i]);Qt(e.name,e.says,[["Swap it",()=>P_(i)],["Put it away",()=>I_(i,null)],["Leave it here",Ct,"go"]])}var l_=0;function L_(){let i=q.ideas[l_%q.ideas.length],e=`${i.text}

${i.check.map(t=>`\u2022 ${t}`).join(`
`)}

Write it on paper, then read it to someone.`;Qt(i.kind==="narrative"?"Write a story":"Change their mind",e,[["Another idea",()=>{l_++,L_()}],["Finished for now",Ct,"go"]]),oe("say").hidden=!window.speechSynthesis,oe("say").onclick=()=>sg(e.replaceAll("\u2022 ",""),et)}var Ve=null,ma=[];function D_(i){let e=rn.find(n=>n.name===i),t=e.lines[e.said++%e.lines.length];e.a.root.rotation.y=Math.atan2(G.x-e.at.x,G.z-e.at.z),e.a.cheer=1,Od(e.at),ft("popup"),Qt(i,t,[["High five!",()=>{Ct(),e.a.cheer=et.cheer=1.6,us=.12,Kt((e.at.x+G.x)/2,2.6,(e.at.z+G.z)/2,[16765503,16739229,5090303],30,7),ft("correct")},"go"],e===Ve?["Wait here",()=>{Al(null),Ct()}]:["Come with me!",()=>{Al(e),Ct()}],["See you later",Ct]]),Ma(e.a,t)}function Al(i){Ve?.boss&&Ve!==i&&(Kt(Ve.at.x,1.5,Ve.at.z,[16777215,14207231],24,5),Ve.at.copy(Ve.spot),Ve.zone=Ve.home,Ve.speed=0,Ve.l.position.set(Ve.at.x,3.9,Ve.at.z)),Ve=i,ma.length=0,i&&(i.a.cheer=1.5),q.friend=i?.boss?q.zones[i.home].id:null,yt("friend",{zone:q.friend})}var N_=[.85,1,1.15],ga=0,kd=()=>{ga=Ve?.boss?1+(q.zones[Ve.home].boss.stage??0):0};function zA(i){let e=q.zones[i].boss,t=rn.find(a=>a.boss&&a.home===i),n=t===Ve,s=e.left??0,r=n?`${ga?`Stuck on a question? Ask me! I can help ${ga===1?"once":`${ga} times`} more.`:"I am all out of clues. I will have more in our next quest!"}${s?` ${s} more right ${s===1?"answer":"answers"} and I will grow!`:""}`:"Take me with you! I can give you clues when a question is tricky.";t.a.root.rotation.y=Math.atan2(G.x-t.at.x,G.z-t.at.z),Od(t.at),ft("popup"),Qt(e.name,r,[n?["Go back home",()=>{Al(null),Ct()}]:["Come with me!",()=>{Al(t),kd(),Ct()},"go"],...n?[]:[["Battle for fun",a=>{a.disabled=!0,ft("whoosh"),yt("boss",{zone:q.zones[i].id})}]],[n?"Keep exploring":"See you later",Ct,n?"go":""]]),Ma(t.a,r)}function HA(i){let e=q.zones.findIndex(r=>r.id===i.zone),t=q.zones[e]?.boss,n=rn.find(r=>r.boss&&r.home===e);if(!t||!n||(Object.assign(t,{stage:i.stage,left:i.left}),!i.grew))return;ga++,n.a.root.scale.setScalar(N_[i.stage]);let s=Ud(`${t.name} ${"\u2605".repeat(i.stage+1)}`,"#2b1c50","#ffffff",3.4);s.position.copy(n.l.position),it.remove(n.l),it.add(n.l=s),xa={title:`${t.name} grew!`,says:`They can help ${i.stage+1} times in every quest now.`}}function GA(i){if(!Ve)return;let e=ma.at(-1);(!e||Math.hypot(e[0]-G.x,e[1]-G.z)>.5)&&ma.push([G.x,G.z]);let t=Math.hypot(G.x-Ve.at.x,G.z-Ve.at.z),n=ma[0],s=0;if(n&&t>2.2){let r=n[0]-Ve.at.x,a=n[1]-Ve.at.z,o=Math.hypot(r,a);s=Ad*(1+.12*Cd("feet"))*(t>5?1.25:.95);let c=Math.min(o,s*i);if(o>.01){Ve.at.x+=r/o*c,Ve.at.z+=a/o*c;let l=Math.atan2(r,a)-Ve.a.root.rotation.y;Ve.a.root.rotation.y+=Math.atan2(Math.sin(l),Math.cos(l))*(1-Math.exp(-i*12))}o-c<.1&&ma.shift()}Ve.at.y+=(G.y-Ve.at.y)*(1-Math.exp(-i*9)),pi>=0&&(Ve.zone=pi),Ve.l.position.set(Ve.at.x,Ve.at.y+3.9,Ve.at.z),Ve.speed=s}var jm=null,Sd=null,wl=null,xa=null,Cd=i=>q.powers?.have[i]??0,yl=null,Id=0;function VA(){let{level:i,left:e,offer:t}=q.powers;ft("unlock"),et.cheer=1.5,Qt(`Level ${i}: choose a power`,e>1?`It is yours to keep. You have ${e} to choose.`:"It is yours to keep.",[...t.map(n=>[n.name,s=>{s.disabled=!0,Id=1/0,yt("power",{id:n.id}),Ct()},"go"]),["Choose later",()=>{Id=e,Ct()}]]),[...oe("popts").children].forEach((n,s)=>{t[s]&&n.append(Object.assign(document.createElement("small"),{textContent:t[s].says}))})}function WA(i){let e=i.chose&&q.powers.offer.find(t=>t.id===i.chose);q.powers=i,i.chose&&(Id=0),e&&(xa={title:e.name,says:e.says},et.cheer=2,Kt(G.x,2.4,G.z,[7332768,16765503,16777215],50,9),ft("levelup")),Vi()}function qA(){let i=Cd("nose");if(i)for(let e of[...Nr,...Vo]){let t=!e.done&&(i>1||e.id.startsWith("chest-"))&&Math.abs(e.m.position.x-G.x)<60;if(!e.glow){if(!t)continue;it.add(e.glow=ul(3134586)),e.glow.scale.set(.6,1.7,.6)}e.glow.visible=t,e.glow.position.set(e.m.position.x,0,e.m.position.z)}}function Vi(){if(!Hd||Pl()||$s)return;let i=Dt&&q.zones.find(t=>t.id===Dt.zone).site;if(i&&i.count<Dt.found.length){FA(i);return}if(xa){let t=xa;xa=null,ps(t.title??`Level ${t.level}!`,t.says??(t.unlocks.length?`New: ${t.unlocks.join(", ")}`:"You are getting stronger"),"#6b3fd4",3200),t.level&&(ft("levelup"),et.cheer=2),setTimeout(Vi,3e3);return}if(Sd){let t=Sd;Sd=null,tR(t);return}if(wl){let{z:t,n}=wl,s=t.gem.position;wl=null,t.gem.light(t.crystal=n),q.reduceMotion||(js.copy(s),ms=2.4),Kt(s.x,2.6,s.z,[t.color,16777215,16765503],60,11),ft("unlock"),ps(n>=3?"The crystal is whole!":"A crystal shard lights up!",`${n} of 3 in ${t.name}`,t.color,3200),setTimeout(Vi,3e3);return}if(q.powers?.left>Id&&!rt&&!Dt){VA();return}if(yl!==null&&!rt&&!Dt){let t=rn.find(s=>s.text===`Talk to ${q.zones[yl].guardian.name}`),n=yl;yl=null,t&&hs(t.at.x+1,t.at.z+1.6,()=>og(n));return}let e=jm;jm=null,e&&(oe("stars").textContent=q.stars=e.stars,e.zones.forEach((t,n)=>{q.zones[n].mastered=t.mastered,t.unlocked&&!q.zones[n].unlocked&&E_(n).catch(()=>{})}))}var ig=160,ya=new nn(new Rs(.16),new zt({color:16777215}),ig);ya.frustumCulled=!1;var F_=Array.from({length:ig},()=>({life:0,p:new I,v:new I})),xd=0,O_=new $e,U_=new Ie,gl=new I;ya.setColorAt(0,U_);it.add(ya);function Kt(i,e,t,n,s,r){for(let a=0;a<s;a++){let o=F_[xd];o.life=1,o.p.set(i,e,t),o.v.set((Math.random()-.5)*r,Math.random()*r,(Math.random()-.5)*r),ya.setColorAt(xd,U_.set(n[a%n.length])),xd=(xd+1)%ig}ya.instanceColor.needsUpdate=!0}function k_(i){F_.forEach((e,t)=>{e.life=Math.max(0,e.life-i*1.5),e.v.y-=9*i,e.p.addScaledVector(e.v,i),ya.setMatrixAt(t,O_.makeScale(e.life,e.life,e.life).setPosition(e.p))}),ya.instanceMatrix.needsUpdate=!0}var Sa=new Set,ko={x:0,y:0},h_=0,us=0,Ei=[],Pd=null,wd=0,fs=()=>{Ei=[],Pd=null},vn=0,Bo=.36,zo=1,Km={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};addEventListener("keydown",i=>{if(Pl()){i.code==="Escape"&&Sr()&&oe("panel").classList.contains("on")?oe("panel").classList.remove("on"):i.code==="Escape"&&Dd?Ct():i.repeat||rg?.(i);return}if(Km[i.code]&&(Sa.add(i.code),fs(),i.preventDefault()),/^Digit[1-9]$/.test(i.code)&&!i.repeat){let e=X_()[+i.code[5]-1];e&&lg(e.id)}i.code==="KeyM"&&!i.repeat&&oe("moves").click(),i.code==="Space"&&(i.repeat||(us=.12),i.preventDefault()),(i.code==="Enter"||i.code==="KeyE")&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&yn?.run()});addEventListener("keyup",i=>Sa.delete(i.code));addEventListener("blur",()=>Sa.clear());matchMedia("(pointer: coarse)").matches?(document.body.classList.add("touch"),oe("guide").append(oe("hint"))):oe("hint").textContent="Click or use arrow keys to walk. Space to jump. Drag to look around.";var va=oe("stick"),B_=i=>{let e=va.getBoundingClientRect(),t=(i.clientX-e.left-e.width/2)/44,n=(i.clientY-e.top-e.height/2)/44,s=Math.hypot(t,n);s>1&&(t/=s,n/=s),ko.x=t,ko.y=n,fs(),oe("nub").style.transform=`translate(${t*44}px, ${n*44}px)`};va.onpointerdown=i=>{va.setPointerCapture(i.pointerId),B_(i)};va.onpointermove=i=>{va.hasPointerCapture(i.pointerId)&&B_(i)};va.onpointerup=va.onpointercancel=()=>{ko.x=ko.y=0,oe("nub").style.transform=""};oe("jump").onpointerdown=()=>{us=.12};oe("act").onclick=()=>{yn?.run(),oe("act").blur()};oe("map").onclick=()=>yt("map");oe("shop").onclick=()=>{An||yt("shop")};var bd=(i,e)=>{let t=ba[i],n=e?t.len-11.49:11.49;return[t.a.x+t.dir.x*n,t.a.z+t.dir.z*n]},Ym=(i,e)=>ba.findIndex(t=>{let n=(i-t.a.x)*t.dir.x+(e-t.a.z)*t.dir.z,s=(i-t.a.x)*-t.dir.z+(e-t.a.z)*t.dir.x;return t.open&&n>11.64&&n<t.len-11.64&&Math.abs(s)<=Gm+1}),Jm=(i,e)=>ds.reduce((t,n,s)=>q.zones[s].unlocked&&Math.hypot(i-n.x,e-n.z)<Math.hypot(i-ds[t].x,e-ds[t].z)?s:t,0);function z_(i,e){let t=kn;if(Un)return fm("home",[G.x-t.x,G.z-t.z],[i-t.x,e-t.z]).map(c=>[c[0]+t.x,c[1]+t.z]);let n=[],s=Ym(i,e),r=Ym(G.x,G.z),a=Jm(G.x,G.z),o=[G.x,G.z];if(s>=0&&s===r)n=[[i,e]];else{let c=s<0?Jm(i,e):a<=s?s:s+1;r>=0&&(a=c>r?r+1:r,o=bd(r,c>r?1:0),n.push(o));let l=h=>{let u=ds[a];n.push(...fm(q.zones[a].id,[o[0]-u.x,o[1]-u.z],[h[0]-u.x,h[1]-u.z]).map(f=>[f[0]+u.x,f[1]+u.z])),o=h};for(;a!==c;){let h=c>a,u=h?a:a-1;if(!ba[u].open)break;l(bd(u,h?0:1)),o=bd(u,h?1:0),n.push(o),a+=h?1:-1}s>=0?(l(bd(s,c===s?0:1)),n.push([i,e])):l([i,e])}return n}function hs(i,e,t=null){fs(),Ei=z_(i,e),Pd=t,wd=0;let n=Ei.at(-1);n&&(Do.position.set(n[0],.14,n[1]),vl=1)}var Ai=new Le(new Zr(new Vn([[0,.62],[.52,-.1],[.2,-.1],[.2,-.5],[-.2,-.5],[-.2,-.1],[-.52,-.1]].map(i=>new ie(...i)))).rotateX(-Math.PI/2).rotateY(Math.PI),new zt({color:2825296,transparent:!0,depthWrite:!1}));Ai.add(new Le(Ai.geometry,new zt({color:16777215,transparent:!0,depthWrite:!1})));Ai.scale.setScalar(1.35);Ai.children[0].scale.set(.68,1,.74);Ai.children[0].position.y=.02;Ai.renderOrder=4;Ai.children[0].renderOrder=5;it.add(Ai);var Ed=11,XA=new Yn(.34,14,8).scale(1,.5,1),Lo=new nn(XA,jn(16777215,{emissive:16777215,emissiveIntensity:.55}),Ed);Lo.frustumCulled=!1;var Io=new Le(new sn(.42,.8,4).rotateX(Math.PI),jn(16761370,{emissive:16752640,emissiveIntensity:.7})),Rl=ul(16765503);Rl.scale.set(.8,2.6,.8);it.add(Lo,Io,Rl);var Ld=null,ls=[],_d=[0,0],yd=0;function $A(i){if(i.kind==="letter"){let a=Dt.letters.reduce((o,c)=>Math.hypot(c.m.position.x-G.x,c.m.position.z-G.z)<Math.hypot(o.m.position.x-G.x,o.m.position.z-G.z)?c:o);return{x:a.m.position.x,z:a.m.position.z,run:()=>Xs(a)}}let e=Ti(i.zone),t=q.zones[i.zone].id;if(i.kind==="pad")return{x:e.x+ks(t)[0],z:e.z+ks(t)[1],run:()=>zd(i.zone)};let[n,s]=(i.kind==="boss"?fr:dr)(t),r=()=>rn.find(a=>a.zone===i.zone&&(i.kind==="boss"?a.boss&&a.home===i.zone:a.text===`Talk to ${q.zones[i.zone].guardian.name}`));return{x:e.x+n,z:e.z+s,run:()=>{Gi=Math.PI,r()?.run()},step:1.3}}var jA=()=>{if(!An&&Ld){let{x:i,z:e,run:t,step:n=0}=Ld.at;hs(i,e+n,t)}};oe("goal").onclick=()=>{jA(),oe("goal").blur()};function KA(i,e){let t=!Un&&xb({zones:q.zones,at:Math.max(0,Qm),stars:q.stars,place:q.place,letters:!!Dt?.letters.length,trail:Dt?.trail}),n=t&&$A(t),s=t&&`${t.text} ${n.x} ${n.z}`;s!==Ld?.key&&(Ld=t&&{...t,at:n,key:s},ls=[],yd=0,oe("goaltext").textContent=t?.text??"",oe("goal").setAttribute("aria-label",`Next: ${t?.text}. Take me there.`));let r=n?Math.hypot(n.x-G.x,n.z-G.z):0,a=r>3.2&&!An&&!$s&&!rt&&!Lt;if(oe("goal").style.display=a?"":"none",Lo.visible=Ai.visible=a,Io.visible=Rl.visible=!!t&&t.kind!=="letter"&&!rt&&!Lt,Io.visible&&(Io.position.set(n.x,5.3+(q.reduceMotion?0:Math.abs(Math.sin(i*3))*.5),n.z),Io.rotation.y=q.reduceMotion?0:i*1.5,Rl.position.set(n.x,0,n.z)),!a)return;for(;ls.length>1&&Math.hypot(ls[0][0]-G.x,ls[0][1]-G.z)<1.6;)_d=ls.shift();yd-=e;let[o,c]=_d,[l,h]=ls[0]??_d,u=(l-o)**2+(h-c)**2,f=u&&ei.clamp(((G.x-o)*(l-o)+(G.z-c)*(h-c))/u,0,1);yd<0&&(!ls.length||Math.hypot(o+(l-o)*f-G.x,c+(h-c)*f-G.z)>2.5)&&(ls=z_(n.x,n.z+(n.step??0)),_d=[G.x,G.z],yd=1);let d=1.5,p=q.reduceMotion?0:i*1.4%d,x=xm([G.x,G.z],ls,2.6+p,d,Ed);for(let y=0;y<Ed;y++){let[w,M]=x[y]??[0,0],b=x[y]?Math.min(1,(y*d+p)/d+.25,(Ed-y-p/d)/3):0;Lo.setMatrixAt(y,O_.makeScale(b,b,b).setPosition(w,.5,M))}Lo.instanceMatrix.needsUpdate=!0;let[g,m]=xm([G.x,G.z],ls,2,9,1)[0]??[n.x,n.z],_=Math.atan2(g-G.x,m-G.z),v=1.7+(q.reduceMotion?0:Math.sin(i*4)*.15);Ai.position.set(G.x+Math.sin(_)*v,.8,G.z+Math.cos(_)*v),Ai.rotation.y=_}var Bm=new ia,YA=new ri(new I(0,1,0),0),Do=new Le(new Jr(.5,.72,40).rotateX(-Math.PI/2),new zt({color:16777215,transparent:!0,depthWrite:!1})),vl=0;it.add(Do);function JA(i,e){if(Go&&(et.cheer=1.6,ft("popup")),An)return;let t=Un?[...C_().map(([c,,l])=>[c,.6,()=>hs(c.x,c.z+1.3,l)]),[G,1.3,()=>{et.cheer=1.2,us=.12,ft("popup")}]]:[...rn.map(c=>[c.at,1.5,()=>hs(c.at.x,c.at.z+1.3,()=>{Gi=Math.PI,c.run()})]),...(Dt?.letters??[]).map(c=>[c.m.position,0,()=>hs(c.m.position.x,c.m.position.z,()=>Xs(c))]),...Nr.filter(c=>!c.done).map(c=>[c.m.position,.8,()=>hs(c.m.position.x,c.m.position.z+1,()=>Xs(c))]),...Vo.filter(c=>!c.done).map(c=>[c.m.position,0,()=>hs(c.m.position.x,c.m.position.z,()=>{us=.2})]),...q.zones.flatMap((c,l)=>c.pad?[[c.pad,.4,()=>hs(c.pad.x,c.pad.z,()=>zd(l))]]:[]),[G,1.3,()=>{et.cheer=1.2,us=.12,ft("popup")}]],n=null,s=44;for(let[c,l,h]of t){if(gl.set(c.x,c.y+l,c.z).project(Bn),gl.z>1)continue;let u=Math.hypot((gl.x+1)/2*innerWidth-i,(1-gl.y)/2*innerHeight-e);u<s&&(s=u,n=h)}if(n){n();return}Bm.setFromCamera(gl.set(i/innerWidth*2-1,1-e/innerHeight*2,0),Bn);let r=Bm.intersectObjects(Tl,!0)[0];if(r&&r.point.y>.8){let c=q.zones[Jm(r.point.x,r.point.z)].color;Kt(r.point.x,r.point.y,r.point.z,[c,16777215,c],14,6),ft("click")}let a=r?.point??Bm.ray.intersectPlane(YA,new I);if(!a)return;let o=Math.min(...(Un?[kn]:ds).map(c=>Math.hypot(a.x-c.x,a.z-c.z)));if(!Un&&Math.hypot(a.x-kn.x,a.z-kn.z)<11.64)return A_();(o<11.64+5||Ym(a.x,a.z)>=0)&&hs(a.x,a.z)}var Dr=new Map,Cl=0,Td=0,Il=0,Ho=Mn.domElement;Ho.onpointerdown=i=>{Ho.setPointerCapture(i.pointerId),Dr.set(i.pointerId,[i.clientX,i.clientY]),Dr.size===1?Cl=0:(Cl=99,Td=0)};Ho.onpointermove=i=>{let e=Dr.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];if(e[0]=i.clientX,e[1]=i.clientY,Dr.size>1){let[s,r]=[...Dr.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Td&&H_(zo*Td/a),Td=a;return}if(Cl+=Math.hypot(t,n),!(Cl<10)){if(Go||Lt?.shop){Il+=t*.012;return}vn-=t*.006,Bo=ei.clamp(Bo+n*.004,.12,1.15)}};Ho.onpointerup=i=>{Go&&parent.focus(),Dr.delete(i.pointerId)&&!Dr.size&&Cl<10&&JA(i.clientX,i.clientY)};Ho.onpointercancel=i=>Dr.delete(i.pointerId);var H_=i=>{zo=ei.clamp(i,.5,2.4)};Ho.addEventListener("wheel",i=>{i.preventDefault(),H_(zo*Math.exp(i.deltaY*.001))},{passive:!1});var Dd=!0,Dt=null;function ZA(i){let e=i.lastIndexOf(`

`);oe("pread").textContent=e<0?"":i.slice(0,e).trim(),oe("ptext").textContent=i.slice(Math.max(e,0)).trim()}var Ml=null;function Bd(){Ml=null,window.speechSynthesis?.cancel();for(let i of[et,...rn.map(e=>e.a)])i&&(i.speech=null)}function Ma(i,e){let t=[oe("pread"),oe("ptext")].find(c=>c.textContent.startsWith(e.split(`
`)[0])&&c.textContent);if(!i||!t)return;let n=t.textContent,s=document.createElement("span"),r=document.createTextNode("");if(oe("say").hidden=!window.speechSynthesis,oe("say").onclick=()=>sg(e,i),q.reduceMotion)return;s.className="unsaid",t.replaceChildren(r,s);let a=-1,o=i.say(e,c=>{if(c===a)return;a=c;let l=c>=e.length?n.length:c;r.data=n.slice(0,l),s.textContent=n.slice(l)});oe("sheet").onclick=()=>o.finish()}function sg(i,e){e?.speech?.finish(),Bd();let t=new SpeechSynthesisUtterance(i);t.lang="en-AU",t.rate=.9,e&&(t.pitch=Math.min(1.6,.6+e.voice*.5),Ml=t,t.onstart=()=>{Ml===t&&(e.say(i).aloud=!0)},t.onboundary=n=>{Ml===t&&e.speech&&(e.speech.at=n.charIndex,e.speech.wait=0)},t.onend=()=>{Ml===t&&(e.speech=null)}),speechSynthesis.speak(t)}var Pl=()=>oe("panel").classList.contains("on")||Sr(),rg=null;function ag(i,e,t){let n=tb(e,(s,r)=>t(s,r,n?.clear));if(Qt(i,e.way?.ask??(e.way?.kind==="tap"?e.question.split(`
`).slice(0,-1).join(`
`):e.question),n?[]:e.options.map((s,r)=>[s,a=>{a.disabled||(a.disabled=!0,a.classList.add("no"),t(r,s))}]),!1),oe("say").hidden=!window.speechSynthesis,oe("say").onclick=()=>sg(e.way?.say??e.question),e.way?.picture&&oe("pread").append(Lb(e.way.picture)),!n){let s=e.options.map(wm);s.every(Boolean)&&[...oe("popts").children].forEach((r,a)=>{r.classList.add("drawn"),r.insertAdjacentHTML("afterbegin",s[a])});return}oe("popts").className="does",e.way.title&&(oe("pread").textContent=e.way.title),e.way.chart&&e.way.kind!=="bars"&&oe("pread").append(lm(e.way.chart)),oe("popts").replaceChildren(QA("p",n.how),...n.nodes),rg=n.key,n.first?.focus({preventScroll:!0})}var QA=(i,e)=>Object.assign(document.createElement(i),{textContent:e});function Qt(i,e,t,n=!0){An=!0,Dd=n,Sa.clear(),Bd(),oe("say").hidden=oe("tip").hidden=oe("ask").hidden=!0,oe("sheet").onclick=null,oe("phint").textContent="",oe("popts").className="opts",rg=null,oe("ptitle").textContent=i,ZA(e),oe("popts").replaceChildren(...t.map(([s,r,a])=>{let o=document.createElement("button");return o.className=`card ${a??""}`,o.textContent=s,o.onclick=()=>r(o),o})),oe("panel").classList.add("on"),oe("popts").firstChild?.focus({preventScroll:!0}),oe("sheet").scrollTop=0}function Ct(){Sr()&&(Qb(),fi(To(q.shop,null,q.skin))),Lt=null,Bd(),oe("panel").classList.remove("on"),An=!1,focus(),Vi()}var Ll=i=>{oe("purse").textContent=zi(q.purse=i)};function og(i){let e=q.zones[i],t=rn.find(l=>l.text===`Talk to ${e.guardian.name}`);t.a.cheer=1.5,Od(t.at),ft("popup");let n=Dt?.zone===e.id,s=n?Dt.letters.length:0,r=q.place&&e.guardian.quests&&!n,a=!n&&!r&&i_(q.zones,i),o=l=>h=>{h.disabled=!0,yt("quest",{zone:e.id,trail:l})},c=r?"Hello, explorer! Shall we find your trail first? Then I can pick quests that fit you just right.":n?`${s===1?"One letter is":`${s} letters are`} still lost. Look for the tall lights!`:a?.says??e.guardian.says;if(a?.picks){Qt(`${e.guardian.name}: ${a.title}`,c,a.picks.map(([l,h])=>[h,()=>DA(i,l),"go"])),Ma(t.a,c);return}Qt(a?`${e.guardian.name}: ${a.title}`:`${e.guardian.name}, ${e.guardian.title}`,c,[...n?[["Keep looking",Ct,"go"]]:e.guardian.quests?[...r?[["Find my trail",o(!0),"go"]]:[],["Start a quest",o(!1),r?"":"go"]]:[],["Practise any skill",()=>zd(i),n||e.guardian.quests?"":"go"],...n?[]:[["Keep exploring",Ct]]]),Ma(t.a,c)}function G_(i){Dt?.end();let e=q.zones.findIndex(t=>t.id===i.zone);Dt=new rd(i,e,li(e),q.zones[e].color,it),q.zones[e].site?.set(i.found.length),kd()}function eR(i){if(!i){Qt("No quest just now","Go inside to see what you can practise.",[["Keep exploring",Ct,"go"]]);return}G_(i),ft("unlock"),oe("hint").style.opacity=0;let e=q.zones.find(s=>s.id===i.zone).site,t=i.trail?"Find five tall lights. Each one has two questions. Some are easy and some are hard, so do your best!":`Find five lost letters by their tall lights. Each question you answer wins a ${e.piece}.`;Qt(`Quest: ${i.skill}`,`${e.broken}

${t}`,[["Let's go!",Ct,"go"]]);let n=q.zones.find(s=>s.id===i.zone);Lt&&Ma(rn.find(s=>s.text===`Talk to ${n.guardian?.name}`)?.a,e.broken)}function tR(i){let e=q.zones.findIndex(r=>r.id===i.zone);if(i.failed){Qt("Your reward got stuck","Your answers are safe. Try again.",[["Try again",r=>{r.disabled=!0,oe("panel").classList.remove("on"),yt("claim")},"go"]],!1);return}i.crystal>(q.zones[e].crystal??0)&&(wl={z:q.zones[e],n:i.crystal});let t=Dt?.word??"";Dt?.end(),Dt=null,i.trail&&(q.place=!1),Ll(i.purse),et.cheer=3,rn.forEach(r=>{r.zone===e&&(r.a.cheer=3)}),Kt(G.x,3.5,G.z,[16765503,16739229,5090303,16777215],70,12),ft(i.level?"levelup":"perfect"),Qt(i.title,i.says,[wl||i.trail?["What happens next?",()=>{yl=e,Ct()},"go"]:["Another quest",r=>{r.disabled=!0,yt("quest",{zone:i.zone})},"go"],["Keep exploring",Ct]]);let n=r=>Object.assign(document.createElement("span"),{className:"chip",textContent:r}),s=document.createElement("span");s.className="chips",s.append(...[i.right&&`${i.right} of ${i.total} right first try`,i.xp&&`+${i.xp} XP`,i.coins&&`+${zi(i.coins)} to spend`,i.level&&`Level ${i.level}!`,...i.unlocks.map(r=>`New: ${r}`)].filter(Boolean).map(n)),oe("phint").replaceChildren(Rm(t,[...t].map((r,a)=>a)),s)}function zd(i){ft("whoosh"),yt("enter",{zone:q.zones[i].id})}var Zm=null,rt=null,Ro=0,No=null,El=(i,e)=>{let t=rt;setTimeout(()=>{rt===t&&e()},q.reduceMotion?Math.min(i,300):i)};function Nd(){rt?.end(et),rt=null,Ve??(Ve=Zm),Zm=null,yt("bossLeave"),Ct()}function nR(i){let e=q.zones.findIndex(c=>c.id===i.zone),t=q.zones[e],n=t.boss.name,s=rn.find(c=>c.boss&&c.home===e);if(!s)return;if(i.step==="meet"){s.a.cheer=1,rt||Od(s.at),Qt(n,`${i.taunt}

Right answers knock off a star. A wrong answer costs a heart. Three right answers charge your star power.`,[["Start the battle",c=>{c.disabled=!0,fs(),Ve&&(Zm=Ve,Ve=null,ma.length=0),rt?.end(et),Lt=null,No=rt=new Qu(e,t.id,s,it,q.reduceMotion),rt.show(i,"You",n),ft("whoosh"),El(500,()=>yt("bossAsk"))},"go"],["Not now",Nd]],!1),Ma(s.a,i.taunt);return}if(!rt)return;let r=()=>{if(rt.show(i,"You",n),i.won)return sR(i,e);if(i.lost){Qt("So close!","Every try makes you stronger. Have another go?",[["Try again",l=>{l.disabled=!0,yt("boss",{zone:t.id})},"go"],["Not now",Nd]],!1);return}let c=l=>h=>{oe("popts").querySelectorAll("button").forEach(u=>{u.disabled=!0}),yt("bossPower",{use:l})};Qt(i.step==="power"?"Star power!":i.right?"Great hit!":"Good try.",`${i.says??""}${i.powerReady?`

Star power is ready!`:""}`,[...i.powerReady?[[`Mega hit: ${i.mega??2} stars`,c("mega"),"go"]]:[],...i.canHeal?[["Heal: 1 heart",c("heal"),"go"]]:[],[i.powerReady?"Save it for later":"Continue",l=>{l.disabled=!0,yt("bossAsk")},i.powerReady?"":"go"]],!1)};if(oe("panel").classList.remove("on"),i.use==="heal"){et.cheer=1.2,Kt(G.x,2.4,G.z,[16739229,16777215],30,6),ft("unlock"),El(700,r);return}let a=i.right||i.use==="mega",o=a?rt.home:rt.stand;(a?et:s.a).cheer=1,ft(a?"correct":"wrong"),rt.strike(a?"boss":"hero",i.use==="mega"?3:1,()=>{Kt(o.x,1.8,o.z,a?[16765503,16777215,16739229]:[5913256,9137120],i.use==="mega"?60:26,8),rt.show(i,"You",n),El(650,r)})}function iR(i){if(!rt||!i)return;let e=!1;ag(`${q.zones[rt.index].boss.name} asks`,i,t=>{e||(e=!0,oe("popts").querySelectorAll("button").forEach(n=>{n.disabled=!0}),yt("bossAnswer",{choice:t}))}),q.reduceMotion||rt.npc.a.say(i.question.slice(-90))}async function sR(i,e){let t=rt,n=q.zones[e],s=n.boss.beaten;if(!s){n.boss.beaten=!0,rn.splice(rn.indexOf(t.npc),1);let a=await w_(e);it.remove(t.npc.a.root,t.npc.l),a&&(t.npc=a)}if(rt!==t)return;et.cheer=t.npc.a.cheer=4,Ll(i.purse);for(let[a,o]of[t.home,t.stand,t.mid].entries())El(a*350,()=>Kt(o.x,3,o.z,[16765503,16739229,5090303,16777215],50,12));ft("levelup");let r=!s&&Rr[n.id]?.clue;El(1700,()=>Qt(s?"You won again!":"You made a friend!",`${n.boss.name}: "${i.farewell}${r?` ${r}`:""}"

${i.prize}`,[...s?[]:[["Come with me!",()=>{let a=t.npc;Nd(),Al(a),kd()},"go"]],["Back to the adventure",Nd,s?"go":""],["Play again",a=>{a.disabled=!0,yt("boss",{zone:n.id})}]],!1)??Ma(t.npc.a,`${n.boss.name}: "${i.farewell}${r?` ${r}`:""}"`))}var qs=null;function Xs(i){i.done||qs||(qs=i,i.bump=1,An=!0,ft("popup"),yt("ask",{block:i.id,zone:q.zones[i.zone].id}))}function V_(i){let e=qs;if(!e)return;if(!i){qs=null,An=!1,e.letter&&(Dt?.end(),Dt=null);return}let t=0,n=!1,s=()=>{oe("phint").textContent=`Hint: ${i.hint}`,oe("tip").hidden=!0},r=e.letter&&Dt.letters.length===1,a=l=>{qs=null;let h=e.m.position;if(Kt(h.x,e.letter?1.8:e.win?1.2:4.6,h.z,[16765503,16739229,5090303],40,9),i.trail===1){let p=`The answer is ${i.options[i.correct]}.`,x=i.explanation||"";Qt(l??"You got it!",x.includes(i.options[i.correct])?x:`${p} ${x}`.trim(),[["Next question",()=>{oe("panel").classList.remove("on"),Xs(e)},"go"]],!1);return}e.letter?Dt.take(e):e.win?(e.done=!0,e.win()):y_(e),yt("solved",{block:e.id});let u=i.options[i.correct],f=i.explanation||"",d=`The answer is ${u}${/[.!?]$/.test(u)?"":"."}`;Qt(l??(e.letter?`You found the ${e.letter}!`:e.won??`You got it! +${zi(5)} to spend`),l&&!f.includes(u)?`${d} ${f}`.trim():f||d,[[r?"Finish the quest":"Keep going",Ct,"go"]])};ag(i.trail?`Question ${Dt.found.length*2+i.trail} of 10`:e.letter?`${i.again?"Remember this? ":""}Letter ${Dt.found.length+1} of ${Dt.word.length}`:e.title??"Question block",i,(l,h,u)=>{if(qs===e){if(t||yt("answered",{block:e.id,right:l===i.correct,hint:n}),l===i.correct)return et.cheer=1.6,Ve&&(Ve.a.cheer=1.6),ft("correct"),a();if(ft("wrong"),++t>1||i.trail)return a(i.trail?"Good try!":"Here is how it works");oe("ptitle").textContent=`Not ${h}. Try again!`,u?.(),i.hint&&s()}}),oe("tip").hidden=!i.hint||!!i.trail,i.trail&&oe("popts").append(ze("I haven't learnt this yet",()=>{qs===e&&(yt("answered",{block:e.id,right:!1}),a("That is good to know!"))},"skip")),oe("tip").onclick=()=>{t||(n=!0),s()};let o=Ve?.boss&&ga&&!i.trail&&jb(i,oe("popts").className==="opts"),c=o&&q.zones[Ve.home].boss.name;oe("ask").hidden=!c,oe("ask").textContent=`Ask ${c}`,oe("ask").onclick=()=>{ga--,t||(n=!0);let{out:l,says:h}=o;l!=null&&Object.assign(oe("popts").children[l],{disabled:!0}).classList.add("no"),oe("phint").textContent=`${c}: \u201C${h}\u201D`,oe("ask").hidden=!0,ft("popup")}}function W_(i,e){if(Un){let r=i.x-kn.x,a=i.z-kn.z,o=Math.hypot(r,a);o>11.64&&(i.x=kn.x+r/o*11.64,i.z=kn.z+a/o*11.64),u_(i,kn,"home");return}let t=!1,n=null,s=1/0;if(ds.forEach((r,a)=>{if(!q.zones[a].unlocked)return;let o=i.x-r.x,c=i.z-r.z,l=Math.hypot(o,c);l<=11.64?t=!0:l-11.64<s&&(s=l-11.64,n=[r.x+o/l*11.64,r.z+c/l*11.64])}),!t)for(let r of ba){let a=(i.x-r.a.x)*r.dir.x+(i.z-r.a.z)*r.dir.z,o=(i.x-r.a.x)*-r.dir.z+(i.z-r.a.z)*r.dir.x,c=r.open?r.len:11.64+1,l=ei.clamp(a,0,c),h=ei.clamp(o,-Gm,Gm),u=Math.hypot(a-l,o-h);if(u<1e-6){t=!0;break}u<s&&(s=u,n=[r.a.x+r.dir.x*l-r.dir.z*h,r.a.z+r.dir.z*l+r.dir.x*h])}t||(n&&s<3?(i.x=n[0],i.z=n[1]):i.copy(e)),ds.forEach((r,a)=>{Math.abs(i.x-r.x)<=11.64&&u_(i,r,q.zones[a].id)})}function u_(i,e,t){for(let[n,s,r]of sl[t]??[]){let a=i.x-e.x-n,o=i.z-e.z-s,c=Math.hypot(a,o)||.01,l=r+.45;c<l&&(i.x+=a/c*(l-c),i.z+=o/c*(l-c))}}var vd=new I,xl=new I,bl=new I,d_=0,rR=!1;function aR(i){let e=ko.x,t=ko.y;for(let o of Sa)e+=Km[o][0],t+=Km[o][1];if([e,t]=[e*Math.cos(vn)+t*Math.sin(vn),t*Math.cos(vn)-e*Math.sin(vn)],Ei.length&&!e&&!t&&(e=Ei[0][0]-G.x,t=Ei[0][1]-G.z,Math.hypot(e,t)<.35)){if(Ei.shift(),!Ei.length&&Pd){let o=Pd;fs(),o()}e=t=0}let n=Math.hypot(e,t);(n>1||Ei.length&&n)&&(e/=n,t/=n);let s=1-Math.exp(-i*12),r=Ad*(1+.12*Cd("feet"));jt.x+=(e*r-jt.x)*s,jt.z+=(t*r-jt.z)*s,us=Math.max(0,us-i),Hi&&(h_=Cd("jump")),us&&(Hi||h_-- >0)&&(Hi||Kt(G.x,G.y,G.z,[16777215,12576507],14,4),jt.y=hA,Hi=!1,us=0,ft("whoosh")),vd.copy(G),jt.y-=lA*i,G.addScaledVector(jt,i),G.y<=0&&(Hi||Kt(G.x,.1,G.z,[16777215],5,3),G.y=0,jt.y=0,Hi=!0),W_(G,vd);for(let o of _a)jt.y>0||G.y>.9||Math.hypot(o.position.x-G.x,o.position.z-G.z)>1.05||(jt.y=23,Hi=!1,o.squash=1,q.reduceMotion||(et.act={name:"flip",at:0,air:!0}),Kt(o.position.x,1.1,o.position.z,[16777215,16765503,16739229],22,6),ft("popup"));if(wd=Ei.length&&Math.hypot(G.x-vd.x,G.z-vd.z)<Ad*i*.1?wd+i:0,wd>.5&&fs(),n>.1){let o=Math.atan2(jt.x,jt.z);Gi+=Math.atan2(Math.sin(o-Gi),Math.cos(o-Gi))*(1-Math.exp(-i*14))}for(let o=Po.length-1;o>=0;o--){let c=Po[o];Math.hypot(c.position.x-G.x,c.position.z-G.z)<1.1&&Math.abs(c.position.y-G.y-1)<1.6&&(Po.splice(o,1),Uo.splice(Uo.indexOf(c),1),it.remove(c),yt("coin"),ft("click"),Kt(c.position.x,c.position.y,c.position.z,[16765503],8,5))}yn=null;for(let o of Vo){if(o.done)continue;let c=Math.hypot(o.m.position.x-G.x,o.m.position.z-G.z);c<1.5&&jt.y>0&&G.y+2.5>4.25?(jt.y=0,Xs(o)):c<2.6&&(yn={text:"Open the ? block",run:()=>Xs(o)})}for(let o of Nr)!o.done&&Math.hypot(o.m.position.x-G.x,o.m.position.z-G.z)<2.1&&(yn={text:o.text,run:()=>Xs(o)});for(let o of Dt?.letters??[])if(Math.hypot(o.m.position.x-G.x,o.m.position.z-G.z)<1.25&&G.y<2){fs(),Xs(o);break}if(pi=-1,ds.forEach((o,c)=>{if(Math.hypot(G.x-o.x,G.z-o.z)>11.64+1)return;pi=c;let l=q.zones[c],h=rn.find(u=>u!==Ve&&u.zone===c&&Math.hypot(G.x-u.at.x,G.z-u.at.z)<u.range);l.pad&&Math.hypot(G.x-l.pad.x,G.z-l.pad.z)<1.5?yn={text:"Practise any skill",run:()=>zd(c)}:h?yn=h:!yn&&l.site&&Math.hypot(G.x-l.site.x,G.z-l.site.z)<2.9?yn={text:`Look at the ${l.site.thing}`,run:()=>NA(c)}:!yn&&l.keep&&Math.hypot(G.x-l.keep.position.x,G.z-l.keep.position.z)<2.3?yn={text:l.pick?`Look at your ${Nm(Rr[l.id].picks[l.pick][0])}`:"Look at the empty stone",run:()=>LA(c)}:!yn&&l.gem&&Math.hypot(G.x-l.gem.position.x,G.z-l.gem.position.z)<2.9?yn={text:"Look at the crystal",run:()=>PA(c)}:Ve&&!yn&&Math.hypot(jt.x,jt.z)<.5&&(yn=Ve)}),Un){let o=([u])=>Math.hypot(G.x-u.x,G.z-u.z),[c,l,h]=C_().reduce((u,f)=>o(f)<o(u)?f:u);yn=o([c])<2.4?{text:l,run:h}:Ve&&Math.hypot(jt.x,jt.z)<.5?Ve:null}let a=Math.hypot(jt.x,jt.z);Md&&a>2&&(d_-=i)<0&&(d_=.06,Kt(G.x,G.y+.5,G.z,[Md[Math.floor(Math.random()*Md.length)]],1,2)),rR=a>.5}var f_="",Qm=-1;function ps(i,e,t,n){let s=oe("banner");s.style.background=t,s.replaceChildren(i,Object.assign(document.createElement("small"),{textContent:e})),s.classList.add("on"),clearTimeout(ps.t),ps.t=setTimeout(()=>s.classList.remove("on"),n)}function oR(){let i=!An&&yn?yn.text:"";if(i!==f_&&(f_=i,oe("act").textContent=i,oe("act").style.display=i?"block":"none"),pi>=0&&pi!==Qm){Qm=pi;let e=q.zones[pi];ps(e.name,`${e.mastered} of ${e.total} skills mastered`,e.color,2600),yt("at",{zone:e.id})}}var Lr=new Uc;Lr.connect(document);var js=new I,ms=0,Sl=20,_l=new ie,cR=new ie;function q_(i){let e=Bn.aspect<1,t=rt??Lt;Ro+=((t?1:0)-Ro)*Math.min(1,i*.7),Ro<.002&&(Ro=0);let n=(p,x)=>p+(x-p)*Ro,s=No?Math.atan2(Math.sin(No.yaw-vn),Math.cos(No.yaw-vn))*Ro+vn:vn,r=$s&&ms>0?e?24:15:(e?34:20)*zo,a=Math.max(4.6,Fd(G,vn,1.1)-.5)/Math.cos(Bo);Sl+=(Math.min(r,a)-Sl)*i;let o=n(Bo+Math.max(0,7-Sl)*.12,.24),c=n(Sl,t?.shop?e?13:9:rt?e?21:13:e?17:9.5),l=Math.cos(o)*c;t?.shop?bl.copy(t.mid).setY(1.5):t?bl.copy(t.mid).setY(rt?e?-2.4:-1.1:e?-1.6:-.35):ms>0?bl.copy(js):bl.set(G.x,2.2+G.y*.3,G.z),xl.lerp(bl,i),Bn.position.set(xl.x+Math.sin(s)*l,xl.y+Math.sin(o)*c,xl.z+Math.cos(s)*l),Bn.lookAt(xl);let h=document.body.classList.contains("working"),u=t?.shop?oe("closet").firstElementChild:h?oe("sheet"):null,f=e||h,d=_l.lengthSq();_l.lerp(cR.set(u&&!f?(u.offsetWidth+16)/2:0,u&&f?(u.offsetHeight-40)/2:0),u?i:1),(d||_l.lengthSq())&&Bn.setViewOffset(innerWidth,innerHeight,_l.x,_l.y,innerWidth,innerHeight),ni.position.set(G.x-14,30,G.z+16),ni.target.position.copy(G)}function lR(i){var s;Lr.update(i),Mn.shadowMap.needsUpdate=!(Mn.info.render.frame&1);let e=Math.min(Lr.getDelta(),.05),t=Lr.getElapsed();if(An?(jt.x=jt.z=0,Hi||(G.y=Math.max(0,G.y-9*e),Hi=G.y===0)):aR(e),et.root.position.copy(G),rt&&(Gi=rt.facing-.65,rt.npc.a.root.rotation.y=rt.facing+Math.PI+.65,rt.animate(e,et,G)),document.body.classList.toggle("talking",!!Lt&&!Lt.shop&&!rt),Lt&&!Lt.shop&&!rt){let r=(c,l)=>{let h=Math.atan2(l.x-c.x,l.z-c.z),u=Lt.yaw-h;return h+ei.clamp(Math.atan2(Math.sin(u),Math.cos(u)),-.85,.85)},a=(c,l)=>c+Math.atan2(Math.sin(l-c),Math.cos(l-c))*(1-Math.exp(-e*8)),o=rn.find(c=>c.at===Lt.at);o&&(o.a.root.rotation.y=a(o.a.root.rotation.y,r(o.at,G))),Gi=a(Gi,r(G,Lt.at))}Lt?.shop&&(Gi=Lt.yaw+Il+(q.reduceMotion||et.act||Il?.3:Math.sin(t*.8)*.6)),et.root.rotation.y=Gi,et.ghost.visible=!rt&&!Lt&&Fd(G,vn,0)<Sl-1,et.think=Pl()&&!!(qs||rt),et.animate(e,An?0:Math.hypot(jt.x,jt.z),!Hi);let n=r=>{if(rt)return Math.hypot(r.x-rt.mid.x,r.z-rt.mid.z)<8.5;if(!Lt)return!1;if(Lt.shop)return Math.hypot(r.x-G.x,r.z-G.z)<7;let a=r.x-Lt.mid.x,o=r.z-Lt.mid.z,c=Math.sin(Lt.yaw),l=Math.cos(Lt.yaw);return a*c+o*l>1.2&&Math.abs(a*l-o*c)<7};for(let r of rn)r.a.root.visible=Math.abs(r.at.x-G.x)<60&&(r===rt?.npc||r.at===Lt?.at||!n(r.at)),r.l.visible=!rt&&!Lt&&r.l.position.distanceTo(Bn.position)>7;for(let r of Nr)r.m.visible=Math.abs(r.m.position.x-G.x)<60&&!n(r.m.position);for(let r of[...Po,..._a])r.visible=!n(r.position);q.zones.forEach((r,a)=>{r.gem&&(r.gem.visible=!n(r.gem.position)),r.site&&(r.site.group.visible=!n(r.site.group.position)),r.sign&&(r.sign.visible=a!==pi)});for(let r of rn)r.name&&(s=r.l).visible&&(s.visible=Math.hypot(r.at.x-G.x,r.at.z-G.z)<6);for(let r of rn)Math.abs(r.at.x-G.x)<40&&(SA(r),r.a.animate(e,r===Ve?r.speed??0:0,r===Ve&&r.at.y>.4));if(!q.reduceMotion)for(let r of Uo)r.rotation.y=t*2.6;for(let r of _a)r.squash>0&&(r.squash=Math.max(0,r.squash-e*1.6),r.scale.y=1-Math.sin(r.squash*14)*r.squash*.45);for(let r of Vo)r.bump=Math.max(0,r.bump-e*3),r.m.position.y=5.1+Math.sin(r.bump*Math.PI)*.7;q.reduceMotion||(wo.value=t,qm(t),Xm(t,G.x),tg.position.x=Math.sin(t*.03)*9),vl=Math.max(0,vl-e*(Ei.length?.4:2)),Do.visible=vl>0,Do.material.opacity=Math.min(1,vl*2),Do.scale.setScalar(1+Math.sin(t*8)*.1),An||(ms-=e,GA(e),IA(e,t),qA()),Dt?.animate(e,t,vn,G,q.reduceMotion);for(let r of q.zones)r.site?.animate(e,Kt);$s?.fire?.visible&&(js.y=1.6+$s.fire.position.y*.8),KA(t,e),k_(e),oR(),q_(q.reduceMotion?1:1-Math.exp(-e*(ms>0?3:6))),Mn.render(it,Bn),hR(Lr.getDelta())}var Fo=2,zm=0,Hm=0;function hR(i){i>.2||!Fo||(zm+=i,!(++Hm<90)&&(zm/Hm>1/26&&(Fo--,Fo||(ni.castShadow=!1),Dl()),zm=Hm=0))}function Dl(){!innerWidth||!innerHeight||(Bn.aspect=innerWidth/innerHeight,Bn.updateProjectionMatrix(),Mn.setPixelRatio(Math.min(devicePixelRatio,Fo===2?2:1)),Mn.setSize(innerWidth,innerHeight))}addEventListener("resize",Dl);var Hd=!1,cg=()=>{Hd=!0,Mn.setAnimationLoop(eg?Go?j_:lR:null)},uR=new zt({color:7299e3,depthFunc:Wa,depthWrite:!1,fog:!1});async function fi(i){Md=m_[i.trail]??null,i.sky!==fi.sky&&ng(fi.sky=i.sky);let e=JSON.stringify([q.hero,i.skin,i.outfit,i.wears,i.face,i.voice,i.joy]);if(e===fi.key)return;fi.key=e;let t=await Rd.make(q.hero,{...i,accessory:i.wears});if(e!==fi.key)return;let n=et;et=t;let s=et.root.children.find(a=>a.isSkinnedMesh),r=new ir(s.geometry,uR);if(r.bind(s.skeleton,s.bindMatrix),r.renderOrder=1,s.renderOrder=2,et.root.add(r),et.ghost=r,n){for(let a of["pose","act","cheer","age"])et[a]=n[a];et.root.position.copy(n.root.position),it.remove(n.root),n.root.traverse(a=>{a.isSkinnedMesh&&(a.geometry.dispose(),a.skeleton.dispose())})}it.add(et.root)}var X_=()=>q.shop.items.filter(i=>i.kind==="emotes"&&i.mine),p_=(i,e)=>{e==="wave"||e==="cheer"?i[e]=1.6:i.act={name:e,at:0}};function lg(i){let e=i.slice(6);oe("tray").hidden=!0,!(!Sr()&&(An||!Hi))&&(fs(),et.cheer=et.wave=0,et.act=null,p_(et,e),ft(e==="cheer"?"unlock":"popup"),!Sr()&&setTimeout(()=>{for(let t of rn)Math.hypot(t.at.x-G.x,t.at.z-G.z)<8&&p_(t.a,e==="nap"?"wave":e)},450))}oe("moves").onclick=()=>{let i=oe("tray").hidden&&!An;oe("tray").hidden=!i,oe("moves").setAttribute("aria-expanded",i),oe("moves").blur(),i&&oe("tray").replaceChildren(...X_().map(e=>ze(`${e.emoji} ${e.name}`,()=>lg(e.id))))};function dR(i){let e=q.shop;if(q.shop=i,Ll(i.purse),i.show&&!Pl()&&!rt){fs(),Sa.clear(),An=Dd=!0,oe("tray").hidden=!0;let t=[0,.7,-.7,1.4,-1.4,2.1,-2.1,3.1].map(n=>vn+n).find(n=>Fd(G,n,0)>9)??vn;No=Lt={mid:G.clone(),yaw:t,at:G,shop:!0},Il=0,Zb(i,{send:yt,sfx:ft,pose:ag,done:Ct,move:lg,look:async n=>{await fi(To(q.shop,n,q.skin)),n?.kind==="voices"&&et.say($_),n?.kind==="cheers"&&(et.cheer=2)},paid:()=>{Bd(),oe("panel").classList.remove("on"),Dd=!0}})}else Sr()?(e_(i),i.bought&&(et.cheer=2,ft("levelup"),Kt(G.x,2.6,G.z,[16765503,16739229,5090303,16777215],60,9)),fi(To(i,null,q.skin))):JSON.stringify(e.items.map(t=>t.on))!==JSON.stringify(i.items.map(t=>t.on))&&fi(To(i,null,q.skin))}var $_="Hello! Let's go exploring!",Go=!1;async function fR(i){if(Object.assign(q,{hero:i.hero,sound:i.sound,reduceMotion:i.reduceMotion}),!Go){Vm=Go=!0,document.body.classList.add("posing"),ng(fi.sky=""),tg.position.set(-22,5,12);for(let t of[Ai,Lo,Io,Rl,Do])t.visible=!1;let e=Oo(new Vt(3.4,3,.5,48),jn(8313175,{roughness:.85}),0,-.25,0);e.castShadow=!1,Oo(new Vt(3,1.5,1.6,48),jn(10115892,{roughness:.9}),0,-1.25,0),ni.position.set(-5,11,9),ni.target.position.set(0,0,0),Object.assign(ni.shadow.camera,{left:-4,right:4,top:5,bottom:-3}),ni.shadow.camera.updateProjectionMatrix()}await fi({...i,sky:""}),Hd||(Dl(),j_(),cg(),yt("posed")),i.act==="voice"?et.say($_):i.act&&(et.cheer=1.8,Kt(0,2.6,0,[16765503,16739229,5090303,16777215],26,6))}function j_(i){Lr.update(i);let e=Math.min(Lr.getDelta(),.05);Mn.shadowMap.needsUpdate=!0,et.root.rotation.y=Il+.25,et.ghost.visible=!1,et.animate(e,0,!1),k_(e);let t=4.5*Math.max(1,.78/Bn.aspect);Bn.position.set(0,1.6+t*.1,t),Bn.lookAt(0,1.42,0),Mn.render(it,Bn)}async function pR(i){if(Vm)return;Vm=!0,q=i,oe("stars").textContent=q.stars,Ll(q.shop.purse),oe("walk").style.backgroundImage=`url(../assets/assets/images/heroes/${q.hero}.webp)`;try{localStorage.setItem("bb-hero",q.hero)}catch{}let e=q.zones[0].id,t=q.zones.length+2,n=0,s=o=>o.then(c=>(oe("fill").style.width=`${Math.round(++n/t*100)}%`,yt("loading",{part:n/t}),c));await s(document.fonts.load("600 20px Fredoka").catch(()=>{})),ds=q.zones.map((o,c)=>Ti(c));let r=To(q.shop,null,q.skin);ng(fi.sky=r.sky),await Promise.all([s(fi(r)),...q.zones.map((o,c)=>s(M_(c)))]);for(let o=0;o<q.zones.length-1;o++)v_(o);UA(),it.add(kb(q.zones),vb(q.zones)),qm=zb(it,q.zones.length),qm(0),Xm=Rb(it,q.zones.length),Xm(3,Ti(0).x);let a=Math.max(0,q.zones.findIndex(o=>o.id===(q.at||e)&&o.unlocked));G.set(Ti(a).x+1.3,0,Ti(a).z+5),Dl(),q_(1),await Mn.compileAsync(it,Bn),cg(),oe("load").classList.add("off"),An=!1,focus(),setTimeout(()=>{oe("hint").hidden=!1},3200),setTimeout(()=>{oe("hint").style.opacity=0},15e3),yt("playing"),q.zones.forEach((o,c)=>S_(c)),q.quest&&G_(q.quest),Vi()}addEventListener("message",i=>{if(i.origin!==location.origin||i.source!==parent)return;let e=i.data;if(e?.bb==="init"&&pR(e).catch(t=>yt("failed",{why:String(t)})),e?.bb==="pose"&&fR(e).catch(t=>yt("failed",{why:String(t)})),e?.bb==="awake"&&(eg=e.on,Hd&&cg()),e?.bb==="question"&&V_(e.q),e?.bb==="friend"&&HA(e),e?.bb==="powers"&&WA(e),e?.bb==="quest"&&eR(e.quest),e?.bb==="reward"&&(Sd=e,Vi()),e?.bb==="progress"&&(jm=e,Vi()),e?.bb==="fight"&&nR(e),e?.bb==="shop"&&e.items&&dR(e),e?.bb==="purse"){if(Ll(e.purse),e.level&&(xa=e),e.coins===0&&q.coins&&(xa={title:"All coins found!",says:"More will be here tomorrow."}),"coins"in e&&!(q.coins=e.coins))for(let t of Po.splice(0))Uo.splice(Uo.indexOf(t),1),it.remove(t);Vi()}e?.bb==="bossQuestion"&&iR(e.q)});yt("ready");window.world={springs:_a,clock:()=>Lr.getElapsed(),scene:it,chat:D_,talk:og,npc:i=>rn[i],quiz:i=>{qs=null;let e=Vo[0]??Nr[0];e.done=!1,Xs(e),V_(i)},hero:()=>et,goTo:hs,close:Ct,view:(i,e,t,n=!0)=>{vn=i,Bo=e,zo=t,it.traverse(s=>{s.isSprite&&(s.material.opacity=+n)})},unlock:i=>E_(i),test:()=>{Dt.take(Dt.letters[0]),Vi()},letters:()=>Dt?.letters.map(i=>[i.m.position.x,i.m.position.z]),best:()=>{Fo=2,ni.castShadow=!0,Dl()},state:()=>({x:G.x,y:G.y,z:G.z,here:pi,paused:An,awake:eg,frames:Mn.info.render.frame,action:yn?.text,npcs:rn.map(i=>i.text),yaw:vn,pitch:Bo,zoom:zo,quality:Fo,path:Ei.length,calls:Mn.info.render.calls,tris:Mn.info.render.triangles})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
