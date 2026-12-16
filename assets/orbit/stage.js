var lf=0,Kl=1,hf=2;var Jl=1,Ka=2,gi=3,$n=0,Jt=1,Et=2,ki=0,gs=1,wt=2,$l=3,jl=4,uf=5,es=100,ff=101,df=102,pf=103,mf=104,gf=200,xf=201,vf=202,_f=203,wa=204,Aa=205,yf=206,Mf=207,Sf=208,bf=209,Tf=210,wf=211,Af=212,Ef=213,Rf=214,Ja=0,$a=1,ja=2,xs=3,Qa=4,ec=5,tc=6,nc=7,Ql=0,Cf=1,If=2,Vi=0,Pf=1,Lf=2,Df=3,Uf=4,Nf=5,Ff=6,Of=7,Ul="attached",Bf="detached",eh=300,Rs=301,Cs=302,vr=303,ic=304,Co=306,Vt=1e3,ri=1001,or=1002,Zt=1003,sc=1004;var Is=1005;var Nt=1006,_r=1007;var Cn=1008;var ti=1009,th=1010,nh=1011,yr=1012,rc=1013,ss=1014,Gn=1015,rs=1016,oc=1017,ac=1018,Mr=1020,ih=35902,sh=35899,rh=1021,oh=1022,In=1023,ar=1026,Sr=1027,os=1028,cc=1029,ah=1030,lc=1031;var hc=1033,Io=33776,Po=33777,Lo=33778,Do=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37808,_c=37809,yc=37810,Mc=37811,Sc=37812,bc=37813,Tc=37814,wc=37815,Ac=37816,Ec=37817,Rc=37818,Cc=37819,Ic=37820,Pc=37821,Lc=36492,Dc=36494,Uc=36495,Nc=36283,Fc=36284,Oc=36285,Bc=36286;var vs=2300,_s=2301,Ta=2302,Nl=2400,Fl=2401,Ol=2402,zf=2500;var ch=0,Uo=1,br=2,kf=3200,Vf=3201;var lh=0,Gf=1,Gi="",yt="srgb",Kt="srgb-linear",jr="linear",Mt="srgb";var ms=7680;var Bl=519,Hf=512,Wf=513,Xf=514,hh=515,qf=516,Yf=517,Zf=518,Kf=519,Ea=35044;var uh="300 es",Jn=2e3,Qr=2001;var Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,Zr=Math.PI/180,ys=180/Math.PI;function kn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function fh(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Kr(s,e,t){return(1-t)*s+t*e}function pp(s,e,t,n){return Kr(s,e,1-Math.exp(-t*n))}function mp(s,e=1){return e-Math.abs(fh(s,e*2)-e)}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function vp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _p(s,e){return s+Math.random()*(e-s)}function yp(s){return s*(.5-Math.random())}function Mp(s){s!==void 0&&(vu=s);let e=vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(s){return s*Zr}function bp(s){return s*ys}function Tp(s){return(s&s-1)===0&&s!==0}function wp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ap(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ep(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:Zr,RAD2DEG:ys,generateUUID:kn,clamp:st,euclideanModulo:fh,mapLinear:fp,inverseLerp:dp,lerp:Kr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:xp,randInt:vp,randFloat:_p,randFloatSpread:yp,seededRandom:Mp,degToRad:Sp,radToDeg:bp,isPowerOfTwo:Tp,ceilPowerOfTwo:wp,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Ep,normalize:_t,denormalize:Kn},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let A=Math.sqrt(S),y=Math.atan2(A,p*M);m=Math.sin(m*y)/A,a=Math.sin(a*y)/A}let v=a*M;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new L,_u=new Ct,et=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],S=i[4],v=i[7],A=i[2],y=i[5],T=i[8];return r[0]=o*x+a*M+l*A,r[3]=o*m+a*S+l*y,r[6]=o*p+a*v+l*T,r[1]=c*x+h*M+u*A,r[4]=c*m+h*S+u*y,r[7]=c*p+h*v+u*T,r[2]=f*x+d*M+g*A,r[5]=f*m+d*S+g*y,r[8]=f*p+d*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sl.makeScale(e,t)),this}rotate(e){return this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sl=new et;function dh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jf(){let s=cr("canvas");return s.style.display="block",s}var yu={};function lr(s){s in yu||(yu[s]=!0,console.warn(s))}function $f(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let s={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Kt]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Mu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}var dt=Rp();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vs,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=cr("canvas")),Vs.width=e.width,Vs.height=e.height;let i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rl(i[o].image)):r.push(rl(i[o]))}else r=rl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ip=0,ol=new L,Gt=class s extends Ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ri,i=ri,r=Nt,o=Cn,a=In,l=ti,c=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=kn(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=eh;Gt.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,A=(p+1)/2,y=(h+f)/4,T=(u+x)/4,E=(g+m)/4;return S>v&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=y/n,r=T/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=E/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=E/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Gt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Ko.subVectors(this.max,Fr),Gs.subVectors(e.a,Fr),Hs.subVectors(e.b,Fr),Ws.subVectors(e.c,Fr),Zi.subVectors(Hs,Gs),Ki.subVectors(Ws,Hs),us.subVectors(Gs,Ws);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-us.z,us.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,us.z,0,-us.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-us.y,us.x,0];return!al(t,Gs,Hs,Ws,Ko)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Gs,Hs,Ws,Ko))?!1:(Jo.crossVectors(Zi,Ki),t=[Jo.x,Jo.y,Jo.z],al(t,Gs,Hs,Ws,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],qn=new L,Zo=new Tn,Gs=new L,Hs=new L,Ws=new L,Zi=new L,Ki=new L,us=new L,Fr=new L,Ko=new L,Jo=new L,fs=new L;function al(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){fs.fromArray(s,r);let a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pp=new Tn,Or=new L,cl=new L,pn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(cl)),this.expandByPoint(Or.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new L,ll=new L,$o=new L,Ji=new L,hl=new L,jo=new L,ul=new L,ts=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ll.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=Ji.dot(this.direction),l=-Ji.dot($o),c=Ji.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ll).addScaledVector($o,f),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,r){hl.subVectors(t,e),jo.subVectors(n,e),ul.crossVectors(hl,jo);let o=this.direction.dot(ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(jo.crossVectors(Ji,jo));if(l<0)return null;let c=a*this.direction.dot(hl.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(ul);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Dp)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),$i.crossVectors(n,Sn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),$i.crossVectors(n,Sn)),$i.normalize(),Qo.crossVectors(Sn,$i),i[0]=$i.x,i[4]=Qo.x,i[8]=Sn.x,i[1]=$i.y,i[5]=Qo.y,i[9]=Sn.y,i[2]=$i.z,i[6]=Qo.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],A=n[15],y=i[0],T=i[4],E=i[8],b=i[12],w=i[1],R=i[5],U=i[9],q=i[13],j=i[2],W=i[6],B=i[10],ie=i[14],z=i[3],F=i[7],Z=i[11],te=i[15];return r[0]=o*y+a*w+l*j+c*z,r[4]=o*T+a*R+l*W+c*F,r[8]=o*E+a*U+l*B+c*Z,r[12]=o*b+a*q+l*ie+c*te,r[1]=h*y+u*w+f*j+d*z,r[5]=h*T+u*R+f*W+d*F,r[9]=h*E+u*U+f*B+d*Z,r[13]=h*b+u*q+f*ie+d*te,r[2]=g*y+x*w+m*j+p*z,r[6]=g*T+x*R+m*W+p*F,r[10]=g*E+x*U+m*B+p*Z,r[14]=g*b+x*q+m*ie+p*te,r[3]=M*y+S*w+v*j+A*z,r[7]=M*T+S*R+v*W+A*F,r[11]=M*E+S*U+v*B+A*Z,r[15]=M*b+S*q+v*ie+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,y=t*M+n*S+i*v+r*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/y;return e[0]=M*T,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*T,e[4]=S*T,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*T,e[8]=v*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=l*c,S=l*h,v=l*u,A=n.x,y=n.y,T=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+v)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+p))*y,i[6]=(m+M)*y,i[7]=0,i[8]=(g+S)*T,i[9]=(m-M)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xs.set(i[0],i[1],i[2]).length(),o=Xs.set(i[4],i[5],i[6]).length(),a=Xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yn.copy(this);let c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new L,Yn=new Je,Lp=new L(0,0,0),Dp=new L(1,1,1),$i=new L,Qo=new L,Sn=new L,bu=new Je,Tu=new Ct,en=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,wu=new L,qs=new Ct,Ti=new Je,ea=new L,Br=new L,Np=new L,Fp=new Ct,Au=new L(1,0,0),Eu=new L(0,1,0),Ru=new L(0,0,1),Cu={type:"added"},Op={type:"removed"},Ys={type:"childadded",child:null},fl={type:"childremoved",child:null},bt=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new en,n=new Ct,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new et}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Br,ea,this.up):Ti.lookAt(ea,Br,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Ti),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new L(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new L,wi=new L,dl=new L,Ai=new L,Zs=new L,Ks=new L,Iu=new L,pl=new L,ml=new L,gl=new L,xl=new at,vl=new at,_l=new at,Ri=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),wi.subVectors(n,t),dl.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(wi),l=Zn.dot(dl),c=wi.dot(wi),h=wi.dot(dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return xl.setScalar(0),vl.setScalar(0),_l.setScalar(0),xl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(vl,r.y),o.addScaledVector(_l,r.z),o}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),wi.subVectors(e,t),Zn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Zs.subVectors(i,n),Ks.subVectors(r,n),pl.subVectors(e,n);let l=Zs.dot(pl),c=Ks.dot(pl);if(l<=0&&c<=0)return t.copy(n);ml.subVectors(e,i);let h=Zs.dot(ml),u=Ks.dot(ml);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Zs,o);gl.subVectors(e,r);let d=Zs.dot(gl),g=Ks.dot(gl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ks,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Iu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Iu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Zs,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ta={h:0,s:0,l:0};function yl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=fh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yl(o,r,e+1/3),this.g=yl(o,r,e),this.b=yl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return dt.workingToColorSpace(Qt.copy(this),e),Math.round(st(Qt.r*255,0,255))*65536+Math.round(st(Qt.g*255,0,255))*256+Math.round(st(Qt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,r=Qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=yt){dt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(ta);let n=Kr(ji.h,ta.h,t),i=Kr(ji.s,ta.s,t),r=Kr(ji.l,ta.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Xe;Xe.NAMES=jf;var Bp=0,ln=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=gs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new L,na=new ve,zp=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ea&&(e.usage=this.usage),e}};var to=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=0,Bn=new Je,Ml=new bt,Js=new L,bn=new Tn,zr=new Tn,qt=new L,$e=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?no:to)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(bn.min,zr.min),bn.expandByPoint(qt),qt.addVectors(bn.max,zr.max),bn.expandByPoint(qt)):(bn.expandByPoint(zr.min),bn.expandByPoint(zr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),qt.add(Js)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new L,l[E]=new L;let c=new L,h=new L,u=new L,f=new ve,d=new ve,g=new ve,x=new L,m=new L;function p(E,b,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(x),a[b].add(x),a[w].add(x),l[E].add(m),l[b].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,b=M.length;E<b;++E){let w=M[E],R=w.start,U=w.count;for(let q=R,j=R+U;q<j;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let S=new L,v=new L,A=new L,y=new L;function T(E){A.fromBufferAttribute(i,E),y.copy(A);let b=a[E];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(y,b);let R=v.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,R)}for(let E=0,b=M.length;E<b;++E){let w=M[E],R=w.start,U=w.count;for(let q=R,j=R+U;q<j;q+=3)T(e.getX(q+0)),T(e.getX(q+1)),T(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new At(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new Je,ds=new ts,ia=new pn,Lu=new L,sa=new L,ra=new L,oa=new L,Sl=new L,aa=new L,Du=new L,ca=new L,je=class extends bt{constructor(e=new $e,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Sl.fromBufferAttribute(u,e),o?aa.addScaledVector(Sl,h):aa.addScaledVector(Sl.sub(t),h))}t.add(aa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ia.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ia,Lu)===null||ds.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,A=S;v<A;v+=3){let y=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);i=la(this,p,e,n,c,h,u,y,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=la(this,o,e,n,c,h,u,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,A=S;v<A;v+=3){let y=v,T=v+1,E=v+2;i=la(this,p,e,n,c,h,u,y,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,S=m+1,v=m+2;i=la(this,o,e,n,c,h,u,M,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vp(s,e,t,n,i,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===$n,a),l===null)return null;ca.copy(a),ca.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:s}}function la(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,sa),s.getVertexPosition(l,ra),s.getVertexPosition(c,oa);let h=Vp(s,e,t,n,sa,ra,oa,Du);if(h){let u=new L;Ri.getBarycoord(Du,sa,ra,oa,u),i&&(h.uv=Ri.getInterpolatedAttribute(i,a,l,c,u,new ve)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Ri.getNormal(sa,ra,oa,f.normal),h.face=f,h.barycoord=u}return h}var Bt=class s extends $e{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(x,m,p,M,S,v,A,y,T,E,b){let w=v/T,R=A/E,U=v/2,q=A/2,j=y/2,W=T+1,B=E+1,ie=0,z=0,F=new L;for(let Z=0;Z<B;Z++){let te=Z*R-q;for(let le=0;le<W;le++){let fe=le*w-U;F[x]=fe*M,F[m]=te*S,F[p]=j,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=y>0?1:-1,h.push(F.x,F.y,F.z),u.push(le/T),u.push(1-Z/E),ie+=1}}for(let Z=0;Z<E;Z++)for(let te=0;te<T;te++){let le=f+te+W*Z,fe=f+te+W*(Z+1),G=f+(te+1)+W*(Z+1),k=f+(te+1)+W*Z;l.push(le,fe,k),l.push(fe,G,k),z+=6}a.addGroup(d,z,b),d+=z,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function sn(s){let e={};for(let t=0;t<s.length;t++){let n=Ps(s[t]);for(let i in n)e[i]=n[i]}return e}function Gp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ph(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var zc={clone:Ps,merge:sn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},io=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new L,Uu=new ve,Nu=new ve,gt=class extends io{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Nu),t.subVectors(Nu,Uu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,js=1,Pa=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gt($s,js,e,t);i.layers=this.layers,this.add(i);let r=new gt($s,js,e,t);r.layers=this.layers,this.add(r);let o=new gt($s,js,e,t);o.layers=this.layers,this.add(o);let a=new gt($s,js,e,t);a.layers=this.layers,this.add(a);let l=new gt($s,js,e,t);l.layers=this.layers,this.add(l);let c=new gt($s,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},so=class extends Gt{constructor(e=[],t=Rs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new so(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ki});r.uniforms.tEquirect.value=t;let o=new je(i,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Nt),new Pa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qe=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ro=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wn=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new L,ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mn=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,kr=new L,er=new L,tr=new L,nr=new ve,Vr=new ve,Qf=new Je,ha=new L,Gr=new L,ua=new L,Fu=new ve,bl=new ve,Ou=new ve,An=class extends bt{constructor(e=new mn){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new ns(n,3,0,!1)),Qs.setAttribute("uv",new ns(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;fa(ha.set(-.5,-.5,0),tr,o,er,i,r),fa(Gr.set(.5,-.5,0),tr,o,er,i,r),fa(ua.set(.5,.5,0),tr,o,er,i,r),Fu.set(0,0),bl.set(1,0),Ou.set(1,1);let a=e.ray.intersectTriangle(ha,Gr,ua,!1,kr);if(a===null&&(fa(Gr.set(-.5,.5,0),tr,o,er,i,r),bl.set(0,1),a=e.ray.intersectTriangle(ha,ua,Gr,!1,kr),a===null))return;let l=e.ray.origin.distanceTo(kr);l<e.near||l>e.far||t.push({distance:l,point:kr.clone(),uv:Ri.getInterpolation(kr,ha,Gr,ua,Fu,bl,Ou,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fa(s,e,t,n,i,r){nr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Vr.x=r*nr.x-i*nr.y,Vr.y=i*nr.x+r*nr.y):Vr.copy(nr),s.copy(e),s.x+=Vr.x,s.y+=Vr.y,s.applyMatrix4(Qf)}var Bu=new L,zu=new at,ku=new at,qp=new L,Vu=new Je,da=new L,Tl=new pn,Gu=new Je,wl=new ts,oo=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(i),e.ray.intersectsSphere(Tl)!==!1&&(Gu.copy(i).invert(),wl.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zu.fromBufferAttribute(i.attributes.skinIndex,e),ku.fromBufferAttribute(i.attributes.skinWeight,e),Bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ku.getComponent(r);if(o!==0){let a=zu.getComponent(r);Vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qp.copy(Bu).applyMatrix4(Vu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},dr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jn=class extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Zt,h=Zt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new Je,Yp=new Je,ao=class s{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yp;Hu.multiplyMatrices(a,t[r]),Hu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jn(t,e,e,In,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new dr),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},is=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Je,Wu=new Je,pa=[],Xu=new Tn,Zp=new Je,Hr=new je,Wr=new pn,Pi=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Xu.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Wr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),Wu.multiplyMatrices(n,ir),Hr.matrixWorld=Wu,Hr.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(i*this.count),i,this.count,os,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Al=new L,Kp=new L,Jp=new et,zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Al.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Al),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),i=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new pn,$p=new ve(.5,.5),ma=new L,pr=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],S=r[13],v=r[14],A=r[15];if(i[0].setComponents(c-o,d-h,p-g,A-M).normalize(),i[1].setComponents(c+o,d+h,p+g,A+M).normalize(),i[2].setComponents(c+a,d+u,p+x,A+S).normalize(),i[3].setComponents(c-a,d-u,p-x,A-S).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,d-f,p-m,A-v).normalize();else if(i[4].setComponents(c-l,d-f,p-m,A-v).normalize(),t===Jn)i[5].setComponents(c+l,d+f,p+m,A+v).normalize();else if(t===Qr)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=$p.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ma.x=i.normal.x>0?e.max.x:e.min.x,ma.y=i.normal.y>0?e.max.y:e.min.y,ma.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ci=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Da=new L,Ua=new L,qu=new Je,Xr=new ts,ga=new pn,El=new L,Yu=new L,Li=class extends bt{constructor(e=new $e,t=new ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Da.fromBufferAttribute(t,i-1),Ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Da.distanceTo(Ua);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;qu.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),S=xa(this,e,Xr,l,p,M,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=xa(this,e,Xr,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=xa(this,e,Xr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=xa(this,e,Xr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Da.fromBufferAttribute(a,i),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Da,Ua,El,Yu)>n)return;El.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(El);if(!(c<e.near||c>e.far))return{distance:c,point:Yu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Zu=new L,Ku=new L,li=class extends Li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zu.fromBufferAttribute(t,i),Ku.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zu.distanceTo(Ku);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends Li{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},En=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ju=new Je,zl=new ts,va=new pn,_a=new L,Ft=class extends bt{constructor(e=new $e,t=new En){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Ju.copy(i).invert(),zl.copy(e.ray).applyMatrix4(Ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);_a.fromBufferAttribute(u,m),$u(_a,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)_a.fromBufferAttribute(u,g),$u(_a,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(s,e,t,n,i,r,o){let a=zl.distanceSqToPoint(s);if(a<t){let l=new L;zl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hn=class extends Gt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends Gt{constructor(e,t,n=ss,i,r,o,a=Zt,l=Zt,c,h=ar,u=1){if(h!==ar&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ho=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ss=class s extends $e{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class s extends $e{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function M(){let v=new L,A=new L,y=0,T=(t-e)/n;for(let E=0;E<=r;E++){let b=[],w=E/r,R=w*(t-e)+e;for(let U=0;U<=i;U++){let q=U/i,j=q*l+a,W=Math.sin(j),B=Math.cos(j);A.x=R*W,A.y=-w*n+m,A.z=R*B,u.push(A.x,A.y,A.z),v.set(W,T,B).normalize(),f.push(v.x,v.y,v.z),d.push(q,1-w),b.push(g++)}x.push(b)}for(let E=0;E<i;E++)for(let b=0;b<r;b++){let w=x[b][E],R=x[b+1][E],U=x[b+1][E+1],q=x[b][E+1];(e>0||b!==0)&&(h.push(w,R,q),y+=3),(t>0||b!==r-1)&&(h.push(R,U,q),y+=3)}c.addGroup(p,y,0),p+=y}function S(v){let A=g,y=new ve,T=new L,E=0,b=v===!0?e:t,w=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let R=g;for(let U=0;U<=i;U++){let j=U/i*l+a,W=Math.cos(j),B=Math.sin(j);T.x=b*B,T.y=m*w,T.z=b*W,u.push(T.x,T.y,T.z),f.push(0,w,0),y.x=W*.5+.5,y.y=B*.5*w+.5,d.push(y.x,y.y),g++}for(let U=0;U<i;U++){let q=A+U,j=R+U;v===!0?h.push(j,j+1,q):h.push(j+1,j,q),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Je;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends mr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ya=new L,Rl=new mh,Cl=new mh,Il=new mh,hi=class extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ya.subVectors(i[0],i[1]).add(i[0]),c=ya);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ya.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Cl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Il.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Il.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Rl.calc(l),Cl.calc(l),Il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ju(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function jp(s,e){let t=1-s;return t*t*e}function Qp(s,e){return 2*(1-s)*s*e}function em(s,e){return s*s*e}function Jr(s,e,t,n){return jp(s,e)+Qp(s,t)+em(s,n)}function tm(s,e){let t=1-s;return t*t*t*e}function nm(s,e){let t=1-s;return 3*t*t*s*e}function im(s,e){return 3*(1-s)*s*s*e}function sm(s,e){return s*s*s*e}function $r(s,e,t,n,i){return tm(s,e)+nm(s,t)+im(s,n)+sm(s,i)}var uo=class extends Rn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(e,i.x,r.x,o.x,a.x),$r(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Rn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(e,i.x,r.x,o.x,a.x),$r(e,i.y,r.y,o.y,a.y),$r(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends Rn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Rn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y),Jr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ju(a,l.x,c.x,h.x,u.x),ju(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:hi,CubicBezierCurve:uo,CubicBezierCurve3:Fa,EllipseCurve:mr,LineCurve:fo,LineCurve3:Oa,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),za=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ba[i.type]().fromJSON(i))}return this}},Di=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new po(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new uo(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new mr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tn=class extends Di{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Di().fromJSON(i))}return this}};function rm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ed(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hm(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xo(r,o,t,a,l,c,0),o}function ed(s,e,t,n,i){let r;if(i===Mm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Qu(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Qu(o/n|0,s[o],s[o+1],r);return r&&gr(r,r.next)&&(_o(r),r=r.next),r}function bs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||Rt(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&mm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?am(s,n,i,r):om(s)){e.push(l.i,s.i,c.i),_o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=cm(bs(s),e),xo(s,e,t,n,i,r,2)):o===2&&lm(s,e,t,n,i,r):xo(bs(s),e,t,n,i,r,1);break}}}function om(s){let e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Yr(i,a,r,l,o,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function am(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Rt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=kl(d,g,e,t,n),M=kl(x,m,e,t,n),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=p&&v&&v.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Yr(a,h,l,u,c,f,S.x,S.y)&&Rt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Yr(a,h,l,u,c,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==i&&S!==o&&Yr(a,h,l,u,c,f,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Yr(a,h,l,u,c,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function cm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!gr(n,i)&&nd(n,t,t.next,i)&&vo(n,i)&&vo(i,n)&&(e.push(n.i,t.i,i.i),_o(t),_o(t.next),t=s=i),t=t.next}while(t!==s);return bs(t)}function lm(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vm(o,a)){let l=id(o,a);o=bs(o,o.next),l=bs(l,l.next),xo(o,e,t,n,i,r,0),xo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=ed(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(xm(c))}i.sort(um);for(let r=0;r<i.length;r++)t=fm(i[r],t);return t}function um(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function fm(s,e){let t=dm(s,e);if(!t)return e;let n=id(t,s);return bs(n,n.next),bs(t,t.next)}function dm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(gr(s,t))return t;do{if(gr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&td(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);vo(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&pm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function pm(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function mm(s,e,t,n){let i=s;do i.z===0&&(i.z=kl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gm(i)}function gm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function kl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function xm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function td(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Yr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&td(s,e,t,n,i,r,o,a)}function vm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_m(s,e)&&(vo(s,e)&&vo(e,s)&&ym(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||gr(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function gr(s,e){return s.x===e.x&&s.y===e.y}function nd(s,e,t,n){let i=Sa(Rt(s,e,t)),r=Sa(Rt(s,e,n)),o=Sa(Rt(t,n,s)),a=Sa(Rt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ma(s,t,e)||r===0&&Ma(s,n,e)||o===0&&Ma(t,s,n)||a===0&&Ma(t,e,n))}function Ma(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sa(s){return s>0?1:s<0?-1:0}function _m(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vo(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function ym(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function id(s,e){let t=Vl(s.i,s.x,s.y),n=Vl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qu(s,e,t,n){let i=Vl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Gl=class{static triangulate(e,t,n=2){return rm(e,t,n)}},oi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ef(e),tf(n,e);let o=e.length;t.forEach(ef);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,tf(n,t[l]);let a=Gl.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ef(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function tf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Qn=class s extends $e{constructor(e=new tn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ge(i,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Sm,S,v=!1,A,y,T,E;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,A=p.computeFrenetFrames(h,!1),y=new L,T=new L,E=new L),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(c),w=b.shape,R=b.holes;if(!oi.isClockWise(w)){w=w.reverse();for(let re=0,ne=R.length;re<ne;re++){let Q=R[re];oi.isClockWise(Q)&&(R[re]=Q.reverse())}}function q(re){let Q=10000000000000001e-36,ee=re[0];for(let ge=1;ge<=re.length;ge++){let me=ge%re.length,we=re[me],Ve=we.x-ee.x,ke=we.y-ee.y,I=Ve*Ve+ke*ke,_=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ee.x),Math.abs(ee.y)),D=Q*_*_;if(I<=D){re.splice(me,1),ge--;continue}ee=we}}q(w),R.forEach(q);let j=R.length,W=w;for(let re=0;re<j;re++){let ne=R[re];w=w.concat(ne)}function B(re,ne,Q){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ne,Q)}let ie=w.length;function z(re,ne,Q){let ee,ge,me,we=re.x-ne.x,Ve=re.y-ne.y,ke=Q.x-re.x,I=Q.y-re.y,_=we*we+Ve*Ve,D=we*I-Ve*ke;if(Math.abs(D)>Number.EPSILON){let J=Math.sqrt(_),V=Math.sqrt(ke*ke+I*I),X=ne.x-Ve/J,xe=ne.y+we/J,ue=Q.x-I/V,Ae=Q.y+ke/V,Ee=((ue-X)*I-(Ae-xe)*ke)/(we*I-Ve*ke);ee=X+we*Ee-re.x,ge=xe+Ve*Ee-re.y;let de=ee*ee+ge*ge;if(de<=2)return new ve(ee,ge);me=Math.sqrt(de/2)}else{let J=!1;we>Number.EPSILON?ke>Number.EPSILON&&(J=!0):we<-Number.EPSILON?ke<-Number.EPSILON&&(J=!0):Math.sign(Ve)===Math.sign(I)&&(J=!0),J?(ee=-Ve,ge=we,me=Math.sqrt(_)):(ee=we,ge=Ve,me=Math.sqrt(_/2))}return new ve(ee/me,ge/me)}let F=[];for(let re=0,ne=W.length,Q=ne-1,ee=re+1;re<ne;re++,Q++,ee++)Q===ne&&(Q=0),ee===ne&&(ee=0),F[re]=z(W[re],W[Q],W[ee]);let Z=[],te,le=F.concat();for(let re=0,ne=j;re<ne;re++){let Q=R[re];te=[];for(let ee=0,ge=Q.length,me=ge-1,we=ee+1;ee<ge;ee++,me++,we++)me===ge&&(me=0),we===ge&&(we=0),te[ee]=z(Q[ee],Q[me],Q[we]);Z.push(te),le=le.concat(te)}let fe;if(m===0)fe=oi.triangulateShape(W,R);else{let re=[],ne=[];for(let Q=0;Q<m;Q++){let ee=Q/m,ge=d*Math.cos(ee*Math.PI/2),me=g*Math.sin(ee*Math.PI/2)+x;for(let we=0,Ve=W.length;we<Ve;we++){let ke=B(W[we],F[we],me);Me(ke.x,ke.y,-ge),ee===0&&re.push(ke)}for(let we=0,Ve=j;we<Ve;we++){let ke=R[we];te=Z[we];let I=[];for(let _=0,D=ke.length;_<D;_++){let J=B(ke[_],te[_],me);Me(J.x,J.y,-ge),ee===0&&I.push(J)}ee===0&&ne.push(I)}}fe=oi.triangulateShape(re,ne)}let G=fe.length,k=g+x;for(let re=0;re<ie;re++){let ne=f?B(w[re],le[re],k):w[re];v?(T.copy(A.normals[0]).multiplyScalar(ne.x),y.copy(A.binormals[0]).multiplyScalar(ne.y),E.copy(S[0]).add(T).add(y),Me(E.x,E.y,E.z)):Me(ne.x,ne.y,0)}for(let re=1;re<=h;re++)for(let ne=0;ne<ie;ne++){let Q=f?B(w[ne],le[ne],k):w[ne];v?(T.copy(A.normals[re]).multiplyScalar(Q.x),y.copy(A.binormals[re]).multiplyScalar(Q.y),E.copy(S[re]).add(T).add(y),Me(E.x,E.y,E.z)):Me(Q.x,Q.y,u/h*re)}for(let re=m-1;re>=0;re--){let ne=re/m,Q=d*Math.cos(ne*Math.PI/2),ee=g*Math.sin(ne*Math.PI/2)+x;for(let ge=0,me=W.length;ge<me;ge++){let we=B(W[ge],F[ge],ee);Me(we.x,we.y,u+Q)}for(let ge=0,me=R.length;ge<me;ge++){let we=R[ge];te=Z[ge];for(let Ve=0,ke=we.length;Ve<ke;Ve++){let I=B(we[Ve],te[Ve],ee);v?Me(I.x,I.y+S[h-1].y,S[h-1].x+Q):Me(I.x,I.y,u+Q)}}}N(),H();function N(){let re=i.length/3;if(f){let ne=0,Q=ie*ne;for(let ee=0;ee<G;ee++){let ge=fe[ee];Re(ge[2]+Q,ge[1]+Q,ge[0]+Q)}ne=h+m*2,Q=ie*ne;for(let ee=0;ee<G;ee++){let ge=fe[ee];Re(ge[0]+Q,ge[1]+Q,ge[2]+Q)}}else{for(let ne=0;ne<G;ne++){let Q=fe[ne];Re(Q[2],Q[1],Q[0])}for(let ne=0;ne<G;ne++){let Q=fe[ne];Re(Q[0]+ie*h,Q[1]+ie*h,Q[2]+ie*h)}}n.addGroup(re,i.length/3-re,0)}function H(){let re=i.length/3,ne=0;he(W,ne),ne+=W.length;for(let Q=0,ee=R.length;Q<ee;Q++){let ge=R[Q];he(ge,ne),ne+=ge.length}n.addGroup(re,i.length/3-re,1)}function he(re,ne){let Q=re.length;for(;--Q>=0;){let ee=Q,ge=Q-1;ge<0&&(ge=re.length-1);for(let me=0,we=h+m*2;me<we;me++){let Ve=ie*me,ke=ie*(me+1),I=ne+ee+Ve,_=ne+ge+Ve,D=ne+ge+ke,J=ne+ee+ke;Ne(I,_,D,J)}}}function Me(re,ne,Q){l.push(re),l.push(ne),l.push(Q)}function Re(re,ne,Q){Be(re),Be(ne),Be(Q);let ee=i.length/3,ge=M.generateTopUV(n,i,ee-3,ee-2,ee-1);P(ge[0]),P(ge[1]),P(ge[2])}function Ne(re,ne,Q,ee){Be(re),Be(ne),Be(ee),Be(ne),Be(Q),Be(ee);let ge=i.length/3,me=M.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);P(me[0]),P(me[1]),P(me[3]),P(me[1]),P(me[2]),P(me[3])}function Be(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function P(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ba[i.type]().fromJSON(i)),new s(n,e.options)}},Sm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(f,1-g),new ve(x,1-p)]:[new ve(a,1-l),new ve(h,1-u),new ve(d,1-g),new ve(m,1-p)]}};function bm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class s extends $e{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new ve,d=new L,g=new L,x=new L,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let S=n+M*h*i,v=Math.sin(S),A=Math.cos(S);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*A,o.push(u.x,u.y,u.z),f.x=M/t,f.y=y/(e.length-1),a.push(f.x,f.y);let T=l[3*y+0]*v,E=l[3*y+1],b=l[3*y+0]*A;c.push(T,E,b)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let v=S+M*e.length,A=v,y=v+e.length,T=v+e.length+1,E=v+1;r.push(A,y,E),r.push(T,E,y)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class s extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let S=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),y=M+1+c*p;d.push(S,v,y),d.push(v,A,y)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ui=class s extends $e{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new L,g=new ve;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,S=M,v=M+n+1,A=M+n+2,y=M+1;a.push(S,v,y),a.push(v,A,y)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ws=class s extends $e{constructor(e=new tn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ge(i,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];oi.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=oi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){let M=d[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],S=M[0]+u,v=M[1]+u,A=M[2]+u;n.push(S,v,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Tm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ht=class s extends $e{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let y=A/t;u.x=-e*Math.cos(i+y*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(i+y*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(y+v,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=h[p][M+1],v=h[p][M],A=h[p+1][M],y=h[p+1][M+1];(p!==0||o>0)&&d.push(S,v,y),(p!==n-1||l<Math.PI)&&d.push(v,A,y)}this.setIndex(d),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yo=class s extends $e{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,M=(i+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ni=class s extends $e{constructor(e=new mo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ve,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(d,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),M(),p()}function m(S){h=e.getPointAt(S/t,h);let v=o.normals[S],A=o.binormals[S];for(let y=0;y<=i;y++){let T=y/i*Math.PI*2,E=Math.sin(T),b=-Math.cos(T);l.x=b*v.x+E*A.x,l.y=b*v.y+E*A.y,l.z=b*v.z+E*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let v=1;v<=i;v++){let A=(i+1)*(S-1)+(v-1),y=(i+1)*S+(v-1),T=(i+1)*S+v,E=(i+1)*(S-1)+v;g.push(A,y,E),g.push(y,T,E)}}function M(){for(let S=0;S<=t;S++)for(let v=0;v<=i;v++)c.x=S/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Dt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Mo=class extends ci{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ba(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Am(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function sd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,a=2*t-n;break;case Ol:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=e,l=2*n-t;break;case Ol:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[c+A]+S*o[l+A]+v*o[u+A];return r}},Ha=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Wa=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&wm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=_s;var Oi=class extends gn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=vs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};So.prototype.ValueTypeName="color";var ui=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};ui.prototype.ValueTypeName="number";var Xa=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ct.slerpFlat(r,0,o,c-a,o,c,l);return r}},fi=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends gn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=vs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};di.prototype.ValueTypeName="vector";var bo=class{constructor(e="",t=-1,n=[],i=zf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Am(l);l=nf(l,1,h),c=nf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ui(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];sd(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let S=f[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new ui(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(di,d+".position",f,"pos",i),n(fi,d+".quaternion",f,"rot",i),n(di,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Em(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ui;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return So;case"quaternion":return fi;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Em(s.type);if(s.times===void 0){let t=[],n=[];sd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},qa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=new qa,pi=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Hl=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:i});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ei[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let y=0,T=h.length;y<T;y++){let E=h[y];E.onProgress&&E.onProgress(A)}p.enqueue(v),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Hl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ai.add(`file:${e}`,c);let h=Ei[e];delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,Ya=class extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=sr.get(o);u===void 0&&(u=[],sr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=cr("img");function l(){h(),t&&t(this);let u=sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ai.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var mi=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=new Gt,o=new Ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},As=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ei=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pl=new Je,sf=new L,rf=new L,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wl=class extends To{constructor(){super(new gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wo=class extends As{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new Je,qr=new L,Ll=new L,Xl=class extends To{constructor(){super(new gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),Ll.copy(n.position),Ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ll),n.updateMatrixWorld(),i.makeTranslation(-qr.x,-qr.y,-qr.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,n.coordinateSystem,n.reversedDepth)}},un=class extends As{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Es=class extends io{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=class extends To{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zt=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dl=new WeakMap,Ao=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Dl.has(o)===!0)i&&i(Dl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Dl.set(l,c),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Za=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Cm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Im="[^"+gh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Lm=/(WCOD+)?/.source.replace("WCOD",Im),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Nm=new RegExp("^"+Pm+Lm+Dm+Um+"$"),Fm=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Yl;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var af=new Je,Eo=class{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(cf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zl(e[i],this,n,t);return n.sort(cf),n}};function cf(s,e){return s.distance-e.distance}function Zl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Zl(r[o],e,t,!0)}}var Ro=class extends li{constructor(e=10,t=10,n=4473924,i=8947848){n=new Xe(n),i=new Xe(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new $e;h.setAttribute("position",new Ge(l,3)),h.setAttribute("color",new Ge(c,3));let u=new ci({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function vh(s,e,t,n){let i=Om(n);switch(t){case rh:return s*e;case os:return s*e/i.components*i.byteLength;case cc:return s*e/i.components*i.byteLength;case ah:return s*e*2/i.components*i.byteLength;case lc:return s*e*2/i.components*i.byteLength;case oh:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case hc:return s*e*4/i.components*i.byteLength;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:case pc:return Math.max(s,16)*Math.max(e,8)/4;case uc:case dc:return Math.max(s,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Dc:case Uc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Oc:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(s){switch(s){case ti:case th:return{byteLength:1,components:1};case yr:case nh:case rs:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case ss:case rc:case Gn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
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
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Km,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:c0,common:l0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:v0,envmap_common_pars_fragment:_0,envmap_pars_fragment:y0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:b0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:K0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:v1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:S1,shadowmap_vertex:b1,shadowmask_pars_fragment:T1,skinbase_vertex:w1,skinning_pars_vertex:A1,skinning_vertex:E1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:I1,tonemapping_fragment:P1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:B1,background_vert:z1,background_frag:k1,backgroundCube_vert:V1,backgroundCube_frag:G1,cube_vert:H1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distanceRGBA_vert:Y1,distanceRGBA_frag:Z1,equirect_vert:K1,equirect_frag:J1,linedashed_vert:$1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:cg,meshphysical_vert:lg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:vg},ze={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},xi={basic:{uniforms:sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:sn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:sn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:sn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:sn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:sn([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:sn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:sn([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:sn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:sn([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:sn([ze.common,ze.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:sn([ze.lights,ze.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};xi.physical={uniforms:sn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var kc={r:0,b:0,g:0},Ls=new en,_g=new Je;function yg(s,e,t,n,i,r,o){let a=new Xe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,A=g(S);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Co)?(h===void 0&&(h=new je(new Bt(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Ps(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ls.copy(v.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ls)),h.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new je(new It(2,2),new rt({name:"BackgroundMaterial",uniforms:Ps(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(kc,ph(s)),n.buffers.color.setClear(kc.r,kc.g,kc.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m,dispose:M}}function Mg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,R,U,q,j){let W=!1,B=u(q,U,R);r!==B&&(r=B,c(r.object)),W=d(w,q,U,j),W&&g(w,q,U,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(w,R,U,q),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,U){let q=U.wireframe===!0,j=n[w.id];j===void 0&&(j={},n[w.id]=j);let W=j[R.id];W===void 0&&(W={},j[R.id]=W);let B=W[q];return B===void 0&&(B=f(l()),W[q]=B),B}function f(w){let R=[],U=[],q=[];for(let j=0;j<t;j++)R[j]=0,U[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:q,object:w,attributes:{},index:null}}function d(w,R,U,q){let j=r.attributes,W=R.attributes,B=0,ie=U.getAttributes();for(let z in ie)if(ie[z].location>=0){let Z=j[z],te=W[z];if(te===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),Z===void 0||Z.attribute!==te||te&&Z.data!==te.data)return!0;B++}return r.attributesNum!==B||r.index!==q}function g(w,R,U,q){let j={},W=R.attributes,B=0,ie=U.getAttributes();for(let z in ie)if(ie[z].location>=0){let Z=W[z];Z===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));let te={};te.attribute=Z,Z&&Z.data&&(te.data=Z.data),j[z]=te,B++}r.attributes=j,r.attributesNum=B,r.index=q}function x(){let w=r.newAttributes;for(let R=0,U=w.length;R<U;R++)w[R]=0}function m(w){p(w,0)}function p(w,R){let U=r.newAttributes,q=r.enabledAttributes,j=r.attributeDivisors;U[w]=1,q[w]===0&&(s.enableVertexAttribArray(w),q[w]=1),j[w]!==R&&(s.vertexAttribDivisor(w,R),j[w]=R)}function M(){let w=r.newAttributes,R=r.enabledAttributes;for(let U=0,q=R.length;U<q;U++)R[U]!==w[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function S(w,R,U,q,j,W,B){B===!0?s.vertexAttribIPointer(w,R,U,j,W):s.vertexAttribPointer(w,R,U,q,j,W)}function v(w,R,U,q){x();let j=q.attributes,W=U.getAttributes(),B=R.defaultAttributeValues;for(let ie in W){let z=W[ie];if(z.location>=0){let F=j[ie];if(F===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),F!==void 0){let Z=F.normalized,te=F.itemSize,le=e.get(F);if(le===void 0)continue;let fe=le.buffer,G=le.type,k=le.bytesPerElement,N=G===s.INT||G===s.UNSIGNED_INT||F.gpuType===rc;if(F.isInterleavedBufferAttribute){let H=F.data,he=H.stride,Me=F.offset;if(H.isInstancedInterleavedBuffer){for(let Re=0;Re<z.locationSize;Re++)p(z.location+Re,H.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Re=0;Re<z.locationSize;Re++)m(z.location+Re);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let Re=0;Re<z.locationSize;Re++)S(z.location+Re,te/z.locationSize,G,Z,he*k,(Me+te/z.locationSize*Re)*k,N)}else{if(F.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)p(z.location+H,F.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let H=0;H<z.locationSize;H++)S(z.location+H,te/z.locationSize,G,Z,te*k,te/z.locationSize*H*k,N)}}else if(B!==void 0){let Z=B[ie];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(z.location,Z);break;case 3:s.vertexAttrib3fv(z.location,Z);break;case 4:s.vertexAttrib4fv(z.location,Z);break;default:s.vertexAttrib1fv(z.location,Z)}}}}M()}function A(){E();for(let w in n){let R=n[w];for(let U in R){let q=R[U];for(let j in q)h(q[j].object),delete q[j];delete R[U]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let U in R){let q=R[U];for(let j in q)h(q[j].object),delete q[j];delete R[U]}delete n[w.id]}function T(w){for(let R in n){let U=n[R];if(U[w.id]===void 0)continue;let q=U[w.id];for(let j in q)h(q[j].object),delete q[j];delete U[w.id]}}function E(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Sg(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==In&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ti&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Gn&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:y}}function Tg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new zn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,S=M*4,v=p.clippingState||null;l.value=v,v=h(g,f,S,d);for(let A=0;A!==S;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function wg(s){let e=new WeakMap;function t(o,a){return a===vr?o.mapping=Rs:a===ic&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vr||a===ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new La(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,od=[.125,.215,.35,.446,.526,.582],Ns=20,_h=new Es,ad=new Xe,yh=null,Mh=0,Sh=0,bh=!1,Us=(1+Math.sqrt(5))/2,Tr=1/Us,cd=[new L(-Us,Tr,0),new L(Us,Tr,0),new L(-Tr,0,Us),new L(Tr,0,Us),new L(0,Us,-Tr),new L(0,Us,Tr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ag=new L,Hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ag}=r;yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,Mh,Sh),this._renderer.xr.enabled=bh,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:rs,format:In,colorSpace:Kt,depthBuffer:!1},i=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Rg(r,e,t)}return i}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,i,r){let l=new gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ad),u.toneMapping=Vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new tt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new je(new Bt,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(ad),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let A=this._cubeSize;Vc(i,v*A,S>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Rs||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Vc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cd[(i-r-1)%cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],M=0;for(let T=0;T<Ns;++T){let E=T/x,b=Math.exp(-E*E/2);p.push(b),T===0?M+=b:T<m&&(M+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let v=this._sizeLods[i],A=3*v*(i>S-wr?i-S+wr:0),y=4*(this._cubeSize-v);Vc(t,A,y,3*v,2*v),l.setRenderTarget(t),l.render(u,_h)}};function Eg(s){let e=[],t=[],n=[],i=s,r=s-wr+1+od.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-wr?l=od[o-s+wr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let y=0;y<d;y++){let T=y%3*2/3-1,E=y>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];M.set(b,x*g*y),S.set(f,m*g*y);let w=[y,y,y,y,y,y];v.set(w,p*g*y)}let A=new $e;A.setAttribute("position",new At(M,x)),A.setAttribute("uv",new At(S,m)),A.setAttribute("faceIndex",new At(v,p)),e.push(A),i>wr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(s,e,t){let n=new Vn(s,e,t);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Rg(s,e,t){let n=new Float32Array(Ns),i=new L(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function hd(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ud(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function Cg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vr||l===ic,h=l===Rs||l===Cs;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Hc(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Hc(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ig(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pg(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let S=0,v=M.length;S<v;S+=3){let A=M[S+0],y=M[S+1],T=M[S+2];f.push(A,y,y,T,T,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){let A=S+0,y=S+1,T=S+2;f.push(A,y,y,T,T,A)}}else return;let m=new(dh(f)?no:to)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Lg(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ug(s,e,t){let n=new WeakMap,i=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*A*4*u),T=new eo(y,v,A,u);T.type=Gn,T.needsUpdate=!0;let E=S*4;for(let w=0;w<u;w++){let R=m[w],U=p[w],q=M[w],j=v*A*4*w;for(let W=0;W<R.count;W++){let B=W*E;d===!0&&(i.fromBufferAttribute(R,W),y[j+B+0]=i.x,y[j+B+1]=i.y,y[j+B+2]=i.z,y[j+B+3]=0),g===!0&&(i.fromBufferAttribute(U,W),y[j+B+4]=i.x,y[j+B+5]=i.y,y[j+B+6]=i.z,y[j+B+7]=0),x===!0&&(i.fromBufferAttribute(q,W),y[j+B+8]=i.x,y[j+B+9]=i.y,y[j+B+10]=i.z,y[j+B+11]=q.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ve(v,A)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ng(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Id=new Gt,fd=new lo(1,1),Pd=new eo,Ld=new Ia,Dd=new so,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Er(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=dd[i];if(r===void 0&&(r=new Float32Array(i),dd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xc(s,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function Bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function kg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;xd.set(n),s.uniformMatrix2fv(this.addr,!1,xd),Xt(t,n)}}function Vg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;gd.set(n),s.uniformMatrix3fv(this.addr,!1,gd),Xt(t,n)}}function Gg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;md.set(n),s.uniformMatrix4fv(this.addr,!1,md),Xt(t,n)}}function Hg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function Xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function Yg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function Kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function Jg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function $g(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(fd.compareFunction=hh,r=fd):r=Id,t.setTexture2D(e||r,i)}function jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ld,i)}function Qg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dd,i)}function ex(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pd,i)}function tx(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(s,e){s.uniform1fv(this.addr,e)}function ix(s,e){let t=Er(e,this.size,2);s.uniform2fv(this.addr,t)}function sx(s,e){let t=Er(e,this.size,3);s.uniform3fv(this.addr,t)}function rx(s,e){let t=Er(e,this.size,4);s.uniform4fv(this.addr,t)}function ox(s,e){let t=Er(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ax(s,e){let t=Er(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function cx(s,e){let t=Er(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lx(s,e){s.uniform1iv(this.addr,e)}function hx(s,e){s.uniform2iv(this.addr,e)}function ux(s,e){s.uniform3iv(this.addr,e)}function fx(s,e){s.uniform4iv(this.addr,e)}function dx(s,e){s.uniform1uiv(this.addr,e)}function px(s,e){s.uniform2uiv(this.addr,e)}function mx(s,e){s.uniform3uiv(this.addr,e)}function gx(s,e){s.uniform4uiv(this.addr,e)}function xx(s,e,t){let n=this.cache,i=e.length,r=Xc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Id,r[o])}function vx(s,e,t){let n=this.cache,i=e.length,r=Xc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ld,r[o])}function _x(s,e,t){let n=this.cache,i=e.length,r=Xc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Dd,r[o])}function yx(s,e,t){let n=this.cache,i=e.length,r=Xc(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Pd,r[o])}function Mx(s){switch(s){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function vd(s,e){s.seq.push(e),s.map[e.id]=e}function Sx(s,e,t){let n=s.name,i=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vd(t,c===void 0?new wh(a,s,e):new Ah(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Eh(a),vd(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Sx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function _d(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var bx=37297,Tx=0;function wx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new et;function Ax(s){dt._getMatrix(yd,dt.workingColorSpace,s);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case jr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Md(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wx(s.getShaderSource(e),a)}else return r}function Ex(s,e){let t=Ax(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(s,e){let t;switch(e){case Pf:t="Linear";break;case Lf:t="Reinhard";break;case Df:t="Cineon";break;case Uf:t="ACESFilmic";break;case Ff:t="AgX";break;case Of:t="Neutral";break;case Nf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new L;function Cx(){dt.getLuminanceCoefficients(Gc);let s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function Px(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function No(s){return s!==""}function Sd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(s){return s.replace(Dx,Nx)}var Ux=new Map;function Nx(s,e){let t=ot[e];if(t===void 0){let n=Ux.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(s){return s.replace(Fx,Ox)}function Ox(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Bx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function zx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case Co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function Vx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case If:e="ENVMAP_BLENDING_ADD";break}return e}function Gx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bx(t),c=zx(t),h=kx(t),u=Vx(t),f=Gx(t),d=Ix(t),g=Px(r),x=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),p.length>0&&(p+=`
`)):(m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),o=Rh(o),o=Sd(o,t),o=bd(o,t),a=Rh(a),a=Sd(a,t),a=bd(a,t),o=Td(o),a=Td(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+o,v=M+p+a,A=_d(i,i.VERTEX_SHADER,S),y=_d(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,y),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",q=i.getShaderInfoLog(A)||"",j=i.getShaderInfoLog(y)||"",W=U.trim(),B=q.trim(),ie=j.trim(),z=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,y);else{let Z=Md(i,A,"vertex"),te=Md(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+Z+`
`+te)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||ie==="")&&(F=!1);F&&(R.diagnostics={runnable:z,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:ie,prefix:p}})}i.deleteShader(A),i.deleteShader(y),E=new Ar(i,x),b=Lx(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,bx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}var Wx=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(s,e,t,n,i,r,o){let a=new ur,l=new Ch,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,U,q){let j=U.fog,W=q.geometry,B=b.isMeshStandardMaterial?U.environment:null,ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),z=ie&&ie.mapping===Co?ie.image.height:null,F=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=Z!==void 0?Z.length:0,le=0;W.morphAttributes.position!==void 0&&(le=1),W.morphAttributes.normal!==void 0&&(le=2),W.morphAttributes.color!==void 0&&(le=3);let fe,G,k,N;if(F){let nt=xi[F];fe=nt.vertexShader,G=nt.fragmentShader}else fe=b.vertexShader,G=b.fragmentShader,l.update(b),k=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);let H=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Me=q.isInstancedMesh===!0,Re=q.isBatchedMesh===!0,Ne=!!b.map,Be=!!b.matcap,P=!!ie,re=!!b.aoMap,ne=!!b.lightMap,Q=!!b.bumpMap,ee=!!b.normalMap,ge=!!b.displacementMap,me=!!b.emissiveMap,we=!!b.metalnessMap,Ve=!!b.roughnessMap,ke=b.anisotropy>0,I=b.clearcoat>0,_=b.dispersion>0,D=b.iridescence>0,J=b.sheen>0,V=b.transmission>0,X=ke&&!!b.anisotropyMap,xe=I&&!!b.clearcoatMap,ue=I&&!!b.clearcoatNormalMap,Ae=I&&!!b.clearcoatRoughnessMap,Ee=D&&!!b.iridescenceMap,de=D&&!!b.iridescenceThicknessMap,Te=J&&!!b.sheenColorMap,De=J&&!!b.sheenRoughnessMap,Le=!!b.specularMap,be=!!b.specularColorMap,Ke=!!b.specularIntensityMap,O=V&&!!b.transmissionMap,ye=V&&!!b.thicknessMap,Pe=!!b.gradientMap,Fe=!!b.alphaMap,Se=b.alphaTest>0,pe=!!b.alphaHash,Oe=!!b.extensions,We=Vi;b.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(We=s.toneMapping);let ct={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:G,defines:b.defines,customVertexShaderID:k,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Re,batchingColor:Re&&q._colorsTexture!==null,instancing:Me,instancingColor:Me&&q.instanceColor!==null,instancingMorph:Me&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?s.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Kt,alphaToCoverage:!!b.alphaToCoverage,map:Ne,matcap:Be,envMap:P,envMapMode:P&&ie.mapping,envMapCubeUVHeight:z,aoMap:re,lightMap:ne,bumpMap:Q,normalMap:ee,displacementMap:f&&ge,emissiveMap:me,normalMapObjectSpace:ee&&b.normalMapType===Gf,normalMapTangentSpace:ee&&b.normalMapType===lh,metalnessMap:we,roughnessMap:Ve,anisotropy:ke,anisotropyMap:X,clearcoat:I,clearcoatMap:xe,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:D,iridescenceMap:Ee,iridescenceThicknessMap:de,sheen:J,sheenColorMap:Te,sheenRoughnessMap:De,specularMap:Le,specularColorMap:be,specularIntensityMap:Ke,transmission:V,transmissionMap:O,thicknessMap:ye,gradientMap:Pe,opaque:b.transparent===!1&&b.blending===gs&&b.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Se,alphaHash:pe,combine:b.combine,mapUv:Ne&&x(b.map.channel),aoMapUv:re&&x(b.aoMap.channel),lightMapUv:ne&&x(b.lightMap.channel),bumpMapUv:Q&&x(b.bumpMap.channel),normalMapUv:ee&&x(b.normalMap.channel),displacementMapUv:ge&&x(b.displacementMap.channel),emissiveMapUv:me&&x(b.emissiveMap.channel),metalnessMapUv:we&&x(b.metalnessMap.channel),roughnessMapUv:Ve&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(b.sheenRoughnessMap.channel),specularMapUv:Le&&x(b.specularMap.channel),specularColorMapUv:be&&x(b.specularColorMap.channel),specularIntensityMapUv:Ke&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:ye&&x(b.thicknessMap.channel),alphaMapUv:Fe&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ee||ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&(Ne||Fe),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:q.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:Ne&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Et,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(w,b),S(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function S(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=g[b.type],R;if(w){let U=xi[w];R=zc.clone(U.uniforms)}else R=b.uniforms;return R}function A(b,w){let R;for(let U=0,q=h.length;U<q;U++){let j=h[U];if(j.cacheKey===w){R=j,++R.usedTimes;break}}return R===void 0&&(R=new Hx(s,w,b,r),h.push(R)),R}function y(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:E}}function qx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ad(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Yx),n.length>1&&n.sort(f||Ad),i.length>1&&i.sort(f||Ad)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Zx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ed,s.set(n,[o])):i>=r.length?(o=new Ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Jx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $x=0;function jx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qx(s){let e=new Kx,t=Jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,S=0,v=0,A=0,y=0,T=0;c.sort(jx);for(let b=0,w=c.length;b<w;b++){let R=c[b],U=R.color,q=R.intensity,j=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*q,u+=U.g*q,f+=U.b*q;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],q);T++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,z=t.get(R);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=B,d++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(q),B.distance=j,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[x]=B;let ie=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,ie.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[x]=ie.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=W,v++}x++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(U).multiplyScalar(q),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let ie=R.shadow,z=t.get(R);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,z.shadowCameraNear=ie.camera.near,z.shadowCameraFar=ie.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=B,g++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(q),B.groundColor.copy(R.groundColor).multiplyScalar(q),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+A-y,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=T,n.version=$x++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Rd(s){let e=new Qx(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ev(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Rd(s),e.set(i,[a])):r>=o.length?(a=new Rd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(s,e,t){let n=new pr,i=new ve,r=new ve,o=new at,a=new ka({depthPacking:Vf}),l=new Va,c={},h=t.maxTextureSize,u={[$n]:Jt,[Jt]:$n,[Et]:Et},f=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:tv,fragmentShader:nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(y,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let b=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ki),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=p!==gi&&this.type===gi,j=p===gi&&this.type!==gi;for(let W=0,B=y.length;W<B;W++){let ie=y[W],z=ie.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let F=z.getFrameExtents();if(i.multiply(F),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,z.mapSize.y=r.y)),z.map===null||q===!0||j===!0){let te=this.type!==gi?{minFilter:Zt,magFilter:Zt}:{};z.map!==null&&z.map.dispose(),z.map=new Vn(i.x,i.y,te),z.map.texture.name=ie.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let Z=z.getViewportCount();for(let te=0;te<Z;te++){let le=z.getViewport(te);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),U.viewport(o),z.updateMatrices(ie,te),n=z.getFrustum(),v(T,E,z.camera,ie,this.type)}z.isPointLightShadow!==!0&&this.type===gi&&M(z,E),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,w,R)};function M(y,T){let E=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Vn(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(T,null,E,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(T,null,E,d,x,null)}function S(y,T,E,b){let w=null,R=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=w.uuid,q=T.uuid,j=c[U];j===void 0&&(j={},c[U]=j);let W=j[q];W===void 0&&(W=w.clone(),j[q]=W,T.addEventListener("dispose",A)),w=W}if(w.visible=T.visible,w.wireframe=T.wireframe,b===gi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=s.properties.get(w);U.light=E}return w}function v(y,T,E,b,w){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===gi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let q=e.update(y),j=y.material;if(Array.isArray(j)){let W=q.groups;for(let B=0,ie=W.length;B<ie;B++){let z=W[B],F=j[z.materialIndex];if(F&&F.visible){let Z=S(y,F,b,w);y.onBeforeShadow(s,y,T,E,q,Z,z),s.renderBufferDirect(E,null,q,Z,y,z),y.onAfterShadow(s,y,T,E,q,Z,z)}}}else if(j.visible){let W=S(y,j,b,w);y.onBeforeShadow(s,y,T,E,q,W,null),s.renderBufferDirect(E,null,q,W,y,null),y.onAfterShadow(s,y,T,E,q,W,null)}}let U=y.children;for(let q=0,j=U.length;q<j;q++)v(U[q],T,E,b,w)}function A(y){y.target.removeEventListener("dispose",A);for(let E in c){let b=c[E],w=y.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var sv={[Ja]:$a,[ja]:tc,[Qa]:nc,[xs]:ec,[$a]:Ja,[tc]:ja,[nc]:Qa,[ec]:xs};function rv(s,e){function t(){let O=!1,ye=new at,Pe=null,Fe=new at(0,0,0,0);return{setMask:function(Se){Pe!==Se&&!O&&(s.colorMask(Se,Se,Se,Se),Pe=Se)},setLocked:function(Se){O=Se},setClear:function(Se,pe,Oe,We,ct){ct===!0&&(Se*=We,pe*=We,Oe*=We),ye.set(Se,pe,Oe,We),Fe.equals(ye)===!1&&(s.clearColor(Se,pe,Oe,We),Fe.copy(ye))},reset:function(){O=!1,Pe=null,Fe.set(-1,0,0,0)}}}function n(){let O=!1,ye=!1,Pe=null,Fe=null,Se=null;return{setReversed:function(pe){if(ye!==pe){let Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ye=pe;let We=Se;Se=null,this.setClear(We)}},getReversed:function(){return ye},setTest:function(pe){pe?H(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(pe){Pe!==pe&&!O&&(s.depthMask(pe),Pe=pe)},setFunc:function(pe){if(ye&&(pe=sv[pe]),Fe!==pe){switch(pe){case Ja:s.depthFunc(s.NEVER);break;case $a:s.depthFunc(s.ALWAYS);break;case ja:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case Qa:s.depthFunc(s.EQUAL);break;case ec:s.depthFunc(s.GEQUAL);break;case tc:s.depthFunc(s.GREATER);break;case nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Fe=pe}},setLocked:function(pe){O=pe},setClear:function(pe){Se!==pe&&(ye&&(pe=1-pe),s.clearDepth(pe),Se=pe)},reset:function(){O=!1,Pe=null,Fe=null,Se=null,ye=!1}}}function i(){let O=!1,ye=null,Pe=null,Fe=null,Se=null,pe=null,Oe=null,We=null,ct=null;return{setTest:function(nt){O||(nt?H(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(nt){ye!==nt&&!O&&(s.stencilMask(nt),ye=nt)},setFunc:function(nt,fn,rn){(Pe!==nt||Fe!==fn||Se!==rn)&&(s.stencilFunc(nt,fn,rn),Pe=nt,Fe=fn,Se=rn)},setOp:function(nt,fn,rn){(pe!==nt||Oe!==fn||We!==rn)&&(s.stencilOp(nt,fn,rn),pe=nt,Oe=fn,We=rn)},setLocked:function(nt){O=nt},setClear:function(nt){ct!==nt&&(s.clearStencil(nt),ct=nt)},reset:function(){O=!1,ye=null,Pe=null,Fe=null,Se=null,pe=null,Oe=null,We=null,ct=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,S=null,v=null,A=null,y=null,T=new Xe(0,0,0),E=0,b=!1,w=null,R=null,U=null,q=null,j=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=ie>=1):z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=ie>=2);let F=null,Z={},te=s.getParameter(s.SCISSOR_BOX),le=s.getParameter(s.VIEWPORT),fe=new at().fromArray(te),G=new at().fromArray(le);function k(O,ye,Pe,Fe){let Se=new Uint8Array(4),pe=s.createTexture();s.bindTexture(O,pe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Pe;Oe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(ye+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return pe}let N={};N[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),N[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),N[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(s.DEPTH_TEST),o.setFunc(xs),Q(!1),ee(Kl),H(s.CULL_FACE),re(ki);function H(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function he(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Me(O,ye){return u[O]!==ye?(s.bindFramebuffer(O,ye),u[O]=ye,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ye),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function Re(O,ye){let Pe=d,Fe=!1;if(O){Pe=f.get(ye),Pe===void 0&&(Pe=[],f.set(ye,Pe));let Se=O.textures;if(Pe.length!==Se.length||Pe[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Oe=Se.length;pe<Oe;pe++)Pe[pe]=s.COLOR_ATTACHMENT0+pe;Pe.length=Se.length,Fe=!0}}else Pe[0]!==s.BACK&&(Pe[0]=s.BACK,Fe=!0);Fe&&s.drawBuffers(Pe)}function Ne(O){return g!==O?(s.useProgram(O),g=O,!0):!1}let Be={[es]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[df]:s.FUNC_REVERSE_SUBTRACT};Be[pf]=s.MIN,Be[mf]=s.MAX;let P={[gf]:s.ZERO,[xf]:s.ONE,[vf]:s.SRC_COLOR,[wa]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[_f]:s.ONE_MINUS_SRC_COLOR,[Aa]:s.ONE_MINUS_SRC_ALPHA,[bf]:s.ONE_MINUS_DST_COLOR,[Mf]:s.ONE_MINUS_DST_ALPHA,[wf]:s.CONSTANT_COLOR,[Af]:s.ONE_MINUS_CONSTANT_COLOR,[Ef]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function re(O,ye,Pe,Fe,Se,pe,Oe,We,ct,nt){if(O===ki){x===!0&&(he(s.BLEND),x=!1);return}if(x===!1&&(H(s.BLEND),x=!0),O!==uf){if(O!==m||nt!==b){if((p!==es||v!==es)&&(s.blendEquation(s.FUNC_ADD),p=es,v=es),nt)switch(O){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wt:s.blendFunc(s.ONE,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,S=null,A=null,y=null,T.set(0,0,0),E=0,m=O,b=nt}return}Se=Se||ye,pe=pe||Pe,Oe=Oe||Fe,(ye!==p||Se!==v)&&(s.blendEquationSeparate(Be[ye],Be[Se]),p=ye,v=Se),(Pe!==M||Fe!==S||pe!==A||Oe!==y)&&(s.blendFuncSeparate(P[Pe],P[Fe],P[pe],P[Oe]),M=Pe,S=Fe,A=pe,y=Oe),(We.equals(T)===!1||ct!==E)&&(s.blendColor(We.r,We.g,We.b,ct),T.copy(We),E=ct),m=O,b=!1}function ne(O,ye){O.side===Et?he(s.CULL_FACE):H(s.CULL_FACE);let Pe=O.side===Jt;ye&&(Pe=!Pe),Q(Pe),O.blending===gs&&O.transparent===!1?re(ki):re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Fe=O.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){w!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),w=O)}function ee(O){O!==lf?(H(s.CULL_FACE),O!==R&&(O===Kl?s.cullFace(s.BACK):O===hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),R=O}function ge(O){O!==U&&(B&&s.lineWidth(O),U=O)}function me(O,ye,Pe){O?(H(s.POLYGON_OFFSET_FILL),(q!==ye||j!==Pe)&&(s.polygonOffset(ye,Pe),q=ye,j=Pe)):he(s.POLYGON_OFFSET_FILL)}function we(O){O?H(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=s.TEXTURE0+W-1),F!==O&&(s.activeTexture(O),F=O)}function ke(O,ye,Pe){Pe===void 0&&(F===null?Pe=s.TEXTURE0+W-1:Pe=F);let Fe=Z[Pe];Fe===void 0&&(Fe={type:void 0,texture:void 0},Z[Pe]=Fe),(Fe.type!==O||Fe.texture!==ye)&&(F!==Pe&&(s.activeTexture(Pe),F=Pe),s.bindTexture(O,ye||N[O]),Fe.type=O,Fe.texture=ye)}function I(){let O=Z[F];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(O){fe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),fe.copy(O))}function De(O){G.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function Le(O,ye){let Pe=c.get(ye);Pe===void 0&&(Pe=new WeakMap,c.set(ye,Pe));let Fe=Pe.get(O);Fe===void 0&&(Fe=s.getUniformBlockIndex(ye,O.name),Pe.set(O,Fe))}function be(O,ye){let Fe=c.get(ye).get(O);l.get(ye)!==Fe&&(s.uniformBlockBinding(ye,Fe,O.__bindingPointIndex),l.set(ye,Fe))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,Z={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,S=null,v=null,A=null,y=null,T=new Xe(0,0,0),E=0,b=!1,w=null,R=null,U=null,q=null,j=null,fe.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:he,bindFramebuffer:Me,drawBuffers:Re,useProgram:Ne,setBlending:re,setMaterial:ne,setFlipSided:Q,setCullFace:ee,setLineWidth:ge,setPolygonOffset:me,setScissorTest:we,activeTexture:Ve,bindTexture:ke,unbindTexture:I,compressedTexImage2D:_,compressedTexImage3D:D,texImage2D:Ee,texImage3D:de,updateUBOMapping:Le,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:J,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:xe,scissor:Te,viewport:De,reset:Ke}}function ov(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,_){return d?new OffscreenCanvas(I,_):cr("canvas")}function x(I,_,D){let J=1,V=ke(I);if((V.width>D||V.height>D)&&(J=D/Math.max(V.width,V.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(J*V.width),xe=Math.floor(J*V.height);u===void 0&&(u=g(X,xe));let ue=_?g(X,xe):u;return ue.width=X,ue.height=xe,ue.getContext("2d").drawImage(I,0,0,X,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+X+"x"+xe+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,_,D,J,V=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=_;if(_===s.RED&&(D===s.FLOAT&&(X=s.R32F),D===s.HALF_FLOAT&&(X=s.R16F),D===s.UNSIGNED_BYTE&&(X=s.R8)),_===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.R8UI),D===s.UNSIGNED_SHORT&&(X=s.R16UI),D===s.UNSIGNED_INT&&(X=s.R32UI),D===s.BYTE&&(X=s.R8I),D===s.SHORT&&(X=s.R16I),D===s.INT&&(X=s.R32I)),_===s.RG&&(D===s.FLOAT&&(X=s.RG32F),D===s.HALF_FLOAT&&(X=s.RG16F),D===s.UNSIGNED_BYTE&&(X=s.RG8)),_===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RG8UI),D===s.UNSIGNED_SHORT&&(X=s.RG16UI),D===s.UNSIGNED_INT&&(X=s.RG32UI),D===s.BYTE&&(X=s.RG8I),D===s.SHORT&&(X=s.RG16I),D===s.INT&&(X=s.RG32I)),_===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RGB8UI),D===s.UNSIGNED_SHORT&&(X=s.RGB16UI),D===s.UNSIGNED_INT&&(X=s.RGB32UI),D===s.BYTE&&(X=s.RGB8I),D===s.SHORT&&(X=s.RGB16I),D===s.INT&&(X=s.RGB32I)),_===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),D===s.UNSIGNED_INT&&(X=s.RGBA32UI),D===s.BYTE&&(X=s.RGBA8I),D===s.SHORT&&(X=s.RGBA16I),D===s.INT&&(X=s.RGBA32I)),_===s.RGB&&(D===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),_===s.RGBA){let xe=V?jr:dt.getTransfer(J);D===s.FLOAT&&(X=s.RGBA32F),D===s.HALF_FLOAT&&(X=s.RGBA16F),D===s.UNSIGNED_BYTE&&(X=xe===Mt?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(I,_){let D;return I?_===null||_===ss||_===Mr?D=s.DEPTH24_STENCIL8:_===Gn?D=s.DEPTH32F_STENCIL8:_===yr&&(D=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ss||_===Mr?D=s.DEPTH_COMPONENT24:_===Gn?D=s.DEPTH_COMPONENT32F:_===yr&&(D=s.DEPTH_COMPONENT16),D}function A(I,_){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==Nt?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function y(I){let _=I.target;_.removeEventListener("dispose",y),E(_),_.isVideoTexture&&h.delete(_)}function T(I){let _=I.target;_.removeEventListener("dispose",T),w(_)}function E(I){let _=n.get(I);if(_.__webglInit===void 0)return;let D=I.source,J=f.get(D);if(J){let V=J[_.__cacheKey];V.usedTimes--,V.usedTimes===0&&b(I),Object.keys(J).length===0&&f.delete(D)}n.remove(I)}function b(I){let _=n.get(I);s.deleteTexture(_.__webglTexture);let D=I.source,J=f.get(D);delete J[_.__cacheKey],o.memory.textures--}function w(I){let _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let V=0;V<_.__webglFramebuffer[J].length;V++)s.deleteFramebuffer(_.__webglFramebuffer[J][V]);else s.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)s.deleteFramebuffer(_.__webglFramebuffer[J]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=I.textures;for(let J=0,V=D.length;J<V;J++){let X=n.get(D[J]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(D[J])}n.remove(I)}let R=0;function U(){R=0}function q(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function j(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function W(I,_){let D=n.get(I);if(I.isVideoTexture&&we(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&D.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(D,I,_);return}}else I.isExternalTexture&&(D.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+_)}function B(I,_){let D=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&D.__version!==I.version){N(D,I,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+_)}function ie(I,_){let D=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&D.__version!==I.version){N(D,I,_);return}t.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+_)}function z(I,_){let D=n.get(I);if(I.version>0&&D.__version!==I.version){H(D,I,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+_)}let F={[Vt]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[or]:s.MIRRORED_REPEAT},Z={[Zt]:s.NEAREST,[sc]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[_r]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},te={[Hf]:s.NEVER,[Kf]:s.ALWAYS,[Wf]:s.LESS,[hh]:s.LEQUAL,[Xf]:s.EQUAL,[Zf]:s.GEQUAL,[qf]:s.GREATER,[Yf]:s.NOTEQUAL};function le(I,_){if(_.type===Gn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Nt||_.magFilter===_r||_.magFilter===Is||_.magFilter===Cn||_.minFilter===Nt||_.minFilter===_r||_.minFilter===Is||_.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,F[_.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,F[_.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,F[_.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Z[_.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Z[_.minFilter]),_.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Zt||_.minFilter!==Is&&_.minFilter!==Cn||_.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function fe(I,_){let D=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",y));let J=_.source,V=f.get(J);V===void 0&&(V={},f.set(J,V));let X=j(_);if(X!==I.__cacheKey){V[X]===void 0&&(V[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,D=!0),V[X].usedTimes++;let xe=V[I.__cacheKey];xe!==void 0&&(V[I.__cacheKey].usedTimes--,xe.usedTimes===0&&b(_)),I.__cacheKey=X,I.__webglTexture=V[X].texture}return D}function G(I,_,D){return Math.floor(Math.floor(I/D)/_)}function k(I,_,D,J){let X=I.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,D,J,_.data);else{X.sort((de,Te)=>de.start-Te.start);let xe=0;for(let de=1;de<X.length;de++){let Te=X[xe],De=X[de],Le=Te.start+Te.count,be=G(De.start,_.width,4),Ke=G(Te.start,_.width,4);De.start<=Le+1&&be===Ke&&G(De.start+De.count-1,_.width,4)===be?Te.count=Math.max(Te.count,De.start+De.count-Te.start):(++xe,X[xe]=De)}X.length=xe+1;let ue=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),Ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let de=0,Te=X.length;de<Te;de++){let De=X[de],Le=Math.floor(De.start/4),be=Math.ceil(De.count/4),Ke=Le%_.width,O=Math.floor(Le/_.width),ye=be,Pe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Ke,O,ye,Pe,D,J,_.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function N(I,_,D){let J=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=s.TEXTURE_3D);let V=fe(I,_),X=_.source;t.bindTexture(J,I.__webglTexture,s.TEXTURE0+D);let xe=n.get(X);if(X.version!==xe.__version||V===!0){t.activeTexture(s.TEXTURE0+D);let ue=dt.getPrimaries(dt.workingColorSpace),Ae=_.colorSpace===Gi?null:dt.getPrimaries(_.colorSpace),Ee=_.colorSpace===Gi||ue===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let de=x(_.image,!1,i.maxTextureSize);de=Ve(_,de);let Te=r.convert(_.format,_.colorSpace),De=r.convert(_.type),Le=S(_.internalFormat,Te,De,_.colorSpace,_.isVideoTexture);le(J,_);let be,Ke=_.mipmaps,O=_.isVideoTexture!==!0,ye=xe.__version===void 0||V===!0,Pe=X.dataReady,Fe=A(_,de);if(_.isDepthTexture)Le=v(_.format===Sr,_.type),ye&&(O?t.texStorage2D(s.TEXTURE_2D,1,Le,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Le,de.width,de.height,0,Te,De,null));else if(_.isDataTexture)if(Ke.length>0){O&&ye&&t.texStorage2D(s.TEXTURE_2D,Fe,Le,Ke[0].width,Ke[0].height);for(let Se=0,pe=Ke.length;Se<pe;Se++)be=Ke[Se],O?Pe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,be.width,be.height,Te,De,be.data):t.texImage2D(s.TEXTURE_2D,Se,Le,be.width,be.height,0,Te,De,be.data);_.generateMipmaps=!1}else O?(ye&&t.texStorage2D(s.TEXTURE_2D,Fe,Le,de.width,de.height),Pe&&k(_,de,Te,De)):t.texImage2D(s.TEXTURE_2D,0,Le,de.width,de.height,0,Te,De,de.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Le,Ke[0].width,Ke[0].height,de.depth);for(let Se=0,pe=Ke.length;Se<pe;Se++)if(be=Ke[Se],_.format!==In)if(Te!==null)if(O){if(Pe)if(_.layerUpdates.size>0){let Oe=vh(be.width,be.height,_.format,_.type);for(let We of _.layerUpdates){let ct=be.data.subarray(We*Oe/be.data.BYTES_PER_ELEMENT,(We+1)*Oe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,We,be.width,be.height,1,Te,ct)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,be.width,be.height,de.depth,Te,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Le,be.width,be.height,de.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,be.width,be.height,de.depth,Te,De,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,Le,be.width,be.height,de.depth,0,Te,De,be.data)}else{O&&ye&&t.texStorage2D(s.TEXTURE_2D,Fe,Le,Ke[0].width,Ke[0].height);for(let Se=0,pe=Ke.length;Se<pe;Se++)be=Ke[Se],_.format!==In?Te!==null?O?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Pe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,be.width,be.height,Te,De,be.data):t.texImage2D(s.TEXTURE_2D,Se,Le,be.width,be.height,0,Te,De,be.data)}else if(_.isDataArrayTexture)if(O){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,Le,de.width,de.height,de.depth),Pe)if(_.layerUpdates.size>0){let Se=vh(de.width,de.height,_.format,_.type);for(let pe of _.layerUpdates){let Oe=de.data.subarray(pe*Se/de.data.BYTES_PER_ELEMENT,(pe+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,de.width,de.height,1,Te,De,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,De,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,de.width,de.height,de.depth,0,Te,De,de.data);else if(_.isData3DTexture)O?(ye&&t.texStorage3D(s.TEXTURE_3D,Fe,Le,de.width,de.height,de.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,De,de.data)):t.texImage3D(s.TEXTURE_3D,0,Le,de.width,de.height,de.depth,0,Te,De,de.data);else if(_.isFramebufferTexture){if(ye)if(O)t.texStorage2D(s.TEXTURE_2D,Fe,Le,de.width,de.height);else{let Se=de.width,pe=de.height;for(let Oe=0;Oe<Fe;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Le,Se,pe,0,Te,De,null),Se>>=1,pe>>=1}}else if(Ke.length>0){if(O&&ye){let Se=ke(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Fe,Le,Se.width,Se.height)}for(let Se=0,pe=Ke.length;Se<pe;Se++)be=Ke[Se],O?Pe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Te,De,be):t.texImage2D(s.TEXTURE_2D,Se,Le,Te,De,be);_.generateMipmaps=!1}else if(O){if(ye){let Se=ke(de);t.texStorage2D(s.TEXTURE_2D,Fe,Le,Se.width,Se.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,De,de)}else t.texImage2D(s.TEXTURE_2D,0,Le,Te,De,de);m(_)&&p(J),xe.__version=X.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function H(I,_,D){if(_.image.length!==6)return;let J=fe(I,_),V=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+D);let X=n.get(V);if(V.version!==X.__version||J===!0){t.activeTexture(s.TEXTURE0+D);let xe=dt.getPrimaries(dt.workingColorSpace),ue=_.colorSpace===Gi?null:dt.getPrimaries(_.colorSpace),Ae=_.colorSpace===Gi||xe===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,Te=[];for(let pe=0;pe<6;pe++)!Ee&&!de?Te[pe]=x(_.image[pe],!0,i.maxCubemapSize):Te[pe]=de?_.image[pe].image:_.image[pe],Te[pe]=Ve(_,Te[pe]);let De=Te[0],Le=r.convert(_.format,_.colorSpace),be=r.convert(_.type),Ke=S(_.internalFormat,Le,be,_.colorSpace),O=_.isVideoTexture!==!0,ye=X.__version===void 0||J===!0,Pe=V.dataReady,Fe=A(_,De);le(s.TEXTURE_CUBE_MAP,_);let Se;if(Ee){O&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Ke,De.width,De.height);for(let pe=0;pe<6;pe++){Se=Te[pe].mipmaps;for(let Oe=0;Oe<Se.length;Oe++){let We=Se[Oe];_.format!==In?Le!==null?O?Pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,We.width,We.height,Le,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ke,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,We.width,We.height,Le,be,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ke,We.width,We.height,0,Le,be,We.data)}}}else{if(Se=_.mipmaps,O&&ye){Se.length>0&&Fe++;let pe=ke(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Ke,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(de){O?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Te[pe].width,Te[pe].height,Le,be,Te[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ke,Te[pe].width,Te[pe].height,0,Le,be,Te[pe].data);for(let Oe=0;Oe<Se.length;Oe++){let ct=Se[Oe].image[pe].image;O?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,ct.width,ct.height,Le,be,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ke,ct.width,ct.height,0,Le,be,ct.data)}}else{O?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Le,be,Te[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ke,Le,be,Te[pe]);for(let Oe=0;Oe<Se.length;Oe++){let We=Se[Oe];O?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Le,be,We.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ke,Le,be,We.image[pe])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),X.__version=V.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function he(I,_,D,J,V,X){let xe=r.convert(D.format,D.colorSpace),ue=r.convert(D.type),Ae=S(D.internalFormat,xe,ue,D.colorSpace),Ee=n.get(_),de=n.get(D);if(de.__renderTarget=_,!Ee.__hasExternalTextures){let Te=Math.max(1,_.width>>X),De=Math.max(1,_.height>>X);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,X,Ae,Te,De,_.depth,0,xe,ue,null):t.texImage2D(V,X,Ae,Te,De,0,xe,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,V,de.__webglTexture,0,ge(_)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,V,de.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(I,_,D){if(s.bindRenderbuffer(s.RENDERBUFFER,I),_.depthBuffer){let J=_.depthTexture,V=J&&J.isDepthTexture?J.type:null,X=v(_.stencilBuffer,V),xe=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=ge(_);me(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,X,_.width,_.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,X,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,X,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,I)}else{let J=_.textures;for(let V=0;V<J.length;V++){let X=J[V],xe=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),Ae=S(X.internalFormat,xe,ue,X.colorSpace),Ee=ge(_);D&&me(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,Ae,_.width,_.height):me(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,Ae,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let V=J.__webglTexture,X=ge(_);if(_.depthTexture.format===ar)me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0);else if(_.depthTexture.format===Sr)me(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let _=n.get(I),D=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let V=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",V)};J.addEventListener("dispose",V),_.__depthDisposeCallback=V}_.__boundDepthTexture=J}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Re(_.__webglFramebuffer[0],I):Re(_.__webglFramebuffer,I)}else if(D){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=s.createRenderbuffer(),Me(_.__webglDepthbuffer[J],I,!1);else{let V=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,X)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Me(_.__webglDepthbuffer,I,!1);else{let V=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(I,_,D){let J=n.get(I);_!==void 0&&he(J.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Ne(I)}function P(I){let _=I.texture,D=n.get(I),J=n.get(_);I.addEventListener("dispose",T);let V=I.textures,X=I.isWebGLCubeRenderTarget===!0,xe=V.length>1;if(xe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=_.version,o.memory.textures++),X){D.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)D.__webglFramebuffer[ue][Ae]=s.createFramebuffer()}else D.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)D.__webglFramebuffer[ue]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ue=0,Ae=V.length;ue<Ae;ue++){let Ee=n.get(V[ue]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&me(I)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ue=0;ue<V.length;ue++){let Ae=V[ue];D.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[ue]);let Ee=r.convert(Ae.format,Ae.colorSpace),de=r.convert(Ae.type),Te=S(Ae.internalFormat,Ee,de,Ae.colorSpace,I.isXRRenderTarget===!0),De=ge(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Te,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,D.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),Me(D.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),le(s.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)he(D.__webglFramebuffer[ue][Ae],I,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else he(D.__webglFramebuffer[ue],I,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ue=0,Ae=V.length;ue<Ae;ue++){let Ee=V[ue],de=n.get(Ee),Te=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,de.__webglTexture),le(Te,Ee),he(D.__webglFramebuffer,I,Ee,s.COLOR_ATTACHMENT0+ue,Te,0),m(Ee)&&p(Te)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),le(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)he(D.__webglFramebuffer[Ae],I,_,s.COLOR_ATTACHMENT0,ue,Ae);else he(D.__webglFramebuffer,I,_,s.COLOR_ATTACHMENT0,ue,0);m(_)&&p(ue),t.unbindTexture()}I.depthBuffer&&Ne(I)}function re(I){let _=I.textures;for(let D=0,J=_.length;D<J;D++){let V=_[D];if(m(V)){let X=M(I),xe=n.get(V).__webglTexture;t.bindTexture(X,xe),p(X),t.unbindTexture()}}}let ne=[],Q=[];function ee(I){if(I.samples>0){if(me(I)===!1){let _=I.textures,D=I.width,J=I.height,V=s.COLOR_BUFFER_BIT,X=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(I),ue=_.length>1;if(ue)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);let de=n.get(_[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,D,J,0,0,D,J,V,s.NEAREST),l===!0&&(ne.length=0,Q.length=0,ne.push(s.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(X),Q.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);let de=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let _=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ge(I){return Math.min(i.maxSamples,I.samples)}function me(I){let _=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function we(I){let _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function Ve(I,_){let D=I.colorSpace,J=I.format,V=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||D!==Kt&&D!==Gi&&(dt.getTransfer(D)===Mt?(J!==In||V!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=ie,this.setTextureCube=z,this.rebindTextures=Be,this.setupRenderTarget=P,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=he,this.useMultisampledRTT=me}function av(s,e){function t(n,i=Gi){let r,o=dt.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return s.BYTE;if(n===nh)return s.SHORT;if(n===yr)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===ss)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===rs)return s.HALF_FLOAT;if(n===rh)return s.ALPHA;if(n===oh)return s.RGB;if(n===In)return s.RGBA;if(n===ar)return s.DEPTH_COMPONENT;if(n===Sr)return s.DEPTH_STENCIL;if(n===os)return s.RED;if(n===cc)return s.RED_INTEGER;if(n===ah)return s.RG;if(n===lc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===Io||n===Po||n===Lo||n===Do)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:cv,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Ii{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ph,p={},M=t.getContextAttributes(),S=null,v=null,A=[],y=[],T=new ve,E=null,b=new gt;b.viewport=new at;let w=new gt;w.viewport=new at;let R=[b,w],U=new Za,q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=A[N];return H===void 0&&(H=new fr,A[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=A[N];return H===void 0&&(H=new fr,A[N]=H),H.getGripSpace()},this.getHand=function(N){let H=A[N];return H===void 0&&(H=new fr,A[N]=H),H.getHandSpace()};function W(N){let H=y.indexOf(N.inputSource);if(H===-1)return;let he=A[H];he!==void 0&&(he.update(N.inputSource,N.frame,c||o),he.dispatchEvent({type:N.type,data:N.inputSource}))}function B(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",ie);for(let N=0;N<A.length;N++){let H=y[N];H!==null&&(y[N]=null,A[N].disconnect(H))}q=null,j=null,m.reset();for(let N in p)delete p[N];e.setRenderTarget(S),d=null,f=null,u=null,i=null,v=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",B),i.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Me=null,Re=null;M.depth&&(Re=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?Sr:ar,Me=M.stencil?Mr:ss);let Ne={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:In,type:ti,depthTexture:new lo(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vn(d.framebufferWidth,d.framebufferHeight,{format:In,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),k.setContext(i),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(N){for(let H=0;H<N.removed.length;H++){let he=N.removed[H],Me=y.indexOf(he);Me>=0&&(y[Me]=null,A[Me].disconnect(he))}for(let H=0;H<N.added.length;H++){let he=N.added[H],Me=y.indexOf(he);if(Me===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=y.length){y.push(he),Me=Ne;break}else if(y[Ne]===null){y[Ne]=he,Me=Ne;break}if(Me===-1)break}let Re=A[Me];Re&&Re.connect(he)}}let z=new L,F=new L;function Z(N,H,he){z.setFromMatrixPosition(H.matrixWorld),F.setFromMatrixPosition(he.matrixWorld);let Me=z.distanceTo(F),Re=H.projectionMatrix.elements,Ne=he.projectionMatrix.elements,Be=Re[14]/(Re[10]-1),P=Re[14]/(Re[10]+1),re=(Re[9]+1)/Re[5],ne=(Re[9]-1)/Re[5],Q=(Re[8]-1)/Re[0],ee=(Ne[8]+1)/Ne[0],ge=Be*Q,me=Be*ee,we=Me/(-Q+ee),Ve=we*-Q;if(H.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Ve),N.translateZ(we),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Re[10]===-1)N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ke=Be+we,I=P+we,_=ge-Ve,D=me+(Me-Ve),J=re*P/I*ke,V=ne*P/I*ke;N.projectionMatrix.makePerspective(_,D,J,V,ke,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function te(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let H=N.near,he=N.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(he=m.depthFar)),U.near=w.near=b.near=H,U.far=w.far=b.far=he,(q!==U.near||j!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,j=U.far),U.layers.mask=N.layers.mask|6,b.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;let Me=N.parent,Re=U.cameras;te(U,Me);for(let Ne=0;Ne<Re.length;Ne++)te(Re[Ne],Me);Re.length===2?Z(U,b,w):U.projectionMatrix.copy(b.projectionMatrix),le(N,U,Me)};function le(N,H,he){he===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(he.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ys*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(N){return p[N]};let fe=null;function G(N,H){if(h=H.getViewerPose(c||o),g=H,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Me=!1;he.length!==U.cameras.length&&(U.cameras.length=0,Me=!0);for(let P=0;P<he.length;P++){let re=he[P],ne=null;if(d!==null)ne=d.getViewport(re);else{let ee=u.getViewSubImage(f,re);ne=ee.viewport,P===0&&(e.setRenderTargetTextures(v,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(v))}let Q=R[P];Q===void 0&&(Q=new gt,Q.layers.enable(P),Q.viewport=new at,R[P]=Q),Q.matrix.fromArray(re.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(re.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ne.x,ne.y,ne.width,ne.height),P===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Me===!0&&U.cameras.push(Q)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(he[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<he.length;P++){let re=he[P].camera;if(re){let ne=p[re];ne||(ne=new ho,p[re]=ne);let Q=u.getCameraImage(re);ne.sourceTexture=Q}}}}for(let he=0;he<A.length;he++){let Me=y[he],Re=A[he];Me!==null&&Re!==void 0&&Re.update(Me,H,c||o)}fe&&fe(N,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let k=new Cd;k.setAnimationLoop(G),this.setAnimationLoop=function(N){fe=N},this.dispose=function(){}}},Ds=new en,hv=new Je;function uv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(Ds)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fv(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(M,A);let y=e.render.frame;r[M.id]!==y&&(f(M),r[M.id]=y)}function h(M){let S=u();M.__bindingPointIndex=S;let v=s.createBuffer(),A=M.__size,y=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=i[M.id],v=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let y=0,T=v.length;y<T;y++){let E=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,w=E.length;b<w;b++){let R=E[b];if(d(R,y,b,A)===!0){let U=R.__offset,q=Array.isArray(R.value)?R.value:[R.value],j=0;for(let W=0;W<q.length;W++){let B=q[W],ie=x(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+j,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,j),j+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,S,v,A){let y=M.value,T=S+"_"+v;if(A[T]===void 0)return typeof y=="number"||typeof y=="boolean"?A[T]=y:A[T]=y.clone(),!0;{let E=A[T];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return A[T]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function g(M){let S=M.uniforms,v=0,A=16;for(let T=0,E=S.length;T<E;T++){let b=Array.isArray(S[T])?S[T]:[S[T]];for(let w=0,R=b.length;w<R;w++){let U=b[w],q=Array.isArray(U.value)?U.value:[U.value];for(let j=0,W=q.length;j<W;j++){let B=q[j],ie=x(B),z=v%A,F=z%ie.boundary,Z=z+F;v+=F,Z!==0&&A-Z<ie.storage&&(v+=A-Z),U.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=ie.storage}}}let y=v%A;return y>0&&(v+=A-y),M.__size=v,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Wc=class{constructor(e={}){let{canvas:t=Jf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=yt;let y=0,T=0,E=null,b=-1,w=null,R=new at,U=new at,q=null,j=new Xe(0),W=0,B=t.width,ie=t.height,z=1,F=null,Z=null,te=new at(0,0,B,ie),le=new at(0,0,B,ie),fe=!1,G=new pr,k=!1,N=!1,H=new Je,he=new L,Me=new at,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Be(){return E===null?z:1}let P=n;function re(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),P===null){let K="webgl2";if(P=re(K,C),P===null)throw re(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ne,Q,ee,ge,me,we,Ve,ke,I,_,D,J,V,X,xe,ue,Ae,Ee,de,Te,De,Le,be,Ke;function O(){ne=new Ig(P),ne.init(),Le=new av(P,ne),Q=new bg(P,ne,e,Le),ee=new rv(P,ne),Q.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),ge=new Dg(P),me=new qx,we=new ov(P,ne,ee,me,Q,Le,ge),Ve=new wg(v),ke=new Cg(v),I=new zm(P),be=new Mg(P,I),_=new Pg(P,I,ge,be),D=new Ng(P,_,I,ge),de=new Ug(P,Q,we),ue=new Tg(me),J=new Xx(v,Ve,ke,ne,Q,be,ue),V=new uv(v,me),X=new Zx,xe=new ev(ne),Ee=new yg(v,Ve,ke,ee,D,d,l),Ae=new iv(v,D,Q),Ke=new fv(P,ge,Q,ee),Te=new Sg(P,ne,ge),De=new Lg(P,ne,ge),ge.programs=J.programs,v.capabilities=Q,v.extensions=ne,v.properties=me,v.renderLists=X,v.shadowMap=Ae,v.state=ee,v.info=ge}O();let ye=new Lh(v,P);this.xr=ye,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(B,ie,!1))},this.getSize=function(C){return C.set(B,ie)},this.setSize=function(C,K,ae=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,ie=K,t.width=Math.floor(C*z),t.height=Math.floor(K*z),ae===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(B*z,ie*z).floor()},this.setDrawingBufferSize=function(C,K,ae){B=C,ie=K,z=ae,t.width=Math.floor(C*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,K,ae,ce){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,K,ae,ce),ee.viewport(R.copy(te).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(le)},this.setScissor=function(C,K,ae,ce){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,K,ae,ce),ee.scissor(U.copy(le).multiplyScalar(z).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){ee.setScissorTest(fe=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,ae=!0){let ce=0;if(C){let $=!1;if(E!==null){let Ce=E.texture.format;$=Ce===hc||Ce===lc||Ce===cc}if($){let Ce=E.texture.type,Y=Ce===ti||Ce===ss||Ce===yr||Ce===Mr||Ce===oc||Ce===ac,oe=Ee.getClearColor(),se=Ee.getClearAlpha(),_e=oe.r,Ie=oe.g,Ue=oe.b;Y?(g[0]=_e,g[1]=Ie,g[2]=Ue,g[3]=se,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=_e,x[1]=Ie,x[2]=Ue,x[3]=se,P.clearBufferiv(P.COLOR,0,x))}else ce|=P.COLOR_BUFFER_BIT}K&&(ce|=P.DEPTH_BUFFER_BIT),ae&&(ce|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ee.dispose(),X.dispose(),xe.dispose(),me.dispose(),Ve.dispose(),ke.dispose(),D.dispose(),be.dispose(),Ke.dispose(),J.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",rn),ye.removeEventListener("sessionend",ls),Mn.stop()};function Pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=ge.autoReset,K=Ae.enabled,ae=Ae.autoUpdate,ce=Ae.needsUpdate,$=Ae.type;O(),ge.autoReset=C,Ae.enabled=K,Ae.autoUpdate=ae,Ae.needsUpdate=ce,Ae.type=$}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let K=C.target;K.removeEventListener("dispose",pe),Oe(K)}function Oe(C){We(C),me.remove(C)}function We(C){let K=me.get(C).programs;K!==void 0&&(K.forEach(function(ae){J.releaseProgram(ae)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ae,ce,$,Ce){K===null&&(K=Re);let Y=$.isMesh&&$.matrixWorld.determinant()<0,oe=jc(C,K,ae,ce,$);ee.setMaterial(ce,Y);let se=ae.index,_e=1;if(ce.wireframe===!0){if(se=_.getWireframeAttribute(ae),se===void 0)return;_e=2}let Ie=ae.drawRange,Ue=ae.attributes.position,He=Ie.start*_e,Qe=(Ie.start+Ie.count)*_e;Ce!==null&&(He=Math.max(He,Ce.start*_e),Qe=Math.min(Qe,(Ce.start+Ce.count)*_e)),se!==null?(He=Math.max(He,0),Qe=Math.min(Qe,se.count)):Ue!=null&&(He=Math.max(He,0),Qe=Math.min(Qe,Ue.count));let lt=Qe-He;if(lt<0||lt===1/0)return;be.setup($,ce,oe,ae,se);let ft,it=Te;if(se!==null&&(ft=I.get(se),it=De,it.setIndex(ft)),$.isMesh)ce.wireframe===!0?(ee.setLineWidth(ce.wireframeLinewidth*Be()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if($.isLine){let Ye=ce.linewidth;Ye===void 0&&(Ye=1),ee.setLineWidth(Ye*Be()),$.isLineSegments?it.setMode(P.LINES):$.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else $.isPoints?it.setMode(P.POINTS):$.isSprite&&it.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))it.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,xt=$._multiDrawCounts,ht=$._multiDrawCount,on=se?I.get(se).bytesPerElement:1,Yi=me.get(ce).currentProgram.getUniforms();for(let Lt=0;Lt<ht;Lt++)Yi.setValue(P,"_gl_DrawID",Lt),it.render(Ye[Lt]/on,xt[Lt])}else if($.isInstancedMesh)it.renderInstances(He,lt,$.count);else if(ae.isInstancedBufferGeometry){let Ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,xt=Math.min(ae.instanceCount,Ye);it.renderInstances(He,lt,xt)}else it.render(He,lt)};function ct(C,K,ae){C.transparent===!0&&C.side===Et&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,si(C,K,ae),C.side=$n,C.needsUpdate=!0,si(C,K,ae),C.side=Et):si(C,K,ae)}this.compile=function(C,K,ae=null){ae===null&&(ae=C),p=xe.get(ae),p.init(K),S.push(p),ae.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==ae&&C.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ce=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Y=0;Y<Ce.length;Y++){let oe=Ce[Y];ct(oe,ae,$),ce.add(oe)}else ct(Ce,ae,$),ce.add(Ce)}),p=S.pop(),ce},this.compileAsync=function(C,K,ae=null){let ce=this.compile(C,K,ae);return new Promise($=>{function Ce(){if(ce.forEach(function(Y){me.get(Y).currentProgram.isReady()&&ce.delete(Y)}),ce.size===0){$(C);return}setTimeout(Ce,10)}ne.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let nt=null;function fn(C){nt&&nt(C)}function rn(){Mn.stop()}function ls(){Mn.start()}let Mn=new Cd;Mn.setAnimationLoop(fn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){nt=C,ye.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},ye.addEventListener("sessionstart",rn),ye.addEventListener("sessionend",ls),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(K),K=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,K,E),p=xe.get(C,S.length),p.init(K),S.push(p),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G.setFromProjectionMatrix(H,Jn,K.reversedDepth),N=this.localClippingEnabled,k=ue.init(this.clippingPlanes,N),m=X.get(C,M.length),m.init(),M.push(m),ye.enabled===!0&&ye.isPresenting===!0){let Ce=v.xr.getDepthSensingMesh();Ce!==null&&ii(Ce,K,-1/0,v.sortObjects)}ii(C,K,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,Z),Ne=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ne&&Ee.addToRenderList(m,C),this.info.render.frame++,k===!0&&ue.beginShadows();let ae=p.state.shadowsArray;Ae.render(ae,C,K),k===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,$=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Ce=K.cameras;if($.length>0)for(let Y=0,oe=Ce.length;Y<oe;Y++){let se=Ce[Y];Wo(ce,$,C,se)}Ne&&Ee.render(C);for(let Y=0,oe=Ce.length;Y<oe;Y++){let se=Ce[Y];Mi(m,C,se,se.viewport)}}else $.length>0&&Wo(ce,$,C,K),Ne&&Ee.render(C),Mi(m,C,K);E!==null&&T===0&&(we.updateMultisampleRenderTarget(E),we.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,K),be.resetDefaultState(),b=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],k===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ii(C,K,ae,ce){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){ce&&Me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let Y=D.update(C),oe=C.material;oe.visible&&m.push(C,Y,oe,ae,Me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){let Y=D.update(C),oe=C.material;if(ce&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Me.copy(C.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),Me.copy(Y.boundingSphere.center)),Me.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(oe)){let se=Y.groups;for(let _e=0,Ie=se.length;_e<Ie;_e++){let Ue=se[_e],He=oe[Ue.materialIndex];He&&He.visible&&m.push(C,Y,He,ae,Me.z,Ue)}}else oe.visible&&m.push(C,Y,oe,ae,Me.z,null)}}let Ce=C.children;for(let Y=0,oe=Ce.length;Y<oe;Y++)ii(Ce[Y],K,ae,ce)}function Mi(C,K,ae,ce){let $=C.opaque,Ce=C.transmissive,Y=C.transparent;p.setupLightsView(ae),k===!0&&ue.setGlobalState(v.clippingPlanes,ae),ce&&ee.viewport(R.copy(ce)),$.length>0&&zs($,K,ae),Ce.length>0&&zs(Ce,K,ae),Y.length>0&&zs(Y,K,ae),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Wo(C,K,ae,ce){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new Vn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?rs:ti,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[ce.id],Y=ce.viewport||R;Ce.setSize(Y.z*v.transmissionResolutionScale,Y.w*v.transmissionResolutionScale);let oe=v.getRenderTarget(),se=v.getActiveCubeFace(),_e=v.getActiveMipmapLevel();v.setRenderTarget(Ce),v.getClearColor(j),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Ne&&Ee.render(ae);let Ie=v.toneMapping;v.toneMapping=Vi;let Ue=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),k===!0&&ue.setGlobalState(v.clippingPlanes,ce),zs(C,ae,ce),we.updateMultisampleRenderTarget(Ce),we.updateRenderTargetMipmap(Ce),ne.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Qe=0,lt=K.length;Qe<lt;Qe++){let ft=K[Qe],it=ft.object,Ye=ft.geometry,xt=ft.material,ht=ft.group;if(xt.side===Et&&it.layers.test(ce.layers)){let on=xt.side;xt.side=Jt,xt.needsUpdate=!0,Nr(it,ae,ce,Ye,xt,ht),xt.side=on,xt.needsUpdate=!0,He=!0}}He===!0&&(we.updateMultisampleRenderTarget(Ce),we.updateRenderTargetMipmap(Ce))}v.setRenderTarget(oe,se,_e),v.setClearColor(j,W),Ue!==void 0&&(ce.viewport=Ue),v.toneMapping=Ie}function zs(C,K,ae){let ce=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Ce=C.length;$<Ce;$++){let Y=C[$],oe=Y.object,se=Y.geometry,_e=Y.group,Ie=Y.material;Ie.allowOverride===!0&&ce!==null&&(Ie=ce),oe.layers.test(ae.layers)&&Nr(oe,K,ae,se,Ie,_e)}}function Nr(C,K,ae,ce,$,Ce){C.onBeforeRender(v,K,ae,ce,$,Ce),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(v,K,ae,ce,C,Ce),$.transparent===!0&&$.side===Et&&$.forceSinglePass===!1?($.side=Jt,$.needsUpdate=!0,v.renderBufferDirect(ae,K,ce,$,C,Ce),$.side=$n,$.needsUpdate=!0,v.renderBufferDirect(ae,K,ce,$,C,Ce),$.side=Et):v.renderBufferDirect(ae,K,ce,$,C,Ce),C.onAfterRender(v,K,ae,ce,$,Ce)}function si(C,K,ae){K.isScene!==!0&&(K=Re);let ce=me.get(C),$=p.state.lights,Ce=p.state.shadowsArray,Y=$.state.version,oe=J.getParameters(C,$.state,Ce,K,ae),se=J.getProgramCacheKey(oe),_e=ce.programs;ce.environment=C.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(C.isMeshStandardMaterial?ke:Ve).get(C.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,_e===void 0&&(C.addEventListener("dispose",pe),_e=new Map,ce.programs=_e);let Ie=_e.get(se);if(Ie!==void 0){if(ce.currentProgram===Ie&&ce.lightsStateVersion===Y)return qo(C,oe),Ie}else oe.uniforms=J.getUniforms(C),C.onBeforeCompile(oe,v),Ie=J.acquireProgram(oe,se),_e.set(se,Ie),ce.uniforms=oe.uniforms;let Ue=ce.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),qo(C,oe),ce.needsLights=Qc(C),ce.lightsStateVersion=Y,ce.needsLights&&(Ue.ambientLightColor.value=$.state.ambient,Ue.lightProbe.value=$.state.probe,Ue.directionalLights.value=$.state.directional,Ue.directionalLightShadows.value=$.state.directionalShadow,Ue.spotLights.value=$.state.spot,Ue.spotLightShadows.value=$.state.spotShadow,Ue.rectAreaLights.value=$.state.rectArea,Ue.ltc_1.value=$.state.rectAreaLTC1,Ue.ltc_2.value=$.state.rectAreaLTC2,Ue.pointLights.value=$.state.point,Ue.pointLightShadows.value=$.state.pointShadow,Ue.hemisphereLights.value=$.state.hemi,Ue.directionalShadowMap.value=$.state.directionalShadowMap,Ue.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ue.spotShadowMap.value=$.state.spotShadowMap,Ue.spotLightMatrix.value=$.state.spotLightMatrix,Ue.spotLightMap.value=$.state.spotLightMap,Ue.pointShadowMap.value=$.state.pointShadowMap,Ue.pointShadowMatrix.value=$.state.pointShadowMatrix),ce.currentProgram=Ie,ce.uniformsList=null,Ie}function Xo(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Ar.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function qo(C,K){let ae=me.get(C);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function jc(C,K,ae,ce,$){K.isScene!==!0&&(K=Re),we.resetTextureUnits();let Ce=K.fog,Y=ce.isMeshStandardMaterial?K.environment:null,oe=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Kt,se=(ce.isMeshStandardMaterial?ke:Ve).get(ce.envMap||Y),_e=ce.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ie=!!ae.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ue=!!ae.morphAttributes.position,He=!!ae.morphAttributes.normal,Qe=!!ae.morphAttributes.color,lt=Vi;ce.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(lt=v.toneMapping);let ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,it=ft!==void 0?ft.length:0,Ye=me.get(ce),xt=p.state.lights;if(k===!0&&(N===!0||C!==w)){let an=C===w&&ce.id===b;ue.setState(ce,C,an)}let ht=!1;ce.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==xt.state.version||Ye.outputColorSpace!==oe||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==se||ce.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==_e||Ye.vertexTangents!==Ie||Ye.morphTargets!==Ue||Ye.morphNormals!==He||Ye.morphColors!==Qe||Ye.toneMapping!==lt||Ye.morphTargetsCount!==it)&&(ht=!0):(ht=!0,Ye.__version=ce.version);let on=Ye.currentProgram;ht===!0&&(on=si(ce,K,$));let Yi=!1,Lt=!1,Nn=!1,vt=on.getUniforms(),Fn=Ye.uniforms;if(ee.useProgram(on.program)&&(Yi=!0,Lt=!0,Nn=!0),ce.id!==b&&(b=ce.id,Lt=!0),Yi||w!==C){ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(P,"projectionMatrix",C.projectionMatrix),vt.setValue(P,"viewMatrix",C.matrixWorldInverse);let dn=vt.map.cameraPosition;dn!==void 0&&dn.setValue(P,he.setFromMatrixPosition(C.matrixWorld)),Q.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&vt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Lt=!0,Nn=!0)}if($.isSkinnedMesh){vt.setOptional(P,$,"bindMatrix"),vt.setOptional(P,$,"bindMatrixInverse");let an=$.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),vt.setValue(P,"boneTexture",an.boneTexture,we))}$.isBatchedMesh&&(vt.setOptional(P,$,"batchingTexture"),vt.setValue(P,"batchingTexture",$._matricesTexture,we),vt.setOptional(P,$,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",$._indirectTexture,we),vt.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",$._colorsTexture,we));let On=ae.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&de.update($,ae,on),(Lt||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,vt.setValue(P,"receiveShadow",$.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Fn.envMap.value=se,Fn.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&K.environment!==null&&(Fn.envMapIntensity.value=K.environmentIntensity),Lt&&(vt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&ks(Fn,Nn),Ce&&ce.fog===!0&&V.refreshFogUniforms(Fn,Ce),V.refreshMaterialUniforms(Fn,ce,z,ie,p.state.transmissionRenderTarget[C.id]),Ar.upload(P,Xo(Ye),Fn,we)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ar.upload(P,Xo(Ye),Fn,we),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&vt.setValue(P,"center",$.center),vt.setValue(P,"modelViewMatrix",$.modelViewMatrix),vt.setValue(P,"normalMatrix",$.normalMatrix),vt.setValue(P,"modelMatrix",$.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let an=ce.uniformsGroups;for(let dn=0,nl=an.length;dn<nl;dn++){let hs=an[dn];Ke.update(hs,on),Ke.bind(hs,on)}}return on}function ks(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Qc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,K,ae){let ce=me.get(C);ce.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=K,me.get(C.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ae,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let ae=me.get(C);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0};let el=P.createFramebuffer();this.setRenderTarget=function(C,K=0,ae=0){E=C,y=K,T=ae;let ce=!0,$=null,Ce=!1,Y=!1;if(C){let se=me.get(C);if(se.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(P.FRAMEBUFFER,null),ce=!1;else if(se.__webglFramebuffer===void 0)we.setupRenderTarget(C);else if(se.__hasExternalTextures)we.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ue=C.depthTexture;if(se.__boundDepthTexture!==Ue){if(Ue!==null&&me.has(Ue)&&(C.width!==Ue.image.width||C.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(C)}}let _e=C.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Y=!0);let Ie=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ie[K])?$=Ie[K][ae]:$=Ie[K],Ce=!0):C.samples>0&&we.useMultisampledRTT(C)===!1?$=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?$=Ie[ae]:$=Ie,R.copy(C.viewport),U.copy(C.scissor),q=C.scissorTest}else R.copy(te).multiplyScalar(z).floor(),U.copy(le).multiplyScalar(z).floor(),q=fe;if(ae!==0&&($=el),ee.bindFramebuffer(P.FRAMEBUFFER,$)&&ce&&ee.drawBuffers(C,$),ee.viewport(R),ee.scissor(U),ee.setScissorTest(q),Ce){let se=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+K,se.__webglTexture,ae)}else if(Y){let se=K;for(let _e=0;_e<C.textures.length;_e++){let Ie=me.get(C.textures[_e]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+_e,Ie.__webglTexture,ae,se)}}else if(C!==null&&ae!==0){let se=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,se.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(C,K,ae,ce,$,Ce,Y,oe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(se=se[Y]),se){ee.bindFramebuffer(P.FRAMEBUFFER,se);try{let _e=C.textures[oe],Ie=_e.format,Ue=_e.type;if(!Q.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ce&&ae>=0&&ae<=C.height-$&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+oe),P.readPixels(K,ae,ce,$,Le.convert(Ie),Le.convert(Ue),Ce))}finally{let _e=E!==null?me.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(C,K,ae,ce,$,Ce,Y,oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(se=se[Y]),se)if(K>=0&&K<=C.width-ce&&ae>=0&&ae<=C.height-$){ee.bindFramebuffer(P.FRAMEBUFFER,se);let _e=C.textures[oe],Ie=_e.format,Ue=_e.type;if(!Q.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.bufferData(P.PIXEL_PACK_BUFFER,Ce.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+oe),P.readPixels(K,ae,ce,$,Le.convert(Ie),Le.convert(Ue),0);let Qe=E!==null?me.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,Qe);let lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $f(P,lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,He),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ce),P.deleteBuffer(He),P.deleteSync(lt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,ae=0){let ce=Math.pow(2,-ae),$=Math.floor(C.image.width*ce),Ce=Math.floor(C.image.height*ce),Y=K!==null?K.x:0,oe=K!==null?K.y:0;we.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,ae,0,0,Y,oe,$,Ce),ee.unbindTexture()};let Yo=P.createFramebuffer(),tl=P.createFramebuffer();this.copyTextureToTexture=function(C,K,ae=null,ce=null,$=0,Ce=null){Ce===null&&($!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=$,$=0):Ce=0);let Y,oe,se,_e,Ie,Ue,He,Qe,lt,ft=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(ae!==null)Y=ae.max.x-ae.min.x,oe=ae.max.y-ae.min.y,se=ae.isBox3?ae.max.z-ae.min.z:1,_e=ae.min.x,Ie=ae.min.y,Ue=ae.isBox3?ae.min.z:0;else{let On=Math.pow(2,-$);Y=Math.floor(ft.width*On),oe=Math.floor(ft.height*On),C.isDataArrayTexture?se=ft.depth:C.isData3DTexture?se=Math.floor(ft.depth*On):se=1,_e=0,Ie=0,Ue=0}ce!==null?(He=ce.x,Qe=ce.y,lt=ce.z):(He=0,Qe=0,lt=0);let it=Le.convert(K.format),Ye=Le.convert(K.type),xt;K.isData3DTexture?(we.setTexture3D(K,0),xt=P.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(we.setTexture2DArray(K,0),xt=P.TEXTURE_2D_ARRAY):(we.setTexture2D(K,0),xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment);let ht=P.getParameter(P.UNPACK_ROW_LENGTH),on=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Yi=P.getParameter(P.UNPACK_SKIP_PIXELS),Lt=P.getParameter(P.UNPACK_SKIP_ROWS),Nn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_e),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ie),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue);let vt=C.isDataArrayTexture||C.isData3DTexture,Fn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let On=me.get(C),an=me.get(K),dn=me.get(On.__renderTarget),nl=me.get(an.__renderTarget);ee.bindFramebuffer(P.READ_FRAMEBUFFER,dn.__webglFramebuffer),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let hs=0;hs<se;hs++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(C).__webglTexture,$,Ue+hs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(K).__webglTexture,Ce,lt+hs)),P.blitFramebuffer(_e,Ie,Y,oe,He,Qe,Y,oe,P.DEPTH_BUFFER_BIT,P.NEAREST);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||me.has(C)){let On=me.get(C),an=me.get(K);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Yo),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,tl);for(let dn=0;dn<se;dn++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,On.__webglTexture,$,Ue+dn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,On.__webglTexture,$),Fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,Ce,lt+dn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,Ce),$!==0?P.blitFramebuffer(_e,Ie,Y,oe,He,Qe,Y,oe,P.COLOR_BUFFER_BIT,P.NEAREST):Fn?P.copyTexSubImage3D(xt,Ce,He,Qe,lt+dn,_e,Ie,Y,oe):P.copyTexSubImage2D(xt,Ce,He,Qe,_e,Ie,Y,oe);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Fn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(xt,Ce,He,Qe,lt,Y,oe,se,it,Ye,ft.data):K.isCompressedArrayTexture?P.compressedTexSubImage3D(xt,Ce,He,Qe,lt,Y,oe,se,it,ft.data):P.texSubImage3D(xt,Ce,He,Qe,lt,Y,oe,se,it,Ye,ft):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ce,He,Qe,Y,oe,it,Ye,ft.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ce,He,Qe,ft.width,ft.height,it,ft.data):P.texSubImage2D(P.TEXTURE_2D,Ce,He,Qe,Y,oe,it,Ye,ft);P.pixelStorei(P.UNPACK_ROW_LENGTH,ht),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,on),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Lt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nn),Ce===0&&K.generateMipmaps&&P.generateMipmap(xt),ee.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&we.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?we.setTextureCube(C,0):C.isData3DTexture?we.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?we.setTexture2DArray(C,0):we.setTexture2D(C,0),ee.unbindTexture()},this.resetState=function(){y=0,T=0,E=null,ee.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Wi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new $e,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ud(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Ud(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ud(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new At(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Uh(s,e){if(e===ch)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===br||e===Uo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===br)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var qc=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(e);o=zi.resolveURL(c,this.path)}else o=zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zd){try{o[ut.KHR_BINARY_GLTF]=new nu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new zh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new iu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new su;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new ru;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function dv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Kt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new un(h),c.distance=u;break;case"spot":c=new wo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return tt}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(i)}},kh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},eu=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},tu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Je,m=new L,p=new Ct,M=new L(1,1,1),S=new Pi(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(m,p,M));for(let v in l)if(v==="_COLOR_0"){let A=l[v];S.instanceColor=new is(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);bt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zd="glTF",Fo=12,Nd={JSON:1313821514,BIN:5130562},nu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fo,r=new DataView(e,Fo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Nd.JSON){let c=new Uint8Array(e,Fo+o,a);this.content=n.decode(c)}else if(l===Nd.BIN){let c=Fo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=au[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=au[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Rr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,Kt,f)})})}},su=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ru=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Yc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,M=1-m,S=p-f+u;for(let v=0;v!==a;v++){let A=o[x+v+a],y=o[x+v+l]*h,T=o[g+v+a],E=o[g+v]*h;r[v]=M*A+S*y+m*T+p*E}return r}},pv=new Ct,ou=class extends Yc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return pv.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fd={9728:Zt,9729:Nt,9984:sc,9985:_r,9986:Is,9987:Cn},Od={33071:ri,33648:or,10497:Vt},Nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mv={CUBICSPLINE:void 0,LINEAR:_s,STEP:vs},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),s.DefaultMaterial}function Fs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function vv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _v(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=s.indices+":"+Oh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oh(s.targets[n]);return e}function Oh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mv=new Je,lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new mi(this.options.manager):this.textureLoader=new Ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Fs(r,a,i),vi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(zi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Nh[i.type],a=Rr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new At(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nh[i.type],c=Rr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(M);S||(x=new c(a,p*d,i.count*d/h),S=new Ms(x,d/h),t.cache.add(M,S)),m=new ns(S,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new At(x,l,g);if(i.sparse!==void 0){let p=Nh.SCALAR,M=Rr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new M(o[1],S,i.sparse.count*p),y=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=A.length;T<E;T++){let b=A[T];if(m.setX(b,y[T*l]),l>=2&&m.setY(b,y[T*l+1]),l>=3&&m.setZ(b,y[T*l+2]),l>=4&&m.setW(b,y[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Fd[f.magFilter]||Nt,h.minFilter=Fd[f.minFilter]||Cn,h.wrapS=Od[f.wrapS]||Vt,h.wrapT=Od[f.wrapT]||Vt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Gt(x);m.needsUpdate=!0,f(m)}),t.load(zi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),vi(u,o),u.userData.mimeType=o.mimeType||yv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new En,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ci,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Kt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tt){let u=r.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==tt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(i,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=_v(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bd(new $e,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?gv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,M=c[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new oo(x,M):new je(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Uh(p.geometry,Uo):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Uh(p.geometry,br));else if(m.mode===Hn.LINES)p=new li(x,M);else if(m.mode===Hn.LINE_STRIP)p=new Li(x,M);else if(m.mode===Hn.LINE_LOOP)p=new co(x,M);else if(m.mode===Hn.POINTS)p=new Ft(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&vv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),m.extensions&&Fs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fs(i,u[0],r),u[0];let f=new qe;r.extensions&&Fs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gt(mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Es(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ao(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let S=0,v=f.length;S<v;S++){let A=f[S],y=d[S],T=g[S],E=x[S],b=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let w=n._createAnimationTracks(A,y,T,E,b);if(w)for(let R=0;R<w.length;R++)p.push(w[R])}let M=new bo(r,void 0,p);return vi(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Mv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new dr:c.length>1?h=new qe:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),vi(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof ln||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(as[r.path]){case as.weights:c=ui;break;case as.rotation:c=fi;break;case as.translation:case as.scale:c=di;break;default:n.itemSize===1?c=ui:c=di;break}let h=i.interpolation!==void 0?mv[i.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+as[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof fi?ou:Yc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sv(s,e,t){let n=e.attributes,i=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=cu(Rr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=cu(Rr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Bd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=au[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),vi(s,e),Sv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?xv(s,e.targets,t):s})}var Oo=new L;function Wn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),h=1-Oo.angleTo(s)/l;return Math.sign(Oo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Cr=class s extends Bt{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=Wn(x,c,"z","y",r,n),d[M+1]=1-Wn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-Wn(x,c,"z","y",r,n),d[M+1]=1-Wn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-Wn(x,c,"x","z",r,e),d[M+1]=Wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-Wn(x,c,"x","z",r,e),d[M+1]=1-Wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-Wn(x,c,"x","y",r,e),d[M+1]=1-Wn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=Wn(x,c,"x","y",r,e),d[M+1]=1-Wn(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Xn=Math.PI,hu=Xn*2,Xi=(s,e=.35,t=.83,n={})=>new Dt({color:s,roughness:e,metalness:t,...n}),Pn=Xi(14277856,.27),_i=Xi(7831176,.36),Ir=Xi(1514018,.39),Bo=Xi(16759904,.25,.91),bv=new tt({color:16744760});function xn(s,e,t,n=0,i=0,r=0){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}var Ut=(s,e,t,n,i,r,o,a,l=0)=>xn(s,l?new Cr(r,o,a,2,l):new Bt(r,o,a),e,t,n,i);function Pr(s,e,t,n,i,r,o,a=32){let l=xn(s,new Tt(r,r,o,a),e,t,n,i);return l.rotation.x=Xn/2,l}function Os(s,e,t,n,i=.018,r=8){let o=new L(...t),a=new L(...n),l=a.clone().sub(o),c=xn(s,new Tt(i,i,l.length(),r),e);return c.position.copy(o.lerp(a,.5)),c.quaternion.setFromUnitVectors(new L(0,1,0),l.normalize()),c}function zo(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new hn(n);return i.colorSpace=yt,i.anisotropy=4,i}function kd(s){let e=new Map;s.updateMatrixWorld(),s.traverse(t=>{if(!t.isMesh||t.userData.keep)return;let n=t.material;e.has(n)||e.set(n,[]),e.get(n).push(t)});for(let[t,n]of e){if(n.length<2)continue;let i=n.map(r=>{let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry;return o.applyMatrix4(r.matrixWorld),r.removeFromParent(),o});xn(s,Wi(i),t)}return s}function Gd(){let s=zo(1024,512,(e,t,n)=>{let i=e.createLinearGradient(0,0,0,n);for(let[r,o]of[[0,"#adc8fe"],[.19,"#526687"],[.38,"#0a0d16"],[.51,"#010209"],[.52,"#fffbe8"],[.56,"#7d93ab"],[.7,"#16253f"],[1,"#9fc5ed"]])i.addColorStop(r,o);e.fillStyle=i,e.fillRect(0,0,t,n);for(let r of[16,170,445,655,815])e.fillStyle=r===445?"#f1b16b":"#fff",e.fillRect(r,90,54,165),e.fillStyle="#050608",e.fillRect(r+60,40,24,304)});return s.mapping=vr,s}function Hd(s,e,t){s.userData.loading=!0,new qc().load("./assets/orbit/"+e+".glb",({scene:n})=>{s.userData.loading=!1,s.add(n),t()},void 0,()=>{s.userData.failed=!0,t()})}function Zc(s,e,t){let n=new tn;n.moveTo(-s+t,-e),n.lineTo(s-t,-e),n.absarc(s-t,-e+t,t,-Xn/2,0),n.lineTo(s,e-t),n.absarc(s-t,e-t,t,0,Xn/2),n.lineTo(-s+t,e),n.absarc(-s+t,e-t,t,Xn/2,Xn),n.lineTo(-s,-e+t),n.absarc(-s+t,-e+t,t,Xn,1.5*Xn);let i=new ws(n),r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)/(2*s)+.5,r.getY(o)/(2*e)+.5);return i}function Wd(s){let e=new qe;Hd(e,"handset",s);let t=["today","course","what-if"].map(a=>{let l=new mi().load("./assets/orbit/"+a+".webp",s);return l.colorSpace=yt,l.anisotropy=8,l}),n=new tt({map:t[0]});e.userData.display=xn(e,Zc(1.3314,2.8946,.467),n,0,0,.178),xn(e,Zc(.3132,.1214,.1213),new tt({color:131587}),0,2.6806,.183),Pr(e,Xi(856356,.17,.45),.198,2.6806,.183,.056,.002);let i=new rt({transparent:!0,depthWrite:!1,uniforms:{focus:{value:new ve},amount:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec2 focus;uniform float amount;
      void main(){
        vec2 q=abs(vec2(v.x-.5,((1.-v.y)-focus.x)*2.174))-vec2(.427,focus.y*2.174-.035);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-.035;
        float mask=smoothstep(.0,.033,edge);
        float line=1.-smoothstep(.003,.008,abs(edge));
        gl_FragColor=vec4(mix(vec3(.05,.075,.16),vec3(.294,.23,1.),line),amount*max(.47*mask,line));
      }`}),r=xn(e,Zc(1.3314,2.8946,.467),i,0,0,.181);r.raycast=()=>{};let o=0;return e.userData.screen=(a,l)=>{n.map=t[a],i.uniforms.focus.value.set(...[[.344,.055],[.44,.027],[.391,.075]][a]),o=l?1:0},e.userData.animate=(a,l,c,h,u)=>{let f=i.uniforms.amount;f.value+=(o-f.value)*(u?1:l),r.visible=f.value>.002,e.rotation.set(-.045+.04*f.value,-.26+.2*f.value,-.096+.096*f.value,"ZYX"),e.scale.setScalar(1+f.value*.63),e.position.y=-.93*f.value},e}function Xd(){let s=new qe,e=new qe,t=Xi(13156018,.52,.4),n=Xi(3423051,.24,.72),i=Xi(2442896,.14,.64),r=zo(1024,1024,(a,l,c)=>{a.fillStyle="#999ea7",a.fillRect(0,0,l,c);for(let h=0;h<16;h++)for(let u=0;u<16;u++)a.fillStyle=["#6e8cb1","#879fbb","#93a9c3","#7791b5"][(h*u+h+u)%4],a.fillRect(h*64+1,u*64+1,62,62);a.fillStyle="#cad7f833";for(let h=0;h<l;h+=6)a.fillRect(h,0,1,c);a.fillStyle="#bdcdea";for(let h=0;h<l;h+=256)a.fillRect(0,h,l,3)}),o=Xi(16777215,.35,.52,{map:r});Ut(e,n,0,0,0,1.94,3.9,.22,.05),Ut(e,Pn,0,0,-.139,1.87,3.84,.075,.04);for(let a=-8;a<=8;a++)Ut(e,_i,0,a*.21,-.184,1.78,.028,.024),Ut(e,Pn,0,a*.21,-.205,1.74,.012,.018);for(let a of[-1,1]){for(let h of[-1,1]){let u=.455*a,f=1.356*h;Ut(e,Ir,u,f,-.226,.66,.68,.03,.022),Ut(e,_i,u,f,-.246,.609,.62,.018,.018);for(let d=-2;d<=2;d++)Ut(e,n,u,f+d*.098,-.259,.43,.034,.009);for(let d of[-1,1])Pr(e,Bo,u+d*.255,f,-.26,.023,.019,10)}let l=a*.473;for(let h of[-1.16,0,1.16]){Ut(e,Ir,l,h,.13,.88,1.113,.075,.025),Ut(e,t,l,h,.171,.839,1.071,.024,.02);for(let u=0;u<3;u++)Ut(e,Pn,l+.414*a,h+.36*(u-1),.19,.045,.1,.025);for(let u of[-1,1])for(let f of[-1,1])Pr(e,_i,l+u*.386,h+f*.502,.186,.018,.016,8)}Ut(e,_i,a*.97,0,0,.054,3.97,.194,.018);for(let h=-19;h<=19;h++)Pr(e,h%4?Pn:Bo,a*.965,.1*h,.106,.021,.028,8),h%3===0&&Ut(e,Bo,a*1.013,h*.1,0,.05,.112,.07);for(let h of[-1,1]){Ut(e,Pn,0,1.79*h,.142,1.87,.045,.052),Os(e,Pn,[a*.967,h*.19,0],[a*2.02,h*.615,0],.024),Os(e,_i,[a*.99,h*.44,0],[a*2,h*.44,0],.017),Os(e,Bo,[a*1.03,h*.35,.035],[a*2.14,h*.64,.025],.009);for(let u of[1.16*h,1.55*h])Os(e,Pn,[a*.95,u,0],[a*1.45,h*1.35,.16],.03);for(let[u,f,d,g]of[[.166,.255,.07,Ir],[.215,.266,.034,Pn],[.241,.243,.022,_i],[.26,.224,.021,n],[.276,.147,.018,Ir]])Pr(e,g,a*1.45,h*1.35,u,f,d,40)}for(let h=-1;h<=1;h++){let u=h*.62,f=a*1.9;Ut(e,Ir,u,f,.155,.31,.197,.17,.025);for(let[d,g,x]of[[_i,.119,.222],[Pn,.099,.263],[Ir,.079,.286],[i,.061,.31]])Pr(e,d,u,f,x,g,.046,24)}Os(e,_i,[a*.96,0,0],[a*2.15,0,0],.055);for(let h of[1.04,1.24,1.9,2.04])Os(e,Bo,[a*h,0,0],[a*(h+.052),0,0],.087);let c=new qe;for(let h=0;h<5;h++){let u=a*(.89+h*1.78);Ut(c,o,u,0,0,1.774,1.52,.019);for(let f of[-1,1])Ut(c,_i,u,f*.694,-.018,1.756,.026,.017),Ut(c,Pn,u+f*.825,0,-.017,.028,1.395,.016),Ut(c,n,u+f*.86,f*.55,-.022,.044,.189,.024),Os(c,_i,[u-.81,f*.68,-.017],[u+.81,-f*.68,-.017],.009,5);for(let f of[-1,1])Ut(c,Pn,u,f*.763,0,1.78,.012,.025);Ut(c,n,u-a*.89,0,0,.016,1.54,.034);for(let f of[-1,0,1])Ut(c,Pn,u,f*.38,.012,1.78,.009,.007)}kd(c),c.position.x=a*2.045,c.rotation.x=.23,s.add(c)}return s.add(kd(e)),s.userData.animate=(a,l,c)=>{for(let h of s.children.slice(0,2))h.scale.x=.08+.92*(1-(1-c)**3),h.rotation.x=.28+.13*Math.sin(a*.4)+(1-c)*1.18},s}function qd(s){let e=new qe;Hd(e,"quad",()=>{e.children.find(c=>c.isGroup)?.scale.setScalar(1/6.15696),e.traverse(c=>{c.isMesh&&(c.receiveShadow=c.castShadow=!0,c.material.name.startsWith("Canopy")&&(c.material.side=Et),c.material.name==="Bulb"&&c.material.emissive.set(16763768))}),s()});let t=zo(128,128,c=>{let h=c.createRadialGradient(64,64,0,64,64,64);for(let[u,f]of[[0,"#fffde8"],[.17,"#ffb05088"],[1,"#fd8d2200"]])h.addColorStop(u,f);c.fillStyle=h,c.fillRect(0,0,128,128)});for(let c of[-1,1])for(let h of[-1,1]){for(let[f,d]of[[.56,2.23],[2.23,.56]]){let g=new An(new mn({map:t,transparent:!0,depthWrite:!1,blending:wt}));g.position.set(f*c,-1.866,d*h),g.scale.setScalar(.7),e.add(g)}let u=new un(16759923,1.6,3);u.position.set(.81*c,-1.6,.81*h),e.add(u)}let n=new $e;n.setAttribute("position",new Ge(Array.from({length:420},(c,h)=>(Math.random()-.5)*(h%3===1?4.7:6.2)),3));let i=new Ft(n,new En({map:t,size:.094,depthWrite:!1,transparent:!0}));e.add(i);let r;e.userData.bells=c=>{r=c};let o=new An(new mn({map:t,transparent:!0,depthWrite:!1,blending:wt}));o.position.set(.1,2.17,.46),e.add(o);let a=new un(16758885,0,2.3);a.position.set(.14,2.16,.52),e.add(a);let l=[.16,1.12,2.09,2.93].map(c=>{let h=xn(e,new Ui(.988,1,128),new tt({color:16766625,transparent:!0,depthWrite:!1,side:Et,blending:wt}),0,2.16,0);return h.rotation.x=Xn*.44,{wave:h,beat:c}});return e.userData.animate=(c,h,u,f,d)=>{i.rotation.y=c*.085,i.position.y=-.4+.26*Math.sin(c*.64);let g=r&&!r.paused?r.currentTime:-1,x=0;for(let{beat:m,wave:p}of l){let M=g-m;if(p.visible=!d&&M>=0&&M<1.18,!p.visible)continue;let S=Math.min(1,M/.055)*Math.exp(-M*3.4);x=Math.max(x,S),p.scale.setScalar(.34+2.6*(1-Math.exp(-1.74*M))),p.material.opacity=.76*(1-M/1.18)**2}o.visible=x>0,o.scale.setScalar(1.24+x*1.8),o.material.opacity=x,a.intensity=2.7*x},e}function Yd(s){let e=new qe,t=new qe,n=3,i=Xn/180;e.add(t);let r=new mi().load("./assets/orbit/night.webp",s);r.anisotropy=8;let o=new rt({uniforms:{night:{value:r}},vertexShader:`varying vec2 v;varying vec3 n,e;
    void main(){v=uv;n=normalMatrix*normal;vec4 point=modelViewMatrix*vec4(position,1.);e=-point.xyz;gl_Position=projectionMatrix*point;}`,fragmentShader:`varying vec2 v;varying vec3 n,e;uniform sampler2D night;
    void main(){
      vec3 N=normalize(n);float edge=1.-max(0.,dot(N,normalize(e)));
      vec3 map=texture2D(night,v).rgb;
      vec2 g=abs(fract(v*vec2(72.,36.)+.5)-.5)/max(fwidth(v)*vec2(72.,36.),vec2(.0001));
      float grid=1.-smoothstep(.0,.8,min(g.x,g.y));
      vec3 c=map*vec3(1.05,1.09,1.37)+vec3(.01,.028,.055)+grid*.052;
      c+=vec3(.15,.49,1.)*pow(edge,2.8)+vec3(.7,.84,1.)*pow(edge,15.);
      gl_FragColor=vec4(c,1.);
    }`});xn(t,new Ht(n,192,128),o);let a=[[41,-74.06],[33.21,-87.54],[41.05,-73.54],[47.67,-122.12]],l=a.map(([p,M])=>new L().setFromSphericalCoords(n+.005,(90-p)*i,(90+M)*i)),c=new tt({color:16776682}),h=l.map(p=>xn(t,new Ht(.013,18,12),c,...p.toArray())),u=xn(t,new Ht(.016,16,12),c),f=xn(t,new Ui(.026,.029,64),new tt({color:16764547,side:Et,transparent:!0})),d=l.slice(1).map((p,M)=>{let S=l[M],v=S.distanceTo(p)*.135,A=new hi(Array.from({length:60},(T,E)=>{let b=E/59;return S.clone().lerp(p,b).setLength(n+.006+v*Math.sin(Xn*b))})),y=xn(t,new Ni(A,100,.0045,8),bv);return{curve:A,arc:y}}),g=0,x=0,m=[...document.querySelectorAll(".pin")];return e.userData.select=p=>{g=p,x=0,h.forEach((M,S)=>M.visible=S===p||S===p-1),d.forEach(({arc:M},S)=>M.visible=S===p-1),u.visible=!!p,f.position.copy(l[p]),f.quaternion.setFromUnitVectors(new L(0,0,1),l[p].clone().normalize()),s()},t.rotation.set(.55,.08,0),e.userData.animate=(p,M,S,v,A)=>{x+=v;let y=a[Math.max(0,g-1)],T=a[g];t.rotation.x+=(((y[0]+T[0])/2-3)*i-t.rotation.x)*M,t.rotation.y+=((-(y[1]+T[1])/2-90)*i-t.rotation.y)*M;let E=[3.45,4.05,4.05,2.13][g];if(t.scale.setScalar(t.scale.x+(E-t.scale.x)*M),t.position.z=n*(1-t.scale.x),f.scale.setScalar(A?1.4:1+p%1.8),f.material.opacity=A?1:1-p%1.8/1.8,g){let b=A?1:Math.min(1,x/1.55),{curve:w,arc:R}=d[g-1];R.geometry.setDrawRange(0,48*Math.ceil(b*100)),w.getPoint(b,u.position)}},e.userData.project=p=>{let M=t.getWorldPosition(new L);h.forEach((S,v)=>{let A=S.getWorldPosition(new L),y=m[v];y.hidden=!S.visible||A.clone().sub(M).dot(p.position.clone().sub(A))<0,!y.hidden&&(A.project(p),y.style.left=50+A.x*50+"%",y.style.top=50-A.y*50+"%",y.dataset.side=v===g?"end":"start")})},e}var Tv="M268 625 Q265 551 301 555 L311 500 338 409 Q344 388 388 362 L431 326 437 324 436 303 452 295 439 274 422 232 421 209 Q410 177 437 128 Q440 118 464 115 L500 104 Q540 103 557 146 L567 174 576 193 585 236 618 217 Q623 173 698 148 Q714 144 727 160 L758 163 769 173 Q806 173 845 201 L857 221 1020 276 1060 755 267 758Z";function Zd(s){return s.translate(-512,-74),s.scale(2.015,2.015),new Path2D(Tv)}function Vd(s,e,t,n,i,r=0){let o=r===2,a=r===3,l=a?"#231815":o?"#104073":"#a7072e",c="#faf4e4",h="#100f1a",u=o?"#0e1a35":"#490a1c",f=(A,y,T,E,b)=>{let w=s.createLinearGradient(A,y,T,E);return b.forEach((R,U)=>w.addColorStop(U/(b.length-1),R)),w},d=f(45,35,858,1390,o?["#a2b7cb","#e8f5ff","#ffffff","#85b4df","#a3e5ff","#ffffff","#7799b7","#ccdfff"]:["#996137","#ffeabb","#fffceb","#d09349","#ffefc6","#fffcf8","#915323","#fff5ce","#c5904e"]),g=f(0,1078,23,1280,["#777883","#f9fdff","#ebe6d8","#998e89","#fff9e6","#b19c80"]);function x(A,y,T,E=1){let b=new Path2D(A);y&&(s.fillStyle=y,s.fill(b)),T&&(s.strokeStyle=T,s.lineWidth=E,s.stroke(b))}let m=(A,y,T,E,b)=>{s.fillStyle=A,s.fillRect(y,T,E,b)};function p(A,y,T,E,b=c,w=0,R,U=0){s.font=E,s.fillStyle=b,s.textAlign="center",s.letterSpacing=w+"px",U&&(s.lineWidth=U,s.strokeStyle=R,s.strokeText(A,y,T)),s.fillText(A,y,T)}let M=A=>"italic 800 "+A+"px Card",S=A=>"800 "+A+"px Archivo";function v(A,y){s.save(),s.translate(A,y),x("M-103 -64 H103 L84 28 0 88 -84 28Z",h,d,8),x("M-90 -52 H90 L74 21 0 74 -74 21Z",l,d,2),s.scale(1.49,1.49),s.translate(-48,-16),x("M13 2h41L22 23h21l-6 7H0L31 9H8zM60 2h36l-5 7H63L49 23h23l4-5H64l5-6h19L75 30H39l13-19Z",c),s.restore()}if(m(h,0,0,e,t),i){let A=s.createRadialGradient(484,500,120,484,500,682);(a?["#fffbd8","#ffdb76","#ca872f","#69340f","#1a0e04"]:o?["#f4faff","#71edff","#2999eb","#215484","#071432"]:["#fff1cc","#f28567","#c10d36","#58061f","#140816"]).forEach((b,w)=>A.addColorStop(w/4,b)),m(A,0,0,e,t),s.save(),s.translate(497,525);for(let b=0;b<120;b++)s.rotate(hu/120),x("M0 0 L-21 -765 9 -642Z",b%4?"#fff9d222":"#33001d70"),x("M0 0 L12 -692 20 -753Z","#fff8dc40");for(let b=0;b<48;b++)s.beginPath(),s.arc(0,0,325+b*6.4,0,hu),s.lineWidth=b%12?1.8:8,s.strokeStyle=b%12?"#ffd69788":d,s.stroke();for(let b=0;b<90;b++)s.rotate(hu/90),x("M0 -470 L10 -516 0 -554 -10 -516Z",b%3?d:h,d,2);s.restore();for(let b=0;b<155;b++){let w=(Math.cos(b*45.1)+1)*512,R=(Math.sin(b*53.2)+1)*524;s.save(),s.translate(w,R);let U=b%11===0?2.5:.4;s.scale(U,U),x("M0 -20 L2 -2 14 0 2 2 0 20 -2 2 -14 0 -2 -2Z",c),s.restore()}for(let b=0;b<2;b++)s.save(),b&&(s.translate(e,0),s.scale(-1,1)),x("M0 0H340L75 284V799L240 1140H0Z",u,d,11),x("M0 0H313L48 274V819L209 1140H0Z",h,d,3),x("M0 0H280L31 264V831L179 1140H0Z",l,d,6),s.restore();p("24",162,237,M(245),h,0,h,29),p("24",162,230,M(245),g,0,d,7),v(862,144),s.save();let T=Zd(s);s.lineJoin="round";for(let[b,w]of[[11,h],[7,d],[2,c]])s.lineWidth=b,s.strokeStyle=w,s.stroke(T);s.clip(T),s.filter="contrast(1.1) saturate(1.27) brightness(1.16)",s.drawImage(n,0,0),s.restore();let E=f(0,935,0,t,["#56051b","#170b16","#080711","#480d1a"]);x("M0 835 L244 999 H780 L1024 835 V1424 H0Z",E,d,11),x("M0 860 L239 1013 H785 L1024 860 V1424 H0Z",null,d,3);for(let b=0;b<2;b++){s.save(),b&&(s.translate(e,0),s.scale(-1,1));for(let w=0;w<17;w++)x("M0 "+(885+w*23)+" L"+(255-w*8)+" "+(1042+w*15),null,"#c9915466",2);x("M0 899 L179 1019 0 978Z",l,d,4),x("M0 1011 L144 1064 0 1056Z",d),s.restore()}if(x("M164 1028 L261 945 H763 L860 1028 765 1066 H259Z",l,d,8),p("ZACHARY",518,1034,S(76),c,14),p("GROVES",502,1282,M(282),u,4,h,31),p("GROVES",502,1271,M(282),g,4,d,10),p("GROVES",502,1271,M(282),g,4,h,4),x("M0 1266 L202 1301 H822 L1024 1266 V1424 H0Z",l,d,8),r){p(a?"HAT TRICK   /   GOLD":"BREAKAWAY   /   ICE",515,1372,S(44),d,5);for(let b=0;b<r;b++)s.save(),s.translate(85,432+b*94),x("M0 -42 L11 -13 41 -13 17 6 26 37 0 18 -26 37 -17 6 -41 -13 -11 -13Z",d,h,6),s.restore()}else p("ALABAMA HOCKEY",515,1375,S(51),c,6)}else{m(c,28,28,e-56,t-56),x("M22 22 H1002 V307 L512 352 22 307Z",l,d,8),p("ALABAMA HOCKEY",415,124,S(39),c,7),p("ZACHARY GROVES",417,240,M(110)),p("24",889,218,M(140),d),m(h,55,372,914,523),s.drawImage(n,64,381,896,505),m(l,55,926,914,8);for(let[A,y,T]of[[213,"HEIGHT","5\u20328\u2033"],[512,"WEIGHT","160 LB"],[811,"SEASON","2026\u201327"]])p(y,A,1e3,S(34),l,3),p(T,A,1090,M(87),h);for(let A of[363,662])m("#b89c7c",A,966,3,133);m(h,55,1132,914,3),p("HOMETOWN",512,1194,S(35),l,5),p("WOODCLIFF LAKE, NJ",512,1289,M(95),h),m(l,25,1332,974,70),p("THE UNIVERSITY OF ALABAMA",512,1380,S(31),c,4)}for(let[A,y]of[[40,d],[15,h],[5,d]])s.strokeStyle=y,s.lineWidth=A,s.strokeRect(6,6,e-12,t-12)}function Kd(s){let e=new qe;Ut(e,Pn,0,0,0,4.39,6.1,.044,.021),e.userData.loading=!0;let t=0,n,i;e.userData.edition=o=>{if(o===t||(t=o,!n))return;let a=n.image.getContext("2d");a.save(),Vd(a,1024,1424,r[0],!0,o),a.restore(),n.needsUpdate=!0,i.value=o,s()},e.userData.collect=()=>{if(!n||!t)return;let o=document.createElement("a");o.href=n.image.toDataURL("image/png"),o.download="Groves-24-"+(t===3?"Hat-Trick-Gold":"Breakaway-Ice")+".png",o.click()};let r=["bench","rush"].map(o=>{let a=new Image;return a.src="./assets/orbit/"+o+".webp",a});return Promise.all([document.fonts.load("italic 800 42px Card"),document.fonts.load("800 42px Archivo"),...r.map(o=>o.decode())]).then(()=>{let o=zo(1024,1424,(a,l,c)=>{a.fillStyle="white",a.fillRect(0,0,l,c),a.save();let h=Zd(a);a.fillStyle="black",a.fill(h),a.restore(),a.fillStyle="white",a.fill(new Path2D("M0 835 L244 999 H780 L1024 835 V1424 H0Z M164 1028 L261 945 H763 L860 1028 765 1066 H259Z"))});r.forEach((a,l)=>{let c=zo(1024,1424,(f,d,g)=>Vd(f,d,g,a,!l,l?0:t)),h=new rt({uniforms:{art:{value:c},plate:{value:o},front:{value:1-l},edition:{value:l?0:t}},vertexShader:"varying vec2 v; varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 n;uniform sampler2D art,plate; uniform float front,edition;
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
        }`});l||(n=c,i=h.uniforms.edition);let u=xn(e,Zc(2.19,3.046,.024),h,0,0,l?-.026:.026);u.rotation.y=l?Xn:0}),e.userData.loading=!1,s()}).catch(()=>{e.userData.failed=!0,s()}),e}function Jc(s){let e=new Map;s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert();s.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.index?n.geometry.toNonIndexed():n.geometry;i.applyMatrix4(new Je().multiplyMatrices(t,n.matrixWorld)),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}),s.clear(),e.forEach((n,i)=>s.add(new je(Wi(n),i)))}var Kc;function $d(s){if(!Kc){let e=document.createElement("canvas");e.width=512,e.height=2048;let t=e.getContext("2d");for(let n=0;n<e.height;n++){let i=160+Math.random()*18+Math.sin(n*.085)*10+Math.sin(.45*Math.floor(n/72))*19;t.fillStyle="rgb("+i+","+i+","+i+")",t.fillRect(0,n,e.width,1)}for(let n=0;n<9200;n++)t.fillStyle=n%2?"#0000000f":"#ffffff19",t.fillRect(Math.random()*512,Math.random()*2048,Math.random()*45,1);Kc=new hn(e),Kc.anisotropy=4}s.roughnessMap=s.bumpMap=Kc,s.roughness=.39,s.bumpScale=.034}var Bs=Math.PI*2,yi=(s,e=.78,t=.31)=>new Dt({color:s,metalness:e,roughness:t});function vn(s,e,t,n,i,r){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}function Jd(s=!1){let e=new Uint8Array(16384);for(let r=0;r<e.length;r++)e[r]=Math.random()*256;let t=new jn(e,128,128,os);t.magFilter=t.minFilter=Nt,t.wrapS=t.wrapT=Vt,t.needsUpdate=!0;let n=new rt({uniforms:{t:{value:0},field:{value:t},cold:{value:s?1:0}},transparent:!0,blending:wt,depthWrite:!1,side:Et,vertexShader:`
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
        gl_FragColor=vec4(c,(1.-smoothstep(.54,1.,y))*(1.-smoothstep(.55,1.,x)));
      }`}),i=new It(43,49);return i.translate(0,-24.5,0),new je(i,n)}function wv(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");e.fillStyle="#090909",e.fillRect(0,0,256,256),e.globalCompositeOperation="lighter";for(let r=4;r<=128;r*=2){let o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),l=a.createImageData(r,r);for(let c=0;c<l.data.length;c+=4){let h=Math.random()*255;l.data[c]=l.data[c+1]=l.data[c+2]=h,l.data[c+3]=255}a.putImageData(l,0,0),e.globalAlpha=.38*Math.pow(4/r,.61),e.drawImage(o,0,0,256,256)}let t=e.getImageData(0,0,256,256),n=t.data.slice();for(let r=1;r<255;r++)for(let o=1;o<255;o++){let a=4*(o+r*256),l=n[a]/255,c=n[a+4]-n[a-4],h=n[a+1024]-n[a-1024],u=Math.hypot(o-128,r-128)/128,f=mt.smoothstep(.33+.79*l-u,.03,.5),d=115+l*110+c*1.34-h*1.76+.21*(128-r);t.data[a]=d+4,t.data[a+1]=d,t.data[a+2]=d-3,t.data[a+3]=f*255}e.putImageData(t,0,0),e.clearRect(0,0,256,1),e.clearRect(0,255,256,1),e.clearRect(0,0,1,256),e.clearRect(255,0,1,256);let i=new hn(s);return i.colorSpace=yt,i}function jd(){let s=new qe,e=new qe,t=new qe,n=yi(13029852,.81,.29),i=yi(7436163),r=yi(1316638,.22,.84),o=yi(16382710),a=(G,k,N,H,he,Me=0,Re=0,Ne=he,Be=80)=>vn(G,new Tt(Ne,he,H,Be),k,Me,N,Re),l=(G,k,N,H,he,Me,Re,Ne)=>vn(G,new Bt(Me,Re,Ne),k,N,H,he),c=0;e.position.x=c,s.add(e,t),$d(n),a(e,n,36.5,71,4.5);for(let G=2;G<71;G+=1.82)a(e,i,G,.052,4.521);for(let G=0;G<36;G++){let k=Bs*G/36,N=G%9===0?.29:.058;a(e,G%9===0?o:i,12,21,N,4.5*Math.cos(k),4.5*Math.sin(k),N,8)}a(e,r,1.12,1.1,4.47);for(let G=0;G<20;G++){let k=G*Bs/20;a(e,i,.46,.92,.53,3.77*Math.cos(k),3.77*Math.sin(k),.32,12)}for(let G of[-1,1]){l(e,i,4.48*G,40,.2,.32,50,.95);for(let k of[-2.85,2.85]){let N=new qe;e.add(N),N.position.set(G*3.47,67.25,k),N.rotation.y=-G*Math.sign(k)*.75;for(let H=0;H<=7;H++)l(N,r,G*(.34+H*.46),0,0,.12,3.5,1.13);for(let H=0;H<8;H++)l(N,r,G*1.96,H*.48-1.68,0,3.48,.12,1.13);l(N,i,.16*G,0,0,.34,4,1.32)}}a(e,r,70.6,2.75,4.506);for(let G=0;G<36;G++){let k=Bs*G/36;l(e,n,4.48*Math.cos(k),70.6,4.48*Math.sin(k),.21,2.75,.21)}for(let G of[69.25,71.9,72.12])a(e,o,G,.21,4.535);let h=uu();h.position.y=98;for(let G of[-14,-8])for(let k of[-4,2]){l(t,i,G,60,k,.72,120,.72);for(let N=0;N<15;N++)k===2&&(l(t,n,G,4+N*8,-1,.28,10,.32).rotation.x=.648*(N%2?1:-1)),G===-8&&(l(t,n,-11,4+N*8,k,.35,10,.32).rotation.z=.648*(N%2?1:-1)),k===2&&l(t,i,G,8*N,-1,.49,.52,6),G===-8&&l(t,i,-11,8*N,k,6,.52,.52)}let u=new tt({color:16760683}),f=new tt({color:16774892});for(let G=0;G<16;G++){let k=G*8;for(let N of[-14,-8])l(t,i,N,k+.78,-1,.13,.16,6);l(t,i,-11,k+.78,2,6,.16,.13),l(t,G%3===0?f:u,-12,k+.54,2.22,1,.24,.28),l(t,r,-11,k-.38,-1,6.3,.13,6.3);for(let N=0;N<3;N++)l(t,i,-13+2*N,k+.43,2,.08,1,.08)}for(let G=0;G<6;G++)a(t,G%2===0?n:r,60,120,.19,-13.29+G*.65,1,void 0,8);a(t,i,125,10,.15,-13,0,.048,10),a(t,f,130,.43,.17,-13,0),l(t,r,-11,60,-1,2.1,120,2.1),l(t,n,-11,120,-1,7.8,2.5,7.8);let d=new qe;t.add(d);for(let G of[51,54,90]){l(d,i,-6,G,-1,8,1.1,6);for(let k of[-6,5])l(d,r,-4,G,k,14,1.07,1.5)}for(let G of[121,80,40])a(t,new tt({color:16733491}),G,.74,.31,-14,2);for(let G=0;G<6;G++){let k=G*Bs/6;a(t,i,3,6,1.06,6*Math.cos(k),6*Math.sin(k))}a(t,r,6,2,7.2),a(t,n,7,.48,7.17),e.position.y=7.3,e.rotation.y=-.53;for(let G=0;G<4;G++){let k=15+G*6.2;a(t,n,6,12,2.6,k,-12),vn(t,new Ht(2.6,36,12),o,k,12,-12).scale.y=.55,a(t,r,13.45,.56,.36,k,-12),a(t,i,7,14,.1,k,-9.32,.1,8),l(t,n,k*.5,.67+G*.24,-7,k,.2,.24),a(t,i,6.5,12,.2,k,-8),l(t,i,k,12,-10,1,.28,4),l(t,u,k,11.94,-9.22,1,.16,.23);for(let N of[2,8,11.8])a(t,i,N,.21,2.62,k,-12)}for(let G=0;G<16;G++){let k=G*7.65;for(let N of[2.4,-4.4]){l(t,i,-11,k,N,8.7,.24,1.56),l(t,o,-11,k+.95,N+.72,8.65,.086,.075);for(let H=0;H<5;H++)l(t,i,-15+H*2,k+.5,N+.72,.08,1,.08)}for(let N of[-15,-14.4])l(t,n,N,k+3.82,-1,.14,9.93,.31).rotation.x=(G%2?1:-1)*.69;for(let N=0;N<12;N++)l(t,i,-14.75,k+.63*N,(G%2?1:-1)*(N*.515-3.1)-1,.76,.13,.49)}for(let G of[51,54,90])for(let k of[-6,5]){l(d,n,-4,G+1,k,14,.22,1.45);for(let N=0;N<9;N++)l(d,n,-10+N*1.54,G+.68,k+.67,.15,1.66,.13).rotation.z=(N%2?1:-1)*.94;l(d,u,2.78,G+.87,k,.35,.35,1.59)}for(let G=0;G<40;G++){let k=Bs*G/40,N=7.28*Math.sin(k),H=7.28*Math.cos(k);a(t,n,6.25,2.78,.078,N,H,.078,7),l(t,G%3?i:f,N,5.7,H,.8,.24,.38).rotation.y=k}for(let G of[7.58,6.77])vn(t,new yo(7.28,.065,6,64),o,0,G,0).rotation.x=Math.PI/2;for(let G=0;G<6;G++){let k=G*Bs/6;l(t,i,6*Math.sin(k),2.3,6*Math.cos(k),.5,5.89,1.02).rotation.set(0,k,-.77,"YXZ")}d.removeFromParent(),Jc(d),Jc(e),Jc(t),t.add(d);let g=new qe,x=new qe;s.add(g),g.add(x,h),x.add(e),e.position.y=-36,h.rotation.y=-.53;let m=Jd();e.add(m);let p=wv(),M=Array.from({length:88},(G,k)=>{let N=new An(new mn({map:p,depthWrite:!1,rotation:k*.51}));return t.add(N),N}),S=document.createElement("canvas");S.width=S.height=128;let v=S.getContext("2d"),A=v.createRadialGradient(64,64,0,64,64,64);A.addColorStop(0,"#fff1d8"),A.addColorStop(.28,"#ff9334af"),A.addColorStop(1,"#ff5d2100"),v.fillStyle=A,v.fillRect(0,0,128,128);let y=new An(new mn({map:new hn(S),depthWrite:!1,blending:wt}));e.add(y),y.position.y=-6;let T=new un(16747321,0,72);T.position.set(c,6,4),t.add(T);let E=new Xe(16766364),b=new Xe(16738595),w=new Xe(12499131),R=mt.smoothstep,U=Jd(!0);h.add(U),U.position.y=-27.25;let q=y.clone();q.material=y.material.clone(),h.add(q),q.position.y=-28.34;let j=new un(8506879,0,42);h.add(j),j.position.y=-28;let W=new mn({map:y.material.map,depthWrite:!1,opacity:.71,blending:wt});for(let[G,k,N]of[[-13,130,0],[-14,120,3],[-14,80,3],[-14,40,3],[-8,112,3],[-8,64,3],[-8,16,3],[15,12,-9],[34,12,-9]]){let H=new An(W);H.position.set(G,k,N),H.scale.setScalar(k===130?5:3.2),t.add(H)}let B=new $e,ie=[],z=[];for(let G=0;G<188;G++){let k=G*2.39996,N=.15+Math.random()*.85;ie.push(4.5*Math.cos(k),0,4.5*Math.sin(k)),z.push(Math.cos(k)*N,-Math.random(),Math.sin(k)*N)}B.setAttribute("position",new Ge(ie,3)),B.setAttribute("velocity",new Ge(z,3));let F=new rt({transparent:!0,depthWrite:!1,blending:wt,uniforms:{age:{value:0},heat:{value:0}},vertexShader:`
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
      }`}),Z=new Ft(B,F);Z.frustumCulled=!1,g.add(Z);let te=Array.from({length:28},(G,k)=>{let N=new An(new mn({map:p,depthWrite:!1,rotation:k*.78,color:12705023}));return g.add(N),N}),le=new L,fe=-1;return s.userData.lift=G=>{fe=G},s.userData.target=G=>le.set(0,G,0).applyQuaternion(g.quaternion).add(g.position),s.userData.animate=G=>{let k=Math.max(0,fe),N=Math.max(0,k-.35),H=16*N*N,he=.17*R(k,2.65,5.2)+.68*R(k,4.9,8.6)+.48*R(k,8.05,11.6),Me=Math.max(0,k-7.57),Re=H*.37*R(k,3.2,8);g.position.set(Re,7.3+H,0),g.rotation.z=-he,t.visible=k<5.38,x.position.set(-6*Me*Me,36-28*Me*Me-5*Me,-5*Me*Me),x.rotation.z=1.81*R(Me,0,2.73),x.visible=k<9.14,h.rotation.y=-.53+.67*R(k,3.6,7.3)-.8*R(k,7.8,11.6),d.position.x=-6.9*R(k,0,1.14);let Ne=fe<0?0:(.26+.74*R(k,0,.53))*(1-R(k,7.12,7.54));m.visible=y.visible=Ne>0,m.material.uniforms.t.value=G,m.scale.set(1+.43*R(k,3.2,6.8),Ne*(1+.86*R(k,1.4,5.5))*(.96+.04*Math.sin(G*68)),1),y.scale.setScalar(49+6*Math.sin(G*39)),y.material.opacity=Ne*(.88-.47*R(k,1.1,3.25)),T.intensity=Ne*25400*(1-R(k,1.5,3.03))*(.895+.105*Math.sin(G*35)),Z.visible=k>.46&&k<1.68||k>7.56&&k<8.78,Z.position.y=k<7?2:72,F.uniforms.age.value=k<7?k-.46:k-7.56,F.uniforms.heat.value=k<7?1:0;let Be=R(k,7.56,7.98);U.visible=q.visible=Be>0,U.material.uniforms.t.value=G,U.scale.set(.7,Be*(1.16+.038*Math.sin(G*56)),1),j.intensity=Be*(1560-1180*R(k,7.87,8.57)),q.scale.setScalar(32+30*Math.exp(-Math.abs(k-7.96)*4)),q.material.opacity=Be*.5,te.forEach((P,re)=>{let ne=re*2.4,Q=(G*.38+re/28)%1,ee=R(k,3.28,3.94)*(1-R(k,4.12,4.7)),ge=R(k,7.56,7.74)*(1-R(k,7.78,8.45)),me=k<2?1-R(k,.35,1.88):Math.max(ee,ge);if(P.visible=me>0,!!P.visible)if(k>7){let we=4.61+Me*(11+re%14);P.position.set(we*Math.cos(ne),72-Me*(6+re%12),we*Math.sin(ne)),P.scale.setScalar(1.8+Me*12),P.material.opacity=.57*ge}else k<2?(P.position.set(4.38+Q*9,(re%2?89:53)-Q*9+Math.sin(ne),2.1+Q*Math.cos(ne)*2),P.scale.setScalar(2+Q*11),P.material.opacity=.22*me*Math.sin(Q*Math.PI)):(P.position.set(Math.cos(ne)*(4+Q*9),105-Q*25,Math.sin(ne)*(4+Q*9)),P.scale.setScalar(3+Q*12),P.material.opacity=.57*me*Math.sin(Q*Math.PI))}),t.visible&&M.forEach((P,re)=>{let ne=k-re%23*.059;if(P.visible=ne>0&&k<4.52,!P.visible)return;let Q=re*2.4,ee=Math.sqrt(ne),ge=ee*(17+re%49),me=Math.sin(Q)>0,we=ee*(18+re%23)+2,Ve=me?(re%2?1:-1)*(we*.43+3+ge*.52):Math.cos(Q)*ge;P.position.set(Ve,ee*(2+re%12)+ne*ne,Math.sin(Q)*ge*(me?.39:.94)),P.scale.setScalar(we);let ke=(1-R(ge,3,72))*(1-R(k,1.35,2.58));P.material.color.copy(w).lerp(b,.91*ke).lerp(E,R(ke,.68,1)),P.material.rotation=re*.51+ne*(re%2?-.59:.52),P.material.opacity=(me?.71:.94)*(1-R(k,2.96,4.52))})},s}function uu(){let s=new qe,e=new qe;e.add(s),s.position.y=-98;let t=yi(12830929,.86,.245),n=yi(8160141,.65,.28),i=yi(2106153,.24,.68),r=yi(16643564,.9,.22),o=(x,m,p,M,S,v=0,A=0,y=S,T=80)=>vn(x,new Tt(y,S,M,T),m,v,p,A),a=(x,m,p,M,S,v,A,y)=>vn(x,new Bt(v,A,y),m,p,M,S),l=document.createElement("canvas");l.width=768,l.height=1536;let c=l.getContext("2d");c.fillStyle="#414349",c.fillRect(0,0,768,1536);for(let x=0;x<102;x++)for(let m=-1;m<44;m++){c.beginPath();for(let M=0;M<6;M++)c.lineTo((m+x%2*.5)*17.32+9.6*Math.sin(M*Math.PI/3),x*15+9.6*Math.cos(M*Math.PI/3));let p=Math.floor(17+Math.random()*18);c.fillStyle="rgb("+p+","+(p+2)+","+(p+5)+")",c.fill()}let h=new hn(l);h.wrapT=Vt,h.repeat.y=2,h.anisotropy=6,i.map=h,i.color.setHex(6580597),i.bumpMap=h,i.bumpScale=.07,$d(t);let u=[new ve(4.5,72),new ve(4.5,104)];for(let x=1;x<=32;x++)u.push(new ve(4.5*Math.pow(1-(x/32)**2,.72),104+20*x/32));let f=.28-Math.PI/2;for(let x of[t,i]){let m=new Ts(u,88,f+(x===t?0:Math.PI),Math.PI),{position:p,uv:M}=m.attributes;for(let S=0;S<M.count;S++)M.setY(S,(p.getY(S)-72)/52);vn(s,m,x,0,0,0)}let d=yi(6714241,.55,.48),g=yi(3422012,.48,.54);for(let x=73;x<104;x+=1.82)vn(s,new Tt(4.514,4.514,.048,48,1,!0,f,Math.PI),n,0,x,0);for(let x of[-1,1])for(let m of[!0,!1]){let p=m?[[3.4,106],[7.23,105.5],[6.6,110.4],[2.8,116.1]]:[[4.12,72.4],[8.67,72.4],[8.41,80],[4.12,86.1]],M=new tn(p.map(([y,T])=>new ve(y*x,T))),S=vn(s,new Qn(M,{depth:.47,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),d,0,0,-.2);S.rotation.y=.28;let v=S.geometry.attributes;for(let y=0;y<v.uv.count;y++)v.uv.setXY(y,v.position.getX(y)/14,v.position.getY(y)/52);let A=new qe;A.rotation.y=.28,s.add(A);for(let y of[1,-1]){let E=vn(A,new ws(M),y===1?d:i,0,0,y===1?.36:-.29).geometry.attributes.uv;for(let b=0;b<E.count;b++)E.setXY(b,E.getX(b)/14,E.getY(b)/52)}for(let y=0;y<4;y++){let[T,E]=p[y],[b,w]=p[(y+1)%4];a(A,g,x*(T+b)/2,(E+w)/2,.04,Math.hypot(T-b,E-w)+.07,.18,.81).rotation.z=Math.atan2(w-E,x*(b-T))}for(let y=0;y<(m?5:8);y++){let T=(m?106.3:73)+y*1.32,E=m?3.92:4.42,b=m?Math.min(2.7,(115-T)*.58):Math.min(3.96,(86-T)*.68);a(A,n,x*(E+b/2),T,.378,b,.044,.039),a(A,r,x*(E+.16),T,.39,.24,.11,.05)}o(s,n,m?110:79,m?8:13,.33,x*(m?3.8:4.3),-x*1.13)}for(let[x,m,p]of[[4.513,1.18,n],[4.526,.86,g],[4.546,.47,i]])vn(s,new Tt(x,x,m,44,1,!0,-.24,1.04),p,0,99,0);for(let x of[98.44,99.56])vn(s,new Tt(4.55,4.55,.06,44,1,!0,-.24,1.04),r,0,x,0);for(let x=0;x<4;x++){let m=x*Math.PI/2+.28;for(let p of[74.48,95.88]){let M=4.495*Math.sin(m),S=4.495*Math.cos(m);a(s,n,M,p,S,.88,.54,.11).rotation.y=m;for(let v of[-.2,.2])o(s,g,p,.16,.14,M+v*Math.cos(m),S-v*Math.sin(m),.14,12).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}}for(let x=0;x<5;x++){let m=105+x*2.25,p=4.5*Math.pow(1-((m-104)/20)**2,.72);vn(s,new Tt(p+.005,p+.005,.035,64,1,!0,f,Math.PI),n,0,m,0)}for(let x=0;x<4;x++){let m=f+.23+x*.63;for(let p of[74,87,95,101])o(s,n,p,.13,.31,4.48*Math.sin(m),4.48*Math.cos(m),.32,20).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}for(let x of[-1,1]){let m=a(s,n,0,89,0,.28,32,.17),p=x>0?1.69:-1.13;m.position.x=Math.sin(p)*4.52,m.position.z=Math.cos(p)*4.52,m.rotation.y=p;for(let M=0;M<18;M++){let S=a(s,r,4.56*Math.sin(p),74+M*1.73,4.56*Math.cos(p),.38,.116,.27);S.rotation.y=p}}o(s,i,73,.1,4.47);for(let x=0;x<3;x++){let m=x*Bs/3;for(let[p,M,S]of[[1.33,2.88,m],[.72,1.06,m+Math.PI/3]]){let v=Math.cos(S)*M,A=Math.sin(S)*M,y=vn(s,new Tt(p*.45,p,2.9,36,4,!0),n,v,72.18,A);y.material.side=Et;for(let T=0;T<9;T++)o(s,t,70.79+T*.26,.063,p*(1-.049*T),v,A);o(s,i,70.752,.03,p*.947,v,A)}}return Jc(s),e}var{lerp:Av,smoothstep:_n}=mt,Ev=new L(1,0,0),Rv=new L(0,1,0),Cv=new L(0,0,1),fu=(s,e)=>new Ct().setFromAxisAngle(s,e),Qd=.28,ko=(s,e=.77,t=.32)=>new Dt({color:s,metalness:e,roughness:t}),ep=s=>new tt({color:s});function Iv(s){s.traverse(e=>{if(!e.isMesh)return;let t=e.material=e.material.clone();t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 slot;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float c=cos(.28),s=sin(.28);
        slot=vec3(c*position.x-s*position.z,position.y-99.,s*position.x+c*position.z);
      `),n.fragmentShader=`varying vec3 slot;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(slot.z>2.5&&abs(slot.x)<2.29&&abs(slot.y)<.642)discard;
      `)}})}function tp(s){let e=new Map;function t(o,a,l,c,h,u=0,f=0){let d=o.index?o.toNonIndexed():o;d.rotateZ(f),d.rotateY(u),d.translate(l,c,h),e.has(a)||e.set(a,[]),e.get(a).push(d)}function n(o,a,l,c,h,u,f,d=0,g=0){t(new Bt(h,u,f),o,a,l,c,d,g)}function i(o,a,l,c,h=1.095){t(new Tt(a,a,c,70,1,!0,-h/2,h),o,0,l,0)}function r(){for(let[o,a]of e)s.add(new je(Wi(a),o))}return{box:n,band:i,add:t,finish:r}}function Pv(s){let e=new qe,t=new qe;s.add(e),e.position.y=1,e.add(t);let{box:n,band:i,add:r,finish:o}=tp(e),a=ko(11383995,.76,.42),l=ko(15067636,.87,.23),c=ko(1910328,.48,.52),h=ko(395794,.07,.92),u=ko(15180369,.64,.38),f=ep(10672383),d=ep(16754525);n(h,0,0,-.3,4.71,1.55,.14);for(let m of[-1,1]){n(h,2.316*m,0,1.89,.086,1.43,4.14),n(c,m*2.082,-.22,1.89,.13,.36,4.32),n(l,m*2.082,-.075,1.99,.14,.04,4.36),n(u,m*2.14,.28,1.92,.047,.045,4.08),n(h,0,m*.671,1.88,4.63,.068,4.38);let p=new tn;p.moveTo(-2.28,3.64),p.lineTo(2.28,3.64);for(let v=0;v<=48;v++){let A=2.28-v*4.56/48;p.lineTo(A,Math.sqrt(4.51**2-A*A))}p.closePath(),r(new Qn(p,{depth:.049,bevelEnabled:!1}).rotateX(Math.PI/2),a,0,m*.628+.0245,0);for(let[v,A,y,T]of[[4.518,.699,.18,c],[4.55,.665,.079,a],[4.563,.81,.032,l],[4.534,.926,.086,a],[4.557,1.007,.023,c],[4.51,1.826,.021,a]])i(T,v,m*A,y);let M=m*.547,S=(v,A,y,T,E,b)=>n(y,v*Math.sin(M),A,v*Math.cos(M),T,E,b,M);S(4.501,0,c,.31,2.04,.157),S(4.589,0,a,.16,1.82,.064);for(let v=0;v<8;v++)S(4.625,-.73+.206*v,v%3===1?u:c,.085,.108,.022),r(new Tt(.08,.08,.19,12),a,m*1.97,-.21,.49+v*.453,0,Math.PI/2);for(let v=-15;v<=15;v++){let A=v*.0332,y=(T,E,b,w,R,U)=>n(b,T*Math.sin(A),E*m,T*Math.cos(A),w,R,U,A);y(4.557,.921,v%3?c:l,.066,.048,.03),v%5===0&&(y(4.565,.804,c,.32,.154,.05),y(4.596,.804,v%10?d:f,.19,.032,.013),y(4.511,1.36,a,.072,.47,.024),y(4.534,1.51,c,.051,.073,.037))}for(let v=0;v<12;v++)n(v%3?a:u,m*2.25,-.55+.1*v,3.901,.084,.073,.16,.51*m)}for(let m=0;m<4;m++){let p=-Math.PI/2+.23+.63*m,M=Math.cos(p),S=Math.sin(p);for(let v of[-4,2]){for(let[A,y,T]of[[.318,4.562,c],[.297,4.576,a],[.208,4.586,c],[.2,4.592,a]]){let E=new Tt(A,A,.012,40).rotateX(Math.PI/2);r(E,T,S*y,v,M*y,p)}for(let A=0;A<10;A++){let y=A*Math.PI/5,T=Math.sin(y)*.257;n(A%2?c:l,S*4.589+M*T,v+.257*Math.cos(y),M*4.589-S*T,.028,.028,.022,p)}}}o();let g=tp(t);g.band(c,4.474,0,1.32);for(let m=0;m<3;m++){let p=(m-1)*.42;g.band(a,4.491,p,.398),g.band(c,4.493,p+.197,.015),g.band(l,4.495,p-.183,.026);for(let M of[-.43,-.399,.399,.43])g.box(c,4.49*Math.sin(M),p,4.49*Math.cos(M),.033,.31,.007,M)}g.finish();let x=new un(12837119,0,4.6);return x.position.set(-1,.42,3.95),e.add(x),m=>{let p=_n(m,1.91,2.66)*(1-_n(m,4.08,4.84));t.position.y=1.43*p,t.visible=p<.998,x.intensity=1.71*p*(1-_n(m,3.38,4.5))}}function Lv(s){let e=new qe;s.add(e);let t=new rt({transparent:!0,depthWrite:!1,side:Et,blending:wt,uniforms:{t:{value:0},level:{value:1}},vertexShader:`varying vec2 v;void main(){
      v=uv;
      vec4 p=modelViewMatrix*vec4(0.,position.y,0.,1.);
      p.xy+=normalize(vec2(modelViewMatrix[1].y,-modelViewMatrix[1].x))*position.x;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
      varying vec2 v;
      uniform float t,level;
      void main(){
        float y=1.-v.y;
        float d=abs(v.x-.5);
        float shear=sin(74.*v.x+28.*y-t*59.)*sin(31.*y+t*9.);
        float core=exp(-pow(d/(.066+.046*y+.009*shear),2.));
        vec3 color=mix(vec3(.98,.99,1.),vec3(.04,.26,.98),smoothstep(.12,.68,y));
        color*=core*(1.91+.34*shear);
        color+=vec3(.06,.33,.98)*exp(-10.*d);
        gl_FragColor=vec4(color,level*(1.-smoothstep(.18,1.,y)));
      }`}),n=new It(30,55);n.translate(0,-27.5,0);let i=new je(n,t);return e.add(i),e.position.y=-27.25,r=>{let o=1-_n(r,0,.8);e.visible=o>0,t.uniforms.level.value=o,t.uniforms.t.value=r,e.scale.y=.08+.92*o}}function Dv(s){let e=new at(0,0,0,1),t=new L,n=new Map;return s.traverse(i=>{if(!i.isMesh)return;if(n.has(i.material)){i.material=n.get(i.material);return}let r=i.material,o=r.clone();n.set(r,o),o.customProgramCacheKey=()=>r.customProgramCacheKey()+"-bay",o.onBeforeCompile=a=>{r.onBeforeCompile(a),a.uniforms.bayPlane={value:e},a.vertexShader=`varying float exposureAtHatch;uniform vec4 bayPlane;
`+a.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          exposureAtHatch=dot(bayPlane,modelMatrix*vec4(transformed,1.));
        `),a.fragmentShader=`varying float exposureAtHatch;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
          float opening=smoothstep(-.47,.46,exposureAtHatch);
          outgoingLight*=mix(vec3(.06,.112,.19),vec3(1.),opening);
          outgoingLight+=vec3(.06,.12,.18)*exp(-abs(exposureAtHatch-.16)*12.);
          #include <opaque_fragment>
        `)},i.material=o}),(i,r)=>{if(r>4.5){e.set(0,0,0,1);return}t.set(0,0,1).applyQuaternion(i.quaternion),e.set(t.x,t.y,t.z,-t.dot(i.position)-4.14)}}function np(s,e){let t=new qe,n=uu();Iv(n),n.rotation.y=-Qd,s.add(t),t.add(n);let i=Pv(t),r=Lv(n),o=new gt,a=new L,l=new L,c=new Ct,h=new Ct,u=new L,f=new zt(16772824,0),d=new zt(10668031,0);s.add(f,d);let g=Dv(e),x=fu(Cv,-1.33).multiply(fu(Rv,-.66+Qd));return(m,p,M,S)=>{if(m>=8.55){t.visible=!1,f.intensity=d.intensity=0,g(t,m),e.visible=!0,e.position.copy(M),e.quaternion.copy(S);return}let v=_n(m,1.93,5.45),A=_n(m,2.56,3.58),y=_n(m,4.75,6.68),T=_n(m,5.32,8.55),E=Math.max(0,m-2.59),b=1.76+2.82*E+.94*E*E,w=1+p*.78,R=66*w;o.position.set(R*Math.sin(1.11),-R*.49,R*Math.cos(1.11)),o.lookAt(u),o.rotateZ(.04-.28*p);let U=o.position.length(),q=o.quaternion.clone().invert();f.position.set(4,4,-10).applyQuaternion(q),d.position.set(-3,6,10).applyQuaternion(q),f.intensity=7.16*(1-_n(m,.08,2.7)),d.intensity=2.6*(1-_n(m,.08,2.7)),c.copy(q).multiply(x);let j=.28+.68*v,W=.19+.71*v,B=.056+.19*v;h.setFromEuler(new en(W,-j,B,"ZXY")),c.slerp(h,_n(m,0,2.05));let ie=6.35+p*6.36,z=mt.clamp(m/2.23,0,1),F=_n(m,0,2.23)+.41*2.23/Math.log(U/ie)*z*(1-z)**2,Z=(1.12+p*.7)*v,te=ie*Math.pow(U/ie,1-F)+Z+y*(4.12+p*1.31);a.set(0,_n(m,0,1.8),Av(4.3*F,b,A));let le=_n(m,5.11,7.29);t.quaternion.copy(c),le>0&&t.quaternion.setFromEuler(new en(W-.19*le,-j-.97*le,B,"ZXY")),t.position.copy(a).applyQuaternion(t.quaternion).negate(),t.position.z-=te,t.visible=m<7.75,g(t,m),i(m),r(m),e.visible=m>=1.85,l.set(0,1.123,b).applyQuaternion(t.quaternion).add(t.position),e.position.copy(l).lerp(M,T),e.quaternion.copy(c).multiply(fu(Ev,-Math.PI/2)).slerp(S,T)}}var ip=Math.PI/180,sp=800,{lerp:ni}=mt,Ln=(s,e,t)=>mt.smoothstep(s,e,t),op=`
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
  }`,Uv=op+`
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
  }`,Nv=op+`
  uniform sampler2D night;
  varying vec3 view;
  void main(){
    vec2 p=view.xy/-view.z;
    vec2 uv=p/lens*.5+.5;
    float depth=max(0.,-altitude(p));
    // Continue the launch camera's shoreline projection at the cut.
    // As the lens pulls back, transition to the rotating sphere's UVs.
    vec2 st=mat2(.93233,-.36162,.36162,.93233)*p/(2.*lens.y);
    vec2 disc=(st+vec2(.14,1.55))/1.52;
    vec2 atCut=vec2(.299+.145*disc.x,.803-.23*acos(min(1.,length(disc))));
    vec2 earth=mix(atCut,v,bank);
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
  }`;function Fv(){let s=952,e=new Uint8Array(256*256*4);for(let n=0;n<e.length;n++)s=Math.imul(s,1664525)+1013904223>>>0,e[n]=s>>>24;let t=new jn(e,256,256);return t.wrapS=t.wrapT=Vt,t.magFilter=t.minFilter=Nt,t.needsUpdate=!0,t}function Ov(s){let e=s.children.slice(0,2),t=1.78,n=e.map(i=>{let r=Math.sign(i.position.x),o=Array.from({length:5},()=>new qe);for(let a of[...i.children]){let l=a.geometry;for(let c=0;c<5;c++){let h=new $e;for(let[u,f]of Object.entries(l.attributes)){let d=f.array.length/5;h.setAttribute(u,new At(f.array.slice(c*d,(c+1)*d),f.itemSize))}h.translate(-r*c*t,0,0),o[c].add(new je(h,a.material))}i.remove(a),l.dispose()}return i.add(...o),{sections:o,side:r,wing:i}});return(i,r)=>{for(let{sections:o,side:a,wing:l}of n){let c=a<0?.045:0,h=Ln(i-c,.01,.94),u=Ln(i-c,.94,2.88);l.position.z=-.272*(1-h),l.rotation.x=(.28+.13*Math.sin(2.88+r*.4))*u;let f=0,d=0;o.forEach((g,x)=>{let m=(x%2?-1:1)*(Math.PI/2-.037),p=((1-h)*Math.PI/2+m)*(1-Ln(i-c,.94+x*.072,2.59+x*.072));g.position.set(f,0,d),g.rotation.y=a*p,f+=a*t*Math.cos(p),d-=t*Math.sin(p)})}}}var Bv=8.6,Lr=Bv,rp=Lr-3.2;function pu(s,e,t){let n=new wn,i=new gt(44,1,.15,3200),r=matchMedia("(max-aspect-ratio:11/10),(max-width:830px)"),o=new L,a=new ve,l=new ve,c={bank:{value:0},center:{value:o},lens:{value:a},sun:{value:l},radius:{value:0},day:{value:0},settled:{value:0},portrait:{value:0},clock:{value:0},grain:{value:Fv()},night:{value:t}},h=new je(new It(2,2),new rt({vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Uv,uniforms:c,depthWrite:!1,depthTest:!1}));h.frustumCulled=!1,h.renderOrder=-100;let u=new qe;u.add(new je(new Ht(sp,256,160),new rt({vertexShader:`
      varying vec2 v; varying vec3 view;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);view=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:Nv,uniforms:c})));let f=Xd(),d=Ov(f);f.traverse(z=>{if(!z.isMesh||!z.material.map)return;let F=z.material=z.material.clone();F.color.set(6856149),F.metalness=.65,F.roughness=.24,F.onBeforeCompile=Z=>{Z.uniforms.dawn=c.day,Z.fragmentShader=`uniform float dawn;
`+Z.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        float band=dot(reflected,normalize(vec3(.97,-.16,.045)));
        float amber=exp(-abs(band-.661)*27.);
        float ice=exp(-abs(band-.323)*12.);
        outgoingLight+=diffuseColor.rgb*ice*1.45;
        outgoingLight+=vec3(1.,.49,.095)*amber*dawn*.64;
        #include <opaque_fragment>
      `)}}),n.environment=s,n.environmentIntensity=.85;let g=new zt(16765843,3.5),x=new zt(16754249,5),m=new zt(9684991,1.5);g.position.set(4,-1,3),x.position.set(2,-3,-3),m.position.set(-3,4,3),n.add(h,u,f,g,x,m,new ei(16777215,5404079,.4));let p=np(n,f),M=new L,S=new Ct,v=new en(0,0,0,"ZYX"),A=0,y=1,T=new Ct,E=new Ct,b=new L,w=new L;function R(){T.identity(),y=1,e?.()}function U(){A=0,R()}function q(){A=Lr,R()}function j(z){y=z,e?.()}function W(z,F,Z=0){let te=Math.hypot(z,F,Z);te<1e-8||(b.set(F,z,Z).multiplyScalar(1/te),T.premultiply(E.setFromAxisAngle(b,te)).normalize(),e?.())}function B(z,F,Z,te,le,fe){let G=le||fe?-.94:-.12,k=.955,N=le?.92:fe?.31:.81,H=le?-.77:-.84;for(let he of[-1,1])for(let Me of[-1,1])for(let Re of[-1,1]){w.set(he*10.96,Me*.8,Re*.38).multiplyScalar(Z).applyQuaternion(S);let Ne=w.x/a.x,Be=w.y/a.y;te=Math.max(te,(Ne+k*w.z)/(k-z),(-Ne-G*w.z)/(z-G),(Be+N*w.z)/(N-F),(-Be-H*w.z)/(F-H))}return te}function ie(z,F,Z,te){let{width:le,height:fe}=z.domElement,G=le/fe,k=r.matches;A=te?Lr:A+Z;let N=Math.max(0,A-rp),H=Ln(A,1.96,8.28),he=Math.max(0,A-Lr),Me=ni(50,44,H);i.aspect=G,i.fov=Me,i.updateProjectionMatrix();let Re=Math.tan(Me*.5*ip);a.set(Re*G,Re);let Ne=ni(1.225,1.77,H),Be=Math.asin(1/Ne),P=ni(.28,k?.22:.169,H),re=Be+ni(.034,k?.174:.123,H);o.set(Math.sin(re)*Math.sin(P),-Math.sin(re)*Math.cos(P),-Math.cos(re));let ne=ni(.275,k?.216:.19,H),Q=ni(-80,-104.7,H)+Math.sin(he*.073)*2.9;u.position.copy(o).multiplyScalar(Ne*sp),u.rotation.set(ne-re,-(Q+90)*ip,P,"ZXY");let ee=.47*Math.min(G,1.32)-.74,ge=ni((ee*.932-.0723)*.933,Math.min(.55,a.x*(k?.47:.638)),H),me=1-1/(Ne*Ne),we=o.x*ge-o.z,Ve=o.y*o.y-me,ke=2*o.y*we,I=we*we-me*(1+ge*ge),_=(-ke-Math.sqrt(Math.max(0,ke*ke-4*Ve*I)))/(2*Ve),D=Ln(N,1.27,2.83);l.set(ge,ni((ee*.362+.1865)*.933,_+ni(-.022,.012,D),Ln(A,.32,5.76)));let J=1-.84*Ln(A,1.69,5.89)+.84*D;c.radius.value=Be,c.day.value=J,c.bank.value=Ln(A,0,4.67),c.clock.value=A,c.portrait.value=k?1:0,c.settled.value=Ln(N,1.96,2.93);let V=Ln(1.17-G,0,.75),X=Ln(N,0,Lr-rp),xe=document.body.classList.contains("detail"),ue=xe?.88:k?Math.min(1.04,.81/G):Math.min(.568,1/G),Ae=.83,Ee=xe?0:(k?.003:.438)*X+Math.sin(he*.24)*.015,de=xe?.065:(k?-.22:.205)*X+Math.sin(he*.35)*.017;v.set(-.55,.382,(k?Math.min(.68,.325/G):.436)+.028*Math.sin(he*.26),"ZYX"),S.setFromEuler(v).premultiply(T);let Te=Ae*10.95/(ue*a.x),De=X>.01?B(Ee,de,Ae,Te,xe,k):Te,Le=ni(Te,De,Ln(N,1.25,3.08))/y;f.scale.setScalar(Ae),M.set(Ee*a.x*Le,de*a.y*Le,-Le),d(N,he),p(A,V,M,S);let be=Ln(A,0,1.97);return n.environmentIntensity=ni(1.04,.85,be),g.intensity=(.74+2.01*D)*be,x.intensity=J*7.2*be,m.intensity=1.5*be,z.render(n,i),Math.min(1,A/Lr)}return{enter:U,finish:q,draw:ie,move:W,reset:R,zoom:j}}var Dr=class s extends je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new gt;let n=this,i=t.color!==void 0?new Xe(t.color):new Xe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new zn,u=new L,f=new L,d=new L,g=new Je,x=new L(0,0,-1),m=new at,p=new L,M=new L,S=new at,v=new Je,A=this.camera,y=new Vn(r,o,{samples:c,type:rs}),T=new rt({name:l.name!==void 0?l.name:"unspecified",uniforms:zc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=y.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(E,b,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),M.subVectors(f,x),M.reflect(u).negate(),M.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(M),A.far=w.far,A.updateMatrixWorld(),A.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=A.projectionMatrix;S.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],S.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],S.z=-1,S.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(S)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-a,U.elements[14]=m.w,n.visible=!1;let q=E.getRenderTarget(),j=E.xr.enabled,W=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(y),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,A),E.xr.enabled=j,E.shadowMap.autoUpdate=W,E.setRenderTarget(q);let B=w.viewport;B!==void 0&&E.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}};Dr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var kt=L,Dn=Math.PI,pt=mt.clamp,Pt=(s,e=.5,t=.12)=>new Dt({color:s,metalness:t,roughness:e}),Vo=s=>new tt({color:s});function $t(s,e,t,n=0,i=0,r=0){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}function Ze(s,e,t,n,i,r,o,a,l=0){return $t(s,l?new Cr(r,o,a,2,l):new Bt(r,o,a),e,t,n,i)}function Yt(s,e,t,n){let i=new hi(t.map(r=>new kt(...r)));return $t(s,new Ni(i,t.length*4,n,12),e)}function Go(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new hn(n);return i.colorSpace=yt,i.anisotropy=8,i}var zv={transparent:!0,blending:wt,depthWrite:!1};function mu(s,e,t,n,i,r,o,a,l){let c=new An(new mn({...zv,map:e,color:a,opacity:l}));return c.position.set(t,n,i),c.scale.set(r,o,1),s.add(c),c}function kv(s,e){let t=Go(1536,1536,(o,a,l)=>{o.fillStyle="#99aabd",o.fillRect(0,0,a,l);for(let c=0;c<18e3;c++){let h=e()*a,u=e()*l,f=e()*1200+40,d=e()*Dn*2;o.strokeStyle=c%3===0?"#edf3ff":"#305680",o.globalAlpha=.05+e()*.29,o.lineWidth=.2+e()*1.1,o.beginPath(),o.arc(h+Math.cos(d)*f,u+Math.sin(d)*f,f,d+Dn,d+Dn+e()*160/f),o.stroke()}o.globalAlpha=.12;for(let c=0;c<13e3;c++)o.fillStyle=e()>.5?"white":"#49627a",o.fillRect(e()*a,e()*l,e()*3,1)});t.wrapS=t.wrapT=Vt;let n=Dr.ReflectorShader,i={...n,uniforms:{...n.uniforms,scratches:{value:t}},vertexShader:`varying vec2 pos;
`+n.vertexShader.replace("vUv =","pos=position.xy; vUv ="),fragmentShader:`varying vec2 pos;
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
    }`},r=new Dr(new It(32,56),{textureWidth:640,textureHeight:448,multisample:0,shader:i});r.rotation.x=-Dn/2,s.add(r)}function Vv(s,e,t){let n=new qe,i=Pt(3424853,.55,.62),r=Pt(10031917),o=Pt(14410223),a=Pt(14193938),l=Vo(15595775),c=Vo(16390209),h=Go(2048,256,(M,S,v)=>{M.fillStyle="#b20e30",M.fillRect(0,0,S,v),M.fillStyle="#fcfaf3",M.textAlign="center",M.font="900 194px Archivo, sans-serif",M.fillText("ALABAMA   HOCKEY",S/2,194,S-410);for(let A of[7,242])M.fillRect(0,A,S,7)}),u=new tt({map:h}),f=Go(1024,512,(M,S,v)=>{let A=M.createLinearGradient(0,0,0,v);A.addColorStop(0,"#727e94"),A.addColorStop(.16,"#c2d6ea"),A.addColorStop(.6,"#fff"),A.addColorStop(1,"#8b95a9"),M.fillStyle=A,M.fillRect(0,0,S,v);for(let y=0;y<450;y++)M.globalAlpha=.18*t(),M.fillStyle="#001322",M.save(),M.translate(S*t(),v*Math.pow(t(),.54)),M.rotate(t()-.5),M.fillRect(0,0,t()*52,t()*3.4),M.restore()});o.map=f;let d=new nn({color:10143708,transparent:!0,opacity:.105,roughness:.18,depthWrite:!1}),g=1.6;for(let M=-7;M<=7;M++){let S=M*g;Ze(n,o,S,.51,-3.42,g-.008,1.02,.092),Ze(n,a,S,.072,-3.363,g,.144,.02),Ze(n,r,S,1.055,-3.39,g,.07,.14),Ze(n,d,S,2.215,-3.43,g,2.25,.01),Ze(n,i,S+.8,2.21,-3.41,.037,2.32,.038),Ze(n,i,S,3.35,-3.41,g,.023,.04);for(let v=0;v<3;v++)Ze(n,i,S+.751,.21+.35*v,-3.366,.014,.014,.014)}Ze(n,i,0,.52,-8,33,1.04,4),Ze(n,i,0,4,-14,35,8,1),Ze(n,i,0,4.31,-10,30,.92,.5),$t(n,new It(6,.74),u,0,4.31,-9.35);for(let M of[3.82,4.8])Ze(n,l,0,M,-9.72,30,.03,.05);let x=new Pi(new Bt(.396,.36,.15),Pt(16777215,.88),1200),m=0;for(let M=0;M<20;M++){let S=1.18+M*.285+(M>8?1.05:0),v=-5-M*.55;Ze(n,i,0,S-.31,v,30,.33,.56);for(let A=-30;A<30;A++){if(Math.abs(A)%12===6)continue;let y=new Xe(t()<.7?3212569:264219).multiplyScalar(.28+t()*.57);x.setMatrixAt(m,new Je().makeTranslation(A*.45,S,v)),x.setColorAt(m++,y)}}x.count=m,s.add(x);for(let M=-4;M<=4;M++){let S=M*2.6;for(let v of[-6.12,-5.2]){let A=v===-6.12?2.79:4.58;Ze(n,i,S,A,v,1.64,.2,.3);for(let y=-4;y<=4;y++)Ze(n,l,S+y*.174,A,v+.16,.146,.108,.06);mu(s,e,S,A,v+.25,3.9,1.58,11459583,.98),mu(s,e,S,A,v+.25,6.7,.19,9946623,.7)}for(let v of[3.1,3.42])Ze(n,i,S,v,-9.56,2.6,.047,.06);for(let v=0;v<4;v++)Ze(n,i,S-1+v*.6,3.26,-9.56,.047,.72,.05).rotation.z=v%2?.99:-.99;Math.abs(M)>0&&(Ze(n,r,S,.57,-3.365,1.95,.06,.02),Ze(n,r,S,.46,-3.365,1.66,.026,.02),Ze(n,c,S,1.22,-4.3,1.85,.028,.02))}for(let M=0;M<6;M++){let S=-11+M*3.8;for(let v of[7.8,8.38])Ze(n,i,0,v,S,29,.07,.077);for(let v=-12;v<12;v+=.8)Ze(n,i,v,8.09,S,.05,1,.05).rotation.z=(Math.round(v/.8)%2?1:-1)*.95;for(let v=-2;v<=2;v++){let A=v*4.7;Ze(n,i,A,7.58,S,2.17,.25,.53),Ze(n,l,A,7.431,S,2.06,.053,.46)}}Ze(n,i,0,9.12,0,40,.4,36);for(let M of[-1,1]){Ze(n,o,M*12,.51,9,.1,1.02,25),Ze(n,r,M*12,1.055,9,.14,.07,25),Ze(n,a,M*11.94,.072,9,.023,.144,25),Ze(n,d,M*12,2.23,9,.01,2.28,25);for(let S=-1;S<13;S++)Ze(n,i,M*12,2.2,S*1.6,.04,2.34,.035)}let p=new Map;n.updateMatrixWorld();for(let M of n.children)p.has(M.material)||p.set(M.material,[]),p.get(M.material).push(M.geometry.applyMatrix4(M.matrixWorld));for(let[M,S]of p)$t(s,Wi(S),M)}function Gv(s){let e=Pt(13305885,.28,.26),t=Pt(14804971);Yt(s,e,[[-.94,.01,0],[-.94,1.13,0],[-.926,1.19,0],[-.877,1.234,0],[-.82,1.244,0],[.82,1.244,0],[.877,1.234,0],[.926,1.19,0],[.94,1.13,0],[.94,.01,0]],.026),Yt(s,t,[[-.94,.04,0],[-.89,.04,-.55],[-.64,.04,-.91],[0,.04,-1.06],[.64,.04,-.91],[.89,.04,-.55],[.94,.04,0]],.038),Yt(s,e,[[-.94,1.21,0],[-.77,1.21,-.39],[0,1.21,-.51],[.77,1.21,-.39],[.94,1.21,0]],.018),Yt(s,t,[[0,.04,-1.06],[0,.45,-.86],[0,1.21,-.51]],.032);let n=[],i=[],r=86,o=34;for(let c=0;c<=o+12;c++)for(let h=0;h<=r;h++){let u=c*(r+1)+h,f=Math.min(1,c/o),d=(h/r-.5)*Dn,g=Math.sin(d),x=Math.cos(d),m=.936*g*(1+.22*x*x);n.push(m,.04+f*1.17,-Math.pow(Math.max(x,0),.66)*(1.05-f*.54)*(1-Math.max(0,c-o)/12)),c&&i.push(u-r-1,u),h&&i.push(u-1,u)}let a=new $e,l=new Ge(n,3);return a.setAttribute("position",l),a.setIndex(i),s.add(new li(a,new ci({color:16383999,transparent:!0,opacity:.75}))),(c,h,u)=>{let f=l.array;for(let d=0;d<n.length;d+=3){let g=Math.hypot(n[d]-c,n[d+1]-h),x=Math.max(0,u-g*.17);f[d+2]=n[d+2]-.28*Math.sin(26*x)*Math.exp(-x*6-g*2.4)*Math.min(1,-4*n[d+2])}l.needsUpdate=!0}}function Hv(s){let e=Pt(1053466,.56,.02),t=Pt(1251618,.33,.5),n=Pt(1909552,.9,.05),i=Pt(16775397),r=new qe,o=new qe,a=[[0,-.013],[.036,-.013],[.038,-.0115],[.038,.0115],[.036,.013],[.034,.013],[.033,.011],[0,.011]];$t(r,new Ts(a.map(f=>new ve(...f)),80),e);let l=Go(256,256,(f,d,g)=>{f.strokeStyle="#c3bdac",f.lineWidth=6,f.beginPath(),f.arc(128,128,116,0,2*Dn),f.stroke(),f.fillStyle="#e5e0d9",f.font="italic 900 126px Archivo, sans-serif",f.textAlign="center",f.fillText("ZG",123,172)});$t(r,new It(.063,.063),new tt({map:l,transparent:!0}),0,.0115,0).rotation.x=-Dn/2;let c=Ze(o,t,1.186,.652,.071,.033,2.24,.026,.004);c.rotation.z=-.999;let h=new tn;h.moveTo(-.094,.002),h.quadraticCurveTo(-.123,.007,-.118,.042),h.quadraticCurveTo(-.119,.066,-.09,.067),h.lineTo(.19,.06),h.quadraticCurveTo(.232,.058,.266,.081),h.lineTo(.28,.045),h.quadraticCurveTo(.27,.001,.217,.001),h.closePath();let u=$t(o,new Qn(h,{depth:.009,bevelSegments:3,bevelSize:.002,bevelThickness:.002}),t,0,0,.056);u.rotation.y=-.026;for(let f=0;f<24;f++)Ze(o,f%2?n:e,-.08+f*.011,.034,.061+f*28e-5,.0116,.064-f*21e-5,.016,.001).rotation.z=-.105;for(let f=0;f<4;f++){let d=.065+f*.022;Ze(c,f?i:Pt(14882873),0,d-1.12,0,.034,f?.006:.023,.029,.001)}return s.add(r,o),{puck:r,stick:o}}function Wv(s,e){let t=new qe,n=new qe,i=new qe;s.add(t),t.add(n),n.add(i);let r=Pt(16119539,.23,.25),o=Pt(14673128,.65,.02),a=Pt(598090,.71,.02),l=Pt(593435,.55,.13),c=Pt(163274,.44,.15),h=Pt(12174541,.23,.83),u=Pt(198416,.88,.05),f=Pt(9214383,.72),d=Pt(15702824,.39,.22),g=new kt(0,1,0);function x(F,Z,te,le,fe,G,k,N){let H=$t(F,new Ht(1,24,16),Z,te,le,fe);return H.scale.set(G,k,N),H}function m(F,Z,te){let le=te.clone().sub(Z);F.position.copy(Z),F.quaternion.setFromUnitVectors(g,le.normalize()),F.scale.y=Z.distanceTo(te)}function p(F,Z,te,le=0){let fe=[],G=[];for(let H=0;H<te.length;H++){let[he,Me,Re,Ne=0]=te[H];for(let Be=0;Be<36;Be++){let P=Be*2*Dn/36,re=H*36+Be,ne=H*36+(Be+1)%36,Q=1+le*Math.sin(P*11+he*17)*Math.sin(P*4-he*8);fe.push(Math.sin(P)*Me*Q,he,Ne+Math.cos(P)*Re*Q),H&&G.push(re-36,ne-36,re,ne-36,ne,re)}}let N=new $e;return N.setAttribute("position",new Ge(fe,3)),N.setIndex(G),N.computeVertexNormals(),$t(F,N,Z)}function M(F){let Z=new Map;for(let te of[...F.children]){if(!te.isMesh)continue;let le=te.geometry.index?te.geometry.toNonIndexed():te.geometry.clone();le.deleteAttribute("uv"),te.updateMatrix(),le.applyMatrix4(te.matrix),Z.has(te.material)||Z.set(te.material,[]),Z.get(te.material).push(le),F.remove(te)}for(let[te,le]of Z)$t(F,Wi(le),te)}let S=()=>{let F=new qe;return t.add(F),F};p(n,a,[[-.054,.281,.191],[.09,.244,.187],[.16,.23,.202],[.25,.246,.219],[.37,.298,.215],[.45,.322,.186],[.516,.289,.143],[.554,.126,.125],[.55,.04,.04]],.025),p(n,c,[[-.047,.285,.201],[.006,.272,.202]],.018),p(n,o,[[.009,.272,.203],[.024,.268,.202]],.018),p(n,l,[[.499,.116,.106],[.616,.097,.088]]),Yt(n,o,[[-.147,.533,.116],[0,.433,.202],[.147,.533,.116]],.012);for(let F=0;F<3;F++)Yt(n,o,[[-.034,.438+F*.012,.209],[.034,.445+F*.012,.208]],.003);for(let[F,Z,te]of[[0,o,.123],[.014,c,.091]])Yt(n,Z,[[-te,.296,.21+F],[-.061,.277,.225+F],[0,.177+F,.226+F],[.061,.277,.225+F],[te,.296,.21+F]],.016);Yt(n,d,[[-.042,.314,.225],[0,.276,.231],[.042,.314,.225]],.011);for(let F of[-1,1])x(n,a,F*.269,.423,0,.122,.127,.17),x(n,a,F*.265,.463,0,.12,.077,.155);M(n),p(i,r,[[-.108,.056,.085,.028],[-.066,.105,.124,.009],[.048,.121,.137],[.097,.105,.123],[.128,.073,.084],[.145,.003,.003]]),x(i,l,0,-.004,.085,.111,.119,.09),x(i,Pt(9851187),0,.016,.137,.083,.049,.042);for(let F of[-1,1]){x(i,u,.035*F,.023,.176,.022,.007,.006),Yt(i,c,[[.015*F,.139,-.036],[.049*F,.118,.067],[.091*F,.071,.096],[.113*F,.037,.059]],.012),Yt(i,r,[[.108*F,.038,.077],[.111*F,-.047,.085],[.066*F,-.117,.14],[.025*F,-.137,.158]],.02);for(let Z=0;Z<3;Z++)x(i,l,.113*F,-.006+Z*.023,.048,.006,.008,.01);for(let Z of[.013,.077])Yt(i,h,[[F*Z,.076,.137-Z*.41],[F*Z,.042,.202-Z*.48],[F*Z,-.037,.198-Z*.42],[F*Z*.71,-.121,.172-Z*.24]],.004)}for(let F of[.067,.041,-.003,-.034,-.062,-.09]){let Z=.112-Math.max(0,-F)*.27,te=.203-Math.abs(F)*.235;Yt(i,h,[[-Z,F,.087],[-Z*.65,F,te-.029],[0,F,te],[Z*.65,F,te-.029],[Z,F,.087]],.0037)}Yt(i,r,[[-.115,.069,.081],[0,.078,.17],[.115,.069,.081]],.015),x(i,a,0,-.127,.14,.064,.044,.045),Yt(i,h,[[-.091,-.081,.12],[0,-.184,.175],[.091,-.081,.12]],.005),i.position.set(0,.666,.035),i.scale.setScalar(1.055),M(i);function v(F){let Z=S(),te=S(),le=S();Ze(Z,l,0,.22,0,.233,.54,.14,.04),Ze(Z,o,0,.273,.084,.266,.675,.099,.032),Ze(Z,r,0,.318,.131,.227,.558,.026,.012);for(let fe of[.16,.188,.216,.39,.52])Ze(Z,f,0,fe,.146,.205,.004,.003);for(let fe of[-1,1])Ze(Z,a,.121*fe,.278,.139,.015,.612,.016,.006),Yt(Z,f,[[fe*.104,-.022,.146],[fe*.106,.308,.148],[fe*.104,.574,.145]],.0024);for(let fe=0;fe<3;fe++){let G=.287+fe*.043;Ze(Z,fe===1?c:a,0,G,.153,.203,.027,.003).rotation.z=.54*F}Ze(Z,r,0,.017,.164,.252,.105,.108,.028),Ze(Z,a,0,.029,.217,.227,.017,.005),Ze(te,l,0,.106,.032,.124,.134,.29,.041),Ze(te,o,0,.039,.027,.065,.056,.29,.015),Ze(te,h,0,.014,.022,.009,.028,.292,.006);for(let fe=0;fe<4;fe++)Ze(te,f,0,.144-fe*.012,.082+fe*.015,.09,.006,.007);return p(le,l,[[-.09,.11,.09],[.02,.16,.18],[.53,.171,.182],[.91,.147,.166],[1.12,.115,.136]],.018),Ze(le,a,F*.133,.563,0,.045,.9,.19,.022),M(le),M(te),M(Z),{side:F,pad:Z,skate:te,pants:le,hip:new kt,knee:new kt,ankle:new kt}}function A(F){let Z=S(),te=S(),le=S();if(p(Z,a,[[-.08,.095,.117],[.17,.139,.129],[.63,.118,.115],[1,.113,.106],[1.16,.062,.078]],.022),p(Z,c,[[.205,.141,.132],[.264,.137,.131]]),p(Z,o,[[.56,.128,.12],[.69,.125,.119]]),p(Z,c,[[.71,.124,.12],[.785,.12,.116]]),p(te,a,[[-.18,.094,.102],[.08,.117,.111],[.73,.101,.092],[1,.099,.089]],.022),p(te,o,[[.59,.113,.103],[.79,.106,.101]]),p(te,c,[[.8,.106,.101],[.91,.104,.097]]),F<0){Ze(le,l,0,-.012,0,.151,.152,.172,.051),Ze(le,o,0,.015,.089,.211,.321,.083,.025),Ze(le,a,0,.015,.133,.201,.31,.01,.005),Ze(le,r,0,.015,.14,.179,.292,.01,.005);for(let fe=0;fe<3;fe++)Ze(le,fe===1?c:a,0,.058-fe*.03,.148,.172,.021,.005).rotation.z=-.42}else{x(le,a,0,0,0,.15,.15,.072),x(le,l,.015,.026,.036,.112,.114,.047);for(let fe=0;fe<10;fe++){let G=-.66+fe*.355;Yt(le,o,[[Math.sin(G)*.1,.027+Math.cos(G)*.1,.068],[Math.sin(G)*.145,.027+Math.cos(G)*.15,.081]],.029)}for(let fe=0;fe<6;fe++){let G=-.072+fe*.029;Yt(le,f,[[G,-.07,.114],[G*.61,.02,.089],[G,.137,.11]],.004),Yt(le,f,[[-.083,G+.021,.112],[0,G+.021,.09],[.104,G+.021,.114]],.004)}x(le,o,-.081,-.042,.081,.065,.12,.06).rotation.z=.68,Ze(le,r,-.024,-.118,.085,.154,.087,.093,.027),Ze(le,c,-.024,-.11,.135,.141,.019,.006)}return M(Z),M(te),M(le),{side:F,upper:Z,fore:te,glove:le,shoulder:new kt,elbow:new kt,hand:new kt}}let y=[v(-1),v(1)],T=[A(-1),A(1)],E=S(),b=S();Ze(E,l,0,1.38,0,.027,.89,.033),Ze(E,r,0,.52,0,.074,.985,.038),Ze(E,a,0,.41,.022,.072,.502,.01);for(let F=0;F<4;F++)Ze(E,c,0,.32+F*.06,.029,.063,.022,.004).rotation.z=-.33;Ze(b,l,.154,0,0,.371,.083,.041,.017);for(let F=0;F<12;F++)Ze(b,F%2?a:l,.031+F*.024,.001,.022,.021,.078,.005);M(E),M(b);let w=$t(t,new It(2.55,1.58),new tt({map:e,color:397346,transparent:!0,depthWrite:!1,opacity:.91}));w.rotation.x=-Dn/2,w.position.y=.004;let R,U;function q(F,Z,te,le,fe,G,k,N,H){t.position.set(F,0,Z),U=fe,R=.701-fe*.342+N*.027,n.position.set(te*.042,R,.005),n.rotation.set(.387+.031*fe,le*.14,-te*.104),i.rotation.set(-.253,le*.24,te*.058);for(let{side:he,pad:Me,skate:Re,pants:Ne,hip:Be,knee:P,ankle:re}of y){Be.set(.125*he,R,-.012),P.set((.228-.069*fe)*he,.488-.339*fe,.194);let ne=(1-fe)*H*he;re.set((.417+.204*fe+.074*ne)*he,.121+.022*fe,.027+.102*ne),Re.position.set(re.x,0,re.z),Re.rotation.y=(.39+.28*ne)*he,Re.rotation.z=.48*fe*he,m(Ne,Be,P),Me.position.copy(re),Me.rotation.z=Math.atan2(re.x-P.x,P.y-re.y)}for(let{side:he,upper:Me,fore:Re,glove:Ne,shoulder:Be,elbow:P,hand:re}of T){let ne=Math.max(0,he*G);Be.set(.273*he+te*.08,R+.392,.173),re.set((.447+ne*.316)*he+te*.065+he*N*.028,R+(he>0?.125:-.033)+ne*k+he*.02*N,.44),P.lerpVectors(Be,re,.48),P.x+=he*.098*(1-ne),P.y-=.184*(1-ne*.8),P.z-=.085,m(Me,Be,P),m(Re,P,re),Ne.position.copy(re),Ne.rotation.z=he>0?-.48+k*ne:-.46,Ne.rotation.y=-.24*he}b.position.set(-.174+te*.035,.048,.483),m(E,b.position,T[0].hand)}let j=new kt,W=new kt,B=new kt;function ie(F,Z,te){j.set(F-t.position.x,Z,te-t.position.z);let le=j.x,fe=j.z;if(Math.abs(fe-.48)<.061&&Math.abs(le-b.position.x-.154)<.22&&Z<.11||z(b.position,T[0].hand,.056))return"Stick save";for(let{hand:k,elbow:N,shoulder:H,side:he}of T){let Me=le-k.x,Re=Z-k.y,Ne=fe-k.z;if(he>0){if(Math.hypot(Me/.19,(Re-.022)/.18,(Ne-.048)/.127)<1)return"Glove save"}else{let Be=he*.46,P=Math.cos(Be),re=Math.sin(Be);if(Math.abs(Me*P+Re*re)<.143&&Math.abs(Re*P-Me*re-.015)<.177&&Math.abs(Ne-.076)<.101)return"Blocker save"}if(z(N,k,.13)||z(H,N,.145))return"Arm save"}let G=n.position.x;if(Math.hypot((le-G)/.169,(Z-R-.63)/.17,(fe-.323)/.181)<1)return"Mask save";if(Z>R-.103&&Z<R+.526){let k=Z>R+.268?.355:.284;if(Math.hypot((le-G)/k,(fe-.055-.36*(Z-R))/.242)<1)return"Chest save"}for(let{knee:k,ankle:N,hip:H,pad:he}of y){let Me=he.rotation.z;if(B.copy(N),B.z+=.107,W.set(N.x-.552*Math.sin(Me),N.y+.552*Math.cos(Me),B.z),z(B,W,.149)||z(k,H,.174))return U>.59?"Butterfly save":"Pad save";if(Math.abs(le-N.x)<.09&&Math.abs(fe-N.z)<.188&&Z<.16)return"Skate save"}return""}function z(F,Z,te){let le=Z.x-F.x,fe=Z.y-F.y,G=Z.z-F.z,k=j.x-F.x,N=j.y-F.y,H=j.z-F.z,he=pt((k*le+N*fe+H*G)/(le*le+fe*fe+G*G+1e-6),0,1);return(k-he*le)**2+(N-he*fe)**2+(H-he*G)**2<te*te}return{pose:q,stop:ie}}function ap(s){let e=new wn,t=new gt(27,1,.025,65);e.background=new Xe(462620),e.environment=s,e.environmentIntensity=.42,e.fog=new ro(396577,.031);let n=56,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Go(128,128,(Y,oe,se)=>{let _e=Y.createRadialGradient(64,64,0,64,64,64);_e.addColorStop(0,"white"),_e.addColorStop(.18,"#ffffff9f"),_e.addColorStop(.43,"#ffffff37"),_e.addColorStop(1,"#ffffff00"),Y.fillStyle=_e,Y.fillRect(0,0,oe,se)}),o=new zt(16186367,2.93);o.position.set(-1,5,2),e.add(o,new ei(13626879,12897023,.82));let a=new zt(12704767,2.3);a.position.set(2,4,-4),e.add(a),kv(e,i),Vv(e,r,i);let l=Gv(e),{puck:c,stick:h}=Hv(e),u=$t(e,new It(.23,.22),new tt({map:r,color:396314,transparent:!0,depthWrite:!1}));u.rotation.x=-Dn/2;let f=mu(e,r,0,1.48,-.72,4.3,2.4,16717113,0),d=new un(16716849,0,4);d.position.set(0,1.42,.21),e.add(d);let g=$t(e,new Tt(.06,.065,.144,18),Vo(10357027),0,1.38,-.46);Ze(e,Pt(1120549),0,1.27,-.46,.17,.072,.18,.014);let x=Wv(e,r),m=new $e,p=new Ge(new Float32Array(234),3);m.setAttribute("position",p);let M=new Ft(m,new En({size:.014,color:15006207,transparent:!0,depthWrite:!1}));M.frustumCulled=!1,e.add(M);let S=Array.from({length:78},()=>new kt(i()-.5,i(),i())),v=Array.from({length:10},(Y,oe)=>{let se=new tt({color:1250339,transparent:!0,opacity:.23-oe*.022,depthWrite:!1});return $t(e,new Tt(.036,.036,.023,20),se)}),A=new $e,y=new Ge(new Float32Array(S.length*3),3);A.setAttribute("position",y);let T=new Ft(A,new En({size:.013,color:14349311,transparent:!0,depthWrite:!1}));T.frustumCulled=!1,e.add(T);function E(Y,oe){let se=Math.abs(V);if(T.visible=!oe&&se>.35&&ge<.36,!T.visible)return;T.material.opacity=pt((se-.35)*.53,0,.8);let _e=Math.sign(V);S.forEach((Ie,Ue)=>{let He=(Y*3.85+Ie.z)%1;y.setXYZ(Ue,D-_e*(.4+xe*.19+He*(.13+se*.13))+.18*Ie.x*He,.016+He*(1-He)*Ie.y*.44,J+.018+Ie.x*.38*He)}),y.needsUpdate=!0}function b(Y){let oe=Q-te;M.visible=!Y&&oe>0&&oe<.38,M.visible&&(M.material.opacity=.92*(1-oe/.38),S.forEach((se,_e)=>p.setXYZ(_e,ie.x+se.x*(.17+oe),Math.max(.01,oe*(se.y*1.95-4.9*oe)),ie.z-oe*se.z*1.36)),p.needsUpdate=!0),v.forEach((se,_e)=>{let Ie=oe-(_e+1)*.0045;se.visible=!Y&&Q>=0&&Ie>0&&!ee,se.visible&&(se.position.copy(ie).addScaledVector(z,Ie),se.position.y-=4.905*Ie*Ie,se.rotation.copy(c.rotation))})}let w=new qe;e.add(w);let R=Vo(465191),U=Vo(16762197);for(let Y of[R,U])Y.depthTest=!1,Y.depthWrite=!1,Y.transparent=!0;$t(w,new Ui(.057,.082,48),R).renderOrder=3,$t(w,new Ui(.064,.076,48),U).renderOrder=4,$t(w,new Ss(.011,16),U).renderOrder=4;for(let Y=0;Y<4;Y++){let oe=Y*Dn*.5;Ze(w,U,.089*Math.sin(oe),.089*Math.cos(oe),.003,.009,.026,.001).rotation.z=-oe}let q=document.querySelector("#rink-score"),j=document.querySelector("#rink-feedback"),W=new Set,B=new kt,ie=new kt,z=new kt,F=new kt,Z=6.5,te=.082,le=[{lane:0,depth:1.26,pace:1.92,reflex:.223,push:6.8,shade:0},{lane:-2.55,depth:1.67,pace:2.04,reflex:.227,push:7.2,shade:.071},{lane:2.36,depth:1.12,pace:2.28,reflex:.183,push:8.5,shade:.164}],fe=new kt,G=new kt,k,N,H,he=mt.lerp,Me=Y=>Y*Y*(3-2*Y),Re,Ne,Be=!1,P,re,ne,Q,ee,ge,me,we,Ve,ke,I,_,D,J,V,X,xe,ue,Ae,Ee,de,Te,De,Le,be=document.querySelector("#skip-replay"),Ke=new gt(34,1,.025,65),O=[],ye=new Array(9),Pe=new Array(9),Fe=null,Se=!1,pe=0,Oe=1.7;function We(){if(be){let Y=document.activeElement===be;be.hidden=!0,Y&&Be&&document.querySelector("#field")?.focus({preventScroll:!0})}Fe&&(j.textContent=Fe.label),Fe=null,Se=!1,O.length=0}be&&(be.hidden=!0,be.onclick=()=>{!Fe||document.querySelector("#break")?.hidden===!1||We()});let ct;function nt(){let Y=re+" goal"+(re===1?"":"s")+" \xB7 "+P+"/3 \xB7 "+Math.max(0,ne).toFixed(1)+"s";Y===q.textContent&&ee===ct||(Y!==q.textContent&&(q.textContent=Y),ct=ee,q.dispatchEvent(new CustomEvent("rinkstatus",{detail:{attempt:P,remaining:Math.max(0,ne),goals:re,result:ee,windowTime:Z}})))}function fn(){We(),ne=Z,ee=null,Q=-1,ge=0,we=!1,Ve=null,B.set(0,.61,0),j.textContent="",k=le[P-1],ke=k.lane,I=21.15,_=0,D=ke*.127+k.shade*Te,V=0,J=k.depth,X=xe=ue=Ae=0,ie.set(ke,.014,I-4),l(0,0,0),W.clear(),nt()}function rn(Y,oe,se){Re=oe,Ne=se,Be=!0,re=0,P=1,Te=0,me=!1,pe=0,ct=void 0,fn()}function ls(){Be=!1,we=!1,W.clear(),We()}function Mn(Y,oe){B.set(pt(Y,-1.26,1.26),pt(oe,.038,1.58),0)}function ii(Y,oe){let se=new kt(Y,oe,.5).unproject(t).sub(t.position);se.multiplyScalar(-t.position.z/se.z).add(t.position),Mn(se.x,se.y)}function Mi(){if(!Be||ee||Q>=0)return;Q=0,we=!1,Ve=null,Se=!0;let Y=I-(1.18+.188*I);Ee=.082+.031*Math.hypot(Y,ke-B.x,B.y)+.022*B.y,de=J+.68,H=pt(55+Y*.7+4*_,48,80),De=pt(-D*B.x*4.5,0,1),z.subVectors(B,ie).divideScalar(Ee),z.y+=4.905*Ee,Ne("shot")}function Wo(Y,oe,se){!Be||ee||Q>=0||!se&&!we||(we=se,Ve=[Y,oe],ii(Y,oe),se||Mi())}function zs(Y,oe){if(Be){if(Y===" "||Y==="Space"||Y==="Enter"){!me&&oe&&Mi(),me=oe;return}oe?(W.add(Y),Ve=null):W.delete(Y)}}function Nr(Y,oe,se,_e){return Number(W.has(oe)||W.has(_e))-Number(W.has(Y)||W.has(se))}function si(Y,oe){ee=Y,ge=0,F.copy(c.position),Le=oe==="Glove save",Y==="goal"?(re++,nt()):We(),Q>=0&&(Te=Math.sign(B.x)),j.textContent=oe,Ne(Y==="save"||Y==="time"?"miss":Y)}function Xo(Y){if(!ee)if(Q<0){ne=Math.max(0,ne-Y);let oe=pt(1-ne/Z,0,1),se=pt(B.x,-1,1),_e=k.lane*(1-Me(pt(oe/.84,0,1))),Ie=(se*1.31+_e-ke)*9.84-_*4.23;if(_=pt(_+Y*Ie,-2.42,2.42),ke+=_*Y,I=21.15-16.14*(1-(1-oe)**1.51),Ve||Mn(B.x+Nr("ArrowLeft","ArrowRight","a","d")*Y*2.34,B.y+Nr("ArrowDown","ArrowUp","s","w")*Y*1.53),ne<=0){si("time","Ran out of ice");return}}else Q+=Y}function qo(Y,oe){let se=pt((I-5)/16,0,1),_e=oe?0:Math.sin((Z-ne)*6.7),Ie=oe||Q<0?0:Me(pt(Q/(Ee+.35),0,1)),Ue=.46+.34*se+.014*_e*_e+.07*Ie,He=ke+.053*_e;if(t.position.set(He,Ue,I-Ie*(.68+se*4.2)),t.lookAt(.065*B.x*Ie,.63+.038*Ie*(B.y-.6),0),oe||t.rotateZ(-.012*_+.006*_e),t.fov=2*Math.atan(Y)*180/Dn,t.updateProjectionMatrix(),t.updateMatrixWorld(),Q<0){Ve&&ii(...Ve);let Qe=new kt(pt(B.x,-1,1)*.24-.045,-.662,.5).unproject(t).sub(t.position);ie.copy(t.position).addScaledVector(Qe,(.014-Ue)/Qe.y)}}function jc(Y,oe,se){let _e=pt((I-5)/14,0,1),Ie=k.pace;if(Q<0){J=.548+_e*(k.depth-.548),Ae+=(B.x-Ae)*(1-Math.exp(-Y*4.34));let xt=Ae*D<0&&D*ke>0;ue=pt((xt?.136:.422)*Ae+.22*ke+k.shade*Te,-.648,.648),se||(ue+=.044*Math.sin(oe*3.3+P))}let Ue=k.reflex+(Q<0?0:De*.152),He=Me(pt((Q+ge-Ue)/.19,0,1)),Qe=pt((B.x-D)*2,-1,1),lt=he(ue,pt(B.x*.54,-.57,.57),He),ft=pt(30*(lt-D)-8.65*V,-k.push,k.push);if(V=pt(V+Y*ft,-Ie,Ie),(!ee||Q>=0&&ge<.34)&&(D=pt(D+Y*V,-.71,.71)),Q>=0){let xt=1-Me(pt((ge-.74)/.63,0,1));X=He*Qe*xt;let ht=he(pt(1.43-B.y*.92,.32,1),1,pt(ge*3.25,0,1));xe=He*ht*xt}let it=pt(B.y-.78+xe*.39-(X>0?.12:-.07),-.36,.45),Ye=se?0:Math.sin(oe*7.4)*pt(Math.abs(V),0,1);ye[0]=D,ye[1]=J,ye[2]=pt(V*.83,-1,1),ye[3]=pt(B.x,-1,1),ye[4]=xe,ye[5]=X,ye[6]=it,ye[7]=se?0:Math.sin(oe*3.25),ye[8]=Ye,x.pose(...ye)}function ks(Y){c.position.copy(ie).addScaledVector(z,Y),c.position.y-=4.905*Y*Y}function Qc(Y,oe){let se=0,_e=1,Ie=Math.abs(Y)/.936;for(let Ue=0;Ue<10;Ue++){let He=(se+_e)/2;He*(1.22-.22*He*He)<Ie?se=He:_e=He}return Math.max(0,(1.05-.54*pt((oe-.04)/1.17,0,1))*Math.pow(1-_e*_e,.33)-.038)}function el(){let Y=0,oe=1.1/-z.z;for(let se=0;se<11;se++){let _e=(Y+oe)/2,Ie=F.x+_e*z.x,Ue=F.y+_e*(z.y-9.81*Ee)-4.905*_e*_e;-_e*z.z>=Qc(Ie,Ue)||Ue>1.199||Math.abs(Ie)>.907?oe=_e:Y=_e}N=Y,G.copy(F).addScaledVector(z,Y),G.y=Math.max(.014,G.y-9.81*Ee*Y-4.905*Y*Y)}function Yo(Y){let oe=(1-Math.exp(-1.45*Y))/1.45;c.position.copy(F).addScaledVector(fe,oe);let se=Math.max(0,F.y-.014),_e=fe.y;for(let Ie=0;Ie<3;Ie++){let Ue=Math.sqrt(_e*_e+19.62*se),He=(_e+Ue)/9.81;if(Y<=He){c.position.y=.014+se+Y*(_e-4.905*Y);return}Y-=He,se=0,_e=Ue*.31}c.position.y=.014}function tl(){if(c.visible=!(Le&&ee&&ge>.07),Q<0){c.position.copy(ie),c.rotation.set(0,0,0);return}let Y=Math.max(0,Q-te);if(!ee){let se=Math.max(J-.298,ie.z+z.z*Y);for(;de>=se&&!ee;){ks((de-ie.z)/z.z),de-=.02;let _e=x.stop(...c.position);if(_e){si("save",_e);let Ie=Math.sign(F.x-D)||1;fe.set(Ie*(2.36+Math.abs(z.x)*.23),.68+.66*F.y,Math.min(8,-z.z*.25))}}if(!ee&&Y>=Ee){c.position.copy(B);let _e=Math.abs(B.x),Ie=B.y,Ue=Math.abs(Ie-1.244)<.041&&_e<.99;Math.abs(_e-.94)<.064&&Ie<1.28||Ue?(si("post",Ue?"Off the bar":"Off the post"),fe.set(Ue?z.x*.81:Math.sign(F.x)*(_e>.94?5.1:-3.3),Ue?-3.1:.65,-z.z*.36)):_e<.876&&Ie<1.203?(si("goal",Ie>.89?"Top shelf!":Ie<.29&&Math.abs(B.x-D)<.25?"Five-hole!":De>.52?"Great deke!":"Goal!"),el()):si("miss",Ie>1.24?"Over the bar":B.x<0?"Wide left":"Wide right")}}let oe=ge;if(!ee)ks(Y);else if(ee==="goal"){let se=Math.max(0,oe-N);oe<N?ks(Ee+oe):(c.position.copy(G),c.position.z+=.32*se-.115*Math.sin(26*se)*Math.exp(-se*7),c.position.y-=4.905*se*se,c.position.x-=Math.sign(G.x)*Math.min(.13,Math.abs(G.x),se*.25)),l(G.x,G.y,se)}else if(ee==="post"||ee==="save")Le||Yo(oe);else if(ee==="miss"){let se=3.304/-z.z;oe<se?ks(Ee+oe):(F.copy(B).addScaledVector(z,se),F.y=Math.max(.014,F.y-9.81*Ee*se-4.905*se*se),fe.set(z.x*.53,.7,-z.z*.26),Yo(oe-se))}c.position.y=Math.max(.014,c.position.y),c.rotation.set(.14*Math.sin((Q+oe)*27),H*(Y+.42*oe),0)}function C(){let Y=pt(Q/te,0,1),oe=pt((Q-te)/.22,0,1);h.position.copy(ie),h.position.x+=.163+.012*Number(we)-Y*.101-oe*.19,h.position.y=.005+oe*.17,h.position.z-=.066-Y*.082+oe*.63,h.rotation.set(-.02-oe*.88,-.42-.17*B.x,-.006+oe*.31-.018*_),h.visible=Q<.305}function K(Y,oe){u.visible=c.visible,u.position.set(c.position.x,.002,c.position.z),u.material.opacity=.88/(1+6*c.position.y);let se=Y>=0?oe?.45:Math.exp(-1.7*Y)*(.78+.22*Math.cos(20*Y)):0;f.material.opacity=se,d.intensity=se*5,g.material.color.set(se?16775148:10357027)}function ae(){if(!Se||ge>.4)return;let Y=ee?ge:Q-te-Ee;if(Y<-.32)return;C();let oe=O[O.length-1];oe&&oe.t===Y&&O.pop(),O.push({t:Y,playerX:ke,playerZ:I,skate:_,keeper:ye.slice(),disc:[...c.position,c.rotation.x,c.rotation.y,c.rotation.z],blade:[...h.position,h.rotation.x,h.rotation.y,h.rotation.z],stick:h.visible})}function ce(){let Y=O[0],oe=Math.sign(F.x-Y.keeper[0])||Math.sign(Y.playerX)||1,se=-Math.min(.26,(Y.keeper[1]+.95)/Math.abs(z.z)),_e=N;Fe={elapsed:0,label:j.textContent,start:se,side:oe,delay:_e},j.textContent="Replay",be&&(be.hidden=!1),w.visible=M.visible=T.visible=!1,v.forEach(Ie=>Ie.visible=!1)}function $(Y,oe){let se=pt(Fe.elapsed/Oe,0,1),{side:_e,start:Ie,delay:Ue}=Fe,He=se<.6?he(Ie,0,se/.6):he(0,Ue+.201,(se-.6)/.4),Qe=1;for(;Qe<O.length-1&&O[Qe].t<He;)Qe++;let lt=O[Qe-1],ft=O[Qe],it=pt((He-lt.t)/(ft.t-lt.t),0,1);for(let Lt=0;Lt<9;Lt++)Pe[Lt]=he(lt.keeper[Lt],ft.keeper[Lt],it);x.pose(...Pe);let Ye=(Lt,Nn,vt)=>{Lt.position.set(he(Nn[0],vt[0],it),he(Nn[1],vt[1],it),he(Nn[2],vt[2],it)),Lt.rotation.set(he(Nn[3],vt[3],it),he(Nn[4],vt[4],it),he(Nn[5],vt[5],it))};Ye(c,lt.disc,ft.disc),Ye(h,lt.blade,ft.blade),h.visible=it<.5?lt.stick:ft.stick,l(G.x,G.y,Math.max(0,He-Ue)),K(He,!1);let xt=pt(1.24-oe,0,1),ht=Me(se),on=.71+F.y*.54+.14*xt,Yi=2.45-.32*xt+1.36*ht+.045*lt.skate;Ke.aspect=oe,Ke.fov=2*Math.atan(Math.max(.317,.363/oe))*180/Dn,Ke.position.set(_e*Yi+lt.playerX*.056,on+.24+.63*ht,3.55-1.37*ht+Math.min(1,lt.playerZ/20)*.29),Ke.lookAt(F.x*.31+Pe[0]*.37,.43+.29*F.y,.48+.24*Math.max(0,c.position.z)),Ke.updateProjectionMatrix(),Y.render(e,Ke)}function Ce(Y,oe,se,_e){if(!Be)return;let Ie=Y.domElement,Ue=Ie.clientWidth/Ie.clientHeight;if(t.aspect=Ue,_e&&Se&&We(),Fe){if(Fe.elapsed+=se,Fe.elapsed<Oe){pe+=se,$(Y,Ue);return}We()}if(ee&&(ge+=se,ge>1.46)){if(ee==="goal"&&Se&&O.length>2){pe+=se,ce(),$(Y,Ue);return}if(P===3){Be=!1,Re(re,3);return}P++,fn()}oe-=pe;let He,Qe=Math.max(1,Math.ceil(se*90)),lt=se/Qe;for(let Ye=0;Ye<Qe;Ye++)Xo(lt),He=Math.max(.166,.11/Ue)+Me(pt((16-I)/11,0,1))*Math.max(.146,.123/Ue),qo(He,_e),jc(lt,oe-se+(Ye+1)*lt,_e),tl(),ae();b(_e),E(oe,_e),nt();let ft=Q<0&&!ee,it=Math.abs(B.x)>=.876||B.y>=1.203;w.position.copy(B),w.visible=ft||(ee==="post"||ee==="miss")&&ge<1.08,U.color.set(it?16731451:16765549),U.opacity=R.opacity=ft?1:pt((1.08-ge)*4,0,1),w.scale.setScalar(Math.max(.9,I*He*.25/Math.min(.8,Math.max(.68,Ue)))),C(),K(ee==="goal"?ge:-1,_e),Y.render(e,t)}return{enter:rn,draw:Ce,pointer:Wo,key:zs,leave:ls}}function Xv(s){let e=[],t=[498,334,544][s],n=[350,218,196][s],i=Math.min(10/t,6.88/n),r,o,a=f=>(f-t/2)*i,l=f=>(n/2-f)*i;function c(f,d,g=!1){g?(r=new Di,o.holes.push(r)):(r=o=new tn,e.push(o)),r.moveTo(a(f),l(d))}function h(...f){for(let d=0;d<f.length;d+=2)r.lineTo(a(f[d]),l(f[d+1]))}function u(f,d,g,x,m,p){r.bezierCurveTo(a(f),l(d),a(g),l(x),a(m),l(p))}if(s===0){c(42,0),h(79,0,79,36,110,24,122,59,90,69,110,98,80,118,61,91,42,118,12,98,32,69,0,59,11,24,42,36,42,0),c(14,141),h(97,141,97,299,120,299,120,349,14,349,14,299,37,299,37,190,14,190,14,141),c(277,147),u(263,142,241,139,220,139),u(167,139,141,167,141,201),u(141,249,180,258,206,268),u(226,275,231,280,231,289),u(231,303,217,305,201,302),h(191,300,189,278,143,278,143,339),u(159,346,188,350,207,350),u(258,350,286,325,286,285),u(286,241,253,229,223,218),u(204,211,196,207,196,198),u(196,186,209,183,222,185),h(231,187,234,208,277,208,277,147),c(478,148),u(452,141,433,139,412,139),u(345,139,302,183,302,248),u(302,317,341,350,403,350),u(437,350,460,345,478,338),h(478,230,402,230,402,271,426,275,426,298),u(419,301,413,301,406,301),u(378,301,359,280,359,246),u(359,207,381,188,410,188),h(431,190,434,213,478,213,478,148);let f=new tn;f.absarc(a(505),l(157),15*i,0,Math.PI*2,!1);let d=new Di;d.absarc(a(505),l(157),11.9*i,0,Math.PI*2,!0),f.holes.push(d),e.push(f),c(500,150),h(506,150),u(512,150,513,156,509,159),h(512,164,508,164,505,159,503,159,503,164,500,164,500,150),c(503,153,!0),h(503,156,506,156),u(509,156,509,153,506,153),h(503,153)}else if(s===1)c(0,218),h(81,0,155,0,236,218,175,218,161,177,75,177,61,218,0,218),c(89,133,!0),h(147,133,118,49,89,133),c(263,0),h(329,0,329,218,263,218,263,0);else{for(let f of[-13,367])c(f,194),h(f,50,f+44,50,f+44,69),u(f+56,53,f+75,46,f+98,46),u(f+139,46,f+164,67,f+164,109),h(f+164,194,f+117,194,f+117,116),u(f+117,94,f+106,85,f+87,85),u(f+66,85,f+47,98,f+47,123),h(f+47,194,f,194);c(259,0),u(304,0,333,21,333,52),u(333,73,324,84,305,92),u(327,98,342,114,342,139),u(342,174,310,196,259,196),u(208,196,176,174,176,139),u(176,114,191,98,213,92),u(194,84,185,73,185,52),u(185,21,214,0,259,0);for(let[f,d,g]of[[54,28,20],[135,34,23]]){let x=new Di;x.absellipse(a(259),l(f),d*i,g*i,0,Math.PI*2,!0),o.holes.push(x)}}return e}function qv(s,e,t){let n=new Qn(s,{curveSegments:22,depth:1.12,bevelEnabled:!0,bevelSegments:5,bevelSize:.022,bevelThickness:.036});n.translate(0,0,-.56);let i=new rt({uniforms:{...t,mode:{value:e}},vertexShader:`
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
      }`});return new je(n,i)}function Yv(s,e,t){let n=[];for(let c of s)n.push(c,...c.holes);let i=[],r=[];for(let c of n){let h=Math.ceil(c.getLength()*29),u=c.getSpacedPoints(h);for(let f=0;f<6;f++){let d=.602-f*.24,g=Math.random();for(let x=0;x<=h;x++){let m=u[x];i.push(m.x,m.y,d),r.push(x/h,g,Math.random(),f)}}}let o=new $e;o.setAttribute("position",new Ge(i,3)),o.setAttribute("params",new Ge(r,4));let a=new rt({uniforms:{...t,mode:{value:e}},transparent:!0,depthWrite:!1,blending:wt,vertexShader:`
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
      }`}),l=new Ft(o,a);return l.frustumCulled=!1,l}function Zv(s,e){let t=[],n=[];for(let a of s){let l=a.getLength();if(l<2)continue;let c=a.getSpacedPoints(17);for(let h=0;h<17;h++){let u=c[h];t.push(u.x,u.y,.612),n.push(h/17+l*.27)}}let i=new $e;i.setAttribute("position",new Ge(t,3)),i.setAttribute("phase",new Ge(n,1));let r=new rt({uniforms:e,depthWrite:!1,transparent:!0,blending:wt,vertexShader:`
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
      }`}),o=new Ft(i,r);return o.renderOrder=2,o}function Kv(s,e){let t=new je(new It(2,2),new rt({uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}",fragmentShader:`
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
      }`}));t.renderOrder=-2,t.frustumCulled=!1,s.add(t);let n=[],i=[];for(let l=0;l<132;l++){let c=l%3,h=Math.random(),u=Math.random();for(let f=0;f<=170;f++){let d=-18+f*.22;f>0&&(n.push(d,0,0),i.push(c,h,u)),f<170&&(n.push(d,0,0),i.push(c,h,u))}}let r=new $e;r.setAttribute("position",new Ge(n,3)),r.setAttribute("param",new Ge(i,3));let o=new rt({uniforms:e,transparent:!0,depthWrite:!1,blending:wt,vertexShader:`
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
      }`}),a=new li(r,o);return a.frustumCulled=!1,s.add(a),a}function Jv(s){let e=[];for(let i=0;i<1450;i++)e.push(Math.random()*19-9,Math.random()*15-7.5,Math.random()*12-8);let t=new $e;t.setAttribute("position",new Ge(e,3));let n=new rt({uniforms:s,depthWrite:!1,transparent:!0,blending:wt,vertexShader:`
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
      }`});return new Ft(t,n)}function cp(s,e){let t=new wn,n=new gt(30,1,.1,90);t.environment=s,n.position.z=27;let i=new qe;t.add(i);let r={time:{value:0},pulse:{value:0},px:{value:1},center:{value:new ve},scale:{value:new ve}},o=Kv(t,r),a=Jv(r);t.add(a);let l=[0,1,2].map(T=>{let E=new qe,b=Xv(T),w={...r,scan:{value:0},energy:{value:1}},R=T===0?b.slice(0,4):b;return E.add(qv(b,T,w),Yv(R,T,w),Zv(R,w)),E.scale.z=T===1?1:.77,i.add(E),{group:E,uniforms:w}}),c=0,h=0,u=!0,f=0,d=0,g=0,x=0,m=[0,0,0],p=[0,0,0];function M(){g=x=0,e?.()}function S(){c=0,u=!0,h=0,f=d=0,M(),m.fill(0),p.fill(0),p[0]=.12}function v(T,E){g+=T,x=mt.clamp(x+E,-1.2,1.2),e?.()}function A(T){if(l[T]){if(T===c){M();return}for(let E=0;E<l.length;E++)p[E]=m[E];u=!1,h=0,c=T,M()}}function y(T,E,b,w){let R=T.domElement.clientWidth,U=T.domElement.clientHeight;if(!R||!U)return;let q=R/U<=1.1||R<=830,j=q?.5:.714,W=q?.616:.49,B=Math.min(R*(q?.89:.48)/10.63,U*(q?.32:.62)/7.22);r.center.value.set(j,1-W),r.scale.value.set(R/B,U/B),r.time.value=w?1.6:E,r.px.value=T.getPixelRatio()*mt.clamp(B/60,.65,1.55),n.fov=2*Math.atan(U/(54*B))*180/Math.PI,n.setViewOffset(R,U,R*(.5-j),U*(.5-W),R,U),n.updateProjectionMatrix(),h=w?3:h+b;let ie=mt.smoothstep(h,0,u?1.54:1.38),z=w?1:1-Math.exp(-b*11);f+=(g-f)*z,d+=(x-d)*z;let F=w?0:Math.sin(E*.49),Z=Math.sin(ie*Math.PI);r.pulse.value=Z;let te=u?1-ie:Z;i.rotation.set(d+.129+F*.057,f-.304+(w?0:.094*Math.sin(.36*E))-.751*te,.045+F*.015-.063*te,"YXZ"),i.position.x=-.211,i.position.y=(w?0:.062*Math.cos(.87*E))-.41*te,i.position.z=-1.74*te,o.rotation.y=Math.sin(f)*.21,a.rotation.set(d*.25,f*.32,.02*F);for(let le=0;le<l.length;le++){let{group:fe,uniforms:G}=l[le],k=le===c?mt.smoothstep(ie,u?0:.288,1):mt.smoothstep(ie,0,.7);m[le]=mt.lerp(p[le],le===c?1:0,k),fe.visible=m[le]>1e-4,G.scan.value=-6.6+13.6*m[le],G.energy.value=mt.smoothstep(m[le],0,.17),fe.position.z=(le===c?-.16:.16)*Z}T.render(t,n)}return{enter:S,draw:y,move:v,select:A,reset:M}}var xu=Math.PI*2,qi=mt.smoothstep,Ho=11.6;function Ur(s,e,t,n,i,r){let o=new je(s,e);return o.position.set(t,n,i),r.add(o),o}var $v=`
  varying vec2 uv0;
  void main(){
    uv0=uv;
    gl_Position=vec4(position.xy,.999999,1.);
  }`,gu=`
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
`;function jv(s,e){let n=new Uint8Array(65536);for(let f=0;f<n.length;f++)n[f]=Math.random()*256;let i=new jn(n,256,256,os);i.wrapS=i.wrapT=Vt,i.magFilter=Nt,i.minFilter=Cn,i.generateMipmaps=!0,i.needsUpdate=!0;let r={resolution:{value:new ve},t:{value:0},sec:{value:0},field:{value:i},night:{value:e},aspect:{value:1}},o=new rt({uniforms:r,side:Jt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${gu}
    varying vec3 dir;
    uniform sampler2D night;uniform vec2 resolution;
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

    // Analytical planetary limb. A true sphere normal drives the geographic
    // lookup, cloud coverage, twilight band and the scattering at the horizon.
    vec3 highSky(vec2 p){
      float u=smoothstep(4.88,11.6,sec);
      float a=.06+.31*u;
      vec2 st=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      float radius=mix(8.6,1.52,smoothstep(5.,10.7,sec));
      vec2 circle=st+vec2(.14,radius-.24+u*.27);
      float h=length(circle)-radius;
      vec2 sunAt=vec2(.47*min(aspect,1.32)-.74*u,.34-.14*u);
      float sun=distance(st,sunAt);
      vec3 space=vec3(.002,.006,.019)+stars(st+vec2(.075*u,-.036*u))*.85;
      space+=vec3(.175,.315,.54)*exp(-abs(h)*6.)*(1.-u);
      float mist=mix(.1,.016,u);
      vec3 blue=vec3(.045,.35,.9);
      vec3 edgeGlow=(blue+vec3(1.,.41,.2)*exp(-sun*3.7))*exp(-abs(h)/mist);
      space+=vec3(.88,.53,.31)*exp(-sun*6.)+vec3(1.,.98,.87)*(1.-smoothstep(.022,.026,sun));
      space+=vec3(.62,.36,.12)*exp(-abs(st.y-sunAt.y)*95.-sun*3.8);
      vec3 color=space;
      if(h<0.){
        vec2 pos=circle/radius;
        float z=sqrt(max(0.,1.-dot(pos,pos)));
        vec3 normal=normalize(vec3(pos,z));
        vec2 uv=vec2(.275+normal.x*.145+u*.024,.803-asin(z)*.23);
        vec3 planet=texture2D(night,uv).rgb;
        float e=smoothstep(.21,.87,planet.r);
        float light=exp(-sun*2.);
        vec2 flow=uv*352.+vec2(.056*t,.025*t);
        float n=cloud(flow);
        float d=cloud(flow*2.6+2.9*n);
        float density=smoothstep(.442,.698,.62*n+.38*d);
        vec3 terrain=planet*.67+vec3(.008,.034,.094);
        terrain+=vec3(.21,.27,.34)*light;
        vec3 cumulus=mix(vec3(.052,.13,.24),vec3(1.,.73,.54),light);
        cumulus+=vec3(.11,.19,.21)*smoothstep(.4,.74,d);
        terrain=mix(terrain,cumulus,density);
        terrain+=vec3(.69,.39,.126)*e*(1.-density*.72);
        terrain+=vec3(.14,.3,.53)*pow(1.-z,4.);
        color=mix(space,terrain,smoothstep(0.,.006,-h));
      }
      color+=edgeGlow*.86+vec3(.38,.8,1.)*exp(-abs(h)*322.);
      return color;
    }
    void main(){
      vec2 p=(gl_FragCoord.xy/resolution-.5)*vec2(aspect,1.);
      vec3 color=sec<5.04?groundSky(normalize(dir)):highSky(p);
      gl_FragColor=vec4(color,1.);
    }`}),a=Ur(new Ht(2750,40,26),o,0,0,0,s);a.renderOrder=-2;let l=new rt({uniforms:r,vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",fragmentShader:`${gu} varying vec3 v;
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
    }`}),c=Ur(new It(15e3,15e3),l,0,-2.8,0,s);c.rotation.x=-Math.PI/2;let h=new rt({uniforms:r,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:$v,fragmentShader:`${gu} varying vec2 uv0;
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
      }`}),u=Ur(new It(2,2),h,0,0,0,s);return u.frustumCulled=!1,u.renderOrder=18,(f,d,g,x)=>{r.t.value=f,r.sec.value=g,r.aspect.value=d.aspect,x.getDrawingBufferSize(r.resolution.value),a.position.copy(d.position),c.visible=g<5.04,u.visible=g>3.73&&g<6.27}}function Qv(){let s=document.createElement("canvas");s.width=s.height=1024;let e=s.getContext("2d");e.translate(512,512),e.scale(8.65,8.65);for(let i=-10;i<10;i++)for(let r=-10;r<10;r++){let o=75+Math.random()*20;e.fillStyle="rgb("+o+","+(o+1)+","+(o+4)+")",e.fillRect(i*6,r*6,5.93,5.93)}for(let i=0;i<22e3;i++)e.fillStyle=i%2?"#ffffff13":"#08081224",e.fillRect(Math.random()*118-59,Math.random()*118-59,.14,.14);let t=(i,r,o,a=[])=>{e.setLineDash(a),e.beginPath(),e.arc(0,0,i,0,xu),e.lineWidth=r,e.strokeStyle=o,e.stroke()};t(49,6,"#191b23"),t(49,.22,"#c4b28f",[2,1]),t(45,.22,"#dad9de"),t(53,.22,"#dad9de"),t(58,1,"#1a1b22"),t(58,.8,"#c69c56",[2,2]),t(23,.28,"#d39a56"),t(22,.55,"#d39a56",[.5,.6]),t(10,5,"#17191f"),t(8,.18,"#d39a56");for(let[i,r,o]of[[-11,1,14],[0,0,15],[15,-12,7],[21,-12,7],[27,-12,7],[34,-12,7]]){let a=e.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"#0a0912"),a.addColorStop(1,"#08071200"),e.fillStyle=a,e.fillRect(i-o,r-o,2*o,2*o)}for(let i=0;i<18;i++){e.rotate(xu/18);let r=e.createRadialGradient(56,0,0,56,0,6);r.addColorStop(0,"#ffefd8"),r.addColorStop(.3,"#e48d50a0"),r.addColorStop(1,"#ff913600"),e.fillStyle=r,e.fillRect(50,-6,12,12)}let n=new hn(s);return n.anisotropy=8,n.colorSpace=yt,n}function e_(s){let e=new rt({vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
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
    }`});Ur(new It(2600,1400),e,0,-1.68,0,s).rotation.x=-Math.PI/2}function t_(s){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");for(let y=0;y<32;y++)for(let T=0;T<32;T++){let E=75+Math.random()*18;t.fillStyle="rgb("+E+","+(E+1)+","+(E+3)+")",t.fillRect(y*16,T*16,15.74,15.74)}for(let[y,T,E]of[[-37,-28,22],[-42,28,16],[-95,-34,24],[-95,25,22],[-90,39,16],[33,-11,13],[-8,2,18]]){let b=(y+128)*512/188,w=(T+69)*512/124,R=t.createRadialGradient(b,w,0,b,w,E*3.7);R.addColorStop(0,"#060812f3"),R.addColorStop(1,"#05060b00"),t.fillStyle=R,t.fillRect(0,0,512,512)}let n=new hn(e);n.colorSpace=yt,n.anisotropy=4;let i=new Dt({color:14867673,roughness:.84,map:n}),r=new Dt({color:8818846,metalness:.6,roughness:.42}),o=new Dt({color:2303276,metalness:.38,roughness:.76}),a=new Dt({color:13406803,metalness:.47,roughness:.65}),l=new tt({color:16759652}),c=new tt({color:13822975}),h=new tt({color:16727832}),u=new Tt(1,1,1,24),f=new Bt(1,1,1),d=new Ht(1,20,10),g=new Map,x=(y,T,E,b,w,R,U,q,j=0,W=0,B=0)=>{let ie=y.id+"-"+T.id;g.has(ie)||g.set(ie,{shape:y,m:T,matrices:[]});let z=new bt;z.rotation.set(j,W,B,"YXZ"),z.position.set(E,b,w),z.scale.set(R,U,q),z.updateMatrix(),g.get(ie).matrices.push(z.matrix)},m=(y,...T)=>x(f,y,...T),p=(y,T,E,b,w,R,U=0)=>x(u,y,T,E,b,w,R,w,0,0,U),M=[];function S(y,T,E,b,w=l){m(w,y,T,E,b*.46,b*.28,b*.38),M.push([y,T,E,b,w.color])}m(i,-34,-1.16,-7,188,2.28,124),m(i,-69,-.97,-80,112,1.73,47),m(o,-30,.011,-50,190,.046,9),m(o,-34,-1.71,55,189,3.78,1),m(o,-127,-1.71,-6,1,3.78,122),m(o,59,-1.71,-6,1,3.78,122);for(let y=0;y<44;y++){let T=-127+y*4.27;m(r,T,-1.3,55.48,.36,3.41,.58),m(a,T,.57,55,.1,1.19,.13),m(a,T+2.12,1.06,55,4.25,.11,.12),y%5===0&&S(T,1.3,55,.81)}for(let y=0;y<29;y++){let T=-62+y*4;m(r,59.68,-1.22,T,.88,3.45,.67),m(a,59,.62,T,.12,1.22,.12),m(a,59,1.16,T+2,.12,.09,4.02)}m(o,-89,.07,47,78,.12,7),m(o,-104,.06,13,9,.13,69);for(let y=0;y<18;y++)m(a,-124+y*4,.14,47,2,.043,.15);for(let y=0;y<9;y++){let T=-112+y*5.3;m(r,T,1.5,38,4.4,3,9.2),m(o,T,1.4,42.65,4.1,2.7,.18),m(r,T,3.45,38,3.8,.91,4.1),S(T,3.11,42.72,.93,y%3===0?l:c)}for(let y=0;y<42;y++)m(a,55-y*4,.057,-50,2,.043,.15);m(o,-57,.024,-1,8,.08,103);for(let y=0;y<15;y++)m(a,-57,.07,46-y*6,.15,.06,2.6);for(let[y,T,E]of[[-37,-23,1],[-48,-23,1],[-37,-36,.93],[-48,-36,.93],[-37,28,.75],[-45,28,.75]]){let b=24*E;p(i,y,1,T,5.1,2),p(r,y,b/2+1,T,4.13*E,b),x(d,r,y,b+1,T,4.12*E,1.85,4.12*E),p(o,y,b+3,T,.56,1.12);for(let w=0;w<7;w++)p(w===5?a:o,y,2+b*w/7,T,4.18*E,.19);p(r,y-1,b/2+1,T+4.32*E,.21,b),p(o,y+1,b/2+1,T+4.32*E,.11,b),m(r,y,b+.72,T+4.23*E,4,.14,2.24);for(let w=0;w<7;w++)m(r,y+1.9-w*.65,b+1.24,T+4.88*E,.075,.98,.075);m(r,y,b+1.7,T+4.88*E,4,.09,.09),S(y,b+1.76,T+4.94*E,.9,c)}for(let y of[-12,18]){for(let T=0;T<12;T++){let E=-7-T*6;m(o,E,1.96,y,.27,3.92,1.54),m(r,E,3.89,y,.55,.33,4.1),m(r,E,3.1,y+.89,.16,2.56,.15,.89),S(E,4.39,y+2.2,.6)}for(let T=0;T<5;T++)p(T===0?a:r,-40,4.39,y-1.69+T*.81,.26,72,Math.PI/2)}for(let[y,T]of[[-92,-24],[-103,-45],[-84,26],[-88,-74]]){m(i,y,2.83,T,23,5.8,13),m(o,y,5.7,T,24,.58,14);for(let E=0;E<4;E++)m(r,y+8-E*5,6.53,T,3,1.21,3),m(o,y+8-E*5,2.43,T+6.54,3,4.82,.06),S(y+8-E*5,4.88,T+6.74,1.1);for(let E=0;E<8;E++)m(r,y+11.65,2.83,T-6+E*1.6,.26,5.8,.13)}for(let[y,T,E]of[[-64,-42,46],[-68,29,27],[39,-38,36],[47,22,19],[-119,-71,35],[11,-54,27]]){let b=Math.ceil(E/4),w=2.68;for(let R of[-1,1]){for(let U of[-1,1])m(r,y+R*w/2,E/2,T+U*w/2,.16,E,.16);for(let U=0;U<b;U++){let q=E/b;m(o,y,q*U,T+R*w/2,w,.21,.18),m(r,y,q*(U+.5),T+R*w/2,.15,Math.hypot(w,q),.15,0,0,Math.atan(w/q)*(U%2?1:-1)),m(r,y+R*w/2,q*(U+.5),T,.15,Math.hypot(w,q),.15,Math.atan(w/q)*(U%2?1:-1))}}m(o,y,E,T,4,.64,4),p(r,y,E+2,T,.124,4),S(y,E+4,T,1.25,h);for(let R of[-1,0,1])S(y+R*.82,E-.14,T+2.04,1.48,c)}for(let y=0;y<118;y++){let T=y*xu/118,E=56*Math.sin(T),b=56*Math.cos(T);m(a,E,.6,b,.08,1.18,.08),m(o,E,1.18,b,3.02,.088,.088,0,T),y%4===0&&S(E,1.3,b,.95)}for(let y=0;y<32;y++)S(-119+5.3*y,.84,-56,1.15,y%3===0?c:l);for(let{shape:y,m:T,matrices:E}of g.values()){let b=new Pi(y,T,E.length);E.forEach((w,R)=>b.setMatrixAt(R,w)),s.add(b)}let v=new $e;v.setAttribute("position",new Ge(M.flatMap(y=>y.slice(0,3)),3)),v.setAttribute("color",new Ge(M.flatMap(y=>y[4].toArray()),3)),v.setAttribute("size",new Ge(M.map(y=>y[3]),1));let A=new rt({transparent:!0,depthWrite:!1,vertexColors:!0,blending:wt,vertexShader:`varying vec3 pigment;attribute float size;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      pigment=color;
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*4900./max(1.,-p.z),2.,120.);
    }`,fragmentShader:`varying vec3 pigment;void main(){
      vec2 p=gl_PointCoord-.5;
      float a=exp(-length(p)*9.)*.57+exp(-length(p*vec2(6.,83.)))*.34;
      gl_FragColor=vec4(pigment,a);
    }`});s.add(new Ft(v,A))}function lp(s,e){let t=new wn,n=new gt(52,1,.45,8100);t.environment=s,t.environmentIntensity=1.04;let i=jv(t,e),r=jd(),o=new qe;t.add(r,o);let a=new zt(16757352,5.7);a.position.set(4,4,-10);let l=new zt(10668031,1.84);l.position.set(-3,6,10),t.add(a,l,new ei(13229055,16749915,.65)),e_(o),t_(o);let c=new Dt({map:Qv(),roughness:.81,metalness:.1});Ur(new Ss(55.86,100),c,0,.083,0,o).rotation.x=-Math.PI/2;let h=new Dt({color:2433831,roughness:.8});Ur(new Tt(56.1,61,2.6,88),h,0,-1.26,0,o);let u=0,f=0,d=-1,g=new L,x=new Xe(16757352),m=new Xe(16772824);function p(M,S,v,A,y){let T=M.domElement.clientWidth/M.domElement.clientHeight,E=T<1.06,b=qi(1.17-T,0,.75),w=y??(d<0?-1:Math.min(Ho,(performance.now()-d)/1e3)),R=Math.max(0,w);u+=(f-u)*(A?1:1-Math.exp(-v*6)),n.aspect=T,n.fov=52,r.userData.lift(w),r.userData.animate(S),o.visible=w<5.04;let U=u+.28+Math.sin(S*.19)*.055,q=0;if(R<.76){let W=qi(R,0,.86),B=E?Math.max(0,770-M.domElement.clientHeight)*.23*(1-W):0,ie=E?282-102*W+B*2.55:185-44*W,z=E?106-44*W+B:66-13*W,F=E?0:Math.min(58,T*30)*(1-W),Z=U+R*.14;n.position.set(Math.sin(Z)*ie-F*.4,31-18*W,Math.cos(Z)*ie),g.set(-F,z,0),q=W*.41}else if(R<1.84){let W=(R-.76)/1.08,B=.134-W*.22,ie=52+W*18+b*14;n.position.set(Math.sin(B)*ie,11.3+W*9,Math.cos(B)*ie),g.copy(r.userData.target(12-13*W)),n.fov=51+W*12,q=.21}else if(R<5.04){let W=(R-1.84)/3.2,B=r.userData.target(0).y,ie=.23-.92*W,z=201-36*W+b*24;g.copy(r.userData.target(58)),n.position.set(g.x+z*Math.sin(ie),B-18-W*46,z*Math.cos(ie)),n.fov=50+W*5,q=.31*(1-W)}else{let W=qi(R,5.04,7.49),B=qi(R,7.88,9.45),ie=qi(R,9.28,Ho),z=-.73+.85*W+.27*B+.72*ie,F=58+4*W+36*B,Z=mt.clamp((R-9.28)/(Ho-9.28),0,1),te=66*.41*(Ho-9.28)*Z*Z*(1-Z),le=(191-14*W-92*B+-19*ie+te)*(1+b*(.15+.26*W+.37*B));g.copy(r.userData.target(F)),n.position.set(g.x+le*Math.sin(z),g.y+le*(.43-.65*W+.08*B-.35*ie),le*Math.cos(z)),n.fov=50-4*B+ie*4,q=.32*Math.exp(-Math.abs(R-7.76)*6)}g.x+=q*Math.sin(R*81),g.y+=q*Math.cos(R*65),n.lookAt(g),R>5.04&&n.rotateZ(-.13*qi(R,5.04,7.24)+.17*qi(R,8.1,10.24)-b*.28*qi(R,5.04,8.86)),n.updateProjectionMatrix();let j=qi(R,4.3,7.08);return a.color.copy(x).lerp(m,j),a.intensity=5.7+j*1.46,l.intensity=1.84+.76*j,i(S,n,R,M),M.render(t,n),w>=Ho}return{draw:p,enter(){d=-1,u=f=0},move(M){d<0&&(f+=M)},active:()=>d>=0,lift(){d<0&&(d=performance.now())}}}var hp=[[[-.17,2.99,0],[-.07,5.23,.03],[-.04,7.42,-.13],[.15,8.85,-.37],[.26,10.32,-.72],[1.39,.93,.72],[1.25,-4.81,4.6],[1.14,-11.87,6.84],[1.4,-11.33,8.75],[3.2,8.39,-.23],[3.57,3.86,-2.26],[3.99,.72,-3.35],[4.15,-.06,-3.34],[-2.11,1.4,.51],[-1.49,-5.17,-2.25],[-.86,-11.72,-4.99],[-.56,-12.97,-3.32],[-3.29,8.31,.47],[-4.6,3.3,1.09],[-4.04,1.15,3.62],[-4.34,.79,4.02]],[[-.14,2.95,0],[-.04,5.18,.03],[-.01,7.38,-.13],[.19,8.81,-.37],[.3,10.27,-.72],[1.4,.88,.73],[1.25,-4.87,4.58],[1.1,-11.99,6.63],[1.35,-11.49,8.55],[3.25,8.32,-.26],[3.6,3.83,-2.34],[4,.71,-3.52],[4.15,-.07,-3.53],[-2.09,1.36,.51],[-1.49,-5.13,-2.45],[-.89,-11.6,-5.39],[-.58,-12.92,-3.78],[-3.24,8.29,.49],[-4.54,3.28,1.15],[-3.98,1.15,3.7],[-4.29,.8,4.11]],[[-.12,2.91,0],[-.01,5.14,.02],[.03,7.34,-.15],[.22,8.77,-.39],[.33,10.23,-.74],[1.42,.83,.72],[1.27,-4.94,4.55],[1.06,-12.14,6.28],[1.32,-11.83,8.24],[3.28,8.25,-.28],[3.62,3.79,-2.43],[4.01,.69,-3.66],[4.16,-.09,-3.68],[-2.08,1.33,.51],[-1.49,-5.08,-2.61],[-.91,-11.48,-5.71],[-.62,-12.89,-4.17],[-3.2,8.27,.49],[-4.48,3.26,1.18],[-3.92,1.14,3.73],[-4.23,.8,4.15]],[[-.09,2.91,0],[.02,5.15,.02],[.08,7.34,-.15],[.27,8.77,-.41],[.39,10.23,-.76],[1.45,.84,.73],[1.31,-4.93,4.56],[1.07,-12.18,6.05],[1.35,-12.15,8.03],[3.34,8.25,-.29],[3.65,3.81,-2.5],[4.02,.72,-3.77],[4.16,-.06,-3.79],[-2.04,1.33,.51],[-1.49,-5.01,-2.77],[-.95,-11.32,-6.03],[-.67,-12.84,-4.58],[-3.15,8.29,.49],[-4.43,3.27,1.18],[-3.86,1.16,3.73],[-4.2,.81,4.12]],[[-.07,2.92,0],[.06,5.16,.02],[.14,7.35,-.15],[.34,8.78,-.4],[.47,10.24,-.76],[1.52,.89,.73],[1.4,-4.89,4.54],[1.11,-12.18,5.81],[1.41,-12.35,7.78],[3.4,8.24,-.3],[3.69,3.8,-2.51],[4.03,.72,-3.8],[4.17,-.06,-3.83],[-1.99,1.29,.5],[-1.47,-4.97,-2.92],[-.95,-11.21,-6.32],[-.71,-12.83,-4.99],[-3.08,8.31,.49],[-4.36,3.29,1.12],[-3.85,1.14,3.66],[-4.16,.79,4.07]],[[-.05,2.95,0],[.09,5.18,.03],[.19,7.38,-.14],[.4,8.8,-.4],[.53,10.26,-.75],[1.58,.95,.74],[1.49,-4.88,4.47],[1.16,-12.22,5.4],[1.44,-12.52,7.35],[3.45,8.26,-.32],[3.71,3.82,-2.52],[4.03,.73,-3.81],[4.17,-.05,-3.85],[-1.94,1.28,.52],[-1.44,-4.91,-3.03],[-.95,-11.08,-6.57],[-.79,-12.83,-5.4],[-3.02,8.35,.53],[-4.27,3.31,1.08],[-3.77,1.12,3.59],[-4.1,.77,3.99]],[[-.03,2.97,0],[.12,5.21,.04],[.25,7.4,-.13],[.45,8.82,-.41],[.58,10.28,-.77],[1.64,1.01,.74],[1.59,-4.84,4.46],[1.14,-12.2,5.05],[1.37,-12.59,7],[3.51,8.27,-.31],[3.75,3.8,-2.46],[4.06,.71,-3.73],[4.19,-.08,-3.75],[-1.88,1.28,.53],[-1.44,-5.18,-2.52],[-.94,-10.91,-6.73],[-.8,-12.78,-5.77],[-2.96,8.38,.52],[-4.18,3.33,.99],[-3.74,1.08,3.45],[-4.06,.72,3.85]],[[0,3,0],[.15,5.23,.04],[.28,7.42,-.13],[.51,8.84,-.4],[.64,10.3,-.76],[1.69,1.05,.73],[1.67,-4.83,4.39],[1.12,-12.21,4.68],[1.32,-12.65,6.62],[3.55,8.28,-.34],[3.77,3.79,-2.44],[4.09,.67,-3.64],[4.23,-.12,-3.65],[-1.83,1.29,.55],[-1.45,-5.33,-2.13],[-.92,-10.71,-6.79],[-.86,-12.7,-6.09],[-2.92,8.42,.54],[-4.08,3.35,.93],[-3.69,1.03,3.34],[-4.02,.67,3.72]],[[.05,3.04,0],[.19,5.28,.04],[.33,7.47,-.13],[.54,8.89,-.41],[.68,10.35,-.76],[1.77,1.12,.73],[1.73,-4.85,4.24],[1.11,-12.22,4.29],[1.3,-12.68,6.23],[3.6,8.33,-.32],[3.8,3.79,-2.34],[4.11,.65,-3.48],[4.24,-.14,-3.46],[-1.76,1.31,.57],[-1.46,-5.46,-1.7],[-.88,-10.45,-6.77],[-.88,-12.51,-6.32],[-2.88,8.47,.52],[-4,3.38,.83],[-3.64,1.01,3.19],[-3.98,.63,3.53]],[[.11,3.1,0],[.24,5.33,.04],[.38,7.52,-.12],[.6,8.95,-.39],[.75,10.4,-.74],[1.89,1.24,.73],[1.79,-4.86,4.02],[1.12,-12.23,3.9],[1.29,-12.68,5.84],[3.66,8.38,-.3],[3.86,3.8,-2.2],[4.19,.62,-3.24],[4.32,-.16,-3.2],[-1.64,1.32,.59],[-1.46,-5.6,-1.24],[-.8,-10.2,-6.65],[-.81,-12.3,-6.48],[-2.82,8.53,.52],[-3.89,3.43,.75],[-3.54,1,3.05],[-3.93,.61,3.34]],[[.15,3.18,0],[.27,5.42,.05],[.43,7.61,-.11],[.65,9.03,-.38],[.79,10.49,-.73],[1.98,1.37,.74],[1.81,-4.87,3.73],[1.11,-12.24,3.5],[1.29,-12.7,5.43],[3.71,8.47,-.28],[3.89,3.85,-2.12],[4.25,.65,-3.04],[4.39,-.13,-2.95],[-1.55,1.35,.57],[-1.48,-5.68,-.75],[-.73,-9.91,-6.44],[-.81,-12.02,-6.49],[-2.77,8.61,.52],[-3.79,3.5,.69],[-3.5,.98,2.91],[-3.87,.57,3.19]],[[.19,3.26,0],[.29,5.5,.06],[.46,7.69,-.09],[.67,9.11,-.39],[.81,10.57,-.73],[2.07,1.5,.75],[1.84,-4.88,3.42],[1.12,-12.25,3.13],[1.3,-12.7,5.07],[3.74,8.53,-.26],[3.93,3.87,-1.95],[4.32,.63,-2.74],[4.45,-.15,-2.61],[-1.46,1.38,.58],[-1.49,-5.72,-.26],[-.67,-9.61,-6.18],[-.89,-11.7,-6.36],[-2.74,8.71,.54],[-3.68,3.57,.64],[-3.43,.98,2.78],[-3.81,.57,3.05]],[[.23,3.34,0],[.33,5.58,.06],[.5,7.77,-.1],[.71,9.19,-.38],[.86,10.65,-.71],[2.14,1.62,.76],[1.86,-4.89,3.09],[1.12,-12.25,2.76],[1.3,-12.7,4.7],[3.77,8.63,-.23],[3.97,3.92,-1.78],[4.42,.65,-2.42],[4.55,-.11,-2.24],[-1.38,1.43,.57],[-1.51,-5.71,.2],[-.6,-9.37,-5.85],[-1.02,-11.43,-6.04],[-2.72,8.77,.48],[-3.61,3.63,.53],[-3.39,.97,2.59],[-3.76,.54,2.82]],[[.26,3.43,0],[.35,5.66,.05],[.5,7.85,-.11],[.71,9.28,-.37],[.87,10.74,-.68],[2.16,1.68,.75],[1.87,-4.92,2.81],[1.14,-12.28,2.38],[1.31,-12.72,4.33],[3.78,8.73,-.2],[3.98,3.95,-1.55],[4.44,.66,-2.04],[4.56,-.09,-1.81],[-1.37,1.53,.57],[-1.52,-5.62,.65],[-.5,-9.2,-5.44],[-1.01,-11.25,-5.55],[-2.72,8.84,.44],[-3.57,3.69,.46],[-3.4,.97,2.42],[-3.75,.51,2.65]],[[.3,3.51,0],[.37,5.75,.05],[.51,7.94,-.11],[.71,9.36,-.38],[.86,10.83,-.68],[2.19,1.75,.74],[1.87,-4.92,2.56],[1.14,-12.27,2.01],[1.32,-12.72,3.95],[3.78,8.82,-.19],[4,3.99,-1.35],[4.5,.69,-1.68],[4.61,-.05,-1.39],[-1.35,1.63,.58],[-1.51,-5.51,1.07],[-.41,-9.12,-4.98],[-.95,-11.16,-5],[-2.72,8.93,.4],[-3.53,3.77,.35],[-3.39,.97,2.22],[-3.74,.51,2.44]],[[.33,3.56,0],[.4,5.8,.05],[.52,7.99,-.12],[.72,9.42,-.37],[.87,10.89,-.66],[2.22,1.81,.73],[1.86,-4.93,2.28],[1.14,-12.27,1.65],[1.32,-12.71,3.59],[3.79,8.89,-.15],[4.01,4.03,-1.15],[4.52,.71,-1.28],[4.63,-0,-.94],[-1.31,1.68,.6],[-1.45,-5.41,1.5],[-.37,-9.1,-4.51],[-.94,-11.13,-4.41],[-2.72,8.97,.36],[-3.48,3.81,.22],[-3.38,.95,2],[-3.74,.48,2.18]],[[.35,3.6,0],[.43,5.84,.04],[.54,8.03,-.13],[.71,9.46,-.39],[.87,10.94,-.65],[2.24,1.84,.72],[1.84,-4.96,1.98],[1.13,-12.3,1.32],[1.32,-12.76,3.26],[3.8,8.96,-.14],[4.03,4.06,-.92],[4.5,.73,-.82],[4.59,.05,-.43],[-1.29,1.74,.62],[-1.41,-5.3,1.91],[-.35,-9.13,-4.01],[-.94,-11.14,-3.74],[-2.72,8.98,.3],[-3.46,3.82,.08],[-3.39,.91,1.76],[-3.74,.42,1.93]],[[.39,3.64,0],[.45,5.88,.02],[.56,8.07,-.17],[.72,9.5,-.42],[.87,10.98,-.66],[2.3,1.89,.7],[1.83,-4.96,1.64],[1.11,-12.29,.93],[1.31,-12.75,2.87],[3.82,9,-.15],[4.08,4.07,-.74],[4.51,.76,-.39],[4.58,.1,.05],[-1.24,1.76,.64],[-1.37,-5.2,2.27],[-.34,-9.24,-3.52],[-.97,-11.2,-3.06],[-2.7,9,.24],[-3.44,3.85,-.08],[-3.39,.89,1.53],[-3.74,.4,1.68]],[[.42,3.65,0],[.47,5.89,.01],[.56,8.08,-.19],[.72,9.51,-.43],[.86,11,-.66],[2.33,1.89,.67],[1.82,-4.98,1.4],[1.1,-12.3,.57],[1.31,-12.75,2.51],[3.82,9.02,-.16],[4.1,4.08,-.53],[4.49,.8,.08],[4.55,.21,.62],[-1.21,1.78,.67],[-1.31,-5.1,2.64],[-.34,-9.41,-2.95],[-.96,-11.31,-2.25],[-2.7,9,.2],[-3.43,3.85,-.24],[-3.39,.85,1.29],[-3.75,.36,1.4]],[[.43,3.62,0],[.49,5.86,.01],[.58,8.05,-.19],[.72,9.49,-.43],[.86,10.97,-.64],[2.34,1.86,.63],[1.83,-5.02,1.23],[1.1,-12.32,.23],[1.32,-12.79,2.17],[3.83,9.01,-.12],[4.14,4.06,-.24],[4.49,.82,.59],[4.53,.28,1.17],[-1.19,1.76,.7],[-1.25,-5.02,3],[-.34,-9.66,-2.34],[-.91,-11.45,-1.38],[-2.7,8.96,.16],[-3.42,3.82,-.38],[-3.41,.79,1.08],[-3.79,.31,1.2]],[[.45,3.59,0],[.51,5.83,0],[.59,8.02,-.21],[.76,9.45,-.43],[.92,10.94,-.64],[2.38,1.83,.61],[1.86,-5.05,1.14],[1.1,-12.32,-.1],[1.32,-12.8,1.83],[3.83,9,-.13],[4.21,4.05,-.04],[4.46,.88,1.05],[4.52,.35,1.64],[-1.16,1.72,.73],[-1.2,-4.95,3.32],[-.34,-9.93,-1.71],[-.86,-11.62,-.55],[-2.69,8.9,.15],[-3.42,3.78,-.51],[-3.4,.71,.89],[-3.78,.24,1.01]],[[.45,3.54,0],[.52,5.78,0],[.61,7.97,-.2],[.73,9.4,-.45],[.85,10.89,-.65],[2.39,1.78,.59],[1.87,-5.11,1.02],[1.1,-12.33,-.44],[1.31,-12.82,1.48],[3.84,8.95,-.1],[4.26,4.01,.19],[4.44,.94,1.53],[4.45,.43,2.14],[-1.14,1.68,.76],[-1.13,-4.89,3.61],[-.35,-10.24,-1.04],[-.83,-11.81,.28],[-2.68,8.85,.12],[-3.41,3.74,-.66],[-3.4,.65,.66],[-3.78,.18,.79]],[[.46,3.48,0],[.53,5.72,.02],[.63,7.91,-.19],[.74,9.34,-.44],[.86,10.84,-.63],[2.42,1.74,.57],[1.91,-5.15,.91],[1.09,-12.32,-.77],[1.32,-12.81,1.15],[3.86,8.92,-.06],[4.32,4,.44],[4.43,1.04,2.02],[4.38,.58,2.66],[-1.11,1.61,.78],[-1.08,-4.85,3.87],[-.37,-10.57,-.32],[-.81,-12,1.18],[-2.67,8.77,.1],[-3.42,3.69,-.83],[-3.41,.57,.44],[-3.79,.09,.55]],[[.46,3.41,0],[.53,5.65,0],[.62,7.84,-.2],[.75,9.27,-.45],[.86,10.77,-.62],[2.43,1.68,.54],[1.91,-5.22,.75],[1.07,-12.34,-1.11],[1.32,-12.83,.81],[3.86,8.84,-.07],[4.39,3.95,.64],[4.4,1.12,2.44],[4.32,.7,3.12],[-1.09,1.53,.81],[-1,-4.84,4.07],[-.38,-10.92,.41],[-.81,-12.17,2.05],[-2.67,8.71,.11],[-3.41,3.65,-.95],[-3.41,.51,.26],[-3.77,.02,.36]],[[.46,3.35,0],[.54,5.59,.01],[.65,7.78,-.19],[.77,9.22,-.43],[.88,10.71,-.61],[2.46,1.64,.51],[1.92,-5.26,.52],[1.07,-12.34,-1.46],[1.31,-12.83,.46],[3.87,8.8,-.05],[4.46,3.95,.85],[4.38,1.21,2.79],[4.28,.89,3.51],[-1.06,1.46,.83],[-.91,-4.84,4.23],[-.43,-11.26,1.16],[-.76,-12.29,2.97],[-2.65,8.63,.1],[-3.4,3.61,-1.1],[-3.4,.45,.07],[-3.77,-.05,.13]],[[.45,3.33,0],[.54,5.57,.01],[.64,7.76,-.19],[.77,9.2,-.43],[.89,10.69,-.6],[2.46,1.62,.49],[1.91,-5.27,.2],[1.07,-12.35,-1.82],[1.3,-12.87,.1],[3.87,8.79,-.03],[4.49,3.99,1.07],[4.33,1.4,3.21],[4.21,1.12,3.94],[-1.06,1.43,.82],[-.83,-4.8,4.33],[-.52,-11.51,1.93],[-.78,-12.33,3.86],[-2.66,8.6,.09],[-3.39,3.61,-1.25],[-3.42,.43,-.15],[-3.79,-.07,-.1]],[[.46,3.29,0],[.54,5.52,.01],[.65,7.71,-.19],[.78,9.15,-.42],[.88,10.65,-.6],[2.48,1.59,.47],[1.88,-5.27,-.2],[1.05,-12.36,-2.19],[1.29,-12.88,-.28],[3.88,8.73,-.02],[4.56,3.99,1.28],[4.31,1.56,3.59],[4.16,1.32,4.34],[-1.03,1.37,.84],[-.74,-4.82,4.41],[-.57,-11.76,2.77],[-.78,-12.33,4.79],[-2.65,8.56,.09],[-3.36,3.6,-1.36],[-3.4,.39,-.35],[-3.77,-.11,-.33]],[[.45,3.23,0],[.54,5.47,0],[.66,7.66,-.2],[.78,9.1,-.42],[.88,10.6,-.59],[2.49,1.55,.44],[1.86,-5.26,-.62],[1.06,-12.36,-2.56],[1.29,-12.89,-.64],[3.88,8.68,0],[4.58,3.99,1.48],[4.27,1.7,3.91],[4.1,1.51,4.67],[-1.02,1.3,.84],[-.65,-4.86,4.45],[-.63,-11.94,3.58],[-.75,-12.26,5.66],[-2.64,8.51,.06],[-3.34,3.57,-1.48],[-3.42,.34,-.54],[-3.78,-.16,-.54]],[[.45,3.19,0],[.54,5.42,-.01],[.65,7.61,-.21],[.78,9.05,-.44],[.88,10.55,-.61],[2.49,1.51,.43],[1.79,-5.19,-1.2],[1.05,-12.35,-2.94],[1.28,-12.89,-1.03],[3.87,8.64,-.01],[4.6,4,1.62],[4.21,1.86,4.18],[4.03,1.72,4.95],[-1.01,1.25,.83],[-.59,-4.89,4.49],[-.65,-12.01,4.32],[-.69,-12.08,6.43],[-2.65,8.45,.04],[-3.31,3.54,-1.59],[-3.42,.28,-.77],[-3.78,-.23,-.79]],[[.44,3.15,0],[.52,5.38,-.02],[.64,7.57,-.23],[.76,9.01,-.45],[.86,10.51,-.62],[2.49,1.47,.42],[1.8,-5.18,-1.38],[1.05,-12.29,-3.31],[1.29,-12.85,-1.4],[3.86,8.58,-.02],[4.6,4,1.74],[4.16,1.99,4.39],[3.97,1.9,5.16],[-1.01,1.2,.83],[-.47,-4.87,4.59],[-.64,-11.98,5.01],[-.62,-11.82,7.12],[-2.67,8.42,.03],[-3.27,3.53,-1.69],[-3.43,.25,-.95],[-3.78,-.25,-.95]],[[.43,3.11,0],[.52,5.35,-.03],[.64,7.54,-.25],[.76,8.98,-.47],[.86,10.47,-.64],[2.48,1.44,.4],[1.79,-5.16,-1.59],[1.05,-12.21,-3.73],[1.29,-12.8,-1.83],[3.85,8.57,-.01],[4.58,4.03,1.87],[4.1,2.15,4.61],[3.91,2.11,5.39],[-1.02,1.16,.82],[-.42,-4.8,4.73],[-.62,-11.88,5.58],[-.52,-11.52,7.66],[-2.67,8.37,-.03],[-3.25,3.5,-1.83],[-3.41,.2,-1.19],[-3.79,-.29,-1.22]],[[.42,3.06,0],[.5,5.3,-.04],[.62,7.48,-.27],[.75,8.92,-.5],[.85,10.42,-.67],[2.51,1.41,.4],[1.8,-5.12,-1.78],[1.05,-12.11,-4.1],[1.29,-12.74,-2.22],[3.84,8.5,-.03],[4.57,4,1.95],[4.05,2.24,4.76],[3.86,2.24,5.54],[-.99,1.08,.82],[-.41,-4.76,4.92],[-.59,-11.79,6.07],[-.38,-11.32,8.12],[-2.68,8.33,-.03],[-3.23,3.49,-1.93],[-3.37,.18,-1.36],[-3.76,-.3,-1.41]],[[.41,3.01,0],[.49,5.24,-.05],[.61,7.43,-.28],[.73,8.87,-.52],[.83,10.36,-.69],[2.49,1.35,.39],[1.8,-5.12,-1.98],[1.06,-12.04,-4.5],[1.29,-12.72,-2.64],[3.83,8.46,-.01],[4.56,3.99,2.04],[4.02,2.33,4.91],[3.85,2.36,5.68],[-1.01,1.04,.82],[-.41,-4.74,5],[-.55,-11.76,6.25],[-.29,-11.24,8.28],[-2.7,8.26,-.08],[-3.23,3.47,-2.07],[-3.38,.14,-1.57],[-3.77,-.34,-1.63]],[[.4,2.95,0],[.48,5.19,-.04],[.6,7.38,-.28],[.72,8.82,-.51],[.82,10.31,-.68],[2.49,1.33,.4],[1.81,-5.08,-2.15],[1.08,-11.92,-4.87],[1.3,-12.67,-3.03],[3.81,8.41,0],[4.54,3.97,2.09],[3.95,2.41,5.01],[3.79,2.46,5.79],[-1,.96,.8],[-.41,-4.8,5.01],[-.54,-11.82,6.23],[-.28,-11.33,8.27],[-2.71,8.2,-.1],[-3.17,3.4,-2.09],[-3.43,.06,-1.73],[-3.8,-.43,-1.84]],[[.38,2.9,0],[.46,5.13,-.06],[.6,7.32,-.3],[.71,8.75,-.55],[.81,10.25,-.73],[2.49,1.3,.43],[1.82,-5.01,-2.33],[1.1,-11.76,-5.29],[1.3,-12.59,-3.48],[3.8,8.37,.02],[4.5,3.91,2.1],[3.9,2.43,5.05],[3.76,2.5,5.84],[-1,.89,.82],[-.41,-4.94,4.92],[-.53,-11.99,6],[-.28,-11.6,8.06],[-2.72,8.13,-.18],[-3.12,3.31,-2.15],[-3.43,-.03,-1.93],[-3.79,-.53,-2.04]],[[.31,2.85,0],[.41,5.09,-.02],[.54,7.27,-.25],[.66,8.71,-.51],[.76,10.2,-.7],[2.38,1.2,.44],[1.8,-5.04,-2.49],[1.17,-11.72,-5.63],[1.33,-12.65,-3.86],[3.74,8.34,.09],[4.45,3.87,2.14],[3.83,2.45,5.12],[3.7,2.54,5.9],[-1.13,.87,.78],[-.52,-5.01,4.81],[-.46,-12.08,5.72],[-.25,-11.87,7.81],[-2.78,8.07,-.14],[-3.12,3.24,-2.08],[-3.47,-.11,-1.97],[-3.84,-.59,-2.08]],[[.29,2.79,0],[.38,5.03,-.04],[.51,7.21,-.27],[.61,8.65,-.54],[.71,10.14,-.73],[2.35,1.15,.47],[1.79,-5,-2.67],[1.18,-11.57,-6.03],[1.34,-12.6,-4.33],[3.71,8.27,.1],[4.41,3.78,2.1],[3.78,2.4,5.09],[3.65,2.52,5.87],[-1.16,.82,.78],[-.6,-5.08,4.79],[-.41,-12.17,5.48],[-.25,-12.25,7.59],[-2.81,8.02,-.19],[-3.07,3.16,-2.08],[-3.44,-.18,-2.1],[-3.84,-.65,-2.18]],[[.25,2.8,0],[.34,5.03,-.06],[.45,7.22,-.3],[.56,8.65,-.57],[.66,10.14,-.77],[2.29,1.13,.49],[1.75,-4.92,-2.83],[1.17,-11.39,-6.38],[1.35,-12.55,-4.76],[3.65,8.28,.07],[4.36,3.77,2.03],[3.72,2.41,5.03],[3.59,2.53,5.81],[-1.22,.85,.79],[-.66,-5.05,4.81],[-.46,-12.17,5.23],[-.27,-12.45,7.32],[-2.87,8.02,-.22],[-3.07,3.13,-2.04],[-3.48,-.21,-2.16],[-3.88,-.66,-2.3]],[[.21,2.8,0],[.31,5.03,-.06],[.41,7.22,-.3],[.5,8.65,-.59],[.6,10.14,-.79],[2.22,1.09,.51],[1.71,-4.88,-2.97],[1.18,-11.26,-6.68],[1.39,-12.58,-5.2],[3.6,8.3,.12],[4.31,3.74,1.97],[3.65,2.37,4.97],[3.54,2.5,5.74],[-1.31,.88,.8],[-.75,-5.06,4.74],[-.48,-12.19,4.84],[-.27,-12.64,6.89],[-2.91,8,-.28],[-3.1,3.08,-2.01],[-3.53,-.25,-2.22],[-3.92,-.69,-2.41]],[[.17,2.8,0],[.27,5.03,-.07],[.37,7.22,-.32],[.46,8.65,-.61],[.55,10.14,-.81],[2.15,1.07,.53],[1.67,-4.81,-3.09],[1.16,-11.1,-6.97],[1.45,-12.62,-5.7],[3.55,8.31,.12],[4.28,3.72,1.87],[3.61,2.29,4.83],[3.49,2.41,5.61],[-1.37,.91,.8],[-.82,-5.07,4.69],[-.45,-12.18,4.47],[-.21,-12.74,6.5],[-2.96,7.99,-.34],[-3.12,3.04,-1.99],[-3.63,-.28,-2.28],[-4,-.75,-2.44]],[[.12,2.82,0],[.23,5.06,-.07],[.33,7.24,-.33],[.43,8.67,-.61],[.52,10.16,-.82],[2.09,1.09,.55],[1.75,-5.03,-2.68],[1.09,-10.88,-7.17],[1.44,-12.57,-6.16],[3.51,8.34,.12],[4.25,3.7,1.73],[3.57,2.22,4.67],[3.46,2.31,5.45],[-1.43,.95,.8],[-.87,-5.07,4.63],[-.42,-12.17,4.06],[-.15,-12.8,6.06],[-3,8.01,-.36],[-3.13,3.03,-1.94],[-3.65,-.28,-2.24],[-4.04,-.72,-2.43]],[[.09,2.86,0],[.2,5.1,-.07],[.29,7.28,-.34],[.38,8.71,-.63],[.47,10.2,-.85],[2.05,1.11,.55],[1.9,-5.28,-2.11],[1.05,-10.54,-7.25],[1.38,-12.35,-6.46],[3.47,8.38,.1],[4.19,3.69,1.58],[3.54,2.11,4.46],[3.42,2.18,5.25],[-1.48,1.01,.82],[-.92,-5.12,4.48],[-.4,-12.17,3.61],[-.11,-12.82,5.6],[-3.04,8.05,-.36],[-3.19,3.06,-1.87],[-3.71,-.25,-2.19],[-4.12,-.66,-2.4]],[[.03,2.93,0],[.15,5.16,-.07],[.24,7.35,-.33],[.33,8.78,-.62],[.4,10.27,-.85],[1.94,1.12,.53],[2.02,-5.47,-1.59],[1.02,-10.27,-7.14],[1.47,-12.16,-6.67],[3.42,8.44,.1],[4.15,3.72,1.48],[3.52,2.03,4.31],[3.39,2.08,5.1],[-1.59,1.12,.84],[-.99,-5.14,4.25],[-.39,-12.16,3.17],[-.08,-12.82,5.15],[-3.09,8.13,-.35],[-3.21,3.11,-1.76],[-3.75,-.2,-2.06],[-4.16,-.62,-2.27]],[[-.01,2.99,0],[.12,5.23,-.07],[.19,7.42,-.32],[.28,8.84,-.62],[.36,10.34,-.84],[1.85,1.13,.51],[2.11,-5.6,-1.07],[.98,-9.98,-6.94],[1.45,-11.9,-6.65],[3.37,8.51,.07],[4.07,3.76,1.34],[3.46,1.95,4.1],[3.32,1.96,4.88],[-1.67,1.24,.84],[-1.05,-5.17,3.96],[-.39,-12.17,2.76],[-.07,-12.84,4.74],[-3.14,8.19,-.31],[-3.29,3.16,-1.69],[-3.83,-.16,-1.92],[-4.24,-.58,-2.11]],[[-.05,3.06,0],[.09,5.29,-.06],[.15,7.48,-.31],[.26,8.91,-.58],[.32,10.4,-.8],[1.77,1.16,.52],[2.19,-5.67,-.57],[.93,-9.71,-6.64],[1.5,-11.62,-6.43],[3.34,8.58,.05],[4.01,3.8,1.2],[3.43,1.83,3.86],[3.3,1.81,4.65],[-1.75,1.34,.86],[-1.09,-5.21,3.67],[-.4,-12.18,2.37],[-.07,-12.86,4.34],[-3.18,8.25,-.26],[-3.35,3.2,-1.59],[-3.9,-.12,-1.75],[-4.28,-.58,-1.9]],[[-.06,3.14,0],[.08,5.38,-.05],[.13,7.57,-.3],[.23,9,-.59],[.3,10.49,-.81],[1.73,1.22,.51],[2.26,-5.66,-.09],[.88,-9.48,-6.28],[1.52,-11.36,-6.06],[3.32,8.67,.01],[3.97,3.86,1.05],[3.44,1.74,3.6],[3.3,1.66,4.38],[-1.78,1.46,.88],[-1.12,-5.22,3.37],[-.41,-12.17,1.96],[-.08,-12.85,3.93],[-3.2,8.33,-.21],[-3.41,3.28,-1.49],[-3.96,-.04,-1.59],[-4.35,-.49,-1.75]],[[-.09,3.22,0],[.06,5.46,-.06],[.13,7.65,-.31],[.21,9.08,-.58],[.27,10.57,-.81],[1.71,1.3,.51],[2.29,-5.6,.41],[.86,-9.35,-5.81],[1.57,-11.2,-5.56],[3.32,8.74,-.03],[3.93,3.9,.91],[3.47,1.63,3.34],[3.32,1.48,4.11],[-1.8,1.53,.88],[-1.12,-5.24,3.08],[-.42,-12.18,1.58],[-.08,-12.86,3.55],[-3.2,8.42,-.16],[-3.42,3.34,-1.35],[-3.96,.02,-1.35],[-4.36,-.43,-1.49]],[[-.1,3.29,0],[.05,5.53,-.06],[.12,7.71,-.3],[.22,9.15,-.57],[.28,10.64,-.8],[1.72,1.39,.51],[2.3,-5.5,.86],[.84,-9.28,-5.34],[1.64,-11.06,-4.92],[3.32,8.81,-.09],[3.89,3.95,.77],[3.5,1.51,3.04],[3.35,1.29,3.79],[-1.8,1.57,.86],[-1.14,-5.28,2.79],[-.43,-12.2,1.21],[-.08,-12.89,3.18],[-3.2,8.49,-.09],[-3.45,3.4,-1.23],[-3.97,.08,-1.08],[-4.34,-.38,-1.27]],[[-.13,3.36,0],[.04,5.59,-.04],[.11,7.78,-.28],[.21,9.21,-.55],[.26,10.71,-.77],[1.68,1.45,.52],[2.3,-5.4,1.31],[.88,-9.34,-4.8],[1.66,-11.12,-4.34],[3.31,8.88,-.12],[3.83,3.99,.59],[3.53,1.4,2.7],[3.39,1.12,3.44],[-1.84,1.65,.85],[-1.14,-5.28,2.53],[-.41,-12.17,.86],[-.07,-12.87,2.82],[-3.21,8.55,-.03],[-3.52,3.45,-1.1],[-4.01,.14,-.82],[-4.42,-.31,-.94]],[[-.12,3.43,0],[.03,5.66,-.06],[.11,7.85,-.32],[.21,9.28,-.61],[.27,10.77,-.82],[1.72,1.55,.55],[2.27,-5.26,1.66],[.86,-9.35,-4.36],[1.63,-11.08,-3.72],[3.31,8.93,-.23],[3.82,4.03,.35],[3.6,1.31,2.31],[3.46,.96,3.01],[-1.81,1.69,.84],[-1.14,-5.3,2.21],[-.42,-12.17,.43],[-.08,-12.89,2.38],[-3.21,8.63,-.01],[-3.56,3.51,-.92],[-4.02,.2,-.51],[-4.44,-.26,-.58]],[[-.16,3.44,0],[0,5.68,-.04],[.07,7.86,-.28],[.18,9.29,-.57],[.24,10.79,-.78],[1.64,1.53,.56],[2.26,-5.19,2.14],[.9,-9.58,-3.67],[1.66,-11.24,-2.86],[3.28,8.93,-.22],[3.76,4.01,.21],[3.61,1.18,2.02],[3.49,.77,2.69],[-1.89,1.73,.81],[-1.13,-5.28,2],[-.39,-12.13,.15],[-.06,-12.86,2.1],[-3.23,8.67,.08],[-3.63,3.53,-.74],[-4.06,.24,-.19],[-4.49,-.21,-.21]],[[-.15,3.46,0],[-.01,5.69,-.04],[.07,7.88,-.28],[.18,9.31,-.57],[.24,10.8,-.79],[1.66,1.56,.57],[2.22,-5.06,2.55],[.93,-9.76,-3.03],[1.67,-11.36,-2.08],[3.29,8.93,-.25],[3.77,3.99,.04],[3.7,1.06,1.68],[3.59,.59,2.31],[-1.87,1.73,.78],[-1.13,-5.33,1.73],[-.37,-12.13,-.25],[-.06,-12.88,1.7],[-3.23,8.7,.11],[-3.68,3.55,-.55],[-4.09,.28,.15],[-4.5,-.19,.15]],[[-.16,3.42,0],[-.02,5.65,-.03],[.05,7.84,-.25],[.17,9.27,-.53],[.24,10.76,-.75],[1.63,1.5,.58],[2.17,-4.99,2.93],[.91,-10.04,-2.34],[1.65,-11.55,-1.26],[3.27,8.88,-.26],[3.75,3.93,-.15],[3.75,.92,1.33],[3.66,.4,1.93],[-1.9,1.7,.75],[-1.13,-5.37,1.54],[-.33,-12.14,-.57],[-.04,-12.89,1.38],[-3.24,8.68,.18],[-3.76,3.51,-.37],[-4.11,.28,.5],[-4.53,-.18,.51]],[[-.14,3.4,0],[-.02,5.63,-.01],[.05,7.82,-.24],[.16,9.25,-.53],[.24,10.74,-.75],[1.62,1.47,.6],[2.12,-4.89,3.29],[.94,-10.32,-1.6],[1.67,-11.75,-.4],[3.27,8.86,-.25],[3.74,3.91,-.3],[3.82,.81,.99],[3.73,.22,1.51],[-1.91,1.68,.73],[-1.14,-5.4,1.35],[-.29,-12.12,-.89],[-.04,-12.87,1.07],[-3.24,8.66,.2],[-3.84,3.49,-.23],[-4.12,.3,.79],[-4.53,-.15,.91]],[[-.14,3.37,0],[-.02,5.6,0],[.03,7.79,-.21],[.16,9.22,-.5],[.24,10.71,-.72],[1.6,1.42,.62],[2.06,-4.81,3.59],[.96,-10.65,-.83],[1.7,-11.9,.55],[3.26,8.82,-.26],[3.73,3.88,-.52],[3.88,.71,.57],[3.81,.09,1.07],[-1.93,1.67,.71],[-1.14,-5.43,1.15],[-.26,-12.09,-1.22],[-.01,-12.84,.74],[-3.25,8.64,.25],[-3.94,3.48,-.11],[-4.14,.36,1.13],[-4.54,-.09,1.26]],[[-.11,3.37,0],[0,5.6,0],[.04,7.79,-.21],[.17,9.22,-.5],[.26,10.71,-.73],[1.62,1.42,.64],[2,-4.73,3.8],[.98,-10.94,-.1],[1.7,-12.05,1.41],[3.27,8.82,-.26],[3.74,3.89,-.71],[3.95,.66,.17],[3.89,.03,.65],[-1.91,1.66,.68],[-1.16,-5.45,.87],[-.26,-12.07,-1.61],[-.02,-12.88,.32],[-3.23,8.64,.26],[-4.01,3.48,.02],[-4.12,.43,1.44],[-4.52,-.02,1.58]],[[-.11,3.35,0],[0,5.59,.01],[.04,7.78,-.19],[.17,9.21,-.46],[.25,10.7,-.69],[1.58,1.38,.66],[1.92,-4.66,4.03],[1.03,-11.27,.8],[1.74,-12.16,2.44],[3.26,8.8,-.23],[3.71,3.9,-.87],[3.99,.62,-.2],[3.95,-.03,.26],[-1.95,1.67,.64],[-1.15,-5.44,.58],[-.23,-12.04,-1.94],[-.01,-12.87,-.01],[-3.24,8.62,.29],[-4.1,3.48,.15],[-4.14,.51,1.75],[-4.53,.07,1.92]],[[-.12,3.35,0],[-.01,5.59,.03],[.03,7.78,-.16],[.16,9.21,-.43],[.25,10.7,-.66],[1.56,1.37,.68],[1.84,-4.57,4.22],[1.11,-11.52,1.75],[1.79,-12.22,3.49],[3.26,8.81,-.19],[3.7,3.93,-1.03],[4.02,.62,-.55],[4.01,-.05,-.12],[-1.97,1.69,.62],[-1.14,-5.41,.27],[-.22,-12,-2.28],[-.01,-12.86,-.36],[-3.25,8.63,.32],[-4.16,3.49,.31],[-4.12,.62,2.08],[-4.53,.19,2.26]],[[-.09,3.33,0],[.01,5.56,.03],[.04,7.76,-.15],[.18,9.19,-.4],[.28,10.68,-.63],[1.57,1.33,.69],[1.77,-4.58,4.29],[1.15,-11.77,2.63],[1.81,-12.25,4.46],[3.27,8.78,-.18],[3.69,3.94,-1.22],[4.07,.61,-.95],[4.08,-.07,-.53],[-1.95,1.67,.59],[-1.16,-5.42,-.03],[-.23,-11.99,-2.64],[-.01,-12.89,-.75],[-3.24,8.6,.34],[-4.22,3.48,.45],[-4.1,.7,2.35],[-4.47,.26,2.58]],[[-.07,3.29,0],[.02,5.52,.03],[.05,7.72,-.14],[.19,9.15,-.4],[.29,10.64,-.63],[1.57,1.29,.7],[1.68,-4.62,4.32],[1.2,-11.96,3.53],[1.83,-12.23,5.41],[3.28,8.73,-.16],[3.69,3.93,-1.36],[4.13,.6,-1.29],[4.16,-.11,-.93],[-1.95,1.62,.55],[-1.16,-5.44,-.31],[-.23,-11.98,-2.98],[-.01,-12.91,-1.1],[-3.22,8.56,.35],[-4.26,3.45,.61],[-4.08,.77,2.63],[-4.45,.34,2.88]],[[-.06,3.25,0],[.03,5.49,.04],[.06,7.69,-.14],[.2,9.12,-.39],[.3,10.61,-.62],[1.57,1.24,.71],[1.61,-4.65,4.35],[1.26,-12.05,4.45],[1.84,-12.09,6.36],[3.29,8.69,-.16],[3.69,3.92,-1.51],[4.17,.6,-1.63],[4.22,-.14,-1.33],[-1.95,1.6,.52],[-1.17,-5.42,-.61],[-.23,-11.94,-3.33],[-.03,-12.9,-1.47],[-3.21,8.54,.37],[-4.29,3.45,.74],[-4.05,.87,2.88],[-4.42,.45,3.16]],[[-.02,3.21,0],[.06,5.45,.04],[.08,7.64,-.13],[.22,9.08,-.37],[.33,10.56,-.6],[1.56,1.18,.74],[1.5,-4.72,4.38],[1.32,-12.06,5.3],[1.8,-11.89,7.23],[3.31,8.65,-.12],[3.7,3.93,-1.63],[4.21,.63,-1.97],[4.28,-.11,-1.7],[-1.94,1.58,.48],[-1.18,-5.4,-.92],[-.25,-11.9,-3.69],[-.04,-12.92,-1.85],[-3.2,8.49,.35],[-4.31,3.41,.83],[-4.02,.94,3.09],[-4.38,.53,3.39]],[[0,3.16,0],[.08,5.4,.04],[.1,7.59,-.12],[.25,9.03,-.38],[.36,10.51,-.61],[1.58,1.13,.76],[1.41,-4.75,4.41],[1.37,-11.98,6],[1.74,-11.6,7.93],[3.34,8.6,-.12],[3.7,3.92,-1.76],[4.21,.66,-2.37],[4.3,-.08,-2.1],[-1.92,1.52,.46],[-1.16,-5.38,-1.27],[-.28,-11.88,-4.05],[-.07,-12.95,-2.24],[-3.17,8.45,.36],[-4.32,3.38,.9],[-3.96,1.03,3.27],[-4.34,.64,3.57]],[[.03,3.13,0],[.1,5.37,.04],[.12,7.56,-.13],[.27,9,-.39],[.38,10.48,-.62],[1.59,1.09,.76],[1.43,-4.72,4.53],[1.39,-11.84,6.56],[1.63,-11.35,8.48],[3.36,8.56,-.13],[3.71,3.92,-1.87],[4.28,.68,-2.57],[4.36,-.09,-2.39],[-1.91,1.5,.43],[-1.15,-5.28,-1.73],[-.33,-11.82,-4.43],[-.12,-12.95,-2.66],[-3.15,8.43,.37],[-4.33,3.38,1.02],[-3.95,1.1,3.46],[-4.29,.72,3.81]],[[.04,3.1,0],[.13,5.34,.03],[.15,7.54,-.14],[.29,8.97,-.39],[.41,10.46,-.62],[1.6,1.07,.8],[1.41,-4.69,4.64],[1.35,-11.76,6.85],[1.57,-11.16,8.75],[3.39,8.53,-.13],[3.72,3.92,-1.95],[4.24,.7,-2.77],[4.32,-.08,-2.63],[-1.89,1.47,.41],[-1.12,-5.14,-2.21],[-.35,-11.73,-4.82],[-.15,-12.92,-3.09],[-3.12,8.4,.35],[-4.32,3.37,1.09],[-3.9,1.17,3.6],[-4.24,.81,3.97]]];var yn=L,Un=hp.map(s=>s.map(e=>new yn(...e))),cs=(s,e=13)=>180-180/Math.PI*s[e].clone().sub(s[e+1]).angleTo(s[e+2].clone().sub(s[e+1]));function up(s){let e=new qe,t=new qe;e.add(t),t.scale.setScalar(.224);let n=new qe;t.add(n);let i=Un[0].map(V=>V.clone()),r=new yn,o=new yn(0,1,0),a=new tt({color:11788799}),l=new tt({color:16755798}),c=[],h=[],u=new rt({transparent:!0,depthWrite:!1,blending:wt,uniforms:{burst:{value:0},time:{value:0},ratio:{value:Math.min(devicePixelRatio,2)}},vertexShader:`uniform float burst,time,ratio;
      varying float hue;attribute vec3 scatter;
      void main(){
        vec4 a=modelMatrix*vec4(position,1.);
        hue=.16+.67*abs(scatter.x)+.42*pow(.5+.5*cos(3.1*a.y-time*4.),9.);
        a.xyz+=scatter*burst*(1.2+.12*sin(time+scatter.x*5.));
        gl_Position=projectionMatrix*viewMatrix*a;gl_PointSize=ratio*(1.1+hue*.88);
      }`,fragmentShader:`varying float hue;uniform float burst;
      void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(.18,.65,1.),vec3(.78,1.,1.),hue),(.56-.435*burst)*(1.-smoothstep(.2,.5,r)));}`}),f=24,d=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296;function g(V,X,xe,ue=1,Ae=0){let Ee=[],de=[],Te=i[V].distanceTo(i[X]),De=Math.ceil(Te*7);for(let ye=0;ye<=De;ye++){let Pe=ye/De,Fe=Pe*(xe.length-1),Se=Math.floor(Fe),pe=mt.lerp(xe[Se],xe[Se+1]??xe[Se],Fe-Se),Oe=Math.max(9,Math.ceil(pe*49));for(let We=0;We<Oe;We++){let ct=(We+d()*.32)*Math.PI*2/Oe;Ee.push(pe*Math.cos(ct),Pe*Te,pe*Math.sin(ct)*ue+Ae),de.push(d()*2-1,d()*2-1,d()*2-1)}}let Le=new $e;Le.setAttribute("position",new Ge(Ee,3)),Le.setAttribute("scatter",new Ge(de,3));let be=new Ft(Le,u);be.frustumCulled=!1,t.add(be),c.push([V,X,be]);let Ke=V===13||V===14?l:a,O=new je(new Tt(.052,.052,1,8),Ke);n.add(O),h.push([V,X,O])}i.push(new yn,new yn);function x(V=i){V[21].copy(V[4]).add(new yn(0,2.84,.36)),V[22].lerpVectors(V[5],V[13],.5).y-=.64}x(),g(22,0,[1.6,2.61,2.62,2.35],.75),g(0,3,[2.32,2.39,2.79,3.04,3.16,.99],.645,.25),g(3,4,[.89,.8,.92]),g(4,21,[.84,1.24,1.33,1.29,1.07,.21],1.24,.44);for(let V of[5,13])g(V,V+1,[1.28,1.31,1.21,.97,.79,.84]),g(V+1,V+2,[.82,.96,1,.72,.53,.48]),g(V+2,V+3,[.58,.67,.73,.6],.72),g(V+4,V+5,[.82,.89,.79,.65,.58]),g(V+5,V+6,[.61,.65,.52,.36]),g(V+6,V+7,[.38,.52,.37],.68);let m=i.map((V,X)=>{let xe=new je(new Ht(X===14?.35:.17,14,10),[13,14,15].includes(X)?l:a);return n.add(xe),xe}),p=new $e,M=new At(new Float32Array(81),3);p.setAttribute("position",M),p.setIndex(Array.from({length:25},(V,X)=>[0,X+1,X+2]).flat());let S=new je(p,new tt({color:16756051,transparent:!0,opacity:.58,side:Et,depthWrite:!1}));S.frustumCulled=!1,n.add(S);let v=new yn,A=new yn,y=new yn,T=new Ro(8,22,4547972,2376545);T.position.y=-3.07,T.material.transparent=!0,T.material.opacity=.42,e.add(T);let E=document.querySelector("#marker"),b=document.querySelector("#other-marker"),w=document.querySelector("#left-angle");document.querySelector("#other-trace").setAttribute("d",Un.map((V,X)=>(X?"L":"M")+X*320/(Un.length-1)+" "+(72-cs(V,5))).join(" ")),document.querySelector("#trace").setAttribute("d",Un.map((V,X)=>(X?"L":"M")+X*320/(Un.length-1)+" "+(72-cs(V))).join(" "));let U=document.querySelector("#phase"),q=document.querySelector("#angle"),j=document.querySelector("#cursor"),W=.18,B=!matchMedia("(prefers-reduced-motion:reduce)").matches,ie=!1,z=document.querySelector("#play");function F(V){B=!V,z.dataset.paused=String(V),z.textContent=V?"Play walk":"Pause walk",s()}let Z=[13,5].map((V,X)=>{let xe=Un.map(Ee=>cs(Ee,V)),ue=Math.max(...xe),Ae=xe.indexOf(ue);return{hip:V,angle:ue,index:Ae,phase:Ae/(Un.length-1),name:X?"Left":"Right",color:X?9558783:16758634}}),[te,le]=Z,fe=V=>Math.round(V)+"\xB0",G=new qe;G.visible=!1,e.add(G);function k({hip:V,index:X,color:xe}){let ue=new qe;G.add(ue);let Ae=Un[X].map(Oe=>Oe.clone());Ae.push(new yn,new yn),x(Ae);let Ee=[],de=new yn,Te=new Ct,De=new tt({color:xe}),Le=new tt({color:xe,transparent:!0,opacity:.48,depthWrite:!1});for(let[Oe,We,ct]of c){let nt=new yn().subVectors(Ae[We],Ae[Oe]),fn=nt.length();Te.setFromUnitVectors(o,nt.normalize());let rn=ct.geometry.getAttribute("position");for(let Mi=0;Mi<rn.count;Mi++)de.fromBufferAttribute(rn,Mi).applyQuaternion(Te).add(Ae[Oe]),Ee.push(de.x,de.y,de.z);let ls=Oe===V||Oe===V+1,Mn=ls?.094:.049,ii=new je(new Tt(Mn,Mn,fn,8),ls?De:Le);ii.quaternion.copy(Te),ii.position.lerpVectors(Ae[Oe],Ae[We],.5),ue.add(ii)}let be=new $e;be.setAttribute("position",new Ge(Ee,3));let Ke=new Ft(be,new En({color:xe,size:1.34,sizeAttenuation:!1,transparent:!0,opacity:.19,depthWrite:!1,blending:wt}));ue.add(Ke),Ae.forEach((Oe,We)=>{let ct=We>=V&&We<=V+2,nt=new je(new Ht(ct?.33:.16,12,10),ct?De:Le);nt.position.copy(Oe),ue.add(nt)});let O=Ae[V+1],ye=O.clone().sub(Ae[V]).normalize(),Pe=Ae[V+2].clone().sub(O).normalize(),Fe=Array.from({length:27},(Oe,We)=>ye.clone().lerp(Pe,We/26).setLength(3.1).add(O)),Se=new $e().setFromPoints([O,...Fe]);Se.setIndex(Array.from({length:26},(Oe,We)=>[0,We+1,We+2]).flat()),ue.add(new je(Se,new tt({color:xe,transparent:!0,opacity:.47,side:Et,depthWrite:!1}))),ue.add(new je(new Ni(new hi(Fe),28,.069,6),De));let pe=new Li(new $e().setFromPoints([O,ye.multiplyScalar(4.6).add(O)]),new Mo({color:xe,dashSize:.32,gapSize:.19}));return pe.computeLineDistances(),ue.add(pe),{pose:ue,cloud:Ke}}let N=document.createElement("button");N.id="compare-peaks",N.type="button",N.setAttribute("aria-pressed","false"),N.textContent="Compare peaks";let H=document.querySelector("#peak"),he=H.textContent;H.setAttribute("aria-label",he);let Me=document.createElement("span"),Re=document.createElement("span");Me.className="full-peak",Me.textContent=he,Re.className="short-peak",Re.textContent="Right knee peak",H.replaceChildren(Me,Re),H.after(N);let Ne=document.createElement("div");Ne.id="peak-finding",Ne.hidden=!0,Ne.setAttribute("role","status");let Be=cs(Un[te.index],le.hip);Ne.textContent="When the right knee reaches "+fe(te.angle)+", the left is at "+fe(Be)+". The left peaks later at "+fe(le.angle)+".",document.querySelector("#engineering").append(Ne);let P=j.cloneNode(!1);P.id="left-peak-cursor",j.after(P);let re=document.querySelector("#lab"),ne=document.querySelector("#model"),Q=Z.map(V=>{let X=document.createElement("span");return X.className="peak-tag",X.hidden=!0,X.setAttribute("aria-hidden","true"),X.textContent=V.name+" "+fe(V.angle),X.style.color="#"+V.color.toString(16),ne.append(X),X}),ee=new Ct,ge=new yn,me=document.querySelector("#progressNote"),we=document.querySelector("#space"),Ve=!1,ke,I=!1,_=0;function D(V){Ve!==V&&(V&&(ke??=Z.map(k),I=B,F(!0),me.textContent="",q.textContent=fe(te.angle),w.textContent=fe(le.angle),b.setAttribute("cx",le.phase*320),b.setAttribute("cy",72-le.angle),E.setAttribute("cx",te.phase*320),E.setAttribute("cy",72-te.angle),j.setAttribute("transform","translate("+te.phase*320+" 0)"),P.setAttribute("transform","translate("+le.phase*320+" 0)")),Ve=V,_=0,N.setAttribute("aria-pressed",String(V)),N.textContent=V?"Back to stride":"Compare peaks",re.classList.toggle("paired",V),Q.forEach(X=>X.hidden=!V),Ne.hidden=!V,t.visible=!V,G.visible=V,s())}N.onclick=()=>{D(!Ve),Ve||F(!I)},e.addEventListener("removed",()=>{Ve&&(D(!1),F(!I))});function J(V,X){_=X?1:_+(1-_)*Math.min(1,2.3*V);let xe=ne.clientHeight,ue=ne.clientWidth/Math.max(1,xe),Ae=mt.clamp(ue*1.71,1.22,2.15),Ee=mt.clamp(ue*.93,.68,.86);e.getWorldQuaternion(ee).invert(),ke.forEach(({pose:de,cloud:Te},De)=>{de.position.set((De?1:-1)*Ae*_,-.12,0).applyQuaternion(ee),de.scale.setScalar(.224*Ee),Te.material.opacity=(ie?.034:.19)*mt.clamp(xe/360,.39,1)})}return e.userData.project=V=>{if(!Ve)return;let X=ne.getBoundingClientRect(),xe=we.getBoundingClientRect();ke.forEach(({pose:ue},Ae)=>{ue.getWorldPosition(ge).project(V),Q[Ae].style.left=xe.left-X.left+xe.width*(1+ge.x)/2+"px",Q[Ae].style.opacity=String(Math.max(0,2*_-1))})},F(!B),U.oninput=()=>{D(!1),me.textContent="",W=+U.value/1e3,F(!0)},z.onclick=()=>{D(!1),me.textContent="",F(B)},e.userData.open=V=>{ie=V,s()},e.userData.peak=()=>(D(!1),W=te.phase,F(!0),Math.round(te.angle)),e.userData.playing=()=>B,e.userData.animate=(V,X,xe,ue,Ae)=>{if(Ve){J(X,Ae);return}B&&(W=(W+ue*.56)%1);let Ee=W*(Un.length-1),de=Math.floor(Ee);Un[de].forEach((De,Le)=>i[Le].lerpVectors(De,Un[Math.min(Un.length-1,de+1)][Le],Ee-de)),x();for(let[De,Le,be]of c)be.position.copy(i[De]),be.quaternion.setFromUnitVectors(o,r.subVectors(i[Le],i[De]).normalize());h.forEach(([De,Le,be],Ke)=>{be.position.lerpVectors(i[De],i[Le],.5),be.quaternion.copy(c[Ke][2].quaternion),be.scale.y=i[De].distanceTo(i[Le])}),m.forEach((De,Le)=>De.position.copy(i[Le])),v.subVectors(i[14],i[13]).normalize(),A.subVectors(i[15],i[14]).normalize(),S.position.copy(i[14]);for(let De=0;De<=25;De++)y.lerpVectors(v,A,De/25).setLength(2.15),M.setXYZ(De+1,y.x,y.y,y.z);M.needsUpdate=!0;let Te=u.uniforms;Te.time.value=V,Te.burst.value+=((ie?1:0)-Te.burst.value)*X,n.visible=Te.burst.value>.15,U.value=W*1e3,q.textContent=Math.round(cs(i))+"\xB0",w.textContent=Math.round(cs(i,5))+"\xB0",b.setAttribute("cx",W*320),b.setAttribute("cy",72-cs(i,5)),E.setAttribute("cx",W*320),E.setAttribute("cy",72-cs(i)),j.setAttribute("transform","translate("+W*320+" 0)")},e}var i_=[[-.49,.34,.52],[-.045,-.26,-.096],[0,1.08,0],[.127,-.23,0],[.034,-.18,.098],[0,0,0],[0,0,0],[-.34,-.58,-.94],[0,0,0]],s_=[null,[.72,.19,.12,-1.5,.86,890],[0,0,0,0,.99,880],[-.47,0,0,-1.3,.87,1260],[Math.PI*1.47,-.36,.85,.12,.55,1340],[.12,0,0,0,.93,980],null,[-.14,.21,-9,-3.6,.42,1800],[.48,0,0,-1.15,.94,1160]],r_=[null,Wd,up,qd,Kd,Yd,null,null,null];function gM(s,e,t,n,i,r){let o=new Wc({canvas:s,alpha:!0,antialias:!0});o.shadowMap.enabled=!0,o.shadowMap.type=Ka;let a=new wn,l=new gt(30,1,1,90);l.position.z=26,a.environment=Gd(),a.environmentIntensity=.9;let c=new qe,h=new qe;a.add(c),c.add(h);let u=[];for(let[_,D,J,V,X]of[[16773853,2.55,4,6,4],[16760952,4.3,3,5,-5],[9747967,1.38,-5,-1,1]]){let xe=new zt(_,D);J===4&&(xe.castShadow=!0,xe.shadow.mapSize.set(1536,1536),Object.assign(xe.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:19}),xe.shadow.normalBias=.006,xe.shadow.bias=-18e-5),u.push(xe),xe.position.set(J,V,X),a.add(xe)}a.add(new ei(14018559,8740683,.55));let f=[],d,g,x=!1,m=0,p,M,S,v=!1,A=()=>T===6,y,T=0,E=0,b=0,w=0,R=0,U,q=!1,j=0,W=0,B=0,ie=0,z=0,F=0,Z=1,te=1,le=1,fe=0,G=0;function k(_){!g&&!A()&&T!==0||_>250||_<14||x||n.matches||(fe=_>30?fe+1:Math.max(0,fe-1),G=_<19?G+1:0,fe>=16&&le>.65?(le=Math.max(.65,le-.15),fe=G=0,he()):G>=150&&le<1&&(le=Math.min(1,le+.1),G=fe=0,he()))}let N=()=>T===3&&s.parentElement?.id==="club-tower",H=()=>{!E&&!q&&!document.hidden&&(i.hidden||N())&&(E=requestAnimationFrame(ne))};function he(){let _=s.clientWidth,D=s.clientHeight,J=t.matches;if(!_||!D)return;let X=Math.min(devicePixelRatio||1,2,Math.sqrt((g?J?125e4:26e5:39e5)/(_*D)))*le;if(o.getPixelRatio()!==X&&o.setPixelRatio(X),(s.width!==Math.floor(_*X)||s.height!==Math.floor(D*X))&&o.setSize(_,D,!1),g||!T||T>=7||A()||!N()&&(!i.hidden||document.body.dataset.mode!=="scene")){H();return}let xe=s.getBoundingClientRect(),ue=N()?xe:e.getBoundingClientRect(),Ae=ue.left+ue.width/2-xe.left,Ee=ue.top+ue.height/2-xe.top,de=[[17.8,11.8],[3.6,6.3],[5.2,6.4],[7.5,7.85],[5.12,6.76],[5.85,5.95],[76,142],[7.55,6.86],[8.8,7.25]][T],Te=Math.min(ue.width/de[0],ue.height/de[1]);l.fov=2*Math.atan(D/(52*Te))*180/Math.PI,l.setViewOffset(_,D,_*.5-Ae,D*.5-Ee,_,D),l.updateProjectionMatrix(),H()}let Me=!1,Re=!1,Ne,Be;function P(){return Be||(Be=new mi().load("./assets/orbit/night.webp",H),Be.wrapS=Vt,Be.anisotropy=4),Be}function re(){if(Me&&(Re||!Be.image))return;let _=o.getViewport(new at);o.setViewport(0,0,96,60);try{if(!Me)for(let D of[0,.6,1,4,6,8.3,10.8])d.draw(o,R,0,!1,D);S.enter();for(let D of[0,3.4,5.2])S.draw(o,R,D,!1);Re=!!Be.image,Me=!0}finally{S.enter(),o.setViewport(_)}}function ne(_){if(E=0,q||document.hidden||!i.hidden&&!N()||!y&&!g)return;let D=n.matches,J=Math.min(g?.12:T===0||v?.13:.05,(_-b)/1e3);if(!D&&_-b<14){H();return}if(k(_-b),b=_,D||(R+=J),g){x?g.draw(o,m,0,D):(m+=J,g.draw(o,m,J,D),H());return}if(T===8){M.draw(o,R,J,D),document.body.classList.add("ready"),D||H();return}if(!T||v){let Ke=S.draw(o,R,J,D);document.body.classList.add("ready"),v&&s.dispatchEvent(new CustomEvent("arrival",{detail:Ke})),D||H();return}if(A()){D||re(),Ne&&(Re||_>=Ne.deadline)&&(d.lift(),Ne.ignition?.(),Ne=null),d.draw(o,R,J,D)&&(v=!0,S.enter(),y=S),document.body.classList.add("ready"),(!D||v||d.active())&&H();return}let V=D?1:1-Math.exp(-J*9);j+=(B-j)*V,W+=(ie-W)*V,Z+=(te-Z)*V;let[X,xe,ue,Ae,Ee,de]=s_[T],Te=D?1:mt.clamp((_-w)/de,0,1),De=Math.pow(1-Te,3),Le=D||U||T===5||T===6||T===2?0:1;if(h.rotation.set(W+Le*(Math.sin(R*.48)*.038+F*.15),j+Le*(Math.sin(R*.39)*.084+z*.23)+De*X,De*xe,"YXZ"),c.position.y=Le*.052*Math.sin(R*.96)+De*Ae,c.position.x=De*ue,c.scale.setScalar((1-De*(1-Ee))*Z),T===3&&(y.rotation.y=-.21+Le*.115*Math.sin(R*.38)),y.userData.animate?.(R,D?1:V*.55,Te,J,D),y.userData.failed){q=!0,s.hidden=!0,r();return}if(y.userData.loading){o.clear(),w=_;return}let be=l;o.render(a,be),y.userData.project?.(be),document.body.classList.add("ready"),(!D||y.userData.playing?.())&&H()}function Q(){T||S?.reset(),T===8&&M?.reset(),ie=B=z=F=0,te=1,document.body.classList.remove("turned"),H()}let ee=new Map;function ge(_){ee.clear(),Ne=null;let D=_===0&&v;if(v=!1,D){T=0,U=null,H();return}if(document.body.classList.remove("ready"),T=_,_!==0&&_!==6&&(le=1,fe=G=0),y?.isObject3D&&h.remove(y),ke(),U=null,T===7||T===3&&!N()&&!document.body.classList.contains("quad")){y=null,document.body.classList.add("ready");return}if(T===8){P(),M??=cp(a.environment,H),y=M,M.enter(),he();return}if(!T){S??=pu(a.environment,H,P()),y=S,S.finish(),b=performance.now(),U=null,he();return}if(A()){S??=pu(a.environment,H,P()),d??=lp(a.environment,Be),y=d,d.enter(_),U=null,he();return}y=f[_]??=r_[_](H),h.add(y),y.rotation.set(...i_[_],"ZYX"),u[0].position.set(4,6,5),_===2&&y.userData.open(!1),u[0].intensity=_===3?1.72:2.55,u[1].intensity=_===3?2.2:4.3,w=performance.now(),Z=1,j=W=0,U=null,Q(),he()}function me(_,D,J=0){if(!T){S.move(_,D,J),document.body.classList.add("turned");return}if(T===8||A()){y.move(_,D),H();return}ie=mt.clamp(ie+D,-1.34,1.34),B+=_,document.body.classList.toggle("turned",Math.abs(ie)+Math.abs(B)>.25),H()}e.onpointerdown=_=>{_.button!==0||g||(e.setPointerCapture(_.pointerId),!T&&_.pointerType==="touch"&&ee.set(_.pointerId,{x:_.clientX,y:_.clientY}),U={x:_.clientX,y:_.clientY,id:_.pointerId,distance:0})},e.onpointermove=_=>{if(!T&&ee.has(_.pointerId)){let J=ee.get(_.pointerId);if(ee.size===2){let V=[...ee.values()].find(Te=>Te!==J),X=J.x-V.x,xe=J.y-V.y,ue=_.clientX-V.x,Ae=_.clientY-V.y,Ee=Math.hypot(X,xe),de=Math.hypot(ue,Ae);if(Ee>12&&de>12&&(me(0,0,Math.atan2(xe*ue-X*Ae,X*ue+xe*Ae)),document.body.classList.contains("detail"))){let Te=document.querySelector("#magnify");te=mt.clamp(te*de/Ee,.65,2),Te.value=Math.round(te*100),S.zoom(te)}J.x=_.clientX,J.y=_.clientY;return}J.x=_.clientX,J.y=_.clientY}if(U?.id!==_.pointerId)return;let D=T?(t.matches?.013:.0075)/Z*(T===5?.32:1):Math.PI/Math.max(180,e.clientWidth*.54);U.distance+=Math.hypot(_.clientX-U.x,_.clientY-U.y),!T&&_.shiftKey?me(0,0,-(_.clientX-U.x)*D):me((_.clientX-U.x)*D,(_.clientY-U.y)*D),U.x=_.clientX,U.y=_.clientY};let we=new Eo;e.onpointerup=_=>{if(U?.id!==_.pointerId||U.distance>6)return;if(T===8){e.dispatchEvent(new Event("inspect"));return}if(!T||A()||!y)return;let D=s.getBoundingClientRect();we.setFromCamera({x:2*(_.clientX-D.left)/D.width-1,y:1-2*(_.clientY-D.top)/D.height},l);let J=we.intersectObject(y,!0)[0];J&&e.dispatchEvent(new CustomEvent("inspect",{detail:{display:J.object===y.userData.display,uv:J.uv}}))},e.onlostpointercapture=_=>{ee.delete(_.pointerId);let[D]=ee;U=D?{id:D[0],...D[1],distance:10}:null,H()};let Ve=new ResizeObserver(he);Ve.observe(s),Ve.observe(e),document.addEventListener("visibilitychange",H),n.addEventListener("change",()=>{z=F=0,H()}),s.addEventListener("webglcontextlost",()=>{q=!0,Ve.disconnect(),s.hidden=!0,r()});function ke(){g?.leave(),g=null,x=!1}function I(_,D){ke(),m=0,g=p??=ap(a.environment),g.enter("hockey",_,D),x=!0,b=performance.now(),he(),H()}return{show:ge,reset:Q,startGame:I,leave:ke,finish(){Ne=null,S?.finish(),H()},pause(_){x=_,b=performance.now(),H()},move(_,D,J){x||g?.pointer(_,D,J)},steer(_,D){(!x||!D)&&g?.key(_,D)},bells(_){f[3]?.userData.bells(_),H()},role(_){M?.select(_),H()},edition(_){y?.userData?.edition?.(_),H()},collect(){y?.userData?.collect?.()},peak(){return y?.userData?.peak?.()},lift(_){Ne={ignition:_,deadline:performance.now()+1600},H()},select(_){Q(),y?.userData?.select?.(_)},flip(){B=Math.round(B/Math.PI)*Math.PI+Math.PI,ie=0,H()},zoom(_){te=_,T||S?.zoom(_),H()},open(_){y?.userData?.open?.(_),H()},hover(_,D){z=_,F=D},screen(_,D){y?.userData?.screen?.(_,D),H()},key(_){_==="Enter"||_==="Escape"?Q():!T&&["q","e"].includes(_)?me(0,0,_==="q"?.22:-.22):me(_==="ArrowRight"?.28:_==="ArrowLeft"?-.28:0,_==="ArrowDown"?.28:_==="ArrowUp"?-.28:0)}}}export{gM as createStage};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
