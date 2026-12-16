var af=0,$l=1,cf=2;var jl=1,ja=2,gi=3,jn=0,jt=1,Lt=2,Wi=0,vs=1,Et=2,Ql=3,eh=4,lf=5,is=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Ra=204,Ca=205,_f=206,vf=207,yf=208,Mf=209,Sf=210,bf=211,Tf=212,wf=213,Af=214,Qa=0,ec=1,tc=2,ys=3,nc=4,ic=5,sc=6,rc=7,th=0,Ef=1,Rf=2,Xi=0,Cf=1,If=2,Pf=3,Lf=4,Df=5,Uf=6,Nf=7,Fl="attached",Ff="detached",nh=300,Ps=301,Ls=302,Mr=303,oc=304,Do=306,Vt=1e3,oi=1001,lr=1002,Kt=1003,ac=1004;var Ds=1005;var Ut=1006,Sr=1007;var Cn=1008;var ni=1009,ih=1010,sh=1011,br=1012,cc=1013,as=1014,Vn=1015,cs=1016,lc=1017,hc=1018,Tr=1020,rh=35902,oh=35899,ah=1021,ch=1022,In=1023,hr=1026,wr=1027,ls=1028,uc=1029,lh=1030,fc=1031;var dc=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,vc=37492,yc=37496,Mc=37808,Sc=37809,bc=37810,Tc=37811,wc=37812,Ac=37813,Ec=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Uc=37821,Nc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,kc=36285,Vc=36286;var Ms=2300,Ss=2301,Ea=2302,Ol=2400,Bl=2401,zl=2402,Of=2500;var hh=0,Bo=1,Ar=2,Bf=3200,zf=3201;var uh=0,kf=1,qi="",yt="srgb",Jt="srgb-linear",no="linear",St="srgb";var _s=7680;var kl=519,Vf=512,Hf=513,Gf=514,fh=515,Wf=516,Xf=517,qf=518,Yf=519,Ia=35044;var dh="300 es",$n=2e3,io=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,jr=Math.PI/180,bs=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ot(s,e,t){return Math.max(e,Math.min(t,s))}function ph(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Qr(s,e,t){return(1-t)*s+t*e}function pp(s,e,t,n){return Qr(s,e,1-Math.exp(-t*n))}function mp(s,e=1){return e-Math.abs(ph(s,e*2)-e)}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _p(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vp(s,e){return s+Math.random()*(e-s)}function yp(s){return s*(.5-Math.random())}function Mp(s){s!==void 0&&(gu=s);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(s){return s*jr}function bp(s){return s*bs}function Tp(s){return(s&s-1)===0&&s!==0}function wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ep(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:jr,RAD2DEG:bs,generateUUID:zn,clamp:ot,euclideanModulo:ph,mapLinear:fp,inverseLerp:dp,lerp:Qr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:xp,randInt:_p,randFloat:vp,randFloatSpread:yp,seededRandom:Mp,degToRad:Sp,radToDeg:bp,isPowerOfTwo:Tp,ceilPowerOfTwo:wp,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Ep,normalize:vt,denormalize:Jn},be=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),_=Math.atan2(T,p*b);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T}let v=a*b;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new L,xu=new bt,tt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],S=i[4],v=i[7],T=i[2],_=i[5],y=i[8];return r[0]=o*x+a*b+c*T,r[3]=o*m+a*S+c*_,r[6]=o*p+a*v+c*y,r[1]=l*x+h*b+u*T,r[4]=l*m+h*S+u*_,r[7]=l*p+h*v+u*y,r[2]=f*x+d*b+g*T,r[5]=f*m+d*S+g*_,r[8]=f*p+d*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new tt;function mh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zf(){let s=ur("canvas");return s.style.display="block",s}var _u={};function fr(s){s in _u||(_u[s]=!0,console.warn(s))}function Kf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let s={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Jt]:{primaries:e,whitePoint:n,transfer:no,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}var dt=Rp();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ws,Pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=ur("canvas")),Ws.width=e.width,Ws.height=e.height;let i=Ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(al(i[o].image)):r.push(al(i[o]))}else r=al(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,cl=new L,Ht=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=oi,i=oi,r=Ut,o=Cn,a=In,c=ni,l=s.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=zn(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=nh;Ht.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(d+1)/2,T=(p+1)/2,_=(h+f)/4,y=(u+x)/4,E=(g+m)/4;return S>v&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=_/n,r=y/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=_/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=y/r,i=E/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ht(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),jo.subVectors(this.max,kr),Xs.subVectors(e.a,kr),qs.subVectors(e.b,kr),Ys.subVectors(e.c,kr),$i.subVectors(qs,Xs),ji.subVectors(Ys,qs),ps.subVectors(Xs,Ys);let t=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-ps.z,ps.y,$i.z,0,-$i.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!ll(t,Xs,qs,Ys,jo)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Xs,qs,Ys,jo))?!1:(Qo.crossVectors($i,ji),t=[Qo.x,Qo.y,Qo.z],ll(t,Xs,qs,Ys,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,$o=new wn,Xs=new L,qs=new L,Ys=new L,$i=new L,ji=new L,ps=new L,kr=new L,jo=new L,Qo=new L,ms=new L;function ll(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pp=new wn,Vr=new L,hl=new L,_n=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(hl)),this.expandByPoint(Vr.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new L,ul=new L,ea=new L,Qi=new L,fl=new L,ta=new L,dl=new L,ss=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ul.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Qi.dot(this.direction),c=-Qi.dot(ea),l=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ul).addScaledVector(ea,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){fl.subVectors(t,e),ta.subVectors(n,e),dl.crossVectors(fl,ta);let o=this.direction.dot(dl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(ta.crossVectors(Qi,ta));if(c<0)return null;let l=a*this.direction.dot(fl.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(dl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Dp)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),es.crossVectors(n,bn),es.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),es.crossVectors(n,bn)),es.normalize(),na.crossVectors(bn,es),i[0]=es.x,i[4]=na.x,i[8]=bn.x,i[1]=es.y,i[5]=na.y,i[9]=bn.y,i[2]=es.z,i[6]=na.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],S=n[7],v=n[11],T=n[15],_=i[0],y=i[4],E=i[8],M=i[12],w=i[1],C=i[5],D=i[9],B=i[13],O=i[2],Y=i[6],V=i[10],J=i[14],G=i[3],N=i[7],H=i[11],ce=i[15];return r[0]=o*_+a*w+c*O+l*G,r[4]=o*y+a*C+c*Y+l*N,r[8]=o*E+a*D+c*V+l*H,r[12]=o*M+a*B+c*J+l*ce,r[1]=h*_+u*w+f*O+d*G,r[5]=h*y+u*C+f*Y+d*N,r[9]=h*E+u*D+f*V+d*H,r[13]=h*M+u*B+f*J+d*ce,r[2]=g*_+x*w+m*O+p*G,r[6]=g*y+x*C+m*Y+p*N,r[10]=g*E+x*D+m*V+p*H,r[14]=g*M+x*B+m*J+p*ce,r[3]=b*_+S*w+v*O+T*G,r[7]=b*y+S*C+v*Y+T*N,r[11]=b*E+S*D+v*V+T*H,r[15]=b*M+S*B+v*J+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,S=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,_=t*b+n*S+i*v+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=b*y,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*y,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*y,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*y,e[4]=S*y,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*y,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*y,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*y,e[8]=v*y,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*y,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*y,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*y,e[12]=T*y,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*y,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*y,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=c*l,S=c*h,v=c*u,T=n.x,_=n.y,y=n.z;return i[0]=(1-(x+p))*T,i[1]=(d+v)*T,i[2]=(g-S)*T,i[3]=0,i[4]=(d-v)*_,i[5]=(1-(f+p))*_,i[6]=(m+b)*_,i[7]=0,i[8]=(g+S)*y,i[9]=(m-b)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Zs.set(i[0],i[1],i[2]).length(),o=Zs.set(i[4],i[5],i[6]).length(),a=Zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let l=1/r,h=1/o,u=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=$n,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===io)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$n,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===$n)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===io)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new L,Zn=new $e,Lp=new L(0,0,0),Dp=new L(1,1,1),es=new L,na=new L,bn=new L,Mu=new $e,Su=new bt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,bu=new L,Ks=new bt,Ai=new $e,ia=new L,Hr=new L,Np=new L,Fp=new bt,Tu=new L(1,0,0),wu=new L(0,1,0),Au=new L(0,0,1),Eu={type:"added"},Op={type:"removed"},Js={type:"childadded",child:null},pl={type:"childremoved",child:null},wt=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new fn,n=new bt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new tt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Hr,ia,this.up):Ai.lookAt(ia,Hr,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new L(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new L,Ei=new L,ml=new L,Ri=new L,$s=new L,js=new L,Ru=new L,gl=new L,xl=new L,_l=new L,vl=new ct,yl=new ct,Ml=new ct,Ii=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Ei.subVectors(n,t),ml.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Ei),c=Kn.dot(ml),l=Ei.dot(Ei),h=Ei.dot(ml),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return vl.setScalar(0),yl.setScalar(0),Ml.setScalar(0),vl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(Ml,r.z),o}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;$s.subVectors(i,n),js.subVectors(r,n),gl.subVectors(e,n);let c=$s.dot(gl),l=js.dot(gl);if(c<=0&&l<=0)return t.copy(n);xl.subVectors(e,i);let h=$s.dot(xl),u=js.dot(xl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector($s,o);_l.subVectors(e,r);let d=$s.dot(_l),g=js.dot(_l);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(js,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ru.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Ru,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector($s,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Sl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=ph(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return dt.workingToColorSpace(tn.copy(this),e),Math.round(ot(tn.r*255,0,255))*65536+Math.round(ot(tn.g*255,0,255))*256+Math.round(ot(tn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,r=tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=yt){dt.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(sa);let n=Qr(ts.h,sa.h,t),i=Qr(ts.s,sa.s,t),r=Qr(ts.l,sa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ve;Ve.NAMES=Jf;var Bp=0,dn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=vs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},et=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new L,ra=new be,zp=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ia&&(e.usage=this.usage),e}};var ro=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oo=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=0,On=new $e,bl=new wt,Qs=new L,Tn=new wn,Gr=new wn,qt=new L,je=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?oo:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Tn.min,Gr.min),Tn.expandByPoint(qt),qt.addVectors(Tn.max,Gr.max),Tn.expandByPoint(qt)):(Tn.expandByPoint(Gr.min),Tn.expandByPoint(Gr.max))}Tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(e,l),qt.add(Qs)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new L,c[E]=new L;let l=new L,h=new L,u=new L,f=new be,d=new be,g=new be,x=new L,m=new L;function p(E,M,w){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[E].add(x),a[M].add(x),a[w].add(x),c[E].add(m),c[M].add(m),c[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,M=b.length;E<M;++E){let w=b[E],C=w.start,D=w.count;for(let B=C,O=C+D;B<O;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new L,v=new L,T=new L,_=new L;function y(E){T.fromBufferAttribute(i,E),_.copy(T);let M=a[E];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(_,M);let C=v.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,C)}for(let E=0,M=b.length;E<M;++E){let w=b[E],C=w.start,D=w.count;for(let B=C,O=C+D;B<O;B+=3)y(e.getX(B+0)),y(e.getX(B+1)),y(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new _t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new $e,gs=new ss,oa=new _n,Iu=new L,aa=new L,ca=new L,la=new L,Tl=new L,ha=new L,Pu=new L,ua=new L,Qe=class extends wt{constructor(e=new je,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Tl.fromBufferAttribute(u,e),o?ha.addScaledVector(Tl,h):ha.addScaledVector(Tl.sub(t),h))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(oa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(oa,Iu)===null||gs.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=S;v<T;v+=3){let _=a.getX(v),y=a.getX(v+1),E=a.getX(v+2);i=fa(this,p,e,n,l,h,u,_,y,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=fa(this,o,e,n,l,h,u,b,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,T=S;v<T;v+=3){let _=v,y=v+1,E=v+2;i=fa(this,p,e,n,l,h,u,_,y,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,S=m+1,v=m+2;i=fa(this,o,e,n,l,h,u,b,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vp(s,e,t,n,i,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===jn,a),c===null)return null;ua.copy(a),ua.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:s}}function fa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,aa),s.getVertexPosition(c,ca),s.getVertexPosition(l,la);let h=Vp(s,e,t,n,aa,ca,la,Pu);if(h){let u=new L;Ii.getBarycoord(Pu,aa,ca,la,u),i&&(h.uv=Ii.getInterpolatedAttribute(i,a,c,l,u,new be)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new be)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Ii.getNormal(aa,ca,la,f.normal),h.face=f,h.barycoord=u}return h}var Bt=class s extends je{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(x,m,p,b,S,v,T,_,y,E,M){let w=v/y,C=T/E,D=v/2,B=T/2,O=_/2,Y=y+1,V=E+1,J=0,G=0,N=new L;for(let H=0;H<V;H++){let ce=H*C-B;for(let de=0;de<Y;de++){let se=de*w-D;N[x]=se*b,N[m]=ce*S,N[p]=O,l.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[p]=_>0?1:-1,h.push(N.x,N.y,N.z),u.push(de/y),u.push(1-H/E),J+=1}}for(let H=0;H<E;H++)for(let ce=0;ce<y;ce++){let de=f+ce+Y*H,se=f+ce+Y*(H+1),k=f+(ce+1)+Y*(H+1),z=f+(ce+1)+Y*H;c.push(de,se,z),c.push(se,k,z),G+=6}a.addGroup(d,G,M),d+=G,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function rn(s){let e={};for(let t=0;t<s.length;t++){let n=Us(s[t]);for(let i in n)e[i]=n[i]}return e}function Hp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Hc={clone:Us,merge:rn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ao=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new L,Lu=new be,Du=new be,Mt=class extends ao{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,Ua=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mt(er,tr,e,t);i.layers=this.layers,this.add(i);let r=new Mt(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new Mt(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new Mt(er,tr,e,t);a.layers=this.layers,this.add(a);let c=new Mt(er,tr,e,t);c.layers=this.layers,this.add(c);let l=new Mt(er,tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},co=class extends Ht{constructor(e=[],t=Ps,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new co(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Qe(i,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Ut),new Ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ye=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qn=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new L,rs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vn=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nr,Wr=new L,ir=new L,sr=new L,rr=new be,Xr=new be,$f=new $e,da=new L,qr=new L,pa=new L,Uu=new be,wl=new be,Nu=new be,An=class extends wt{constructor(e=new vn){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new rs(n,3,0,!1)),nr.setAttribute("uv",new rs(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),$f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ma(da.set(-.5,-.5,0),sr,o,ir,i,r),ma(qr.set(.5,-.5,0),sr,o,ir,i,r),ma(pa.set(.5,.5,0),sr,o,ir,i,r),Uu.set(0,0),wl.set(1,0),Nu.set(1,1);let a=e.ray.intersectTriangle(da,qr,pa,!1,Wr);if(a===null&&(ma(qr.set(-.5,.5,0),sr,o,ir,i,r),wl.set(0,1),a=e.ray.intersectTriangle(da,pa,qr,!1,Wr),a===null))return;let c=e.ray.origin.distanceTo(Wr);c<e.near||c>e.far||t.push({distance:c,point:Wr.clone(),uv:Ii.getInterpolation(Wr,da,qr,pa,Uu,wl,Nu,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ma(s,e,t,n,i,r){rr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Xr.x=r*rr.x-i*rr.y,Xr.y=i*rr.x+r*rr.y):Xr.copy(rr),s.copy(e),s.x+=Xr.x,s.y+=Xr.y,s.applyMatrix4($f)}var Fu=new L,Ou=new ct,Bu=new ct,qp=new L,zu=new $e,ga=new L,Al=new _n,ku=new $e,El=new ss,ho=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fl,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ga),this.boundingBox.expandByPoint(ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ga),this.boundingSphere.expandByPoint(ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(i),e.ray.intersectsSphere(Al)!==!1&&(ku.copy(i).invert(),El.copy(e.ray).applyMatrix4(ku),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ou.fromBufferAttribute(i.attributes.skinIndex,e),Bu.fromBufferAttribute(i.attributes.skinWeight,e),Fu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bu.getComponent(r);if(o!==0){let a=Ou.getComponent(r);zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qp.copy(Fu).applyMatrix4(zu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Kt,h=Kt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new $e,Yp=new $e,uo=class s{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yp;Vu.multiplyMatrices(a,t[r]),Vu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ei(t,e,e,In,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},os=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new $e,Hu=new $e,xa=[],Gu=new wn,Zp=new $e,Yr=new Qe,Zr=new _n,Di=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Gu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Zr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,or),Hu.multiplyMatrices(n,or),Yr.matrixWorld=Hu,Yr.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){let c=xa[o];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(i*this.count),i,this.count,ls,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new L,Kp=new L,Jp=new tt,Bn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rl.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),i=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new _n,$p=new be(.5,.5),_a=new L,xr=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],S=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-o,d-h,p-g,T-b).normalize(),i[1].setComponents(l+o,d+h,p+g,T+b).normalize(),i[2].setComponents(l+a,d+u,p+x,T+S).normalize(),i[3].setComponents(l-a,d-u,p-x,T-S).normalize(),n)i[4].setComponents(c,f,m,v).normalize(),i[5].setComponents(l-c,d-f,p-m,T-v).normalize();else if(i[4].setComponents(l-c,d-f,p-m,T-v).normalize(),t===$n)i[5].setComponents(l+c,d+f,p+m,T+v).normalize();else if(t===io)i[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=$p.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_a.x=i.normal.x>0?e.max.x:e.min.x,_a.y=i.normal.y>0?e.max.y:e.min.y,_a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new L,Oa=new L,Wu=new $e,Kr=new ss,va=new _n,Cl=new L,Xu=new L,Ui=class extends wt{constructor(e=new je,t=new li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fa.fromBufferAttribute(t,i-1),Oa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Wu.copy(i).invert(),Kr.copy(e.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),b=h.getX(x+1),S=ya(this,e,Kr,c,p,b,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=ya(this,e,Kr,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=ya(this,e,Kr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ya(this,e,Kr,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ya(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Fa.fromBufferAttribute(a,i),Oa.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Oa,Cl,Xu)>n)return;Cl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Cl);if(!(l<e.near||l>e.far))return{distance:l,point:Xu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var qu=new L,Yu=new L,hi=class extends Ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)qu.fromBufferAttribute(t,i),Yu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qu.distanceTo(Yu);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fo=class extends Ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},En=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new $e,Vl=new ss,Ma=new _n,Sa=new L,Nt=class extends wt{constructor(e=new je,t=new En){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Zu.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Sa.fromBufferAttribute(u,m),Ku(Sa,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Sa.fromBufferAttribute(u,g),Ku(Sa,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ku(s,e,t,n,i,r,o){let a=Vl.distanceSqToPoint(s);if(a<t){let c=new L;Vl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pn=class extends Ht{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends Ht{constructor(e,t,n=as,i,r,o,a=Kt,c=Kt,l,h=hr,u=1){if(h!==hr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mo=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ws=class s extends je{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class s extends je{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function b(){let v=new L,T=new L,_=0,y=(t-e)/n;for(let E=0;E<=r;E++){let M=[],w=E/r,C=w*(t-e)+e;for(let D=0;D<=i;D++){let B=D/i,O=B*c+a,Y=Math.sin(O),V=Math.cos(O);T.x=C*Y,T.y=-w*n+m,T.z=C*V,u.push(T.x,T.y,T.z),v.set(Y,y,V).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-w),M.push(g++)}x.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){let w=x[M][E],C=x[M+1][E],D=x[M+1][E+1],B=x[M][E+1];(e>0||M!==0)&&(h.push(w,C,B),_+=3),(t>0||M!==r-1)&&(h.push(C,D,B),_+=3)}l.addGroup(p,_,0),p+=_}function S(v){let T=g,_=new be,y=new L,E=0,M=v===!0?e:t,w=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let C=g;for(let D=0;D<=i;D++){let O=D/i*c+a,Y=Math.cos(O),V=Math.sin(O);y.x=M*V,y.y=m*w,y.z=M*Y,u.push(y.x,y.y,y.z),f.push(0,w,0),_.x=Y*.5+.5,_.y=V*.5*w+.5,d.push(_.x,_.y),g++}for(let D=0;D<i;D++){let B=T+D,O=C+D;v===!0?h.push(O,O+1,B):h.push(O+1,O,B),E+=3}l.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new be:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new $e;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends _r{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ba=new L,Il=new xh,Pl=new xh,Ll=new xh,ui=class extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ba.subVectors(i[0],i[1]).add(i[0]),l=ba);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ba.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Il.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Il.calc(c),Pl.calc(c),Ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ju(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function jp(s,e){let t=1-s;return t*t*e}function Qp(s,e){return 2*(1-s)*s*e}function em(s,e){return s*s*e}function eo(s,e,t,n){return jp(s,e)+Qp(s,t)+em(s,n)}function tm(s,e){let t=1-s;return t*t*t*e}function nm(s,e){let t=1-s;return 3*t*t*s*e}function im(s,e){return 3*(1-s)*s*s*e}function sm(s,e){return s*s*s*e}function to(s,e,t,n,i){return tm(s,e)+nm(s,t)+im(s,n)+sm(s,i)}var go=class extends Rn{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,i.x,r.x,o.x,a.x),to(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends Rn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,i.x,r.x,o.x,a.x),to(e,i.y,r.y,o.y,a.y),to(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends Rn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Rn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,i.x,r.x,o.x),eo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,i.x,r.x,o.x),eo(e,i.y,r.y,o.y),eo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ju(a,c.x,l.x,h.x,u.x),Ju(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:ui,CubicBezierCurve:go,CubicBezierCurve3:za,EllipseCurve:_r,LineCurve:xo,LineCurve3:ka,QuadraticBezierCurve:_o,QuadraticBezierCurve3:vo,SplineCurve:yo}),Ha=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Va[i.type]().fromJSON(i))}return this}},Ni=class extends Ha{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new _o(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new go(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new _r(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nn=class extends Ni{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ni().fromJSON(i))}return this}};function rm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=jf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hm(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Mo(r,o,t,a,c,l,0),o}function jf(s,e,t,n,i){let r;if(i===Mm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=$u(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$u(o/n|0,s[o],s[o+1],r);return r&&vr(r,r.next)&&(bo(r),r=r.next),r}function As(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&mm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?am(s,n,i,r):om(s)){e.push(c.i,s.i,l.i),bo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=cm(As(s),e),Mo(s,e,t,n,i,r,2)):o===2&&lm(s,e,t,n,i,r):Mo(As(s),e,t,n,i,r,1);break}}}function om(s){let e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&$r(i,a,r,c,o,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function am(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Rt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Hl(d,g,e,t,n),b=Hl(x,m,e,t,n),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=p&&v&&v.z<=b;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&$r(a,h,c,u,l,f,S.x,S.y)&&Rt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&$r(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&$r(a,h,c,u,l,f,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&$r(a,h,c,u,l,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!vr(n,i)&&ed(n,t,t.next,i)&&So(n,i)&&So(i,n)&&(e.push(n.i,t.i,i.i),bo(t),bo(t.next),t=s=i),t=t.next}while(t!==s);return As(t)}function lm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_m(o,a)){let c=td(o,a);o=As(o,o.next),c=As(c,c.next),Mo(o,e,t,n,i,r,0),Mo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=jf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(xm(l))}i.sort(um);for(let r=0;r<i.length;r++)t=fm(i[r],t);return t}function um(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function fm(s,e){let t=dm(s,e);if(!t)return e;let n=td(t,s);return As(n,n.next),As(t,t.next)}function dm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(vr(s,t))return t;do{if(vr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Qf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);So(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&pm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function pm(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function mm(s,e,t,n){let i=s;do i.z===0&&(i.z=Hl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gm(i)}function gm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Hl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function xm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Qf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function $r(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Qf(s,e,t,n,i,r,o,a)}function _m(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vm(s,e)&&(So(s,e)&&So(e,s)&&ym(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||vr(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vr(s,e){return s.x===e.x&&s.y===e.y}function ed(s,e,t,n){let i=wa(Rt(s,e,t)),r=wa(Rt(s,e,n)),o=wa(Rt(t,n,s)),a=wa(Rt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ta(s,t,e)||r===0&&Ta(s,n,e)||o===0&&Ta(t,s,n)||a===0&&Ta(t,e,n))}function Ta(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function wa(s){return s>0?1:s<0?-1:0}function vm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function So(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function ym(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function td(s,e){let t=Gl(s.i,s.x,s.y),n=Gl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $u(s,e,t,n){let i=Gl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Wl=class{static triangulate(e,t,n=2){return rm(e,t,n)}},ai=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ju(e),Qu(n,e);let o=e.length;t.forEach(ju);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Qu(n,t[c]);let a=Wl.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ju(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Qu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ti=class s extends je{constructor(e=new nn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ge(i,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Sm,S,v=!1,T,_,y,E;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),_=new L,y=new L,E=new L),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),w=M.shape,C=M.holes;if(!ai.isClockWise(w)){w=w.reverse();for(let Z=0,ie=C.length;Z<ie;Z++){let ae=C[Z];ai.isClockWise(ae)&&(C[Z]=ae.reverse())}}function B(Z){let ae=10000000000000001e-36,ne=Z[0];for(let ge=1;ge<=Z.length;ge++){let fe=ge%Z.length,Te=Z[fe],ke=Te.x-ne.x,We=Te.y-ne.y,I=ke*ke+We*We,A=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ne.x),Math.abs(ne.y)),X=ae*A*A;if(I<=X){Z.splice(fe,1),ge--;continue}ne=Te}}B(w),C.forEach(B);let O=C.length,Y=w;for(let Z=0;Z<O;Z++){let ie=C[Z];w=w.concat(ie)}function V(Z,ie,ae){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ie,ae)}let J=w.length;function G(Z,ie,ae){let ne,ge,fe,Te=Z.x-ie.x,ke=Z.y-ie.y,We=ae.x-Z.x,I=ae.y-Z.y,A=Te*Te+ke*ke,X=Te*I-ke*We;if(Math.abs(X)>Number.EPSILON){let re=Math.sqrt(A),q=Math.sqrt(We*We+I*I),K=ie.x-ke/re,Ie=ie.y+Te/re,Se=ae.x-I/q,Pe=ae.y+We/q,W=((Se-K)*I-(Pe-Ie)*We)/(Te*I-ke*We);ne=K+Te*W-Z.x,ge=Ie+ke*W-Z.y;let $=ne*ne+ge*ge;if($<=2)return new be(ne,ge);fe=Math.sqrt($/2)}else{let re=!1;Te>Number.EPSILON?We>Number.EPSILON&&(re=!0):Te<-Number.EPSILON?We<-Number.EPSILON&&(re=!0):Math.sign(ke)===Math.sign(I)&&(re=!0),re?(ne=-ke,ge=Te,fe=Math.sqrt(A)):(ne=Te,ge=ke,fe=Math.sqrt(A/2))}return new be(ne/fe,ge/fe)}let N=[];for(let Z=0,ie=Y.length,ae=ie-1,ne=Z+1;Z<ie;Z++,ae++,ne++)ae===ie&&(ae=0),ne===ie&&(ne=0),N[Z]=G(Y[Z],Y[ae],Y[ne]);let H=[],ce,de=N.concat();for(let Z=0,ie=O;Z<ie;Z++){let ae=C[Z];ce=[];for(let ne=0,ge=ae.length,fe=ge-1,Te=ne+1;ne<ge;ne++,fe++,Te++)fe===ge&&(fe=0),Te===ge&&(Te=0),ce[ne]=G(ae[ne],ae[fe],ae[Te]);H.push(ce),de=de.concat(ce)}let se;if(m===0)se=ai.triangulateShape(Y,C);else{let Z=[],ie=[];for(let ae=0;ae<m;ae++){let ne=ae/m,ge=d*Math.cos(ne*Math.PI/2),fe=g*Math.sin(ne*Math.PI/2)+x;for(let Te=0,ke=Y.length;Te<ke;Te++){let We=V(Y[Te],N[Te],fe);ye(We.x,We.y,-ge),ne===0&&Z.push(We)}for(let Te=0,ke=O;Te<ke;Te++){let We=C[Te];ce=H[Te];let I=[];for(let A=0,X=We.length;A<X;A++){let re=V(We[A],ce[A],fe);ye(re.x,re.y,-ge),ne===0&&I.push(re)}ne===0&&ie.push(I)}}se=ai.triangulateShape(Z,ie)}let k=se.length,z=g+x;for(let Z=0;Z<J;Z++){let ie=f?V(w[Z],de[Z],z):w[Z];v?(y.copy(T.normals[0]).multiplyScalar(ie.x),_.copy(T.binormals[0]).multiplyScalar(ie.y),E.copy(S[0]).add(y).add(_),ye(E.x,E.y,E.z)):ye(ie.x,ie.y,0)}for(let Z=1;Z<=h;Z++)for(let ie=0;ie<J;ie++){let ae=f?V(w[ie],de[ie],z):w[ie];v?(y.copy(T.normals[Z]).multiplyScalar(ae.x),_.copy(T.binormals[Z]).multiplyScalar(ae.y),E.copy(S[Z]).add(y).add(_),ye(E.x,E.y,E.z)):ye(ae.x,ae.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let ie=Z/m,ae=d*Math.cos(ie*Math.PI/2),ne=g*Math.sin(ie*Math.PI/2)+x;for(let ge=0,fe=Y.length;ge<fe;ge++){let Te=V(Y[ge],N[ge],ne);ye(Te.x,Te.y,u+ae)}for(let ge=0,fe=C.length;ge<fe;ge++){let Te=C[ge];ce=H[ge];for(let ke=0,We=Te.length;ke<We;ke++){let I=V(Te[ke],ce[ke],ne);v?ye(I.x,I.y+S[h-1].y,S[h-1].x+ae):ye(I.x,I.y,u+ae)}}}U(),ee();function U(){let Z=i.length/3;if(f){let ie=0,ae=J*ie;for(let ne=0;ne<k;ne++){let ge=se[ne];Ae(ge[2]+ae,ge[1]+ae,ge[0]+ae)}ie=h+m*2,ae=J*ie;for(let ne=0;ne<k;ne++){let ge=se[ne];Ae(ge[0]+ae,ge[1]+ae,ge[2]+ae)}}else{for(let ie=0;ie<k;ie++){let ae=se[ie];Ae(ae[2],ae[1],ae[0])}for(let ie=0;ie<k;ie++){let ae=se[ie];Ae(ae[0]+J*h,ae[1]+J*h,ae[2]+J*h)}}n.addGroup(Z,i.length/3-Z,0)}function ee(){let Z=i.length/3,ie=0;pe(Y,ie),ie+=Y.length;for(let ae=0,ne=C.length;ae<ne;ae++){let ge=C[ae];pe(ge,ie),ie+=ge.length}n.addGroup(Z,i.length/3-Z,1)}function pe(Z,ie){let ae=Z.length;for(;--ae>=0;){let ne=ae,ge=ae-1;ge<0&&(ge=Z.length-1);for(let fe=0,Te=h+m*2;fe<Te;fe++){let ke=J*fe,We=J*(fe+1),I=ie+ne+ke,A=ie+ge+ke,X=ie+ge+We,re=ie+ne+We;Oe(I,A,X,re)}}}function ye(Z,ie,ae){c.push(Z),c.push(ie),c.push(ae)}function Ae(Z,ie,ae){Ze(Z),Ze(ie),Ze(ae);let ne=i.length/3,ge=b.generateTopUV(n,i,ne-3,ne-2,ne-1);P(ge[0]),P(ge[1]),P(ge[2])}function Oe(Z,ie,ae,ne){Ze(Z),Ze(ie),Ze(ne),Ze(ie),Ze(ae),Ze(ne);let ge=i.length/3,fe=b.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);P(fe[0]),P(fe[1]),P(fe[3]),P(fe[1]),P(fe[2]),P(fe[3])}function Ze(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function P(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Va[i.type]().fromJSON(i)),new s(n,e.options)}},Sm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new be(r,o),new be(a,c),new be(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(f,1-g),new be(x,1-p)]:[new be(a,1-c),new be(h,1-u),new be(d,1-g),new be(m,1-p)]}};function bm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Es=class s extends je{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ot(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new be,d=new L,g=new L,x=new L,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=t;b++){let S=n+b*h*i,v=Math.sin(S),T=Math.cos(S);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*v,u.y=e[_].y,u.z=e[_].x*T,o.push(u.x,u.y,u.z),f.x=b/t,f.y=_/(e.length-1),a.push(f.x,f.y);let y=c[3*_+0]*v,E=c[3*_+1],M=c[3*_+0]*T;l.push(y,E,M)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let v=S+b*e.length,T=v,_=v+e.length,y=v+e.length+1,E=v+1;r.push(T,_,E),r.push(y,E,_)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Pt=class s extends je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let S=0;S<l;S++){let v=S*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let S=b+l*p,v=b+l*(p+1),T=b+1+l*(p+1),_=b+1+l*p;d.push(S,v,_),d.push(v,T,_)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class s extends je{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new L,g=new be;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,S=b,v=b+n+1,T=b+n+2,_=b+1;a.push(S,v,_),a.push(v,T,_)}}this.setIndex(a),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rs=class s extends je{constructor(e=new nn([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ge(i,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];ai.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=ai.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];i.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],S=b[0]+u,v=b[1]+u,T=b[2]+u;n.push(S,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Tm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Gt=class s extends je{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let _=T/t;u.x=-e*Math.cos(i+_*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(i+_*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(_+v,1-S),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let S=h[p][b+1],v=h[p][b],T=h[p+1][b],_=h[p+1][b+1];(p!==0||o>0)&&d.push(S,v,_),(p!==n-1||c<Math.PI)&&d.push(v,T,_)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var To=class s extends je{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,b=(i+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Oi=class s extends je{constructor(e=new vo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new be,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),b(),p()}function m(S){h=e.getPointAt(S/t,h);let v=o.normals[S],T=o.binormals[S];for(let _=0;_<=i;_++){let y=_/i*Math.PI*2,E=Math.sin(y),M=-Math.cos(y);c.x=M*v.x+E*T.x,c.y=M*v.y+E*T.y,c.z=M*v.z+E*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let v=1;v<=i;v++){let T=(i+1)*(S-1)+(v-1),_=(i+1)*S+(v-1),y=(i+1)*S+v,E=(i+1)*(S-1)+v;g.push(T,_,E),g.push(_,y,E)}}function b(){for(let S=0;S<=t;S++)for(let v=0;v<=i;v++)l.x=S/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var wo=class extends li{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Aa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Am(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ef(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function nd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bl:r=e,a=2*t-n;break;case zl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bl:o=e,c=2*n-t;break;case zl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+b*o[l+T]+S*o[c+T]+v*o[u+T];return r}},qa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ya=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&wm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ss;var zi=class extends yn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ms;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};Ao.prototype.ValueTypeName="color";var fi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="number";var Za=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)bt.slerpFlat(r,0,o,l-a,o,l,c);return r}},di=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends yn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ms;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}};pi.prototype.ValueTypeName="vector";var Eo=class{constructor(e="",t=-1,n=[],i=Of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Am(c);c=ef(c,1,h),l=ef(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];nd(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let S=f[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new fi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(pi,d+".position",f,"pos",i),n(di,d+".quaternion",f,"rot",i),n(pi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Em(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Ao;case"quaternion":return di;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Em(s.type);if(s.times===void 0){let t=[],n=[];nd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ka=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},id=new Ka,mi=class{constructor(e){this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Xl=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ci[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let _=0,y=h.length;_<y;_++){let E=h[_];E.onProgress&&E.onProgress(T)}p.enqueue(v),b()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Xl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ci.add(`file:${e}`,l);let h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ar=new WeakMap,Ja=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ar.get(o);u===void 0&&(u=[],ar.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=ur("img");function c(){h(),t&&t(this);let u=ar.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ci.remove(`image:${e}`);let f=ar.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Vi=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new Ja(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Cs=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hi=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new $e,tf=new L,nf=new L,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends Ro{constructor(){super(new Mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends Cs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sf=new $e,Jr=new L,Ul=new L,Yl=class extends Ro{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),i.makeTranslation(-Jr.x,-Jr.y,-Jr.z),sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf,n.coordinateSystem,n.reversedDepth)}},mn=class extends Cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Is=class extends ao{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zl=class extends Ro{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$t=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nl=new WeakMap,Io=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Nl.has(o)===!0)i&&i(Nl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Nl.set(c,l),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $a=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _h="\\[\\]\\.:\\/",Cm=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",Im="[^"+_h.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",vh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Nm=new RegExp("^"+Pm+Lm+Dm+Um+"$"),Fm=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Kl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var rf=new $e,Po=class{constructor(e,t,n=0,i=1/0){this.ray=new ss(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(of),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jl(e[i],this,n,t);return n.sort(of),n}};function of(s,e){return s.distance-e.distance}function Jl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],e,t,!0)}}var Lo=class extends hi{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ve(n),i=new Ve(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=f===r?n:i;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new je;h.setAttribute("position",new Ge(c,3)),h.setAttribute("color",new Ge(l,3));let u=new li({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function yh(s,e,t,n){let i=Om(n);switch(t){case ah:return s*e;case ls:return s*e/i.components*i.byteLength;case uc:return s*e/i.components*i.byteLength;case lh:return s*e*2/i.components*i.byteLength;case fc:return s*e*2/i.components*i.byteLength;case ch:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case dc:return s*e*4/i.components*i.byteLength;case Uo:case No:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(s,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(s,8)*Math.max(e,8)/2;case _c:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(s){switch(s){case ni:case ih:return{byteLength:1,components:1};case br:case sh:case cs:return{byteLength:2,components:1};case lc:case hc:return{byteLength:2,components:4};case as:case cc:case Vn:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zm(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,l0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,L0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,B0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
#include <packing>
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
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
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
}`,c1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,u1=`#define TOON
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
}`,f1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d1=`uniform float size;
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
#include <packing>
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
}`,_1=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Km,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:c0,common:l0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:v0,envmap_pars_fragment:y0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:b0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:K0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:_g,roughnessmap_fragment:vg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:Tg,skinbase_vertex:wg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Rg,specularmap_fragment:Cg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Kg,equirect_frag:Jg,linedashed_vert:$g,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:o1,meshphong_vert:a1,meshphong_frag:c1,meshphysical_vert:l1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},Be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},xi={basic:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:rn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:rn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:rn([Be.points,Be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:rn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:rn([Be.common,Be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:rn([Be.sprite,Be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:rn([Be.common,Be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:rn([Be.lights,Be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};xi.physical={uniforms:rn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Gc={r:0,b:0,g:0},Ns=new fn,v1=new $e;function y1(s,e,t,n,i,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,T=g(S);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Do)?(h===void 0&&(h=new Qe(new Bt(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Us(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ns.copy(v.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Ns)),h.material.toneMapped=dt.getTransfer(T.colorSpace)!==St,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Qe(new Pt(2,2),new ht({name:"BackgroundMaterial",uniforms:Us(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=dt.getTransfer(T.colorSpace)!==St,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,v){S.getRGB(Gc,gh(s)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:b}}function M1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,C,D,B,O){let Y=!1,V=u(B,D,C);r!==V&&(r=V,l(r.object)),Y=d(w,B,D,O),Y&&g(w,B,D,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(w,C,D,B),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,C,D){let B=D.wireframe===!0,O=n[w.id];O===void 0&&(O={},n[w.id]=O);let Y=O[C.id];Y===void 0&&(Y={},O[C.id]=Y);let V=Y[B];return V===void 0&&(V=f(c()),Y[B]=V),V}function f(w){let C=[],D=[],B=[];for(let O=0;O<t;O++)C[O]=0,D[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:B,object:w,attributes:{},index:null}}function d(w,C,D,B){let O=r.attributes,Y=C.attributes,V=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let H=O[G],ce=Y[G];if(ce===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),H===void 0||H.attribute!==ce||ce&&H.data!==ce.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(w,C,D,B){let O={},Y=C.attributes,V=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let H=Y[G];H===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(H=w.instanceColor));let ce={};ce.attribute=H,H&&H.data&&(ce.data=H.data),O[G]=ce,V++}r.attributes=O,r.attributesNum=V,r.index=B}function x(){let w=r.newAttributes;for(let C=0,D=w.length;C<D;C++)w[C]=0}function m(w){p(w,0)}function p(w,C){let D=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;D[w]=1,B[w]===0&&(s.enableVertexAttribArray(w),B[w]=1),O[w]!==C&&(s.vertexAttribDivisor(w,C),O[w]=C)}function b(){let w=r.newAttributes,C=r.enabledAttributes;for(let D=0,B=C.length;D<B;D++)C[D]!==w[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function S(w,C,D,B,O,Y,V){V===!0?s.vertexAttribIPointer(w,C,D,O,Y):s.vertexAttribPointer(w,C,D,B,O,Y)}function v(w,C,D,B){x();let O=B.attributes,Y=D.getAttributes(),V=C.defaultAttributeValues;for(let J in Y){let G=Y[J];if(G.location>=0){let N=O[J];if(N===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(N=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(N=w.instanceColor)),N!==void 0){let H=N.normalized,ce=N.itemSize,de=e.get(N);if(de===void 0)continue;let se=de.buffer,k=de.type,z=de.bytesPerElement,U=k===s.INT||k===s.UNSIGNED_INT||N.gpuType===cc;if(N.isInterleavedBufferAttribute){let ee=N.data,pe=ee.stride,ye=N.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<G.locationSize;Ae++)p(G.location+Ae,ee.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)m(G.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Ae=0;Ae<G.locationSize;Ae++)S(G.location+Ae,ce/G.locationSize,k,H,pe*z,(ye+ce/G.locationSize*Ae)*z,U)}else{if(N.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)p(G.location+ee,N.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ee=0;ee<G.locationSize;ee++)m(G.location+ee);s.bindBuffer(s.ARRAY_BUFFER,se);for(let ee=0;ee<G.locationSize;ee++)S(G.location+ee,ce/G.locationSize,k,H,ce*z,ce/G.locationSize*ee*z,U)}}else if(V!==void 0){let H=V[J];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(G.location,H);break;case 3:s.vertexAttrib3fv(G.location,H);break;case 4:s.vertexAttrib4fv(G.location,H);break;default:s.vertexAttrib1fv(G.location,H)}}}}b()}function T(){E();for(let w in n){let C=n[w];for(let D in C){let B=C[D];for(let O in B)h(B[O].object),delete B[O];delete C[D]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let D in C){let B=C[D];for(let O in B)h(B[O].object),delete B[O];delete C[D]}delete n[w.id]}function y(w){for(let C in n){let D=n[C];if(D[w.id]===void 0)continue;let B=D[w.id];for(let O in B)h(B[O].object),delete B[O];delete D[w.id]}}function E(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function S1(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==In&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let E=y===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ni&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Vn&&!E)}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:_}}function T1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Bn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,S=b*4,v=p.clippingState||null;c.value=v,v=h(g,f,S,d);for(let T=0;T!==S;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function w1(s){let e=new WeakMap;function t(o,a){return a===Mr?o.mapping=Ps:a===oc&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mr||a===oc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Na(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Rr=4,sd=[.125,.215,.35,.446,.526,.582],Bs=20,Mh=new Is,rd=new Ve,Sh=null,bh=0,Th=0,wh=!1,Os=(1+Math.sqrt(5))/2,Er=1/Os,od=[new L(-Os,Er,0),new L(Os,Er,0),new L(-Er,0,Os),new L(Er,0,Os),new L(0,Os,-Er),new L(0,Os,Er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],A1=new L,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=A1}=r;Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,bh,Th),this._renderer.xr.enabled=wh,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:cs,format:In,colorSpace:Jt,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=R1(r,e,t)}return i}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,n,i,r){let c=new Mt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rd),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new et({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new Qe(new Bt,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(rd),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;Wc(i,v*T,S>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ps||e.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Wc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Mh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=od[(i-r-1)%od.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let p=[],b=0;for(let y=0;y<Bs;++y){let E=y/x,M=Math.exp(-E*E/2);p.push(M),y===0?b+=M:y<m&&(b+=2*M)}for(let y=0;y<p.length;y++)p[y]=p[y]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let v=this._sizeLods[i],T=3*v*(i>S-Rr?i-S+Rr:0),_=4*(this._cubeSize-v);Wc(t,T,_,3*v,2*v),c.setRenderTarget(t),c.render(u,Mh)}};function E1(s){let e=[],t=[],n=[],i=s,r=s-Rr+1+sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Rr?c=sd[o-s+Rr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let _=0;_<d;_++){let y=_%3*2/3-1,E=_>2?0:-1,M=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];b.set(M,x*g*_),S.set(f,m*g*_);let w=[_,_,_,_,_,_];v.set(w,p*g*_)}let T=new je;T.setAttribute("position",new _t(b,x)),T.setAttribute("uv",new _t(S,m)),T.setAttribute("faceIndex",new _t(v,p)),e.push(T),i>Rr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ad(s,e,t){let n=new kn(s,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function R1(s,e,t){let n=new Float32Array(Bs),i=new L(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function cd(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ld(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Nh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function C1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Mr||c===oc,h=c===Ps||c===Ls;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new qc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new qc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function I1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function P1(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let S=0,v=b.length;S<v;S+=3){let T=b[S+0],_=b[S+1],y=b[S+2];f.push(T,_,_,y,y,T)}}else if(g!==void 0){let b=g.array;x=g.version;for(let S=0,v=b.length/3-1;S<v;S+=3){let T=S+0,_=S+1,y=S+2;f.push(T,_,_,y,y,T)}}else return;let m=new(mh(f)?oo:ro)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function L1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function U1(s,e,t){let n=new WeakMap,i=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*T*4*u),y=new so(_,v,T,u);y.type=Vn,y.needsUpdate=!0;let E=S*4;for(let w=0;w<u;w++){let C=m[w],D=p[w],B=b[w],O=v*T*4*w;for(let Y=0;Y<C.count;Y++){let V=Y*E;d===!0&&(i.fromBufferAttribute(C,Y),_[O+V+0]=i.x,_[O+V+1]=i.y,_[O+V+2]=i.z,_[O+V+3]=0),g===!0&&(i.fromBufferAttribute(D,Y),_[O+V+4]=i.x,_[O+V+5]=i.y,_[O+V+6]=i.z,_[O+V+7]=0),x===!0&&(i.fromBufferAttribute(B,Y),_[O+V+8]=i.x,_[O+V+9]=i.y,_[O+V+10]=i.z,_[O+V+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:y,size:new be(v,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function N1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Rd=new Ht,hd=new po(1,1),Cd=new so,Id=new Da,Pd=new co,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Ir(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zc(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function F1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function O1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function B1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function k1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),Xt(t,n)}}function V1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),Xt(t,n)}}function H1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),Xt(t,n)}}function G1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function W1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function X1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function Y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function K1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function J1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function $1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hd.compareFunction=fh,r=hd):r=Rd,t.setTexture2D(e||r,i)}function j1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function Q1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pd,i)}function ex(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cd,i)}function tx(s){switch(s){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return z1;case 35674:return k1;case 35675:return V1;case 35676:return H1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(s,e){s.uniform1fv(this.addr,e)}function ix(s,e){let t=Ir(e,this.size,2);s.uniform2fv(this.addr,t)}function sx(s,e){let t=Ir(e,this.size,3);s.uniform3fv(this.addr,t)}function rx(s,e){let t=Ir(e,this.size,4);s.uniform4fv(this.addr,t)}function ox(s,e){let t=Ir(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ax(s,e){let t=Ir(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cx(s,e){let t=Ir(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lx(s,e){s.uniform1iv(this.addr,e)}function hx(s,e){s.uniform2iv(this.addr,e)}function ux(s,e){s.uniform3iv(this.addr,e)}function fx(s,e){s.uniform4iv(this.addr,e)}function dx(s,e){s.uniform1uiv(this.addr,e)}function px(s,e){s.uniform2uiv(this.addr,e)}function mx(s,e){s.uniform3uiv(this.addr,e)}function gx(s,e){s.uniform4uiv(this.addr,e)}function xx(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Rd,r[o])}function _x(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Id,r[o])}function vx(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pd,r[o])}function yx(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function Mx(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function gd(s,e){s.seq.push(e),s.map[e.id]=e}function Sx(s,e,t){let n=s.name,i=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),o=Ah.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){gd(t,l===void 0?new Eh(a,s,e):new Rh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ch(a),gd(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Sx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var bx=37297,Tx=0;function wx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _d=new tt;function Ax(s){dt._getMatrix(_d,dt.workingColorSpace,s);let e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case no:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wx(s.getShaderSource(e),a)}else return r}function Ex(s,e){let t=Ax(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(s,e){let t;switch(e){case Cf:t="Linear";break;case If:t="Reinhard";break;case Pf:t="Cineon";break;case Lf:t="ACESFilmic";break;case Uf:t="AgX";break;case Nf:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new L;function Cx(){dt.getLuminanceCoefficients(Xc);let s=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Px(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function zo(s){return s!==""}function yd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(s){return s.replace(Dx,Nx)}var Ux=new Map;function Nx(s,e){let t=at[e];if(t===void 0){let n=Ux.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ih(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(s){return s.replace(Fx,Ox)}function Ox(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ja?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function zx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ps:case Ls:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function Vx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bx(t),l=zx(t),h=kx(t),u=Vx(t),f=Hx(t),d=Ix(t),g=Px(r),x=i.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?at.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),o=Ih(o),o=yd(o,t),o=Md(o,t),a=Ih(a),a=yd(a,t),a=Md(a,t),o=Sd(o),a=Sd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,v=b+p+a,T=xd(i,i.VERTEX_SHADER,S),_=xd(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,_),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function y(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(_)||"",Y=D.trim(),V=B.trim(),J=O.trim(),G=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,_);else{let H=vd(i,T,"vertex"),ce=vd(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+H+`
`+ce)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||J==="")&&(N=!1);N&&(C.diagnostics={runnable:G,programLog:Y,vertexShader:{log:V,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(T),i.deleteShader(_),E=new Cr(i,x),M=Lx(i,x)}let E;this.getUniforms=function(){return E===void 0&&y(this),E};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,bx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=_,this}var Wx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(s,e,t,n,i,r,o){let a=new pr,c=new Ph,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,w,C,D,B){let O=D.fog,Y=B.geometry,V=M.isMeshStandardMaterial?D.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),G=J&&J.mapping===Do?J.image.height:null,N=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let H=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=H!==void 0?H.length:0,de=0;Y.morphAttributes.position!==void 0&&(de=1),Y.morphAttributes.normal!==void 0&&(de=2),Y.morphAttributes.color!==void 0&&(de=3);let se,k,z,U;if(N){let st=xi[N];se=st.vertexShader,k=st.fragmentShader}else se=M.vertexShader,k=M.fragmentShader,c.update(M),z=c.getVertexShaderID(M),U=c.getFragmentShaderID(M);let ee=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),ye=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Oe=!!M.map,Ze=!!M.matcap,P=!!J,Z=!!M.aoMap,ie=!!M.lightMap,ae=!!M.bumpMap,ne=!!M.normalMap,ge=!!M.displacementMap,fe=!!M.emissiveMap,Te=!!M.metalnessMap,ke=!!M.roughnessMap,We=M.anisotropy>0,I=M.clearcoat>0,A=M.dispersion>0,X=M.iridescence>0,re=M.sheen>0,q=M.transmission>0,K=We&&!!M.anisotropyMap,Ie=I&&!!M.clearcoatMap,Se=I&&!!M.clearcoatNormalMap,Pe=I&&!!M.clearcoatRoughnessMap,W=X&&!!M.iridescenceMap,$=X&&!!M.iridescenceThicknessMap,xe=re&&!!M.sheenColorMap,Ne=re&&!!M.sheenRoughnessMap,De=!!M.specularMap,_e=!!M.specularColorMap,Fe=!!M.specularIntensityMap,F=q&&!!M.transmissionMap,Me=q&&!!M.thicknessMap,Ee=!!M.gradientMap,Le=!!M.alphaMap,ve=M.alphaTest>0,me=!!M.alphaHash,Ue=!!M.extensions,Xe=Xi;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Xe=s.toneMapping);let nt={shaderID:N,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:k,defines:M.defines,customVertexShaderID:z,customFragmentShaderID:U,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:ye,instancingColor:ye&&B.instanceColor!==null,instancingMorph:ye&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?s.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Jt,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:Ze,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:G,aoMap:Z,lightMap:ie,bumpMap:ae,normalMap:ne,displacementMap:f&&ge,emissiveMap:fe,normalMapObjectSpace:ne&&M.normalMapType===kf,normalMapTangentSpace:ne&&M.normalMapType===uh,metalnessMap:Te,roughnessMap:ke,anisotropy:We,anisotropyMap:K,clearcoat:I,clearcoatMap:Ie,clearcoatNormalMap:Se,clearcoatRoughnessMap:Pe,dispersion:A,iridescence:X,iridescenceMap:W,iridescenceThicknessMap:$,sheen:re,sheenColorMap:xe,sheenRoughnessMap:Ne,specularMap:De,specularColorMap:_e,specularIntensityMap:Fe,transmission:q,transmissionMap:F,thicknessMap:Me,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===vs&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:ve,alphaHash:me,combine:M.combine,mapUv:Oe&&x(M.map.channel),aoMapUv:Z&&x(M.aoMap.channel),lightMapUv:ie&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:ge&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:Te&&x(M.metalnessMap.channel),roughnessMapUv:ke&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:Ie&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(M.sheenRoughnessMap.channel),specularMapUv:De&&x(M.specularMap.channel),specularColorMapUv:_e&&x(M.specularColorMap.channel),specularIntensityMapUv:Fe&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:Me&&x(M.thicknessMap.channel),alphaMapUv:Le&&x(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ne||We),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(Oe||Le),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:de,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Lt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(w,M),S(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function b(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function S(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],C;if(w){let D=xi[w];C=Hc.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,w){let C;for(let D=0,B=h.length;D<B;D++){let O=h[D];if(O.cacheKey===w){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Gx(s,w,M,r),h.push(C)),C}function _(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function y(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:_,releaseShaderCache:y,programs:h,dispose:E}}function qx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Td(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Yx),n.length>1&&n.sort(f||Td),i.length>1&&i.sort(f||Td)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Zx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new wd,s.set(n,[o])):i>=r.length?(o=new wd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Jx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $x=0;function jx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qx(s){let e=new Kx,t=Jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new $e,o=new $e;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,S=0,v=0,T=0,_=0,y=0;l.sort(jx);for(let M=0,w=l.length;M<w;M++){let C=l[M],D=C.color,B=C.intensity,O=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*B,u+=D.g*B,f+=D.b*B;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],B);y++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,G=t.get(C);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=V,d++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(B),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[x]=V;let J=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,J.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[x]=J.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=Y,v++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(D).multiplyScalar(B),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let J=C.shadow,G=t.get(C);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(B),V.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==y)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=y,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=y,n.version=$x++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ad(s){let e=new Qx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function e_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ad(s),e.set(i,[a])):r>=o.length?(a=new Ad(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function i_(s,e,t){let n=new xr,i=new be,r=new be,o=new ct,a=new Ga({depthPacking:zf}),c=new Wa,l={},h=t.maxTextureSize,u={[jn]:jt,[jt]:jn,[Lt]:Lt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:t_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(_,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==gi&&this.type===gi,O=p===gi&&this.type!==gi;for(let Y=0,V=_.length;Y<V;Y++){let J=_[Y],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let N=G.getFrameExtents();if(i.multiply(N),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/N.x),i.x=r.x*N.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/N.y),i.y=r.y*N.y,G.mapSize.y=r.y)),G.map===null||B===!0||O===!0){let ce=this.type!==gi?{minFilter:Kt,magFilter:Kt}:{};G.map!==null&&G.map.dispose(),G.map=new kn(i.x,i.y,ce),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let H=G.getViewportCount();for(let ce=0;ce<H;ce++){let de=G.getViewport(ce);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),D.viewport(o),G.updateMatrices(J,ce),n=G.getFrustum(),v(y,E,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===gi&&b(G,E),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,w,C)};function b(_,y){let E=e.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new kn(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(y,null,E,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(y,null,E,d,x,null)}function S(_,y,E,M){let w=null,C=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?c:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=w.uuid,B=y.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let Y=O[B];Y===void 0&&(Y=w.clone(),O[B]=Y,y.addEventListener("dispose",T)),w=Y}if(w.visible=y.visible,w.wireframe=y.wireframe,M===gi?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:u[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=E}return w}function v(_,y,E,M,w){if(_.visible===!1)return;if(_.layers.test(y.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===gi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let B=e.update(_),O=_.material;if(Array.isArray(O)){let Y=B.groups;for(let V=0,J=Y.length;V<J;V++){let G=Y[V],N=O[G.materialIndex];if(N&&N.visible){let H=S(_,N,M,w);_.onBeforeShadow(s,_,y,E,B,H,G),s.renderBufferDirect(E,null,B,H,_,G),_.onAfterShadow(s,_,y,E,B,H,G)}}}else if(O.visible){let Y=S(_,O,M,w);_.onBeforeShadow(s,_,y,E,B,Y,null),s.renderBufferDirect(E,null,B,Y,_,null),_.onAfterShadow(s,_,y,E,B,Y,null)}}let D=_.children;for(let B=0,O=D.length;B<O;B++)v(D[B],y,E,M,w)}function T(_){_.target.removeEventListener("dispose",T);for(let E in l){let M=l[E],w=_.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var s_={[Qa]:ec,[tc]:sc,[nc]:rc,[ys]:ic,[ec]:Qa,[sc]:tc,[rc]:nc,[ic]:ys};function r_(s,e){function t(){let F=!1,Me=new ct,Ee=null,Le=new ct(0,0,0,0);return{setMask:function(ve){Ee!==ve&&!F&&(s.colorMask(ve,ve,ve,ve),Ee=ve)},setLocked:function(ve){F=ve},setClear:function(ve,me,Ue,Xe,nt){nt===!0&&(ve*=Xe,me*=Xe,Ue*=Xe),Me.set(ve,me,Ue,Xe),Le.equals(Me)===!1&&(s.clearColor(ve,me,Ue,Xe),Le.copy(Me))},reset:function(){F=!1,Ee=null,Le.set(-1,0,0,0)}}}function n(){let F=!1,Me=!1,Ee=null,Le=null,ve=null;return{setReversed:function(me){if(Me!==me){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Me=me;let Xe=ve;ve=null,this.setClear(Xe)}},getReversed:function(){return Me},setTest:function(me){me?ee(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(me){Ee!==me&&!F&&(s.depthMask(me),Ee=me)},setFunc:function(me){if(Me&&(me=s_[me]),Le!==me){switch(me){case Qa:s.depthFunc(s.NEVER);break;case ec:s.depthFunc(s.ALWAYS);break;case tc:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case nc:s.depthFunc(s.EQUAL);break;case ic:s.depthFunc(s.GEQUAL);break;case sc:s.depthFunc(s.GREATER);break;case rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=me}},setLocked:function(me){F=me},setClear:function(me){ve!==me&&(Me&&(me=1-me),s.clearDepth(me),ve=me)},reset:function(){F=!1,Ee=null,Le=null,ve=null,Me=!1}}}function i(){let F=!1,Me=null,Ee=null,Le=null,ve=null,me=null,Ue=null,Xe=null,nt=null;return{setTest:function(st){F||(st?ee(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(st){Me!==st&&!F&&(s.stencilMask(st),Me=st)},setFunc:function(st,cn,Qt){(Ee!==st||Le!==cn||ve!==Qt)&&(s.stencilFunc(st,cn,Qt),Ee=st,Le=cn,ve=Qt)},setOp:function(st,cn,Qt){(me!==st||Ue!==cn||Xe!==Qt)&&(s.stencilOp(st,cn,Qt),me=st,Ue=cn,Xe=Qt)},setLocked:function(st){F=st},setClear:function(st){nt!==st&&(s.clearStencil(st),nt=st)},reset:function(){F=!1,Me=null,Ee=null,Le=null,ve=null,me=null,Ue=null,Xe=null,nt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,T=null,_=null,y=new Ve(0,0,0),E=0,M=!1,w=null,C=null,D=null,B=null,O=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let N=null,H={},ce=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),se=new ct().fromArray(ce),k=new ct().fromArray(de);function z(F,Me,Ee,Le){let ve=new Uint8Array(4),me=s.createTexture();s.bindTexture(F,me),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<Ee;Ue++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Me,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(Me+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return me}let U={};U[s.TEXTURE_2D]=z(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(s.DEPTH_TEST),o.setFunc(ys),ae(!1),ne($l),ee(s.CULL_FACE),Z(Wi);function ee(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function pe(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function ye(F,Me){return u[F]!==Me?(s.bindFramebuffer(F,Me),u[F]=Me,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Me),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ae(F,Me){let Ee=d,Le=!1;if(F){Ee=f.get(Me),Ee===void 0&&(Ee=[],f.set(Me,Ee));let ve=F.textures;if(Ee.length!==ve.length||Ee[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ue=ve.length;me<Ue;me++)Ee[me]=s.COLOR_ATTACHMENT0+me;Ee.length=ve.length,Le=!0}}else Ee[0]!==s.BACK&&(Ee[0]=s.BACK,Le=!0);Le&&s.drawBuffers(Ee)}function Oe(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Ze={[is]:s.FUNC_ADD,[hf]:s.FUNC_SUBTRACT,[uf]:s.FUNC_REVERSE_SUBTRACT};Ze[ff]=s.MIN,Ze[df]=s.MAX;let P={[pf]:s.ZERO,[mf]:s.ONE,[gf]:s.SRC_COLOR,[Ra]:s.SRC_ALPHA,[Sf]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[_f]:s.DST_ALPHA,[xf]:s.ONE_MINUS_SRC_COLOR,[Ca]:s.ONE_MINUS_SRC_ALPHA,[Mf]:s.ONE_MINUS_DST_COLOR,[vf]:s.ONE_MINUS_DST_ALPHA,[bf]:s.CONSTANT_COLOR,[Tf]:s.ONE_MINUS_CONSTANT_COLOR,[wf]:s.CONSTANT_ALPHA,[Af]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(F,Me,Ee,Le,ve,me,Ue,Xe,nt,st){if(F===Wi){x===!0&&(pe(s.BLEND),x=!1);return}if(x===!1&&(ee(s.BLEND),x=!0),F!==lf){if(F!==m||st!==M){if((p!==is||v!==is)&&(s.blendEquation(s.FUNC_ADD),p=is,v=is),st)switch(F){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Et:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Et:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,S=null,T=null,_=null,y.set(0,0,0),E=0,m=F,M=st}return}ve=ve||Me,me=me||Ee,Ue=Ue||Le,(Me!==p||ve!==v)&&(s.blendEquationSeparate(Ze[Me],Ze[ve]),p=Me,v=ve),(Ee!==b||Le!==S||me!==T||Ue!==_)&&(s.blendFuncSeparate(P[Ee],P[Le],P[me],P[Ue]),b=Ee,S=Le,T=me,_=Ue),(Xe.equals(y)===!1||nt!==E)&&(s.blendColor(Xe.r,Xe.g,Xe.b,nt),y.copy(Xe),E=nt),m=F,M=!1}function ie(F,Me){F.side===Lt?pe(s.CULL_FACE):ee(s.CULL_FACE);let Ee=F.side===jt;Me&&(Ee=!Ee),ae(Ee),F.blending===vs&&F.transparent===!1?Z(Wi):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Le=F.stencilWrite;a.setTest(Le),Le&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function ne(F){F!==af?(ee(s.CULL_FACE),F!==C&&(F===$l?s.cullFace(s.BACK):F===cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),C=F}function ge(F){F!==D&&(V&&s.lineWidth(F),D=F)}function fe(F,Me,Ee){F?(ee(s.POLYGON_OFFSET_FILL),(B!==Me||O!==Ee)&&(s.polygonOffset(Me,Ee),B=Me,O=Ee)):pe(s.POLYGON_OFFSET_FILL)}function Te(F){F?ee(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function ke(F){F===void 0&&(F=s.TEXTURE0+Y-1),N!==F&&(s.activeTexture(F),N=F)}function We(F,Me,Ee){Ee===void 0&&(N===null?Ee=s.TEXTURE0+Y-1:Ee=N);let Le=H[Ee];Le===void 0&&(Le={type:void 0,texture:void 0},H[Ee]=Le),(Le.type!==F||Le.texture!==Me)&&(N!==Ee&&(s.activeTexture(Ee),N=Ee),s.bindTexture(F,Me||U[F]),Le.type=F,Le.texture=Me)}function I(){let F=H[N];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(F){se.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function Ne(F){k.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),k.copy(F))}function De(F,Me){let Ee=l.get(Me);Ee===void 0&&(Ee=new WeakMap,l.set(Me,Ee));let Le=Ee.get(F);Le===void 0&&(Le=s.getUniformBlockIndex(Me,F.name),Ee.set(F,Le))}function _e(F,Me){let Le=l.get(Me).get(F);c.get(Me)!==Le&&(s.uniformBlockBinding(Me,Le,F.__bindingPointIndex),c.set(Me,Le))}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},N=null,H={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,T=null,_=null,y=new Ve(0,0,0),E=0,M=!1,w=null,C=null,D=null,B=null,O=null,se.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:pe,bindFramebuffer:ye,drawBuffers:Ae,useProgram:Oe,setBlending:Z,setMaterial:ie,setFlipSided:ae,setCullFace:ne,setLineWidth:ge,setPolygonOffset:fe,setScissorTest:Te,activeTexture:ke,bindTexture:We,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:W,texImage3D:$,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:Se,texStorage3D:Pe,texSubImage2D:re,texSubImage3D:q,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:xe,viewport:Ne,reset:Fe}}function o_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):ur("canvas")}function x(I,A,X){let re=1,q=We(I);if((q.width>X||q.height>X)&&(re=X/Math.max(q.width,q.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(re*q.width),Ie=Math.floor(re*q.height);u===void 0&&(u=g(K,Ie));let Se=A?g(K,Ie):u;return Se.width=K,Se.height=Ie,Se.getContext("2d").drawImage(I,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+K+"x"+Ie+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,A,X,re,q=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=A;if(A===s.RED&&(X===s.FLOAT&&(K=s.R32F),X===s.HALF_FLOAT&&(K=s.R16F),X===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.R8UI),X===s.UNSIGNED_SHORT&&(K=s.R16UI),X===s.UNSIGNED_INT&&(K=s.R32UI),X===s.BYTE&&(K=s.R8I),X===s.SHORT&&(K=s.R16I),X===s.INT&&(K=s.R32I)),A===s.RG&&(X===s.FLOAT&&(K=s.RG32F),X===s.HALF_FLOAT&&(K=s.RG16F),X===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RG8UI),X===s.UNSIGNED_SHORT&&(K=s.RG16UI),X===s.UNSIGNED_INT&&(K=s.RG32UI),X===s.BYTE&&(K=s.RG8I),X===s.SHORT&&(K=s.RG16I),X===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGB8UI),X===s.UNSIGNED_SHORT&&(K=s.RGB16UI),X===s.UNSIGNED_INT&&(K=s.RGB32UI),X===s.BYTE&&(K=s.RGB8I),X===s.SHORT&&(K=s.RGB16I),X===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),X===s.UNSIGNED_INT&&(K=s.RGBA32UI),X===s.BYTE&&(K=s.RGBA8I),X===s.SHORT&&(K=s.RGBA16I),X===s.INT&&(K=s.RGBA32I)),A===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),A===s.RGBA){let Ie=q?no:dt.getTransfer(re);X===s.FLOAT&&(K=s.RGBA32F),X===s.HALF_FLOAT&&(K=s.RGBA16F),X===s.UNSIGNED_BYTE&&(K=Ie===St?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(I,A){let X;return I?A===null||A===as||A===Tr?X=s.DEPTH24_STENCIL8:A===Vn?X=s.DEPTH32F_STENCIL8:A===br&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===as||A===Tr?X=s.DEPTH_COMPONENT24:A===Vn?X=s.DEPTH_COMPONENT32F:A===br&&(X=s.DEPTH_COMPONENT16),X}function T(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==Ut?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function _(I){let A=I.target;A.removeEventListener("dispose",_),E(A),A.isVideoTexture&&h.delete(A)}function y(I){let A=I.target;A.removeEventListener("dispose",y),w(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let X=I.source,re=f.get(X);if(re){let q=re[A.__cacheKey];q.usedTimes--,q.usedTimes===0&&M(I),Object.keys(re).length===0&&f.delete(X)}n.remove(I)}function M(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let X=I.source,re=f.get(X);delete re[A.__cacheKey],o.memory.textures--}function w(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let q=0;q<A.__webglFramebuffer[re].length;q++)s.deleteFramebuffer(A.__webglFramebuffer[re][q]);else s.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)s.deleteFramebuffer(A.__webglFramebuffer[re]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=I.textures;for(let re=0,q=X.length;re<q;re++){let K=n.get(X[re]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(X[re])}n.remove(I)}let C=0;function D(){C=0}function B(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function O(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Y(I,A){let X=n.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(X,I,A);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function V(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){U(X,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function J(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){U(X,I,A);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function G(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ee(X,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}let N={[Vt]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[lr]:s.MIRRORED_REPEAT},H={[Kt]:s.NEAREST,[ac]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},ce={[Vf]:s.NEVER,[Yf]:s.ALWAYS,[Hf]:s.LESS,[fh]:s.LEQUAL,[Gf]:s.EQUAL,[qf]:s.GEQUAL,[Wf]:s.GREATER,[Xf]:s.NOTEQUAL};function de(I,A){if(A.type===Vn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ut||A.magFilter===Sr||A.magFilter===Ds||A.magFilter===Cn||A.minFilter===Ut||A.minFilter===Sr||A.minFilter===Ds||A.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,N[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,N[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,N[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,H[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,H[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ce[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==Ds&&A.minFilter!==Cn||A.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function se(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",_));let re=A.source,q=f.get(re);q===void 0&&(q={},f.set(re,q));let K=O(A);if(K!==I.__cacheKey){q[K]===void 0&&(q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),q[K].usedTimes++;let Ie=q[I.__cacheKey];Ie!==void 0&&(q[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(A)),I.__cacheKey=K,I.__webglTexture=q[K].texture}return X}function k(I,A,X){return Math.floor(Math.floor(I/X)/A)}function z(I,A,X,re){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,X,re,A.data);else{K.sort(($,xe)=>$.start-xe.start);let Ie=0;for(let $=1;$<K.length;$++){let xe=K[Ie],Ne=K[$],De=xe.start+xe.count,_e=k(Ne.start,A.width,4),Fe=k(xe.start,A.width,4);Ne.start<=De+1&&_e===Fe&&k(Ne.start+Ne.count-1,A.width,4)===_e?xe.count=Math.max(xe.count,Ne.start+Ne.count-xe.start):(++Ie,K[Ie]=Ne)}K.length=Ie+1;let Se=s.getParameter(s.UNPACK_ROW_LENGTH),Pe=s.getParameter(s.UNPACK_SKIP_PIXELS),W=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let $=0,xe=K.length;$<xe;$++){let Ne=K[$],De=Math.floor(Ne.start/4),_e=Math.ceil(Ne.count/4),Fe=De%A.width,F=Math.floor(De/A.width),Me=_e,Ee=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),t.texSubImage2D(s.TEXTURE_2D,0,Fe,F,Me,Ee,X,re,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,W)}}function U(I,A,X){let re=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=s.TEXTURE_3D);let q=se(I,A),K=A.source;t.bindTexture(re,I.__webglTexture,s.TEXTURE0+X);let Ie=n.get(K);if(K.version!==Ie.__version||q===!0){t.activeTexture(s.TEXTURE0+X);let Se=dt.getPrimaries(dt.workingColorSpace),Pe=A.colorSpace===qi?null:dt.getPrimaries(A.colorSpace),W=A.colorSpace===qi||Se===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let $=x(A.image,!1,i.maxTextureSize);$=ke(A,$);let xe=r.convert(A.format,A.colorSpace),Ne=r.convert(A.type),De=S(A.internalFormat,xe,Ne,A.colorSpace,A.isVideoTexture);de(re,A);let _e,Fe=A.mipmaps,F=A.isVideoTexture!==!0,Me=Ie.__version===void 0||q===!0,Ee=K.dataReady,Le=T(A,$);if(A.isDepthTexture)De=v(A.format===wr,A.type),Me&&(F?t.texStorage2D(s.TEXTURE_2D,1,De,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,De,$.width,$.height,0,xe,Ne,null));else if(A.isDataTexture)if(Fe.length>0){F&&Me&&t.texStorage2D(s.TEXTURE_2D,Le,De,Fe[0].width,Fe[0].height);for(let ve=0,me=Fe.length;ve<me;ve++)_e=Fe[ve],F?Ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,xe,Ne,_e.data):t.texImage2D(s.TEXTURE_2D,ve,De,_e.width,_e.height,0,xe,Ne,_e.data);A.generateMipmaps=!1}else F?(Me&&t.texStorage2D(s.TEXTURE_2D,Le,De,$.width,$.height),Ee&&z(A,$,xe,Ne)):t.texImage2D(s.TEXTURE_2D,0,De,$.width,$.height,0,xe,Ne,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,De,Fe[0].width,Fe[0].height,$.depth);for(let ve=0,me=Fe.length;ve<me;ve++)if(_e=Fe[ve],A.format!==In)if(xe!==null)if(F){if(Ee)if(A.layerUpdates.size>0){let Ue=yh(_e.width,_e.height,A.format,A.type);for(let Xe of A.layerUpdates){let nt=_e.data.subarray(Xe*Ue/_e.data.BYTES_PER_ELEMENT,(Xe+1)*Ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Xe,_e.width,_e.height,1,xe,nt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,$.depth,xe,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,De,_e.width,_e.height,$.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,$.depth,xe,Ne,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,De,_e.width,_e.height,$.depth,0,xe,Ne,_e.data)}else{F&&Me&&t.texStorage2D(s.TEXTURE_2D,Le,De,Fe[0].width,Fe[0].height);for(let ve=0,me=Fe.length;ve<me;ve++)_e=Fe[ve],A.format!==In?xe!==null?F?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,De,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,xe,Ne,_e.data):t.texImage2D(s.TEXTURE_2D,ve,De,_e.width,_e.height,0,xe,Ne,_e.data)}else if(A.isDataArrayTexture)if(F){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,De,$.width,$.height,$.depth),Ee)if(A.layerUpdates.size>0){let ve=yh($.width,$.height,A.format,A.type);for(let me of A.layerUpdates){let Ue=$.data.subarray(me*ve/$.data.BYTES_PER_ELEMENT,(me+1)*ve/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,$.width,$.height,1,xe,Ne,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xe,Ne,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,$.width,$.height,$.depth,0,xe,Ne,$.data);else if(A.isData3DTexture)F?(Me&&t.texStorage3D(s.TEXTURE_3D,Le,De,$.width,$.height,$.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xe,Ne,$.data)):t.texImage3D(s.TEXTURE_3D,0,De,$.width,$.height,$.depth,0,xe,Ne,$.data);else if(A.isFramebufferTexture){if(Me)if(F)t.texStorage2D(s.TEXTURE_2D,Le,De,$.width,$.height);else{let ve=$.width,me=$.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,De,ve,me,0,xe,Ne,null),ve>>=1,me>>=1}}else if(Fe.length>0){if(F&&Me){let ve=We(Fe[0]);t.texStorage2D(s.TEXTURE_2D,Le,De,ve.width,ve.height)}for(let ve=0,me=Fe.length;ve<me;ve++)_e=Fe[ve],F?Ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,xe,Ne,_e):t.texImage2D(s.TEXTURE_2D,ve,De,xe,Ne,_e);A.generateMipmaps=!1}else if(F){if(Me){let ve=We($);t.texStorage2D(s.TEXTURE_2D,Le,De,ve.width,ve.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ne,$)}else t.texImage2D(s.TEXTURE_2D,0,De,xe,Ne,$);m(A)&&p(re),Ie.__version=K.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ee(I,A,X){if(A.image.length!==6)return;let re=se(I,A),q=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let K=n.get(q);if(q.version!==K.__version||re===!0){t.activeTexture(s.TEXTURE0+X);let Ie=dt.getPrimaries(dt.workingColorSpace),Se=A.colorSpace===qi?null:dt.getPrimaries(A.colorSpace),Pe=A.colorSpace===qi||Ie===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let W=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,xe=[];for(let me=0;me<6;me++)!W&&!$?xe[me]=x(A.image[me],!0,i.maxCubemapSize):xe[me]=$?A.image[me].image:A.image[me],xe[me]=ke(A,xe[me]);let Ne=xe[0],De=r.convert(A.format,A.colorSpace),_e=r.convert(A.type),Fe=S(A.internalFormat,De,_e,A.colorSpace),F=A.isVideoTexture!==!0,Me=K.__version===void 0||re===!0,Ee=q.dataReady,Le=T(A,Ne);de(s.TEXTURE_CUBE_MAP,A);let ve;if(W){F&&Me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Fe,Ne.width,Ne.height);for(let me=0;me<6;me++){ve=xe[me].mipmaps;for(let Ue=0;Ue<ve.length;Ue++){let Xe=ve[Ue];A.format!==In?De!==null?F?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,0,0,Xe.width,Xe.height,De,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,Fe,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,0,0,Xe.width,Xe.height,De,_e,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue,Fe,Xe.width,Xe.height,0,De,_e,Xe.data)}}}else{if(ve=A.mipmaps,F&&Me){ve.length>0&&Le++;let me=We(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,Fe,me.width,me.height)}for(let me=0;me<6;me++)if($){F?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,xe[me].width,xe[me].height,De,_e,xe[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Fe,xe[me].width,xe[me].height,0,De,_e,xe[me].data);for(let Ue=0;Ue<ve.length;Ue++){let nt=ve[Ue].image[me].image;F?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,0,0,nt.width,nt.height,De,_e,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,Fe,nt.width,nt.height,0,De,_e,nt.data)}}else{F?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,De,_e,xe[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Fe,De,_e,xe[me]);for(let Ue=0;Ue<ve.length;Ue++){let Xe=ve[Ue];F?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,0,0,De,_e,Xe.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue+1,Fe,De,_e,Xe.image[me])}}}m(A)&&p(s.TEXTURE_CUBE_MAP),K.__version=q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function pe(I,A,X,re,q,K){let Ie=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),Pe=S(X.internalFormat,Ie,Se,X.colorSpace),W=n.get(A),$=n.get(X);if($.__renderTarget=A,!W.__hasExternalTextures){let xe=Math.max(1,A.width>>K),Ne=Math.max(1,A.height>>K);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,K,Pe,xe,Ne,A.depth,0,Ie,Se,null):t.texImage2D(q,K,Pe,xe,Ne,0,Ie,Se,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),fe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,q,$.__webglTexture,0,ge(A)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,q,$.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(I,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let re=A.depthTexture,q=re&&re.isDepthTexture?re.type:null,K=v(A.stencilBuffer,q),Ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=ge(A);fe(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,K,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,I)}else{let re=A.textures;for(let q=0;q<re.length;q++){let K=re[q],Ie=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),Pe=S(K.internalFormat,Ie,Se,K.colorSpace),W=ge(A);X&&fe(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,W,Pe,A.width,A.height):fe(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W,Pe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(A.depthTexture);re.__renderTarget=A,(!re.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);let q=re.__webglTexture,K=ge(A);if(A.depthTexture.format===hr)fe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(A.depthTexture.format===wr)fe(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Oe(I){let A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){let q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",q)};re.addEventListener("dispose",q),A.__depthDisposeCallback=q}A.__boundDepthTexture=re}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let re=I.texture.mipmaps;re&&re.length>0?Ae(A.__webglFramebuffer[0],I):Ae(A.__webglFramebuffer,I)}else if(X){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=s.createRenderbuffer(),ye(A.__webglDepthbuffer[re],I,!1);else{let q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,K)}}else{let re=I.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ye(A.__webglDepthbuffer,I,!1);else{let q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,K)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(I,A,X){let re=n.get(I);A!==void 0&&pe(re.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Oe(I)}function P(I){let A=I.texture,X=n.get(I),re=n.get(A);I.addEventListener("dispose",y);let q=I.textures,K=I.isWebGLCubeRenderTarget===!0,Ie=q.length>1;if(Ie||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=A.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Se]=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)X.__webglFramebuffer[Se][Pe]=s.createFramebuffer()}else X.__webglFramebuffer[Se]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)X.__webglFramebuffer[Se]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let Se=0,Pe=q.length;Se<Pe;Se++){let W=n.get(q[Se]);W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Se=0;Se<q.length;Se++){let Pe=q[Se];X.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Se]);let W=r.convert(Pe.format,Pe.colorSpace),$=r.convert(Pe.type),xe=S(Pe.internalFormat,W,$,Pe.colorSpace,I.isXRRenderTarget===!0),Ne=ge(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,xe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,X.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),de(s.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)pe(X.__webglFramebuffer[Se][Pe],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe);else pe(X.__webglFramebuffer[Se],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Se=0,Pe=q.length;Se<Pe;Se++){let W=q[Se],$=n.get(W),xe=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,$.__webglTexture),de(xe,W),pe(X.__webglFramebuffer,I,W,s.COLOR_ATTACHMENT0+Se,xe,0),m(W)&&p(xe)}t.unbindTexture()}else{let Se=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,re.__webglTexture),de(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)pe(X.__webglFramebuffer[Pe],I,A,s.COLOR_ATTACHMENT0,Se,Pe);else pe(X.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,Se,0);m(A)&&p(Se),t.unbindTexture()}I.depthBuffer&&Oe(I)}function Z(I){let A=I.textures;for(let X=0,re=A.length;X<re;X++){let q=A[X];if(m(q)){let K=b(I),Ie=n.get(q).__webglTexture;t.bindTexture(K,Ie),p(K),t.unbindTexture()}}}let ie=[],ae=[];function ne(I){if(I.samples>0){if(fe(I)===!1){let A=I.textures,X=I.width,re=I.height,q=s.COLOR_BUFFER_BIT,K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(I),Se=A.length>1;if(Se)for(let W=0;W<A.length;W++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Pe=I.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let W=0;W<A.length;W++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),Se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[W]);let $=n.get(A[W]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,X,re,0,0,X,re,q,s.NEAREST),c===!0&&(ie.length=0,ae.length=0,ie.push(s.COLOR_ATTACHMENT0+W),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ie.push(K),ae.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let W=0;W<A.length;W++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[W]);let $=n.get(A[W]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,$,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ge(I){return Math.min(i.maxSamples,I.samples)}function fe(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Te(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ke(I,A){let X=I.colorSpace,re=I.format,q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Jt&&X!==qi&&(dt.getTransfer(X)===St?(re!==In||q!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Ze,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=fe}function a_(s,e){function t(n,i=qi){let r,o=dt.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return s.BYTE;if(n===sh)return s.SHORT;if(n===br)return s.UNSIGNED_SHORT;if(n===cc)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===ah)return s.ALPHA;if(n===ch)return s.RGB;if(n===In)return s.RGBA;if(n===hr)return s.DEPTH_COMPONENT;if(n===wr)return s.DEPTH_STENCIL;if(n===ls)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===lh)return s.RG;if(n===fc)return s.RG_INTEGER;if(n===dc)return s.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===vc||n===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===vc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Fc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===zc||n===kc||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Dh,p={},b=t.getContextAttributes(),S=null,v=null,T=[],_=[],y=new be,E=null,M=new Mt;M.viewport=new ct;let w=new Mt;w.viewport=new ct;let C=[M,w],D=new $a,B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ee=T[U];return ee===void 0&&(ee=new mr,T[U]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(U){let ee=T[U];return ee===void 0&&(ee=new mr,T[U]=ee),ee.getGripSpace()},this.getHand=function(U){let ee=T[U];return ee===void 0&&(ee=new mr,T[U]=ee),ee.getHandSpace()};function Y(U){let ee=_.indexOf(U.inputSource);if(ee===-1)return;let pe=T[ee];pe!==void 0&&(pe.update(U.inputSource,U.frame,l||o),pe.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",J);for(let U=0;U<T.length;U++){let ee=_[U];ee!==null&&(_[U]=null,T[U].disconnect(ee))}B=null,O=null,m.reset();for(let U in p)delete p[U];e.setRenderTarget(S),d=null,f=null,u=null,i=null,v=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",V),i.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?wr:hr,ye=b.stencil?Tr:as);let Oe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Oe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new kn(f.textureWidth,f.textureHeight,{format:In,type:ni,depthTexture:new po(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kn(d.framebufferWidth,d.framebufferHeight,{format:In,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),z.setContext(i),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(U){for(let ee=0;ee<U.removed.length;ee++){let pe=U.removed[ee],ye=_.indexOf(pe);ye>=0&&(_[ye]=null,T[ye].disconnect(pe))}for(let ee=0;ee<U.added.length;ee++){let pe=U.added[ee],ye=_.indexOf(pe);if(ye===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=_.length){_.push(pe),ye=Oe;break}else if(_[Oe]===null){_[Oe]=pe,ye=Oe;break}if(ye===-1)break}let Ae=T[ye];Ae&&Ae.connect(pe)}}let G=new L,N=new L;function H(U,ee,pe){G.setFromMatrixPosition(ee.matrixWorld),N.setFromMatrixPosition(pe.matrixWorld);let ye=G.distanceTo(N),Ae=ee.projectionMatrix.elements,Oe=pe.projectionMatrix.elements,Ze=Ae[14]/(Ae[10]-1),P=Ae[14]/(Ae[10]+1),Z=(Ae[9]+1)/Ae[5],ie=(Ae[9]-1)/Ae[5],ae=(Ae[8]-1)/Ae[0],ne=(Oe[8]+1)/Oe[0],ge=Ze*ae,fe=Ze*ne,Te=ye/(-ae+ne),ke=Te*-ae;if(ee.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ke),U.translateZ(Te),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Ae[10]===-1)U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let We=Ze+Te,I=P+Te,A=ge-ke,X=fe+(ye-ke),re=Z*P/I*We,q=ie*P/I*We;U.projectionMatrix.makePerspective(A,X,re,q,We,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ce(U,ee){ee===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ee.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let ee=U.near,pe=U.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),D.near=w.near=M.near=ee,D.far=w.far=M.far=pe,(B!==D.near||O!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,O=D.far),D.layers.mask=U.layers.mask|6,M.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let ye=U.parent,Ae=D.cameras;ce(D,ye);for(let Oe=0;Oe<Ae.length;Oe++)ce(Ae[Oe],ye);Ae.length===2?H(D,M,w):D.projectionMatrix.copy(M.projectionMatrix),de(U,D,ye)};function de(U,ee,pe){pe===null?U.matrix.copy(ee.matrixWorld):(U.matrix.copy(pe.matrixWorld),U.matrix.invert(),U.matrix.multiply(ee.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=bs*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(U){return p[U]};let se=null;function k(U,ee){if(h=ee.getViewerPose(l||o),g=ee,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ye=!1;pe.length!==D.cameras.length&&(D.cameras.length=0,ye=!0);for(let P=0;P<pe.length;P++){let Z=pe[P],ie=null;if(d!==null)ie=d.getViewport(Z);else{let ne=u.getViewSubImage(f,Z);ie=ne.viewport,P===0&&(e.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(v))}let ae=C[P];ae===void 0&&(ae=new Mt,ae.layers.enable(P),ae.viewport=new ct,C[P]=ae),ae.matrix.fromArray(Z.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Z.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ie.x,ie.y,ie.width,ie.height),P===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ye===!0&&D.cameras.push(ae)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(pe[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<pe.length;P++){let Z=pe[P].camera;if(Z){let ie=p[Z];ie||(ie=new mo,p[Z]=ie);let ae=u.getCameraImage(Z);ie.sourceTexture=ae}}}}for(let pe=0;pe<T.length;pe++){let ye=_[pe],Ae=T[pe];ye!==null&&Ae!==void 0&&Ae.update(ye,ee,l||o)}se&&se(U,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let z=new Ed;z.setAnimationLoop(k),this.setAnimationLoop=function(U){se=U},this.dispose=function(){}}},Fs=new fn,h_=new $e;function u_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,Fs.copy(v),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),m.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Fs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let v=S.program;n.uniformBlockBinding(b,v)}function l(b,S){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(b,T);let _=e.render.frame;r[b.id]!==_&&(f(b),r[b.id]=_)}function h(b){let S=u();b.__bindingPointIndex=S;let v=s.createBuffer(),T=b.__size,_=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=i[b.id],v=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let _=0,y=v.length;_<y;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let M=0,w=E.length;M<w;M++){let C=E[M];if(d(C,_,M,T)===!0){let D=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],O=0;for(let Y=0;Y<B.length;Y++){let V=B[Y],J=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,D+O,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,S,v,T){let _=b.value,y=S+"_"+v;if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:T[y]=_.clone(),!0;{let E=T[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[y]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function g(b){let S=b.uniforms,v=0,T=16;for(let y=0,E=S.length;y<E;y++){let M=Array.isArray(S[y])?S[y]:[S[y]];for(let w=0,C=M.length;w<C;w++){let D=M[w],B=Array.isArray(D.value)?D.value:[D.value];for(let O=0,Y=B.length;O<Y;O++){let V=B[O],J=x(V),G=v%T,N=G%J.boundary,H=G+N;v+=N,H!==0&&T-H<J.storage&&(v+=T-H),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}let _=v%T;return _>0&&(v+=T-_),b.__size=v,b.__cache={},this}function x(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Yc=class{constructor(e={}){let{canvas:t=Zf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=yt;let _=0,y=0,E=null,M=-1,w=null,C=new ct,D=new ct,B=null,O=new Ve(0),Y=0,V=t.width,J=t.height,G=1,N=null,H=null,ce=new ct(0,0,V,J),de=new ct(0,0,V,J),se=!1,k=new xr,z=!1,U=!1,ee=new $e,pe=new L,ye=new ct,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ze(){return E===null?G:1}let P=n;function Z(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),P===null){let j="webgl2";if(P=Z(j,R),P===null)throw Z(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ie,ae,ne,ge,fe,Te,ke,We,I,A,X,re,q,K,Ie,Se,Pe,W,$,xe,Ne,De,_e,Fe;function F(){ie=new I1(P),ie.init(),De=new a_(P,ie),ae=new b1(P,ie,e,De),ne=new r_(P,ie),ae.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),ge=new D1(P),fe=new qx,Te=new o_(P,ie,ne,fe,ae,De,ge),ke=new w1(v),We=new C1(v),I=new zm(P),_e=new M1(P,I),A=new P1(P,I,ge,_e),X=new N1(P,A,I,ge),$=new U1(P,ae,Te),Se=new T1(fe),re=new Xx(v,ke,We,ie,ae,_e,Se),q=new u_(v,fe),K=new Zx,Ie=new e_(ie),W=new y1(v,ke,We,ne,X,d,c),Pe=new i_(v,X,ae),Fe=new f_(P,ge,ae,ne),xe=new S1(P,ie,ge),Ne=new L1(P,ie,ge),ge.programs=re.programs,v.capabilities=ae,v.extensions=ie,v.properties=fe,v.renderLists=K,v.shadowMap=Pe,v.state=ne,v.info=ge}F();let Me=new Uh(v,P);this.xr=Me,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(V,J,!1))},this.getSize=function(R){return R.set(V,J)},this.setSize=function(R,j,le=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,J=j,t.width=Math.floor(R*G),t.height=Math.floor(j*G),le===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(R,j,le){V=R,J=j,G=le,t.width=Math.floor(R*le),t.height=Math.floor(j*le),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,j,le,he){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,j,le,he),ne.viewport(C.copy(ce).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,j,le,he){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,j,le,he),ne.scissor(D.copy(de).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){ne.setScissorTest(se=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,le=!0){let he=0;if(R){let te=!1;if(E!==null){let Ce=E.texture.format;te=Ce===dc||Ce===fc||Ce===uc}if(te){let Ce=E.texture.type,ze=Ce===ni||Ce===as||Ce===br||Ce===Tr||Ce===lc||Ce===hc,Q=W.getClearColor(),oe=W.getClearAlpha(),ue=Q.r,we=Q.g,Re=Q.b;ze?(g[0]=ue,g[1]=we,g[2]=Re,g[3]=oe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=ue,x[1]=we,x[2]=Re,x[3]=oe,P.clearBufferiv(P.COLOR,0,x))}else he|=P.COLOR_BUFFER_BIT}j&&(he|=P.DEPTH_BUFFER_BIT),le&&(he|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),W.dispose(),K.dispose(),Ie.dispose(),fe.dispose(),ke.dispose(),We.dispose(),X.dispose(),_e.dispose(),Fe.dispose(),re.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Qt),Me.removeEventListener("sessionend",us),Nn.stop()};function Ee(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=ge.autoReset,j=Pe.enabled,le=Pe.autoUpdate,he=Pe.needsUpdate,te=Pe.type;F(),ge.autoReset=R,Pe.enabled=j,Pe.autoUpdate=le,Pe.needsUpdate=he,Pe.type=te}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let j=R.target;j.removeEventListener("dispose",me),Ue(j)}function Ue(R){Xe(R),fe.remove(R)}function Xe(R){let j=fe.get(R).programs;j!==void 0&&(j.forEach(function(le){re.releaseProgram(le)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,le,he,te,Ce){j===null&&(j=Ae);let ze=te.isMesh&&te.matrixWorld.determinant()<0,Q=el(R,j,le,he,te);ne.setMaterial(he,ze);let oe=le.index,ue=1;if(he.wireframe===!0){if(oe=A.getWireframeAttribute(le),oe===void 0)return;ue=2}let we=le.drawRange,Re=le.attributes.position,He=we.start*ue,Je=(we.start+we.count)*ue;Ce!==null&&(He=Math.max(He,Ce.start*ue),Je=Math.min(Je,(Ce.start+Ce.count)*ue)),oe!==null?(He=Math.max(He,0),Je=Math.min(Je,oe.count)):Re!=null&&(He=Math.max(He,0),Je=Math.min(Je,Re.count));let ft=Je-He;if(ft<0||ft===1/0)return;_e.setup(te,he,Q,le,oe);let it,lt=xe;if(oe!==null&&(it=I.get(oe),lt=Ne,lt.setIndex(it)),te.isMesh)he.wireframe===!0?(ne.setLineWidth(he.wireframeLinewidth*Ze()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(te.isLine){let qe=he.linewidth;qe===void 0&&(qe=1),ne.setLineWidth(qe*Ze()),te.isLineSegments?lt.setMode(P.LINES):te.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else te.isPoints?lt.setMode(P.POINTS):te.isSprite&&lt.setMode(P.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let qe=te._multiDrawStarts,gt=te._multiDrawCounts,rt=te._multiDrawCount,zt=oe?I.get(oe).bytesPerElement:1,Ji=fe.get(he).currentProgram.getUniforms();for(let ln=0;ln<rt;ln++)Ji.setValue(P,"_gl_DrawID",ln),lt.render(qe[ln]/zt,gt[ln])}else if(te.isInstancedMesh)lt.renderInstances(He,ft,te.count);else if(le.isInstancedBufferGeometry){let qe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,gt=Math.min(le.instanceCount,qe);lt.renderInstances(He,ft,gt)}else lt.render(He,ft)};function nt(R,j,le){R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,fs(R,j,le),R.side=jn,R.needsUpdate=!0,fs(R,j,le),R.side=Lt):fs(R,j,le)}this.compile=function(R,j,le=null){le===null&&(le=R),p=Ie.get(le),p.init(j),S.push(p),le.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),R!==le&&R.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();let he=new Set;return R.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){let Q=Ce[ze];nt(Q,le,te),he.add(Q)}else nt(Ce,le,te),he.add(Ce)}),p=S.pop(),he},this.compileAsync=function(R,j,le=null){let he=this.compile(R,j,le);return new Promise(te=>{function Ce(){if(he.forEach(function(ze){fe.get(ze).currentProgram.isReady()&&he.delete(ze)}),he.size===0){te(R);return}setTimeout(Ce,10)}ie.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let st=null;function cn(R){st&&st(R)}function Qt(){Nn.stop()}function us(){Nn.start()}let Nn=new Ed;Nn.setAnimationLoop(cn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(R){st=R,Me.setAnimationLoop(R),R===null?Nn.stop():Nn.start()},Me.addEventListener("sessionstart",Qt),Me.addEventListener("sessionend",us),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(j),j=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,j,E),p=Ie.get(R,S.length),p.init(j),S.push(p),ee.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k.setFromProjectionMatrix(ee,$n,j.reversedDepth),U=this.localClippingEnabled,z=Se.init(this.clippingPlanes,U),m=K.get(R,b.length),m.init(),b.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Ce=v.xr.getDepthSensingMesh();Ce!==null&&ri(Ce,j,-1/0,v.sortObjects)}ri(R,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,H),Oe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Oe&&W.addToRenderList(m,R),this.info.render.frame++,z===!0&&Se.beginShadows();let le=p.state.shadowsArray;Pe.render(le,R,j),z===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=m.opaque,te=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Ce=j.cameras;if(te.length>0)for(let ze=0,Q=Ce.length;ze<Q;ze++){let oe=Ce[ze];zr(he,te,R,oe)}Oe&&W.render(R);for(let ze=0,Q=Ce.length;ze<Q;ze++){let oe=Ce[ze];bi(m,R,oe,oe.viewport)}}else te.length>0&&zr(he,te,R,j),Oe&&W.render(R),bi(m,R,j);E!==null&&y===0&&(Te.updateMultisampleRenderTarget(E),Te.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,j),_e.resetDefaultState(),M=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],z===!0&&Se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ri(R,j,le,he){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){he&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let ze=X.update(R),Q=R.material;Q.visible&&m.push(R,ze,Q,le,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){let ze=X.update(R),Q=R.material;if(he&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ye.copy(ze.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(Q)){let oe=ze.groups;for(let ue=0,we=oe.length;ue<we;ue++){let Re=oe[ue],He=Q[Re.materialIndex];He&&He.visible&&m.push(R,ze,He,le,ye.z,Re)}}else Q.visible&&m.push(R,ze,Q,le,ye.z,null)}}let Ce=R.children;for(let ze=0,Q=Ce.length;ze<Q;ze++)ri(Ce[ze],j,le,he)}function bi(R,j,le,he){let te=R.opaque,Ce=R.transmissive,ze=R.transparent;p.setupLightsView(le),z===!0&&Se.setGlobalState(v.clippingPlanes,le),he&&ne.viewport(C.copy(he)),te.length>0&&Hs(te,j,le),Ce.length>0&&Hs(Ce,j,le),ze.length>0&&Hs(ze,j,le),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function zr(R,j,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new kn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?cs:ni,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[he.id],ze=he.viewport||C;Ce.setSize(ze.z*v.transmissionResolutionScale,ze.w*v.transmissionResolutionScale);let Q=v.getRenderTarget(),oe=v.getActiveCubeFace(),ue=v.getActiveMipmapLevel();v.setRenderTarget(Ce),v.getClearColor(O),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&W.render(le);let we=v.toneMapping;v.toneMapping=Xi;let Re=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),z===!0&&Se.setGlobalState(v.clippingPlanes,he),Hs(R,le,he),Te.updateMultisampleRenderTarget(Ce),Te.updateRenderTargetMipmap(Ce),ie.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Je=0,ft=j.length;Je<ft;Je++){let it=j[Je],lt=it.object,qe=it.geometry,gt=it.material,rt=it.group;if(gt.side===Lt&&lt.layers.test(he.layers)){let zt=gt.side;gt.side=jt,gt.needsUpdate=!0,Zo(lt,le,he,qe,gt,rt),gt.side=zt,gt.needsUpdate=!0,He=!0}}He===!0&&(Te.updateMultisampleRenderTarget(Ce),Te.updateRenderTargetMipmap(Ce))}v.setRenderTarget(Q,oe,ue),v.setClearColor(O,Y),Re!==void 0&&(he.viewport=Re),v.toneMapping=we}function Hs(R,j,le){let he=j.isScene===!0?j.overrideMaterial:null;for(let te=0,Ce=R.length;te<Ce;te++){let ze=R[te],Q=ze.object,oe=ze.geometry,ue=ze.group,we=ze.material;we.allowOverride===!0&&he!==null&&(we=he),Q.layers.test(le.layers)&&Zo(Q,j,le,oe,we,ue)}}function Zo(R,j,le,he,te,Ce){R.onBeforeRender(v,j,le,he,te,Ce),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(v,j,le,he,R,Ce),te.transparent===!0&&te.side===Lt&&te.forceSinglePass===!1?(te.side=jt,te.needsUpdate=!0,v.renderBufferDirect(le,j,he,te,R,Ce),te.side=jn,te.needsUpdate=!0,v.renderBufferDirect(le,j,he,te,R,Ce),te.side=Lt):v.renderBufferDirect(le,j,he,te,R,Ce),R.onAfterRender(v,j,le,he,te,Ce)}function fs(R,j,le){j.isScene!==!0&&(j=Ae);let he=fe.get(R),te=p.state.lights,Ce=p.state.shadowsArray,ze=te.state.version,Q=re.getParameters(R,te.state,Ce,j,le),oe=re.getProgramCacheKey(Q),ue=he.programs;he.environment=R.isMeshStandardMaterial?j.environment:null,he.fog=j.fog,he.envMap=(R.isMeshStandardMaterial?We:ke).get(R.envMap||he.environment),he.envMapRotation=he.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ue===void 0&&(R.addEventListener("dispose",me),ue=new Map,he.programs=ue);let we=ue.get(oe);if(we!==void 0){if(he.currentProgram===we&&he.lightsStateVersion===ze)return Ko(R,Q),we}else Q.uniforms=re.getUniforms(R),R.onBeforeCompile(Q,v),we=re.acquireProgram(Q,oe),ue.set(oe,we),he.uniforms=Q.uniforms;let Re=he.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=Se.uniform),Ko(R,Q),he.needsLights=Gs(R),he.lightsStateVersion=ze,he.needsLights&&(Re.ambientLightColor.value=te.state.ambient,Re.lightProbe.value=te.state.probe,Re.directionalLights.value=te.state.directional,Re.directionalLightShadows.value=te.state.directionalShadow,Re.spotLights.value=te.state.spot,Re.spotLightShadows.value=te.state.spotShadow,Re.rectAreaLights.value=te.state.rectArea,Re.ltc_1.value=te.state.rectAreaLTC1,Re.ltc_2.value=te.state.rectAreaLTC2,Re.pointLights.value=te.state.point,Re.pointLightShadows.value=te.state.pointShadow,Re.hemisphereLights.value=te.state.hemi,Re.directionalShadowMap.value=te.state.directionalShadowMap,Re.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Re.spotShadowMap.value=te.state.spotShadowMap,Re.spotLightMatrix.value=te.state.spotLightMatrix,Re.spotLightMap.value=te.state.spotLightMap,Re.pointShadowMap.value=te.state.pointShadowMap,Re.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=we,he.uniformsList=null,we}function Ki(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=Cr.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Ko(R,j){let le=fe.get(R);le.outputColorSpace=j.outputColorSpace,le.batching=j.batching,le.batchingColor=j.batchingColor,le.instancing=j.instancing,le.instancingColor=j.instancingColor,le.instancingMorph=j.instancingMorph,le.skinning=j.skinning,le.morphTargets=j.morphTargets,le.morphNormals=j.morphNormals,le.morphColors=j.morphColors,le.morphTargetsCount=j.morphTargetsCount,le.numClippingPlanes=j.numClippingPlanes,le.numIntersection=j.numClipIntersection,le.vertexAlphas=j.vertexAlphas,le.vertexTangents=j.vertexTangents,le.toneMapping=j.toneMapping}function el(R,j,le,he,te){j.isScene!==!0&&(j=Ae),Te.resetTextureUnits();let Ce=j.fog,ze=he.isMeshStandardMaterial?j.environment:null,Q=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Jt,oe=(he.isMeshStandardMaterial?We:ke).get(he.envMap||ze),ue=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,we=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Re=!!le.morphAttributes.position,He=!!le.morphAttributes.normal,Je=!!le.morphAttributes.color,ft=Xi;he.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ft=v.toneMapping);let it=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,lt=it!==void 0?it.length:0,qe=fe.get(he),gt=p.state.lights;if(z===!0&&(U===!0||R!==w)){let hn=R===w&&he.id===M;Se.setState(he,R,hn)}let rt=!1;he.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==gt.state.version||qe.outputColorSpace!==Q||te.isBatchedMesh&&qe.batching===!1||!te.isBatchedMesh&&qe.batching===!0||te.isBatchedMesh&&qe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&qe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&qe.instancing===!1||!te.isInstancedMesh&&qe.instancing===!0||te.isSkinnedMesh&&qe.skinning===!1||!te.isSkinnedMesh&&qe.skinning===!0||te.isInstancedMesh&&qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&qe.instancingMorph===!1&&te.morphTexture!==null||qe.envMap!==oe||he.fog===!0&&qe.fog!==Ce||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Se.numPlanes||qe.numIntersection!==Se.numIntersection)||qe.vertexAlphas!==ue||qe.vertexTangents!==we||qe.morphTargets!==Re||qe.morphNormals!==He||qe.morphColors!==Je||qe.toneMapping!==ft||qe.morphTargetsCount!==lt)&&(rt=!0):(rt=!0,qe.__version=he.version);let zt=qe.currentProgram;rt===!0&&(zt=fs(he,j,te));let Ji=!1,ln=!1,gn=!1,xt=zt.getUniforms(),kt=qe.uniforms;if(ne.useProgram(zt.program)&&(Ji=!0,ln=!0,gn=!0),he.id!==M&&(M=he.id,ln=!0),Ji||w!==R){ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(P,"projectionMatrix",R.projectionMatrix),xt.setValue(P,"viewMatrix",R.matrixWorldInverse);let xn=xt.map.cameraPosition;xn!==void 0&&xn.setValue(P,pe.setFromMatrixPosition(R.matrixWorld)),ae.logarithmicDepthBuffer&&xt.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xt.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,ln=!0,gn=!0)}if(te.isSkinnedMesh){xt.setOptional(P,te,"bindMatrix"),xt.setOptional(P,te,"bindMatrixInverse");let hn=te.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),xt.setValue(P,"boneTexture",hn.boneTexture,Te))}te.isBatchedMesh&&(xt.setOptional(P,te,"batchingTexture"),xt.setValue(P,"batchingTexture",te._matricesTexture,Te),xt.setOptional(P,te,"batchingIdTexture"),xt.setValue(P,"batchingIdTexture",te._indirectTexture,Te),xt.setOptional(P,te,"batchingColorTexture"),te._colorsTexture!==null&&xt.setValue(P,"batchingColorTexture",te._colorsTexture,Te));let Fn=le.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&$.update(te,le,zt),(ln||qe.receiveShadow!==te.receiveShadow)&&(qe.receiveShadow=te.receiveShadow,xt.setValue(P,"receiveShadow",te.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(kt.envMap.value=oe,kt.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&j.environment!==null&&(kt.envMapIntensity.value=j.environmentIntensity),ln&&(xt.setValue(P,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&tl(kt,gn),Ce&&he.fog===!0&&q.refreshFogUniforms(kt,Ce),q.refreshMaterialUniforms(kt,he,G,J,p.state.transmissionRenderTarget[R.id]),Cr.upload(P,Ki(qe),kt,Te)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Cr.upload(P,Ki(qe),kt,Te),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xt.setValue(P,"center",te.center),xt.setValue(P,"modelViewMatrix",te.modelViewMatrix),xt.setValue(P,"normalMatrix",te.normalMatrix),xt.setValue(P,"modelMatrix",te.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let hn=he.uniformsGroups;for(let xn=0,sl=hn.length;xn<sl;xn++){let ds=hn[xn];Fe.update(ds,zt),Fe.bind(ds,zt)}}return zt}function tl(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Gs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,j,le){let he=fe.get(R);he.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),fe.get(R.texture).__webglTexture=j,fe.get(R.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){let le=fe.get(R);le.__webglFramebuffer=j,le.__useDefaultFramebuffer=j===void 0};let nl=P.createFramebuffer();this.setRenderTarget=function(R,j=0,le=0){E=R,_=j,y=le;let he=!0,te=null,Ce=!1,ze=!1;if(R){let oe=fe.get(R);if(oe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(P.FRAMEBUFFER,null),he=!1;else if(oe.__webglFramebuffer===void 0)Te.setupRenderTarget(R);else if(oe.__hasExternalTextures)Te.rebindTextures(R,fe.get(R.texture).__webglTexture,fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Re=R.depthTexture;if(oe.__boundDepthTexture!==Re){if(Re!==null&&fe.has(Re)&&(R.width!==Re.image.width||R.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(R)}}let ue=R.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(ze=!0);let we=fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(we[j])?te=we[j][le]:te=we[j],Ce=!0):R.samples>0&&Te.useMultisampledRTT(R)===!1?te=fe.get(R).__webglMultisampledFramebuffer:Array.isArray(we)?te=we[le]:te=we,C.copy(R.viewport),D.copy(R.scissor),B=R.scissorTest}else C.copy(ce).multiplyScalar(G).floor(),D.copy(de).multiplyScalar(G).floor(),B=se;if(le!==0&&(te=nl),ne.bindFramebuffer(P.FRAMEBUFFER,te)&&he&&ne.drawBuffers(R,te),ne.viewport(C),ne.scissor(D),ne.setScissorTest(B),Ce){let oe=fe.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+j,oe.__webglTexture,le)}else if(ze){let oe=j;for(let ue=0;ue<R.textures.length;ue++){let we=fe.get(R.textures[ue]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ue,we.__webglTexture,le,oe)}}else if(R!==null&&le!==0){let oe=fe.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,oe.__webglTexture,le)}M=-1},this.readRenderTargetPixels=function(R,j,le,he,te,Ce,ze,Q=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(oe=oe[ze]),oe){ne.bindFramebuffer(P.FRAMEBUFFER,oe);try{let ue=R.textures[Q],we=ue.format,Re=ue.type;if(!ae.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-he&&le>=0&&le<=R.height-te&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Q),P.readPixels(j,le,he,te,De.convert(we),De.convert(Re),Ce))}finally{let ue=E!==null?fe.get(E).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(R,j,le,he,te,Ce,ze,Q=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(oe=oe[ze]),oe)if(j>=0&&j<=R.width-he&&le>=0&&le<=R.height-te){ne.bindFramebuffer(P.FRAMEBUFFER,oe);let ue=R.textures[Q],we=ue.format,Re=ue.type;if(!ae.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,Ce.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Q),P.readPixels(j,le,he,te,De.convert(we),De.convert(Re),0);let Je=E!==null?fe.get(E).__webglFramebuffer:null;ne.bindFramebuffer(P.FRAMEBUFFER,Je);let ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kf(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ce),P.deleteBuffer(He),P.deleteSync(ft),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,le=0){let he=Math.pow(2,-le),te=Math.floor(R.image.width*he),Ce=Math.floor(R.image.height*he),ze=j!==null?j.x:0,Q=j!==null?j.y:0;Te.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,le,0,0,ze,Q,te,Ce),ne.unbindTexture()};let il=P.createFramebuffer(),Jo=P.createFramebuffer();this.copyTextureToTexture=function(R,j,le=null,he=null,te=0,Ce=null){Ce===null&&(te!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=te,te=0):Ce=0);let ze,Q,oe,ue,we,Re,He,Je,ft,it=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(le!==null)ze=le.max.x-le.min.x,Q=le.max.y-le.min.y,oe=le.isBox3?le.max.z-le.min.z:1,ue=le.min.x,we=le.min.y,Re=le.isBox3?le.min.z:0;else{let Fn=Math.pow(2,-te);ze=Math.floor(it.width*Fn),Q=Math.floor(it.height*Fn),R.isDataArrayTexture?oe=it.depth:R.isData3DTexture?oe=Math.floor(it.depth*Fn):oe=1,ue=0,we=0,Re=0}he!==null?(He=he.x,Je=he.y,ft=he.z):(He=0,Je=0,ft=0);let lt=De.convert(j.format),qe=De.convert(j.type),gt;j.isData3DTexture?(Te.setTexture3D(j,0),gt=P.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Te.setTexture2DArray(j,0),gt=P.TEXTURE_2D_ARRAY):(Te.setTexture2D(j,0),gt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,j.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,j.unpackAlignment);let rt=P.getParameter(P.UNPACK_ROW_LENGTH),zt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ji=P.getParameter(P.UNPACK_SKIP_PIXELS),ln=P.getParameter(P.UNPACK_SKIP_ROWS),gn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,it.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,it.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ue),P.pixelStorei(P.UNPACK_SKIP_ROWS,we),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Re);let xt=R.isDataArrayTexture||R.isData3DTexture,kt=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let Fn=fe.get(R),hn=fe.get(j),xn=fe.get(Fn.__renderTarget),sl=fe.get(hn.__renderTarget);ne.bindFramebuffer(P.READ_FRAMEBUFFER,xn.__webglFramebuffer),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let ds=0;ds<oe;ds++)xt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(R).__webglTexture,te,Re+ds),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,Ce,ft+ds)),P.blitFramebuffer(ue,we,ze,Q,He,Je,ze,Q,P.DEPTH_BUFFER_BIT,P.NEAREST);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(te!==0||R.isRenderTargetTexture||fe.has(R)){let Fn=fe.get(R),hn=fe.get(j);ne.bindFramebuffer(P.READ_FRAMEBUFFER,il),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jo);for(let xn=0;xn<oe;xn++)xt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fn.__webglTexture,te,Re+xn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fn.__webglTexture,te),kt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hn.__webglTexture,Ce,ft+xn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hn.__webglTexture,Ce),te!==0?P.blitFramebuffer(ue,we,ze,Q,He,Je,ze,Q,P.COLOR_BUFFER_BIT,P.NEAREST):kt?P.copyTexSubImage3D(gt,Ce,He,Je,ft+xn,ue,we,ze,Q):P.copyTexSubImage2D(gt,Ce,He,Je,ue,we,ze,Q);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else kt?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(gt,Ce,He,Je,ft,ze,Q,oe,lt,qe,it.data):j.isCompressedArrayTexture?P.compressedTexSubImage3D(gt,Ce,He,Je,ft,ze,Q,oe,lt,it.data):P.texSubImage3D(gt,Ce,He,Je,ft,ze,Q,oe,lt,qe,it):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ce,He,Je,ze,Q,lt,qe,it.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ce,He,Je,it.width,it.height,lt,it.data):P.texSubImage2D(P.TEXTURE_2D,Ce,He,Je,ze,Q,lt,qe,it);P.pixelStorei(P.UNPACK_ROW_LENGTH,rt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,zt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ji),P.pixelStorei(P.UNPACK_SKIP_ROWS,ln),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gn),Ce===0&&j.generateMipmaps&&P.generateMipmap(gt),ne.unbindTexture()},this.initRenderTarget=function(R){fe.get(R).__webglFramebuffer===void 0&&Te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Te.setTextureCube(R,0):R.isData3DTexture?Te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Te.setTexture2DArray(R,0):Te.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){_=0,y=0,E=null,ne.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function _i(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new je,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ld(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Ld(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ld(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new _t(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Fh(s,e){if(e===hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ar||e===Bo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ar)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Kc=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Gi.extractUrlBase(e);o=Gi.resolveURL(l,this.path)}else o=Gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Od){try{o[ut.KHR_BINARY_GLTF]=new su(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new Vh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new ru(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new ou;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new au;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function d_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $t(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mn(h),l.distance=u;break;case"spot":l=new Co(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Vh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return et}extendParams(e,t,n){let i=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(i)}},Hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],Jt),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],Jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},eu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},tu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nu=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},iu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new $e,m=new L,p=new bt,b=new L(1,1,1),S=new Di(g.geometry,g.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),S.setMatrixAt(v,x.compose(m,p,b));for(let v in c)if(v==="_COLOR_0"){let T=c[v];S.instanceColor=new os(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);wt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Od="glTF",ko=12,Dd={JSON:1313821514,BIN:5130562},su=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ko,r=new DataView(e,ko),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Dd.JSON){let l=new Uint8Array(e,ko+o,a);this.content=n.decode(l)}else if(c===Dd.BIN){let l=ko+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=lu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=lu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Pr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Jt,f)})})}},ou=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},au=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Jc=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,b=1-m,S=p-f+u;for(let v=0;v!==a;v++){let T=o[x+v+a],_=o[x+v+c]*h,y=o[g+v+a],E=o[g+v]*h;r[v]=b*T+S*_+m*y+p*E}return r}},p_=new bt,cu=class extends Jc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return p_.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ud={9728:Kt,9729:Ut,9984:ac,9985:Sr,9986:Ds,9987:Cn},Nd={33071:oi,33648:lr,10497:Vt},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:Ss,STEP:Ms},Bh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function zs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function x_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function __(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v_(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=s.indices+":"+zh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+zh(s.targets[n]);return e}function zh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function y_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var M_=new $e,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new d_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Vi(this.options.manager):this.textureLoader=new Io(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return zs(r,a,i),vi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Gi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Oh[i.type],a=Pr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new _t(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Oh[i.type],l=Pr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(b);S||(x=new l(a,p*d,i.count*d/h),S=new Ts(x,d/h),t.cache.add(b,S)),m=new rs(S,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new _t(x,c,g);if(i.sparse!==void 0){let p=Oh.SCALAR,b=Pr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new b(o[1],S,i.sparse.count*p),_=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,E=T.length;y<E;y++){let M=T[y];if(m.setX(M,_[y*c]),c>=2&&m.setY(M,_[y*c+1]),c>=3&&m.setZ(M,_[y*c+2]),c>=4&&m.setW(M,_[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ud[f.magFilter]||Ut,h.minFilter=Ud[f.minFilter]||Cn,h.wrapS=Nd[f.wrapS]||Vt,h.wrapT=Nd[f.wrapT]||Vt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ht(x);m.needsUpdate=!0,f(m)}),t.load(Gi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),vi(u,o),u.userData.mimeType=o.mimeType||y_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new En,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new li,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ct}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Jt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||Bh.OPAQUE;if(h===Bh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Bh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==et&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==et&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==et){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],Jt)}return r.emissiveTexture!==void 0&&o!==et&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&zs(i,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Fd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=v_(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Fd(new je,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?g_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,b=l[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ho(x,b):new Qe(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Fh(p.geometry,Bo):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Fh(p.geometry,Ar));else if(m.mode===Hn.LINES)p=new hi(x,b);else if(m.mode===Hn.LINE_STRIP)p=new Ui(x,b);else if(m.mode===Hn.LINE_LOOP)p=new fo(x,b);else if(m.mode===Hn.POINTS)p=new Nt(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&__(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),m.extensions&&zs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&zs(i,u[0],r),u[0];let f=new Ye;r.extensions&&zs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mt(mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Is(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new uo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let S=0,v=f.length;S<v;S++){let T=f[S],_=d[S],y=g[S],E=x[S],M=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,_,y,E,M);if(w)for(let C=0;C<w.length;C++)p.push(w[C])}let b=new Eo(r,void 0,p);return vi(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,M_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new gr:l.length>1?h=new Ye:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ye;n.name&&(r.name=i.createUniqueName(n.name)),vi(r,n),n.extensions&&zs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof dn||f instanceof Ht)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];hs[r.path]===hs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(hs[r.path]){case hs.weights:l=fi;break;case hs.rotation:l=di;break;case hs.translation:case hs.scale:l=pi;break;default:n.itemSize===1?l=fi:l=pi;break}let h=i.interpolation!==void 0?m_[i.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+hs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof di?cu:Jc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function S_(s,e,t){let n=e.attributes,i=new wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=hu(Pr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=hu(Pr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new _n;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=lu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),vi(s,e),S_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?x_(s,e.targets,t):s})}var Vo=new L;function Gn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Vo.copy(e),Vo[n]=0,Vo.normalize();let l=.5*o/(o+a),h=1-Vo.angleTo(s)/c;return Math.sign(Vo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Lr=class s extends Bt{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[b+0]=Gn(x,l,"z","y",r,n),d[b+1]=1-Gn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-Gn(x,l,"z","y",r,n),d[b+1]=1-Gn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-Gn(x,l,"x","z",r,e),d[b+1]=Gn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-Gn(x,l,"x","z",r,e),d[b+1]=1-Gn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-Gn(x,l,"x","y",r,e),d[b+1]=1-Gn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=Gn(x,l,"x","y",r,e),d[b+1]=1-Gn(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Wn=Math.PI,fu=Wn*2,Zi=(s,e=.35,t=.83,n={})=>new Ct({color:s,roughness:e,metalness:t,...n}),Pn=Zi(14277856,.27),yi=Zi(7831176,.36),Dr=Zi(1514018,.39),Ho=Zi(16759904,.25,.91),b_=new et({color:16744760});function Mn(s,e,t,n=0,i=0,r=0){let o=new Qe(e,t);return o.position.set(n,i,r),s.add(o),o}var Dt=(s,e,t,n,i,r,o,a,c=0)=>Mn(s,c?new Lr(r,o,a,2,c):new Bt(r,o,a),e,t,n,i);function Ur(s,e,t,n,i,r,o,a=32){let c=Mn(s,new At(r,r,o,a),e,t,n,i);return c.rotation.x=Wn/2,c}function ks(s,e,t,n,i=.018,r=8){let o=new L(...t),a=new L(...n),c=a.clone().sub(o),l=Mn(s,new At(i,i,c.length(),r),e);return l.position.copy(o.lerp(a,.5)),l.quaternion.setFromUnitVectors(new L(0,1,0),c.normalize()),l}function Go(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new pn(n);return i.colorSpace=yt,i.anisotropy=4,i}function Bd(s){let e=new Map;s.updateMatrixWorld(),s.traverse(t=>{if(!t.isMesh||t.userData.keep)return;let n=t.material;e.has(n)||e.set(n,[]),e.get(n).push(t)});for(let[t,n]of e){if(n.length<2)continue;let i=n.map(r=>{let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry;return o.applyMatrix4(r.matrixWorld),r.removeFromParent(),o});Mn(s,_i(i),t)}return s}function kd(){let s=Go(1024,512,(e,t,n)=>{let i=e.createLinearGradient(0,0,0,n);for(let[r,o]of[[0,"#adc8fe"],[.19,"#526687"],[.38,"#0a0d16"],[.51,"#010209"],[.52,"#fffbe8"],[.56,"#7d93ab"],[.7,"#16253f"],[1,"#9fc5ed"]])i.addColorStop(r,o);e.fillStyle=i,e.fillRect(0,0,t,n);for(let r of[16,170,445,655,815])e.fillStyle=r===445?"#f1b16b":"#fff",e.fillRect(r,90,54,165),e.fillStyle="#050608",e.fillRect(r+60,40,24,304)});return s.mapping=Mr,s}function Vd(s,e,t){s.userData.loading=!0,new Kc().load("./assets/orbit/"+e+".glb",({scene:n})=>{s.userData.loading=!1,s.add(n),t()},void 0,()=>{s.userData.failed=!0,t()})}function $c(s,e,t){let n=new nn;n.moveTo(-s+t,-e),n.lineTo(s-t,-e),n.absarc(s-t,-e+t,t,-Wn/2,0),n.lineTo(s,e-t),n.absarc(s-t,e-t,t,0,Wn/2),n.lineTo(-s+t,e),n.absarc(-s+t,e-t,t,Wn/2,Wn),n.lineTo(-s,-e+t),n.absarc(-s+t,-e+t,t,Wn,1.5*Wn);let i=new Rs(n),r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)/(2*s)+.5,r.getY(o)/(2*e)+.5);return i}function Hd(s){let e=new Ye;Vd(e,"handset",s);let t=["today","course","what-if"].map(a=>{let c=new Vi().load("./assets/orbit/"+a+".webp",s);return c.colorSpace=yt,c.anisotropy=8,c}),n=new et({map:t[0]});e.userData.display=Mn(e,$c(1.3314,2.8946,.467),n,0,0,.178),Mn(e,$c(.3132,.1214,.1213),new et({color:131587}),0,2.6806,.183),Ur(e,Zi(856356,.17,.45),.198,2.6806,.183,.056,.002);let i=new ht({transparent:!0,depthWrite:!1,uniforms:{focus:{value:new be},amount:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec2 focus;uniform float amount;
      void main(){
        vec2 q=abs(vec2(v.x-.5,((1.-v.y)-focus.x)*2.174))-vec2(.427,focus.y*2.174-.035);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-.035;
        float mask=smoothstep(.0,.033,edge);
        float line=1.-smoothstep(.003,.008,abs(edge));
        gl_FragColor=vec4(mix(vec3(.05,.075,.16),vec3(.294,.23,1.),line),amount*max(.47*mask,line));
      }`}),r=Mn(e,$c(1.3314,2.8946,.467),i,0,0,.181);r.raycast=()=>{};let o=0;return e.userData.screen=(a,c)=>{n.map=t[a],i.uniforms.focus.value.set(...[[.344,.055],[.44,.027],[.391,.075]][a]),o=c?1:0},e.userData.animate=(a,c,l,h,u)=>{let f=i.uniforms.amount;f.value+=(o-f.value)*(u?1:c),r.visible=f.value>.002,e.rotation.set(-.045+.04*f.value,-.26+.2*f.value,-.096+.096*f.value,"ZYX"),e.scale.setScalar(1+f.value*.63),e.position.y=-.93*f.value},e}function Gd(){let s=new Ye,e=new Ye,t=Zi(13156018,.52,.4),n=Zi(3423051,.24,.72),i=Zi(2442896,.14,.64),r=Go(1024,1024,(a,c,l)=>{a.fillStyle="#999ea7",a.fillRect(0,0,c,l);for(let h=0;h<16;h++)for(let u=0;u<16;u++)a.fillStyle=["#6e8cb1","#879fbb","#93a9c3","#7791b5"][(h*u+h+u)%4],a.fillRect(h*64+1,u*64+1,62,62);a.fillStyle="#cad7f833";for(let h=0;h<c;h+=6)a.fillRect(h,0,1,l);a.fillStyle="#bdcdea";for(let h=0;h<c;h+=256)a.fillRect(0,h,c,3)}),o=Zi(16777215,.35,.52,{map:r});Dt(e,n,0,0,0,1.94,3.9,.22,.05),Dt(e,Pn,0,0,-.139,1.87,3.84,.075,.04);for(let a=-8;a<=8;a++)Dt(e,yi,0,a*.21,-.184,1.78,.028,.024),Dt(e,Pn,0,a*.21,-.205,1.74,.012,.018);for(let a of[-1,1]){for(let h of[-1,1]){let u=.455*a,f=1.356*h;Dt(e,Dr,u,f,-.226,.66,.68,.03,.022),Dt(e,yi,u,f,-.246,.609,.62,.018,.018);for(let d=-2;d<=2;d++)Dt(e,n,u,f+d*.098,-.259,.43,.034,.009);for(let d of[-1,1])Ur(e,Ho,u+d*.255,f,-.26,.023,.019,10)}let c=a*.473;for(let h of[-1.16,0,1.16]){Dt(e,Dr,c,h,.13,.88,1.113,.075,.025),Dt(e,t,c,h,.171,.839,1.071,.024,.02);for(let u=0;u<3;u++)Dt(e,Pn,c+.414*a,h+.36*(u-1),.19,.045,.1,.025);for(let u of[-1,1])for(let f of[-1,1])Ur(e,yi,c+u*.386,h+f*.502,.186,.018,.016,8)}Dt(e,yi,a*.97,0,0,.054,3.97,.194,.018);for(let h=-19;h<=19;h++)Ur(e,h%4?Pn:Ho,a*.965,.1*h,.106,.021,.028,8),h%3===0&&Dt(e,Ho,a*1.013,h*.1,0,.05,.112,.07);for(let h of[-1,1]){Dt(e,Pn,0,1.79*h,.142,1.87,.045,.052),ks(e,Pn,[a*.967,h*.19,0],[a*2.02,h*.615,0],.024),ks(e,yi,[a*.99,h*.44,0],[a*2,h*.44,0],.017),ks(e,Ho,[a*1.03,h*.35,.035],[a*2.14,h*.64,.025],.009);for(let u of[1.16*h,1.55*h])ks(e,Pn,[a*.95,u,0],[a*1.45,h*1.35,.16],.03);for(let[u,f,d,g]of[[.166,.255,.07,Dr],[.215,.266,.034,Pn],[.241,.243,.022,yi],[.26,.224,.021,n],[.276,.147,.018,Dr]])Ur(e,g,a*1.45,h*1.35,u,f,d,40)}for(let h=-1;h<=1;h++){let u=h*.62,f=a*1.9;Dt(e,Dr,u,f,.155,.31,.197,.17,.025);for(let[d,g,x]of[[yi,.119,.222],[Pn,.099,.263],[Dr,.079,.286],[i,.061,.31]])Ur(e,d,u,f,x,g,.046,24)}ks(e,yi,[a*.96,0,0],[a*2.15,0,0],.055);for(let h of[1.04,1.24,1.9,2.04])ks(e,Ho,[a*h,0,0],[a*(h+.052),0,0],.087);let l=new Ye;for(let h=0;h<5;h++){let u=a*(.89+h*1.78);Dt(l,o,u,0,0,1.774,1.52,.019);for(let f of[-1,1])Dt(l,yi,u,f*.694,-.018,1.756,.026,.017),Dt(l,Pn,u+f*.825,0,-.017,.028,1.395,.016),Dt(l,n,u+f*.86,f*.55,-.022,.044,.189,.024),ks(l,yi,[u-.81,f*.68,-.017],[u+.81,-f*.68,-.017],.009,5);for(let f of[-1,1])Dt(l,Pn,u,f*.763,0,1.78,.012,.025);Dt(l,n,u-a*.89,0,0,.016,1.54,.034);for(let f of[-1,0,1])Dt(l,Pn,u,f*.38,.012,1.78,.009,.007)}Bd(l),l.position.x=a*2.045,l.rotation.x=.23,s.add(l)}return s.add(Bd(e)),s.userData.animate=(a,c,l)=>{for(let h of s.children.slice(0,2))h.scale.x=.08+.92*(1-(1-l)**3),h.rotation.x=.28+.13*Math.sin(a*.4)+(1-l)*1.18},s}function Wd(s){let e=new Ye;Vd(e,"quad",()=>{e.children.find(l=>l.isGroup)?.scale.setScalar(1/6.15696),e.traverse(l=>{l.isMesh&&(l.receiveShadow=l.castShadow=!0,l.material.name.startsWith("Canopy")&&(l.material.side=Lt),l.material.name==="Bulb"&&l.material.emissive.set(16763768))}),s()});let t=Go(128,128,l=>{let h=l.createRadialGradient(64,64,0,64,64,64);for(let[u,f]of[[0,"#fffde8"],[.17,"#ffb05088"],[1,"#fd8d2200"]])h.addColorStop(u,f);l.fillStyle=h,l.fillRect(0,0,128,128)});for(let l of[-1,1])for(let h of[-1,1]){for(let[f,d]of[[.56,2.23],[2.23,.56]]){let g=new An(new vn({map:t,transparent:!0,depthWrite:!1,blending:Et}));g.position.set(f*l,-1.866,d*h),g.scale.setScalar(.7),e.add(g)}let u=new mn(16759923,1.6,3);u.position.set(.81*l,-1.6,.81*h),e.add(u)}let n=new je;n.setAttribute("position",new Ge(Array.from({length:420},(l,h)=>(Math.random()-.5)*(h%3===1?4.7:6.2)),3));let i=new Nt(n,new En({map:t,size:.094,depthWrite:!1,transparent:!0}));e.add(i);let r;e.userData.bells=l=>{r=l};let o=new An(new vn({map:t,transparent:!0,depthWrite:!1,blending:Et}));o.position.set(.1,2.17,.46),e.add(o);let a=new mn(16758885,0,2.3);a.position.set(.14,2.16,.52),e.add(a);let c=[.16,1.12,2.09,2.93].map(l=>{let h=Mn(e,new Fi(.988,1,128),new et({color:16766625,transparent:!0,depthWrite:!1,side:Lt,blending:Et}),0,2.16,0);return h.rotation.x=Wn*.44,{wave:h,beat:l}});return e.userData.animate=(l,h,u,f,d)=>{i.rotation.y=l*.085,i.position.y=-.4+.26*Math.sin(l*.64);let g=r&&!r.paused?r.currentTime:-1,x=0;for(let{beat:m,wave:p}of c){let b=g-m;if(p.visible=!d&&b>=0&&b<1.18,!p.visible)continue;let S=Math.min(1,b/.055)*Math.exp(-b*3.4);x=Math.max(x,S),p.scale.setScalar(.34+2.6*(1-Math.exp(-1.74*b))),p.material.opacity=.76*(1-b/1.18)**2}o.visible=x>0,o.scale.setScalar(1.24+x*1.8),o.material.opacity=x,a.intensity=2.7*x},e}function Xd(s,e){let t=new Ye,n=new Ye,i=3,r=Wn/180;t.add(n);let o=new ht({uniforms:{night:{value:e}},vertexShader:`varying vec2 v;varying vec3 n,e;
    void main(){v=uv;n=normalMatrix*normal;vec4 point=modelViewMatrix*vec4(position,1.);e=-point.xyz;gl_Position=projectionMatrix*point;}`,fragmentShader:`varying vec2 v;varying vec3 n,e;uniform sampler2D night;
    void main(){
      vec3 N=normalize(n);float edge=1.-max(0.,dot(N,normalize(e)));
      vec3 map=texture2D(night,v).rgb;
      vec2 g=abs(fract(v*vec2(72.,36.)+.5)-.5)/max(fwidth(v)*vec2(72.,36.),vec2(.0001));
      float grid=1.-smoothstep(.0,.8,min(g.x,g.y));
      vec3 c=map*vec3(1.05,1.09,1.37)+vec3(.01,.028,.055)+grid*.052;
      c+=vec3(.15,.49,1.)*pow(edge,2.8)+vec3(.7,.84,1.)*pow(edge,15.);
      gl_FragColor=vec4(c,1.);
    }`});Mn(n,new Gt(i,192,128),o);let a=[[41,-74.06],[33.21,-87.54],[41.05,-73.54],[47.67,-122.12]],c=a.map(([p,b])=>new L().setFromSphericalCoords(i+.005,(90-p)*r,(90+b)*r)),l=new et({color:16776682}),h=c.map(p=>Mn(n,new Gt(.013,18,12),l,...p.toArray())),u=Mn(n,new Gt(.016,16,12),l),f=Mn(n,new Fi(.026,.029,64),new et({color:16764547,side:Lt,transparent:!0})),d=c.slice(1).map((p,b)=>{let S=c[b],v=S.distanceTo(p)*.135,T=new ui(Array.from({length:60},(y,E)=>{let M=E/59;return S.clone().lerp(p,M).setLength(i+.006+v*Math.sin(Wn*M))})),_=Mn(n,new Oi(T,100,.0045,8),b_);return{curve:T,arc:_}}),g=0,x=0,m=[...document.querySelectorAll(".pin")];return t.userData.select=p=>{g=p,x=0,h.forEach((b,S)=>b.visible=S===p||S===p-1),d.forEach(({arc:b},S)=>b.visible=S===p-1),u.visible=!!p,f.position.copy(c[p]),f.quaternion.setFromUnitVectors(new L(0,0,1),c[p].clone().normalize()),s()},n.rotation.set(.55,.08,0),t.userData.animate=(p,b,S,v,T)=>{x+=v;let _=a[Math.max(0,g-1)],y=a[g];n.rotation.x+=(((_[0]+y[0])/2-3)*r-n.rotation.x)*b,n.rotation.y+=((-(_[1]+y[1])/2-90)*r-n.rotation.y)*b;let E=[3.45,4.05,4.05,2.13][g];if(n.scale.setScalar(n.scale.x+(E-n.scale.x)*b),n.position.z=i*(1-n.scale.x),f.scale.setScalar(T?1.4:1+p%1.8),f.material.opacity=T?1:1-p%1.8/1.8,g){let M=T?1:Math.min(1,x/1.55),{curve:w,arc:C}=d[g-1];C.geometry.setDrawRange(0,48*Math.ceil(M*100)),w.getPoint(M,u.position)}},t.userData.project=p=>{let b=n.getWorldPosition(new L);h.forEach((S,v)=>{let T=S.getWorldPosition(new L),_=m[v];_.hidden=!S.visible||T.clone().sub(b).dot(p.position.clone().sub(T))<0,!_.hidden&&(T.project(p),_.style.left=50+T.x*50+"%",_.style.top=50-T.y*50+"%",_.dataset.side=v===g?"end":"start")})},t}var T_="M268 625 Q265 551 301 555 L311 500 338 409 Q344 388 388 362 L431 326 437 324 436 303 452 295 439 274 422 232 421 209 Q410 177 437 128 Q440 118 464 115 L500 104 Q540 103 557 146 L567 174 576 193 585 236 618 217 Q623 173 698 148 Q714 144 727 160 L758 163 769 173 Q806 173 845 201 L857 221 1020 276 1060 755 267 758Z";function qd(s){return s.translate(-512,-74),s.scale(2.015,2.015),new Path2D(T_)}function zd(s,e,t,n,i,r=0){let o=r===2,a=r===3,c=a?"#231815":o?"#104073":"#a7072e",l="#faf4e4",h="#100f1a",u=o?"#0e1a35":"#490a1c",f=(T,_,y,E,M)=>{let w=s.createLinearGradient(T,_,y,E);return M.forEach((C,D)=>w.addColorStop(D/(M.length-1),C)),w},d=f(45,35,858,1390,o?["#a2b7cb","#e8f5ff","#ffffff","#85b4df","#a3e5ff","#ffffff","#7799b7","#ccdfff"]:["#996137","#ffeabb","#fffceb","#d09349","#ffefc6","#fffcf8","#915323","#fff5ce","#c5904e"]),g=f(0,1078,23,1280,["#777883","#f9fdff","#ebe6d8","#998e89","#fff9e6","#b19c80"]);function x(T,_,y,E=1){let M=new Path2D(T);_&&(s.fillStyle=_,s.fill(M)),y&&(s.strokeStyle=y,s.lineWidth=E,s.stroke(M))}let m=(T,_,y,E,M)=>{s.fillStyle=T,s.fillRect(_,y,E,M)};function p(T,_,y,E,M=l,w=0,C,D=0){s.font=E,s.fillStyle=M,s.textAlign="center",s.letterSpacing=w+"px",D&&(s.lineWidth=D,s.strokeStyle=C,s.strokeText(T,_,y)),s.fillText(T,_,y)}let b=T=>"italic 800 "+T+"px Card",S=T=>"800 "+T+"px Archivo";function v(T,_){s.save(),s.translate(T,_),x("M-103 -64 H103 L84 28 0 88 -84 28Z",h,d,8),x("M-90 -52 H90 L74 21 0 74 -74 21Z",c,d,2),s.scale(1.49,1.49),s.translate(-48,-16),x("M13 2h41L22 23h21l-6 7H0L31 9H8zM60 2h36l-5 7H63L49 23h23l4-5H64l5-6h19L75 30H39l13-19Z",l),s.restore()}if(m(h,0,0,e,t),i){let T=s.createRadialGradient(484,500,120,484,500,682);(a?["#fffbd8","#ffdb76","#ca872f","#69340f","#1a0e04"]:o?["#f4faff","#71edff","#2999eb","#215484","#071432"]:["#fff1cc","#f28567","#c10d36","#58061f","#140816"]).forEach((M,w)=>T.addColorStop(w/4,M)),m(T,0,0,e,t),s.save(),s.translate(497,525);for(let M=0;M<120;M++)s.rotate(fu/120),x("M0 0 L-21 -765 9 -642Z",M%4?"#fff9d222":"#33001d70"),x("M0 0 L12 -692 20 -753Z","#fff8dc40");for(let M=0;M<48;M++)s.beginPath(),s.arc(0,0,325+M*6.4,0,fu),s.lineWidth=M%12?1.8:8,s.strokeStyle=M%12?"#ffd69788":d,s.stroke();for(let M=0;M<90;M++)s.rotate(fu/90),x("M0 -470 L10 -516 0 -554 -10 -516Z",M%3?d:h,d,2);s.restore();for(let M=0;M<155;M++){let w=(Math.cos(M*45.1)+1)*512,C=(Math.sin(M*53.2)+1)*524;s.save(),s.translate(w,C);let D=M%11===0?2.5:.4;s.scale(D,D),x("M0 -20 L2 -2 14 0 2 2 0 20 -2 2 -14 0 -2 -2Z",l),s.restore()}for(let M=0;M<2;M++)s.save(),M&&(s.translate(e,0),s.scale(-1,1)),x("M0 0H340L75 284V799L240 1140H0Z",u,d,11),x("M0 0H313L48 274V819L209 1140H0Z",h,d,3),x("M0 0H280L31 264V831L179 1140H0Z",c,d,6),s.restore();p("24",162,237,b(245),h,0,h,29),p("24",162,230,b(245),g,0,d,7),v(862,144),s.save();let y=qd(s);s.lineJoin="round";for(let[M,w]of[[11,h],[7,d],[2,l]])s.lineWidth=M,s.strokeStyle=w,s.stroke(y);s.clip(y),s.filter="contrast(1.1) saturate(1.27) brightness(1.16)",s.drawImage(n,0,0),s.restore();let E=f(0,935,0,t,["#56051b","#170b16","#080711","#480d1a"]);x("M0 835 L244 999 H780 L1024 835 V1424 H0Z",E,d,11),x("M0 860 L239 1013 H785 L1024 860 V1424 H0Z",null,d,3);for(let M=0;M<2;M++){s.save(),M&&(s.translate(e,0),s.scale(-1,1));for(let w=0;w<17;w++)x("M0 "+(885+w*23)+" L"+(255-w*8)+" "+(1042+w*15),null,"#c9915466",2);x("M0 899 L179 1019 0 978Z",c,d,4),x("M0 1011 L144 1064 0 1056Z",d),s.restore()}if(x("M164 1028 L261 945 H763 L860 1028 765 1066 H259Z",c,d,8),p("ZACHARY",518,1034,S(76),l,14),p("GROVES",502,1282,b(282),u,4,h,31),p("GROVES",502,1271,b(282),g,4,d,10),p("GROVES",502,1271,b(282),g,4,h,4),x("M0 1266 L202 1301 H822 L1024 1266 V1424 H0Z",c,d,8),r){p(a?"HAT TRICK   /   GOLD":"BREAKAWAY   /   ICE",515,1372,S(44),d,5);for(let M=0;M<r;M++)s.save(),s.translate(85,432+M*94),x("M0 -42 L11 -13 41 -13 17 6 26 37 0 18 -26 37 -17 6 -41 -13 -11 -13Z",d,h,6),s.restore()}else p("ALABAMA HOCKEY",515,1375,S(51),l,6)}else{m(l,28,28,e-56,t-56),x("M22 22 H1002 V307 L512 352 22 307Z",c,d,8),p("ALABAMA HOCKEY",415,124,S(39),l,7),p("ZACHARY GROVES",417,240,b(110)),p("24",889,218,b(140),d),m(h,55,372,914,523),s.drawImage(n,64,381,896,505),m(c,55,926,914,8);for(let[T,_,y]of[[213,"HEIGHT","5\u20328\u2033"],[512,"WEIGHT","160 LB"],[811,"SEASON","2026\u201327"]])p(_,T,1e3,S(34),c,3),p(y,T,1090,b(87),h);for(let T of[363,662])m("#b89c7c",T,966,3,133);m(h,55,1132,914,3),p("HOMETOWN",512,1194,S(35),c,5),p("WOODCLIFF LAKE, NJ",512,1289,b(95),h),m(c,25,1332,974,70),p("THE UNIVERSITY OF ALABAMA",512,1380,S(31),l,4)}for(let[T,_]of[[40,d],[15,h],[5,d]])s.strokeStyle=_,s.lineWidth=T,s.strokeRect(6,6,e-12,t-12)}function Yd(s){let e=new Ye;Dt(e,Pn,0,0,0,4.39,6.1,.044,.021),e.userData.loading=!0;let t=0,n,i;e.userData.edition=o=>{if(o===t||(t=o,!n))return;let a=n.image.getContext("2d");a.save(),zd(a,1024,1424,r[0],!0,o),a.restore(),n.needsUpdate=!0,i.value=o,s()},e.userData.collect=()=>{if(!n||!t)return;let o=document.createElement("a");o.href=n.image.toDataURL("image/png"),o.download="Groves-24-"+(t===3?"Hat-Trick-Gold":"Breakaway-Ice")+".png",o.click()};let r=["bench","rush"].map(o=>{let a=new Image;return a.src="./assets/orbit/"+o+".webp",a});return Promise.all([document.fonts.load("italic 800 42px Card"),document.fonts.load("800 42px Archivo"),...r.map(o=>o.decode())]).then(()=>{let o=Go(1024,1424,(a,c,l)=>{a.fillStyle="white",a.fillRect(0,0,c,l),a.save();let h=qd(a);a.fillStyle="black",a.fill(h),a.restore(),a.fillStyle="white",a.fill(new Path2D("M0 835 L244 999 H780 L1024 835 V1424 H0Z M164 1028 L261 945 H763 L860 1028 765 1066 H259Z"))});r.forEach((a,c)=>{let l=Go(1024,1424,(f,d,g)=>zd(f,d,g,a,!c,c?0:t)),h=new ht({uniforms:{art:{value:l},plate:{value:o},front:{value:1-c},edition:{value:c?0:t}},vertexShader:"varying vec2 v; varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 n;uniform sampler2D art,plate; uniform float front,edition;
        void main(){
          vec3 c=texture2D(art,v).rgb;
          vec2 uv=v*vec2(1.,1.39);
          vec2 view=n.xy*vec2(1.2,-1.);
          float edge=max(abs(v.x-.5),abs(v.y-.5));
          float area=texture2D(plate,v).r;
          float mask=max(step(.481,edge),mix(0.,area,front));
          vec2 cell=uv*19.;
          vec2 tile=floor(cell);
          float shard=step(fract(cell.x),fract(cell.y));
          float phase=fract(sin(dot(tile,vec2(25.2,91.7))+shard)*1932.);
          float angle=atan(uv.y-.88,uv.x-.48);
          float rays=.5+.5*cos(60.*angle+view.x*18.);
          float a=dot(uv,vec2(.78,.51))+dot(view,vec2(1.46,.82));
          float spectral=31.*a+phase*2.8+rays;
          vec3 rainbow=.5+.5*cos(spectral+vec3(0.,2.09,4.19));
          float shine=pow(max(0.,cos(6.283*a)),20.);
          float flash=pow(max(0.,cos(6.283*(a+phase*.27))),40.);
          float foil=mask*(.12+.62*sqrt(c.r));
          if(edition>1.){
            vec3 tint=edition>2.?vec3(1.,.67,.18):vec3(.32,.79,1.);
            rainbow=mix(tint,vec3(1.),.16+.32*rays);
            foil*=1.15;
          }
          c+=shine*.042+foil*(rainbow*(.21+shine*.78+flash*.75)+flash*.24+rays*.048);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`});c||(n=l,i=h.uniforms.edition);let u=Mn(e,$c(2.19,3.046,.024),h,0,0,c?-.026:.026);u.rotation.y=c?Wn:0}),e.userData.loading=!1,s()}).catch(()=>{e.userData.failed=!0,s()}),e}function Nr(s){if(!s.index){let e=s.attributes.position.count,t=new Array(e);for(let n=0;n<e;n++)t[n]=n;s.setIndex(t)}return s}var Fr=class s extends Qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Mt;let n=this,i=t.color!==void 0?new Ve(t.color):new Ve(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Bn,u=new L,f=new L,d=new L,g=new $e,x=new L(0,0,-1),m=new ct,p=new L,b=new L,S=new ct,v=new $e,T=this.camera,_=new kn(r,o,{samples:l,type:cs}),y=new ht({name:c.name!==void 0?c.name:"unspecified",uniforms:Hc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=_.texture,y.uniforms.color.value=i,y.uniforms.textureMatrix.value=v,this.material=y,this.onBeforeRender=function(E,M,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),b.subVectors(f,x),b.reflect(u).negate(),b.add(f),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(b),T.far=w.far,T.updateMatrixWorld(),T.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(T.projectionMatrix),v.multiply(T.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=T.projectionMatrix;S.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],S.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],S.z=-1,S.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(S)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let B=E.getRenderTarget(),O=E.xr.enabled,Y=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(_),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(M,T),E.xr.enabled=O,E.shadowMap.autoUpdate=Y,E.setRenderTarget(B);let V=w.viewport;V!==void 0&&E.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()}}};Fr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ft=L,Ln=Math.PI,pt=mt.clamp,It=(s,e=.5,t=.12)=>new Ct({color:s,metalness:t,roughness:e}),Wo=s=>new et({color:s});function Zt(s,e,t,n=0,i=0,r=0){let o=new Qe(e,t);return o.position.set(n,i,r),s.add(o),o}function Ke(s,e,t,n,i,r,o,a,c=0){return Zt(s,c?new Lr(r,o,a,2,c):new Bt(r,o,a),e,t,n,i)}function Yt(s,e,t,n){let i=new ui(t.map(r=>new Ft(...r)));return Zt(s,new Oi(i,t.length*4,n,12),e)}function Xo(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new pn(n);return i.colorSpace=yt,i.anisotropy=8,i}var Zd={transparent:!0,blending:Et,depthWrite:!1};function w_(s,e,t,n,i,r,o,a,c){let l=new An(new vn({...Zd,map:e,color:a,opacity:c}));return l.position.set(t,n,i),l.scale.set(r,o,1),s.add(l),l}function A_(s,e,t){let n=Xo(1536,1536,(a,c,l)=>{a.fillStyle="#99aabd",a.fillRect(0,0,c,l);for(let h=0;h<18e3;h++){let u=e()*c,f=e()*l,d=e()*1200+40,g=e()*Ln*2;a.strokeStyle=h%3===0?"#edf3ff":"#305680",a.globalAlpha=.05+e()*.29,a.lineWidth=.2+e()*1.1,a.beginPath(),a.arc(u+Math.cos(g)*d,f+Math.sin(g)*d,d,g+Ln,g+Ln+e()*160/d),a.stroke()}a.globalAlpha=.12;for(let h=0;h<13e3;h++)a.fillStyle=e()>.5?"white":"#49627a",a.fillRect(e()*c,e()*l,e()*3,1)});n.wrapS=n.wrapT=Vt;let i=Fr.ReflectorShader,r={...i,uniforms:{...i.uniforms,scratches:{value:n}},vertexShader:`varying vec2 pos;
`+i.vertexShader.replace("vUv =","pos=position.xy; vUv ="),fragmentShader:`varying vec2 pos;
    uniform sampler2D scratches,tDiffuse;
    varying vec4 vUv;
    void main(){
      vec2 p=pos;
      vec3 ice=texture2D(scratches,p*.29).rgb;
      vec2 uv=vUv.xy/vUv.w+vec2((ice.r-.32)*.014,(ice.g-.4)*.11);
      vec3 ref=texture2D(tDiffuse,uv).rgb*.45;
      ref+=(texture2D(tDiffuse,uv+vec2(0.,.013)).rgb+texture2D(tDiffuse,uv-vec2(0.,.013)).rgb)*.275;
      float d=length(p);
      vec3 col=mix(vec3(.18,.31,.53),vec3(.82,.9,.99),1.-smoothstep(.0,2.6,abs(p.x)));
      float line=abs(p.y);
      float crease=max(d-1.82,abs(p.x)-1.22);
      if(crease<0. && p.y<0.)col*=vec3(.22,.63,.95);
      if(line<.026 || (abs(crease)<.024 && p.y<0.))col=vec3(.61,.02,.068);
      if(abs(p.y+16.14)<.15)col=vec3(.024,.12,.5);
      vec2 spot=vec2(abs(p.x)-6.7,p.y+6.1);
      if(abs(length(spot)-4.55)<.035||length(spot)<.31 ||
         (abs(abs(spot.x)-.8)<.03&&abs(spot.y)<1.) ||
         (abs(abs(spot.y)-.45)<.03&&abs(spot.x)>.8&&abs(spot.x)<2.))col=vec3(.59,.02,.042);
      col*=.44+1.02*ice.r;
      col*=1.-.23*smoothstep(1.,5.4,-p.y);
      col*=1.-.4*smoothstep(.1,2.6,abs(p.x));
      col*=.64+.36*smoothstep(0.,.29,abs(abs(p.x)-.93)+line);
      col*=.9+.1*smoothstep(0.,.32,abs(p.y+.45));
      col=mix(col,ref,clamp(.51+.22*p.y/5.,.26,.62));
      gl_FragColor=vec4(col+vec3(.06,.09,.12)*ice,1.);
      #include <colorspace_fragment>
    }`},o=new Fr(new Pt(32,56),{textureWidth:t?384:640,textureHeight:t?320:448,multisample:0,shader:r});o.rotation.x=-Ln/2,s.add(o)}function E_(s,e,t){let n=new Ye,i=It(3424853,.55,.62),r=It(10031917),o=It(14410223),a=It(14193938),c=Wo(15595775),l=Wo(16390209),h=Xo(2048,256,(T,_,y)=>{T.fillStyle="#b20e30",T.fillRect(0,0,_,y),T.fillStyle="#fcfaf3",T.textAlign="center",T.font="900 194px Archivo, sans-serif",T.fillText("ALABAMA   HOCKEY",_/2,194,_-410);for(let E of[7,242])T.fillRect(0,E,_,7)}),u=new et({map:h}),f=Xo(1024,512,(T,_,y)=>{let E=T.createLinearGradient(0,0,0,y);E.addColorStop(0,"#727e94"),E.addColorStop(.16,"#c2d6ea"),E.addColorStop(.6,"#fff"),E.addColorStop(1,"#8b95a9"),T.fillStyle=E,T.fillRect(0,0,_,y);for(let M=0;M<450;M++)T.globalAlpha=.18*t(),T.fillStyle="#001322",T.save(),T.translate(_*t(),y*Math.pow(t(),.54)),T.rotate(t()-.5),T.fillRect(0,0,t()*52,t()*3.4),T.restore()});o.map=f;let d=new sn({color:10143708,transparent:!0,opacity:.105,roughness:.18,depthWrite:!1}),g=1.6;for(let T=-7;T<=7;T++){let _=T*g;Ke(n,o,_,.51,-3.42,g-.008,1.02,.092),Ke(n,a,_,.072,-3.363,g,.144,.02),Ke(n,r,_,1.055,-3.39,g,.07,.14),Ke(n,d,_,2.215,-3.43,g,2.25,.01),Ke(n,i,_+.8,2.21,-3.41,.037,2.32,.038),Ke(n,i,_,3.35,-3.41,g,.023,.04);for(let y=0;y<3;y++)Ke(n,i,_+.751,.21+.35*y,-3.366,.014,.014,.014)}Ke(n,i,0,.52,-8,33,1.04,4),Ke(n,i,0,4,-14,35,8,1),Ke(n,i,0,4.31,-10,30,.92,.5),Zt(n,new Pt(6,.74),u,0,4.31,-9.35);for(let T of[3.82,4.8])Ke(n,c,0,T,-9.72,30,.03,.05);let x=new Di(new Bt(.396,.36,.15),It(16777215,.88),1200),m=0;for(let T=0;T<20;T++){let _=1.18+T*.285+(T>8?1.05:0),y=-5-T*.55;Ke(n,i,0,_-.31,y,30,.33,.56);for(let E=-30;E<30;E++){if(Math.abs(E)%12===6)continue;let M=new Ve(t()<.7?3212569:264219).multiplyScalar(.28+t()*.57);x.setMatrixAt(m,new $e().makeTranslation(E*.45,_,y)),x.setColorAt(m++,M)}}x.count=m,s.add(x);let p=[];function b(T,_,y,E,M,w,C){let D=new Pt(E,M),B=new Ve(w),O=new _t(new Float32Array(16),4),Y=new _t(new Float32Array(12),3);for(let V=0;V<4;V++)O.setXYZW(V,B.r,B.g,B.b,C),Y.setXYZ(V,T,_,y);D.setAttribute("centerPoint",Y),D.setAttribute("color",O),p.push(D)}for(let T=-4;T<=4;T++){let _=T*2.6;for(let y of[-6.12,-5.2]){let E=y===-6.12?2.79:4.58;Ke(n,i,_,E,y,1.64,.2,.3);for(let M=-4;M<=4;M++)Ke(n,c,_+M*.174,E,y+.16,.146,.108,.06);b(_,E,y+.25,3.9,1.58,11459583,.98),b(_,E,y+.25,6.7,.19,9946623,.7)}for(let y of[3.1,3.42])Ke(n,i,_,y,-9.56,2.6,.047,.06);for(let y=0;y<4;y++)Ke(n,i,_-1+y*.6,3.26,-9.56,.047,.72,.05).rotation.z=y%2?.99:-.99;Math.abs(T)>0&&(Ke(n,r,_,.57,-3.365,1.95,.06,.02),Ke(n,r,_,.46,-3.365,1.66,.026,.02),Ke(n,l,_,1.22,-4.3,1.85,.028,.02))}let S=new et({...Zd,map:e,vertexColors:!0});S.onBeforeCompile=T=>{T.vertexShader=`attribute vec3 centerPoint;
`+T.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=modelViewMatrix*vec4(centerPoint,1.);
      mvPosition.xy+=position.xy;
      gl_Position=projectionMatrix*mvPosition;
    `)},Zt(s,_i(p),S).frustumCulled=!1;for(let T=0;T<6;T++){let _=-11+T*3.8;for(let y of[7.8,8.38])Ke(n,i,0,y,_,29,.07,.077);for(let y=-12;y<12;y+=.8)Ke(n,i,y,8.09,_,.05,1,.05).rotation.z=(Math.round(y/.8)%2?1:-1)*.95;for(let y=-2;y<=2;y++){let E=y*4.7;Ke(n,i,E,7.58,_,2.17,.25,.53),Ke(n,c,E,7.431,_,2.06,.053,.46)}}Ke(n,i,0,9.12,0,40,.4,36);for(let T of[-1,1]){Ke(n,o,T*12,.51,9,.1,1.02,25),Ke(n,r,T*12,1.055,9,.14,.07,25),Ke(n,a,T*11.94,.072,9,.023,.144,25),Ke(n,d,T*12,2.23,9,.01,2.28,25);for(let _=-1;_<13;_++)Ke(n,i,T*12,2.2,_*1.6,.04,2.34,.035)}let v=new Map;n.updateMatrixWorld();for(let T of n.children)v.has(T.material)||v.set(T.material,[]),v.get(T.material).push(T.geometry.applyMatrix4(T.matrixWorld));for(let[T,_]of v)Zt(s,_i(_),T)}function R_(s){let e=It(13305885,.28,.26),t=It(14804971);Yt(s,e,[[-.94,.01,0],[-.94,1.13,0],[-.926,1.19,0],[-.877,1.234,0],[-.82,1.244,0],[.82,1.244,0],[.877,1.234,0],[.926,1.19,0],[.94,1.13,0],[.94,.01,0]],.026),Yt(s,t,[[-.94,.04,0],[-.89,.04,-.55],[-.64,.04,-.91],[0,.04,-1.06],[.64,.04,-.91],[.89,.04,-.55],[.94,.04,0]],.038),Yt(s,e,[[-.94,1.21,0],[-.77,1.21,-.39],[0,1.21,-.51],[.77,1.21,-.39],[.94,1.21,0]],.018),Yt(s,t,[[0,.04,-1.06],[0,.45,-.86],[0,1.21,-.51]],.032);let n=[],i=[],r=86,o=34;for(let l=0;l<=o+12;l++)for(let h=0;h<=r;h++){let u=l*(r+1)+h,f=Math.min(1,l/o),d=(h/r-.5)*Ln,g=Math.sin(d),x=Math.cos(d),m=.936*g*(1+.22*x*x);n.push(m,.04+f*1.17,-Math.pow(Math.max(x,0),.66)*(1.05-f*.54)*(1-Math.max(0,l-o)/12)),l&&i.push(u-r-1,u),h&&i.push(u-1,u)}let a=new je,c=new Ge(n,3);return a.setAttribute("position",c),a.setIndex(i),s.add(new hi(a,new li({color:16383999,transparent:!0,opacity:.75}))),(l,h,u)=>{let f=c.array;for(let d=0;d<n.length;d+=3){let g=Math.hypot(n[d]-l,n[d+1]-h),x=Math.max(0,u-g*.17);f[d+2]=n[d+2]-.28*Math.sin(26*x)*Math.exp(-x*6-g*2.4)*Math.min(1,-4*n[d+2])}c.needsUpdate=!0}}var Kd=new Ct({vertexColors:!0});Kd.onBeforeCompile=s=>{s.vertexShader=`attribute vec2 finish; varying vec2 vFinish;
`+s.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vFinish=finish;`),s.fragmentShader=`varying vec2 vFinish;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vFinish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")};function ii(s){let e=[];for(let t of[...s.children]){if(!t.isMesh)continue;let n=Nr(t.geometry),i=t.material;t.updateMatrix(),n.applyMatrix4(t.matrix);let r=n.attributes.position.count;n.deleteAttribute("uv");let o=new _t(new Float32Array(r*3),3),a=new _t(new Uint8Array(r*2),2,!0);for(let c=0;c<r;c++)o.setXYZ(c,i.color.r,i.color.g,i.color.b),a.setXY(c,i.roughness,i.metalness);n.setAttribute("color",o),n.setAttribute("finish",a),e.push(n),s.remove(t)}Zt(s,_i(e),Kd)}function C_(s){let e=It(1053466,.56,.02),t=It(1251618,.33,.5),n=It(1909552,.9,.05),i=It(16775397),r=new Ye,o=new Ye,a=[[0,-.013],[.036,-.013],[.038,-.0115],[.038,.0115],[.036,.013],[.034,.013],[.033,.011],[0,.011]];Zt(r,new Es(a.map(f=>new be(...f)),80),e);let c=Xo(256,256,(f,d,g)=>{f.strokeStyle="#c3bdac",f.lineWidth=6,f.beginPath(),f.arc(128,128,116,0,2*Ln),f.stroke(),f.fillStyle="#e5e0d9",f.font="italic 900 126px Archivo, sans-serif",f.textAlign="center",f.fillText("ZG",123,172)});Zt(r,new Pt(.063,.063),new et({map:c,transparent:!0}),0,.0115,0).rotation.x=-Ln/2;let l=Ke(o,t,1.186,.652,.071,.033,2.24,.026,.004);l.rotation.z=-.999;let h=new nn;h.moveTo(-.094,.002),h.quadraticCurveTo(-.123,.007,-.118,.042),h.quadraticCurveTo(-.119,.066,-.09,.067),h.lineTo(.19,.06),h.quadraticCurveTo(.232,.058,.266,.081),h.lineTo(.28,.045),h.quadraticCurveTo(.27,.001,.217,.001),h.closePath();let u=Zt(o,new ti(h,{depth:.009,bevelSegments:3,bevelSize:.002,bevelThickness:.002}),t,0,0,.056);u.rotation.y=-.026;for(let f=0;f<24;f++)Ke(o,f%2?n:e,-.08+f*.011,.034,.061+f*28e-5,.0116,.064-f*21e-5,.016,.001).rotation.z=-.105;for(let f=0;f<4;f++){let d=.065+f*.022;Ke(l,f?i:It(14882873),0,d-1.12,0,.034,f?.006:.023,.029,.001)}for(let f of[...l.children])o.attach(f);return ii(o),s.add(r,o),{puck:r,stick:o}}function I_(s,e){let t=new Ye,n=new Ye,i=new Ye;s.add(t),t.add(n),n.add(i);let r=It(16119539,.23,.25),o=It(14673128,.65,.02),a=It(598090,.71,.02),c=It(593435,.55,.13),l=It(163274,.44,.15),h=It(12174541,.23,.83),u=It(198416,.88,.05),f=It(9214383,.72),d=It(15702824,.39,.22),g=new Ft(0,1,0);function x(N,H,ce,de,se,k,z,U){let ee=Zt(N,new Gt(1,24,16),H,ce,de,se);return ee.scale.set(k,z,U),ee}let m=new Ft;function p(N,H,ce){m.subVectors(ce,H),N.position.copy(H),N.quaternion.setFromUnitVectors(g,m.normalize()),N.scale.y=H.distanceTo(ce)}function b(N,H,ce,de=0){let se=[],k=[];for(let ee=0;ee<ce.length;ee++){let[pe,ye,Ae,Oe=0]=ce[ee];for(let Ze=0;Ze<36;Ze++){let P=Ze*2*Ln/36,Z=ee*36+Ze,ie=ee*36+(Ze+1)%36,ae=1+de*Math.sin(P*11+pe*17)*Math.sin(P*4-pe*8);se.push(Math.sin(P)*ye*ae,pe,Oe+Math.cos(P)*Ae*ae),ee&&k.push(Z-36,ie-36,Z,ie-36,ie,Z)}}let U=new je;return U.setAttribute("position",new Ge(se,3)),U.setIndex(k),U.computeVertexNormals(),Zt(N,U,H)}let S=()=>{let N=new Ye;return t.add(N),N};b(n,a,[[-.054,.281,.191],[.09,.244,.187],[.16,.23,.202],[.25,.246,.219],[.37,.298,.215],[.45,.322,.186],[.516,.289,.143],[.554,.126,.125],[.55,.04,.04]],.025),b(n,l,[[-.047,.285,.201],[.006,.272,.202]],.018),b(n,o,[[.009,.272,.203],[.024,.268,.202]],.018),b(n,c,[[.499,.116,.106],[.616,.097,.088]]),Yt(n,o,[[-.147,.533,.116],[0,.433,.202],[.147,.533,.116]],.012);for(let N=0;N<3;N++)Yt(n,o,[[-.034,.438+N*.012,.209],[.034,.445+N*.012,.208]],.003);for(let[N,H,ce]of[[0,o,.123],[.014,l,.091]])Yt(n,H,[[-ce,.296,.21+N],[-.061,.277,.225+N],[0,.177+N,.226+N],[.061,.277,.225+N],[ce,.296,.21+N]],.016);Yt(n,d,[[-.042,.314,.225],[0,.276,.231],[.042,.314,.225]],.011);for(let N of[-1,1])x(n,a,N*.269,.423,0,.122,.127,.17),x(n,a,N*.265,.463,0,.12,.077,.155);ii(n),b(i,r,[[-.108,.056,.085,.028],[-.066,.105,.124,.009],[.048,.121,.137],[.097,.105,.123],[.128,.073,.084],[.145,.003,.003]]),x(i,c,0,-.004,.085,.111,.119,.09),x(i,It(9851187),0,.016,.137,.083,.049,.042);for(let N of[-1,1]){x(i,u,.035*N,.023,.176,.022,.007,.006),Yt(i,l,[[.015*N,.139,-.036],[.049*N,.118,.067],[.091*N,.071,.096],[.113*N,.037,.059]],.012),Yt(i,r,[[.108*N,.038,.077],[.111*N,-.047,.085],[.066*N,-.117,.14],[.025*N,-.137,.158]],.02);for(let H=0;H<3;H++)x(i,c,.113*N,-.006+H*.023,.048,.006,.008,.01);for(let H of[.013,.077])Yt(i,h,[[N*H,.076,.137-H*.41],[N*H,.042,.202-H*.48],[N*H,-.037,.198-H*.42],[N*H*.71,-.121,.172-H*.24]],.004)}for(let N of[.067,.041,-.003,-.034,-.062,-.09]){let H=.112-Math.max(0,-N)*.27,ce=.203-Math.abs(N)*.235;Yt(i,h,[[-H,N,.087],[-H*.65,N,ce-.029],[0,N,ce],[H*.65,N,ce-.029],[H,N,.087]],.0037)}Yt(i,r,[[-.115,.069,.081],[0,.078,.17],[.115,.069,.081]],.015),x(i,a,0,-.127,.14,.064,.044,.045),Yt(i,h,[[-.091,-.081,.12],[0,-.184,.175],[.091,-.081,.12]],.005),i.position.set(0,.666,.035),i.scale.setScalar(1.055),ii(i);function v(N){let H=S(),ce=S(),de=S();Ke(H,c,0,.22,0,.233,.54,.14,.04),Ke(H,o,0,.273,.084,.266,.675,.099,.032),Ke(H,r,0,.318,.131,.227,.558,.026,.012);for(let se of[.16,.188,.216,.39,.52])Ke(H,f,0,se,.146,.205,.004,.003);for(let se of[-1,1])Ke(H,a,.121*se,.278,.139,.015,.612,.016,.006),Yt(H,f,[[se*.104,-.022,.146],[se*.106,.308,.148],[se*.104,.574,.145]],.0024);for(let se=0;se<3;se++){let k=.287+se*.043;Ke(H,se===1?l:a,0,k,.153,.203,.027,.003).rotation.z=.54*N}Ke(H,r,0,.017,.164,.252,.105,.108,.028),Ke(H,a,0,.029,.217,.227,.017,.005),Ke(ce,c,0,.106,.032,.124,.134,.29,.041),Ke(ce,o,0,.039,.027,.065,.056,.29,.015),Ke(ce,h,0,.014,.022,.009,.028,.292,.006);for(let se=0;se<4;se++)Ke(ce,f,0,.144-se*.012,.082+se*.015,.09,.006,.007);return b(de,c,[[-.09,.11,.09],[.02,.16,.18],[.53,.171,.182],[.91,.147,.166],[1.12,.115,.136]],.018),Ke(de,a,N*.133,.563,0,.045,.9,.19,.022),ii(de),ii(ce),ii(H),{side:N,pad:H,skate:ce,pants:de,hip:new Ft,knee:new Ft,ankle:new Ft}}function T(N){let H=S(),ce=S(),de=S();if(b(H,a,[[-.08,.095,.117],[.17,.139,.129],[.63,.118,.115],[1,.113,.106],[1.16,.062,.078]],.022),b(H,l,[[.205,.141,.132],[.264,.137,.131]]),b(H,o,[[.56,.128,.12],[.69,.125,.119]]),b(H,l,[[.71,.124,.12],[.785,.12,.116]]),b(ce,a,[[-.18,.094,.102],[.08,.117,.111],[.73,.101,.092],[1,.099,.089]],.022),b(ce,o,[[.59,.113,.103],[.79,.106,.101]]),b(ce,l,[[.8,.106,.101],[.91,.104,.097]]),N<0){Ke(de,c,0,-.012,0,.151,.152,.172,.051),Ke(de,o,0,.015,.089,.211,.321,.083,.025),Ke(de,a,0,.015,.133,.201,.31,.01,.005),Ke(de,r,0,.015,.14,.179,.292,.01,.005);for(let se=0;se<3;se++)Ke(de,se===1?l:a,0,.058-se*.03,.148,.172,.021,.005).rotation.z=-.42}else{x(de,a,0,0,0,.15,.15,.072),x(de,c,.015,.026,.036,.112,.114,.047);for(let se=0;se<10;se++){let k=-.66+se*.355;Yt(de,o,[[Math.sin(k)*.1,.027+Math.cos(k)*.1,.068],[Math.sin(k)*.145,.027+Math.cos(k)*.15,.081]],.029)}for(let se=0;se<6;se++){let k=-.072+se*.029;Yt(de,f,[[k,-.07,.114],[k*.61,.02,.089],[k,.137,.11]],.004),Yt(de,f,[[-.083,k+.021,.112],[0,k+.021,.09],[.104,k+.021,.114]],.004)}x(de,o,-.081,-.042,.081,.065,.12,.06).rotation.z=.68,Ke(de,r,-.024,-.118,.085,.154,.087,.093,.027),Ke(de,l,-.024,-.11,.135,.141,.019,.006)}return ii(H),ii(ce),ii(de),{side:N,upper:H,fore:ce,glove:de,shoulder:new Ft,elbow:new Ft,hand:new Ft}}let _=[v(-1),v(1)],y=[T(-1),T(1)],E=S(),M=S();Ke(E,c,0,1.38,0,.027,.89,.033),Ke(E,r,0,.52,0,.074,.985,.038),Ke(E,a,0,.41,.022,.072,.502,.01);for(let N=0;N<4;N++)Ke(E,l,0,.32+N*.06,.029,.063,.022,.004).rotation.z=-.33;Ke(M,c,.154,0,0,.371,.083,.041,.017);for(let N=0;N<12;N++)Ke(M,N%2?a:c,.031+N*.024,.001,.022,.021,.078,.005);ii(E),ii(M);let w=Zt(t,new Pt(2.55,1.58),new et({map:e,color:397346,transparent:!0,depthWrite:!1,opacity:.91}));w.rotation.x=-Ln/2,w.position.y=.004;let C,D;function B(N,H,ce,de,se,k,z,U,ee){t.position.set(N,0,H),D=se,C=.701-se*.342+U*.027,n.position.set(ce*.042,C,.005),n.rotation.set(.387+.031*se,de*.14,-ce*.104),i.rotation.set(-.253,de*.24,ce*.058);for(let{side:pe,pad:ye,skate:Ae,pants:Oe,hip:Ze,knee:P,ankle:Z}of _){Ze.set(.125*pe,C,-.012),P.set((.228-.069*se)*pe,.488-.339*se,.194);let ie=(1-se)*ee*pe;Z.set((.417+.204*se+.074*ie)*pe,.121+.022*se,.027+.102*ie),Ae.position.set(Z.x,0,Z.z),Ae.rotation.y=(.39+.28*ie)*pe,Ae.rotation.z=.48*se*pe,p(Oe,Ze,P),ye.position.copy(Z),ye.rotation.z=Math.atan2(Z.x-P.x,P.y-Z.y)}for(let{side:pe,upper:ye,fore:Ae,glove:Oe,shoulder:Ze,elbow:P,hand:Z}of y){let ie=Math.max(0,pe*k);Ze.set(.273*pe+ce*.08,C+.392,.173),Z.set((.447+ie*.316)*pe+ce*.065+pe*U*.028,C+(pe>0?.125:-.033)+ie*z+pe*.02*U,.44),P.lerpVectors(Ze,Z,.48),P.x+=pe*.098*(1-ie),P.y-=.184*(1-ie*.8),P.z-=.085,p(ye,Ze,P),p(Ae,P,Z),Oe.position.copy(Z),Oe.rotation.z=pe>0?-.48+z*ie:-.46,Oe.rotation.y=-.24*pe}M.position.set(-.174+ce*.035,.048,.483),p(E,M.position,y[0].hand)}let O=new Ft,Y=new Ft,V=new Ft;function J(N,H,ce){O.set(N-t.position.x,H,ce-t.position.z);let de=O.x,se=O.z;if(Math.abs(se-.48)<.061&&Math.abs(de-M.position.x-.154)<.22&&H<.11||G(M.position,y[0].hand,.056))return"Stick save";for(let{hand:z,elbow:U,shoulder:ee,side:pe}of y){let ye=de-z.x,Ae=H-z.y,Oe=se-z.z;if(pe>0){if(Math.hypot(ye/.19,(Ae-.022)/.18,(Oe-.048)/.127)<1)return"Glove save"}else{let Ze=pe*.46,P=Math.cos(Ze),Z=Math.sin(Ze);if(Math.abs(ye*P+Ae*Z)<.143&&Math.abs(Ae*P-ye*Z-.015)<.177&&Math.abs(Oe-.076)<.101)return"Blocker save"}if(G(U,z,.13)||G(ee,U,.145))return"Arm save"}let k=n.position.x;if(Math.hypot((de-k)/.169,(H-C-.63)/.17,(se-.323)/.181)<1)return"Mask save";if(H>C-.103&&H<C+.526){let z=H>C+.268?.355:.284;if(Math.hypot((de-k)/z,(se-.055-.36*(H-C))/.242)<1)return"Chest save"}for(let{knee:z,ankle:U,hip:ee,pad:pe}of _){let ye=pe.rotation.z;if(V.copy(U),V.z+=.107,Y.set(U.x-.552*Math.sin(ye),U.y+.552*Math.cos(ye),V.z),G(V,Y,.149)||G(z,ee,.174))return D>.59?"Butterfly save":"Pad save";if(Math.abs(de-U.x)<.09&&Math.abs(se-U.z)<.188&&H<.16)return"Skate save"}return""}function G(N,H,ce){let de=H.x-N.x,se=H.y-N.y,k=H.z-N.z,z=O.x-N.x,U=O.y-N.y,ee=O.z-N.z,pe=pt((z*de+U*se+ee*k)/(de*de+se*se+k*k+1e-6),0,1);return(z-pe*de)**2+(U-pe*se)**2+(ee-pe*k)**2<ce*ce}return{pose:B,stop:J}}function Jd(s,e){let t=new Qn,n=new Mt(27,1,.025,65);t.background=new Ve(462620),t.environment=s,t.environmentIntensity=.42,t.fog=new lo(396577,.031);let i=56,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=Xo(128,128,(Q,oe,ue)=>{let we=Q.createRadialGradient(64,64,0,64,64,64);we.addColorStop(0,"white"),we.addColorStop(.18,"#ffffff9f"),we.addColorStop(.43,"#ffffff37"),we.addColorStop(1,"#ffffff00"),Q.fillStyle=we,Q.fillRect(0,0,oe,ue)}),a=new $t(16186367,2.93);a.position.set(-1,5,2),t.add(a,new Hi(13626879,12897023,.82));let c=new $t(12704767,2.3);c.position.set(2,4,-4),t.add(c),A_(t,r,e),E_(t,o,r);let l=R_(t),{puck:h,stick:u}=C_(t),f=Zt(t,new Pt(.23,.22),new et({map:o,color:396314,transparent:!0,depthWrite:!1}));f.rotation.x=-Ln/2;let d=w_(t,o,0,1.48,-.72,4.3,2.4,16717113,0),g=new mn(16716849,0,4);g.position.set(0,1.42,.21),t.add(g);let x=Zt(t,new At(.06,.065,.144,18),Wo(10357027),0,1.38,-.46);Ke(t,It(1120549),0,1.27,-.46,.17,.072,.18,.014);let m=I_(t,o),p=new je,b=new Ge(new Float32Array(234),3);p.setAttribute("position",b);let S=new Nt(p,new En({size:.014,color:15006207,transparent:!0,depthWrite:!1}));S.frustumCulled=!1,t.add(S);let v=Array.from({length:78},()=>new Ft(r()-.5,r(),r())),T=Array.from({length:10},(Q,oe)=>{let ue=new et({color:1250339,transparent:!0,opacity:.23-oe*.022,depthWrite:!1});return Zt(t,new At(.036,.036,.023,20),ue)}),_=new je,y=new Ge(new Float32Array(v.length*3),3);_.setAttribute("position",y);let E=new Nt(_,new En({size:.013,color:14349311,transparent:!0,depthWrite:!1}));E.frustumCulled=!1,t.add(E);function M(Q,oe){let ue=Math.abs(K);if(E.visible=!oe&&ue>.35&&fe<.36,!E.visible)return;E.material.opacity=pt((ue-.35)*.53,0,.8);let we=Math.sign(K);v.forEach((Re,He)=>{let Je=(Q*3.85+Re.z)%1;y.setXYZ(He,re-we*(.4+Se*.19+Je*(.13+ue*.13))+.18*Re.x*Je,.016+Je*(1-Je)*Re.y*.44,q+.018+Re.x*.38*Je)}),y.needsUpdate=!0}function w(Q){let oe=ne-de;S.visible=!Q&&oe>0&&oe<.38,S.visible&&(S.material.opacity=.92*(1-oe/.38),v.forEach((ue,we)=>b.setXYZ(we,G.x+ue.x*(.17+oe),Math.max(.01,oe*(ue.y*1.95-4.9*oe)),G.z-oe*ue.z*1.36)),b.needsUpdate=!0),T.forEach((ue,we)=>{let Re=oe-(we+1)*.0045;ue.visible=!Q&&ne>=0&&Re>0&&!ge,ue.visible&&(ue.position.copy(G).addScaledVector(N,Re),ue.position.y-=4.905*Re*Re,ue.rotation.copy(h.rotation))})}let C=new Ye;t.add(C);let D=Wo(465191),B=Wo(16762197);for(let Q of[D,B])Q.depthTest=!1,Q.depthWrite=!1,Q.transparent=!0;Zt(C,new Fi(.057,.082,48),D).renderOrder=3,Zt(C,new Fi(.064,.076,48),B).renderOrder=4,Zt(C,new ws(.011,16),B).renderOrder=4;for(let Q=0;Q<4;Q++){let oe=Q*Ln*.5;Ke(C,B,.089*Math.sin(oe),.089*Math.cos(oe),.003,.009,.026,.001).rotation.z=-oe}let O=document.querySelector("#rink-score"),Y=document.querySelector("#rink-feedback"),V=new Set,J=new Ft,G=new Ft,N=new Ft,H=new Ft,ce=6.5,de=.082,se=[{lane:0,depth:1.26,pace:1.92,reflex:.223,push:6.8,shade:0},{lane:-2.55,depth:1.67,pace:2.04,reflex:.227,push:7.2,shade:.071},{lane:2.36,depth:1.12,pace:2.28,reflex:.183,push:8.5,shade:.164}],k=new Ft,z=new Ft,U,ee,pe,ye=mt.lerp,Ae=Q=>Q*Q*(3-2*Q),Oe,Ze,P=!1,Z,ie,ae,ne,ge,fe,Te,ke,We,I,A,X,re,q,K,Ie,Se,Pe,W,$,xe,Ne,De,_e,Fe=document.querySelector("#skip-replay"),F=new Mt(34,1,.025,65),Me=[],Ee=new Array(9),Le=new Array(9),ve=null,me=!1,Ue=0,Xe=1.7;function nt(){if(Fe){let Q=document.activeElement===Fe;Fe.hidden=!0,Q&&P&&document.querySelector("#field")?.focus({preventScroll:!0})}ve&&(Y.textContent=ve.label),ve=null,me=!1,Me.length=0}Fe&&(Fe.hidden=!0,Fe.onclick=()=>{!ve||document.querySelector("#break")?.hidden===!1||nt()});let st;function cn(){let Q=ie+" goal"+(ie===1?"":"s")+" \xB7 "+Z+"/3 \xB7 "+Math.max(0,ae).toFixed(1)+"s";Q===O.textContent&&ge===st||(Q!==O.textContent&&(O.textContent=Q),st=ge,O.dispatchEvent(new CustomEvent("rinkstatus",{detail:{attempt:Z,remaining:Math.max(0,ae),goals:ie,result:ge,windowTime:ce}})))}function Qt(){nt(),ae=ce,ge=null,ne=-1,fe=0,ke=!1,We=null,J.set(0,.61,0),Y.textContent="",U=se[Z-1],I=U.lane,A=21.15,X=0,re=I*.127+U.shade*Ne,K=0,q=U.depth,Ie=Se=Pe=W=0,G.set(I,.014,A-4),l(0,0,0),V.clear(),cn()}function us(Q,oe,ue){Oe=oe,Ze=ue,P=!0,ie=0,Z=1,Ne=0,Te=!1,Ue=0,st=void 0,Qt()}function Nn(){P=!1,ke=!1,V.clear(),nt()}function ri(Q,oe){J.set(pt(Q,-1.26,1.26),pt(oe,.038,1.58),0)}function bi(Q,oe){let ue=new Ft(Q,oe,.5).unproject(n).sub(n.position);ue.multiplyScalar(-n.position.z/ue.z).add(n.position),ri(ue.x,ue.y)}function zr(){if(!P||ge||ne>=0)return;ne=0,ke=!1,We=null,me=!0;let Q=A-(1.18+.188*A);$=.082+.031*Math.hypot(Q,I-J.x,J.y)+.022*J.y,xe=q+.68,pe=pt(55+Q*.7+4*X,48,80),De=pt(-re*J.x*4.5,0,1),N.subVectors(J,G).divideScalar($),N.y+=4.905*$,Ze("shot")}function Hs(Q,oe,ue){!P||ge||ne>=0||!ue&&!ke||(ke=ue,We=[Q,oe],bi(Q,oe),ue||zr())}function Zo(Q,oe){if(P){if(Q===" "||Q==="Space"||Q==="Enter"){!Te&&oe&&zr(),Te=oe;return}oe?(V.add(Q),We=null):V.delete(Q)}}function fs(Q,oe,ue,we){return Number(V.has(oe)||V.has(we))-Number(V.has(Q)||V.has(ue))}function Ki(Q,oe){ge=Q,fe=0,H.copy(h.position),_e=oe==="Glove save",Q==="goal"?(ie++,cn()):nt(),ne>=0&&(Ne=Math.sign(J.x)),Y.textContent=oe,Ze(Q==="save"||Q==="time"?"miss":Q)}function Ko(Q){if(!ge)if(ne<0){ae=Math.max(0,ae-Q);let oe=pt(1-ae/ce,0,1),ue=pt(J.x,-1,1),we=U.lane*(1-Ae(pt(oe/.84,0,1))),Re=(ue*1.31+we-I)*9.84-X*4.23;if(X=pt(X+Q*Re,-2.42,2.42),I+=X*Q,A=21.15-16.14*(1-(1-oe)**1.51),We||ri(J.x+fs("ArrowLeft","ArrowRight","a","d")*Q*2.34,J.y+fs("ArrowDown","ArrowUp","s","w")*Q*1.53),ae<=0){Ki("time","Ran out of ice");return}}else ne+=Q}function el(Q,oe){let ue=pt((A-5)/16,0,1),we=oe?0:Math.sin((ce-ae)*6.7),Re=oe||ne<0?0:Ae(pt(ne/($+.35),0,1)),He=.46+.34*ue+.014*we*we+.07*Re,Je=I+.053*we;if(n.position.set(Je,He,A-Re*(.68+ue*4.2)),n.lookAt(.065*J.x*Re,.63+.038*Re*(J.y-.6),0),oe||n.rotateZ(-.012*X+.006*we),n.fov=2*Math.atan(Q)*180/Ln,n.updateProjectionMatrix(),n.updateMatrixWorld(),ne<0){We&&bi(...We);let ft=new Ft(pt(J.x,-1,1)*.24-.045,-.662,.5).unproject(n).sub(n.position);G.copy(n.position).addScaledVector(ft,(.014-He)/ft.y)}}function tl(Q,oe,ue){let we=pt((A-5)/14,0,1),Re=U.pace;if(ne<0){q=.548+we*(U.depth-.548),W+=(J.x-W)*(1-Math.exp(-Q*4.34));let rt=W*re<0&&re*I>0;Pe=pt((rt?.136:.422)*W+.22*I+U.shade*Ne,-.648,.648),ue||(Pe+=.044*Math.sin(oe*3.3+Z))}let He=U.reflex+(ne<0?0:De*.152),Je=Ae(pt((ne+fe-He)/.19,0,1)),ft=pt((J.x-re)*2,-1,1),it=ye(Pe,pt(J.x*.54,-.57,.57),Je),lt=pt(30*(it-re)-8.65*K,-U.push,U.push);if(K=pt(K+Q*lt,-Re,Re),(!ge||ne>=0&&fe<.34)&&(re=pt(re+Q*K,-.71,.71)),ne>=0){let rt=1-Ae(pt((fe-.74)/.63,0,1));Ie=Je*ft*rt;let zt=ye(pt(1.43-J.y*.92,.32,1),1,pt(fe*3.25,0,1));Se=Je*zt*rt}let qe=pt(J.y-.78+Se*.39-(Ie>0?.12:-.07),-.36,.45),gt=ue?0:Math.sin(oe*7.4)*pt(Math.abs(K),0,1);Ee[0]=re,Ee[1]=q,Ee[2]=pt(K*.83,-1,1),Ee[3]=pt(J.x,-1,1),Ee[4]=Se,Ee[5]=Ie,Ee[6]=qe,Ee[7]=ue?0:Math.sin(oe*3.25),Ee[8]=gt,m.pose(...Ee)}function Gs(Q){h.position.copy(G).addScaledVector(N,Q),h.position.y-=4.905*Q*Q}function nl(Q,oe){let ue=0,we=1,Re=Math.abs(Q)/.936;for(let He=0;He<10;He++){let Je=(ue+we)/2;Je*(1.22-.22*Je*Je)<Re?ue=Je:we=Je}return Math.max(0,(1.05-.54*pt((oe-.04)/1.17,0,1))*Math.pow(1-we*we,.33)-.038)}function il(){let Q=0,oe=1.1/-N.z;for(let ue=0;ue<11;ue++){let we=(Q+oe)/2,Re=H.x+we*N.x,He=H.y+we*(N.y-9.81*$)-4.905*we*we;-we*N.z>=nl(Re,He)||He>1.199||Math.abs(Re)>.907?oe=we:Q=we}ee=Q,z.copy(H).addScaledVector(N,Q),z.y=Math.max(.014,z.y-9.81*$*Q-4.905*Q*Q)}function Jo(Q){let oe=(1-Math.exp(-1.45*Q))/1.45;h.position.copy(H).addScaledVector(k,oe);let ue=Math.max(0,H.y-.014),we=k.y;for(let Re=0;Re<3;Re++){let He=Math.sqrt(we*we+19.62*ue),Je=(we+He)/9.81;if(Q<=Je){h.position.y=.014+ue+Q*(we-4.905*Q);return}Q-=Je,ue=0,we=He*.31}h.position.y=.014}function R(){if(h.visible=!(_e&&ge&&fe>.07),ne<0){h.position.copy(G),h.rotation.set(0,0,0);return}let Q=Math.max(0,ne-de);if(!ge){let ue=Math.max(q-.298,G.z+N.z*Q);for(;xe>=ue&&!ge;){Gs((xe-G.z)/N.z),xe-=.02;let we=m.stop(...h.position);if(we){Ki("save",we);let Re=Math.sign(H.x-re)||1;k.set(Re*(2.36+Math.abs(N.x)*.23),.68+.66*H.y,Math.min(8,-N.z*.25))}}if(!ge&&Q>=$){h.position.copy(J);let we=Math.abs(J.x),Re=J.y,He=Math.abs(Re-1.244)<.041&&we<.99;Math.abs(we-.94)<.064&&Re<1.28||He?(Ki("post",He?"Off the bar":"Off the post"),k.set(He?N.x*.81:Math.sign(H.x)*(we>.94?5.1:-3.3),He?-3.1:.65,-N.z*.36)):we<.876&&Re<1.203?(Ki("goal",Re>.89?"Top shelf!":Re<.29&&Math.abs(J.x-re)<.25?"Five-hole!":De>.52?"Great deke!":"Goal!"),il()):Ki("miss",Re>1.24?"Over the bar":J.x<0?"Wide left":"Wide right")}}let oe=fe;if(!ge)Gs(Q);else if(ge==="goal"){let ue=Math.max(0,oe-ee);oe<ee?Gs($+oe):(h.position.copy(z),h.position.z+=.32*ue-.115*Math.sin(26*ue)*Math.exp(-ue*7),h.position.y-=4.905*ue*ue,h.position.x-=Math.sign(z.x)*Math.min(.13,Math.abs(z.x),ue*.25)),l(z.x,z.y,ue)}else if(ge==="post"||ge==="save")_e||Jo(oe);else if(ge==="miss"){let ue=3.304/-N.z;oe<ue?Gs($+oe):(H.copy(J).addScaledVector(N,ue),H.y=Math.max(.014,H.y-9.81*$*ue-4.905*ue*ue),k.set(N.x*.53,.7,-N.z*.26),Jo(oe-ue))}h.position.y=Math.max(.014,h.position.y),h.rotation.set(.14*Math.sin((ne+oe)*27),pe*(Q+.42*oe),0)}function j(){let Q=pt(ne/de,0,1),oe=pt((ne-de)/.22,0,1);u.position.copy(G),u.position.x+=.163+.012*Number(ke)-Q*.101-oe*.19,u.position.y=.005+oe*.17,u.position.z-=.066-Q*.082+oe*.63,u.rotation.set(-.02-oe*.88,-.42-.17*J.x,-.006+oe*.31-.018*X),u.visible=ne<.305}function le(Q,oe){f.visible=h.visible,f.position.set(h.position.x,.002,h.position.z),f.material.opacity=.88/(1+6*h.position.y);let ue=Q>=0?oe?.45:Math.exp(-1.7*Q)*(.78+.22*Math.cos(20*Q)):0;d.material.opacity=ue,g.intensity=ue*5,x.material.color.set(ue?16775148:10357027)}function he(){if(!me||fe>.4)return;let Q=ge?fe:ne-de-$;if(Q<-.32)return;j();let oe=Me[Me.length-1];oe&&oe.t===Q&&Me.pop(),Me.push({t:Q,playerX:I,playerZ:A,skate:X,keeper:Ee.slice(),disc:[...h.position,h.rotation.x,h.rotation.y,h.rotation.z],blade:[...u.position,u.rotation.x,u.rotation.y,u.rotation.z],stick:u.visible})}function te(){let Q=Me[0],oe=Math.sign(H.x-Q.keeper[0])||Math.sign(Q.playerX)||1,ue=-Math.min(.26,(Q.keeper[1]+.95)/Math.abs(N.z)),we=ee;ve={elapsed:0,label:Y.textContent,start:ue,side:oe,delay:we},Y.textContent="Replay",Fe&&(Fe.hidden=!1),C.visible=S.visible=E.visible=!1,T.forEach(Re=>Re.visible=!1)}function Ce(Q,oe){let ue=pt(ve.elapsed/Xe,0,1),{side:we,start:Re,delay:He}=ve,Je=ue<.6?ye(Re,0,ue/.6):ye(0,He+.201,(ue-.6)/.4),ft=1;for(;ft<Me.length-1&&Me[ft].t<Je;)ft++;let it=Me[ft-1],lt=Me[ft],qe=pt((Je-it.t)/(lt.t-it.t),0,1);for(let gn=0;gn<9;gn++)Le[gn]=ye(it.keeper[gn],lt.keeper[gn],qe);m.pose(...Le);let gt=(gn,xt,kt)=>{gn.position.set(ye(xt[0],kt[0],qe),ye(xt[1],kt[1],qe),ye(xt[2],kt[2],qe)),gn.rotation.set(ye(xt[3],kt[3],qe),ye(xt[4],kt[4],qe),ye(xt[5],kt[5],qe))};gt(h,it.disc,lt.disc),gt(u,it.blade,lt.blade),u.visible=qe<.5?it.stick:lt.stick,l(z.x,z.y,Math.max(0,Je-He)),le(Je,!1);let rt=pt(1.24-oe,0,1),zt=Ae(ue),Ji=.71+H.y*.54+.14*rt,ln=2.45-.32*rt+1.36*zt+.045*it.skate;F.aspect=oe,F.fov=2*Math.atan(Math.max(.317,.363/oe))*180/Ln,F.position.set(we*ln+it.playerX*.056,Ji+.24+.63*zt,3.55-1.37*zt+Math.min(1,it.playerZ/20)*.29),F.lookAt(H.x*.31+Le[0]*.37,.43+.29*H.y,.48+.24*Math.max(0,h.position.z)),F.updateProjectionMatrix(),Q.render(t,F)}function ze(Q,oe,ue,we){if(!P)return;let Re=Q.domElement,He=Re.clientWidth/Re.clientHeight;if(n.aspect=He,we&&me&&nt(),ve){if(ve.elapsed+=ue,ve.elapsed<Xe){Ue+=ue,Ce(Q,He);return}nt()}if(ge&&(fe+=ue,fe>1.46)){if(ge==="goal"&&me&&Me.length>2){Ue+=ue,te(),Ce(Q,He);return}if(Z===3){P=!1,Oe(ie,3);return}Z++,Qt()}oe-=Ue;let Je,ft=Math.max(1,Math.ceil(ue*90)),it=ue/ft;for(let gt=0;gt<ft;gt++)Ko(it),Je=Math.max(.166,.11/He)+Ae(pt((16-A)/11,0,1))*Math.max(.146,.123/He),el(Je,we),tl(it,oe-ue+(gt+1)*it,we),R(),he();w(we),M(oe,we),cn();let lt=ne<0&&!ge,qe=Math.abs(J.x)>=.876||J.y>=1.203;C.position.copy(J),C.visible=lt||(ge==="post"||ge==="miss")&&fe<1.08,B.color.set(qe?16731451:16765549),B.opacity=D.opacity=lt?1:pt((1.08-fe)*4,0,1),C.scale.setScalar(Math.max(.9,A*Je*.25/Math.min(.8,Math.max(.68,He)))),j(),le(ge==="goal"?fe:-1,we),Q.render(t,n)}return{enter:us,draw:ze,pointer:Hs,key:Zo,leave:Nn}}function P_(s){let e=[],t=[498,334,544][s],n=[350,218,196][s],i=Math.min(10/t,6.88/n),r,o,a=f=>(f-t/2)*i,c=f=>(n/2-f)*i;function l(f,d,g=!1){g?(r=new Ni,o.holes.push(r)):(r=o=new nn,e.push(o)),r.moveTo(a(f),c(d))}function h(...f){for(let d=0;d<f.length;d+=2)r.lineTo(a(f[d]),c(f[d+1]))}function u(f,d,g,x,m,p){r.bezierCurveTo(a(f),c(d),a(g),c(x),a(m),c(p))}if(s===0){l(42,0),h(79,0,79,36,110,24,122,59,90,69,110,98,80,118,61,91,42,118,12,98,32,69,0,59,11,24,42,36,42,0),l(14,141),h(97,141,97,299,120,299,120,349,14,349,14,299,37,299,37,190,14,190,14,141),l(277,147),u(263,142,241,139,220,139),u(167,139,141,167,141,201),u(141,249,180,258,206,268),u(226,275,231,280,231,289),u(231,303,217,305,201,302),h(191,300,189,278,143,278,143,339),u(159,346,188,350,207,350),u(258,350,286,325,286,285),u(286,241,253,229,223,218),u(204,211,196,207,196,198),u(196,186,209,183,222,185),h(231,187,234,208,277,208,277,147),l(478,148),u(452,141,433,139,412,139),u(345,139,302,183,302,248),u(302,317,341,350,403,350),u(437,350,460,345,478,338),h(478,230,402,230,402,271,426,275,426,298),u(419,301,413,301,406,301),u(378,301,359,280,359,246),u(359,207,381,188,410,188),h(431,190,434,213,478,213,478,148);let f=new nn;f.absarc(a(505),c(157),15*i,0,Math.PI*2,!1);let d=new Ni;d.absarc(a(505),c(157),11.9*i,0,Math.PI*2,!0),f.holes.push(d),e.push(f),l(500,150),h(506,150),u(512,150,513,156,509,159),h(512,164,508,164,505,159,503,159,503,164,500,164,500,150),l(503,153,!0),h(503,156,506,156),u(509,156,509,153,506,153),h(503,153)}else if(s===1)l(0,218),h(81,0,155,0,236,218,175,218,161,177,75,177,61,218,0,218),l(89,133,!0),h(147,133,118,49,89,133),l(263,0),h(329,0,329,218,263,218,263,0);else{for(let f of[-13,367])l(f,194),h(f,50,f+44,50,f+44,69),u(f+56,53,f+75,46,f+98,46),u(f+139,46,f+164,67,f+164,109),h(f+164,194,f+117,194,f+117,116),u(f+117,94,f+106,85,f+87,85),u(f+66,85,f+47,98,f+47,123),h(f+47,194,f,194);l(259,0),u(304,0,333,21,333,52),u(333,73,324,84,305,92),u(327,98,342,114,342,139),u(342,174,310,196,259,196),u(208,196,176,174,176,139),u(176,114,191,98,213,92),u(194,84,185,73,185,52),u(185,21,214,0,259,0);for(let[f,d,g]of[[54,28,20],[135,34,23]]){let x=new Ni;x.absellipse(a(259),c(f),d*i,g*i,0,Math.PI*2,!0),o.holes.push(x)}}return e}function L_(s,e,t){let n=new ti(s,{curveSegments:22,depth:1.12,bevelEnabled:!0,bevelSegments:5,bevelSize:.022,bevelThickness:.036});n.translate(0,0,-.56);let i=new ht({uniforms:{...t,mode:{value:e}},vertexShader:`
      varying vec3 p,n,eye;
      void main(){
        p=position;
        vec4 q=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-q.xyz;
        gl_Position=projectionMatrix*q;
      }`,fragmentShader:`
      varying vec3 p,n,eye;
      uniform float time,mode,scan;
      float line(float v,float w){
        float aa=max(.0001,fwidth(v));
        return (1.-smoothstep(w-aa*.5,w+aa*.5,abs(fract(v)-.5)))*(1.-smoothstep(.42,1.4,aa));
      }
      void main(){
        float edge=p.x+sin(p.y*2.7+time*.39)*.17+p.z*.28;
        if(edge>scan)discard;
        vec3 N=normalize(n),V=normalize(eye),R=reflect(-V,N);
        float facing=abs(dot(N,V));
        float rim=pow(1.-facing,2.);
        float t=time*.42;
        float studio=p.x*.56-p.y*.31+R.x*2.05+R.y*1.2+.54*sin(t);
        float broad=.49+.45*cos(studio);
        float diffuse=.5+.5*sin(studio*2.51+.25);
        float reflection=pow(max(0.,cos(1.63*studio)),16.);
        float seam=pow(max(0.,cos(studio*3.11-.6)),39.);
        float face=smoothstep(.56,.596,abs(p.z));
        vec3 cyan=vec3(.08,.83,1.);
        vec3 ice=vec3(.66,.89,1.);
        vec3 warm=vec3(1.,.57,.27);
        vec3 paper=mix(vec3(.13,.32,.46),vec3(.77,.93,.99),.13+.72*broad+.15*diffuse);
        float lane=p.y*11.1+mode*.231;
        float grain=fract(sin(dot(gl_FragCoord.xy,vec2(19.24,83.127)))*47329.241);
        float brush=sin(dot(p.xy,vec2(2.,757.71))+2.*grain);
        float filaments=line(lane,.083);
        float glass=line(lane*.25,.039);
        float hue=mode<.5&&p.y>1.?1.:0.;
        if(hue>.5)paper=mix(vec3(.13,.72,.93),ice,broad*.81);
        paper+=reflection*.18+seam*.14;
        paper*=1.-filaments*.27;
        paper+=glass*ice*.09+.041*(grain-.5)+.021*brush;
        float edgePass=pow(max(0.,sin(1.37*studio-.6)),28.);
        paper+=mix(warm,cyan,broad)*.12*edgePass;
        paper+=vec3(.15,.09,.04)*exp(-abs(studio-3.48)*7.);
        float pass=exp(-abs(p.x-6.6*sin(t*.78+p.y*.056))*.69);
        paper+=pass*(.21*ice+filaments*.46*cyan);
        float sideLight=.16+.52*(.5+.5*cos(R.x*17.+R.z*11.+R.y*4.));
        float louver=line(p.z*14.,.095);
        float rail=line(p.z*3.34,.031);
        vec3 shell=mix(vec3(.003,.01,.026),vec3(.13,.36,.49),sideLight);
        shell+=cyan*louver*sideLight*.9+ice*rail*.86;
        shell+=warm*line(p.z*1.63,.021)*smoothstep(.22,.57,sideLight);
        shell+=reflection*ice*.31+seam*cyan*.37;
        vec3 c=mix(shell,paper,face);
        c+=vec3(.53,.86,1.)*rim*.46;
        c+=ice*exp(-abs(abs(p.z)-.56)*135.)*.79;
        c+=vec3(.15,.84,1.)*1.1*exp(-abs(scan-edge)*4.);
        gl_FragColor=vec4(c,1.);
      }`});return new Qe(n,i)}function D_(s,e,t){let n=[];for(let l of s)n.push(l,...l.holes);let i=[],r=[];for(let l of n){let h=Math.ceil(l.getLength()*29),u=l.getSpacedPoints(h);for(let f=0;f<6;f++){let d=.602-f*.24,g=Math.random();for(let x=0;x<=h;x++){let m=u[x];i.push(m.x,m.y,d),r.push(x/h,g,Math.random(),f)}}}let o=new je;o.setAttribute("position",new Ge(i,3)),o.setAttribute("params",new Ge(r,4));let a=new ht({uniforms:{...t,mode:{value:e}},transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
      attribute vec4 params;
      uniform float time,scan,energy,px,mode;
      varying vec3 color;
      varying float alpha;
      void main(){
        vec3 p=position;
        float taper=p.x+sin(p.y*2.7+time*.39)*.17+p.z*.28;
        float distance=taper-scan;
        float flow=smoothstep(-.07,4.6,distance);
        float phase=params.y*6.283+1.51*params.x+mode*3.;
        float t=phase+flow*5.+.91*time+p.x*.4;
        p.x+=flow*(4.2+1.63*sin(phase)+params.z*.73);
        p.y=mix(p.y,2.71*sin(t)+params.y,flow);
        p.z+=flow*(2.42*cos(t)+params.z*.37);
        vec4 q=modelViewMatrix*vec4(p,1.);
        float lead=pow(max(0.,sin(36.*params.x-time*3.1+phase)),14.);
        float hot=exp(-abs(distance)*.35);
        float dotSize=1.26+lead*2.+hot*2.32+flow*params.z*2.5;
        gl_PointSize=clamp(dotSize*px*27./-q.z,.65,12.);
        gl_Position=projectionMatrix*q;
        vec3 blue=mix(vec3(.02,.36,.81),vec3(.25,.96,1.),params.z);
        color=mix(blue,vec3(1.,.46,.16),step(.917,params.y));
        alpha=(.076+lead*.58+hot*.76+flow*.19)*energy;
        alpha*=1.-smoothstep(4.,10.,distance);
      }`,fragmentShader:`
      varying vec3 color;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(color,alpha*exp(-16.*d*d));
      }`}),c=new Nt(o,a);return c.frustumCulled=!1,c}function U_(s,e){let t=[],n=[];for(let a of s){let c=a.getLength();if(c<2)continue;let l=a.getSpacedPoints(17);for(let h=0;h<17;h++){let u=l[h];t.push(u.x,u.y,.612),n.push(h/17+c*.27)}}let i=new je;i.setAttribute("position",new Ge(t,3)),i.setAttribute("phase",new Ge(n,1));let r=new ht({uniforms:e,depthWrite:!1,transparent:!0,blending:Et,vertexShader:`
      uniform float scan,time,px,energy;
      attribute float phase;
      varying float amount;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 N=normalMatrix*vec3(0.,0.,1.);
        float visible=smoothstep(.2,.88,dot(normalize(-eye.xyz),N));
        float dist=abs(scan-position.x);
        float sparkle=pow(max(0.,sin(phase*18.91+time*1.18+N.x*4.)),85.);
        float pass=pow(max(0.,cos(phase*12.75+time*.7)),44.);
        amount=energy*visible*smoothstep(-.2,.06,scan-position.x)*(.76*sparkle+.82*exp(-dist*1.02)*pass);
        gl_PointSize=clamp(px*amount*87.*26./-eye.z,1.,160.);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying float amount;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float flare=exp(-29.*length(q))+.26*exp(-length(q*vec2(6.2,187.)))+.086*exp(-8.*length(q));
        gl_FragColor=vec4(.79,.95,1.,amount*flare);
      }`}),o=new Nt(i,r);return o.renderOrder=2,o}function N_(s,e){let t=new Qe(new Pt(2,2),new ht({uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}",fragmentShader:`
      varying vec2 v;
      uniform vec2 center,scale;
      uniform float time,pulse;
      float grain(vec2 st){return fract(sin(dot(st,vec2(19.126,42.213)))*7812.832);}
      void main(){
        vec2 q=(v-center)*scale;
        float r=length(q*vec2(.75,1.));
        vec3 c=vec3(.005,.019,.041);
        c+=vec3(.013,.054,.107)*exp(-r*.115);
        c+=vec3(.004,.134,.244)*exp(-length(q-vec2(1.8,1.6))*.375);
        c+=vec3(.013,.086,.14)*exp(-.17*abs(q.x+4.)-.8*abs(q.y+1.85));
        c+=vec3(.14,.056,.025)*exp(-.4*length(q-vec2(5.7,-1.73)));
        c+=vec3(.027,.37,.51)*pulse*exp(-.31*r);
        c+=(grain(gl_FragCoord.xy)-.5)*.015;
        gl_FragColor=vec4(c,1.);
      }`}));t.renderOrder=-2,t.frustumCulled=!1,s.add(t);let n=[],i=[];for(let c=0;c<132;c++){let l=c%3,h=Math.random(),u=Math.random();for(let f=0;f<=170;f++){let d=-18+f*.22;f>0&&(n.push(d,0,0),i.push(l,h,u)),f<170&&(n.push(d,0,0),i.push(l,h,u))}}let r=new je;r.setAttribute("position",new Ge(n,3)),r.setAttribute("param",new Ge(i,3));let o=new ht({uniforms:e,transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
      uniform float time,pulse;
      attribute vec3 param;
      varying float phase;
      varying vec3 tint;
      varying float opacity;
      void main(){
        float x=position.x;
        float g=param.x;
        float s=param.y;
        float q=x*.294+g*2.44+.34*sin(time*.48+s*.9)+s*1.88;
        float y=(3.+g*.86)*sin(q)+.37*sin(1.54*q+s)+s*.31;
        float z=-3.8+2.35*cos(q)+param.z*.6;
        y+=.69*(g-1.);
        y+=pulse*sin(2.3*q)*1.22;
        vec4 p=modelViewMatrix*vec4(x,y,z,1.);
        gl_Position=projectionMatrix*p;
        phase=x*.85-time*(1.13+param.z*.66)+s*3.53;
        tint=mix(vec3(.04,.54,.89),vec3(.38,.96,1.),param.z);
        if(g>1.5&&param.z>.75)tint=vec3(1.,.41,.14);
        opacity=(.026+param.z*.048+pulse*.036)*smoothstep(-11.5,-4.2,x);
      }`,fragmentShader:`
      varying float phase;
      varying vec3 tint;
      varying float opacity;
      void main(){
        float glow=pow(max(0.,cos(phase)),41.);
        gl_FragColor=vec4(tint,opacity*(.71+4.46*glow));
      }`}),a=new hi(r,o);return a.frustumCulled=!1,s.add(a),a}function F_(s){let e=[];for(let i=0;i<1450;i++)e.push(Math.random()*19-9,Math.random()*15-7.5,Math.random()*12-8);let t=new je;t.setAttribute("position",new Ge(e,3));let n=new ht({uniforms:s,depthWrite:!1,transparent:!0,blending:Et,vertexShader:`
      varying vec3 hue;
      varying float alpha;
      uniform float time,pulse,px;
      void main(){
        vec3 p=position;
        float seed=fract(p.x*91.3+p.z*15.);
        float a=sin(time*.61+p.y*.9+seed);
        p.y+=a*.42;
        p.x+=.77*sin(time*.52+seed*3.+p.z);
        p.z+=pulse*cos(p.y*5.)*2.;
        float size=(.76+1.2*seed+4.*pow(seed,22.))*px;
        vec4 q=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=max(.8,size*26./-q.z);
        hue=seed>.94?vec3(1.,.53,.27):vec3(.28,.76,1.);
        alpha=(.16+.66*seed)*(.42+.22*a+.34*pulse)*smoothstep(-8.,-5.,p.x);
      }`,fragmentShader:`
      varying vec3 hue;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(hue,alpha*exp(-d*d*13.));
      }`});return new Nt(t,n)}function $d(s,e){let t=new Qn,n=new Mt(30,1,.1,90);t.environment=s,n.position.z=27;let i=new Ye;t.add(i);let r={time:{value:0},pulse:{value:0},px:{value:1},center:{value:new be},scale:{value:new be}},o=N_(t,r),a=F_(r);t.add(a);let c=[0,1,2].map(y=>{let E=new Ye,M=P_(y),w={...r,scan:{value:0},energy:{value:1}},C=y===0?M.slice(0,4):M;return E.add(L_(M,y,w),D_(C,y,w),U_(C,w)),E.scale.z=y===1?1:.77,i.add(E),{group:E,uniforms:w}}),l=0,h=0,u=!0,f=0,d=0,g=0,x=0,m=[0,0,0],p=[0,0,0];function b(){g=x=0,e?.()}function S(){l=0,u=!0,h=0,f=d=0,b(),m.fill(0),p.fill(0),p[0]=.12}function v(y,E){g+=y,x=mt.clamp(x+E,-1.2,1.2),e?.()}function T(y){if(c[y]){if(y===l){b();return}for(let E=0;E<c.length;E++)p[E]=m[E];u=!1,h=0,l=y,b()}}function _(y,E,M,w){let C=y.domElement.clientWidth,D=y.domElement.clientHeight;if(!C||!D)return;let B=C/D<=1.1||C<=830,O=B?.5:.714,Y=B?.616:.49,V=Math.min(C*(B?.89:.48)/10.63,D*(B?.32:.62)/7.22);r.center.value.set(O,1-Y),r.scale.value.set(C/V,D/V),r.time.value=w?1.6:E,r.px.value=y.getPixelRatio()*mt.clamp(V/60,.65,1.55),n.fov=2*Math.atan(D/(54*V))*180/Math.PI,n.setViewOffset(C,D,C*(.5-O),D*(.5-Y),C,D),n.updateProjectionMatrix(),h=w?3:h+M;let J=mt.smoothstep(h,0,u?1.54:1.38),G=w?1:1-Math.exp(-M*11);f+=(g-f)*G,d+=(x-d)*G;let N=w?0:Math.sin(E*.49),H=Math.sin(J*Math.PI);r.pulse.value=H;let ce=u?1-J:H;i.rotation.set(d+.129+N*.057,f-.304+(w?0:.094*Math.sin(.36*E))-.751*ce,.045+N*.015-.063*ce,"YXZ"),i.position.x=-.211,i.position.y=(w?0:.062*Math.cos(.87*E))-.41*ce,i.position.z=-1.74*ce,o.rotation.y=Math.sin(f)*.21,a.rotation.set(d*.25,f*.32,.02*N);for(let de=0;de<c.length;de++){let{group:se,uniforms:k}=c[de],z=de===l?mt.smoothstep(J,u?0:.288,1):mt.smoothstep(J,0,.7);m[de]=mt.lerp(p[de],de===l?1:0,z),se.visible=m[de]>1e-4,k.scan.value=-6.6+13.6*m[de],k.energy.value=mt.smoothstep(m[de],0,.17),se.position.z=(de===l?-.16:.16)*H}y.render(t,n)}return{enter:S,draw:_,move:v,select:T,reset:b}}var{lerp:O_,smoothstep:si}=mt,B_=new bt().setFromAxisAngle(new L(1,0,0),-Math.PI/2),z_=.28,qo=(s,e=.77,t=.32)=>new Ct({color:s,metalness:e,roughness:t}),jd=s=>new et({color:s});function k_(s){s.traverse(e=>{if(!e.isMesh)return;let t=e.material=e.material.clone();t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 slot;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float c=cos(.28),s=sin(.28);
        slot=vec3(c*position.x-s*position.z,position.y-99.,s*position.x+c*position.z);
      `),n.fragmentShader=`varying vec3 slot;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(slot.z>2.5&&abs(slot.x)<2.29&&abs(slot.y)<.642)discard;
      `)}})}function Qd(s){let e=new Map;function t(o,a,c,l,h,u=0,f=0){let d=Nr(o);d.rotateZ(f),d.rotateY(u),d.translate(c,l,h),e.has(a)||e.set(a,[]),e.get(a).push(d)}function n(o,a,c,l,h,u,f,d=0,g=0){t(new Bt(h,u,f),o,a,c,l,d,g)}function i(o,a,c,l,h=1.095){t(new At(a,a,l,70,1,!0,-h/2,h),o,0,c,0)}function r(){for(let[o,a]of e)s.add(new Qe(_i(a),o))}return{box:n,band:i,add:t,finish:r}}function V_(s){let e=new Ye,t=new Ye;s.add(e),e.position.y=1,e.add(t);let{box:n,band:i,add:r,finish:o}=Qd(e),a=qo(11383995,.76,.42),c=qo(15067636,.87,.23),l=qo(1910328,.48,.52),h=qo(395794,.07,.92),u=qo(15180369,.64,.38),f=jd(10672383),d=jd(16754525);n(h,0,0,-.3,4.71,1.55,.14);for(let m of[-1,1]){n(h,2.316*m,0,1.89,.086,1.43,4.14),n(l,m*2.082,-.22,1.89,.13,.36,4.32),n(c,m*2.082,-.075,1.99,.14,.04,4.36),n(u,m*2.14,.28,1.92,.047,.045,4.08),n(h,0,m*.671,1.88,4.63,.068,4.38);let p=new nn;p.moveTo(-2.28,3.64),p.lineTo(2.28,3.64);for(let v=0;v<=48;v++){let T=2.28-v*4.56/48;p.lineTo(T,Math.sqrt(4.51**2-T*T))}p.closePath(),r(new ti(p,{depth:.049,bevelEnabled:!1}).rotateX(Math.PI/2),a,0,m*.628+.0245,0);for(let[v,T,_,y]of[[4.518,.699,.18,l],[4.55,.665,.079,a],[4.563,.81,.032,c],[4.534,.926,.086,a],[4.557,1.007,.023,l],[4.51,1.826,.021,a]])i(y,v,m*T,_);let b=m*.547,S=(v,T,_,y,E,M)=>n(_,v*Math.sin(b),T,v*Math.cos(b),y,E,M,b);S(4.501,0,l,.31,2.04,.157),S(4.589,0,a,.16,1.82,.064);for(let v=0;v<8;v++)S(4.625,-.73+.206*v,v%3===1?u:l,.085,.108,.022),r(new At(.08,.08,.19,12),a,m*1.97,-.21,.49+v*.453,0,Math.PI/2);for(let v=-15;v<=15;v++){let T=v*.0332,_=(y,E,M,w,C,D)=>n(M,y*Math.sin(T),E*m,y*Math.cos(T),w,C,D,T);_(4.557,.921,v%3?l:c,.066,.048,.03),v%5===0&&(_(4.565,.804,l,.32,.154,.05),_(4.596,.804,v%10?d:f,.19,.032,.013),_(4.511,1.36,a,.072,.47,.024),_(4.534,1.51,l,.051,.073,.037))}for(let v=0;v<12;v++)n(v%3?a:u,m*2.25,-.55+.1*v,3.901,.084,.073,.16,.51*m)}for(let m=0;m<4;m++){let p=-Math.PI/2+.23+.63*m,b=Math.cos(p),S=Math.sin(p);for(let v of[-4,2]){for(let[T,_,y]of[[.318,4.562,l],[.297,4.576,a],[.208,4.586,l],[.2,4.592,a]]){let E=new At(T,T,.012,40).rotateX(Math.PI/2);r(E,y,S*_,v,b*_,p)}for(let T=0;T<10;T++){let _=T*Math.PI/5,y=Math.sin(_)*.257;n(T%2?l:c,S*4.589+b*y,v+.257*Math.cos(_),b*4.589-S*y,.028,.028,.022,p)}}}o();let g=Qd(t);g.band(l,4.474,0,1.32);for(let m=0;m<3;m++){let p=(m-1)*.42;g.band(a,4.491,p,.398),g.band(l,4.493,p+.197,.015),g.band(c,4.495,p-.183,.026);for(let b of[-.43,-.399,.399,.43])g.box(l,4.49*Math.sin(b),p,4.49*Math.cos(b),.033,.31,.007,b)}g.finish();let x=new mn(12837119,0,4.6);return x.position.set(-1,.42,3.95),e.add(x),m=>{let p=si(m,1.48,2.36)*(1-si(m,4.08,4.84));t.position.y=1.43*p,t.visible=p<.998,x.intensity=1.71*p*(1-si(m,3.38,4.5))}}function H_(s){let e=new ct(0,0,0,1),t=new L,n=new L,i=new Map;return s.traverse(r=>{if(!r.isMesh)return;if(i.has(r.material)){r.material=i.get(r.material);return}let o=r.material,a=o.clone();i.set(o,a),a.customProgramCacheKey=()=>o.customProgramCacheKey()+"-bay",a.onBeforeCompile=c=>{o.onBeforeCompile(c),c.uniforms.bayPlane={value:e},c.vertexShader=`varying float exposureAtHatch;uniform vec4 bayPlane;
`+c.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          exposureAtHatch=dot(bayPlane,modelMatrix*vec4(transformed,1.));
        `),c.fragmentShader=`varying float exposureAtHatch;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
          float opening=smoothstep(-.47,.46,exposureAtHatch);
          outgoingLight*=mix(vec3(.06,.112,.19),vec3(1.),opening);
          outgoingLight+=vec3(.06,.12,.18)*exp(-abs(exposureAtHatch-.16)*12.);
          #include <opaque_fragment>
        `)},r.material=a}),(r,o)=>{if(o>4.5){e.set(0,0,0,1);return}r.getWorldDirection(t),r.getWorldPosition(n),e.set(t.x,t.y,t.z,-t.dot(n)-4.14)}}function ep(s,e,t){k_(s.userData.hull);let n=new Ye;n.rotation.y=z_,s.add(n);let i=V_(n),r=H_(e),o=new L,a=new L,c=new L,l=new bt,h=new bt,u=new bt,f=new bt,d=new fn(0,0,0,"ZXY");return(g,x,m,p,b)=>{if(r(n,g),g>=8.55)return;i(g);let S=-2.15;if(g<S){e.visible=!1;return}let v=si(g,1.14,5.45),T=si(g,2.12,3.35),_=si(g,4.75,6.68),y=si(g,5.32,8.55),E=Math.max(0,g-2.15),M=1.76+2.82*E+.94*E*E,w=si(g,5.11,8.5),C=.28+.68*v+1.43*w,D=.19+.71*v-.71*w,B=.056+.19*v;n.getWorldPosition(o),n.getWorldQuaternion(l),u.copy(t.quaternion).invert().multiply(l),f.setFromEuler(d.set(D,-C,B)),u.slerp(f,si(g,S,2.05));let O=6.35+x*6.36,Y=si(g,S,2.22)**1.25,V=(1.12+x*.7)*v,J=O*Math.pow(t.position.distanceTo(b)/O,1-Y)+V+_*(4.12+x*1.31);a.copy(b).sub(o).applyQuaternion(h.copy(l).invert()),a.y+=si(g,0,1.8),a.z+=O_(4.3*Y,M,T),t.quaternion.copy(u).invert().premultiply(l),t.position.copy(a).applyQuaternion(l).add(o),t.translateZ(J),e.visible=g>=1.42,c.set(0,1.123,M).sub(a).applyQuaternion(u),c.z-=J,e.position.copy(c).lerp(m,y),e.quaternion.copy(u).multiply(B_).slerp(p,y)}}var tp=Math.PI/180,np=1600,{lerp:on}=mt,Dn=(s,e,t)=>mt.smoothstep(s,e,t),sp=`
  uniform vec3 center;
  uniform vec2 lens,sun;
  uniform float radius,day,settled,portrait,clock,bank;
  uniform sampler2D grain;
  varying vec2 v;
  float noise(vec2 p){
    vec2 f=fract(p);
    return texture2D(grain,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
  }
  float cloud(vec2 p){
    mat2 turn=mat2(1.39,1.48,-1.48,1.39);
    float d=.49*noise(p); p=turn*p;
    d+=.25*noise(p);p=turn*p;
    d+=.13*noise(p);p=turn*p;
    d+=.08*noise(p);p=turn*p;
    return d+.05*noise(p);
  }
  float altitude(vec2 p){
    return acos(clamp(dot(normalize(vec3(p,-1.)),center),-1.,1.))-radius;
  }
  float shade(vec2 uv){
    float rest=mix(smoothstep(.16,.56,uv.x),1.-smoothstep(.60,.83,uv.y),portrait);
    return mix(1.,.27+.73*rest,settled);
  }
  vec3 air(float d,float x){
    float warm=exp(-abs(x-sun.x)*5.)*day*bank;
    vec3 blue=vec3(.12,.49,1.);
    vec3 limb=mix(blue,vec3(1.15,.52,.12),warm);
    return limb*(.69*exp(-d*116.)+.15*exp(-d*22.))+
        vec3(.87,.94,1.)*exp(-d*490.)*.95;
  }
  vec3 flare(vec2 p){
    vec2 h=p-sun;
    float r=length(h);
    vec2 skew=vec2(dot(h,vec2(.932,.362)),dot(h,vec2(-.362,.932)));
    vec3 sunset=vec3(.88,.53,.31)*exp(-r*6.42)+vec3(.62,.36,.12)*exp(-abs(skew.y)*102.-r*4.);
    float spike=pow(max(0.,cos(8.*atan(h.y,h.x)+.17)),18.);
    float glow=.58*exp(-r*13.)+1.34*exp(-r*46.);
    glow+=.41*spike*exp(-r*21.)+.33*exp(-abs(h.y)*480.-abs(h.x)*5.);
    return mix(sunset,day*(vec3(1.,.46,.112)*glow+vec3(1.,.84,.56)*exp(-r*72.)*2.),bank);
  }`,G_=sp+`
  float stars(vec2 p,float sparse){
    vec2 tile=floor(p);
    vec3 rnd=texture2D(grain,(tile+.5)/256.).rgb;
    vec2 d=fract(p)-(.16+.68*rnd.xy);
    float size=.019+.05*rnd.z;
    float width=max(size,.39*fwidth(p.x));
    return smoothstep(sparse,1.,rnd.z)*exp(-dot(d,d)/(width*width))*size/width;
  }
  void main(){
    vec2 p=(2.*v-1.)*lens;
    float d=max(0.,altitude(p));
    vec2 field=p+center.xy*.18+vec2(clock*.00041,0.);
    vec2 belt=vec2(field.x,field.y-.42*field.x+.085);
    float dust=cloud(belt*vec2(6.,11.));
    float galaxy=exp(-6.*abs(belt.y+.19*(dust-.5)))*dust*dust;
    vec3 c=vec3(.009,.016,.035)+vec3(.144,.203,.34)*galaxy;
    c+=vec3(.77,.88,1.)*(stars(field*60.,.78)*.48+stars(field*23.,.916)*.82);
    c+=vec3(1.,.82,.59)*stars(field*36.+22.,.965)*.67;
    c*=mix(.36,1.,bank);
    c+=air(d,p.x)+flare(p);
    float disc=mix(.0218,.0059,bank);
    float disk=1.-smoothstep(disc-.001,disc+.001,length(p-sun));
    c+=day*vec3(2.,1.78,1.45)*disk;
    gl_FragColor=vec4(c*shade(v),1.);
  }`,W_=sp+`
  uniform sampler2D night;
  varying vec3 view;
  void main(){
    vec2 p=view.xy/-view.z;
    vec2 uv=p/lens*.5+.5;
    float depth=max(0.,-altitude(p));
    // One geographic projection for the full arc above the clouds.
    vec2 earth=v;
    vec3 map=texture2D(night,earth).rgb;
    vec3 soft=texture2D(night,earth,2.4).rgb;
    float street=max(0.,map.r-.57*map.b);
    float haze=max(0.,soft.r-.55*soft.b);
    float warm=exp(-abs(p.x-sun.x)*7.4)*day*bank;
    vec3 c=map*vec3(.43,.61,.86)+vec3(.004,.012,.038);
    c+=vec3(1.17,.65,.18)*(street+.45*haze);
    c+=vec3(.66,.74,.8)*smoothstep(.64,1.,street);
    // Broad, wind-sheared decks above the city lights.
    vec2 q=earth*vec2(325.,320.)+vec2(clock*.009,0.);
    q.y+=1.5*noise(q*.26)+.48*sin(q.x*.75);
    float cover=cloud(q);
    float billow=smoothstep(.49,.77,cover)*(.58+.42*noise(q*31.));
    vec3 tint=mix(vec3(.159,.259,.396),vec3(1.,.63,.35),warm*exp(-depth*8.));
    c=mix(c,tint,billow*.71);
    c+=vec3(.026,.119,.276)*exp(-depth*9.);
    float sunlight=exp(-2.14*distance(p,sun));
    vec3 launch=map*.67+vec3(.008,.034,.094)+vec3(.21,.27,.34)*sunlight;
    launch+=vec3(.69,.39,.126)*smoothstep(.21,.87,map.r)*(1.-billow*.72);
    vec3 layer=mix(vec3(.052,.13,.24),vec3(1.,.73,.54),sunlight)+.12;
    c=mix(mix(launch,layer,billow),c,bank);
    c+=air(depth,p.x)+flare(p)*(.68*bank);
    c+=vec3(.91,.43,.13)*warm*exp(-depth*13.)*(.28+billow);
    gl_FragColor=vec4(c*shade(uv),1.);
  }`;function X_(){let s=952,e=new Uint8Array(256*256*4);for(let n=0;n<e.length;n++)s=Math.imul(s,1664525)+1013904223>>>0,e[n]=s>>>24;let t=new ei(e,256,256);return t.wrapS=t.wrapT=Vt,t.magFilter=t.minFilter=Ut,t.needsUpdate=!0,t}function q_(s){let e=s.children.slice(0,2),t=1.78,n=e.map(i=>{let r=Math.sign(i.position.x),o=Array.from({length:5},()=>new Ye);for(let a of[...i.children]){let c=a.geometry;for(let l=0;l<5;l++){let h=new je;for(let[u,f]of Object.entries(c.attributes)){let d=f.array.length/5;h.setAttribute(u,new _t(f.array.slice(l*d,(l+1)*d),f.itemSize))}h.translate(-r*l*t,0,0),o[l].add(new Qe(h,a.material))}i.remove(a),c.dispose()}return i.add(...o),{sections:o,side:r,wing:i}});return(i,r)=>{for(let{sections:o,side:a,wing:c}of n){let l=a<0?.045:0,h=Dn(i-l,.01,.94),u=Dn(i-l,.94,2.88);c.position.z=-.272*(1-h),c.rotation.x=(.28+.13*Math.sin(2.88+r*.4))*u;let f=0,d=0;o.forEach((g,x)=>{let m=(x%2?-1:1)*(Math.PI/2-.037),p=((1-h)*Math.PI/2+m)*(1-Dn(i-l,.94+x*.072,2.59+x*.072));g.position.set(f,0,d),g.rotation.y=a*p,f+=a*t*Math.cos(p),d-=t*Math.sin(p)})}}}var ip=8.6-3.2;function rp(s,e,t){let n=new Ye;s.add(n);let i=matchMedia("(max-aspect-ratio:11/10),(max-width:830px)"),r=new L,o=new be,a=new be,c={bank:{value:0},center:{value:r},lens:{value:o},sun:{value:a},radius:{value:0},day:{value:0},settled:{value:0},portrait:{value:0},clock:{value:0},grain:{value:X_()},night:{value:t}},l=new Qe(new Pt(2,2),new ht({vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:G_,uniforms:c,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=101;let h=new Ye,u=new Qe(new Gt(np,192,120),new ht({vertexShader:`
      varying vec2 v; varying vec3 view;
      void main(){
        v=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        view=p.xyz;
        gl_Position=projectionMatrix*p;
        gl_Position.z=.99996*gl_Position.w;
      }`,fragmentShader:W_,uniforms:c}));u.renderOrder=100,h.add(u);let f=Gd(),d=q_(f);f.traverse(O=>{if(!O.isMesh||!O.material.map)return;let Y=O.material=O.material.clone();Y.color.set(6856149),Y.metalness=.65,Y.roughness=.24,Y.onBeforeCompile=V=>{V.uniforms.dawn=c.day,V.fragmentShader=`uniform float dawn;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        float band=dot(reflected,normalize(vec3(.97,-.16,.045)));
        float amber=exp(-abs(band-.661)*27.);
        float ice=exp(-abs(band-.323)*12.);
        outgoingLight+=diffuseColor.rgb*ice*1.45;
        outgoingLight+=vec3(1.,.49,.095)*amber*dawn*.64;
        #include <opaque_fragment>
      `)}});let g=new $t(16765843,0),x=new $t(16754249,0),m=new $t(9684991,0);g.position.set(4,-1,3),x.position.set(2,-3,-3),m.position.set(-3,4,3);for(let O of[g,x,m])O.target=s;n.add(l,h,f,g,x,m);let p=new L,b=new bt,S=new fn(0,0,0,"ZYX"),v=1,T=new bt,_=new bt,y=new L,E=new L;function M(){T.identity(),v=1,e?.()}function w(O){v=O,e?.()}function C(O,Y,V=0){let J=Math.hypot(O,Y,V);J<1e-8||(y.set(Y,O,V).multiplyScalar(1/J),T.premultiply(_.setFromAxisAngle(y,J)).normalize(),e?.())}function D(O,Y,V,J,G,N){let H=G||N?-.94:-.12,ce=.955,de=G?.92:N?.31:.81,se=G?-.77:-.84;for(let k of[-1,1])for(let z of[-1,1])for(let U of[-1,1]){E.set(k*10.96,z*.8,U*.38).multiplyScalar(V).applyQuaternion(b);let ee=E.x/o.x,pe=E.y/o.y;J=Math.max(J,(ee+ce*E.z)/(ce-O),(-ee-H*E.z)/(O-H),(pe+de*E.z)/(de-Y),(-pe-se*E.z)/(Y-se))}return J}function B(O){if(n.visible=O>=5.04,!n.visible)return;let Y=s.aspect,V=i.matches,J=O-11.6,G=Dn(O,5.04,12.55),N=Math.max(0,J-ip),H=Dn(J,1.96,8.28),ce=Math.max(0,J-8.6);s.fov=on(s.fov,44,H);let de=Math.tan(s.fov*.5*tp);o.set(de*Y,de);let se=on(on(1.075,1.225,G),1.77,H),k=Math.asin(1/se),z=on(on(.046,.28,G),V?.22:.169,H),U=k+on(on(-.193,.034,G),V?.174:.123,H);r.set(Math.sin(U)*Math.sin(z),-Math.sin(U)*Math.cos(z),-Math.cos(U));let ee=on(.275,V?.216:.19,H),pe=on(on(-94,-80,G),-104.7,H)+Math.sin(ce*.073)*2.9;h.position.copy(r).multiplyScalar(se*np),h.rotation.set(ee-U,-(pe+90)*tp,z,"ZXY");let ye=.47*Math.min(Y,1.32)-.74*G,Ae=on(on(ye,ye*.932-.0723,G)*.933,Math.min(.55,o.x*(V?.47:.638)),H),Oe=1-1/(se*se),Ze=r.x*Ae-r.z,P=r.y*r.y-Oe,Z=2*r.y*Ze,ie=Ze*Ze-Oe*(1+Ae*Ae),ae=(-Z-Math.sqrt(Math.max(0,Z*Z-4*P*ie)))/(2*P),ne=Dn(N,1.27,2.83);a.set(Ae,on(on(.31,(ye*.362+.1865)*.933,G),ae+on(-.022,.012,ne),Dn(J,.32,5.76)));let ge=1-.84*Dn(J,1.69,5.89)+.84*ne;c.radius.value=k,c.day.value=ge,c.bank.value=Dn(J,0,4.67),c.clock.value=J,c.portrait.value=V?1:0,c.settled.value=Dn(N,1.96,2.93);let fe=Dn(N,0,8.6-ip),Te=document.body.classList.contains("detail"),ke=Te?.88:V?Math.min(1.04,.81/Y):Math.min(.568,1/Y),We=.83,I=Te?0:(V?.003:.438)*fe+Math.sin(ce*.24)*.015,A=Te?.065:(V?-.22:.205)*fe+Math.sin(ce*.35)*.017;S.set(-.55,.382,(V?Math.min(.68,.325/Y):.436)+.028*Math.sin(ce*.26),"ZYX"),b.setFromEuler(S).premultiply(T);let X=We*10.95/(ke*o.x),re=fe>.01?D(I,A,We,X,Te,V):X,q=on(X,re,Dn(N,1.25,3.08))/v;f.scale.setScalar(We),p.set(I*o.x*q,A*o.y*q,-q),d(N,ce),J>=8.55&&(f.visible=!0,f.position.copy(p),f.quaternion.copy(b));let K=Dn(J,0,1.97);g.intensity=(.74+2.01*ne)*K,x.intensity=ge*7.2*K,m.intensity=1.5*K}return{update:B,craft:f,orbitPosition:p,orbitRotation:b,move:C,reset:M,zoom:w}}function Qc(s){let e=new Map;s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert();s.traverse(n=>{if(!n.isMesh)return;let i=Nr(n.geometry);i.applyMatrix4(new $e().multiplyMatrices(t,n.matrixWorld)),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}),s.clear(),e.forEach((n,i)=>s.add(new Qe(_i(n),i)))}var jc;function ap(s){if(!jc){let e=document.createElement("canvas");e.width=512,e.height=2048;let t=e.getContext("2d");for(let n=0;n<e.height;n++){let i=160+Math.random()*18+Math.sin(n*.085)*10+Math.sin(.45*Math.floor(n/72))*19;t.fillStyle="rgb("+i+","+i+","+i+")",t.fillRect(0,n,e.width,1)}for(let n=0;n<9200;n++)t.fillStyle=n%2?"#0000000f":"#ffffff19",t.fillRect(Math.random()*512,Math.random()*2048,Math.random()*45,1);jc=new pn(e),jc.anisotropy=4}s.roughnessMap=s.bumpMap=jc,s.roughness=.39,s.bumpScale=.034}var Vs=Math.PI*2,Si=(s,e=.78,t=.31)=>new Ct({color:s,metalness:e,roughness:t});function qn(s,e,t,n,i,r){let o=new Qe(e,t);return o.position.set(n,i,r),s.add(o),o}function op(s=!1){let e=new Uint8Array(16384);for(let r=0;r<e.length;r++)e[r]=Math.random()*256;let t=new ei(e,128,128,ls);t.magFilter=t.minFilter=Ut,t.wrapS=t.wrapT=Vt,t.needsUpdate=!0;let n=new ht({uniforms:{t:{value:0},field:{value:t},cold:{value:s?1:0}},transparent:!0,blending:Et,depthWrite:!1,side:Lt,vertexShader:`
      varying vec2 v;
      void main(){
        v=uv;
        vec4 center=modelViewMatrix*vec4(0.,position.y,0.,1.);
        center.xy+=normalize(vec2(modelViewMatrix[1].y,-modelViewMatrix[1].x))*position.x*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 v;uniform float t,cold;uniform sampler2D field;
      float n(vec2 s){return texture2D(field,s/128.).r-.5;}
      void main(){
        float y=1.-v.y;
        vec2 uv=vec2((v.x-.5)*33.,y*14.-t*13.);
        float turbulence=n(uv)*.62+n(uv*2.2)*.30+n(uv*5.3)*.19+n(uv*11.)*.13;
        float x=abs(v.x-.5)*2.;
        float width=.136+.025*sin(32.*y)*sin(3.14*y)+(.135+.12*cold)*y;
        width+=turbulence*(.016+.126*y);
        width+=cos(47.*y+.03*sin(t*41.))*exp(-6.*y)*.025;
        float radius=x/width;
        float temp=1.08-.85*y+(.1+y*.8)*turbulence-pow(radius,2.)*.46;
        float core=smoothstep(.02,.46,temp);
        vec3 c=mix(vec3(1.,.20,.025),vec3(1.,.98,.79),smoothstep(.27,.82,temp));
        c=mix(vec3(.55,.78,1.),c,smoothstep(0.,.18,y));
        vec3 plasma=mix(vec3(.07,.19,1.),vec3(.41,.84,1.),smoothstep(.12,.66,temp));
        plasma+=vec3(.65,.51,.24)*smoothstep(.69,.98,temp);
        c=mix(c,plasma,cold)*core*1.33;
        c+=mix(vec3(1.,.33,.047),vec3(.08,.32,.95),cold)*exp(-3.8*x)*(.67+turbulence*.4);
        // Only the nozzle core should start at a hard edge.
        float throat=1.-smoothstep(.115,.18,x);
        float base=mix(throat,1.,smoothstep(0.,.13,y));
        gl_FragColor=vec4(c,base*(1.-smoothstep(.54,1.,y))*(1.-smoothstep(.55,1.,x)));
      }`}),i=new Pt(43,49);return i.translate(0,-24.5,0),new Qe(i,n)}function Y_(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");e.fillStyle="#090909",e.fillRect(0,0,256,256),e.globalCompositeOperation="lighter";for(let r=4;r<=128;r*=2){let o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),c=a.createImageData(r,r);for(let l=0;l<c.data.length;l+=4){let h=Math.random()*255;c.data[l]=c.data[l+1]=c.data[l+2]=h,c.data[l+3]=255}a.putImageData(c,0,0),e.globalAlpha=.38*Math.pow(4/r,.61),e.drawImage(o,0,0,256,256)}let t=e.getImageData(0,0,256,256),n=t.data.slice();for(let r=1;r<255;r++)for(let o=1;o<255;o++){let a=4*(o+r*256),c=n[a]/255,l=n[a+4]-n[a-4],h=n[a+1024]-n[a-1024],u=Math.hypot(o-128,r-128)/128,f=mt.smoothstep(.33+.79*c-u,.03,.5),d=115+c*110+l*1.34-h*1.76+.21*(128-r);t.data[a]=d+4,t.data[a+1]=d,t.data[a+2]=d-3,t.data[a+3]=f*255}e.putImageData(t,0,0),e.clearRect(0,0,256,1),e.clearRect(0,255,256,1),e.clearRect(0,0,1,256),e.clearRect(255,0,1,256);let i=new pn(s);return i.colorSpace=yt,i}function cp(){let s=new Ye,e=new Ye,t=new Ye,n=Si(13029852,.81,.29),i=Si(7436163),r=Si(1316638,.22,.84),o=Si(16382710),a=(k,z,U,ee,pe,ye=0,Ae=0,Oe=pe,Ze=80)=>qn(k,new At(Oe,pe,ee,Ze),z,ye,U,Ae),c=(k,z,U,ee,pe,ye,Ae,Oe)=>qn(k,new Bt(ye,Ae,Oe),z,U,ee,pe),l=0;e.position.x=l,s.add(e,t),ap(n),a(e,n,36.5,71,4.5);for(let k=2;k<71;k+=1.82)a(e,i,k,.052,4.521);for(let k=0;k<36;k++){let z=Vs*k/36,U=k%9===0?.29:.058;a(e,k%9===0?o:i,12,21,U,4.5*Math.cos(z),4.5*Math.sin(z),U,8)}a(e,r,1.12,1.1,4.47);for(let k=0;k<20;k++){let z=k*Vs/20;a(e,i,.46,.92,.53,3.77*Math.cos(z),3.77*Math.sin(z),.32,12)}for(let k of[-1,1]){c(e,i,4.48*k,40,.2,.32,50,.95);for(let z of[-2.85,2.85]){let U=new Ye;e.add(U),U.position.set(k*3.47,67.25,z),U.rotation.y=-k*Math.sign(z)*.75;for(let ee=0;ee<=7;ee++)c(U,r,k*(.34+ee*.46),0,0,.12,3.5,1.13);for(let ee=0;ee<8;ee++)c(U,r,k*1.96,ee*.48-1.68,0,3.48,.12,1.13);c(U,i,.16*k,0,0,.34,4,1.32)}}a(e,r,70.6,2.75,4.506);for(let k=0;k<36;k++){let z=Vs*k/36;c(e,n,4.48*Math.cos(z),70.6,4.48*Math.sin(z),.21,2.75,.21)}for(let k of[69.25,71.9,72.12])a(e,o,k,.21,4.535);let h=Z_();s.userData.upper=h,h.position.y=98;for(let k of[-14,-8])for(let z of[-4,2]){c(t,i,k,60,z,.72,120,.72);for(let U=0;U<15;U++)z===2&&(c(t,n,k,4+U*8,-1,.28,10,.32).rotation.x=.648*(U%2?1:-1)),k===-8&&(c(t,n,-11,4+U*8,z,.35,10,.32).rotation.z=.648*(U%2?1:-1)),z===2&&c(t,i,k,8*U,-1,.49,.52,6),k===-8&&c(t,i,-11,8*U,z,6,.52,.52)}let u=new et({color:16760683}),f=new et({color:16774892});for(let k=0;k<16;k++){let z=k*8;for(let U of[-14,-8])c(t,i,U,z+.78,-1,.13,.16,6);c(t,i,-11,z+.78,2,6,.16,.13),c(t,k%3===0?f:u,-12,z+.54,2.22,1,.24,.28),c(t,r,-11,z-.38,-1,6.3,.13,6.3);for(let U=0;U<3;U++)c(t,i,-13+2*U,z+.43,2,.08,1,.08)}for(let k=0;k<6;k++)a(t,k%2===0?n:r,60,120,.19,-13.29+k*.65,1,void 0,8);a(t,i,125,10,.15,-13,0,.048,10),a(t,f,130,.43,.17,-13,0),c(t,r,-11,60,-1,2.1,120,2.1),c(t,n,-11,120,-1,7.8,2.5,7.8);let d=new Ye;t.add(d);for(let k of[51,54,90]){c(d,i,-6,k,-1,8,1.1,6);for(let z of[-6,5])c(d,r,-4,k,z,14,1.07,1.5)}for(let k of[121,80,40])a(t,new et({color:16733491}),k,.74,.31,-14,2);for(let k=0;k<6;k++){let z=k*Vs/6;a(t,i,3,6,1.06,6*Math.cos(z),6*Math.sin(z))}a(t,r,6,2,7.2),a(t,n,7,.48,7.17),e.position.y=7.3,e.rotation.y=-.53;for(let k=0;k<4;k++){let z=15+k*6.2;a(t,n,6,12,2.6,z,-12),qn(t,new Gt(2.6,36,12),o,z,12,-12).scale.y=.55,a(t,r,13.45,.56,.36,z,-12),a(t,i,7,14,.1,z,-9.32,.1,8),c(t,n,z*.5,.67+k*.24,-7,z,.2,.24),a(t,i,6.5,12,.2,z,-8),c(t,i,z,12,-10,1,.28,4),c(t,u,z,11.94,-9.22,1,.16,.23);for(let U of[2,8,11.8])a(t,i,U,.21,2.62,z,-12)}for(let k=0;k<16;k++){let z=k*7.65;for(let U of[2.4,-4.4]){c(t,i,-11,z,U,8.7,.24,1.56),c(t,o,-11,z+.95,U+.72,8.65,.086,.075);for(let ee=0;ee<5;ee++)c(t,i,-15+ee*2,z+.5,U+.72,.08,1,.08)}for(let U of[-15,-14.4])c(t,n,U,z+3.82,-1,.14,9.93,.31).rotation.x=(k%2?1:-1)*.69;for(let U=0;U<12;U++)c(t,i,-14.75,z+.63*U,(k%2?1:-1)*(U*.515-3.1)-1,.76,.13,.49)}for(let k of[51,54,90])for(let z of[-6,5]){c(d,n,-4,k+1,z,14,.22,1.45);for(let U=0;U<9;U++)c(d,n,-10+U*1.54,k+.68,z+.67,.15,1.66,.13).rotation.z=(U%2?1:-1)*.94;c(d,u,2.78,k+.87,z,.35,.35,1.59)}for(let k=0;k<40;k++){let z=Vs*k/40,U=7.28*Math.sin(z),ee=7.28*Math.cos(z);a(t,n,6.25,2.78,.078,U,ee,.078,7),c(t,k%3?i:f,U,5.7,ee,.8,.24,.38).rotation.y=z}for(let k of[7.58,6.77])qn(t,new To(7.28,.065,6,64),o,0,k,0).rotation.x=Math.PI/2;for(let k=0;k<6;k++){let z=k*Vs/6;c(t,i,6*Math.sin(z),2.3,6*Math.cos(z),.5,5.89,1.02).rotation.set(0,z,-.77,"YXZ")}d.removeFromParent(),Qc(d),Qc(e),Qc(t),t.add(d);let g=new Ye,x=new Ye;s.add(g),g.add(x,h),x.add(e),e.position.y=-36,h.rotation.y=-.53;let m=op();e.add(m);let p=Y_(),b=Array.from({length:88},(k,z)=>{let U=new An(new vn({map:p,depthWrite:!1,rotation:z*.51}));return t.add(U),U}),S=document.createElement("canvas");S.width=S.height=128;let v=S.getContext("2d"),T=v.createRadialGradient(64,64,0,64,64,64);T.addColorStop(0,"#fff1d8"),T.addColorStop(.28,"#ff9334af"),T.addColorStop(1,"#ff5d2100"),v.fillStyle=T,v.fillRect(0,0,128,128);let _=new An(new vn({map:new pn(S),depthWrite:!1,blending:Et}));e.add(_),_.position.y=-6;let y=new mn(16747321,0,72);y.position.set(l,6,4),t.add(y);let E=new Ve(16766364),M=new Ve(16738595),w=new Ve(12499131),C=mt.smoothstep,D=op(!0);h.add(D),D.position.y=-27.25;let B=_.clone();B.material=_.material.clone(),h.add(B),B.position.y=-28.34;let O=new mn(8506879,0,42);h.add(O),O.position.y=-28;let Y=new vn({map:_.material.map,depthWrite:!1,opacity:.71,blending:Et});for(let[k,z,U]of[[-13,130,0],[-14,120,3],[-14,80,3],[-14,40,3],[-8,112,3],[-8,64,3],[-8,16,3],[15,12,-9],[34,12,-9]]){let ee=new An(Y);ee.position.set(k,z,U),ee.scale.setScalar(z===130?5:3.2),t.add(ee)}let V=new je,J=[],G=[];for(let k=0;k<188;k++){let z=k*2.39996,U=.15+Math.random()*.85;J.push(4.5*Math.cos(z),0,4.5*Math.sin(z)),G.push(Math.cos(z)*U,-Math.random(),Math.sin(z)*U)}V.setAttribute("position",new Ge(J,3)),V.setAttribute("velocity",new Ge(G,3));let N=new ht({transparent:!0,depthWrite:!1,blending:Et,uniforms:{age:{value:0},heat:{value:0}},vertexShader:`
      uniform float age;
      attribute vec3 velocity;
      varying float power;
      void main(){
        vec3 p=position+velocity*age*23.;
        p.y-=14.*age*age;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        power=.48+.49*sin(velocity.z*56.+age*10.);
        gl_PointSize=clamp((135.+power*196.)/max(1.,-eye.z),1.,8.);
      }`,fragmentShader:`
      uniform float age,heat;
      varying float power;
      void main(){
        float shape=1.-smoothstep(.1,.51,length(gl_PointCoord-.5));
        vec3 color=mix(vec3(.64,.86,1.),vec3(1.,.71,.33),heat);
        gl_FragColor=vec4(color,shape*power*(1.-smoothstep(.35,1.22,age)));
      }`}),H=new Nt(V,N);H.frustumCulled=!1,g.add(H);let ce=Array.from({length:28},(k,z)=>{let U=new An(new vn({map:p,depthWrite:!1,rotation:z*.78,color:12705023}));return g.add(U),U}),de=new L,se=-1;return s.userData.lift=k=>{se=k},s.userData.target=k=>de.set(0,k,0).applyQuaternion(g.quaternion).add(g.position),s.userData.animate=k=>{let z=Math.max(0,se),U=Math.max(0,z-.35),ee=16*U*U,pe=.17*C(z,2.65,5.2)+.68*C(z,4.9,8.6)+.48*C(z,8.05,11.6),ye=Math.max(0,z-7.57),Ae=ee*.37*C(z,3.2,8);g.position.set(Ae,7.3+ee,0),g.rotation.z=-pe,t.visible=z<5.04;let Oe=17*Math.max(0,ye-.42)**2;x.position.set(-6*ye*ye+Oe*Math.sin(pe),36-28*ye*ye-5*ye-Oe*Math.cos(pe),-5*ye*ye),x.rotation.z=1.81*C(ye,0,2.73),x.visible=z<11.6,h.rotation.y=-.53+.67*C(z,3.6,7.3)-.8*C(z,7.8,11.6),d.position.x=-6.9*C(z,0,1.14);let Ze=se<0?0:(.26+.74*C(z,0,.53))*(1-C(z,7.12,7.54));m.visible=_.visible=Ze>0,m.material.uniforms.t.value=k,m.scale.set(1+.43*C(z,3.2,6.8),Ze*(1+.86*C(z,1.4,5.5))*(.96+.04*Math.sin(k*68)),1),_.scale.setScalar(49+6*Math.sin(k*39)),_.material.opacity=Ze*(.88-.47*C(z,1.1,3.25)),y.intensity=Ze*25400*(1-C(z,1.5,3.03))*(.895+.105*Math.sin(k*35)),H.visible=z>.46&&z<1.68||z>7.56&&z<8.78,H.position.y=z<7?2:72,N.uniforms.age.value=z<7?z-.46:z-7.56,N.uniforms.heat.value=z<7?1:0;let P=C(z,7.56,7.98)*(1-C(z,11.6-.12,11.6+.74));D.visible=B.visible=P>0,D.material.uniforms.t.value=k,D.scale.set(.7,P*(1.16+.038*Math.sin(k*56)),1),O.intensity=P*(1560-1180*C(z,7.87,8.57)),B.scale.setScalar(32+30*Math.exp(-Math.abs(z-7.96)*4)),B.material.opacity=P*.5,ce.forEach((Z,ie)=>{let ae=ie*2.4,ne=(k*.38+ie/28)%1,ge=C(z,3.28,3.94)*(1-C(z,4.12,4.7)),fe=C(z,7.56,7.74)*(1-C(z,7.78,8.45)),Te=z<2?1-C(z,.35,1.88):Math.max(ge,fe);if(Z.visible=Te>0,!!Z.visible)if(z>7){let ke=4.61+ye*(11+ie%14);Z.position.set(ke*Math.cos(ae),72-ye*(6+ie%12),ke*Math.sin(ae)),Z.scale.setScalar(1.8+ye*12),Z.material.opacity=.57*fe}else z<2?(Z.position.set(4.38+ne*9,(ie%2?89:53)-ne*9+Math.sin(ae),2.1+ne*Math.cos(ae)*2),Z.scale.setScalar(2+ne*11),Z.material.opacity=.22*Te*Math.sin(ne*Math.PI)):(Z.position.set(Math.cos(ae)*(4+ne*9),105-ne*25,Math.sin(ae)*(4+ne*9)),Z.scale.setScalar(3+ne*12),Z.material.opacity=.57*Te*Math.sin(ne*Math.PI))}),t.visible&&b.forEach((Z,ie)=>{let ae=z-ie%23*.059;if(Z.visible=ae>0&&z<4.52,!Z.visible)return;let ne=ie*2.4,ge=Math.sqrt(ae),fe=ge*(17+ie%49),Te=Math.sin(ne)>0,ke=ge*(18+ie%23)+2,We=Te?(ie%2?1:-1)*(ke*.43+3+fe*.52):Math.cos(ne)*fe;Z.position.set(We,ge*(2+ie%12)+ae*ae,Math.sin(ne)*fe*(Te?.39:.94)),Z.scale.setScalar(ke);let I=(1-C(fe,3,72))*(1-C(z,1.35,2.58));Z.material.color.copy(w).lerp(M,.91*I).lerp(E,C(I,.68,1)),Z.material.rotation=ie*.51+ae*(ie%2?-.59:.52),Z.material.opacity=(Te?.71:.94)*(1-C(z,2.96,4.52))})},s}function Z_(){let s=new Ye,e=new Ye;e.add(s),s.position.y=-98;let t=Si(12830929,.86,.245),n=Si(8160141,.65,.28),i=Si(2106153,.24,.68),r=Si(16643564,.9,.22),o=(x,m,p,b,S,v=0,T=0,_=S,y=80)=>qn(x,new At(_,S,b,y),m,v,p,T),a=(x,m,p,b,S,v,T,_)=>qn(x,new Bt(v,T,_),m,p,b,S),c=document.createElement("canvas");c.width=768,c.height=1536;let l=c.getContext("2d");l.fillStyle="#414349",l.fillRect(0,0,768,1536);for(let x=0;x<102;x++)for(let m=-1;m<44;m++){l.beginPath();for(let b=0;b<6;b++)l.lineTo((m+x%2*.5)*17.32+9.6*Math.sin(b*Math.PI/3),x*15+9.6*Math.cos(b*Math.PI/3));let p=Math.floor(17+Math.random()*18);l.fillStyle="rgb("+p+","+(p+2)+","+(p+5)+")",l.fill()}let h=new pn(c);h.wrapT=Vt,h.repeat.y=2,h.anisotropy=6,i.map=h,i.color.setHex(6580597),i.bumpMap=h,i.bumpScale=.07,ap(t);let u=[new be(4.5,72),new be(4.5,104)];for(let x=1;x<=32;x++)u.push(new be(4.5*Math.pow(1-(x/32)**2,.72),104+20*x/32));let f=.28-Math.PI/2;for(let x of[t,i]){let m=new Es(u,88,f+(x===t?0:Math.PI),Math.PI),{position:p,uv:b}=m.attributes;for(let S=0;S<b.count;S++)b.setY(S,(p.getY(S)-72)/52);qn(s,m,x,0,0,0)}let d=Si(6714241,.55,.48),g=Si(3422012,.48,.54);for(let x=73;x<104;x+=1.82)qn(s,new At(4.514,4.514,.048,48,1,!0,f,Math.PI),n,0,x,0);for(let x of[-1,1])for(let m of[!0,!1]){let p=m?[[3.4,106],[7.23,105.5],[6.6,110.4],[2.8,116.1]]:[[4.12,72.4],[8.67,72.4],[8.41,80],[4.12,86.1]],b=new nn(p.map(([_,y])=>new be(_*x,y))),S=qn(s,new ti(b,{depth:.47,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),d,0,0,-.2);S.rotation.y=.28;let v=S.geometry.attributes;for(let _=0;_<v.uv.count;_++)v.uv.setXY(_,v.position.getX(_)/14,v.position.getY(_)/52);let T=new Ye;T.rotation.y=.28,s.add(T);for(let _ of[1,-1]){let E=qn(T,new Rs(b),_===1?d:i,0,0,_===1?.36:-.29).geometry.attributes.uv;for(let M=0;M<E.count;M++)E.setXY(M,E.getX(M)/14,E.getY(M)/52)}for(let _=0;_<4;_++){let[y,E]=p[_],[M,w]=p[(_+1)%4];a(T,g,x*(y+M)/2,(E+w)/2,.04,Math.hypot(y-M,E-w)+.07,.18,.81).rotation.z=Math.atan2(w-E,x*(M-y))}for(let _=0;_<(m?5:8);_++){let y=(m?106.3:73)+_*1.32,E=m?3.92:4.42,M=m?Math.min(2.7,(115-y)*.58):Math.min(3.96,(86-y)*.68);a(T,n,x*(E+M/2),y,.378,M,.044,.039),a(T,r,x*(E+.16),y,.39,.24,.11,.05)}o(s,n,m?110:79,m?8:13,.33,x*(m?3.8:4.3),-x*1.13)}for(let x=0;x<4;x++){let m=x*Math.PI/2+.28;for(let p of[74.48,95.88]){let b=4.495*Math.sin(m),S=4.495*Math.cos(m);a(s,n,b,p,S,.88,.54,.11).rotation.y=m;for(let v of[-.2,.2])o(s,g,p,.16,.14,b+v*Math.cos(m),S-v*Math.sin(m),.14,12).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}}for(let x=0;x<5;x++){let m=105+x*2.25,p=4.5*Math.pow(1-((m-104)/20)**2,.72);qn(s,new At(p+.005,p+.005,.035,64,1,!0,f,Math.PI),n,0,m,0)}for(let x=0;x<4;x++){let m=f+.23+x*.63;for(let p of[74,87,95,101])o(s,n,p,.13,.31,4.48*Math.sin(m),4.48*Math.cos(m),.32,20).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}for(let x of[-1,1]){let m=a(s,n,0,89,0,.28,32,.17),p=x>0?1.69:-1.13;m.position.x=Math.sin(p)*4.52,m.position.z=Math.cos(p)*4.52,m.rotation.y=p;for(let b=0;b<18;b++){let S=a(s,r,4.56*Math.sin(p),74+b*1.73,4.56*Math.cos(p),.38,.116,.27);S.rotation.y=p}}o(s,i,73,.1,4.47);for(let x=0;x<3;x++){let m=x*Vs/3;for(let[p,b,S]of[[1.33,2.88,m],[.72,1.06,m+Math.PI/3]]){let v=Math.cos(S)*b,T=Math.sin(S)*b,_=qn(s,new At(p*.45,p,2.9,36,4,!0),n,v,72.18,T);_.material.side=Lt;for(let y=0;y<9;y++)o(s,t,70.79+y*.26,.063,p*(1-.049*y),v,T);o(s,i,70.752,.03,p*.947,v,T)}}return Qc(s),e.userData.hull=s,e}var mu=Math.PI*2,an=mt.smoothstep;function Or(s,e,t,n,i,r){let o=new Qe(s,e);return o.position.set(t,n,i),r.add(o),o}var K_=`
  varying vec2 uv0;
  void main(){
    uv0=uv;
    gl_Position=vec4(position.xy,.999999,1.);
  }`,pu=`
  uniform sampler2D field;
  uniform float t,sec,aspect;
  float grain(vec2 st){return texture2D(field,st/256.).r;}
  float cloud(vec2 st){
    mat2 m=mat2(1.71,-1.1,1.1,1.71);
    float n=grain(st)*.48;
    st=m*st;n+=grain(st)*.26;
    st=m*st;n+=grain(st)*.14;
    st=m*st;n+=grain(st)*.075;
    st=m*st;n+=grain(st)*.041;
    st=m*st;n+=grain(st)*.019;
    return n;
  }
  float stars(vec2 v){
    vec2 sector=v*314.;
    float star=textureLod(field,(floor(sector)+.5)/256.,0.).r;
    float pin=1.-smoothstep(.015,.32,length(fract(sector)-.5));
    return pin*smoothstep(.988,1.,star);
  }
  vec3 sunset=normalize(vec3(.12,.062,-1.));
`;function J_(s){let t=new Uint8Array(65536);for(let u=0;u<t.length;u++)t[u]=Math.random()*256;let n=new ei(t,256,256,ls);n.wrapS=n.wrapT=Vt,n.magFilter=Ut,n.minFilter=Cn,n.generateMipmaps=!0,n.needsUpdate=!0;let i={t:{value:0},sec:{value:0},field:{value:n},aspect:{value:1}},r=new ht({uniforms:i,side:jt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${pu}
    varying vec3 dir;
    vec3 groundSky(vec3 v){
      vec3 color=mix(vec3(.99,.48,.29),vec3(.24,.18,.33),smoothstep(-.01,.19,v.y));
      color=mix(color,vec3(.008,.03,.105),smoothstep(.09,.72,v.y));
      float sun=length(v-sunset);
      color+=stars(vec2(atan(v.z,v.x),asin(v.y)))*smoothstep(.17,.75,v.y)*.73;
      color+=vec3(1.,.53,.24)*exp(-5.*sun)+vec3(1.,.98,.74)*(1.-smoothstep(.022,.025,sun));
      vec2 plane=v.xz*vec2(2.9,4.4)/max(.002,v.y+.009)+vec2(.034*t,0.);
      float a=smoothstep(.42,.72,cloud(plane));
      float alpha=a*smoothstep(0.,.065,v.y)*(1.-smoothstep(.17,.44,v.y));
      vec3 pigment=mix(vec3(.45,.24,.31),vec3(.11,.13,.24),smoothstep(.035,.26,v.y));
      pigment+=vec3(.94,.37,.14)*exp(-3.*sun)*(1.-a*.61);
      color=mix(color,pigment,alpha*.7);
      color+=vec3(1.,.76,.31)*exp(-16.*sun);
      // A second layer of backlit cumulus overhead as the lens tilts up.
      vec2 flow=vec2(v.x+v.y*.29,v.z)*3.4+vec2(4.1,3.24)+sec*.024;
      float warp=cloud(flow*2.3);
      float edge=smoothstep(.47,.75,cloud(flow+warp*.64));
      float cloudLight=cloud(flow*4.26+vec2(.12,.4));
      vec3 cirrus=mix(vec3(.89,.54,.36),vec3(.13,.12,.21),edge*.62+cloudLight*.71);
      color=mix(color,cirrus,edge*.75*smoothstep(.08,.32,v.y));
      return color;
    }

    void main(){
      gl_FragColor=vec4(groundSky(normalize(dir)),1.);
    }`}),o=Or(new Gt(2750,40,26),r,0,0,0,s);o.renderOrder=100;let a=new ht({uniforms:i,vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",fragmentShader:`${pu} varying vec3 v;
    void main(){
      vec3 eye=normalize(cameraPosition-v);
      vec2 uv=v.xz*vec2(.22,.55);
      float f=textureLod(field,(uv+vec2(.21*t,.43*t))/256.,0.).r
             +.34*textureLod(field,(uv*2.9-.83*t)/256.,0.).r;
      float sparkle=smoothstep(.78,1.16,f);
      vec3 sea=mix(vec3(.024,.048,.119),vec3(.097,.201,.29),.39+f*.34);
      float sun=pow(max(0.,dot(normalize(eye.xz),-normalize(sunset.xz))),60.);
      sea+=vec3(1.,.64,.22)*sun*(.16+sparkle*2.14);
      sea+=vec3(.28,.45,.48)*sparkle*.21;
      gl_FragColor=vec4(mix(sea,vec3(.94,.51,.37)+sun*vec3(.14,.26,.11),pow(1.-eye.y,4.)),1.);
    }`}),c=Or(new Pt(15e3,15e3),a,0,-2.8,0,s);c.rotation.x=-Math.PI/2;let l=new ht({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:K_,fragmentShader:`${pu} varying vec2 uv0;
      void main(){
        vec2 st=(uv0-.5)*vec2(aspect,1.);
        float u=sec-4.87;
        vec2 p=st*vec2(2.7,2.)+vec2(u*.17,u*4.3);
        float a=cloud(p);
        float b=cloud(p*2.2+a*2.+u*1.1);
        float c=cloud(p*4.1+b*.74+u*2.5);
        float n=a*.53+.31*b+.16*c;
        float d=abs(sec-5.04)+st.y*.34*sign(u);
        float cover=1.-smoothstep(.14,.83,d-(n-.5)*1.86);
        float alpha=max(1.-smoothstep(.08,.47,abs(sec-5.04)),cover);
        vec3 color=mix(vec3(.19,.26,.34),vec3(.99,.85,.76),clamp(n*1.53-.22+.17*st.x,0.,1.));
        color+=vec3(.18,.19,.23)*smoothstep(-.28,.17,u);
        gl_FragColor=vec4(color,alpha);
      }`}),h=Or(new Pt(2,2),l,0,0,0,s);return h.frustumCulled=!1,h.renderOrder=18,(u,f,d)=>{i.t.value=u,i.sec.value=d,i.aspect.value=f.aspect,o.position.copy(f.position),o.visible=c.visible=d<5.04,h.visible=d>3.73&&d<6.27}}function $_(){let s=document.createElement("canvas");s.width=s.height=1024;let e=s.getContext("2d");e.translate(512,512),e.scale(8.65,8.65);for(let i=-10;i<10;i++)for(let r=-10;r<10;r++){let o=75+Math.random()*20;e.fillStyle="rgb("+o+","+(o+1)+","+(o+4)+")",e.fillRect(i*6,r*6,5.93,5.93)}for(let i=0;i<22e3;i++)e.fillStyle=i%2?"#ffffff13":"#08081224",e.fillRect(Math.random()*118-59,Math.random()*118-59,.14,.14);let t=(i,r,o,a=[])=>{e.setLineDash(a),e.beginPath(),e.arc(0,0,i,0,mu),e.lineWidth=r,e.strokeStyle=o,e.stroke()};t(49,6,"#191b23"),t(49,.22,"#c4b28f",[2,1]),t(45,.22,"#dad9de"),t(53,.22,"#dad9de"),t(58,1,"#1a1b22"),t(58,.8,"#c69c56",[2,2]),t(23,.28,"#d39a56"),t(22,.55,"#d39a56",[.5,.6]),t(10,5,"#17191f"),t(8,.18,"#d39a56");for(let[i,r,o]of[[-11,1,14],[0,0,15],[15,-12,7],[21,-12,7],[27,-12,7],[34,-12,7]]){let a=e.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"#0a0912"),a.addColorStop(1,"#08071200"),e.fillStyle=a,e.fillRect(i-o,r-o,2*o,2*o)}for(let i=0;i<18;i++){e.rotate(mu/18);let r=e.createRadialGradient(56,0,0,56,0,6);r.addColorStop(0,"#ffefd8"),r.addColorStop(.3,"#e48d50a0"),r.addColorStop(1,"#ff913600"),e.fillStyle=r,e.fillRect(50,-6,12,12)}let n=new pn(s);return n.anisotropy=8,n.colorSpace=yt,n}function j_(s){let e=new ht({vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
    float h(vec2 p){return fract(sin(dot(p,vec2(13.39,7.57)))*4537.29);}
    float n(vec2 p){
      vec2 q=floor(p),f=smoothstep(0.,1.,fract(p));
      return mix(mix(h(q),h(q+vec2(1.,0.)),f.x),mix(h(q+vec2(0.,1.)),h(q+1.),f.x),f.y);
    }
    void main(){
      vec2 v=p.xz;
      float a=n(v*.026)*9.+n(v*.007)*64.+n(v*.19)*2.;
      float d=length((v+vec2(41.,7.))*vec2(.83,1.09))-111.-a;
      float marsh=abs(v.y-.32*v.x+sin(v.x*.006)*50.)-a-31.;
      d=min(d,marsh);
      if(d>0.)discard;
      float grass=n(v*.16)*.45+n(v*.48)*.31+n(v*.046)*.24+h(floor(v*5.))*.31;
      vec3 color=mix(vec3(.039,.047,.044),vec3(.26,.19,.15),grass);
      color=mix(color,vec3(.58,.4,.27),smoothstep(-5.,0.,d)*.71);
      color=mix(color,vec3(.82,.44,.31),pow(1.-normalize(cameraPosition-p).y,9.)*.86);
      gl_FragColor=vec4(color,1.);
    }`});Or(new Pt(2600,1400),e,0,-1.68,0,s).rotation.x=-Math.PI/2}function Q_(s){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");for(let _=0;_<32;_++)for(let y=0;y<32;y++){let E=75+Math.random()*18;t.fillStyle="rgb("+E+","+(E+1)+","+(E+3)+")",t.fillRect(_*16,y*16,15.74,15.74)}for(let[_,y,E]of[[-37,-28,22],[-42,28,16],[-95,-34,24],[-95,25,22],[-90,39,16],[33,-11,13],[-8,2,18]]){let M=(_+128)*512/188,w=(y+69)*512/124,C=t.createRadialGradient(M,w,0,M,w,E*3.7);C.addColorStop(0,"#060812f3"),C.addColorStop(1,"#05060b00"),t.fillStyle=C,t.fillRect(0,0,512,512)}let n=new pn(e);n.colorSpace=yt,n.anisotropy=4;let i=new Ct({color:14867673,roughness:.84,map:n}),r=new Ct({color:8818846,metalness:.6,roughness:.42}),o=new Ct({color:2303276,metalness:.38,roughness:.76}),a=new Ct({color:13406803,metalness:.47,roughness:.65}),c=new et({color:16759652}),l=new et({color:13822975}),h=new et({color:16727832}),u=new At(1,1,1,24),f=new Bt(1,1,1),d=new Gt(1,20,10),g=new Map,x=(_,y,E,M,w,C,D,B,O=0,Y=0,V=0)=>{let J=_.id+"-"+y.id;g.has(J)||g.set(J,{shape:_,m:y,matrices:[]});let G=new wt;G.rotation.set(O,Y,V,"YXZ"),G.position.set(E,M,w),G.scale.set(C,D,B),G.updateMatrix(),g.get(J).matrices.push(G.matrix)},m=(_,...y)=>x(f,_,...y),p=(_,y,E,M,w,C,D=0)=>x(u,_,y,E,M,w,C,w,0,0,D),b=[];function S(_,y,E,M,w=c){m(w,_,y,E,M*.46,M*.28,M*.38),b.push([_,y,E,M,w.color])}m(i,-34,-1.16,-7,188,2.28,124),m(i,-69,-.97,-80,112,1.73,47),m(o,-30,.011,-50,190,.046,9),m(o,-34,-1.71,55,189,3.78,1),m(o,-127,-1.71,-6,1,3.78,122),m(o,59,-1.71,-6,1,3.78,122);for(let _=0;_<44;_++){let y=-127+_*4.27;m(r,y,-1.3,55.48,.36,3.41,.58),m(a,y,.57,55,.1,1.19,.13),m(a,y+2.12,1.06,55,4.25,.11,.12),_%5===0&&S(y,1.3,55,.81)}for(let _=0;_<29;_++){let y=-62+_*4;m(r,59.68,-1.22,y,.88,3.45,.67),m(a,59,.62,y,.12,1.22,.12),m(a,59,1.16,y+2,.12,.09,4.02)}m(o,-89,.07,47,78,.12,7),m(o,-104,.06,13,9,.13,69);for(let _=0;_<18;_++)m(a,-124+_*4,.14,47,2,.043,.15);for(let _=0;_<9;_++){let y=-112+_*5.3;m(r,y,1.5,38,4.4,3,9.2),m(o,y,1.4,42.65,4.1,2.7,.18),m(r,y,3.45,38,3.8,.91,4.1),S(y,3.11,42.72,.93,_%3===0?c:l)}for(let _=0;_<42;_++)m(a,55-_*4,.057,-50,2,.043,.15);m(o,-57,.024,-1,8,.08,103);for(let _=0;_<15;_++)m(a,-57,.07,46-_*6,.15,.06,2.6);for(let[_,y,E]of[[-37,-23,1],[-48,-23,1],[-37,-36,.93],[-48,-36,.93],[-37,28,.75],[-45,28,.75]]){let M=24*E;p(i,_,1,y,5.1,2),p(r,_,M/2+1,y,4.13*E,M),x(d,r,_,M+1,y,4.12*E,1.85,4.12*E),p(o,_,M+3,y,.56,1.12);for(let w=0;w<7;w++)p(w===5?a:o,_,2+M*w/7,y,4.18*E,.19);p(r,_-1,M/2+1,y+4.32*E,.21,M),p(o,_+1,M/2+1,y+4.32*E,.11,M),m(r,_,M+.72,y+4.23*E,4,.14,2.24);for(let w=0;w<7;w++)m(r,_+1.9-w*.65,M+1.24,y+4.88*E,.075,.98,.075);m(r,_,M+1.7,y+4.88*E,4,.09,.09),S(_,M+1.76,y+4.94*E,.9,l)}for(let _ of[-12,18]){for(let y=0;y<12;y++){let E=-7-y*6;m(o,E,1.96,_,.27,3.92,1.54),m(r,E,3.89,_,.55,.33,4.1),m(r,E,3.1,_+.89,.16,2.56,.15,.89),S(E,4.39,_+2.2,.6)}for(let y=0;y<5;y++)p(y===0?a:r,-40,4.39,_-1.69+y*.81,.26,72,Math.PI/2)}for(let[_,y]of[[-92,-24],[-103,-45],[-84,26],[-88,-74]]){m(i,_,2.83,y,23,5.8,13),m(o,_,5.7,y,24,.58,14);for(let E=0;E<4;E++)m(r,_+8-E*5,6.53,y,3,1.21,3),m(o,_+8-E*5,2.43,y+6.54,3,4.82,.06),S(_+8-E*5,4.88,y+6.74,1.1);for(let E=0;E<8;E++)m(r,_+11.65,2.83,y-6+E*1.6,.26,5.8,.13)}for(let[_,y,E]of[[-64,-42,46],[-68,29,27],[39,-38,36],[47,22,19],[-119,-71,35],[11,-54,27]]){let M=Math.ceil(E/4),w=2.68;for(let C of[-1,1]){for(let D of[-1,1])m(r,_+C*w/2,E/2,y+D*w/2,.16,E,.16);for(let D=0;D<M;D++){let B=E/M;m(o,_,B*D,y+C*w/2,w,.21,.18),m(r,_,B*(D+.5),y+C*w/2,.15,Math.hypot(w,B),.15,0,0,Math.atan(w/B)*(D%2?1:-1)),m(r,_+C*w/2,B*(D+.5),y,.15,Math.hypot(w,B),.15,Math.atan(w/B)*(D%2?1:-1))}}m(o,_,E,y,4,.64,4),p(r,_,E+2,y,.124,4),S(_,E+4,y,1.25,h);for(let C of[-1,0,1])S(_+C*.82,E-.14,y+2.04,1.48,l)}for(let _=0;_<118;_++){let y=_*mu/118,E=56*Math.sin(y),M=56*Math.cos(y);m(a,E,.6,M,.08,1.18,.08),m(o,E,1.18,M,3.02,.088,.088,0,y),_%4===0&&S(E,1.3,M,.95)}for(let _=0;_<32;_++)S(-119+5.3*_,.84,-56,1.15,_%3===0?l:c);for(let{shape:_,m:y,matrices:E}of g.values()){let M=new Di(_,y,E.length);E.forEach((w,C)=>M.setMatrixAt(C,w)),s.add(M)}let v=new je;v.setAttribute("position",new Ge(b.flatMap(_=>_.slice(0,3)),3)),v.setAttribute("color",new Ge(b.flatMap(_=>_[4].toArray()),3)),v.setAttribute("size",new Ge(b.map(_=>_[3]),1));let T=new ht({transparent:!0,depthWrite:!1,vertexColors:!0,blending:Et,vertexShader:`varying vec3 pigment;attribute float size;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      pigment=color;
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*4900./max(1.,-p.z),2.,120.);
    }`,fragmentShader:`varying vec3 pigment;void main(){
      vec2 p=gl_PointCoord-.5;
      float a=exp(-length(p)*9.)*.57+exp(-length(p*vec2(6.,83.)))*.34;
      gl_FragColor=vec4(pigment,a);
    }`});s.add(new Nt(v,T))}function lp(s,e,t){let n=new Qn,i=new Mt(52,1,.15,8100);n.environment=s;let r=rp(i,t,e),o=new $t(16757352,5.7);o.position.set(4,4,-10);let a=new $t(10668031,1.84);a.position.set(-3,6,10);let c=new Hi,l=new Ve(13229055),h=new Ve(16749915),u=new Ve(16777215),f=new Ve(5404079),d=new bt,g=new bt;n.add(i,o,a,c);let x,m,p,b;function S(){p=J_(n),x=cp(),b=ep(x.userData.upper,r.craft,i),m=new Ye,n.add(x,m),j_(m),Q_(m);let D=new Ct({map:$_(),roughness:.81,metalness:.1});Or(new ws(55.86,100),D,0,.083,0,m).rotation.x=-Math.PI/2;let B=new Ct({color:2433831,roughness:.8});Or(new At(56.1,61,2.6,88),B,0,-1.26,0,m)}let v=0,T=0,_=-1,y=new L,E=new Ve(16757352),M=new Ve(16772824);function w(D,B,O,Y,V,J){let G=i.aspect,N=G<1.06,H=Math.max(0,V);v+=(T-v)*(Y?1:1-Math.exp(-O*6)),i.fov=52,x.userData.lift(V),x.userData.animate(B),m.visible=V<5.04;let ce=v+.28+Math.sin(B*.19)*.055,de=0;if(H<.76){let se=an(H,0,.86),k=N?Math.max(0,770-D.domElement.clientHeight)*.23*(1-se):0,z=N?282-102*se+k*2.55:185-44*se,U=N?106-44*se+k:66-13*se,ee=N?0:Math.min(58,G*30)*(1-se),pe=ce+H*.14;i.position.set(Math.sin(pe)*z-ee*.4,31-18*se,Math.cos(pe)*z),y.set(-ee,U,0),de=se*.41}else if(H<1.84){let se=(H-.76)/1.08,k=.134-se*.22,z=52+se*18+J*14;i.position.set(Math.sin(k)*z,11.3+se*9,Math.cos(k)*z),y.copy(x.userData.target(12-13*se)),i.fov=51+se*12,de=.21}else if(H<5.04){let se=(H-1.84)/3.2,k=x.userData.target(0).y,z=.23-.92*se,U=201-36*se+J*24;y.copy(x.userData.target(58)),i.position.set(y.x+U*Math.sin(z),k-18-se*46,U*Math.cos(z)),i.fov=50+se*5,de=.31*(1-se)}else{let se=an(H,5.04,7.49),k=an(H,7.88,9.45),z=an(H,8.43,11.6+.63),U=-.73+.85*se+.27*k+.38*z,ee=58+4*se+36*an(H,7.88,10.44),pe=(191-14*se-91*an(H,7.45,10.39)-16*z)*(1+J*(.15+.26*se+.37*k));y.copy(x.userData.target(ee)),i.position.set(y.x+pe*Math.sin(U),y.y+pe*(.43-.65*se+.08*k-.35*z),pe*Math.cos(U)),i.fov=50-4*k+z*4,de=.32*Math.exp(-Math.abs(H-7.76)*6)}y.x+=de*Math.sin(H*81),y.y+=de*Math.cos(H*65),i.lookAt(y),H>5.04&&i.rotateZ(-.13*an(H,5.04,7.24)+.17*an(H,8.1,10.24)-J*.28*an(H,5.04,8.86))}function C(D,B,O,Y,V){let J=V??(_<0?-1:Y?20.2:(performance.now()-_)/1e3),G=Math.max(0,J),N=J-11.6,H=D.domElement.clientWidth/D.domElement.clientHeight,ce=an(1.17-H,0,.75);i.aspect=H,x&&(x.visible=N<8.55,N<8.55?w(D,B,O,Y,J,ce):m.visible=!1,p(B,i,G)),r.update(J),b?.(N,ce,r.orbitPosition,r.orbitRotation,y);let de=an(G,8.95,10.9)*(1-an(G,10.9,12.94));if(de){let U=i.position.distanceTo(y)*de;i.translateX(-U*(.109-.085*ce)),i.translateY(-U*.092)}i.updateProjectionMatrix();let se=an(G,4.3,7.08);o.color.copy(E).lerp(M,se);let k=an(N,0,1.97),z=1-an(N,.08,2.7);return o.intensity=(5.7+se*1.46)*z,a.intensity=(1.84+.76*se)*z,c.color.copy(l).lerp(u,k),c.groundColor.copy(h).lerp(f,k),c.intensity=.65-.25*k,n.environmentIntensity=1.04-.19*k,g.copy(d).slerp(i.quaternion,an(N,.08,2.7)),n.environmentRotation.setFromQuaternion(g),D.render(n,i),J>=20.2?1:Math.max(0,N/8.6)}return{draw:C,reset:r.reset,zoom:r.zoom,enter(){x||S(),_=-1,v=T=0,r.reset()},finish(){_=performance.now()-20.2*1e3,r.reset()},move(D,B,O){_<0?T+=D:r.move(D,B,O)},active:()=>_>=0,lift(){_<0&&(_=performance.now())}}}var hp=[[[-.17,2.99,0],[-.07,5.23,.03],[-.04,7.42,-.13],[.15,8.85,-.37],[.26,10.32,-.72],[1.39,.93,.72],[1.25,-4.81,4.6],[1.14,-11.87,6.84],[1.4,-11.33,8.75],[3.2,8.39,-.23],[3.57,3.86,-2.26],[3.99,.72,-3.35],[4.15,-.06,-3.34],[-2.11,1.4,.51],[-1.49,-5.17,-2.25],[-.86,-11.72,-4.99],[-.56,-12.97,-3.32],[-3.29,8.31,.47],[-4.6,3.3,1.09],[-4.04,1.15,3.62],[-4.34,.79,4.02]],[[-.14,2.95,0],[-.04,5.18,.03],[-.01,7.38,-.13],[.19,8.81,-.37],[.3,10.27,-.72],[1.4,.88,.73],[1.25,-4.87,4.58],[1.1,-11.99,6.63],[1.35,-11.49,8.55],[3.25,8.32,-.26],[3.6,3.83,-2.34],[4,.71,-3.52],[4.15,-.07,-3.53],[-2.09,1.36,.51],[-1.49,-5.13,-2.45],[-.89,-11.6,-5.39],[-.58,-12.92,-3.78],[-3.24,8.29,.49],[-4.54,3.28,1.15],[-3.98,1.15,3.7],[-4.29,.8,4.11]],[[-.12,2.91,0],[-.01,5.14,.02],[.03,7.34,-.15],[.22,8.77,-.39],[.33,10.23,-.74],[1.42,.83,.72],[1.27,-4.94,4.55],[1.06,-12.14,6.28],[1.32,-11.83,8.24],[3.28,8.25,-.28],[3.62,3.79,-2.43],[4.01,.69,-3.66],[4.16,-.09,-3.68],[-2.08,1.33,.51],[-1.49,-5.08,-2.61],[-.91,-11.48,-5.71],[-.62,-12.89,-4.17],[-3.2,8.27,.49],[-4.48,3.26,1.18],[-3.92,1.14,3.73],[-4.23,.8,4.15]],[[-.09,2.91,0],[.02,5.15,.02],[.08,7.34,-.15],[.27,8.77,-.41],[.39,10.23,-.76],[1.45,.84,.73],[1.31,-4.93,4.56],[1.07,-12.18,6.05],[1.35,-12.15,8.03],[3.34,8.25,-.29],[3.65,3.81,-2.5],[4.02,.72,-3.77],[4.16,-.06,-3.79],[-2.04,1.33,.51],[-1.49,-5.01,-2.77],[-.95,-11.32,-6.03],[-.67,-12.84,-4.58],[-3.15,8.29,.49],[-4.43,3.27,1.18],[-3.86,1.16,3.73],[-4.2,.81,4.12]],[[-.07,2.92,0],[.06,5.16,.02],[.14,7.35,-.15],[.34,8.78,-.4],[.47,10.24,-.76],[1.52,.89,.73],[1.4,-4.89,4.54],[1.11,-12.18,5.81],[1.41,-12.35,7.78],[3.4,8.24,-.3],[3.69,3.8,-2.51],[4.03,.72,-3.8],[4.17,-.06,-3.83],[-1.99,1.29,.5],[-1.47,-4.97,-2.92],[-.95,-11.21,-6.32],[-.71,-12.83,-4.99],[-3.08,8.31,.49],[-4.36,3.29,1.12],[-3.85,1.14,3.66],[-4.16,.79,4.07]],[[-.05,2.95,0],[.09,5.18,.03],[.19,7.38,-.14],[.4,8.8,-.4],[.53,10.26,-.75],[1.58,.95,.74],[1.49,-4.88,4.47],[1.16,-12.22,5.4],[1.44,-12.52,7.35],[3.45,8.26,-.32],[3.71,3.82,-2.52],[4.03,.73,-3.81],[4.17,-.05,-3.85],[-1.94,1.28,.52],[-1.44,-4.91,-3.03],[-.95,-11.08,-6.57],[-.79,-12.83,-5.4],[-3.02,8.35,.53],[-4.27,3.31,1.08],[-3.77,1.12,3.59],[-4.1,.77,3.99]],[[-.03,2.97,0],[.12,5.21,.04],[.25,7.4,-.13],[.45,8.82,-.41],[.58,10.28,-.77],[1.64,1.01,.74],[1.59,-4.84,4.46],[1.14,-12.2,5.05],[1.37,-12.59,7],[3.51,8.27,-.31],[3.75,3.8,-2.46],[4.06,.71,-3.73],[4.19,-.08,-3.75],[-1.88,1.28,.53],[-1.44,-5.18,-2.52],[-.94,-10.91,-6.73],[-.8,-12.78,-5.77],[-2.96,8.38,.52],[-4.18,3.33,.99],[-3.74,1.08,3.45],[-4.06,.72,3.85]],[[0,3,0],[.15,5.23,.04],[.28,7.42,-.13],[.51,8.84,-.4],[.64,10.3,-.76],[1.69,1.05,.73],[1.67,-4.83,4.39],[1.12,-12.21,4.68],[1.32,-12.65,6.62],[3.55,8.28,-.34],[3.77,3.79,-2.44],[4.09,.67,-3.64],[4.23,-.12,-3.65],[-1.83,1.29,.55],[-1.45,-5.33,-2.13],[-.92,-10.71,-6.79],[-.86,-12.7,-6.09],[-2.92,8.42,.54],[-4.08,3.35,.93],[-3.69,1.03,3.34],[-4.02,.67,3.72]],[[.05,3.04,0],[.19,5.28,.04],[.33,7.47,-.13],[.54,8.89,-.41],[.68,10.35,-.76],[1.77,1.12,.73],[1.73,-4.85,4.24],[1.11,-12.22,4.29],[1.3,-12.68,6.23],[3.6,8.33,-.32],[3.8,3.79,-2.34],[4.11,.65,-3.48],[4.24,-.14,-3.46],[-1.76,1.31,.57],[-1.46,-5.46,-1.7],[-.88,-10.45,-6.77],[-.88,-12.51,-6.32],[-2.88,8.47,.52],[-4,3.38,.83],[-3.64,1.01,3.19],[-3.98,.63,3.53]],[[.11,3.1,0],[.24,5.33,.04],[.38,7.52,-.12],[.6,8.95,-.39],[.75,10.4,-.74],[1.89,1.24,.73],[1.79,-4.86,4.02],[1.12,-12.23,3.9],[1.29,-12.68,5.84],[3.66,8.38,-.3],[3.86,3.8,-2.2],[4.19,.62,-3.24],[4.32,-.16,-3.2],[-1.64,1.32,.59],[-1.46,-5.6,-1.24],[-.8,-10.2,-6.65],[-.81,-12.3,-6.48],[-2.82,8.53,.52],[-3.89,3.43,.75],[-3.54,1,3.05],[-3.93,.61,3.34]],[[.15,3.18,0],[.27,5.42,.05],[.43,7.61,-.11],[.65,9.03,-.38],[.79,10.49,-.73],[1.98,1.37,.74],[1.81,-4.87,3.73],[1.11,-12.24,3.5],[1.29,-12.7,5.43],[3.71,8.47,-.28],[3.89,3.85,-2.12],[4.25,.65,-3.04],[4.39,-.13,-2.95],[-1.55,1.35,.57],[-1.48,-5.68,-.75],[-.73,-9.91,-6.44],[-.81,-12.02,-6.49],[-2.77,8.61,.52],[-3.79,3.5,.69],[-3.5,.98,2.91],[-3.87,.57,3.19]],[[.19,3.26,0],[.29,5.5,.06],[.46,7.69,-.09],[.67,9.11,-.39],[.81,10.57,-.73],[2.07,1.5,.75],[1.84,-4.88,3.42],[1.12,-12.25,3.13],[1.3,-12.7,5.07],[3.74,8.53,-.26],[3.93,3.87,-1.95],[4.32,.63,-2.74],[4.45,-.15,-2.61],[-1.46,1.38,.58],[-1.49,-5.72,-.26],[-.67,-9.61,-6.18],[-.89,-11.7,-6.36],[-2.74,8.71,.54],[-3.68,3.57,.64],[-3.43,.98,2.78],[-3.81,.57,3.05]],[[.23,3.34,0],[.33,5.58,.06],[.5,7.77,-.1],[.71,9.19,-.38],[.86,10.65,-.71],[2.14,1.62,.76],[1.86,-4.89,3.09],[1.12,-12.25,2.76],[1.3,-12.7,4.7],[3.77,8.63,-.23],[3.97,3.92,-1.78],[4.42,.65,-2.42],[4.55,-.11,-2.24],[-1.38,1.43,.57],[-1.51,-5.71,.2],[-.6,-9.37,-5.85],[-1.02,-11.43,-6.04],[-2.72,8.77,.48],[-3.61,3.63,.53],[-3.39,.97,2.59],[-3.76,.54,2.82]],[[.26,3.43,0],[.35,5.66,.05],[.5,7.85,-.11],[.71,9.28,-.37],[.87,10.74,-.68],[2.16,1.68,.75],[1.87,-4.92,2.81],[1.14,-12.28,2.38],[1.31,-12.72,4.33],[3.78,8.73,-.2],[3.98,3.95,-1.55],[4.44,.66,-2.04],[4.56,-.09,-1.81],[-1.37,1.53,.57],[-1.52,-5.62,.65],[-.5,-9.2,-5.44],[-1.01,-11.25,-5.55],[-2.72,8.84,.44],[-3.57,3.69,.46],[-3.4,.97,2.42],[-3.75,.51,2.65]],[[.3,3.51,0],[.37,5.75,.05],[.51,7.94,-.11],[.71,9.36,-.38],[.86,10.83,-.68],[2.19,1.75,.74],[1.87,-4.92,2.56],[1.14,-12.27,2.01],[1.32,-12.72,3.95],[3.78,8.82,-.19],[4,3.99,-1.35],[4.5,.69,-1.68],[4.61,-.05,-1.39],[-1.35,1.63,.58],[-1.51,-5.51,1.07],[-.41,-9.12,-4.98],[-.95,-11.16,-5],[-2.72,8.93,.4],[-3.53,3.77,.35],[-3.39,.97,2.22],[-3.74,.51,2.44]],[[.33,3.56,0],[.4,5.8,.05],[.52,7.99,-.12],[.72,9.42,-.37],[.87,10.89,-.66],[2.22,1.81,.73],[1.86,-4.93,2.28],[1.14,-12.27,1.65],[1.32,-12.71,3.59],[3.79,8.89,-.15],[4.01,4.03,-1.15],[4.52,.71,-1.28],[4.63,-0,-.94],[-1.31,1.68,.6],[-1.45,-5.41,1.5],[-.37,-9.1,-4.51],[-.94,-11.13,-4.41],[-2.72,8.97,.36],[-3.48,3.81,.22],[-3.38,.95,2],[-3.74,.48,2.18]],[[.35,3.6,0],[.43,5.84,.04],[.54,8.03,-.13],[.71,9.46,-.39],[.87,10.94,-.65],[2.24,1.84,.72],[1.84,-4.96,1.98],[1.13,-12.3,1.32],[1.32,-12.76,3.26],[3.8,8.96,-.14],[4.03,4.06,-.92],[4.5,.73,-.82],[4.59,.05,-.43],[-1.29,1.74,.62],[-1.41,-5.3,1.91],[-.35,-9.13,-4.01],[-.94,-11.14,-3.74],[-2.72,8.98,.3],[-3.46,3.82,.08],[-3.39,.91,1.76],[-3.74,.42,1.93]],[[.39,3.64,0],[.45,5.88,.02],[.56,8.07,-.17],[.72,9.5,-.42],[.87,10.98,-.66],[2.3,1.89,.7],[1.83,-4.96,1.64],[1.11,-12.29,.93],[1.31,-12.75,2.87],[3.82,9,-.15],[4.08,4.07,-.74],[4.51,.76,-.39],[4.58,.1,.05],[-1.24,1.76,.64],[-1.37,-5.2,2.27],[-.34,-9.24,-3.52],[-.97,-11.2,-3.06],[-2.7,9,.24],[-3.44,3.85,-.08],[-3.39,.89,1.53],[-3.74,.4,1.68]],[[.42,3.65,0],[.47,5.89,.01],[.56,8.08,-.19],[.72,9.51,-.43],[.86,11,-.66],[2.33,1.89,.67],[1.82,-4.98,1.4],[1.1,-12.3,.57],[1.31,-12.75,2.51],[3.82,9.02,-.16],[4.1,4.08,-.53],[4.49,.8,.08],[4.55,.21,.62],[-1.21,1.78,.67],[-1.31,-5.1,2.64],[-.34,-9.41,-2.95],[-.96,-11.31,-2.25],[-2.7,9,.2],[-3.43,3.85,-.24],[-3.39,.85,1.29],[-3.75,.36,1.4]],[[.43,3.62,0],[.49,5.86,.01],[.58,8.05,-.19],[.72,9.49,-.43],[.86,10.97,-.64],[2.34,1.86,.63],[1.83,-5.02,1.23],[1.1,-12.32,.23],[1.32,-12.79,2.17],[3.83,9.01,-.12],[4.14,4.06,-.24],[4.49,.82,.59],[4.53,.28,1.17],[-1.19,1.76,.7],[-1.25,-5.02,3],[-.34,-9.66,-2.34],[-.91,-11.45,-1.38],[-2.7,8.96,.16],[-3.42,3.82,-.38],[-3.41,.79,1.08],[-3.79,.31,1.2]],[[.45,3.59,0],[.51,5.83,0],[.59,8.02,-.21],[.76,9.45,-.43],[.92,10.94,-.64],[2.38,1.83,.61],[1.86,-5.05,1.14],[1.1,-12.32,-.1],[1.32,-12.8,1.83],[3.83,9,-.13],[4.21,4.05,-.04],[4.46,.88,1.05],[4.52,.35,1.64],[-1.16,1.72,.73],[-1.2,-4.95,3.32],[-.34,-9.93,-1.71],[-.86,-11.62,-.55],[-2.69,8.9,.15],[-3.42,3.78,-.51],[-3.4,.71,.89],[-3.78,.24,1.01]],[[.45,3.54,0],[.52,5.78,0],[.61,7.97,-.2],[.73,9.4,-.45],[.85,10.89,-.65],[2.39,1.78,.59],[1.87,-5.11,1.02],[1.1,-12.33,-.44],[1.31,-12.82,1.48],[3.84,8.95,-.1],[4.26,4.01,.19],[4.44,.94,1.53],[4.45,.43,2.14],[-1.14,1.68,.76],[-1.13,-4.89,3.61],[-.35,-10.24,-1.04],[-.83,-11.81,.28],[-2.68,8.85,.12],[-3.41,3.74,-.66],[-3.4,.65,.66],[-3.78,.18,.79]],[[.46,3.48,0],[.53,5.72,.02],[.63,7.91,-.19],[.74,9.34,-.44],[.86,10.84,-.63],[2.42,1.74,.57],[1.91,-5.15,.91],[1.09,-12.32,-.77],[1.32,-12.81,1.15],[3.86,8.92,-.06],[4.32,4,.44],[4.43,1.04,2.02],[4.38,.58,2.66],[-1.11,1.61,.78],[-1.08,-4.85,3.87],[-.37,-10.57,-.32],[-.81,-12,1.18],[-2.67,8.77,.1],[-3.42,3.69,-.83],[-3.41,.57,.44],[-3.79,.09,.55]],[[.46,3.41,0],[.53,5.65,0],[.62,7.84,-.2],[.75,9.27,-.45],[.86,10.77,-.62],[2.43,1.68,.54],[1.91,-5.22,.75],[1.07,-12.34,-1.11],[1.32,-12.83,.81],[3.86,8.84,-.07],[4.39,3.95,.64],[4.4,1.12,2.44],[4.32,.7,3.12],[-1.09,1.53,.81],[-1,-4.84,4.07],[-.38,-10.92,.41],[-.81,-12.17,2.05],[-2.67,8.71,.11],[-3.41,3.65,-.95],[-3.41,.51,.26],[-3.77,.02,.36]],[[.46,3.35,0],[.54,5.59,.01],[.65,7.78,-.19],[.77,9.22,-.43],[.88,10.71,-.61],[2.46,1.64,.51],[1.92,-5.26,.52],[1.07,-12.34,-1.46],[1.31,-12.83,.46],[3.87,8.8,-.05],[4.46,3.95,.85],[4.38,1.21,2.79],[4.28,.89,3.51],[-1.06,1.46,.83],[-.91,-4.84,4.23],[-.43,-11.26,1.16],[-.76,-12.29,2.97],[-2.65,8.63,.1],[-3.4,3.61,-1.1],[-3.4,.45,.07],[-3.77,-.05,.13]],[[.45,3.33,0],[.54,5.57,.01],[.64,7.76,-.19],[.77,9.2,-.43],[.89,10.69,-.6],[2.46,1.62,.49],[1.91,-5.27,.2],[1.07,-12.35,-1.82],[1.3,-12.87,.1],[3.87,8.79,-.03],[4.49,3.99,1.07],[4.33,1.4,3.21],[4.21,1.12,3.94],[-1.06,1.43,.82],[-.83,-4.8,4.33],[-.52,-11.51,1.93],[-.78,-12.33,3.86],[-2.66,8.6,.09],[-3.39,3.61,-1.25],[-3.42,.43,-.15],[-3.79,-.07,-.1]],[[.46,3.29,0],[.54,5.52,.01],[.65,7.71,-.19],[.78,9.15,-.42],[.88,10.65,-.6],[2.48,1.59,.47],[1.88,-5.27,-.2],[1.05,-12.36,-2.19],[1.29,-12.88,-.28],[3.88,8.73,-.02],[4.56,3.99,1.28],[4.31,1.56,3.59],[4.16,1.32,4.34],[-1.03,1.37,.84],[-.74,-4.82,4.41],[-.57,-11.76,2.77],[-.78,-12.33,4.79],[-2.65,8.56,.09],[-3.36,3.6,-1.36],[-3.4,.39,-.35],[-3.77,-.11,-.33]],[[.45,3.23,0],[.54,5.47,0],[.66,7.66,-.2],[.78,9.1,-.42],[.88,10.6,-.59],[2.49,1.55,.44],[1.86,-5.26,-.62],[1.06,-12.36,-2.56],[1.29,-12.89,-.64],[3.88,8.68,0],[4.58,3.99,1.48],[4.27,1.7,3.91],[4.1,1.51,4.67],[-1.02,1.3,.84],[-.65,-4.86,4.45],[-.63,-11.94,3.58],[-.75,-12.26,5.66],[-2.64,8.51,.06],[-3.34,3.57,-1.48],[-3.42,.34,-.54],[-3.78,-.16,-.54]],[[.45,3.19,0],[.54,5.42,-.01],[.65,7.61,-.21],[.78,9.05,-.44],[.88,10.55,-.61],[2.49,1.51,.43],[1.79,-5.19,-1.2],[1.05,-12.35,-2.94],[1.28,-12.89,-1.03],[3.87,8.64,-.01],[4.6,4,1.62],[4.21,1.86,4.18],[4.03,1.72,4.95],[-1.01,1.25,.83],[-.59,-4.89,4.49],[-.65,-12.01,4.32],[-.69,-12.08,6.43],[-2.65,8.45,.04],[-3.31,3.54,-1.59],[-3.42,.28,-.77],[-3.78,-.23,-.79]],[[.44,3.15,0],[.52,5.38,-.02],[.64,7.57,-.23],[.76,9.01,-.45],[.86,10.51,-.62],[2.49,1.47,.42],[1.8,-5.18,-1.38],[1.05,-12.29,-3.31],[1.29,-12.85,-1.4],[3.86,8.58,-.02],[4.6,4,1.74],[4.16,1.99,4.39],[3.97,1.9,5.16],[-1.01,1.2,.83],[-.47,-4.87,4.59],[-.64,-11.98,5.01],[-.62,-11.82,7.12],[-2.67,8.42,.03],[-3.27,3.53,-1.69],[-3.43,.25,-.95],[-3.78,-.25,-.95]],[[.43,3.11,0],[.52,5.35,-.03],[.64,7.54,-.25],[.76,8.98,-.47],[.86,10.47,-.64],[2.48,1.44,.4],[1.79,-5.16,-1.59],[1.05,-12.21,-3.73],[1.29,-12.8,-1.83],[3.85,8.57,-.01],[4.58,4.03,1.87],[4.1,2.15,4.61],[3.91,2.11,5.39],[-1.02,1.16,.82],[-.42,-4.8,4.73],[-.62,-11.88,5.58],[-.52,-11.52,7.66],[-2.67,8.37,-.03],[-3.25,3.5,-1.83],[-3.41,.2,-1.19],[-3.79,-.29,-1.22]],[[.42,3.06,0],[.5,5.3,-.04],[.62,7.48,-.27],[.75,8.92,-.5],[.85,10.42,-.67],[2.51,1.41,.4],[1.8,-5.12,-1.78],[1.05,-12.11,-4.1],[1.29,-12.74,-2.22],[3.84,8.5,-.03],[4.57,4,1.95],[4.05,2.24,4.76],[3.86,2.24,5.54],[-.99,1.08,.82],[-.41,-4.76,4.92],[-.59,-11.79,6.07],[-.38,-11.32,8.12],[-2.68,8.33,-.03],[-3.23,3.49,-1.93],[-3.37,.18,-1.36],[-3.76,-.3,-1.41]],[[.41,3.01,0],[.49,5.24,-.05],[.61,7.43,-.28],[.73,8.87,-.52],[.83,10.36,-.69],[2.49,1.35,.39],[1.8,-5.12,-1.98],[1.06,-12.04,-4.5],[1.29,-12.72,-2.64],[3.83,8.46,-.01],[4.56,3.99,2.04],[4.02,2.33,4.91],[3.85,2.36,5.68],[-1.01,1.04,.82],[-.41,-4.74,5],[-.55,-11.76,6.25],[-.29,-11.24,8.28],[-2.7,8.26,-.08],[-3.23,3.47,-2.07],[-3.38,.14,-1.57],[-3.77,-.34,-1.63]],[[.4,2.95,0],[.48,5.19,-.04],[.6,7.38,-.28],[.72,8.82,-.51],[.82,10.31,-.68],[2.49,1.33,.4],[1.81,-5.08,-2.15],[1.08,-11.92,-4.87],[1.3,-12.67,-3.03],[3.81,8.41,0],[4.54,3.97,2.09],[3.95,2.41,5.01],[3.79,2.46,5.79],[-1,.96,.8],[-.41,-4.8,5.01],[-.54,-11.82,6.23],[-.28,-11.33,8.27],[-2.71,8.2,-.1],[-3.17,3.4,-2.09],[-3.43,.06,-1.73],[-3.8,-.43,-1.84]],[[.38,2.9,0],[.46,5.13,-.06],[.6,7.32,-.3],[.71,8.75,-.55],[.81,10.25,-.73],[2.49,1.3,.43],[1.82,-5.01,-2.33],[1.1,-11.76,-5.29],[1.3,-12.59,-3.48],[3.8,8.37,.02],[4.5,3.91,2.1],[3.9,2.43,5.05],[3.76,2.5,5.84],[-1,.89,.82],[-.41,-4.94,4.92],[-.53,-11.99,6],[-.28,-11.6,8.06],[-2.72,8.13,-.18],[-3.12,3.31,-2.15],[-3.43,-.03,-1.93],[-3.79,-.53,-2.04]],[[.31,2.85,0],[.41,5.09,-.02],[.54,7.27,-.25],[.66,8.71,-.51],[.76,10.2,-.7],[2.38,1.2,.44],[1.8,-5.04,-2.49],[1.17,-11.72,-5.63],[1.33,-12.65,-3.86],[3.74,8.34,.09],[4.45,3.87,2.14],[3.83,2.45,5.12],[3.7,2.54,5.9],[-1.13,.87,.78],[-.52,-5.01,4.81],[-.46,-12.08,5.72],[-.25,-11.87,7.81],[-2.78,8.07,-.14],[-3.12,3.24,-2.08],[-3.47,-.11,-1.97],[-3.84,-.59,-2.08]],[[.29,2.79,0],[.38,5.03,-.04],[.51,7.21,-.27],[.61,8.65,-.54],[.71,10.14,-.73],[2.35,1.15,.47],[1.79,-5,-2.67],[1.18,-11.57,-6.03],[1.34,-12.6,-4.33],[3.71,8.27,.1],[4.41,3.78,2.1],[3.78,2.4,5.09],[3.65,2.52,5.87],[-1.16,.82,.78],[-.6,-5.08,4.79],[-.41,-12.17,5.48],[-.25,-12.25,7.59],[-2.81,8.02,-.19],[-3.07,3.16,-2.08],[-3.44,-.18,-2.1],[-3.84,-.65,-2.18]],[[.25,2.8,0],[.34,5.03,-.06],[.45,7.22,-.3],[.56,8.65,-.57],[.66,10.14,-.77],[2.29,1.13,.49],[1.75,-4.92,-2.83],[1.17,-11.39,-6.38],[1.35,-12.55,-4.76],[3.65,8.28,.07],[4.36,3.77,2.03],[3.72,2.41,5.03],[3.59,2.53,5.81],[-1.22,.85,.79],[-.66,-5.05,4.81],[-.46,-12.17,5.23],[-.27,-12.45,7.32],[-2.87,8.02,-.22],[-3.07,3.13,-2.04],[-3.48,-.21,-2.16],[-3.88,-.66,-2.3]],[[.21,2.8,0],[.31,5.03,-.06],[.41,7.22,-.3],[.5,8.65,-.59],[.6,10.14,-.79],[2.22,1.09,.51],[1.71,-4.88,-2.97],[1.18,-11.26,-6.68],[1.39,-12.58,-5.2],[3.6,8.3,.12],[4.31,3.74,1.97],[3.65,2.37,4.97],[3.54,2.5,5.74],[-1.31,.88,.8],[-.75,-5.06,4.74],[-.48,-12.19,4.84],[-.27,-12.64,6.89],[-2.91,8,-.28],[-3.1,3.08,-2.01],[-3.53,-.25,-2.22],[-3.92,-.69,-2.41]],[[.17,2.8,0],[.27,5.03,-.07],[.37,7.22,-.32],[.46,8.65,-.61],[.55,10.14,-.81],[2.15,1.07,.53],[1.67,-4.81,-3.09],[1.16,-11.1,-6.97],[1.45,-12.62,-5.7],[3.55,8.31,.12],[4.28,3.72,1.87],[3.61,2.29,4.83],[3.49,2.41,5.61],[-1.37,.91,.8],[-.82,-5.07,4.69],[-.45,-12.18,4.47],[-.21,-12.74,6.5],[-2.96,7.99,-.34],[-3.12,3.04,-1.99],[-3.63,-.28,-2.28],[-4,-.75,-2.44]],[[.12,2.82,0],[.23,5.06,-.07],[.33,7.24,-.33],[.43,8.67,-.61],[.52,10.16,-.82],[2.09,1.09,.55],[1.75,-5.03,-2.68],[1.09,-10.88,-7.17],[1.44,-12.57,-6.16],[3.51,8.34,.12],[4.25,3.7,1.73],[3.57,2.22,4.67],[3.46,2.31,5.45],[-1.43,.95,.8],[-.87,-5.07,4.63],[-.42,-12.17,4.06],[-.15,-12.8,6.06],[-3,8.01,-.36],[-3.13,3.03,-1.94],[-3.65,-.28,-2.24],[-4.04,-.72,-2.43]],[[.09,2.86,0],[.2,5.1,-.07],[.29,7.28,-.34],[.38,8.71,-.63],[.47,10.2,-.85],[2.05,1.11,.55],[1.9,-5.28,-2.11],[1.05,-10.54,-7.25],[1.38,-12.35,-6.46],[3.47,8.38,.1],[4.19,3.69,1.58],[3.54,2.11,4.46],[3.42,2.18,5.25],[-1.48,1.01,.82],[-.92,-5.12,4.48],[-.4,-12.17,3.61],[-.11,-12.82,5.6],[-3.04,8.05,-.36],[-3.19,3.06,-1.87],[-3.71,-.25,-2.19],[-4.12,-.66,-2.4]],[[.03,2.93,0],[.15,5.16,-.07],[.24,7.35,-.33],[.33,8.78,-.62],[.4,10.27,-.85],[1.94,1.12,.53],[2.02,-5.47,-1.59],[1.02,-10.27,-7.14],[1.47,-12.16,-6.67],[3.42,8.44,.1],[4.15,3.72,1.48],[3.52,2.03,4.31],[3.39,2.08,5.1],[-1.59,1.12,.84],[-.99,-5.14,4.25],[-.39,-12.16,3.17],[-.08,-12.82,5.15],[-3.09,8.13,-.35],[-3.21,3.11,-1.76],[-3.75,-.2,-2.06],[-4.16,-.62,-2.27]],[[-.01,2.99,0],[.12,5.23,-.07],[.19,7.42,-.32],[.28,8.84,-.62],[.36,10.34,-.84],[1.85,1.13,.51],[2.11,-5.6,-1.07],[.98,-9.98,-6.94],[1.45,-11.9,-6.65],[3.37,8.51,.07],[4.07,3.76,1.34],[3.46,1.95,4.1],[3.32,1.96,4.88],[-1.67,1.24,.84],[-1.05,-5.17,3.96],[-.39,-12.17,2.76],[-.07,-12.84,4.74],[-3.14,8.19,-.31],[-3.29,3.16,-1.69],[-3.83,-.16,-1.92],[-4.24,-.58,-2.11]],[[-.05,3.06,0],[.09,5.29,-.06],[.15,7.48,-.31],[.26,8.91,-.58],[.32,10.4,-.8],[1.77,1.16,.52],[2.19,-5.67,-.57],[.93,-9.71,-6.64],[1.5,-11.62,-6.43],[3.34,8.58,.05],[4.01,3.8,1.2],[3.43,1.83,3.86],[3.3,1.81,4.65],[-1.75,1.34,.86],[-1.09,-5.21,3.67],[-.4,-12.18,2.37],[-.07,-12.86,4.34],[-3.18,8.25,-.26],[-3.35,3.2,-1.59],[-3.9,-.12,-1.75],[-4.28,-.58,-1.9]],[[-.06,3.14,0],[.08,5.38,-.05],[.13,7.57,-.3],[.23,9,-.59],[.3,10.49,-.81],[1.73,1.22,.51],[2.26,-5.66,-.09],[.88,-9.48,-6.28],[1.52,-11.36,-6.06],[3.32,8.67,.01],[3.97,3.86,1.05],[3.44,1.74,3.6],[3.3,1.66,4.38],[-1.78,1.46,.88],[-1.12,-5.22,3.37],[-.41,-12.17,1.96],[-.08,-12.85,3.93],[-3.2,8.33,-.21],[-3.41,3.28,-1.49],[-3.96,-.04,-1.59],[-4.35,-.49,-1.75]],[[-.09,3.22,0],[.06,5.46,-.06],[.13,7.65,-.31],[.21,9.08,-.58],[.27,10.57,-.81],[1.71,1.3,.51],[2.29,-5.6,.41],[.86,-9.35,-5.81],[1.57,-11.2,-5.56],[3.32,8.74,-.03],[3.93,3.9,.91],[3.47,1.63,3.34],[3.32,1.48,4.11],[-1.8,1.53,.88],[-1.12,-5.24,3.08],[-.42,-12.18,1.58],[-.08,-12.86,3.55],[-3.2,8.42,-.16],[-3.42,3.34,-1.35],[-3.96,.02,-1.35],[-4.36,-.43,-1.49]],[[-.1,3.29,0],[.05,5.53,-.06],[.12,7.71,-.3],[.22,9.15,-.57],[.28,10.64,-.8],[1.72,1.39,.51],[2.3,-5.5,.86],[.84,-9.28,-5.34],[1.64,-11.06,-4.92],[3.32,8.81,-.09],[3.89,3.95,.77],[3.5,1.51,3.04],[3.35,1.29,3.79],[-1.8,1.57,.86],[-1.14,-5.28,2.79],[-.43,-12.2,1.21],[-.08,-12.89,3.18],[-3.2,8.49,-.09],[-3.45,3.4,-1.23],[-3.97,.08,-1.08],[-4.34,-.38,-1.27]],[[-.13,3.36,0],[.04,5.59,-.04],[.11,7.78,-.28],[.21,9.21,-.55],[.26,10.71,-.77],[1.68,1.45,.52],[2.3,-5.4,1.31],[.88,-9.34,-4.8],[1.66,-11.12,-4.34],[3.31,8.88,-.12],[3.83,3.99,.59],[3.53,1.4,2.7],[3.39,1.12,3.44],[-1.84,1.65,.85],[-1.14,-5.28,2.53],[-.41,-12.17,.86],[-.07,-12.87,2.82],[-3.21,8.55,-.03],[-3.52,3.45,-1.1],[-4.01,.14,-.82],[-4.42,-.31,-.94]],[[-.12,3.43,0],[.03,5.66,-.06],[.11,7.85,-.32],[.21,9.28,-.61],[.27,10.77,-.82],[1.72,1.55,.55],[2.27,-5.26,1.66],[.86,-9.35,-4.36],[1.63,-11.08,-3.72],[3.31,8.93,-.23],[3.82,4.03,.35],[3.6,1.31,2.31],[3.46,.96,3.01],[-1.81,1.69,.84],[-1.14,-5.3,2.21],[-.42,-12.17,.43],[-.08,-12.89,2.38],[-3.21,8.63,-.01],[-3.56,3.51,-.92],[-4.02,.2,-.51],[-4.44,-.26,-.58]],[[-.16,3.44,0],[0,5.68,-.04],[.07,7.86,-.28],[.18,9.29,-.57],[.24,10.79,-.78],[1.64,1.53,.56],[2.26,-5.19,2.14],[.9,-9.58,-3.67],[1.66,-11.24,-2.86],[3.28,8.93,-.22],[3.76,4.01,.21],[3.61,1.18,2.02],[3.49,.77,2.69],[-1.89,1.73,.81],[-1.13,-5.28,2],[-.39,-12.13,.15],[-.06,-12.86,2.1],[-3.23,8.67,.08],[-3.63,3.53,-.74],[-4.06,.24,-.19],[-4.49,-.21,-.21]],[[-.15,3.46,0],[-.01,5.69,-.04],[.07,7.88,-.28],[.18,9.31,-.57],[.24,10.8,-.79],[1.66,1.56,.57],[2.22,-5.06,2.55],[.93,-9.76,-3.03],[1.67,-11.36,-2.08],[3.29,8.93,-.25],[3.77,3.99,.04],[3.7,1.06,1.68],[3.59,.59,2.31],[-1.87,1.73,.78],[-1.13,-5.33,1.73],[-.37,-12.13,-.25],[-.06,-12.88,1.7],[-3.23,8.7,.11],[-3.68,3.55,-.55],[-4.09,.28,.15],[-4.5,-.19,.15]],[[-.16,3.42,0],[-.02,5.65,-.03],[.05,7.84,-.25],[.17,9.27,-.53],[.24,10.76,-.75],[1.63,1.5,.58],[2.17,-4.99,2.93],[.91,-10.04,-2.34],[1.65,-11.55,-1.26],[3.27,8.88,-.26],[3.75,3.93,-.15],[3.75,.92,1.33],[3.66,.4,1.93],[-1.9,1.7,.75],[-1.13,-5.37,1.54],[-.33,-12.14,-.57],[-.04,-12.89,1.38],[-3.24,8.68,.18],[-3.76,3.51,-.37],[-4.11,.28,.5],[-4.53,-.18,.51]],[[-.14,3.4,0],[-.02,5.63,-.01],[.05,7.82,-.24],[.16,9.25,-.53],[.24,10.74,-.75],[1.62,1.47,.6],[2.12,-4.89,3.29],[.94,-10.32,-1.6],[1.67,-11.75,-.4],[3.27,8.86,-.25],[3.74,3.91,-.3],[3.82,.81,.99],[3.73,.22,1.51],[-1.91,1.68,.73],[-1.14,-5.4,1.35],[-.29,-12.12,-.89],[-.04,-12.87,1.07],[-3.24,8.66,.2],[-3.84,3.49,-.23],[-4.12,.3,.79],[-4.53,-.15,.91]],[[-.14,3.37,0],[-.02,5.6,0],[.03,7.79,-.21],[.16,9.22,-.5],[.24,10.71,-.72],[1.6,1.42,.62],[2.06,-4.81,3.59],[.96,-10.65,-.83],[1.7,-11.9,.55],[3.26,8.82,-.26],[3.73,3.88,-.52],[3.88,.71,.57],[3.81,.09,1.07],[-1.93,1.67,.71],[-1.14,-5.43,1.15],[-.26,-12.09,-1.22],[-.01,-12.84,.74],[-3.25,8.64,.25],[-3.94,3.48,-.11],[-4.14,.36,1.13],[-4.54,-.09,1.26]],[[-.11,3.37,0],[0,5.6,0],[.04,7.79,-.21],[.17,9.22,-.5],[.26,10.71,-.73],[1.62,1.42,.64],[2,-4.73,3.8],[.98,-10.94,-.1],[1.7,-12.05,1.41],[3.27,8.82,-.26],[3.74,3.89,-.71],[3.95,.66,.17],[3.89,.03,.65],[-1.91,1.66,.68],[-1.16,-5.45,.87],[-.26,-12.07,-1.61],[-.02,-12.88,.32],[-3.23,8.64,.26],[-4.01,3.48,.02],[-4.12,.43,1.44],[-4.52,-.02,1.58]],[[-.11,3.35,0],[0,5.59,.01],[.04,7.78,-.19],[.17,9.21,-.46],[.25,10.7,-.69],[1.58,1.38,.66],[1.92,-4.66,4.03],[1.03,-11.27,.8],[1.74,-12.16,2.44],[3.26,8.8,-.23],[3.71,3.9,-.87],[3.99,.62,-.2],[3.95,-.03,.26],[-1.95,1.67,.64],[-1.15,-5.44,.58],[-.23,-12.04,-1.94],[-.01,-12.87,-.01],[-3.24,8.62,.29],[-4.1,3.48,.15],[-4.14,.51,1.75],[-4.53,.07,1.92]],[[-.12,3.35,0],[-.01,5.59,.03],[.03,7.78,-.16],[.16,9.21,-.43],[.25,10.7,-.66],[1.56,1.37,.68],[1.84,-4.57,4.22],[1.11,-11.52,1.75],[1.79,-12.22,3.49],[3.26,8.81,-.19],[3.7,3.93,-1.03],[4.02,.62,-.55],[4.01,-.05,-.12],[-1.97,1.69,.62],[-1.14,-5.41,.27],[-.22,-12,-2.28],[-.01,-12.86,-.36],[-3.25,8.63,.32],[-4.16,3.49,.31],[-4.12,.62,2.08],[-4.53,.19,2.26]],[[-.09,3.33,0],[.01,5.56,.03],[.04,7.76,-.15],[.18,9.19,-.4],[.28,10.68,-.63],[1.57,1.33,.69],[1.77,-4.58,4.29],[1.15,-11.77,2.63],[1.81,-12.25,4.46],[3.27,8.78,-.18],[3.69,3.94,-1.22],[4.07,.61,-.95],[4.08,-.07,-.53],[-1.95,1.67,.59],[-1.16,-5.42,-.03],[-.23,-11.99,-2.64],[-.01,-12.89,-.75],[-3.24,8.6,.34],[-4.22,3.48,.45],[-4.1,.7,2.35],[-4.47,.26,2.58]],[[-.07,3.29,0],[.02,5.52,.03],[.05,7.72,-.14],[.19,9.15,-.4],[.29,10.64,-.63],[1.57,1.29,.7],[1.68,-4.62,4.32],[1.2,-11.96,3.53],[1.83,-12.23,5.41],[3.28,8.73,-.16],[3.69,3.93,-1.36],[4.13,.6,-1.29],[4.16,-.11,-.93],[-1.95,1.62,.55],[-1.16,-5.44,-.31],[-.23,-11.98,-2.98],[-.01,-12.91,-1.1],[-3.22,8.56,.35],[-4.26,3.45,.61],[-4.08,.77,2.63],[-4.45,.34,2.88]],[[-.06,3.25,0],[.03,5.49,.04],[.06,7.69,-.14],[.2,9.12,-.39],[.3,10.61,-.62],[1.57,1.24,.71],[1.61,-4.65,4.35],[1.26,-12.05,4.45],[1.84,-12.09,6.36],[3.29,8.69,-.16],[3.69,3.92,-1.51],[4.17,.6,-1.63],[4.22,-.14,-1.33],[-1.95,1.6,.52],[-1.17,-5.42,-.61],[-.23,-11.94,-3.33],[-.03,-12.9,-1.47],[-3.21,8.54,.37],[-4.29,3.45,.74],[-4.05,.87,2.88],[-4.42,.45,3.16]],[[-.02,3.21,0],[.06,5.45,.04],[.08,7.64,-.13],[.22,9.08,-.37],[.33,10.56,-.6],[1.56,1.18,.74],[1.5,-4.72,4.38],[1.32,-12.06,5.3],[1.8,-11.89,7.23],[3.31,8.65,-.12],[3.7,3.93,-1.63],[4.21,.63,-1.97],[4.28,-.11,-1.7],[-1.94,1.58,.48],[-1.18,-5.4,-.92],[-.25,-11.9,-3.69],[-.04,-12.92,-1.85],[-3.2,8.49,.35],[-4.31,3.41,.83],[-4.02,.94,3.09],[-4.38,.53,3.39]],[[0,3.16,0],[.08,5.4,.04],[.1,7.59,-.12],[.25,9.03,-.38],[.36,10.51,-.61],[1.58,1.13,.76],[1.41,-4.75,4.41],[1.37,-11.98,6],[1.74,-11.6,7.93],[3.34,8.6,-.12],[3.7,3.92,-1.76],[4.21,.66,-2.37],[4.3,-.08,-2.1],[-1.92,1.52,.46],[-1.16,-5.38,-1.27],[-.28,-11.88,-4.05],[-.07,-12.95,-2.24],[-3.17,8.45,.36],[-4.32,3.38,.9],[-3.96,1.03,3.27],[-4.34,.64,3.57]],[[.03,3.13,0],[.1,5.37,.04],[.12,7.56,-.13],[.27,9,-.39],[.38,10.48,-.62],[1.59,1.09,.76],[1.43,-4.72,4.53],[1.39,-11.84,6.56],[1.63,-11.35,8.48],[3.36,8.56,-.13],[3.71,3.92,-1.87],[4.28,.68,-2.57],[4.36,-.09,-2.39],[-1.91,1.5,.43],[-1.15,-5.28,-1.73],[-.33,-11.82,-4.43],[-.12,-12.95,-2.66],[-3.15,8.43,.37],[-4.33,3.38,1.02],[-3.95,1.1,3.46],[-4.29,.72,3.81]],[[.04,3.1,0],[.13,5.34,.03],[.15,7.54,-.14],[.29,8.97,-.39],[.41,10.46,-.62],[1.6,1.07,.8],[1.41,-4.69,4.64],[1.35,-11.76,6.85],[1.57,-11.16,8.75],[3.39,8.53,-.13],[3.72,3.92,-1.95],[4.24,.7,-2.77],[4.32,-.08,-2.63],[-1.89,1.47,.41],[-1.12,-5.14,-2.21],[-.35,-11.73,-4.82],[-.15,-12.92,-3.09],[-3.12,8.4,.35],[-4.32,3.37,1.09],[-3.9,1.17,3.6],[-4.24,.81,3.97]]];var Sn=L,Un=hp.map(s=>s.map(e=>new Sn(...e))),Br=(s,e=13)=>180-180/Math.PI*s[e].clone().sub(s[e+1]).angleTo(s[e+2].clone().sub(s[e+1]));function up(s){let e=new Ye,t=new Ye;e.add(t),t.scale.setScalar(.224);let n=new Ye;t.add(n);let i=Un[0].map(q=>q.clone()),r=new Sn,o=new Sn(0,1,0),a=new et({color:11788799}),c=new et({color:16755798}),l=[],h=[],u=new ht({transparent:!0,depthWrite:!1,blending:Et,uniforms:{burst:{value:0},time:{value:0},ratio:{value:Math.min(devicePixelRatio,2)}},vertexShader:`uniform float burst,time,ratio;
      varying float hue;attribute vec3 scatter;
      void main(){
        vec4 a=modelMatrix*vec4(position,1.);
        hue=.16+.67*abs(scatter.x)+.42*pow(.5+.5*cos(3.1*a.y-time*4.),9.);
        a.xyz+=scatter*burst*(1.2+.12*sin(time+scatter.x*5.));
        gl_Position=projectionMatrix*viewMatrix*a;gl_PointSize=ratio*(1.1+hue*.88);
      }`,fragmentShader:`varying float hue;uniform float burst;
      void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(.18,.65,1.),vec3(.78,1.,1.),hue),(.56-.435*burst)*(1.-smoothstep(.2,.5,r)));}`}),f=24,d=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296;function g(q,K,Ie,Se=1,Pe=0){let W=[],$=[],xe=i[q].distanceTo(i[K]),Ne=Math.ceil(xe*7);for(let Me=0;Me<=Ne;Me++){let Ee=Me/Ne,Le=Ee*(Ie.length-1),ve=Math.floor(Le),me=mt.lerp(Ie[ve],Ie[ve+1]??Ie[ve],Le-ve),Ue=Math.max(9,Math.ceil(me*49));for(let Xe=0;Xe<Ue;Xe++){let nt=(Xe+d()*.32)*Math.PI*2/Ue;W.push(me*Math.cos(nt),Ee*xe,me*Math.sin(nt)*Se+Pe),$.push(d()*2-1,d()*2-1,d()*2-1)}}let De=new je;De.setAttribute("position",new Ge(W,3)),De.setAttribute("scatter",new Ge($,3));let _e=new Nt(De,u);_e.frustumCulled=!1,t.add(_e),l.push([q,K,_e]);let Fe=q===13||q===14?c:a,F=new Qe(new At(.052,.052,1,8),Fe);n.add(F),h.push([q,K,F])}i.push(new Sn,new Sn);function x(q=i){q[21].copy(q[4]).add(new Sn(0,2.84,.36)),q[22].lerpVectors(q[5],q[13],.5).y-=.64}x(),g(22,0,[1.6,2.61,2.62,2.35],.75),g(0,3,[2.32,2.39,2.79,3.04,3.16,.99],.645,.25),g(3,4,[.89,.8,.92]),g(4,21,[.84,1.24,1.33,1.29,1.07,.21],1.24,.44);for(let q of[5,13])g(q,q+1,[1.28,1.31,1.21,.97,.79,.84]),g(q+1,q+2,[.82,.96,1,.72,.53,.48]),g(q+2,q+3,[.58,.67,.73,.6],.72),g(q+4,q+5,[.82,.89,.79,.65,.58]),g(q+5,q+6,[.61,.65,.52,.36]),g(q+6,q+7,[.38,.52,.37],.68);let m=i.map((q,K)=>{let Ie=new Qe(new Gt(K===14?.35:.17,14,10),[13,14,15].includes(K)?c:a);return n.add(Ie),Ie}),p=new je,b=new _t(new Float32Array(81),3);p.setAttribute("position",b),p.setIndex(Array.from({length:25},(q,K)=>[0,K+1,K+2]).flat());let S=new Qe(p,new et({color:16756051,transparent:!0,opacity:.58,side:Lt,depthWrite:!1}));S.frustumCulled=!1,n.add(S);let v=new Sn,T=new Sn,_=new Sn,y=new Lo(8,22,4547972,2376545);y.position.y=-3.07,y.material.transparent=!0,y.material.opacity=.42,e.add(y);let E=document.querySelector("#marker"),M=document.querySelector("#other-marker"),w=document.querySelector("#left-angle");document.querySelector("#other-trace").setAttribute("d",Un.map((q,K)=>(K?"L":"M")+K*320/(Un.length-1)+" "+(72-Br(q,5))).join(" ")),document.querySelector("#trace").setAttribute("d",Un.map((q,K)=>(K?"L":"M")+K*320/(Un.length-1)+" "+(72-Br(q))).join(" "));let D=document.querySelector("#phase"),B=document.querySelector("#angle"),O=document.querySelector("#cursor"),Y=.18,V=!matchMedia("(prefers-reduced-motion:reduce)").matches,J=!1,G=document.querySelector("#play");function N(q){V=!q,G.dataset.paused=String(q),G.textContent=q?"Play walk":"Pause walk",s()}let H=[13,5].map((q,K)=>{let Ie=Un.map(W=>Br(W,q)),Se=Math.max(...Ie),Pe=Ie.indexOf(Se);return{hip:q,angle:Se,index:Pe,phase:Pe/(Un.length-1),name:K?"Left":"Right",color:K?9558783:16758634}}),[ce,de]=H,se=q=>Math.round(q)+"\xB0",k=new Ye;k.visible=!1,e.add(k);function z({hip:q,index:K,color:Ie}){let Se=new Ye;k.add(Se);let Pe=Un[K].map(Ue=>Ue.clone());Pe.push(new Sn,new Sn),x(Pe);let W=[],$=new Sn,xe=new bt,Ne=new et({color:Ie}),De=new et({color:Ie,transparent:!0,opacity:.48,depthWrite:!1});for(let[Ue,Xe,nt]of l){let st=new Sn().subVectors(Pe[Xe],Pe[Ue]),cn=st.length();xe.setFromUnitVectors(o,st.normalize());let Qt=nt.geometry.getAttribute("position");for(let bi=0;bi<Qt.count;bi++)$.fromBufferAttribute(Qt,bi).applyQuaternion(xe).add(Pe[Ue]),W.push($.x,$.y,$.z);let us=Ue===q||Ue===q+1,Nn=us?.094:.049,ri=new Qe(new At(Nn,Nn,cn,8),us?Ne:De);ri.quaternion.copy(xe),ri.position.lerpVectors(Pe[Ue],Pe[Xe],.5),Se.add(ri)}let _e=new je;_e.setAttribute("position",new Ge(W,3));let Fe=new Nt(_e,new En({color:Ie,size:1.34,sizeAttenuation:!1,transparent:!0,opacity:.19,depthWrite:!1,blending:Et}));Se.add(Fe),Pe.forEach((Ue,Xe)=>{let nt=Xe>=q&&Xe<=q+2,st=new Qe(new Gt(nt?.33:.16,12,10),nt?Ne:De);st.position.copy(Ue),Se.add(st)});let F=Pe[q+1],Me=F.clone().sub(Pe[q]).normalize(),Ee=Pe[q+2].clone().sub(F).normalize(),Le=Array.from({length:27},(Ue,Xe)=>Me.clone().lerp(Ee,Xe/26).setLength(3.1).add(F)),ve=new je().setFromPoints([F,...Le]);ve.setIndex(Array.from({length:26},(Ue,Xe)=>[0,Xe+1,Xe+2]).flat()),Se.add(new Qe(ve,new et({color:Ie,transparent:!0,opacity:.47,side:Lt,depthWrite:!1}))),Se.add(new Qe(new Oi(new ui(Le),28,.069,6),Ne));let me=new Ui(new je().setFromPoints([F,Me.multiplyScalar(4.6).add(F)]),new wo({color:Ie,dashSize:.32,gapSize:.19}));return me.computeLineDistances(),Se.add(me),{pose:Se,cloud:Fe}}let U=document.createElement("button");U.id="compare-peaks",U.type="button",U.setAttribute("aria-pressed","false"),U.textContent="Compare peaks";let ee=document.querySelector("#peak"),pe=ee.textContent;ee.setAttribute("aria-label",pe);let ye=document.createElement("span"),Ae=document.createElement("span");ye.className="full-peak",ye.textContent=pe,Ae.className="short-peak",Ae.textContent="Right knee peak",ee.replaceChildren(ye,Ae),ee.after(U);let Oe=document.createElement("div");Oe.id="peak-finding",Oe.hidden=!0,Oe.setAttribute("role","status");let Ze=Br(Un[ce.index],de.hip);Oe.textContent="When the right knee reaches "+se(ce.angle)+", the left is at "+se(Ze)+". The left peaks later at "+se(de.angle)+".",document.querySelector("#engineering").append(Oe);let P=O.cloneNode(!1);P.id="left-peak-cursor",O.after(P);let Z=document.querySelector("#lab"),ie=document.querySelector("#model"),ae=H.map(q=>{let K=document.createElement("span");return K.className="peak-tag",K.hidden=!0,K.setAttribute("aria-hidden","true"),K.textContent=q.name+" "+se(q.angle),K.style.color="#"+q.color.toString(16),ie.append(K),K}),ne=new bt,ge=new Sn,fe=document.querySelector("#progressNote"),Te=document.querySelector("#space"),ke=!1,We,I=!1,A=0;function X(q){ke!==q&&(q&&(We??=H.map(z),I=V,N(!0),fe.textContent="",B.textContent=se(ce.angle),w.textContent=se(de.angle),M.setAttribute("cx",de.phase*320),M.setAttribute("cy",72-de.angle),E.setAttribute("cx",ce.phase*320),E.setAttribute("cy",72-ce.angle),O.setAttribute("transform","translate("+ce.phase*320+" 0)"),P.setAttribute("transform","translate("+de.phase*320+" 0)")),ke=q,A=0,U.setAttribute("aria-pressed",String(q)),U.textContent=q?"Back to stride":"Compare peaks",Z.classList.toggle("paired",q),ae.forEach(K=>K.hidden=!q),Oe.hidden=!q,t.visible=!q,k.visible=q,s())}U.onclick=()=>{X(!ke),ke||N(!I)},e.addEventListener("removed",()=>{ke&&(X(!1),N(!I))});function re(q,K){A=K?1:A+(1-A)*Math.min(1,2.3*q);let Ie=ie.clientHeight,Se=ie.clientWidth/Math.max(1,Ie),Pe=mt.clamp(Se*1.71,1.22,2.15),W=mt.clamp(Se*.93,.68,.86);e.getWorldQuaternion(ne).invert(),We.forEach(({pose:$,cloud:xe},Ne)=>{$.position.set((Ne?1:-1)*Pe*A,-.12,0).applyQuaternion(ne),$.scale.setScalar(.224*W),xe.material.opacity=(J?.034:.19)*mt.clamp(Ie/360,.39,1)})}return e.userData.project=q=>{if(!ke)return;let K=ie.getBoundingClientRect(),Ie=Te.getBoundingClientRect();We.forEach(({pose:Se},Pe)=>{Se.getWorldPosition(ge).project(q),ae[Pe].style.left=Ie.left-K.left+Ie.width*(1+ge.x)/2+"px",ae[Pe].style.opacity=String(Math.max(0,2*A-1))})},N(!V),D.oninput=()=>{X(!1),fe.textContent="",Y=+D.value/1e3,N(!0)},G.onclick=()=>{X(!1),fe.textContent="",N(V)},e.userData.open=q=>{J=q,s()},e.userData.peak=()=>(X(!1),Y=ce.phase,N(!0),Math.round(ce.angle)),e.userData.playing=()=>V,e.userData.settled=()=>ke?A>.999:Math.abs(u.uniforms.burst.value-Number(J))<.001,e.userData.animate=(q,K,Ie,Se,Pe)=>{if(ke){re(K,Pe);return}V&&(Y=(Y+Se*.56)%1);let W=Y*(Un.length-1),$=Math.floor(W);Un[$].forEach((_e,Fe)=>i[Fe].lerpVectors(_e,Un[Math.min(Un.length-1,$+1)][Fe],W-$)),x();for(let[_e,Fe,F]of l)F.position.copy(i[_e]),F.quaternion.setFromUnitVectors(o,r.subVectors(i[Fe],i[_e]).normalize());h.forEach(([_e,Fe,F],Me)=>{F.position.lerpVectors(i[_e],i[Fe],.5),F.quaternion.copy(l[Me][2].quaternion),F.scale.y=i[_e].distanceTo(i[Fe])}),m.forEach((_e,Fe)=>_e.position.copy(i[Fe])),v.subVectors(i[14],i[13]).normalize(),T.subVectors(i[15],i[14]).normalize(),S.position.copy(i[14]);for(let _e=0;_e<=25;_e++)_.lerpVectors(v,T,_e/25).setLength(2.15),b.setXYZ(_e+1,_.x,_.y,_.z);b.needsUpdate=!0;let xe=u.uniforms;xe.time.value=q,xe.burst.value+=((J?1:0)-xe.burst.value)*K,n.visible=xe.burst.value>.15;let Ne=Br(i),De=Br(i,5);D.value=Y*1e3,B.textContent!==se(Ne)&&(B.textContent=se(Ne)),w.textContent!==se(De)&&(w.textContent=se(De)),M.setAttribute("cx",Y*320),M.setAttribute("cy",72-De),E.setAttribute("cx",Y*320),E.setAttribute("cy",72-Ne),O.setAttribute("transform","translate("+Y*320+" 0)")},e}var tv=[[-.49,.34,.52],[-.045,-.26,-.096],[0,1.08,0],[.127,-.23,0],[.034,-.18,.098],[0,0,0],[0,0,0],[-.34,-.58,-.94],[0,0,0]],nv=[null,[.72,.19,.12,-1.5,.86,890],[0,0,0,0,.99,880],[-.47,0,0,-1.3,.87,1260],[Math.PI*1.47,-.36,.85,.12,.55,1340],[.12,0,0,0,.93,980],null,[-.14,.21,-9,-3.6,.42,1800],[.48,0,0,-1.15,.94,1160]],iv=[null,Hd,up,Wd,Yd,Xd,null,null,null];function _M(s,e,t,n,i,r){let o=new Yc({canvas:s,alpha:!0,antialias:!0}),a=matchMedia("(pointer:coarse) and (hover:none)"),c=()=>t.matches||a.matches;o.shadowMap.type=ja;let l=new Qn,h=new Mt(30,1,1,90);h.position.z=26,l.environment=kd(),l.environmentIntensity=.9;let u=new Ye,f=new Ye;l.add(u),u.add(f);let d=[];for(let[W,$,xe,Ne,De]of[[16773853,2.55,4,6,4],[16760952,4.3,3,5,-5],[9747967,1.38,-5,-1,1]]){let _e=new $t(W,$);if(xe===4){_e.castShadow=!0;let Fe=c()?1024:1536;_e.shadow.mapSize.set(Fe,Fe),Object.assign(_e.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:19}),_e.shadow.normalBias=.006,_e.shadow.bias=-18e-5}d.push(_e),_e.position.set(xe,Ne,De),l.add(_e)}l.add(new Hi(14018559,8740683,.55));let g=d[0],x=g.shadow,m=g.target,p=new $e,b=new $e,S=new L(0,1,0),v=!1;x.autoUpdate=!1;let T=[],_,y,E=!1,M=0,w,C,D=()=>O===6,B,O=0,Y=0,V=0,J=0,G=0,N,H=!1,ce=0,de=0,se=0,k=0,z=0,U=0,ee=1,pe=1,ye=1,Ae=0,Oe=0;function Ze(W){W>250||W<14||E||n.matches||(Ae=W>23?Ae+1:Math.max(0,Ae-1),Oe=W<19?Oe+1:0,Ae>=10&&ye>.65?(ye=Math.max(.65,ye-.15),Ae=Oe=0,ie()):Oe>=150&&ye<1&&(ye=Math.min(1,ye+.1),Oe=Ae=0,ie()))}let P=()=>O===3&&s.parentElement?.id==="club-tower",Z=()=>{!Y&&!H&&!document.hidden&&(i.hidden||P())&&(Y=requestAnimationFrame(I))};function ie(){let W=s.clientWidth,$=s.clientHeight,xe=c();if(!W||!$)return;let De=y||D()||O===0||O===8?xe?9e5:26e5:xe?145e4:39e5,_e=Math.min(devicePixelRatio||1,2,Math.sqrt(De/(W*$)))*ye;if((o.getPixelRatio()!==_e||s.width!==Math.floor(W*_e)||s.height!==Math.floor($*_e))&&o.setDrawingBufferSize(W,$,_e),y||!O||O>=7||D()||!P()&&(!i.hidden||document.body.dataset.mode!=="scene")){Z();return}let Fe=s.getBoundingClientRect(),F=P()?Fe:e.getBoundingClientRect(),Me=F.left+F.width/2-Fe.left,Ee=F.top+F.height/2-Fe.top,Le=[[17.8,11.8],[3.6,6.3],[5.2,6.4],[7.5,7.85],[5.12,6.76],[5.85,5.95],[76,142],[7.55,6.86],[8.8,7.25]][O],ve=Math.min(F.width/Le[0],F.height/Le[1]);h.fov=2*Math.atan($/(52*ve))*180/Math.PI,h.setViewOffset(W,$,W*.5-Me,$*.5-Ee,W,$),h.updateProjectionMatrix(),Z()}let ae=[0,.6,1,4,5.5,6.6,8.3,10.8,13.2,15,19.6,20.2],ne=0,ge=!1,fe,Te;function ke(){if(!Te){let W=c()||o.capabilities.maxTextureSize<6144,$=W?"night-mobile.webp":"night.webp";Te=new Vi().load("./assets/orbit/"+$,Z),Te.wrapS=Vt,Te.anisotropy=W?2:4}return Te}function We(){if(_.active()||ge||ne===ae.length&&!Te.image)return;let W=o.getViewport(new ct);o.setViewport(0,0,96,60);try{let $=Math.min(ne+2,ae.length);for(;ne<$;)_.draw(o,G,0,!1,ae[ne++]);ne===ae.length&&Te.image&&(o.initTexture(Te),ge=!0)}finally{o.setViewport(W)}}function I(W){if(Y=0,H||document.hidden||!i.hidden&&!P()||!B&&!y)return;let $=n.matches,xe=Math.min(y?.12:O===0||D()?.13:.05,(W-V)/1e3);if(!$&&W-V<14){Z();return}if(Ze(W-V),V=W,$||(G+=xe),y){E?y.draw(o,M,0,$):(M+=xe,y.draw(o,M,xe,$),Z());return}if(O===8){C.draw(o,G,xe,$),document.body.classList.add("ready"),$||Z();return}if(!O||D()){D()&&!$&&We(),fe&&(ge||$||W>=fe.deadline)&&(_.lift(),fe.ignition?.(),fe=null);let Xe=_.draw(o,G,xe,$);document.body.classList.add("ready"),D()&&Xe>0&&s.dispatchEvent(new CustomEvent("arrival",{detail:Xe})),(!$||fe||D()&&_.active())&&Z();return}let Ne=$?1:1-Math.exp(-xe*9);ce+=(se-ce)*Ne,de+=(k-de)*Ne,ee+=(pe-ee)*Ne;let[De,_e,Fe,F,Me,Ee]=nv[O],Le=$?1:mt.clamp((W-J)/Ee,0,1),ve=Math.pow(1-Le,3),me=$||N||O===5||O===6||O===2?0:1;if(f.rotation.set(de+me*(Math.sin(G*.48)*.038+U*.15),ce+me*(Math.sin(G*.39)*.084+z*.23)+ve*De,ve*_e,"YXZ"),u.position.y=me*.052*Math.sin(G*.96)+ve*F,u.position.x=ve*Fe,u.scale.setScalar((1-ve*(1-Me))*ee),O===3&&(B.rotation.y=-.21+me*.115*Math.sin(G*.38)),B.userData.animate?.(G,$?1:Ne*.55,Le,xe,$),B.userData.failed){H=!0,s.hidden=!0,r();return}if(B.userData.loading){o.clear(),J=W;return}O===3&&(v?(B.updateWorldMatrix(!0,!1),x.matrix.multiplyMatrices(p,b.copy(B.matrixWorld).invert())):x.needsUpdate=!0),o.render(l,h),O===3&&!v&&(p.multiplyMatrices(x.matrix,B.matrixWorld),v=!0),B.userData.project?.(h),document.body.classList.add("ready");let Ue=O===2&&!B.userData.playing()&&Le===1&&B.userData.settled()&&Math.abs(se-ce)+Math.abs(k-de)+Math.abs(pe-ee)<1e-4;(!$&&!Ue||B.userData.playing?.())&&Z()}function A(){O||_?.reset(),O===8&&C?.reset(),k=se=z=U=0,pe=1,document.body.classList.remove("turned"),Z()}let X=new Map;function re(W){if(X.clear(),fe=null,W===0&&D()&&!y&&_?.active()&&i.hidden){O=0,N=null,Z();return}if(document.body.classList.remove("ready"),O=W,o.shadowMap.enabled=W===3,ye=1,Ae=Oe=0,B?.isObject3D&&f.remove(B),Se(),N=null,O===7||O===3&&!P()&&!document.body.classList.contains("quad")){B=null,document.body.classList.add("ready");return}if(O===8){C??=$d(l.environment,Z),B=C,C.enter(),ie();return}if(!O||D()){_??=lp(l.environment,ke(),Z),B=_,D()?_.enter():_.finish(),V=performance.now(),N=null,ie();return}B=T[W]??=iv[W](Z,W===5?ke():void 0),f.add(B),B.rotation.set(...tv[W],"ZYX"),W===3?(B.add(g),g.target=B,g.position.set(4,6,5).applyAxisAngle(S,.21)):(l.add(g),g.target=m,g.position.set(4,6,5)),W===2&&B.userData.open(!1),d[0].intensity=W===3?1.72:2.55,d[1].intensity=W===3?2.2:4.3,J=performance.now(),ee=1,ce=de=0,N=null,A(),ie()}function q(W,$,xe=0){if(!O){_.move(W,$,xe),document.body.classList.add("turned");return}if(O===8||D()){B.move(W,$),Z();return}k=mt.clamp(k+$,-1.34,1.34),se+=W,document.body.classList.toggle("turned",Math.abs(k)+Math.abs(se)>.25),Z()}e.onpointerdown=W=>{W.button!==0||y||(e.setPointerCapture(W.pointerId),!O&&W.pointerType==="touch"&&X.set(W.pointerId,{x:W.clientX,y:W.clientY}),N={x:W.clientX,y:W.clientY,id:W.pointerId,distance:0})},e.onpointermove=W=>{if(!O&&X.has(W.pointerId)){let xe=X.get(W.pointerId);if(X.size===2){let Ne=[...X.values()].find(Le=>Le!==xe),De=xe.x-Ne.x,_e=xe.y-Ne.y,Fe=W.clientX-Ne.x,F=W.clientY-Ne.y,Me=Math.hypot(De,_e),Ee=Math.hypot(Fe,F);if(Me>12&&Ee>12&&(q(0,0,Math.atan2(_e*Fe-De*F,De*Fe+_e*F)),document.body.classList.contains("detail"))){let Le=document.querySelector("#magnify");pe=mt.clamp(pe*Ee/Me,.65,2),Le.value=Math.round(pe*100),_.zoom(pe)}xe.x=W.clientX,xe.y=W.clientY;return}xe.x=W.clientX,xe.y=W.clientY}if(N?.id!==W.pointerId)return;let $=O?(t.matches?.013:.0075)/ee*(O===5?.32:1):Math.PI/Math.max(180,e.clientWidth*.54);N.distance+=Math.hypot(W.clientX-N.x,W.clientY-N.y),!O&&W.shiftKey?q(0,0,-(W.clientX-N.x)*$):q((W.clientX-N.x)*$,(W.clientY-N.y)*$),N.x=W.clientX,N.y=W.clientY};let K=new Po;e.onpointerup=W=>{if(N?.id!==W.pointerId||N.distance>6)return;if(O===8){e.dispatchEvent(new Event("inspect"));return}if(!O||D()||!B)return;let $=s.getBoundingClientRect();K.setFromCamera({x:2*(W.clientX-$.left)/$.width-1,y:1-2*(W.clientY-$.top)/$.height},h);let xe=K.intersectObject(B,!0)[0];xe&&e.dispatchEvent(new CustomEvent("inspect",{detail:{display:xe.object===B.userData.display,uv:xe.uv}}))},e.onlostpointercapture=W=>{X.delete(W.pointerId);let[$]=X;N=$?{id:$[0],...$[1],distance:10}:null,Z()};let Ie=new ResizeObserver(ie);Ie.observe(s),Ie.observe(e),document.addEventListener("visibilitychange",Z),n.addEventListener("change",()=>{z=U=0,Z()}),s.addEventListener("webglcontextlost",()=>{H=!0,Ie.disconnect(),s.hidden=!0,r()});function Se(){y?.leave(),y=null,E=!1}function Pe(W,$){Se(),ye=1,Ae=Oe=0,o.shadowMap.enabled=!1,M=0,y=w??=Jd(l.environment,c()),y.enter("hockey",W,$),E=!0,V=performance.now(),ie(),Z()}return{show:re,reset:A,startGame:Pe,leave:Se,finish(){fe=null,_?.finish(),Z()},pause(W){E=W,V=performance.now(),Z()},move(W,$,xe){E||y?.pointer(W,$,xe)},steer(W,$){(!E||!$)&&y?.key(W,$)},bells(W){T[3]?.userData.bells(W),Z()},role(W){C?.select(W),Z()},edition(W){B?.userData?.edition?.(W),Z()},collect(){B?.userData?.collect?.()},peak(){return B?.userData?.peak?.()},lift(W){fe={ignition:W,deadline:performance.now()+1600},Z()},select(W){A(),B?.userData?.select?.(W)},flip(){se=Math.round(se/Math.PI)*Math.PI+Math.PI,k=0,Z()},zoom(W){pe=W,O||_?.zoom(W),Z()},open(W){B?.userData?.open?.(W),Z()},hover(W,$){z=W,U=$},screen(W,$){B?.userData?.screen?.(W,$),Z()},key(W){W==="Enter"||W==="Escape"?A():!O&&["q","e"].includes(W)?q(0,0,W==="q"?.22:-.22):q(W==="ArrowRight"?.28:W==="ArrowLeft"?-.28:0,W==="ArrowDown"?.28:W==="ArrowUp"?-.28:0)}}}export{_M as createStage};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
