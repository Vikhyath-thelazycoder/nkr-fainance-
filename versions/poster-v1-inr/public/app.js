(()=>{var Al=0,eo=1,wl=2;var fs=1,Cl=2,Ni=3,Vn=0,Le=1,hn=2,un=0,Di=1,no=2,io=3,so=4,Rl=5;var Kn=100,Il=101,Pl=102,Ll=103,Nl=104,Dl=200,Ul=201,Fl=202,Ol=203,ro=204,ao=205,Bl=206,zl=207,Vl=208,kl=209,Gl=210,Hl=211,Wl=212,Xl=213,ql=214,Ks=0,Qs=1,js=2,yi=3,tr=4,er=5,nr=6,ir=7,oo=0,Yl=1,Zl=2,Qe=0,lo=1,co=2,ho=3,uo=4,fo=5,po=6,mo=7;var go=300,kn=301,Qn=302,Ui=303,Ir=304,ps=306,sr=1e3,an=1001,rr=1002,ve=1003,Jl=1004;var ms=1005;var ye=1006,Pr=1007;var Gn=1008;var Fe=1009,_o=1010,xo=1011,Fi=1012,Lr=1013,je=1014,tn=1015,en=1016,Nr=1017,Dr=1018,Oi=1020,vo=35902,yo=35899,So=1021,Mo=1022,Xe=1023,on=1026,Hn=1027,bo=1028,Ur=1029,Wn=1030,Fr=1031;var Or=1033,gs=33776,_s=33777,xs=33778,vs=33779,Br=35840,zr=35841,Vr=35842,kr=35843,Gr=36196,Hr=37492,Wr=37496,Xr=37488,qr=37489,ys=37490,Yr=37491,Zr=37808,Jr=37809,$r=37810,Kr=37811,Qr=37812,jr=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,aa=37820,oa=37821,la=36492,ca=36494,ha=36495,ua=36283,da=36284,Ss=36285,fa=36286;var Ji=2300,ar=2301,Zs=2302,Za=2303,Ja=2400,$a=2401,Ka=2402;var $l=3200;var pa=0,Kl=1,Mn="",Ee="srgb",$i="srgb-linear",Ki="linear",Jt="srgb";var Js=7680;var Ql=519,jl=512,tc=513,ec=514,ma=515,nc=516,ic=517,ga=518,sc=519,rc=35044;var To="300 es",Ke=2e3,Si=2001;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ac(){let i=Mi("canvas");return i.style.display="block",i}var il={},bi=null;function Eo(...i){let t="THREE."+i.shift();bi?bi("log",t,...i):console.log(t,...i)}function oc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){i=oc(i);let t="THREE."+i.shift();if(bi)bi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Rt(...i){i=oc(i);let t="THREE."+i.shift();if(bi)bi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in il||(il[t]=!0,Ct(...i))}function lc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cc={[Ks]:Qs,[js]:nr,[tr]:ir,[yi]:er,[Qs]:Ks,[nr]:js,[ir]:tr,[er]:yi},ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sl=1234567,Yi=Math.PI/180,Ti=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function Ao(i,t){return(i%t+t)%t}function lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ch(i,t,e){return i!==t?(e-i)/(t-i):0}function Zi(i,t,e){return(1-e)*i+e*t}function hh(i,t,e,n){return Zi(i,t,1-Math.exp(-e*n))}function uh(i,t=1){return t-Math.abs(Ao(i,t*2)-t)}function dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ph(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mh(i,t){return i+Math.random()*(t-i)}function gh(i){return i*(.5-Math.random())}function _h(i){i!==void 0&&(sl=i);let t=sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xh(i){return i*Yi}function vh(i){return i*Ti}function yh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bh(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ms={DEG2RAD:Yi,RAD2DEG:Ti,generateUUID:Bi,clamp:zt,euclideanModulo:Ao,mapLinear:lh,inverseLerp:ch,lerp:Zi,damp:hh,pingpong:uh,smoothstep:dh,smootherstep:fh,randInt:ph,randFloat:mh,randFloatSpread:gh,seededRandom:_h,degToRad:xh,radToDeg:vh,isPowerOfTwo:yh,ceilPowerOfTwo:Sh,floorPowerOfTwo:Mh,setQuaternionFromProperEuler:bh,normalize:Ie,denormalize:xi},Nt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(f!==S||l!==h||c!==p||u!==x){let m=l*h+c*p+u*x+f*S;m<0&&(h=-h,p=-p,x=-x,S=-S,m=-m);let d=1-o;if(m<.9995){let E=Math.acos(m),R=Math.sin(E);d=Math.sin(d*E)/R,o=Math.sin(o*E)/R,l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+S*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+S*o;let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-o*p,t[e+2]=c*x+u*p+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new z,rl=new cn,It=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],S=s[0],m=s[3],d=s[6],E=s[1],R=s[4],y=s[7],M=s[2],b=s[5],w=s[8];return r[0]=a*S+o*E+l*M,r[3]=a*m+o*R+l*b,r[6]=a*d+o*y+l*w,r[1]=c*S+u*E+f*M,r[4]=c*m+u*R+f*b,r[7]=c*d+u*y+f*w,r[2]=h*S+p*E+x*M,r[5]=h*m+p*R+x*b,r[8]=h*d+p*y+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,x=e*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=f*S,t[1]=(s*c-u*n)*S,t[2]=(o*n-s*a)*S,t[3]=h*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new It,al=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Th(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?Ki:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $n("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $n("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var kt=Th();function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var si,or=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{si===void 0&&(si=Mi("canvas")),si.width=t.width,si.height=t.height;let s=si.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eh=0,Ei=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ra(s[a].image)):r.push(Ra(s[a]))}else r=Ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var Ah=0,Ia=new z,Ae=class i extends ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=an,s=an,r=ye,a=Gn,o=Xe,l=Fe,c=i.DEFAULT_ANISOTROPY,u=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Bi(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==go)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=go;Ae.DEFAULT_ANISOTROPY=1;var ae=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,y=(p+1)/2,M=(d+1)/2,b=(u+h)/4,w=(f+S)/4,_=(x+m)/4;return R>y&&R>M?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=w/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=_/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(f-S)/E,this.z=(h-u)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Ae(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ei(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends lr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qi=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cr=class extends Ae{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,p,x,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,S,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,S,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ri.setFromMatrixColumn(t,0).length(),r=1/ri.setFromMatrixColumn(t,1).length(),a=1/ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*f,x=o*u,S=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,x=c*u,S=c*f;e[0]=h+S*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,x=c*u,S=c*f;e[0]=h-S*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*f,x=o*u,S=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+S,e[1]=l*f,e[5]=S*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=S-h*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-S*f}else if(t.order==="XZY"){let h=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+S,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=S*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wh,t,Ch)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),wn.crossVectors(n,Oe),wn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),wn.crossVectors(n,Oe)),wn.normalize(),Rs.crossVectors(Oe,wn),s[0]=wn.x,s[4]=Rs.x,s[8]=Oe.x,s[1]=wn.y,s[5]=Rs.y,s[9]=Oe.y,s[2]=wn.z,s[6]=Rs.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],S=n[6],m=n[10],d=n[14],E=n[3],R=n[7],y=n[11],M=n[15],b=s[0],w=s[4],_=s[8],A=s[12],C=s[1],N=s[5],F=s[9],H=s[13],D=s[2],k=s[6],J=s[10],Z=s[14],nt=s[3],X=s[7],j=s[11],et=s[15];return r[0]=a*b+o*C+l*D+c*nt,r[4]=a*w+o*N+l*k+c*X,r[8]=a*_+o*F+l*J+c*j,r[12]=a*A+o*H+l*Z+c*et,r[1]=u*b+f*C+h*D+p*nt,r[5]=u*w+f*N+h*k+p*X,r[9]=u*_+f*F+h*J+p*j,r[13]=u*A+f*H+h*Z+p*et,r[2]=x*b+S*C+m*D+d*nt,r[6]=x*w+S*N+m*k+d*X,r[10]=x*_+S*F+m*J+d*j,r[14]=x*A+S*H+m*Z+d*et,r[3]=E*b+R*C+y*D+M*nt,r[7]=E*w+R*N+y*k+M*X,r[11]=E*_+R*F+y*J+M*j,r[15]=E*A+R*H+y*Z+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],S=t[7],m=t[11],d=t[15],E=l*p-c*h,R=o*p-c*f,y=o*h-l*f,M=a*p-c*u,b=a*h-l*u,w=a*f-o*u;return e*(S*E-m*R+d*y)-n*(x*E-m*M+d*b)+s*(x*R-S*M+d*w)-r*(x*y-S*b+m*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],S=t[13],m=t[14],d=t[15],E=e*o-n*a,R=e*l-s*a,y=e*c-r*a,M=n*l-s*o,b=n*c-r*o,w=s*c-r*l,_=u*S-f*x,A=u*m-h*x,C=u*d-p*x,N=f*m-h*S,F=f*d-p*S,H=h*d-p*m,D=E*H-R*F+y*N+M*C-b*A+w*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(o*H-l*F+c*N)*k,t[1]=(s*F-n*H-r*N)*k,t[2]=(S*w-m*b+d*M)*k,t[3]=(h*b-f*w-p*M)*k,t[4]=(l*C-a*H-c*A)*k,t[5]=(e*H-s*C+r*A)*k,t[6]=(m*y-x*w-d*R)*k,t[7]=(u*w-h*y+p*R)*k,t[8]=(a*F-o*C+c*_)*k,t[9]=(n*C-e*F-r*_)*k,t[10]=(x*b-S*y+d*E)*k,t[11]=(f*y-u*b-p*E)*k,t[12]=(o*A-a*N-l*_)*k,t[13]=(e*N-n*A+s*_)*k,t[14]=(S*R-x*M-m*E)*k,t[15]=(u*M-f*R+h*E)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,x=r*f,S=a*u,m=a*f,d=o*f,E=l*c,R=l*u,y=l*f,M=n.x,b=n.y,w=n.z;return s[0]=(1-(S+d))*M,s[1]=(p+y)*M,s[2]=(x-R)*M,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(h+d))*b,s[6]=(m+E)*b,s[7]=0,s[8]=(x+R)*w,s[9]=(m-E)*w,s[10]=(1-(h+S))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ri.set(s[0],s[1],s[2]).length(),o=ri.set(s[4],s[5],s[6]).length(),l=ri.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ye.copy(this);let c=1/a,u=1/o,f=1/l;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=u,Ye.elements[5]*=u,Ye.elements[6]*=u,Ye.elements[8]*=f,Ye.elements[9]*=f,Ye.elements[10]*=f,e.setFromRotationMatrix(Ye),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===Ke)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Si)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ke,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===Ke)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Si)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ri=new z,Ye=new le,wh=new z(0,0,0),Ch=new z(1,1,1),wn=new z,Rs=new z,Oe=new z,ll=new le,cl=new cn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rh=0,hl=new z,ai=new cn,pn=new le,Is=new z,Hi=new z,Ih=new z,Ph=new cn,ul=new z(1,0,0),dl=new z(0,1,0),fl=new z(0,0,1),pl={type:"added"},Lh={type:"removed"},oi={type:"childadded",child:null},Pa={type:"childremoved",child:null},Pe=class i extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Sn,n=new cn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new It}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Hi,Is,this.up):pn.lookAt(Is,Hi,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),ai.setFromRotationMatrix(pn),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),oi.child=t,this.dispatchEvent(oi),oi.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),oi.child=t,this.dispatchEvent(oi),oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pe.DEFAULT_UP=new z(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nh={type:"move"},Ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=kt.workingColorSpace){if(t=Ao(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=La(a,r,t+1/3),this.g=La(a,r,t),this.b=La(a,r,t-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=hc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return kt.workingToColorSpace(Te.copy(this),t),Math.round(zt(Te.r*255,0,255))*65536+Math.round(zt(Te.g*255,0,255))*256+Math.round(zt(Te.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=kt.workingColorSpace){kt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=kt.workingColorSpace){return kt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ee){kt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Ps);let n=Zi(Cn.h,Ps.h,e),s=Zi(Cn.s,Ps.s,e),r=Zi(Cn.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Gt;Gt.NAMES=hc;var ts=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ze=new z,mn=new z,Na=new z,gn=new z,li=new z,ci=new z,ml=new z,Da=new z,Ua=new z,Fa=new z,Oa=new ae,Ba=new ae,za=new ae,Ln=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ze.subVectors(t,e),s.cross(Ze);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ze.subVectors(s,e),mn.subVectors(n,e),Na.subVectors(t,e);let a=Ze.dot(Ze),o=Ze.dot(mn),l=Ze.dot(Na),c=mn.dot(mn),u=mn.dot(Na),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oa.setScalar(0),Ba.setScalar(0),za.setScalar(0),Oa.fromBufferAttribute(t,e),Ba.fromBufferAttribute(t,n),za.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(Ba,r.y),a.addScaledVector(za,r.z),a}static isFrontFacing(t,e,n,s){return Ze.subVectors(n,e),mn.subVectors(t,e),Ze.cross(mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Ze.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;li.subVectors(s,n),ci.subVectors(r,n),Da.subVectors(t,n);let l=li.dot(Da),c=ci.dot(Da);if(l<=0&&c<=0)return e.copy(n);Ua.subVectors(t,s);let u=li.dot(Ua),f=ci.dot(Ua);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(li,a);Fa.subVectors(t,r);let p=li.dot(Fa),x=ci.dot(Fa);if(x>=0&&p<=x)return e.copy(r);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ci,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return ml.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(ml,o);let d=1/(m+S+h);return a=S*d,o=h*d,e.copy(n).addScaledVector(li,a).addScaledVector(ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(r,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),Ns.subVectors(this.max,Wi),hi.subVectors(t.a,Wi),ui.subVectors(t.b,Wi),di.subVectors(t.c,Wi),Rn.subVectors(ui,hi),In.subVectors(di,ui),qn.subVectors(hi,di);let e=[0,-Rn.z,Rn.y,0,-In.z,In.y,0,-qn.z,qn.y,Rn.z,0,-Rn.x,In.z,0,-In.x,qn.z,0,-qn.x,-Rn.y,Rn.x,0,-In.y,In.x,0,-qn.y,qn.x,0];return!Va(e,hi,ui,di,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,hi,ui,di,Ns))?!1:(Ds.crossVectors(Rn,In),e=[Ds.x,Ds.y,Ds.z],Va(e,hi,ui,di,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new z,new z,new z,new z,new z,new z,new z,new z],Je=new z,Ls=new Nn,hi=new z,ui=new z,di=new z,Rn=new z,In=new z,qn=new z,Wi=new z,Ns=new z,Ds=new z,Yn=new z;function Va(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yn.fromArray(i,r);let o=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),u=n.dot(Yn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var de=new z,Us=new Nt,Dh=0,He=class extends ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var es=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ns=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uh=new Nn,Xi=new z,ka=new z,wi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);let e=Xi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(ka)),this.expandByPoint(Xi.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fh=0,Ge=new le,Ga=new Pe,fi=new z,Be=new Nn,qi=new Nn,_e=new z,We=class i extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?ns:es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(Be.min,qi.min),Be.expandByPoint(_e),_e.addVectors(Be.max,qi.max),Be.expandByPoint(_e)):(Be.expandByPoint(qi.min),Be.expandByPoint(qi.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_e.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),_e.add(fi)),s=Math.max(s,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new z,l[_]=new z;let c=new z,u=new z,f=new z,h=new Nt,p=new Nt,x=new Nt,S=new z,m=new z;function d(_,A,C){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[_].add(S),o[A].add(S),o[C].add(S),l[_].add(m),l[A].add(m),l[C].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let _=0,A=E.length;_<A;++_){let C=E[_],N=C.start,F=C.count;for(let H=N,D=N+F;H<D;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let R=new z,y=new z,M=new z,b=new z;function w(_){M.fromBufferAttribute(s,_),b.copy(M);let A=o[_];R.copy(A),R.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(b,A);let N=y.dot(l[_])<0?-1:1;a.setXYZW(_,R.x,R.y,R.z,N)}for(let _=0,A=E.length;_<A;++_){let C=E[_],N=C.start,F=C.count;for(let H=N,D=N+F;H<D;H+=3)w(t.getX(H+0)),w(t.getX(H+1)),w(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new He(h,u,f)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ha=new z,Oh=new z,Bh=new It,$e=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ha.subVectors(n,e).cross(Oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ha),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bh.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zh=0,Dn=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Di,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $e().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xn=new z,Wa=new z,Fs=new z,Os=new z,hr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fs),o=Os.dot(this.direction),l=-Os.dot(Fs),c=Os.lengthSq(),u=Math.abs(1-a*a),f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let S=1/u;f*=S,h*=S,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(Fs,h),p}intersectSphere(t,e){if(t.radius<0)return null;xn.subVectors(t.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,p=t.z-a.z,x=e.x-a.x,S=e.y-a.y,m=e.z-a.z,d=n.x-a.x,E=n.y-a.y,R=n.z-a.z,y=Math.abs(l),M=Math.abs(c),b=Math.abs(u),w,_,A,C,N,F,H,D,k,J,Z,nt;if(y>=M&&y>=b?(A=l,F=f,k=x,nt=d,l>=0?(w=c,_=u,C=h,N=p,H=S,D=m,J=E,Z=R):(w=u,_=c,C=p,N=h,H=m,D=S,J=R,Z=E)):M>=b?(A=c,F=h,k=S,nt=E,c>=0?(w=u,_=l,C=p,N=f,H=m,D=x,J=R,Z=d):(w=l,_=u,C=f,N=p,H=x,D=m,J=d,Z=R)):(A=u,F=p,k=m,nt=R,u>=0?(w=l,_=c,C=f,N=h,H=x,D=S,J=d,Z=E):(w=c,_=l,C=h,N=f,H=S,D=x,J=E,Z=d)),A===0)return null;let X=w/A,j=_/A,et=1/A,At=C-X*F,Tt=N-j*F,jt=H-X*k,Ht=D-j*k,qt=J-X*nt,q=Z-j*nt,Q=qt*Ht-q*jt,_t=At*q-Tt*qt,Pt=jt*Tt-Ht*At;if(s){if(Q<0||_t<0||Pt<0)return null}else if((Q<0||_t<0||Pt<0)&&(Q>0||_t>0||Pt>0))return null;let mt=Q+_t+Pt;if(mt===0)return null;let Ft=et*(Q*F+_t*k+Pt*nt);return(mt>0?Ft<0:Ft>0)?null:this.at(Ft/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gl=new le,Zn=new hr,Bs=new wi,_l=new z,zs=new z,Vs=new z,ks=new z,Xa=new z,Gs=new z,xl=new z,Hs=new z,we=class extends Pe{constructor(t=new We,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Xa.fromBufferAttribute(f,t),a?Gs.addScaledVector(Xa,u):Gs.addScaledVector(Xa.sub(e),u))}e.add(Gs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(Bs.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Bs,_l)===null||Zn.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(gl.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let m=h[x],d=a[m.materialIndex],E=Math.max(m.start,p.start),R=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,M=R;y<M;y+=3){let b=o.getX(y),w=o.getX(y+1),_=o.getX(y+2);s=Ws(this,d,t,n,c,u,f,b,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,d=S;m<d;m+=3){let E=o.getX(m),R=o.getX(m+1),y=o.getX(m+2);s=Ws(this,a,t,n,c,u,f,E,R,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let m=h[x],d=a[m.materialIndex],E=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,M=R;y<M;y+=3){let b=y,w=y+1,_=y+2;s=Ws(this,d,t,n,c,u,f,b,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=x,d=S;m<d;m+=3){let E=m,R=m+1,y=m+2;s=Ws(this,a,t,n,c,u,f,E,R,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vh(i,t,e,n,s,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vn,o),l===null)return null;Hs.copy(o),Hs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:i}}function Ws(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zs),i.getVertexPosition(l,Vs),i.getVertexPosition(c,ks);let u=Vh(i,t,e,n,zs,Vs,ks,xl);if(u){let f=new z;Ln.getBarycoord(xl,zs,Vs,ks,f),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,f,new Nt)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,f,new Nt)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Ln.getNormal(zs,Vs,ks,h.normal),u.face=h,u.barycoord=f}return u}var ur=class extends Ae{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,u=ve,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=new wi,kh=new Nt(.5,.5),Xs=new z,Ci=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],S=r[9],m=r[10],d=r[11],E=r[12],R=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,p-u,d-x,M-E).normalize(),s[1].setComponents(c+a,p+u,d+x,M+E).normalize(),s[2].setComponents(c+o,p+f,d+S,M+R).normalize(),s[3].setComponents(c-o,p-f,d-S,M-R).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,p-h,d-m,M-y).normalize();else if(s[4].setComponents(c-l,p-h,d-m,M-y).normalize(),e===Ke)s[5].setComponents(c+l,p+h,d+m,M+y).normalize();else if(e===Si)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let e=kh.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xs.x=s.normal.x>0?t.max.x:t.min.x,Xs.y=s.normal.y>0?t.max.y:t.min.y,Xs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ss=class extends Ae{constructor(t=[],e=kn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends Ae{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends Ae{constructor(t,e,n=je,s,r,a,o=ve,l=ve,c,u=on,f=1){if(u!==on&&u!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends Un{constructor(t,e=je,n=kn,s,r,a=ve,o=ve,l,c=on){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},as=class extends Ae{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function x(S,m,d,E,R,y,M,b,w,_,A){let C=y/w,N=M/_,F=y/2,H=M/2,D=b/2,k=w+1,J=_+1,Z=0,nt=0,X=new z;for(let j=0;j<J;j++){let et=j*N-H;for(let At=0;At<k;At++){let Tt=At*C-F;X[S]=Tt*E,X[m]=et*R,X[d]=D,c.push(X.x,X.y,X.z),X[S]=0,X[m]=0,X[d]=b>0?1:-1,u.push(X.x,X.y,X.z),f.push(At/w),f.push(1-j/_),Z+=1}}for(let j=0;j<_;j++)for(let et=0;et<w;et++){let At=h+et+k*j,Tt=h+et+k*(j+1),jt=h+(et+1)+k*(j+1),Ht=h+(et+1)+k*j;l.push(At,Tt,Ht),l.push(Tt,jt,Ht),nt+=6}o.addGroup(p,nt,A),p+=nt,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ls=class i extends We{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new z,h=new Nt,p=new z,x=new z,S=new z,m=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-m,p.z=d*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(S.x,S.y,S.z);break;default:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(x)}for(let E=0;E<=e;E++){let R=n+E*u*s,y=Math.sin(R),M=Math.cos(R);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*M,a.push(f.x,f.y,f.z),h.x=E/e,h.y=b/(t.length-1),o.push(h.x,h.y);let w=l[3*b+0]*y,_=l[3*b+1],A=l[3*b+0]*M;c.push(w,_,A)}}for(let E=0;E<e;E++)for(let R=0;R<t.length-1;R++){let y=R+E*t.length,M=y,b=y+t.length,w=y+t.length+1,_=y+1;r.push(M,b,_),r.push(w,_,b)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var cs=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,p=[],x=[],S=[],m=[];for(let d=0;d<u;d++){let E=d*h-a;for(let R=0;R<c;R++){let y=R*f-r;x.push(y,-E,0),S.push(0,0,1),m.push(R/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let R=E+c*d,y=E+c*(d+1),M=E+1+c*(d+1),b=E+1+c*d;p.push(R,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(S,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function jn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vl(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=jn(i[e]);for(let s in n)t[s]=n[s]}return t}function vl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:kt.workingColorSpace}var uc={clone:jn,merge:Ce},Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jn(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fr=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pr=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$l,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mr=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ja,endingEnd:Ja}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $a:r=t,o=2*e-n;break;case Ka:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $a:a=t,l=2*n-e;break;case Ka:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),S=x*x,m=S*x,d=-h*m+2*h*S-h*x,E=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*x+1,R=(-1-p)*m+(1.5+p)*S+.5*x,y=p*m-p*S;for(let M=0;M!==o;++M)r[M]=d*a[u+M]+E*a[c+M]+R*a[l+M]+y*a[f+M];return r}},_r=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},xr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vr=class extends Fn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-e)/(s-e),S=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*x;return r}let h=o*2,p=t-1;for(let x=0;x!==o;++x){let S=a[c+x],m=a[l+x],d=p*h+x*2,E=f[d],R=f[d+1],y=t*h+x*2,M=u[y],b=u[y+1],w=qh(n,e,E,M,s);r[x]=dc(w,S,R,b,m)}return r}};function dc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ve=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pi(e,this.TimeBufferType),this.values=pi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pi(t.times,Array),values:pi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:pi(t.settings.inTangents,Array),outTangents:pi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ji:e=this.InterpolantFactoryMethodDiscrete;break;case ar:e=this.InterpolantFactoryMethodLinear;break;case Zs:e=this.InterpolantFactoryMethodSmooth;break;case Za:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Zs;case this.InterpolantFactoryMethodBezier:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(yl(this.settings.inTangents,t),yl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&oh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zs,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let S=e[f+x];if(S!==e[h+x]||S!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ve.prototype.ValueTypeName="";Ve.prototype.TimeBufferType=Float32Array;Ve.prototype.ValueBufferType=Float32Array;Ve.prototype.DefaultInterpolation=ar;var On=class extends Ve{constructor(t,e,n){super(t,e,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=Ji;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};yr.prototype.ValueTypeName="color";var Sr=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};Sr.prototype.ValueTypeName="number";var Mr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},hs=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mr(this.times,this.values,this.getValueSize(),t)}};hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Ve{constructor(t,e,n){super(t,e,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Ji;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="vector";var $s={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Sl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Sl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sl(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Tr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fc=new Tr,Pi=class{constructor(t){this.manager=t!==void 0?t:fc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi=new WeakMap,Er=class extends Pi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=$s.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=mi.get(a);f===void 0&&(f=[],mi.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Mi("img");function l(){u(),e&&e(this);let f=mi.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}mi.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),$s.remove(`image:${t}`);let h=mi.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}mi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$s.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var us=class extends Pi{constructor(t){super(t)}load(t,e,n,s){let r=new Ae,a=new Er(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ar=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ya=new le,Ml=new z,bl=new z,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Fe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ml),bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ya,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Si||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qs=new z,Ys=new cn,rn=new z,ds=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,Ys,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qs,Ys,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pn=new z,Tl=new Nt,El=new Nt,De=class extends ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ti*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ti*2*Math.atan(Math.tan(Yi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,El),e.subVectors(El,Tl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zn=class extends ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qa=class extends wr{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Qa}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gi=-90,_i=1,Cr=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(gi,_i,t,e);s.layers=this.layers,this.add(s);let r=new De(gi,_i,t,e);r.layers=this.layers,this.add(r);let a=new De(gi,_i,t,e);a.layers=this.layers,this.add(a);let o=new De(gi,_i,t,e);o.layers=this.layers,this.add(o);let l=new De(gi,_i,t,e);l.layers=this.layers,this.add(l);let c=new De(gi,_i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Si)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Rr=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Co="\\[\\]\\.:\\/",Yh=new RegExp("["+Co+"]","g"),Ro="[^"+Co+"]",Zh="[^"+Co.replace("\\.","")+"]",Jh=/((?:WC+[\/:])*)/.source.replace("WC",Ro),$h=/(WCOD+)?/.source.replace("WCOD",Zh),Kh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ro),Qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ro),jh=new RegExp("^"+Jh+$h+Kh+Qh+"$"),tu=["material","materials","bones","map"],ja=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yh,"")}static parseTrackName(t){let e=jh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=ja;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);var to=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Io(i,t,e,n){let s=eu(n);switch(e){case So:return i*t;case bo:return i*t/s.components*s.byteLength;case Ur:return i*t/s.components*s.byteLength;case Wn:return i*t*2/s.components*s.byteLength;case Fr:return i*t*2/s.components*s.byteLength;case Mo:return i*t*3/s.components*s.byteLength;case Xe:return i*t*4/s.components*s.byteLength;case Or:return i*t*4/s.components*s.byteLength;case gs:case _s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xs:case vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:case kr:return Math.max(i,16)*Math.max(t,8)/4;case Br:case Vr:return Math.max(i,8)*Math.max(t,8)/2;case Gr:case Hr:case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case ys:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ss:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eu(i){switch(i){case Fe:case _o:return{byteLength:1,components:1};case Fi:case xo:case en:return{byteLength:2,components:1};case Nr:case Dr:return{byteLength:2,components:4};case je:case Lr:case tn:return{byteLength:4,components:1};case vo:case yo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Uc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function iu(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],S=f[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++h,f[h]=S)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let S=f[p];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ru=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,du=`#ifdef USE_BATCHING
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
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wu=`#define PI 3.141592653589793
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
} // validated`,Cu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ru=`vec3 transformedNormal = objectNormal;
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
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Du="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,$u=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ed=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,nd=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,id=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ad=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ld=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`#ifdef USE_MORPHTARGETS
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
#endif`,Sd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wd=`#ifdef USE_NORMALMAP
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
#endif`,Cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 diffuse;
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
}`,Sf=`#define LAMBERT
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
}`,Mf=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,bf=`#define MATCAP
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
}`,Tf=`#define MATCAP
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
}`,Ef=`#define NORMAL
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
}`,Af=`#define NORMAL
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
}`,wf=`#define PHONG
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
}`,Cf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Rf=`#define STANDARD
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
}`,If=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Pf=`#define TOON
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
}`,Lf=`#define TOON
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
}`,Nf=`uniform float size;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Ff=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:su,alphahash_pars_fragment:ru,alphamap_fragment:au,alphamap_pars_fragment:ou,alphatest_fragment:lu,alphatest_pars_fragment:cu,aomap_fragment:hu,aomap_pars_fragment:uu,batching_pars_vertex:du,batching_vertex:fu,begin_vertex:pu,beginnormal_vertex:mu,bsdfs:gu,iridescence_fragment:_u,bumpmap_pars_fragment:xu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:Mu,color_fragment:bu,color_pars_fragment:Tu,color_pars_vertex:Eu,color_vertex:Au,common:wu,cube_uv_reflection_fragment:Cu,defaultnormal_vertex:Ru,displacementmap_pars_vertex:Iu,displacementmap_vertex:Pu,emissivemap_fragment:Lu,emissivemap_pars_fragment:Nu,colorspace_fragment:Du,colorspace_pars_fragment:Uu,envmap_fragment:Fu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Bu,envmap_pars_vertex:zu,envmap_physical_pars_fragment:$u,envmap_vertex:Vu,fog_vertex:ku,fog_pars_vertex:Gu,fog_fragment:Hu,fog_pars_fragment:Wu,gradientmap_pars_fragment:Xu,lightmap_pars_fragment:qu,lights_lambert_fragment:Yu,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ju,lights_toon_fragment:Ku,lights_toon_pars_fragment:Qu,lights_phong_fragment:ju,lights_phong_pars_fragment:td,lights_physical_fragment:ed,lights_physical_pars_fragment:nd,lights_fragment_begin:id,lights_fragment_maps:sd,lights_fragment_end:rd,lightprobes_pars_fragment:ad,logdepthbuf_fragment:od,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:cd,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:dd,map_particle_fragment:fd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:_d,morphcolor_vertex:xd,morphnormal_vertex:vd,morphtarget_pars_vertex:yd,morphtarget_vertex:Sd,normal_fragment_begin:Md,normal_fragment_maps:bd,normal_pars_fragment:Td,normal_pars_vertex:Ed,normal_vertex:Ad,normalmap_pars_fragment:wd,clearcoat_normal_fragment_begin:Cd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Pd,opaque_fragment:Ld,packing:Nd,premultiplied_alpha_fragment:Dd,project_vertex:Ud,dithering_fragment:Fd,dithering_pars_fragment:Od,roughnessmap_fragment:Bd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:Vd,shadowmap_pars_vertex:kd,shadowmap_vertex:Gd,shadowmask_pars_fragment:Hd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:Jd,tonemapping_fragment:$d,tonemapping_pars_fragment:Kd,transmission_fragment:Qd,transmission_pars_fragment:jd,uv_pars_fragment:tf,uv_pars_vertex:ef,uv_vertex:nf,worldpos_vertex:sf,background_vert:rf,background_frag:af,backgroundCube_vert:of,backgroundCube_frag:lf,cube_vert:cf,cube_frag:hf,depth_vert:uf,depth_frag:df,distance_vert:ff,distance_frag:pf,equirect_vert:mf,equirect_frag:gf,linedashed_vert:_f,linedashed_frag:xf,meshbasic_vert:vf,meshbasic_frag:yf,meshlambert_vert:Sf,meshlambert_frag:Mf,meshmatcap_vert:bf,meshmatcap_frag:Tf,meshnormal_vert:Ef,meshnormal_frag:Af,meshphong_vert:wf,meshphong_frag:Cf,meshphysical_vert:Rf,meshphysical_frag:If,meshtoon_vert:Pf,meshtoon_frag:Lf,points_vert:Nf,points_frag:Df,shadow_vert:Uf,shadow_frag:Ff,sprite_vert:Of,sprite_frag:Bf},ht={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},fn={basic:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ce([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ce([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ce([ht.points,ht.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ce([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ce([ht.common,ht.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ce([ht.sprite,ht.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Ce([ht.common,ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Ce([ht.lights,ht.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};fn.physical={uniforms:Ce([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var _a={r:0,b:0,g:0},zf=new le,Fc=new It;Fc.set(-1,0,0,0,1,0,0,0,1);function Vf(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function p(E){let R=E.isScene===!0?E.background:null;if(R&&R.isTexture){let y=E.backgroundBlurriness>0;R=t.get(R,y)}return R}function x(E){let R=!1,y=p(E);y===null?m(a,o):y&&y.isColor&&(m(y,1),R=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,R){let y=p(R);y&&(y.isCubeTexture||y.mapping===ps)?(c===void 0&&(c=new we(new Ri(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:jn(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zf.makeRotationFromEuler(R.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fc),c.material.toneMapped=kt.getTransfer(y.colorSpace)!==Jt,(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new cs(2,2),new ze({name:"BackgroundMaterial",uniforms:jn(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=kt.getTransfer(y.colorSpace)!==Jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,R){E.getRGB(_a,wo(i)),e.buffers.color.setClear(_a.r,_a.g,_a.b,R,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,R=1){a.set(E),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:x,addToRenderList:S,dispose:d}}function kf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,F,H,D,k){let J=!1,Z=f(N,D,H,F);r!==Z&&(r=Z,c(r.object)),J=p(N,D,H,k),J&&x(N,D,H,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(N,F,H,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,F,H,D){let k=D.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let Z=N.isInstancedMesh===!0?N.id:0,nt=J[Z];nt===void 0&&(nt={},J[Z]=nt);let X=nt[H.id];X===void 0&&(X={},nt[H.id]=X);let j=X[k];return j===void 0&&(j=h(l()),X[k]=j),j}function h(N){let F=[],H=[],D=[];for(let k=0;k<e;k++)F[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:D,object:N,attributes:{},index:null}}function p(N,F,H,D){let k=r.attributes,J=F.attributes,Z=0,nt=H.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=k[X],At=J[X];if(At===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(At=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(At=N.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;Z++}return r.attributesNum!==Z||r.index!==D}function x(N,F,H,D){let k={},J=F.attributes,Z=0,nt=H.getAttributes();for(let X in nt)if(nt[X].location>=0){let et=J[X];et===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let At={};At.attribute=et,et&&et.data&&(At.data=et.data),k[X]=At,Z++}r.attributes=k,r.attributesNum=Z,r.index=D}function S(){let N=r.newAttributes;for(let F=0,H=N.length;F<H;F++)N[F]=0}function m(N){d(N,0)}function d(N,F){let H=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;H[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),k[N]!==F&&(i.vertexAttribDivisor(N,F),k[N]=F)}function E(){let N=r.newAttributes,F=r.enabledAttributes;for(let H=0,D=F.length;H<D;H++)F[H]!==N[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function R(N,F,H,D,k,J,Z){Z===!0?i.vertexAttribIPointer(N,F,H,k,J):i.vertexAttribPointer(N,F,H,D,k,J)}function y(N,F,H,D){S();let k=D.attributes,J=H.getAttributes(),Z=F.defaultAttributeValues;for(let nt in J){let X=J[nt];if(X.location>=0){let j=k[nt];if(j===void 0&&(nt==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),nt==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let et=j.normalized,At=j.itemSize,Tt=t.get(j);if(Tt===void 0)continue;let jt=Tt.buffer,Ht=Tt.type,qt=Tt.bytesPerElement,q=Ht===i.INT||Ht===i.UNSIGNED_INT||j.gpuType===Lr;if(j.isInterleavedBufferAttribute){let Q=j.data,_t=Q.stride,Pt=j.offset;if(Q.isInstancedInterleavedBuffer){for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let mt=0;mt<X.locationSize;mt++)R(X.location+mt,At/X.locationSize,Ht,et,_t*qt,(Pt+At/X.locationSize*mt)*qt,q)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q,j.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Q=0;Q<X.locationSize;Q++)R(X.location+Q,At/X.locationSize,Ht,et,At*qt,At/X.locationSize*Q*qt,q)}}else if(Z!==void 0){let et=Z[nt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}E()}function M(){A();for(let N in n){let F=n[N];for(let H in F){let D=F[H];for(let k in D){let J=D[k];for(let Z in J)u(J[Z].object),delete J[Z];delete D[k]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let H in F){let D=F[H];for(let k in D){let J=D[k];for(let Z in J)u(J[Z].object),delete J[Z];delete D[k]}}delete n[N.id]}function w(N){for(let F in n){let H=n[F];for(let D in H){let k=H[D];if(k[N.id]===void 0)continue;let J=k[N.id];for(let Z in J)u(J[Z].object),delete J[Z];delete k[N.id]}}}function _(N){for(let F in n){let H=n[F],D=N.isInstancedMesh===!0?N.id:0,k=H[D];if(k!==void 0){for(let J in k){let Z=k[J];for(let nt in Z)u(Z[nt].object),delete Z[nt];delete k[J]}delete H[D],Object.keys(H).length===0&&delete n[F]}}}function A(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function Gf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Xe&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let _=w===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Fe&&w!==tn&&!_&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:y,maxSamples:M,samples:b}}function Wf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,R=E*4,y=d.clippingState||null;l.value=y,y=u(x,h,R,p);for(let M=0;M!==R;++M)y[M]=e[M];d.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,x!==!0||m===null){let d=p+S*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let R=0,y=p;R!==S;++R,y+=4)a.copy(f[R]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Vi=4,Xf=6,qf=20,Yf=256,bs=new zn,pc=new Gt,Po=null,Lo=0,No=0,Do=!1,Zf=new z,ti=new z,va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zf}=r;Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Po,Lo,No),this._renderer.xr.enabled=Do,t.scissorTest=!1,zi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kn||t.mapping===Qn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Po=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:en,format:Xe,colorSpace:$i,depthBuffer:!1},s=mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Jf(r)),this._blurMaterial=Kf(r,t,e),this._ggxMaterial=$f(r,t,e)}return s}_compileMaterial(t){let e=new we(new We,t);this._renderer.compile(e,bs)}_sceneToCubeUV(t,e,n,s,r){let l=new De(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(pc),f.toneMapping=Qe,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new Ri,new is({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,d=!1,E=t.background;E?E.isColor&&(m.color.copy(E),t.background=null,d=!0):(m.color.copy(pc),d=!0);for(let R=0;R<6;R++){let y=R%3;y===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[R],r.y,r.z)):y===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[R]));let M=this._cubeSize;zi(s,y*M,R>2?M:0,M,M),f.setRenderTarget(s),d&&f.render(S,l),f.render(t,l)}f.toneMapping=p,f.autoClear=h,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===kn||t.mapping===Qn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;zi(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,bs)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,p=f*h,{_lodMax:x}=this,S=this._sizeLods[n],m=3*S*(n>x-Vi?n-x+Vi:0),d=4*(this._cubeSize-S);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,zi(r,m,d,3*S,2*S),s.setRenderTarget(r),s.render(o,bs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,zi(t,m,d,3*S,2*S),s.setRenderTarget(t),s.render(o,bs)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-Vi?s-this._lodMax+Vi:0),h=4*(this._cubeSize-u);zi(e,f,h,3*u,2*u),a.setRenderTarget(e),a.render(l,bs)}};function Jf(i){let t=[],e=[],n=i,s=i-Vi+1+Xf;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,p=3,x=new Float32Array(p*h*f),S=new Float32Array(p*h*f);for(let d=0;d<f;d++){let E=d%3*2/3-1,R=d>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(y,p*h*d);for(let M=0;M<h;M++){let b=u[M*2]*2-1,w=u[M*2+1]*2-1;d===0?ti.set(1,w,b):d===1?ti.set(-b,1,-w):d===2?ti.set(-b,w,1):d===3?ti.set(-1,w,-b):d===4?ti.set(-b,-1,w):ti.set(b,w,-1),ti.toArray(S,(d*h+M)*p)}}let m=new We;m.setAttribute("position",new He(x,p)),m.setAttribute("outputDirection",new He(S,p)),e.push(new we(m,null)),n>Vi&&n--}return{lodMeshes:e,sizeLods:t}}function mc(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zi(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $f(i,t,e){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Yf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ma(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Kf(i,t,e){return new ze({name:"SphericalGaussianBlur",defines:{SAMPLES:qf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ma(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function gc(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function _c(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Ma(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ya=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:un});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=ye),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Qf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ui||p===Ir)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let S=new ya(x.height);return S.fromEquirectangularTexture(i,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===Ui||p===Ir,S=p===kn||p===Qn;if(x||S){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new va(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return x&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new va(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Ui?h.mapping=kn:p===Ir&&(h.mapping=Qn),h}function l(h){let p=0,x=6;for(let S=0;S<x;S++)h[S]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function jf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function tp(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,S=0;if(x===void 0)return;if(p!==null){let E=p.array;S=p.version;for(let R=0,y=E.length;R<y;R+=3){let M=E[R+0],b=E[R+1],w=E[R+2];h.push(M,b,b,w,w,M)}}else{let E=x.array;S=x.version;for(let R=0,y=E.length/3-1;R<y;R+=3){let M=R+0,b=R+1,w=R+2;h.push(M,b,b,w,w,M)}}let m=new(x.count>=65535?ns:es)(h,1);m.version=S;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ep(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let S=0;for(let m=0;m<p;m++)S+=h[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function np(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ip(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let A=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let y=o.attributes.position.count*R,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*M*4*f),w=new Qi(b,y,M,f);w.type=tn,w.needsUpdate=!0;let _=R*4;for(let C=0;C<f;C++){let N=m[C],F=d[C],H=E[C],D=y*M*4*C;for(let k=0;k<N.count;k++){let J=k*_;p===!0&&(s.fromBufferAttribute(N,k),b[D+J+0]=s.x,b[D+J+1]=s.y,b[D+J+2]=s.z,b[D+J+3]=0),x===!0&&(s.fromBufferAttribute(F,k),b[D+J+4]=s.x,b[D+J+5]=s.y,b[D+J+6]=s.z,b[D+J+7]=0),S===!0&&(s.fromBufferAttribute(H,k),b[D+J+8]=s.x,b[D+J+9]=s.y,b[D+J+10]=s.z,b[D+J+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new Nt(y,M)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function sp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var rp={[lo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[po]:"AGX_TONE_MAPPING",[mo]:"NEUTRAL_TONE_MAPPING",[fo]:"CUSTOM_TONE_MAPPING"};function ap(i,t,e,n,s,r){let a=new Ue(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new We;c.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new we(c,u),h=new zn(-1,1,1,-1,0,1),p=null,x=null,S=!1,m,d=null,E=[],R=!1;this.setSize=function(y,M){a.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let b=0;b<E.length;b++){let w=E[b];w.setSize&&w.setSize(y,M)}},this.setEffects=function(y){E=y,R=E.length>0&&E[0].isRenderPass===!0;let M=a.width,b=a.height;E.length>0&&o===null&&(o=new Ue(M,b,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(M,b,{type:en,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<E.length;w++){let _=E[w];_.setSize&&_.setSize(M,b)}},this.begin=function(y,M){if(S||y.toneMapping===Qe&&E.length===0)return!1;if(d=M,M!==null){let b=M.width,w=M.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return R===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Qe,!0},this.hasRenderPass=function(){return R},this.end=function(y,M){y.toneMapping=m,S=!0;let b=a,w=o;for(let _=0;_<E.length;_++){let A=E[_];A.enabled!==!1&&(A.render(y,w,b,M),A.needsSwap!==!1&&(b=w,w=w===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},kt.getTransfer(p)===Jt&&(u.defines.SRGB_TRANSFER="");let _=rp[x];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(d),y.render(f,h),d=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Oc=new Ae,Oo=new Un(1,1),Bc=new Qi,zc=new cr,Vc=new ss,xc=[],vc=[],yc=new Float32Array(16),Sc=new Float32Array(9),Mc=new Float32Array(4);function Gi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ba(i,t){let e=vc[t];e===void 0&&(e=new Int32Array(t),vc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function up(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Mc.set(n),i.uniformMatrix2fv(this.addr,!1,Mc),me(e,n)}}function dp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Sc.set(n),i.uniformMatrix3fv(this.addr,!1,Sc),me(e,n)}}function fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),me(e,n)}}function pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function xp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Oo.compareFunction=e.isReversedDepthBuffer()?ga:ma,r=Oo):r=Oc,e.setTexture2D(t||r,s)}function bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zc,s)}function Tp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vc,s)}function Ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bc,s)}function Ap(i){switch(i){case 5126:return op;case 35664:return lp;case 35665:return cp;case 35666:return hp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return _p;case 5125:return xp;case 36294:return vp;case 36295:return yp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return Mp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ep}}function wp(i,t){i.uniform1fv(this.addr,t)}function Cp(i,t){let e=Gi(t,this.size,2);i.uniform2fv(this.addr,e)}function Rp(i,t){let e=Gi(t,this.size,3);i.uniform3fv(this.addr,e)}function Ip(i,t){let e=Gi(t,this.size,4);i.uniform4fv(this.addr,e)}function Pp(i,t){let e=Gi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lp(i,t){let e=Gi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Np(i,t){let e=Gi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dp(i,t){i.uniform1iv(this.addr,t)}function Up(i,t){i.uniform2iv(this.addr,t)}function Fp(i,t){i.uniform3iv(this.addr,t)}function Op(i,t){i.uniform4iv(this.addr,t)}function Bp(i,t){i.uniform1uiv(this.addr,t)}function zp(i,t){i.uniform2uiv(this.addr,t)}function Vp(i,t){i.uniform3uiv(this.addr,t)}function kp(i,t){i.uniform4uiv(this.addr,t)}function Gp(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oo:a=Oc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Hp(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zc,r[a])}function Wp(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Vc,r[a])}function Xp(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bc,r[a])}function qp(i){switch(i){case 5126:return wp;case 35664:return Cp;case 35665:return Rp;case 35666:return Ip;case 35674:return Pp;case 35675:return Lp;case 35676:return Np;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return Vp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}var Bo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ap(e.type)}},zo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qp(e.type)}},Vo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uo=/(\w+)(\])?(\[|\.)?/g;function bc(i,t){i.seq.push(t),i.map[t.id]=t}function Yp(i,t,e){let n=i.name,s=n.length;for(Uo.lastIndex=0;;){let r=Uo.exec(n),a=Uo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bc(e,c===void 0?new Bo(o,i,t):new zo(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Vo(o),bc(e,f)),e=f}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zp=37297,Jp=0;function $p(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ec=new It;function Kp(i){kt._getMatrix(Ec,kt.workingColorSpace,i);let t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(kt.getTransfer(i)){case Ki:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ac(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$p(i.getShaderSource(t),o)}else return r}function Qp(i,t){let e=Kp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var jp={[lo]:"Linear",[co]:"Reinhard",[ho]:"Cineon",[uo]:"ACESFilmic",[po]:"AgX",[mo]:"Neutral",[fo]:"Custom"};function tm(i,t){let e=jp[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new z;function em(){kt.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function im(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Es(i){return i!==""}function wc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(i){return i.replace(rm,om)}var am=new Map;function om(i,t){let e=Ut[t];if(e===void 0){let n=am.get(t);if(n!==void 0)e=Ut[n],Ct('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ko(e)}var lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(lm,cm)}function cm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hm={[fs]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function um(i){return hm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dm={[kn]:"ENVMAP_TYPE_CUBE",[Qn]:"ENVMAP_TYPE_CUBE",[ps]:"ENVMAP_TYPE_CUBE_UV"};function fm(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":dm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var pm={[Qn]:"ENVMAP_MODE_REFRACTION"};function mm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gm={[oo]:"ENVMAP_BLENDING_MULTIPLY",[Yl]:"ENVMAP_BLENDING_MIX",[Zl]:"ENVMAP_BLENDING_ADD"};function _m(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gm[i.combine]||"ENVMAP_BLENDING_NONE"}function xm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=um(e),c=fm(e),u=mm(e),f=_m(e),h=xm(e),p=nm(e),x=im(r),S=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),d.length>0&&(d+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),d=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qe?"#define TONE_MAPPING":"",e.toneMapping!==Qe?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Qe?tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,Qp("linearToOutputTexel",e.outputColorSpace),em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=ko(a),a=wc(a,e),a=Cc(a,e),o=ko(o),o=wc(o,e),o=Cc(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let R=E+m+a,y=E+d+o,M=Tc(s,s.VERTEX_SHADER,R),b=Tc(s,s.FRAGMENT_SHADER,y);s.attachShader(S,M),s.attachShader(S,b),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function w(N){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(S)||"",H=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(b)||"",k=F.trim(),J=H.trim(),Z=D.trim(),nt=!0,X=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,M,b);else{let j=Ac(s,M,"vertex"),et=Ac(s,b,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+j+`
`+et)}else k!==""?Ct("WebGLProgram: Program Info Log:",k):(J===""||Z==="")&&(X=!1);X&&(N.diagnostics={runnable:nt,programLog:k,vertexShader:{log:J,prefix:m},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(M),s.deleteShader(b),_=new ki(s,S),A=sm(s,S)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(S,Zp)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=b,this}var ym=0,Go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ho(t),e.set(t,n)),n}},Ho=class{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}};function Sm(i){return i===Wn||i===ys||i===Ss}function Mm(i,t,e,n,s,r){let a=new ji,o=new Go,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,A,C,N,F,H){let D=N.fog,k=F.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=t.get(_.envMap||J,Z),X=nt&&nt.mapping===ps?nt.image.height:null,j=p[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Ct("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,At=et!==void 0?et.length:0,Tt=0;k.morphAttributes.position!==void 0&&(Tt=1),k.morphAttributes.normal!==void 0&&(Tt=2),k.morphAttributes.color!==void 0&&(Tt=3);let jt,Ht,qt,q;if(j){let ee=fn[j];jt=ee.vertexShader,Ht=ee.fragmentShader}else{jt=_.vertexShader,Ht=_.fragmentShader;let ee=o.getVertexShaderStage(_),Yt=o.getFragmentShaderStage(_);o.update(_,ee,Yt),qt=ee.id,q=Yt.id}let Q=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,mt=F.isBatchedMesh===!0,Ft=!!_.map,fe=!!_.matcap,Ot=!!nt,Xt=!!_.aoMap,te=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,ge=!!_.displacementMap,Ne=!!_.emissiveMap,oe=!!_.metalnessMap,he=!!_.roughnessMap,L=_.anisotropy>0,Se=_.clearcoat>0,$t=_.dispersion>0,T=_.retroreflectivity>0,g=_.iridescence>0,U=_.sheen>0,V=_.transmission>0,W=L&&!!_.anisotropyMap,it=Se&&!!_.clearcoatMap,st=Se&&!!_.clearcoatNormalMap,Y=Se&&!!_.clearcoatRoughnessMap,K=g&&!!_.iridescenceMap,rt=g&&!!_.iridescenceThicknessMap,Mt=U&&!!_.sheenColorMap,ct=U&&!!_.sheenRoughnessMap,at=!!_.specularMap,bt=!!_.specularColorMap,wt=!!_.specularIntensityMap,Lt=V&&!!_.transmissionMap,P=V&&!!_.thicknessMap,ot=!!_.gradientMap,$=!!_.alphaMap,lt=_.alphaTest>0,ft=!!_.alphaHash,tt=!!_.extensions,Et=Qe;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Et=i.toneMapping);let yt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:jt,fragmentShader:Ht,defines:_.defines,customVertexShaderID:qt,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:mt,batchingColor:mt&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:fe,envMap:Ot,envMapMode:Ot&&nt.mapping,envMapCubeUVHeight:X,aoMap:Xt,lightMap:te,bumpMap:Vt,normalMap:re,displacementMap:ge,emissiveMap:Ne,normalMapObjectSpace:re&&_.normalMapType===Kl,normalMapTangentSpace:re&&_.normalMapType===pa,packedNormalMap:re&&_.normalMapType===pa&&Sm(_.normalMap.format),metalnessMap:oe,roughnessMap:he,anisotropy:L,anisotropyMap:W,clearcoat:Se,clearcoatMap:it,clearcoatNormalMap:st,clearcoatRoughnessMap:Y,dispersion:$t,retroreflection:T,iridescence:g,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:U,sheenColorMap:Mt,sheenRoughnessMap:ct,specularMap:at,specularColorMap:bt,specularIntensityMap:wt,transmission:V,transmissionMap:Lt,thicknessMap:P,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Di&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:ft,combine:_.combine,mapUv:Ft&&x(_.map.channel),aoMapUv:Xt&&x(_.aoMap.channel),lightMapUv:te&&x(_.lightMap.channel),bumpMapUv:Vt&&x(_.bumpMap.channel),normalMapUv:re&&x(_.normalMap.channel),displacementMapUv:ge&&x(_.displacementMap.channel),emissiveMapUv:Ne&&x(_.emissiveMap.channel),metalnessMapUv:oe&&x(_.metalnessMap.channel),roughnessMapUv:he&&x(_.roughnessMap.channel),anisotropyMapUv:W&&x(_.anisotropyMap.channel),clearcoatMapUv:it&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ct&&x(_.sheenRoughnessMap.channel),specularMapUv:at&&x(_.specularMap.channel),specularColorMapUv:bt&&x(_.specularColorMap.channel),specularIntensityMapUv:wt&&x(_.specularIntensityMap.channel),transmissionMapUv:Lt&&x(_.transmissionMap.channel),thicknessMapUv:P&&x(_.thicknessMap.channel),alphaMapUv:$&&x(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||L),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ft||$),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Tt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&kt.getTransfer(_.map.colorSpace)===Jt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&kt.getTransfer(_.emissiveMap.colorSpace)===Jt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===Le,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)A.push(C),A.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(d(A,_),E(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function d(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function E(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function R(_){let A=p[_.type],C;if(A){let N=fn[A];C=uc.clone(N.uniforms)}else C=_.uniforms;return C}function y(_,A){let C=u.get(A);return C!==void 0?++C.usedTimes:(C=new vm(i,A,_,s),c.push(C),u.set(A,C)),C}function M(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function w(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:R,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function bm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,S,m,d){let E=i[t];return E===void 0?(E={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:d},i[t]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=x,E.materialVariant=a(h),E.groupOrder=S,E.renderOrder=h.renderOrder,E.z=m,E.group=d),t++,E}function l(h,p,x,S,m,d,E){E.reversedDepth===!0&&(m=-m);let R=o(h,p,x,S,m,d);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(h,p,x,S,m,d){let E=o(h,p,x,S,m,d);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):e.unshift(E)}function u(h,p){e.length>1&&e.sort(h||Tm),n.length>1&&n.sort(p||Pc),s.length>1&&s.sort(p||Pc)}function f(){for(let h=t,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Em(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lc,i.set(n,[a])):s>=r.length?(a=new Lc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Gt};break;case"SpotLight":e={position:new z,direction:new z,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cm=0;function Rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Im(i){let t=new Am,e=wm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new le,a=new le;function o(c){let u=0,f=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,x=0,S=0,m=0,d=0,E=0,R=0,y=0,M=0,b=0,w=0,_=0,A=0,C=0;c.sort(Rm);for(let F=0,H=c.length;F<H;F++){let D=c[F],k=D.color,J=D.intensity,Z=D.distance,nt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Wn?nt=D.shadow.map.texture:nt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*J,f+=k.g*J,h+=k.b*J;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],J);C++}else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[x]=et,n.sunShadowMap[x]=nt;let At=j.getViewportCount();for(let Tt=0;Tt<At;Tt++)n.sunShadowMatrix[S+Tt]=j.getMatrix(Tt),n.sunShadowCascade[S+Tt]=j._cascadeData[Tt];S+=At,x++}n.sun[p]=X,p++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(k).multiplyScalar(J),X.distance=Z,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[E]=X;let j=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,j.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[E]=j.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[E]=et,n.spotShadowMap[E]=nt,w++}E++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(k).multiplyScalar(J),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=X,R++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let j=D.shadow,et=e.get(D);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[d]=et,n.pointShadowMap[d]=nt,n.pointShadowMatrix[d]=D.shadow.matrix,b++}n.point[d]=X,d++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(J),X.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[y]=X,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let N=n.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==d||N.spotLength!==E||N.rectAreaLength!==R||N.hemiLength!==y||N.numSunShadows!==x||N.numDirectionalShadows!==M||N.numPointShadows!==b||N.numSpotShadows!==w||N.numSpotMaps!==_||N.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=E,n.rectArea.length=R,n.point.length=d,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,N.sunLength=p,N.directionalLength=m,N.pointLength=d,N.spotLength=E,N.rectAreaLength=R,N.hemiLength=y,N.numSunShadows=x,N.numDirectionalShadows=M,N.numPointShadows=b,N.numSpotShadows=w,N.numSpotMaps=_,N.numLightProbes=C,n.version=Cm++)}function l(c,u){let f=0,h=0,p=0,x=0,S=0,m=0,d=u.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let y=c[E];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),f++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),h++}else if(y.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),x++}else if(y.isRectAreaLight){let M=n.rectArea[S];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function Nc(i){let t=new Im(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Pm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nc(i),t.set(s,[o])):r>=a.length?(o=new Nc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dm=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Um=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Dc=new le,Ts=new z,Fo=new z;function Fm(i,t,e){let n=new Ci,s=new Nt,r=new Nt,a=new ae,o=new pr,l=new mr,c={},u=e.maxTextureSize,f={[Vn]:Le,[Le]:Vn,[hn]:hn},h=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Lm,fragmentShader:Nm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new we(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let d=this.type;this.render=function(b,w,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Cl&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(un),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=d!==this.type;H&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let J=b[D],Z=J.shadow;if(Z===void 0){Ct("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let nt=Z.getFrameExtents();s.multiply(nt),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,Z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=X,Z.map===null||H===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ni){if(J.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Ue(s.x,s.y,{format:Wn,type:en,minFilter:ye,magFilter:ye,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new Un(s.x,s.y,tn),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=on,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ve,Z.map.depthTexture.magFilter=ve}else J.isPointLight?(Z.map=new ya(s.x),Z.map.depthTexture=new dr(s.x,je)):(Z.map=new Ue(s.x,s.y),Z.map.depthTexture=new Un(s.x,s.y,je)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=on,this.type===fs?(Z.map.depthTexture.compareFunction=X?ga:ma,Z.map.depthTexture.minFilter=ye,Z.map.depthTexture.magFilter=ye):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ve,Z.map.depthTexture.magFilter=ve);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let j=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,_);for(let et=0;et<j;et++){let At=Z.getCamera(et);if(J.isPointLight){let Tt=Z.camera,jt=Z.matrix,Ht=J.distance||Tt.far;Ht!==Tt.far&&(Tt.far=Ht,Tt.updateProjectionMatrix()),Ts.setFromMatrixPosition(J.matrixWorld),Tt.position.copy(Ts),Fo.copy(Tt.position),Fo.add(Dm[et]),Tt.up.copy(Um[et]),Tt.lookAt(Fo),Tt.updateMatrixWorld(),jt.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Dc.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Dc,Tt.coordinateSystem,Tt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,et),i.clear();else{et===0&&(i.setRenderTarget(Z.map),i.clear());let Tt=Z.getViewport(et);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),F.viewport(a)}n=Z.getFrustum(et),y(w,_,At,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Ni&&E(Z,_),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(A,C,N)};function E(b,w){let _=t.update(S);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ue(s.x,s.y,{format:Wn,type:en}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,_,h,S,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,_,p,S,null)}function R(b,w,_,A){let C=null,N=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=C.uuid,H=w.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let k=D[H];k===void 0&&(k=C.clone(),D[H]=k,w.addEventListener("dispose",M)),C=k}if(C.visible=w.visible,C.wireframe=w.wireframe,A===Ni?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:f[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=_}return C}function y(b,w,_,A,C){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ni)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let H=t.update(b),D=b.material;if(Array.isArray(D)){let k=H.groups;for(let J=0,Z=k.length;J<Z;J++){let nt=k[J],X=D[nt.materialIndex];if(X&&X.visible){let j=R(b,X,A,C);b.onBeforeShadow(i,b,w,_,H,j,nt),i.renderBufferDirect(_,null,H,j,b,nt),b.onAfterShadow(i,b,w,_,H,j,nt)}}}else if(D.visible){let k=R(b,D,A,C);b.onBeforeShadow(i,b,w,_,H,k,null),i.renderBufferDirect(_,null,H,k,b,null),b.onAfterShadow(i,b,w,_,H,k,null)}}let F=b.children;for(let H=0,D=F.length;H<D;H++)y(F[H],w,_,A,C)}function M(b){b.target.removeEventListener("dispose",M);for(let _ in c){let A=c[_],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function Om(i,t){function e(){let P=!1,ot=new ae,$=null,lt=new ae(0,0,0,0);return{setMask:function(ft){$!==ft&&!P&&(i.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){P=ft},setClear:function(ft,tt,Et,yt,ee){ee===!0&&(ft*=yt,tt*=yt,Et*=yt),ot.set(ft,tt,Et,yt),lt.equals(ot)===!1&&(i.clearColor(ft,tt,Et,yt),lt.copy(ot))},reset:function(){P=!1,$=null,lt.set(-1,0,0,0)}}}function n(){let P=!1,ot=!1,$=null,lt=null,ft=null;return{setReversed:function(tt){if(ot!==tt){let Et=t.get("EXT_clip_control");tt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let yt=ft;ft=null,this.setClear(yt)}},getReversed:function(){return ot},setTest:function(tt){tt?Q(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(tt){$!==tt&&!P&&(i.depthMask(tt),$=tt)},setFunc:function(tt){if(ot&&(tt=cc[tt]),lt!==tt){switch(tt){case Ks:i.depthFunc(i.NEVER);break;case Qs:i.depthFunc(i.ALWAYS);break;case js:i.depthFunc(i.LESS);break;case yi:i.depthFunc(i.LEQUAL);break;case tr:i.depthFunc(i.EQUAL);break;case er:i.depthFunc(i.GEQUAL);break;case nr:i.depthFunc(i.GREATER);break;case ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=tt}},setLocked:function(tt){P=tt},setClear:function(tt){ft!==tt&&(ft=tt,ot&&(tt=1-tt),i.clearDepth(tt))},reset:function(){P=!1,$=null,lt=null,ft=null,ot=!1}}}function s(){let P=!1,ot=null,$=null,lt=null,ft=null,tt=null,Et=null,yt=null,ee=null;return{setTest:function(Yt){P||(Yt?Q(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Yt){ot!==Yt&&!P&&(i.stencilMask(Yt),ot=Yt)},setFunc:function(Yt,qe,nn){($!==Yt||lt!==qe||ft!==nn)&&(i.stencilFunc(Yt,qe,nn),$=Yt,lt=qe,ft=nn)},setOp:function(Yt,qe,nn){(tt!==Yt||Et!==qe||yt!==nn)&&(i.stencilOp(Yt,qe,nn),tt=Yt,Et=qe,yt=nn)},setLocked:function(Yt){P=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){P=!1,ot=null,$=null,lt=null,ft=null,tt=null,Et=null,yt=null,ee=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],S=null,m=!1,d=null,E=null,R=null,y=null,M=null,b=null,w=null,_=new Gt(0,0,0),A=0,C=!1,N=null,F=null,H=null,D=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,nt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=nt>=2);let j=null,et={},At=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),jt=new ae().fromArray(At),Ht=new ae().fromArray(Tt);function qt(P,ot,$,lt){let ft=new Uint8Array(4),tt=i.createTexture();i.bindTexture(P,tt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<$;Et++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ot+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return tt}let q={};q[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(yi),Vt(!1),re(eo),Q(i.CULL_FACE),Xt(un);function Q(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function _t(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Pt(P,ot){return h[P]!==ot?(i.bindFramebuffer(P,ot),h[P]=ot,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function mt(P,ot){let $=x,lt=!1;if(P){$=p.get(ot),$===void 0&&($=[],p.set(ot,$));let ft=P.textures;if($.length!==ft.length||$[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Et=ft.length;tt<Et;tt++)$[tt]=i.COLOR_ATTACHMENT0+tt;$.length=ft.length,lt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,lt=!0);lt&&i.drawBuffers($)}function Ft(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let fe={[Kn]:i.FUNC_ADD,[Il]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};fe[Ll]=i.MIN,fe[Nl]=i.MAX;let Ot={[Dl]:i.ZERO,[Ul]:i.ONE,[Fl]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[Gl]:i.SRC_ALPHA_SATURATE,[Vl]:i.DST_COLOR,[Bl]:i.DST_ALPHA,[Ol]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[kl]:i.ONE_MINUS_DST_COLOR,[zl]:i.ONE_MINUS_DST_ALPHA,[Hl]:i.CONSTANT_COLOR,[Wl]:i.ONE_MINUS_CONSTANT_COLOR,[Xl]:i.CONSTANT_ALPHA,[ql]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(P,ot,$,lt,ft,tt,Et,yt,ee,Yt){if(P===un){m===!0&&(_t(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),P!==Rl){if(P!==d||Yt!==C){if((E!==Kn||M!==Kn)&&(i.blendEquation(i.FUNC_ADD),E=Kn,M=Kn),Yt)switch(P){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFunc(i.ONE,i.ONE);break;case io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",P);break}else switch(P){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case io:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case so:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",P);break}R=null,y=null,b=null,w=null,_.set(0,0,0),A=0,d=P,C=Yt}return}ft=ft||ot,tt=tt||$,Et=Et||lt,(ot!==E||ft!==M)&&(i.blendEquationSeparate(fe[ot],fe[ft]),E=ot,M=ft),($!==R||lt!==y||tt!==b||Et!==w)&&(i.blendFuncSeparate(Ot[$],Ot[lt],Ot[tt],Ot[Et]),R=$,y=lt,b=tt,w=Et),(yt.equals(_)===!1||ee!==A)&&(i.blendColor(yt.r,yt.g,yt.b,ee),_.copy(yt),A=ee),d=P,C=!1}function te(P,ot){P.side===hn?_t(i.CULL_FACE):Q(i.CULL_FACE);let $=P.side===Le;ot&&($=!$),Vt($),P.blending===Di&&P.transparent===!1?Xt(un):Xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function re(P){P!==Al?(Q(i.CULL_FACE),P!==F&&(P===eo?i.cullFace(i.BACK):P===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),F=P}function ge(P){P!==H&&(Z&&i.lineWidth(P),H=P)}function Ne(P,ot,$){P?(Q(i.POLYGON_OFFSET_FILL),(D!==ot||k!==$)&&(D=ot,k=$,a.getReversed()&&(ot=-ot),i.polygonOffset(ot,$))):_t(i.POLYGON_OFFSET_FILL)}function oe(P){P?Q(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function he(P){P===void 0&&(P=i.TEXTURE0+J-1),j!==P&&(i.activeTexture(P),j=P)}function L(P,ot,$){$===void 0&&(j===null?$=i.TEXTURE0+J-1:$=j);let lt=et[$];lt===void 0&&(lt={type:void 0,texture:void 0},et[$]=lt),(lt.type!==P||lt.texture!==ot)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(P,ot||q[P]),lt.type=P,lt.texture=ot)}function Se(){let P=et[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function T(){try{i.compressedTexImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function g(){try{i.texSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function U(){try{i.texSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function it(){try{i.texStorage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function st(){try{i.texStorage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Y(){try{i.texImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function K(){try{i.texImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function rt(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function Mt(P,ot){f[P]!==ot&&(i.pixelStorei(P,ot),f[P]=ot)}function ct(P){jt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),jt.copy(P))}function at(P){Ht.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Ht.copy(P))}function bt(P,ot){let $=c.get(ot);$===void 0&&($=new WeakMap,c.set(ot,$));let lt=$.get(P);lt===void 0&&(lt=i.getUniformBlockIndex(ot,P.name),$.set(P,lt))}function wt(P,ot){let lt=c.get(ot).get(P);l.get(ot)!==lt&&(i.uniformBlockBinding(ot,lt,P.__bindingPointIndex),l.set(ot,lt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,et={},h={},p=new WeakMap,x=[],S=null,m=!1,d=null,E=null,R=null,y=null,M=null,b=null,w=null,_=new Gt(0,0,0),A=0,C=!1,N=null,F=null,H=null,D=null,k=null,jt.set(0,0,i.canvas.width,i.canvas.height),Ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:_t,bindFramebuffer:Pt,drawBuffers:mt,useProgram:Ft,setBlending:Xt,setMaterial:te,setFlipSided:Vt,setCullFace:re,setLineWidth:ge,setPolygonOffset:Ne,setScissorTest:oe,activeTexture:he,bindTexture:L,unbindTexture:Se,compressedTexImage2D:$t,compressedTexImage3D:T,texImage2D:Y,texImage3D:K,pixelStorei:Mt,getParameter:rt,updateUBOMapping:bt,uniformBlockBinding:wt,texStorage2D:it,texStorage3D:st,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:V,compressedTexSubImage3D:W,scissor:ct,viewport:at,reset:Lt}}function Bm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,u=new WeakMap,f=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(T,g){return x?new OffscreenCanvas(T,g):Mi("canvas")}function m(T,g,U){let V=1,W=$t(T);if((W.width>U||W.height>U)&&(V=U/Math.max(W.width,W.height)),V<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let it=Math.floor(V*W.width),st=Math.floor(V*W.height);h===void 0&&(h=S(it,st));let Y=g?S(it,st):h;return Y.width=it,Y.height=st,Y.getContext("2d").drawImage(T,0,0,it,st),Ct("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+it+"x"+st+")."),Y}else return"data"in T&&Ct("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T;return T}function d(T){return T.generateMipmaps}function E(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,g,U,V,W,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let st;V&&(st=t.get("EXT_texture_norm16"),st||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=g;if(g===i.RED&&(U===i.FLOAT&&(Y=i.R32F),U===i.HALF_FLOAT&&(Y=i.R16F),U===i.UNSIGNED_BYTE&&(Y=i.R8),U===i.UNSIGNED_SHORT&&st&&(Y=st.R16_EXT),U===i.SHORT&&st&&(Y=st.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.R8UI),U===i.UNSIGNED_SHORT&&(Y=i.R16UI),U===i.UNSIGNED_INT&&(Y=i.R32UI),U===i.BYTE&&(Y=i.R8I),U===i.SHORT&&(Y=i.R16I),U===i.INT&&(Y=i.R32I)),g===i.RG&&(U===i.FLOAT&&(Y=i.RG32F),U===i.HALF_FLOAT&&(Y=i.RG16F),U===i.UNSIGNED_BYTE&&(Y=i.RG8),U===i.UNSIGNED_SHORT&&st&&(Y=st.RG16_EXT),U===i.SHORT&&st&&(Y=st.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RG8UI),U===i.UNSIGNED_SHORT&&(Y=i.RG16UI),U===i.UNSIGNED_INT&&(Y=i.RG32UI),U===i.BYTE&&(Y=i.RG8I),U===i.SHORT&&(Y=i.RG16I),U===i.INT&&(Y=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),U===i.UNSIGNED_INT&&(Y=i.RGB32UI),U===i.BYTE&&(Y=i.RGB8I),U===i.SHORT&&(Y=i.RGB16I),U===i.INT&&(Y=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),U===i.UNSIGNED_INT&&(Y=i.RGBA32UI),U===i.BYTE&&(Y=i.RGBA8I),U===i.SHORT&&(Y=i.RGBA16I),U===i.INT&&(Y=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&st&&(Y=st.RGB16_EXT),U===i.SHORT&&st&&(Y=st.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),g===i.RGBA){let K=it?Ki:kt.getTransfer(W);U===i.FLOAT&&(Y=i.RGBA32F),U===i.HALF_FLOAT&&(Y=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Y=K===Jt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&st&&(Y=st.RGBA16_EXT),U===i.SHORT&&st&&(Y=st.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(T,g){let U;return T?g===null||g===je||g===Oi?U=i.DEPTH24_STENCIL8:g===tn?U=i.DEPTH32F_STENCIL8:g===Fi&&(U=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===je||g===Oi?U=i.DEPTH_COMPONENT24:g===tn?U=i.DEPTH_COMPONENT32F:g===Fi&&(U=i.DEPTH_COMPONENT16),U}function b(T,g){return d(T)===!0||T.isFramebufferTexture&&T.minFilter!==ve&&T.minFilter!==ye?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function w(T){let g=T.target;g.removeEventListener("dispose",w),A(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function _(T){let g=T.target;g.removeEventListener("dispose",_),N(g)}function A(T){let g=n.get(T);if(g.__webglInit===void 0)return;let U=T.source,V=p.get(U);if(V){let W=V[g.__cacheKey];W.usedTimes--,W.usedTimes===0&&C(T),Object.keys(V).length===0&&p.delete(U)}n.remove(T)}function C(T){let g=n.get(T);i.deleteTexture(g.__webglTexture);let U=T.source,V=p.get(U);delete V[g.__cacheKey],a.memory.textures--}function N(T){let g=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let W=0;W<g.__webglFramebuffer[V].length;W++)i.deleteFramebuffer(g.__webglFramebuffer[V][W]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=T.textures;for(let V=0,W=U.length;V<W;V++){let it=n.get(U[V]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(U[V])}n.remove(T)}let F=0;function H(){F=0}function D(){return F}function k(T){F=T}function J(){let T=F;return T>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function Z(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function nt(T,g){let U=n.get(T);if(T.isVideoTexture&&L(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let V=T.image;if(V===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(U,T,g);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function X(T,g){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){_t(U,T,g);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function j(T,g){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){_t(U,T,g);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function et(T,g){let U=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&U.__version!==T.version){Pt(U,T,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let At={[sr]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},Tt={[ve]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},jt={[jl]:i.NEVER,[sc]:i.ALWAYS,[tc]:i.LESS,[ma]:i.LEQUAL,[ec]:i.EQUAL,[ga]:i.GEQUAL,[nc]:i.GREATER,[ic]:i.NOTEQUAL};function Ht(T,g){if(g.type===tn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===ye||g.magFilter===Pr||g.magFilter===ms||g.magFilter===Gn||g.minFilter===ye||g.minFilter===Pr||g.minFilter===ms||g.minFilter===Gn)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,At[g.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,At[g.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,At[g.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Tt[g.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Tt[g.minFilter]),g.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,jt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ve||g.minFilter!==ms&&g.minFilter!==Gn||g.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function qt(T,g){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",w));let V=g.source,W=p.get(V);W===void 0&&(W={},p.set(V,W));let it=Z(g);if(it!==T.__cacheKey){W[it]===void 0&&(W[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),W[it].usedTimes++;let st=W[T.__cacheKey];st!==void 0&&(W[T.__cacheKey].usedTimes--,st.usedTimes===0&&C(g)),T.__cacheKey=it,T.__webglTexture=W[it].texture}return U}function q(T,g,U){return Math.floor(Math.floor(T/U)/g)}function Q(T,g,U,V){let it=T.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,V,g.data);else{it.sort((Mt,ct)=>Mt.start-ct.start);let st=0;for(let Mt=1;Mt<it.length;Mt++){let ct=it[st],at=it[Mt],bt=ct.start+ct.count,wt=q(at.start,g.width,4),Lt=q(ct.start,g.width,4);at.start<=bt+1&&wt===Lt&&q(at.start+at.count-1,g.width,4)===wt?ct.count=Math.max(ct.count,at.start+at.count-ct.start):(++st,it[st]=at)}it.length=st+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Mt=0,ct=it.length;Mt<ct;Mt++){let at=it[Mt],bt=Math.floor(at.start/4),wt=Math.ceil(at.count/4),Lt=bt%g.width,P=Math.floor(bt/g.width),ot=wt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Lt,P,ot,$,U,V,g.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function _t(T,g,U){let V=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(V=i.TEXTURE_3D);let W=qt(T,g),it=g.source;e.bindTexture(V,T.__webglTexture,i.TEXTURE0+U);let st=n.get(it);if(it.version!==st.__version||W===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let $=kt.getPrimaries(kt.workingColorSpace),lt=g.colorSpace===Mn?null:kt.getPrimaries(g.colorSpace),ft=g.colorSpace===Mn||$===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let K=m(g.image,!1,s.maxTextureSize);K=Se(g,K);let rt=r.convert(g.format,g.colorSpace),Mt=r.convert(g.type),ct=y(g.internalFormat,rt,Mt,g.normalized,g.colorSpace,g.isVideoTexture);Ht(V,g);let at,bt=g.mipmaps,wt=g.isVideoTexture!==!0,Lt=st.__version===void 0||W===!0,P=it.dataReady,ot=b(g,K);if(g.isDepthTexture)ct=M(g.format===Hn,g.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,ct,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,ct,K.width,K.height,0,rt,Mt,null));else if(g.isDataTexture)if(bt.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],wt?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,rt,Mt,at.data):e.texImage2D(i.TEXTURE_2D,$,ct,at.width,at.height,0,rt,Mt,at.data);g.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ot,ct,K.width,K.height),P&&Q(g,K,rt,Mt)):e.texImage2D(i.TEXTURE_2D,0,ct,K.width,K.height,0,rt,Mt,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ct,bt[0].width,bt[0].height,K.depth);for(let $=0,lt=bt.length;$<lt;$++)if(at=bt[$],g.format!==Xe)if(rt!==null)if(wt){if(P)if(g.layerUpdates.size>0){let ft=Io(at.width,at.height,g.format,g.type);for(let tt of g.layerUpdates){let Et=at.data.subarray(tt*ft/at.data.BYTES_PER_ELEMENT,(tt+1)*ft/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,tt,at.width,at.height,1,rt,Et)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,K.depth,rt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,ct,at.width,at.height,K.depth,0,at.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,K.depth,rt,Mt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,ct,at.width,at.height,K.depth,0,rt,Mt,at.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ot,ct,bt[0].width,bt[0].height);for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],g.format!==Xe?rt!==null?wt?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,$,ct,at.width,at.height,0,at.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,rt,Mt,at.data):e.texImage2D(i.TEXTURE_2D,$,ct,at.width,at.height,0,rt,Mt,at.data)}else if(g.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ct,K.width,K.height,K.depth),P)if(g.layerUpdates.size>0){let $=Io(K.width,K.height,g.format,g.type);for(let lt of g.layerUpdates){let ft=K.data.subarray(lt*$/K.data.BYTES_PER_ELEMENT,(lt+1)*$/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,K.width,K.height,1,rt,Mt,ft)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,Mt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,K.width,K.height,K.depth,0,rt,Mt,K.data);else if(g.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ot,ct,K.width,K.height,K.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,Mt,K.data)):e.texImage3D(i.TEXTURE_3D,0,ct,K.width,K.height,K.depth,0,rt,Mt,K.data);else if(g.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,ot,ct,K.width,K.height);else{let $=K.width,lt=K.height;for(let ft=0;ft<ot;ft++)e.texImage2D(i.TEXTURE_2D,ft,ct,$,lt,0,rt,Mt,null),$>>=1,lt>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),K.parentNode!==$){$.appendChild(K),f.add(g),$.onpaint=lt=>{let ft=lt.changedElements;for(let tt of f)ft.includes(tt.image)&&(tt.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let ft=i.RGBA,tt=i.RGBA,Et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,tt,Et,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(wt&&Lt){let $=$t(bt[0]);e.texStorage2D(i.TEXTURE_2D,ot,ct,$.width,$.height)}for(let $=0,lt=bt.length;$<lt;$++)at=bt[$],wt?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,rt,Mt,at):e.texImage2D(i.TEXTURE_2D,$,ct,rt,Mt,at);g.generateMipmaps=!1}else if(wt){if(Lt){let $=$t(K);e.texStorage2D(i.TEXTURE_2D,ot,ct,$.width,$.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,Mt,K)}else e.texImage2D(i.TEXTURE_2D,0,ct,rt,Mt,K);d(g)&&E(V),st.__version=it.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function Pt(T,g,U){if(g.image.length!==6)return;let V=qt(T,g),W=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);let it=n.get(W);if(W.version!==it.__version||V===!0){e.activeTexture(i.TEXTURE0+U);let st=kt.getPrimaries(kt.workingColorSpace),Y=g.colorSpace===Mn?null:kt.getPrimaries(g.colorSpace),K=g.colorSpace===Mn||st===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=g.isCompressedTexture||g.image[0].isCompressedTexture,Mt=g.image[0]&&g.image[0].isDataTexture,ct=[];for(let tt=0;tt<6;tt++)!rt&&!Mt?ct[tt]=m(g.image[tt],!0,s.maxCubemapSize):ct[tt]=Mt?g.image[tt].image:g.image[tt],ct[tt]=Se(g,ct[tt]);let at=ct[0],bt=r.convert(g.format,g.colorSpace),wt=r.convert(g.type),Lt=y(g.internalFormat,bt,wt,g.normalized,g.colorSpace),P=g.isVideoTexture!==!0,ot=it.__version===void 0||V===!0,$=W.dataReady,lt=b(g,at);Ht(i.TEXTURE_CUBE_MAP,g);let ft;if(rt){P&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Lt,at.width,at.height);for(let tt=0;tt<6;tt++){ft=ct[tt].mipmaps;for(let Et=0;Et<ft.length;Et++){let yt=ft[Et];g.format!==Xe?bt!==null?P?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Lt,yt.width,yt.height,0,yt.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,yt.width,yt.height,bt,wt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Lt,yt.width,yt.height,0,bt,wt,yt.data)}}}else{if(ft=g.mipmaps,P&&ot){ft.length>0&&lt++;let tt=$t(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Lt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Mt){P?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ct[tt].width,ct[tt].height,bt,wt,ct[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Lt,ct[tt].width,ct[tt].height,0,bt,wt,ct[tt].data);for(let Et=0;Et<ft.length;Et++){let ee=ft[Et].image[tt].image;P?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,ee.width,ee.height,bt,wt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Lt,ee.width,ee.height,0,bt,wt,ee.data)}}else{P?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt,wt,ct[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Lt,bt,wt,ct[tt]);for(let Et=0;Et<ft.length;Et++){let yt=ft[Et];P?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,bt,wt,yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Lt,bt,wt,yt.image[tt])}}}d(g)&&E(i.TEXTURE_CUBE_MAP),it.__version=W.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function mt(T,g,U,V,W,it){let st=r.convert(U.format,U.colorSpace),Y=r.convert(U.type),K=y(U.internalFormat,st,Y,U.normalized,U.colorSpace),rt=n.get(g),Mt=n.get(U);if(Mt.__renderTarget=g,!rt.__hasExternalTextures){let ct=Math.max(1,g.width>>it),at=Math.max(1,g.height>>it);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,it,K,ct,at,g.depth,0,st,Y,null):e.texImage2D(W,it,K,ct,at,0,st,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),he(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,W,Mt.__webglTexture,0,oe(g)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,W,Mt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(T,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),g.depthBuffer){let V=g.depthTexture,W=V&&V.isDepthTexture?V.type:null,it=M(g.stencilBuffer,W),st=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(g),it,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(g),it,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,it,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,T)}else{let V=g.textures;for(let W=0;W<V.length;W++){let it=V[W],st=r.convert(it.format,it.colorSpace),Y=r.convert(it.type),K=y(it.internalFormat,st,Y,it.normalized,it.colorSpace);he(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(g),K,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(g),K,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,K,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,g,U){let V=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(g.depthTexture);if(W.__renderTarget=g,(!W.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),V){if(W.__webglInit===void 0&&(W.__webglInit=!0,g.depthTexture.addEventListener("dispose",w)),W.__webglTexture===void 0){W.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,g.depthTexture);let rt=r.convert(g.depthTexture.format),Mt=r.convert(g.depthTexture.type),ct;g.depthTexture.format===on?ct=i.DEPTH_COMPONENT24:g.depthTexture.format===Hn&&(ct=i.DEPTH24_STENCIL8);for(let at=0;at<6;at++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ct,g.width,g.height,0,rt,Mt,null)}}else nt(g.depthTexture,0);let it=W.__webglTexture,st=oe(g),Y=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,K=g.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===on)he(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,it,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,it,0);else if(g.depthTexture.format===Hn)he(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,it,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(T){let g=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let V=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),V){let W=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,V.removeEventListener("dispose",W)};V.addEventListener("dispose",W),g.__depthDisposeCallback=W}g.__boundDepthTexture=V}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let V=0;V<6;V++)fe(g.__webglFramebuffer[V],T,V);else{let V=T.texture.mipmaps;V&&V.length>0?fe(g.__webglFramebuffer[0],T,0):fe(g.__webglFramebuffer,T,0)}else if(U){g.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[V]),g.__webglDepthbuffer[V]===void 0)g.__webglDepthbuffer[V]=i.createRenderbuffer(),Ft(g.__webglDepthbuffer[V],T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=g.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,it)}}else{let V=T.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Ft(g.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(T,g,U){let V=n.get(T);g!==void 0&&mt(V.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ot(T)}function te(T){let g=T.texture,U=n.get(T),V=n.get(g);T.addEventListener("dispose",_);let W=T.textures,it=T.isWebGLCubeRenderTarget===!0,st=W.length>1;if(st||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=g.version,a.memory.textures++),it){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let K=0;K<g.mipmaps.length;K++)U.__webglFramebuffer[Y][K]=i.createFramebuffer()}else U.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<g.mipmaps.length;Y++)U.__webglFramebuffer[Y]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(st)for(let Y=0,K=W.length;Y<K;Y++){let rt=n.get(W[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&he(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<W.length;Y++){let K=W[Y];U.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let rt=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),ct=y(K.internalFormat,rt,Mt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),at=oe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(U.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,g);for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)mt(U.__webglFramebuffer[Y][K],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else mt(U.__webglFramebuffer[Y],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);d(g)&&E(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let Y=0,K=W.length;Y<K;Y++){let rt=W[Y],Mt=n.get(rt),ct=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Mt.__webglTexture),Ht(ct,rt),mt(U.__webglFramebuffer,T,rt,i.COLOR_ATTACHMENT0+Y,ct,0),d(rt)&&E(ct)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,V.__webglTexture),Ht(Y,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)mt(U.__webglFramebuffer[K],T,g,i.COLOR_ATTACHMENT0,Y,K);else mt(U.__webglFramebuffer,T,g,i.COLOR_ATTACHMENT0,Y,0);d(g)&&E(Y),e.unbindTexture()}T.depthBuffer&&Ot(T)}function Vt(T){let g=T.textures;for(let U=0,V=g.length;U<V;U++){let W=g[U];if(d(W)){let it=R(T),st=n.get(W).__webglTexture;e.bindTexture(it,st),E(it),e.unbindTexture()}}}let re=[],ge=[];function Ne(T){if(T.samples>0){if(he(T)===!1){let g=T.textures,U=T.width,V=T.height,W=i.COLOR_BUFFER_BIT,it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(T),Y=g.length>1;if(Y)for(let rt=0;rt<g.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let K=T.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<g.length;rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let Mt=n.get(g[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,U,V,0,0,U,V,W,i.NEAREST),l===!0&&(re.length=0,ge.length=0,re.push(i.COLOR_ATTACHMENT0+rt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(re.push(it),ge.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ge)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<g.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let Mt=n.get(g[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let g=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function oe(T){return Math.min(s.maxSamples,T.samples)}function he(T){let g=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function L(T){let g=a.render.frame;u.get(T)!==g&&(u.set(T,g),T.update())}function Se(T,g){let U=T.colorSpace,V=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==$i&&U!==Mn&&(kt.getTransfer(U)===Jt?(V!==Xe||W!==Fe)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",U)),g}function $t(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=H,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=et,this.rebindTextures=Xt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=he,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function zm(i,t){function e(n,s=Mn){let r,a=kt.getTransfer(s);if(n===Fe)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_o)return i.BYTE;if(n===xo)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Lr)return i.INT;if(n===je)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===So)return i.ALPHA;if(n===Mo)return i.RGB;if(n===Xe)return i.RGBA;if(n===on)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===Wn)return i.RG;if(n===Fr)return i.RG_INTEGER;if(n===Or)return i.RGBA_INTEGER;if(n===gs||n===_s||n===xs||n===vs)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Br||n===zr||n===Vr||n===kr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===ys||n===Yr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gr||n===Hr)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ys)return r.COMPRESSED_RG11_EAC;if(n===Yr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zr||n===Jr||n===$r||n===Kr||n===Qr||n===jr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$r)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===Ss||n===fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ss)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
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

}`,Wo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new as(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Vm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xo=class extends ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new Wo,d={},E=e.getContextAttributes(),R=null,y=null,M=[],b=[],w=new Nt,_=null,A=null,C=new De;C.viewport=new ae;let N=new De;N.viewport=new ae;let F=[C,N],H=new Rr,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=M[q];return Q===void 0&&(Q=new Ai,M[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=M[q];return Q===void 0&&(Q=new Ai,M[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=M[q];return Q===void 0&&(Q=new Ai,M[q]=Q),Q.getHandSpace()};function J(q){let Q=b.indexOf(q.inputSource);if(Q===-1)return;let _t=M[Q];_t!==void 0&&(_t.update(q.inputSource,q.frame,c||a),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",nt);for(let q=0;q<M.length;q++){let Q=b[q];Q!==null&&(b[q]=null,M[q].disconnect(Q))}D=null,k=null,m.reset();for(let q in d)delete d[q];if(t.setRenderTarget(R),p=null,h=null,f=null,s=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(w.width,w.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",nt),E.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,mt=null;E.depth&&(mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=E.stencil?Hn:on,Pt=E.stencil?Oi:je);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ft),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Ue(h.textureWidth,h.textureHeight,{format:Xe,type:Fe,depthTexture:new Un(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _t={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ue(p.framebufferWidth,p.framebufferHeight,{format:Xe,type:Fe,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(q){for(let Q=0;Q<q.removed.length;Q++){let _t=q.removed[Q],Pt=b.indexOf(_t);Pt>=0&&(b[Pt]=null,M[Pt].disconnect(_t))}for(let Q=0;Q<q.added.length;Q++){let _t=q.added[Q],Pt=b.indexOf(_t);if(Pt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=b.length){b.push(_t),Pt=Ft;break}else if(b[Ft]===null){b[Ft]=_t,Pt=Ft;break}if(Pt===-1)break}let mt=M[Pt];mt&&mt.connect(_t)}}let X=new z,j=new z;function et(q,Q,_t){X.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let Pt=X.distanceTo(j),mt=Q.projectionMatrix.elements,Ft=_t.projectionMatrix.elements,fe=mt[14]/(mt[10]-1),Ot=mt[14]/(mt[10]+1),Xt=(mt[9]+1)/mt[5],te=(mt[9]-1)/mt[5],Vt=(mt[8]-1)/mt[0],re=(Ft[8]+1)/Ft[0],ge=fe*Vt,Ne=fe*re,oe=Pt/(-Vt+re),he=oe*-Vt;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),mt[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let L=fe+oe,Se=Ot+oe,$t=ge-he,T=Ne+(Pt-he),g=Xt*Ot/Se*L,U=te*Ot/Se*L;q.projectionMatrix.makePerspective($t,T,g,U,L,Se),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function At(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,_t=q.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),H.near=N.near=C.near=Q,H.far=N.far=C.far=_t,(D!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,k=H.far),H.layers.mask=q.layers.mask|6,C.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Pt=q.parent,mt=H.cameras;At(H,Pt);for(let Ft=0;Ft<mt.length;Ft++)At(mt[Ft],Pt);mt.length===2?et(H,C,N):H.projectionMatrix.copy(C.projectionMatrix),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),Tt(q,H,Pt)};function Tt(q,Q,_t){_t===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ti*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return d[q]};let jt=null;function Ht(q,Q){if(u=Q.getViewerPose(c||a),x=Q,u!==null){let _t=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Pt=!1;_t.length!==H.cameras.length&&(H.cameras.length=0,Pt=!0);for(let Ot=0;Ot<_t.length;Ot++){let Xt=_t[Ot],te=null;if(p!==null)te=p.getViewport(Xt);else{let re=f.getViewSubImage(h,Xt);te=re.viewport,Ot===0&&(t.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(y))}let Vt=F[Ot];Vt===void 0&&(Vt=new De,Vt.layers.enable(Ot),Vt.viewport=new ae,F[Ot]=Vt),Vt.matrix.fromArray(Xt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Xt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(te.x,te.y,te.width,te.height),Ot===0&&(H.matrix.copy(Vt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Pt===!0&&H.cameras.push(Vt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Ot=f.getDepthInformation(_t[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(mt&&mt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<_t.length;Ot++){let Xt=_t[Ot].camera;if(Xt){let te=d[Xt];te||(te=new as,d[Xt]=te);let Vt=f.getCameraImage(Xt);te.sourceTexture=Vt}}}}for(let _t=0;_t<M.length;_t++){let Pt=b[_t],mt=M[_t];Pt!==null&&mt!==void 0&&mt.update(Pt,Q,c||a)}jt&&jt(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let qt=new Uc;qt.setAnimationLoop(Ht),this.setAnimationLoop=function(q){jt=q},this.dispose=function(){}}},Gm=new le,kc=new It;kc.set(-1,0,0,0,1,0,0,0,1);function Hm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,wo(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,R,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,R):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Le&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Le&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),R=E.envMap,y=E.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kc),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,R){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=R*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let b=M.program;n.uniformBlockBinding(y,b)}function c(y,M){let b=s[y.id];b===void 0&&(m(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",E));let w=M.program;n.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(h(y),r[y.id]=_)}function u(y){let M=f();y.__bindingPointIndex=M;let b=i.createBuffer(),w=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let M=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,A=b.length;_<A;_++){let C=b[_];if(Array.isArray(C))for(let N=0,F=C.length;N<F;N++)p(C[N],_,N,w);else p(C,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,M,b,w){if(S(y,M,b,w)===!0){let _=y.__offset,A=y.value;if(Array.isArray(A)){let C=0;for(let N=0;N<A.length;N++){let F=A[N],H=d(F);x(F,y.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function x(y,M,b){typeof y=="number"||typeof y=="boolean"?M[0]=y:y.isMatrix3?(M[0]=y.elements[0],M[1]=y.elements[1],M[2]=y.elements[2],M[3]=0,M[4]=y.elements[3],M[5]=y.elements[4],M[6]=y.elements[5],M[7]=0,M[8]=y.elements[6],M[9]=y.elements[7],M[10]=y.elements[8],M[11]=0):ArrayBuffer.isView(y)?M.set(new y.constructor(y.buffer,y.byteOffset,M.length)):y.toArray(M,b)}function S(y,M,b,w){let _=y.value,A=M+"_"+b;if(w[A]===void 0)return typeof _=="number"||typeof _=="boolean"?w[A]=_:ArrayBuffer.isView(_)?w[A]=_.slice():w[A]=_.clone(),!0;{let C=w[A];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function m(y){let M=y.uniforms,b=0,w=16;for(let A=0,C=M.length;A<C;A++){let N=Array.isArray(M[A])?M[A]:[M[A]];for(let F=0,H=N.length;F<H;F++){let D=N[F],k=Array.isArray(D.value)?D.value:[D.value];for(let J=0,Z=k.length;J<Z;J++){let nt=k[J],X=d(nt),j=b%w,et=j%X.boundary,At=j+et;b+=et,At!==0&&w-At<X.storage&&(b+=w-At),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=X.storage}}}let _=b%w;return _>0&&(b+=w-_),y.__size=b,y.__cache={},this}function d(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",y),M}function E(y){let M=y.target;M.removeEventListener("dispose",E);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function R(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:R}}var Xm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function qm(){return dn===null&&(dn=new ur(Xm,16,16,Wn,en),dn.name="DFG_LUT",dn.minFilter=ye,dn.magFilter=ye,dn.wrapS=an,dn.wrapT=an,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var Sa=class{constructor(t={}){let{canvas:e=ac(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Fe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,m=new Set([Or,Fr,Ur]),d=new Set([Fe,je,Fi,Oi,Nr,Dr]),E=new Uint32Array(4),R=new Int32Array(4),y=new z,M=null,b=null,w=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qe,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,H=null,D=null,k=null;this._outputColorSpace=Ee;let J=0,Z=0,nt=null,X=-1,j=null,et=new ae,At=new ae,Tt=null,jt=new Gt(0),Ht=0,qt=e.width,q=e.height,Q=1,_t=null,Pt=null,mt=new ae(0,0,qt,q),Ft=new ae(0,0,qt,q),fe=!1,Ot=new Ci,Xt=!1,te=!1,Vt=new le,re=new z,ge=new ae,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function he(){return nt===null?Q:1}let L=n;function Se(v,I){return e.getContext(v,I)}let $t,T,g,U,V,W,it,st,Y,K,rt,Mt,ct,at,bt,wt,Lt,P,ot,$,lt,ft,tt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",qe,!1),L===null){let I="webgl2";if(L=Se(I,v),L===null)throw Se(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(v){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",qe,!1),Rt("WebGLRenderer: "+v.message),v}function Et(){$t=new jf(L),$t.init(),lt=new zm(L,$t),T=new Hf(L,$t,t,lt),g=new Om(L,$t),T.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),H=L.createFramebuffer(),D=L.createFramebuffer(),k=L.createFramebuffer(),U=new np(L),V=new bm,W=new Bm(L,$t,g,V,T,lt,U),it=new Qf(C),st=new iu(L),ft=new kf(L,st),Y=new tp(L,st,U,ft),K=new sp(L,Y,st,ft,U),P=new ip(L,T,W),bt=new Wf(V),rt=new Mm(C,it,$t,T,ft,bt),Mt=new Hm(C,V),ct=new Em,at=new Pm($t),Lt=new Vf(C,it,g,K,x,l),wt=new Fm(C,K,T),tt=new Wm(L,U,T,g),ot=new Gf(L,$t,U),$=new ep(L,$t,U),U.programs=rt.programs,C.capabilities=T,C.extensions=$t,C.properties=V,C.renderLists=ct,C.shadowMap=wt,C.state=g,C.info=U}S!==Fe&&(A=new ap(S,e.width,e.height,o,s,r));let yt=new Xo(C,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=$t.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$t.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(qt,q,!1))},this.getSize=function(v){return v.set(qt,q)},this.setSize=function(v,I,G=!0){if(yt.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=v,q=I,e.width=Math.floor(v*Q),e.height=Math.floor(I*Q),G===!0&&(e.style.width=v+"px",e.style.height=I+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(qt*Q,q*Q).floor()},this.setDrawingBufferSize=function(v,I,G){qt=v,q=I,Q=G,e.width=Math.floor(v*G),e.height=Math.floor(I*G),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(S===Fe){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(mt)},this.setViewport=function(v,I,G,O){v.isVector4?mt.set(v.x,v.y,v.z,v.w):mt.set(v,I,G,O),g.viewport(et.copy(mt).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(Ft)},this.setScissor=function(v,I,G,O){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,I,G,O),g.scissor(At.copy(Ft).multiplyScalar(Q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(v){g.setScissorTest(fe=v)},this.setOpaqueSort=function(v){_t=v},this.setTransparentSort=function(v){Pt=v},this.getClearColor=function(v){return v.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,G=!0){let O=0;if(v){let B=!1;if(nt!==null){let dt=nt.texture.format;B=m.has(dt)}if(B){let dt=nt.texture.type,gt=d.has(dt),ut=Lt.getClearColor(),xt=Lt.getClearAlpha(),St=ut.r,Dt=ut.g,Bt=ut.b;gt?(E[0]=St,E[1]=Dt,E[2]=Bt,E[3]=xt,L.clearBufferuiv(L.COLOR,0,E)):(R[0]=St,R[1]=Dt,R[2]=Bt,R[3]=xt,L.clearBufferiv(L.COLOR,0,R))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",qe,!1),Lt.dispose(),ct.dispose(),at.dispose(),V.dispose(),it.dispose(),K.dispose(),ft.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Zo),yt.removeEventListener("sessionend",Jo),Xn.stop()};function ee(v){v.preventDefault(),Eo("WebGLRenderer: Context Lost."),N=!0}function Yt(){Eo("WebGLRenderer: Context Restored."),N=!1;let v=U.autoReset,I=wt.enabled,G=wt.autoUpdate,O=wt.needsUpdate,B=wt.type;Et(),U.autoReset=v,wt.enabled=I,wt.autoUpdate=G,wt.needsUpdate=O,wt.type=B}function qe(v){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function nn(v){let I=v.target;I.removeEventListener("dispose",nn),jc(I)}function jc(v){th(v),V.remove(v)}function th(v){let I=V.get(v).programs;I!==void 0&&(I.forEach(function(G){rt.releaseProgram(G)}),v.isShaderMaterial&&rt.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,G,O,B,dt){I===null&&(I=Ne);let gt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ut=ih(v,I,G,O,B);g.setMaterial(O,gt);let xt=G.index,St=1;if(O.wireframe===!0){if(xt=Y.getWireframeAttribute(G),xt===void 0)return;St=2}let Dt=G.drawRange,Bt=G.attributes.position,vt=Dt.start*St,Zt=(Dt.start+Dt.count)*St;dt!==null&&(vt=Math.max(vt,dt.start*St),Zt=Math.min(Zt,(dt.start+dt.count)*St)),xt!==null?(vt=Math.max(vt,0),Zt=Math.min(Zt,xt.count)):Bt!=null&&(vt=Math.max(vt,0),Zt=Math.min(Zt,Bt.count));let ue=Zt-vt;if(ue<0||ue===1/0)return;ft.setup(B,O,ut,G,xt);let ie,Qt=ot;if(xt!==null&&(ie=st.get(xt),Qt=$,Qt.setIndex(ie)),B.isMesh)O.wireframe===!0?(g.setLineWidth(O.wireframeLinewidth*he()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(B.isLine){let Me=O.linewidth;Me===void 0&&(Me=1),g.setLineWidth(Me*he()),B.isLineSegments?Qt.setMode(L.LINES):B.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else B.isPoints?Qt.setMode(L.POINTS):B.isSprite&&Qt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Me=B._multiDrawStarts,pt=B._multiDrawCounts,Re=B._multiDrawCount,Wt=xt?st.get(xt).bytesPerElement:1,ke=V.get(O).currentProgram.getUniforms();for(let sn=0;sn<Re;sn++)ke.setValue(L,"_gl_DrawID",sn),Qt.render(Me[sn]/Wt,pt[sn])}else if(B.isInstancedMesh)Qt.renderInstances(vt,ue,B.count);else if(G.isInstancedBufferGeometry){let Me=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,pt=Math.min(G.instanceCount,Me);Qt.renderInstances(vt,ue,pt)}else Qt.render(vt,ue)};function Yo(v,I,G,O){F!==null&&v.isNodeMaterial&&F.setObject(O,v),Xt===!0&&bt.setState(v,G,!1),v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=Le,v.needsUpdate=!0,Cs(v,I,O),v.side=Vn,v.needsUpdate=!0,Cs(v,I,O),v.side=hn):Cs(v,I,O)}this.compile=function(v,I,G=null){G===null&&(G=v),F!==null&&F.renderStart(v,I,G),b=at.get(G),b.init(I),_.push(b),G.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),v!==G&&v.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),te=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,te),Xt===!0&&bt.setGlobalState(this.clippingPlanes,I),F!==null&&wt.render(b.state.shadowsArray,G,I);let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let gt=0;gt<dt.length;gt++){let ut=dt[gt];Yo(ut,G,I,B),O.add(ut)}else Yo(dt,G,I,B),O.add(dt)}),b=_.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(v,I,G=null){let O=this.compile(v,I,G);return new Promise(B=>{function dt(){if(O.forEach(function(gt){let xt=V.get(gt).currentProgram;(xt===void 0||xt.isReady())&&O.delete(gt)}),O.size===0){B(v);return}setTimeout(dt,10)}$t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ea=null;function eh(v){Ea&&Ea(v)}function Zo(){Xn.stop()}function Jo(){Xn.start()}let Xn=new Uc;Xn.setAnimationLoop(eh),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(v){Ea=v,yt.setAnimationLoop(v),v===null?Xn.stop():Xn.start()},yt.addEventListener("sessionstart",Zo),yt.addEventListener("sessionend",Jo),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(v,I);let G=yt.enabled===!0&&yt.isPresenting===!0,O=A!==null&&(nt===null||G)&&A.begin(C,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(I),I=yt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,nt),b=at.get(v,_.length),b.init(I),b.state.textureUnits=W.getTextureUnits(),_.push(b),Vt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Ot.setFromProjectionMatrix(Vt,Ke,I.reversedDepth),te=this.localClippingEnabled,Xt=bt.init(this.clippingPlanes,te),M=ct.get(v,w.length),M.init(),w.push(M),yt.enabled===!0&&yt.isPresenting===!0){let gt=C.xr.getDepthSensingMesh();gt!==null&&Aa(gt,I,-1/0,C.sortObjects)}Aa(v,I,0,C.sortObjects),M.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&M.sort(_t,Pt),oe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,oe&&Lt.addToRenderList(M,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Xt===!0&&bt.beginShadows();let B=b.state.shadowsArray;if(wt.render(B,v,I),Xt===!0&&bt.endShadows(),(O&&A.hasRenderPass())===!1){let gt=M.opaque,ut=M.transmissive;if(b.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ut.length>0)for(let St=0,Dt=xt.length;St<Dt;St++){let Bt=xt[St];Ko(gt,ut,v,Bt)}oe&&Lt.render(v);for(let St=0,Dt=xt.length;St<Dt;St++){let Bt=xt[St];$o(M,v,Bt,Bt.viewport)}}else ut.length>0&&Ko(gt,ut,v,I),oe&&Lt.render(v),$o(M,v,I)}nt!==null&&Z===0&&(W.updateMultisampleRenderTarget(nt),W.updateRenderTargetMipmap(nt)),O&&A.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),ft.resetDefaultState(),X=-1,j=null,_.pop(),_.length>0?(b=_[_.length-1],W.setTextureUnits(b.state.textureUnits),Xt===!0&&bt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,F!==null&&F.renderEnd()};function Aa(v,I,G,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLightProbeGrid)b.pushLightProbeGrid(v);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(Ot)){O&&ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Vt);let gt=K.update(v),ut=v.material;ut.visible&&M.push(v,gt,ut,G,ge.z,null,I)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(Ot))){let gt=K.update(v),ut=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ge.copy(v.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ge.copy(gt.boundingSphere.center)),ge.applyMatrix4(v.matrixWorld).applyMatrix4(Vt)),Array.isArray(ut)){let xt=gt.groups;for(let St=0,Dt=xt.length;St<Dt;St++){let Bt=xt[St],vt=ut[Bt.materialIndex];vt&&vt.visible&&M.push(v,gt,vt,G,ge.z,Bt,I)}}else ut.visible&&M.push(v,gt,ut,G,ge.z,null,I)}}let dt=v.children;for(let gt=0,ut=dt.length;gt<ut;gt++)Aa(dt[gt],I,G,O)}function $o(v,I,G,O){let{opaque:B,transmissive:dt,transparent:gt}=v;b.setupLightsView(G),Xt===!0&&bt.setGlobalState(C.clippingPlanes,G),O&&g.viewport(et.copy(O)),B.length>0&&ws(B,I,G),dt.length>0&&ws(dt,I,G),gt.length>0&&ws(gt,I,G),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Ko(v,I,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){let vt=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new Ue(1,1,{generateMipmaps:!0,type:vt?en:Fe,minFilter:Gn,samples:Math.max(4,T.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let dt=b.state.transmissionRenderTarget[O.id],gt=O.viewport||et;dt.setSize(gt.z*C.transmissionResolutionScale,gt.w*C.transmissionResolutionScale);let ut=C.getRenderTarget(),xt=C.getActiveCubeFace(),St=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(jt),Ht=C.getClearAlpha(),Ht<1&&C.setClearColor(16777215,.5),C.clear(),oe&&Lt.render(G);let Dt=C.toneMapping;C.toneMapping=Qe;let Bt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),Xt===!0&&bt.setGlobalState(C.clippingPlanes,O),ws(v,G,O),W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Zt=0,ue=I.length;Zt<ue;Zt++){let ie=I[Zt],{object:Qt,geometry:Me,material:pt,group:Re}=ie;if(pt.side===hn&&Qt.layers.test(O.layers)){let Wt=pt.side;pt.side=Le,pt.needsUpdate=!0,Qo(Qt,G,O,Me,pt,Re),pt.side=Wt,pt.needsUpdate=!0,vt=!0}}vt===!0&&(W.updateMultisampleRenderTarget(dt),W.updateRenderTargetMipmap(dt))}C.setRenderTarget(ut,xt,St),C.setClearColor(jt,Ht),Bt!==void 0&&(O.viewport=Bt),C.toneMapping=Dt}function ws(v,I,G){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,dt=v.length;B<dt;B++){let gt=v[B],{object:ut,geometry:xt,group:St}=gt,Dt=gt.material;Dt.allowOverride===!0&&O!==null&&(Dt=O),ut.layers.test(G.layers)&&Qo(ut,I,G,xt,Dt,St)}}function Qo(v,I,G,O,B,dt){F!==null&&B.isNodeMaterial&&F.setObject(v,B),v.onBeforeRender(C,I,G,O,B,dt),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(C,I,G,O,v,dt),B.transparent===!0&&B.side===hn&&B.forceSinglePass===!1?(B.side=Le,B.needsUpdate=!0,C.renderBufferDirect(G,I,O,B,v,dt),B.side=Vn,B.needsUpdate=!0,C.renderBufferDirect(G,I,O,B,v,dt),B.side=hn):C.renderBufferDirect(G,I,O,B,v,dt),v.onAfterRender(C,I,G,O,B,dt)}function Cs(v,I,G){I.isScene!==!0&&(I=Ne);let O=V.get(v),B=b.state.lights,dt=b.state.shadowsArray,gt=B.state.version,ut=rt.getParameters(v,B.state,dt,I,G,b.state.lightProbeGridArray),xt=rt.getProgramCacheKey(ut),St=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=it.get(v.envMap||O.environment,Dt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,St===void 0&&(v.addEventListener("dispose",nn),St=new Map,O.programs=St);let Bt=St.get(xt);if(Bt!==void 0){if(O.currentProgram===Bt&&O.lightsStateVersion===gt)return tl(v,ut),Bt}else ut.uniforms=rt.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,ut),v.onBeforeCompile(ut,C),Bt=rt.acquireProgram(ut,xt),St.set(xt,Bt),O.uniforms=ut.uniforms;let vt=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=bt.uniform),tl(v,ut),O.needsLights=rh(v),O.lightsStateVersion=gt,O.needsLights&&(vt.ambientLightColor.value=B.state.ambient,vt.lightProbe.value=B.state.probe,vt.sunLights.value=B.state.sun,vt.sunLightShadows.value=B.state.sunShadow,vt.directionalLights.value=B.state.directional,vt.directionalLightShadows.value=B.state.directionalShadow,vt.spotLights.value=B.state.spot,vt.spotLightShadows.value=B.state.spotShadow,vt.rectAreaLights.value=B.state.rectArea,vt.ltc_1.value=B.state.rectAreaLTC1,vt.ltc_2.value=B.state.rectAreaLTC2,vt.pointLights.value=B.state.point,vt.pointLightShadows.value=B.state.pointShadow,vt.hemisphereLights.value=B.state.hemi,vt.sunShadowMatrix.value=B.state.sunShadowMatrix,vt.sunShadowCascade.value=B.state.sunShadowCascade,vt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,vt.spotLightMatrix.value=B.state.spotLightMatrix,vt.spotLightMap.value=B.state.spotLightMap,vt.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=b.state.lightProbeGridArray.length>0,O.currentProgram=Bt,O.uniformsList=null,Bt}function jo(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ki.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function tl(v,I){let G=V.get(v);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function nh(v,I){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;y.setFromMatrixPosition(I.matrixWorld);for(let G=0,O=v.length;G<O;G++){let B=v[G];if(B.texture!==null&&B.boundingBox.containsPoint(y))return B}return null}function ih(v,I,G,O,B){I.isScene!==!0&&(I=Ne),W.resetTextureUnits();let dt=I.fog,gt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ut=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:kt.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,St=it.get(O.envMap||gt,xt),Dt=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),vt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,ie=Qe;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ie=C.toneMapping);let Qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=Qt!==void 0?Qt.length:0,pt=V.get(O),Re=b.state.lights;if(Xt===!0&&(te===!0||v!==j)){let ne=v===j&&O.id===X;bt.setState(O,v,ne)}let Wt=!1;O.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Re.state.version||pt.outputColorSpace!==ut||B.isBatchedMesh&&pt.batching===!1||!B.isBatchedMesh&&pt.batching===!0||B.isBatchedMesh&&pt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&pt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&pt.instancing===!1||!B.isInstancedMesh&&pt.instancing===!0||B.isSkinnedMesh&&pt.skinning===!1||!B.isSkinnedMesh&&pt.skinning===!0||B.isInstancedMesh&&pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&pt.instancingMorph===!1&&B.morphTexture!==null||pt.envMap!==St||O.fog===!0&&pt.fog!==dt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==bt.numPlanes||pt.numIntersection!==bt.numIntersection)||pt.vertexAlphas!==Dt||pt.vertexTangents!==Bt||pt.morphTargets!==vt||pt.morphNormals!==Zt||pt.morphColors!==ue||pt.toneMapping!==ie||pt.morphTargetsCount!==Me||!!pt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Wt=!0):(Wt=!0,pt.__version=O.version);let ke=pt.currentProgram;Wt===!0&&(ke=Cs(O,I,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,ke,pt));let sn=!1,Tn=!1,ni=!1,Kt=ke.getUniforms(),ce=pt.uniforms;if(g.useProgram(ke.program)&&(sn=!0,Tn=!0,ni=!0),O.id!==X&&(X=O.id,Tn=!0),pt.needsLights){let ne=nh(b.state.lightProbeGridArray,B);pt.lightProbeGrid!==ne&&(pt.lightProbeGrid=ne,Tn=!0)}if(sn||j!==v){g.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Kt.setValue(L,"projectionMatrix",v.projectionMatrix),Kt.setValue(L,"viewMatrix",v.matrixWorldInverse);let An=Kt.map.cameraPosition;An!==void 0&&An.setValue(L,re.setFromMatrixPosition(v.matrixWorld)),T.logarithmicDepthBuffer&&Kt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Kt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Tn=!0,ni=!0)}if(pt.needsLights&&(Re.state.sunShadowMap.length>0&&Kt.setValue(L,"sunShadowMap",Re.state.sunShadowMap,W),Re.state.directionalShadowMap.length>0&&Kt.setValue(L,"directionalShadowMap",Re.state.directionalShadowMap,W),Re.state.spotShadowMap.length>0&&Kt.setValue(L,"spotShadowMap",Re.state.spotShadowMap,W),Re.state.pointShadowMap.length>0&&Kt.setValue(L,"pointShadowMap",Re.state.pointShadowMap,W)),B.isSkinnedMesh){Kt.setOptional(L,B,"bindMatrix"),Kt.setOptional(L,B,"bindMatrixInverse");let ne=B.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),Kt.setValue(L,"boneTexture",ne.boneTexture,W))}B.isBatchedMesh&&(Kt.setOptional(L,B,"batchingTexture"),Kt.setValue(L,"batchingTexture",B._matricesTexture,W),Kt.setOptional(L,B,"batchingIdTexture"),Kt.setValue(L,"batchingIdTexture",B._indirectTexture,W),Kt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Kt.setValue(L,"batchingColorTexture",B._colorsTexture,W));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&P.update(B,G,ke),(Tn||pt.receiveShadow!==B.receiveShadow)&&(pt.receiveShadow=B.receiveShadow,Kt.setValue(L,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(ce.envMapIntensity.value=I.environmentIntensity),ce.dfgLUT!==void 0&&(ce.dfgLUT.value=qm()),Tn){if(Kt.setValue(L,"toneMappingExposure",C.toneMappingExposure),pt.needsLights&&sh(ce,ni),dt&&O.fog===!0&&Mt.refreshFogUniforms(ce,dt),Mt.refreshMaterialUniforms(ce,O,Q,q,b.state.transmissionRenderTarget[v.id]),pt.needsLights&&pt.lightProbeGrid){let ne=pt.lightProbeGrid;ce.probesSH.value=ne.texture,ce.probesMin.value.copy(ne.boundingBox.min),ce.probesMax.value.copy(ne.boundingBox.max),ce.probesResolution.value.copy(ne.resolution)}ki.upload(L,jo(pt),ce,W)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ki.upload(L,jo(pt),ce,W),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Kt.setValue(L,"center",B.center),Kt.setValue(L,"modelViewMatrix",B.modelViewMatrix),Kt.setValue(L,"normalMatrix",B.normalMatrix),Kt.setValue(L,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let ne=O.uniformsGroups;for(let An=0,ii=ne.length;An<ii;An++){let nl=ne[An];tt.update(nl,ke),tt.bind(nl,ke)}}return ke}function sh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function rh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,I,G){let O=V.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),V.get(v.texture).__webglTexture=I,V.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let G=V.get(v);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,G=0){nt=v,J=I,Z=G;let O=null,B=!1,dt=!1;if(v){let ut=V.get(v);if(ut.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(L.FRAMEBUFFER,ut.__webglFramebuffer),et.copy(v.viewport),At.copy(v.scissor),Tt=v.scissorTest,g.viewport(et),g.scissor(At),g.setScissorTest(Tt),X=-1;return}else if(ut.__webglFramebuffer===void 0)W.setupRenderTarget(v);else if(ut.__hasExternalTextures)W.rebindTextures(v,V.get(v.texture).__webglTexture,V.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Dt=v.depthTexture;if(ut.__boundDepthTexture!==Dt){if(Dt!==null&&V.has(Dt)&&(v.width!==Dt.image.width||v.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let St=V.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(St[I])?O=St[I][G]:O=St[I],B=!0):v.samples>0&&W.useMultisampledRTT(v)===!1?O=V.get(v).__webglMultisampledFramebuffer:Array.isArray(St)?O=St[G]:O=St,et.copy(v.viewport),At.copy(v.scissor),Tt=v.scissorTest}else et.copy(mt).multiplyScalar(Q).floor(),At.copy(Ft).multiplyScalar(Q).floor(),Tt=fe;if(G!==0&&(O=H),g.bindFramebuffer(L.FRAMEBUFFER,O)&&g.drawBuffers(v,O),g.viewport(et),g.scissor(At),g.setScissorTest(Tt),B){let ut=V.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ut.__webglTexture,G)}else if(dt){let ut=I;for(let xt=0;xt<v.textures.length;xt++){let St=V.get(v.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,St.__webglTexture,G,ut)}}else if(v!==null&&G!==0){let ut=V.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,G)}X=-1};function el(v){let I=V.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=T.textureFormatReadable(v.format),I.__typeReadable=T.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,G,O,B,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt){g.bindFramebuffer(L.FRAMEBUFFER,xt);try{let St=v.textures[ut],Dt=St.format,Bt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut);let vt=el(St);if(vt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&G>=0&&G<=v.height-B&&L.readPixels(I,G,O,B,lt.convert(Dt),lt.convert(Bt),dt)}finally{let St=nt!==null?V.get(nt).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(v,I,G,O,B,dt,gt,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=V.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&gt!==void 0&&(xt=xt[gt]),xt)if(I>=0&&I<=v.width-O&&G>=0&&G<=v.height-B){g.bindFramebuffer(L.FRAMEBUFFER,xt);let St=v.textures[ut],Dt=St.format,Bt=St.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut);let vt=el(St);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(I,G,O,B,lt.convert(Dt),lt.convert(Bt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ue=nt!==null?V.get(nt).__webglFramebuffer:null;g.bindFramebuffer(L.FRAMEBUFFER,ue);let ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lc(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Zt),L.deleteSync(ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,G=0){let O=Math.pow(2,-G),B=Math.floor(v.image.width*O),dt=Math.floor(v.image.height*O),gt=I!==null?I.x:0,ut=I!==null?I.y:0;W.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,gt,ut,B,dt),g.unbindTexture()},this.copyTextureToTexture=function(v,I,G=null,O=null,B=0,dt=0){let gt,ut,xt,St,Dt,Bt,vt,Zt,ue,ie=v.isCompressedTexture?v.mipmaps[dt]:v.image;if(G!==null)gt=G.max.x-G.min.x,ut=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,St=G.min.x,Dt=G.min.y,Bt=G.isBox3?G.min.z:0;else{let ce=Math.pow(2,-B);gt=Math.floor(ie.width*ce),ut=Math.floor(ie.height*ce),v.isDataArrayTexture?xt=ie.depth:v.isData3DTexture?xt=Math.floor(ie.depth*ce):xt=1,St=0,Dt=0,Bt=0}O!==null?(vt=O.x,Zt=O.y,ue=O.z):(vt=0,Zt=0,ue=0);let Qt=lt.convert(I.format),Me=lt.convert(I.type),pt;I.isData3DTexture?(W.setTexture3D(I,0),pt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(W.setTexture2DArray(I,0),pt=L.TEXTURE_2D_ARRAY):(W.setTexture2D(I,0),pt=L.TEXTURE_2D),g.activeTexture(L.TEXTURE0),g.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),g.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),g.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Re=g.getParameter(L.UNPACK_ROW_LENGTH),Wt=g.getParameter(L.UNPACK_IMAGE_HEIGHT),ke=g.getParameter(L.UNPACK_SKIP_PIXELS),sn=g.getParameter(L.UNPACK_SKIP_ROWS),Tn=g.getParameter(L.UNPACK_SKIP_IMAGES);g.pixelStorei(L.UNPACK_ROW_LENGTH,ie.width),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie.height),g.pixelStorei(L.UNPACK_SKIP_PIXELS,St),g.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),g.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);let ni=v.isDataArrayTexture||v.isData3DTexture,Kt=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let ce=V.get(v),En=V.get(I),ne=V.get(ce.__renderTarget),An=V.get(En.__renderTarget);g.bindFramebuffer(L.READ_FRAMEBUFFER,ne.__webglFramebuffer),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let ii=0;ii<xt;ii++)ni&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,V.get(v).__webglTexture,B,Bt+ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,V.get(I).__webglTexture,dt,ue+ii)),L.blitFramebuffer(St,Dt,gt,ut,vt,Zt,gt,ut,L.DEPTH_BUFFER_BIT,L.NEAREST);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||V.has(v)){let ce=V.get(v),En=V.get(I);g.bindFramebuffer(L.READ_FRAMEBUFFER,D),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let ne=0;ne<xt;ne++)ni?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.__webglTexture,B,Bt+ne):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ce.__webglTexture,B),Kt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,dt,ue+ne):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,dt),B!==0?L.blitFramebuffer(St,Dt,gt,ut,vt,Zt,gt,ut,L.COLOR_BUFFER_BIT,L.NEAREST):Kt?L.copyTexSubImage3D(pt,dt,vt,Zt,ue+ne,St,Dt,gt,ut):L.copyTexSubImage2D(pt,dt,vt,Zt,St,Dt,gt,ut);g.bindFramebuffer(L.READ_FRAMEBUFFER,null),g.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Kt?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(pt,dt,vt,Zt,ue,gt,ut,xt,Qt,Me,ie.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(pt,dt,vt,Zt,ue,gt,ut,xt,Qt,ie.data):L.texSubImage3D(pt,dt,vt,Zt,ue,gt,ut,xt,Qt,Me,ie):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,vt,Zt,gt,ut,Qt,Me,ie.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,vt,Zt,ie.width,ie.height,Qt,ie.data):L.texSubImage2D(L.TEXTURE_2D,dt,vt,Zt,gt,ut,Qt,Me,ie);g.pixelStorei(L.UNPACK_ROW_LENGTH,Re),g.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Wt),g.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),g.pixelStorei(L.UNPACK_SKIP_ROWS,sn),g.pixelStorei(L.UNPACK_SKIP_IMAGES,Tn),dt===0&&I.generateMipmaps&&L.generateMipmap(pt),g.unbindTexture()},this.initRenderTarget=function(v){V.get(v).__webglFramebuffer===void 0&&W.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?W.setTextureCube(v,0):v.isData3DTexture?W.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?W.setTexture2DArray(v,0):W.setTexture2D(v,0),g.unbindTexture()},this.resetState=function(){J=0,Z=0,nt=null,g.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=kt._getUnpackColorSpace()}};var Gc="data:image/webp;base64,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";var Hc="data:image/webp;base64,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";var $m=Math.PI*2,bn=matchMedia("(prefers-reduced-motion: reduce)"),ei=Ms.lerp,Ta=i=>Ms.clamp(i,0,1);function Km(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);["#eef4ff","#ffffff","#647085","#fafafa","#101422","#fdfdfd","#9096a3","#eef3ff","#293142"].forEach((s,r)=>e.addColorStop(r/8,s)),t.fillStyle=e,t.fillRect(0,0,1024,512),t.save(),t.translate(512,256),t.rotate(-.33);for(let s=-600;s<600;s+=238)t.fillStyle="#111625",t.fillRect(s,-350,35,700),t.fillStyle="#ffffff",t.fillRect(s+40,-350,55,700);t.restore();let n=new rs(i);return n.mapping=Ui,n.colorSpace=Ee,n}var Qm=(i,t=.17,e=1)=>new Ii({color:i,roughness:t,metalness:e}),jm=Qm(13948891,.31,.93),tg=new ls([[.95,-.063],[.981,-.068],[.995,-.061],[1,-.05],[1,.05],[.995,.061],[.981,.068],[.95,.063]].map(([i,t])=>new Nt(i,t)),160).rotateX(Math.PI/2),Wc=new os(.967,160),eg=new us,Yc=new Set,Zc=0;function Jc(i,t,e,n,s){let r=eg.load(i,()=>{Zc++,Yc.forEach(o=>o())});r.colorSpace=Ee,r.repeat.set(n,s),r.offset.set(t,e),r.anisotropy=8;let a=new Ii({map:r,roughness:.35,metalness:.68,bumpMap:r,bumpScale:.0016});return a.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = outgoingLight / (vec3(.94) + outgoingLight);
#include <opaque_fragment>`),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float tone=dot(diffuseColor.rgb,vec3(.299,.587,.114));
 diffuseColor.rgb = vec3(.96,.975,1.)*clamp((tone-.78)*1.48+.47,.045,.85);`)},a}var Xc=Jc(Gc,.064,.057,.896,.885),qc=Jc(Hc,.046,.051,.903,.897);function ng(i=!1){let t=new vn,e=new we(Wc,i?qc:Xc),n=new we(Wc,i?Xc:qc);return e.position.z=.063,n.position.z=-.063,n.rotation.y=Math.PI,t.add(new we(tg,jm),e,n),t}function ig(i,t){if(!i)return;let e=new Sa({canvas:i,alpha:!0,antialias:!0}),n=new ts;n.environment=Km(),n.environmentIntensity=.88;let s=new Li(16776441,2.35);s.position.set(-3,5,4),n.add(s);let r=new Li(12179199,1.5);r.position.set(4,-1,2),n.add(r);let a=new zn(-1,1,1,-1,.01,30);a.position.z=8;let o=Array.from({length:t?3:11},(M,b)=>ng(t&&b===1));n.add(...o);let l=!1,c=0,u=0,f=0,h=0,p=0,x=null,S=0,m=.46,d=.5,E=m;function R(M){if(c=0,!l||Zc<2)return;let b=Math.min((M-u)/1e3,.05);u=M,bn.matches||(f+=b);let w=bn.matches?1:1-Math.exp(-b*9);if(t){bn.matches?S=0:S+=(Ta((window.scrollY-25)/(i.clientHeight*.67))-S)*w,x===null&&!bn.matches&&(h+=p*b,p*=Math.exp(-b*4));let _=Math.round(h/Math.PI)*Math.PI;x===null&&!bn.matches&&(h+=(_-h)*w*.35),o.forEach((A,C)=>{let N=f*.51+C*2.6,F=[0,.656,-.665][C]+Math.sin(N)*[.017,.07,.074][C],H=[0,.67,-.645][C]+Math.cos(N)*[.035,.065,.076][C];A.position.set(ei(F,0,S),ei(H,(C-1)*.085,S),ei([0,-.52,.63][C],(C-1)*.1,S)),A.scale.setScalar(ei([.744,.243,.26][C],.59,S)),A.rotation.set(ei([-.24,-.48,.44][C]+.08*Math.sin(N),-1.08,S),ei([-.51,.48,.64][C]+.12*Math.cos(N)+h,0,S),ei([-.19,.32,.13][C]+.1*Math.sin(N),0,S),"ZXY")})}else{E+=(m-E)*w;let _=3+E*8,A=Math.ceil(_);o.forEach((C,N)=>{if(C.visible=N<A,!C.visible)return;let F=Ta(_-N);C.scale.set(.496,.496,.5*F),C.rotation.set(-1.12,0,.16*Math.sin(f*.45)+N*.034),C.position.set(0,(N+.5*F-_/2)*.063,N*.031),N<Math.round(_*d)&&(C.position.x=-.075)})}e.render(n,a),i.dataset.ready!=="true"&&(i.dataset.ready="true"),bn.matches||y()}function y(){!c&&l&&(c=requestAnimationFrame(R))}Yc.add(y),t?(i.addEventListener("keydown",M=>{if(!["ArrowRight","ArrowLeft"].includes(M.key))return;M.preventDefault();let b=M.key==="ArrowRight"?1:-1;h+=b*(bn.matches?Math.PI/8:.5),p=b*12,y()}),i.style.touchAction="pan-y",i.addEventListener("pointerdown",M=>{i.setPointerCapture(M.pointerId),x=M.clientX,p=0}),i.addEventListener("pointermove",M=>{if(x===null)return;let b=(M.clientX-x)*$m/i.clientWidth;h+=b,p=Ms.clamp(b*60,-14,14),x=M.clientX,y()}),i.addEventListener("lostpointercapture",()=>{x=null,p=bn.matches?0:p,y()})):window.addEventListener("balance",({detail:M})=>{m=Ta(M.amount),d=Ta(M.ratio),y()}),new ResizeObserver(()=>{let M=Math.min(1300,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));M>0&&e.setSize(M,M,!1),y()}).observe(i),new IntersectionObserver(([M])=>{l=M.isIntersecting,y()}).observe(i),bn.addEventListener("change",y)}for(let i of["coins","stack"])try{ig(document.getElementById(i),i==="coins")}catch(t){document.body.classList.add(i==="coins"?"no-webgl":"no-stack"),console.warn("3D unavailable",t)}(()=>{let i=document.getElementById("calculators"),t=l=>i.querySelector(l),e=[...i.querySelectorAll(".tabs button")],n=t("#inputs"),s=t(".result"),r=l=>"\u20B9"+Math.round(l).toLocaleString("en-IN"),a=[[1e6,10,5],[1e4,12,10],[1e5,7,3]];function o(l){e.forEach((S,m)=>S.setAttribute("aria-pressed",m===l));let c=l===1,u=c?500:1e4,f=[[["Loan amount","Monthly investment","Deposit amount"][l],u,c?2e5:2e7,u],[c?"Expected annual return":"Annual interest rate",0,30,.1],["Duration",1,l===2?10:30,1]];n.innerHTML=f.map(([S,m,d,E],R)=>`<label for="r${R}">${S}<output for="r${R}"></output></label><input type="range" id="r${R}" min="${m}" max="${d}" step="${E}" value="${a[l][R]}" aria-label="${S}">`).join("");let h=[...n.querySelectorAll("input")],p=n.querySelectorAll("output");function x(){let S=h.map(N=>N.valueAsNumber);a[l]=S;let[m,d,E]=S,R=E*12,y=d/1200,M=y?m*y/(1-(1+y)**-R):m/R,b=c?m*R:m,w=l===0?M*R:c?y?m*(1+y)*((1+y)**R-1)/y:b:m*(1+d/400)**(4*E),_=[r(m),d+"%",E+(E===1?" year":" years")];h.forEach((N,F)=>{p[F].value=_[F],N.setAttribute("aria-valuetext",_[F]),N.style.setProperty("--progress",(S[F]-N.min)/(N.max-N.min)*100+"%")});let A=r(l?w:M);s.innerHTML=`${l?"Estimated maturity value":"Monthly EMI"}
        <strong style="--digits:${Math.max(10,A.length)}">${A}</strong>
        <div>${l?"Amount invested":"Principal"}<span>${r(b)}</span></div>
        <div>${c?"Estimated gains":"Total interest"}<span>${r(w-b)}</span></div>
        ${l?"":"<div>Total repayment<span>"+r(w)+"</span></div>"}`;let C={ratio:Math.max(0,1-b/w),amount:Math.sqrt(m/f[0][2])};window.dispatchEvent(new CustomEvent("balance",{detail:C}))}n.oninput=x,x()}e.forEach((l,c)=>l.onclick=()=>o(c)),window.plan=(l=0,c,u)=>{c!=null&&(a[l][0]=c),u!=null&&(a[l][2]=u),o(l),i.scrollIntoView({block:"start"})},o(0)})();(()=>{let i=document.querySelector("#services"),t=[...i.querySelectorAll("details")],e=i.querySelector("svg g"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=i.querySelector("svg text");function r(a){let o=[9,12,7,16,10,6][a],l=document.createElementNS("http://www.w3.org/2000/svg","path"),c=[];for(let u=0;u<o*36;u++){let f=u*Math.PI*2/(o*36),h=96+45*Math.cos(f*o)+6*Math.sin(f*o*2);c.push((h*Math.cos(f)).toFixed(2)+","+(h*Math.sin(f)).toFixed(2))}l.setAttribute("d","M"+c.join(" ")+"Z"),e.replaceChildren(...Array.from({length:28},(u,f)=>{let h=l.cloneNode();return h.setAttribute("transform","rotate("+f*245/(28*o)+") scale("+(1-f*.009)+")"),h})),s.textContent=String(a+1).padStart(2,"0"),n.matches||e.animate([{transform:"rotate(-40deg) scale(.8)"},{transform:"none"}],{duration:650,easing:"cubic-bezier(.2,.75,.15,1)"})}r(0),t.forEach((a,o)=>a.addEventListener("toggle",()=>{a.open&&r(o)})),i.querySelectorAll("[data-plan]").forEach(a=>{a.addEventListener("click",()=>window.plan(...a.dataset.plan.split(",").map(Number)))})})();var As=document.querySelector("h1"),sg=matchMedia("(max-width:800px)"),$c=!matchMedia("(prefers-reduced-motion:reduce)").matches;function qo(){for(let i of As.children){let t=As.clientWidth*(i.className==="last"&&!sg.matches?.52:1)/i.offsetWidth;i.style.setProperty("--scale",t)}}qo();document.fonts.ready.then(()=>{if(qo(),$c)for(let[i,t]of[...As.children].entries())t.animate([{clipPath:"inset(0 0 100% 0)",translate:"0 18%"},{clipPath:"inset(0)",translate:"0 0"}],{duration:700,delay:i*130,fill:"backwards",easing:"cubic-bezier(.2,.75,.3,1)"})});window.addEventListener("resize",qo);var rg=document.querySelector("#toggle"),Kc=document.querySelector("#nav");function Qc(i){Kc.classList.toggle("open",i),rg.setAttribute("aria-expanded",i)}document.addEventListener("click",i=>Qc(!!i.target.closest("#toggle")&&!Kc.classList.contains("open")));document.addEventListener("keydown",i=>{i.key==="Escape"&&Qc(!1)});if($c){let i=new IntersectionObserver(e=>e.forEach(({target:n,isIntersecting:s})=>{s&&(n.animate([{translate:"0 42px",opacity:0},{translate:"0 0",opacity:1}],{duration:650,easing:"ease-out"}),i.unobserve(n))}));document.querySelectorAll("main h2").forEach(e=>i.observe(e));let t=document.querySelector(".cover");window.addEventListener("scroll",()=>{scrollY>t.offsetHeight+150||(As.firstElementChild.style.translate=-scrollY*.16+"px 0",As.lastElementChild.style.translate=scrollY*.1+"px 0")},{passive:!0})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
