var of=0,Kl=1,af=2;var Jl=1,Ja=2,xi=3,jn=0,Jt=1,Lt=2,Gi=0,_s=1,Et=2,$l=3,jl=4,cf=5,ns=100,lf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,Aa=204,Ea=205,xf=206,_f=207,vf=208,yf=209,Mf=210,Sf=211,bf=212,Tf=213,wf=214,$a=0,ja=1,Qa=2,vs=3,ec=4,tc=5,nc=6,ic=7,Ql=0,Af=1,Ef=2,Wi=0,Rf=1,Cf=2,If=3,Pf=4,Lf=5,Df=6,Uf=7,Ul="attached",Nf="detached",eh=300,Is=301,Ps=302,yr=303,sc=304,Io=306,kt=1e3,oi=1001,cr=1002,Yt=1003,rc=1004;var Ls=1005;var Ut=1006,Mr=1007;var Rn=1008;var ni=1009,th=1010,nh=1011,Sr=1012,oc=1013,os=1014,Vn=1015,as=1016,ac=1017,cc=1018,br=1020,ih=35902,sh=35899,rh=1021,oh=1022,Cn=1023,lr=1026,Tr=1027,cs=1028,lc=1029,ah=1030,hc=1031;var uc=1033,Po=33776,Lo=33777,Do=33778,Uo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37808,yc=37809,Mc=37810,Sc=37811,bc=37812,Tc=37813,wc=37814,Ac=37815,Ec=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,Dc=36492,Uc=36494,Nc=36495,Fc=36283,Oc=36284,Bc=36285,zc=36286;var ys=2300,Ms=2301,wa=2302,Nl=2400,Fl=2401,Ol=2402,Ff=2500;var ch=0,No=1,wr=2,Of=3200,Bf=3201;var lh=0,zf=1,Xi="",vt="srgb",Zt="srgb-linear",Qr="linear",Mt="srgb";var xs=7680;var Bl=519,kf=512,Vf=513,Hf=514,hh=515,Gf=516,Wf=517,Xf=518,qf=519,Ra=35044;var uh="300 es",$n=2e3,eo=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Kr=Math.PI/180,Ss=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function fh(s,e){return(s%e+e)%e}function lp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function hp(s,e,t){return s!==e?(t-s)/(e-s):0}function Jr(s,e,t){return(1-t)*s+t*e}function up(s,e,t,n){return Jr(s,e,1-Math.exp(-t*n))}function fp(s,e=1){return e-Math.abs(fh(s,e*2)-e)}function dp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function pp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function mp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function gp(s,e){return s+Math.random()*(e-s)}function xp(s){return s*(.5-Math.random())}function _p(s){s!==void 0&&(mu=s);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(s){return s*Kr}function yp(s){return s*Ss}function Mp(s){return(s&s-1)===0&&s!==0}function Sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:Kr,RAD2DEG:Ss,generateUUID:zn,clamp:st,euclideanModulo:fh,mapLinear:lp,inverseLerp:hp,lerp:Jr,damp:up,pingpong:fp,smoothstep:dp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:xp,seededRandom:_p,degToRad:vp,radToDeg:yp,isPowerOfTwo:Mp,ceilPowerOfTwo:Sp,floorPowerOfTwo:bp,setQuaternionFromProperEuler:Tp,normalize:_t,denormalize:Jn},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,p*v);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new L,gu=new St,et=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],y=i[4],_=i[7],A=i[2],M=i[5],w=i[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*y+l*M,r[6]=o*p+a*_+l*w,r[1]=c*x+h*v+u*A,r[4]=c*m+h*y+u*M,r[7]=c*p+h*_+u*w,r[2]=f*x+d*v+g*A,r[5]=f*m+d*y+g*M,r[8]=f*p+d*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sl.makeScale(e,t)),this}rotate(e){return this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sl=new et;function dh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yf(){let s=hr("canvas");return s.style.display="block",s}var xu={};function ur(s){s in xu||(xu[s]=!0,console.warn(s))}function Zf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _u=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let s={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zt]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var dt=wp();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=hr("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rl(i[o].image)):r.push(rl(i[o]))}else r=rl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ca.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ep=0,ol=new L,Vt=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=oi,i=oi,r=Ut,o=Rn,a=Cn,l=ni,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=zn(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=eh;Vt.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,A=(p+1)/2,M=(h+f)/4,w=(u+x)/4,R=(g+m)/4;return y>_&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=w/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=R/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=R/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Vt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Jo.subVectors(this.max,Or),Ws.subVectors(e.a,Or),Xs.subVectors(e.b,Or),qs.subVectors(e.c,Or),Ji.subVectors(Xs,Ws),$i.subVectors(qs,Xs),ds.subVectors(Ws,qs);let t=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-ds.z,ds.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,ds.z,0,-ds.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-ds.y,ds.x,0];return!al(t,Ws,Xs,qs,Jo)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Ws,Xs,qs,Jo))?!1:($o.crossVectors(Ji,$i),t=[$o.x,$o.y,$o.z],al(t,Ws,Xs,qs,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,Ko=new Tn,Ws=new L,Xs=new L,qs=new L,Ji=new L,$i=new L,ds=new L,Or=new L,Jo=new L,$o=new L,ps=new L;function al(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ps.fromArray(s,r);let a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rp=new Tn,Br=new L,cl=new L,gn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(cl)),this.expandByPoint(Br.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new L,ll=new L,jo=new L,ji=new L,hl=new L,Qo=new L,ul=new L,is=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ll.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=ji.dot(this.direction),l=-ji.dot(jo),c=ji.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ll).addScaledVector(jo,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){hl.subVectors(t,e),Qo.subVectors(n,e),ul.crossVectors(hl,Qo);let o=this.direction.dot(ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let l=a*this.direction.dot(Qo.crossVectors(ji,Qo));if(l<0)return null;let c=a*this.direction.dot(hl.cross(ji));if(c<0||l+c>o)return null;let h=-a*ji.dot(ul);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Ip)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Qi.crossVectors(n,Sn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Qi.crossVectors(n,Sn)),Qi.normalize(),ea.crossVectors(Sn,Qi),i[0]=Qi.x,i[4]=ea.x,i[8]=Sn.x,i[1]=Qi.y,i[5]=ea.y,i[9]=Sn.y,i[2]=Qi.z,i[6]=ea.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],A=n[15],M=i[0],w=i[4],R=i[8],S=i[12],b=i[1],I=i[5],N=i[9],V=i[13],q=i[2],X=i[6],O=i[10],se=i[14],W=i[3],F=i[7],H=i[11],ne=i[15];return r[0]=o*M+a*b+l*q+c*W,r[4]=o*w+a*I+l*X+c*F,r[8]=o*R+a*N+l*O+c*H,r[12]=o*S+a*V+l*se+c*ne,r[1]=h*M+u*b+f*q+d*W,r[5]=h*w+u*I+f*X+d*F,r[9]=h*R+u*N+f*O+d*H,r[13]=h*S+u*V+f*se+d*ne,r[2]=g*M+x*b+m*q+p*W,r[6]=g*w+x*I+m*X+p*F,r[10]=g*R+x*N+m*O+p*H,r[14]=g*S+x*V+m*se+p*ne,r[3]=v*M+y*b+_*q+A*W,r[7]=v*w+y*I+_*X+A*F,r[11]=v*R+y*N+_*O+A*H,r[15]=v*S+y*V+_*se+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,M=t*v+n*y+i*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=v*w,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*w,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*w,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,e[4]=y*w,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*w,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*w,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*w,e[8]=_*w,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*w,e[12]=A*w,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*w,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,y=l*h,_=l*u,A=n.x,M=n.y,w=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+_)*A,i[2]=(g-y)*A,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+p))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(g+y)*w,i[9]=(m-v)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===eo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===$n)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===eo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new L,Zn=new Je,Cp=new L(0,0,0),Ip=new L(1,1,1),Qi=new L,ea=new L,Sn=new L,yu=new Je,Mu=new St,hn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pp=0,Su=new L,Zs=new St,Ai=new Je,ta=new L,zr=new L,Lp=new L,Dp=new St,bu=new L(1,0,0),Tu=new L(0,1,0),wu=new L(0,0,1),Au={type:"added"},Up={type:"removed"},Ks={type:"childadded",child:null},fl={type:"childremoved",child:null},Tt=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new hn,n=new St,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new et}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(zr,ta,this.up):Ai.lookAt(ta,zr,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new L,Ei=new L,dl=new L,Ri=new L,Js=new L,$s=new L,Eu=new L,pl=new L,ml=new L,gl=new L,xl=new ot,_l=new ot,vl=new ot,Ii=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Ei.subVectors(n,t),dl.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Ei),l=Kn.dot(dl),c=Ei.dot(Ei),h=Ei.dot(dl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return xl.setScalar(0),_l.setScalar(0),vl.setScalar(0),xl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Js.subVectors(i,n),$s.subVectors(r,n),pl.subVectors(e,n);let l=Js.dot(pl),c=$s.dot(pl);if(l<=0&&c<=0)return t.copy(n);ml.subVectors(e,i);let h=Js.dot(ml),u=$s.dot(ml);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Js,o);gl.subVectors(e,r);let d=Js.dot(gl),g=$s.dot(gl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($s,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Eu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Eu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Js,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},na={h:0,s:0,l:0};function yl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=fh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yl(o,r,e+1/3),this.g=yl(o,r,e),this.b=yl(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return dt.workingToColorSpace(Qt.copy(this),e),Math.round(st(Qt.r*255,0,255))*65536+Math.round(st(Qt.g*255,0,255))*256+Math.round(st(Qt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,r=Qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=vt){dt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(na);let n=Jr(es.h,na.h,t),i=Jr(es.s,na.s,t),r=Jr(es.l,na.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ve;Ve.NAMES=Kf;var Np=0,un=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=_s,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ea,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new L,ia=new ve,Fp=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}};var no=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Op=0,On=new Je,Ml=new Tt,js=new L,bn=new Tn,kr=new Tn,Xt=new L,$e=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(bn.min,kr.min),bn.expandByPoint(Xt),Xt.addVectors(bn.max,kr.max),bn.expandByPoint(Xt)):(bn.expandByPoint(kr.min),bn.expandByPoint(kr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xt.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(e,c),Xt.add(js)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,f=new ve,d=new ve,g=new ve,x=new L,m=new L;function p(R,S,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[S].add(x),a[b].add(x),l[R].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,S=v.length;R<S;++R){let b=v[R],I=b.start,N=b.count;for(let V=I,q=I+N;V<q;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new L,_=new L,A=new L,M=new L;function w(R){A.fromBufferAttribute(i,R),M.copy(A);let S=a[R];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(M,S);let I=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,S=v.length;R<S;++R){let b=v[R],I=b.start,N=b.count;for(let V=I,q=I+N;V<q;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Je,ms=new is,sa=new gn,Cu=new L,ra=new L,oa=new L,aa=new L,Sl=new L,ca=new L,Iu=new L,la=new L,je=class extends Tt{constructor(e=new $e,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Sl.fromBufferAttribute(u,e),o?ca.addScaledVector(Sl,h):ca.addScaledVector(Sl.sub(t),h))}t.add(ca)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(sa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(sa,Cu)===null||ms.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let M=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=ha(this,p,e,n,c,h,u,M,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=ha(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let M=_,w=_+1,R=_+2;i=ha(this,p,e,n,c,h,u,M,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;i=ha(this,o,e,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Bp(s,e,t,n,i,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===jn,a),l===null)return null;la.copy(a),la.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:s}}function ha(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ra),s.getVertexPosition(l,oa),s.getVertexPosition(c,aa);let h=Bp(s,e,t,n,ra,oa,aa,Iu);if(h){let u=new L;Ii.getBarycoord(Iu,ra,oa,aa,u),i&&(h.uv=Ii.getInterpolatedAttribute(i,a,l,c,u,new ve)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Ii.getNormal(ra,oa,aa,f.normal),h.face=f,h.barycoord=u}return h}var Bt=class s extends $e{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(x,m,p,v,y,_,A,M,w,R,S){let b=_/w,I=A/R,N=_/2,V=A/2,q=M/2,X=w+1,O=R+1,se=0,W=0,F=new L;for(let H=0;H<O;H++){let ne=H*I-V;for(let ue=0;ue<X;ue++){let ae=ue*b-N;F[x]=ae*v,F[m]=ne*y,F[p]=q,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(ue/w),u.push(1-H/R),se+=1}}for(let H=0;H<R;H++)for(let ne=0;ne<w;ne++){let ue=f+ne+X*H,ae=f+ne+X*(H+1),z=f+(ne+1)+X*(H+1),U=f+(ne+1)+X*H;l.push(ue,ae,U),l.push(ae,z,U),W+=6}a.addGroup(d,W,S),d+=W,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function nn(s){let e={};for(let t=0;t<s.length;t++){let n=Ds(s[t]);for(let i in n)e[i]=n[i]}return e}function zp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ph(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var kc={clone:Ds,merge:nn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},so=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,Pu=new ve,Lu=new ve,yt=class extends so{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Lu),t.subVectors(Lu,Pu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,La=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Qs,er,e,t);i.layers=this.layers,this.add(i);let r=new yt(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new yt(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new yt(Qs,er,e,t);a.layers=this.layers,this.add(a);let l=new yt(Qs,er,e,t);l.layers=this.layers,this.add(l);let c=new yt(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Vt{constructor(e=[],t=Is,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Gi});r.uniforms.tEquirect.value=t;let o=new je(i,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Ut),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qe=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qn=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new L,ss=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xn=class extends un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,Vr=new L,nr=new L,ir=new L,sr=new ve,Hr=new ve,Jf=new Je,ua=new L,Gr=new L,fa=new L,Du=new ve,bl=new ve,Uu=new ve,wn=class extends Tt{constructor(e=new xn){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bs(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new ss(n,3,0,!1)),tr.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;da(ua.set(-.5,-.5,0),ir,o,nr,i,r),da(Gr.set(.5,-.5,0),ir,o,nr,i,r),da(fa.set(.5,.5,0),ir,o,nr,i,r),Du.set(0,0),bl.set(1,0),Uu.set(1,1);let a=e.ray.intersectTriangle(ua,Gr,fa,!1,Vr);if(a===null&&(da(Gr.set(-.5,.5,0),ir,o,nr,i,r),bl.set(0,1),a=e.ray.intersectTriangle(ua,fa,Gr,!1,Vr),a===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Ii.getInterpolation(Vr,ua,Gr,fa,Du,bl,Uu,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function da(s,e,t,n,i,r){sr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Hr.x=r*sr.x-i*sr.y,Hr.y=i*sr.x+r*sr.y):Hr.copy(sr),s.copy(e),s.x+=Hr.x,s.y+=Hr.y,s.applyMatrix4(Jf)}var Nu=new L,Fu=new ot,Ou=new ot,Gp=new L,Bu=new Je,pa=new L,Tl=new gn,zu=new Je,wl=new is,ao=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(i),e.ray.intersectsSphere(Tl)!==!1&&(zu.copy(i).invert(),wl.copy(e.ray).applyMatrix4(zu),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Fu.fromBufferAttribute(i.attributes.skinIndex,e),Ou.fromBufferAttribute(i.attributes.skinWeight,e),Nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ou.getComponent(r);if(o!==0){let a=Fu.getComponent(r);Bu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gp.copy(Nu).applyMatrix4(Bu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},mr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Vt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Yt,h=Yt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new Je,Wp=new Je,co=class s{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wp;ku.multiplyMatrices(a,t[r]),ku.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ei(t,e,e,Cn,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new mr),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},rs=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Je,Vu=new Je,ma=[],Hu=new Tn,Xp=new Je,Wr=new je,Xr=new gn,Di=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Hu.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Xr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),Vu.multiplyMatrices(n,rr),Wr.matrixWorld=Vu,Wr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(i*this.count),i,this.count,cs,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Al=new L,qp=new L,Yp=new et,Bn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Al.subVectors(n,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Al),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yp.getNormalMatrix(e),i=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new gn,Zp=new ve(.5,.5),ga=new L,gr=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],A=r[15];if(i[0].setComponents(c-o,d-h,p-g,A-v).normalize(),i[1].setComponents(c+o,d+h,p+g,A+v).normalize(),i[2].setComponents(c+a,d+u,p+x,A+y).normalize(),i[3].setComponents(c-a,d-u,p-x,A-y).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,p-m,A-_).normalize();else if(i[4].setComponents(c-l,d-f,p-m,A-_).normalize(),t===$n)i[5].setComponents(c+l,d+f,p+m,A+_).normalize();else if(t===eo)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Zp.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ga.x=i.normal.x>0?e.max.x:e.min.x,ga.y=i.normal.y>0?e.max.y:e.min.y,ga.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ua=new L,Na=new L,Gu=new Je,qr=new is,xa=new gn,El=new L,Wu=new L,Ui=class extends Tt{constructor(e=new $e,t=new li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ua.fromBufferAttribute(t,i-1),Na.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(Na);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Gu.copy(i).invert(),qr.copy(e.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),y=_a(this,e,qr,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=_a(this,e,qr,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=_a(this,e,qr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=_a(this,e,qr,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _a(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ua.fromBufferAttribute(a,i),Na.fromBufferAttribute(a,r),t.distanceSqToSegment(Ua,Na,El,Wu)>n)return;El.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(El);if(!(c<e.near||c>e.far))return{distance:c,point:Wu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Xu=new L,qu=new L,hi=class extends Ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xu.distanceTo(qu);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends Ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},An=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new Je,zl=new is,va=new gn,ya=new L,Nt=class extends Tt{constructor(e=new $e,t=new An){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Yu.copy(i).invert(),zl.copy(e.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ya.fromBufferAttribute(u,m),Zu(ya,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ya.fromBufferAttribute(u,g),Zu(ya,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zu(s,e,t,n,i,r,o){let a=zl.distanceSqToPoint(s);if(a<t){let l=new L;zl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fn=class extends Vt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ho=class extends Vt{constructor(e,t,n=os,i,r,o,a=Yt,l=Yt,c,h=lr,u=1){if(h!==lr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uo=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ts=class s extends $e{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class s extends $e{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function v(){let _=new L,A=new L,M=0,w=(t-e)/n;for(let R=0;R<=r;R++){let S=[],b=R/r,I=b*(t-e)+e;for(let N=0;N<=i;N++){let V=N/i,q=V*l+a,X=Math.sin(q),O=Math.cos(q);A.x=I*X,A.y=-b*n+m,A.z=I*O,u.push(A.x,A.y,A.z),_.set(X,w,O).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-b),S.push(g++)}x.push(S)}for(let R=0;R<i;R++)for(let S=0;S<r;S++){let b=x[S][R],I=x[S+1][R],N=x[S+1][R+1],V=x[S][R+1];(e>0||S!==0)&&(h.push(b,I,V),M+=3),(t>0||S!==r-1)&&(h.push(I,N,V),M+=3)}c.addGroup(p,M,0),p+=M}function y(_){let A=g,M=new ve,w=new L,R=0,S=_===!0?e:t,b=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let N=0;N<=i;N++){let q=N/i*l+a,X=Math.cos(q),O=Math.sin(q);w.x=S*O,w.y=m*b,w.z=S*X,u.push(w.x,w.y,w.z),f.push(0,b,0),M.x=X*.5+.5,M.y=O*.5*b+.5,d.push(M.x,M.y),g++}for(let N=0;N<i;N++){let V=A+N,q=I+N;_===!0?h.push(q,q+1,V):h.push(q+1,q,V),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Je;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends En{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends xr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ma=new L,Rl=new mh,Cl=new mh,Il=new mh,ui=class extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ma.subVectors(i[0],i[1]).add(i[0]),c=Ma);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ma.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Cl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Il.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Il.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Rl.calc(l),Cl.calc(l),Il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ku(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Kp(s,e){let t=1-s;return t*t*e}function Jp(s,e){return 2*(1-s)*s*e}function $p(s,e){return s*s*e}function $r(s,e,t,n){return Kp(s,e)+Jp(s,t)+$p(s,n)}function jp(s,e){let t=1-s;return t*t*t*e}function Qp(s,e){let t=1-s;return 3*t*t*s*e}function em(s,e){return 3*(1-s)*s*s*e}function tm(s,e){return s*s*s*e}function jr(s,e,t,n,i){return jp(s,e)+Qp(s,t)+em(s,n)+tm(s,i)}var fo=class extends En{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends En{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y),jr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends En{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends En{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends En{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($r(e,i.x,r.x,o.x),$r(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends En{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($r(e,i.x,r.x,o.x),$r(e,i.y,r.y,o.y),$r(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ku(a,l.x,c.x,h.x,u.x),Ku(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},za=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:ui,CubicBezierCurve:fo,CubicBezierCurve3:Oa,EllipseCurve:xr,LineCurve:po,LineCurve3:Ba,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:xo}),ka=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new za[i.type]().fromJSON(i))}return this}},Ni=class extends ka{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new po(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new mo(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new fo(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new xr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},en=class extends Ni{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ni().fromJSON(i))}return this}};function nm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=$f(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=am(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _o(r,o,t,a,l,c,0),o}function $f(s,e,t,n,i){let r;if(i===_m(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ju(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ju(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(yo(r),r=r.next),r}function ws(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||Rt(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _o(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?sm(s,n,i,r):im(s)){e.push(l.i,s.i,c.i),yo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=rm(ws(s),e),_o(s,e,t,n,i,r,2)):o===2&&om(s,e,t,n,i,r):_o(ws(s),e,t,n,i,r,1);break}}}function im(s){let e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zr(i,a,r,l,o,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Rt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=kl(d,g,e,t,n),v=kl(x,m,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Zr(a,h,l,u,c,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Zr(a,h,l,u,c,f,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Zr(a,h,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!_r(n,i)&&Qf(n,t,t.next,i)&&vo(n,i)&&vo(i,n)&&(e.push(n.i,t.i,i.i),yo(t),yo(t.next),t=s=i),t=t.next}while(t!==s);return ws(t)}function om(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mm(o,a)){let l=ed(o,a);o=ws(o,o.next),l=ws(l,l.next),_o(o,e,t,n,i,r,0),_o(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function am(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=$f(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(pm(c))}i.sort(cm);for(let r=0;r<i.length;r++)t=lm(i[r],t);return t}function cm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function lm(s,e){let t=hm(s,e);if(!t)return e;let n=ed(t,s);return ws(n,n.next),ws(t,t.next)}function hm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(_r(s,t))return t;do{if(_r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&jf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);vo(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&um(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function um(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function fm(s,e,t,n){let i=s;do i.z===0&&(i.z=kl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,dm(i)}function dm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function kl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function pm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function jf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Zr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&jf(s,e,t,n,i,r,o,a)}function mm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!gm(s,e)&&(vo(s,e)&&vo(e,s)&&xm(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||_r(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _r(s,e){return s.x===e.x&&s.y===e.y}function Qf(s,e,t,n){let i=ba(Rt(s,e,t)),r=ba(Rt(s,e,n)),o=ba(Rt(t,n,s)),a=ba(Rt(t,n,e));return!!(i!==r&&o!==a||i===0&&Sa(s,t,e)||r===0&&Sa(s,n,e)||o===0&&Sa(t,s,n)||a===0&&Sa(t,e,n))}function Sa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ba(s){return s>0?1:s<0?-1:0}function gm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vo(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function xm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ed(s,e){let t=Vl(s.i,s.x,s.y),n=Vl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ju(s,e,t,n){let i=Vl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Hl=class{static triangulate(e,t,n=2){return nm(e,t,n)}},ai=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$u(e),ju(n,e);let o=e.length;t.forEach($u);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ju(n,t[l]);let a=Hl.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $u(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ju(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ti=class s extends $e{constructor(e=new en([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new He(i,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vm,y,_=!1,A,M,w,R;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,A=p.computeFrenetFrames(h,!1),M=new L,w=new L,R=new L),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(c),b=S.shape,I=S.holes;if(!ai.isClockWise(b)){b=b.reverse();for(let re=0,te=I.length;re<te;re++){let ee=I[re];ai.isClockWise(ee)&&(I[re]=ee.reverse())}}function V(re){let ee=10000000000000001e-36,j=re[0];for(let xe=1;xe<=re.length;xe++){let pe=xe%re.length,be=re[pe],ke=be.x-j.x,J=be.y-j.y,E=ke*ke+J*J,T=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(j.x),Math.abs(j.y)),G=ee*T*T;if(E<=G){re.splice(pe,1),xe--;continue}j=be}}V(b),I.forEach(V);let q=I.length,X=b;for(let re=0;re<q;re++){let te=I[re];b=b.concat(te)}function O(re,te,ee){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(te,ee)}let se=b.length;function W(re,te,ee){let j,xe,pe,be=re.x-te.x,ke=re.y-te.y,J=ee.x-re.x,E=ee.y-re.y,T=be*be+ke*ke,G=be*E-ke*J;if(Math.abs(G)>Number.EPSILON){let ie=Math.sqrt(T),k=Math.sqrt(J*J+E*E),Z=te.x-ke/ie,we=te.y+be/ie,me=ee.x-E/k,Te=ee.y+J/k,Ce=((me-Z)*E-(Te-we)*J)/(be*E-ke*J);j=Z+be*Ce-re.x,xe=we+ke*Ce-re.y;let ge=j*j+xe*xe;if(ge<=2)return new ve(j,xe);pe=Math.sqrt(ge/2)}else{let ie=!1;be>Number.EPSILON?J>Number.EPSILON&&(ie=!0):be<-Number.EPSILON?J<-Number.EPSILON&&(ie=!0):Math.sign(ke)===Math.sign(E)&&(ie=!0),ie?(j=-ke,xe=be,pe=Math.sqrt(T)):(j=be,xe=ke,pe=Math.sqrt(T/2))}return new ve(j/pe,xe/pe)}let F=[];for(let re=0,te=X.length,ee=te-1,j=re+1;re<te;re++,ee++,j++)ee===te&&(ee=0),j===te&&(j=0),F[re]=W(X[re],X[ee],X[j]);let H=[],ne,ue=F.concat();for(let re=0,te=q;re<te;re++){let ee=I[re];ne=[];for(let j=0,xe=ee.length,pe=xe-1,be=j+1;j<xe;j++,pe++,be++)pe===xe&&(pe=0),be===xe&&(be=0),ne[j]=W(ee[j],ee[pe],ee[be]);H.push(ne),ue=ue.concat(ne)}let ae;if(m===0)ae=ai.triangulateShape(X,I);else{let re=[],te=[];for(let ee=0;ee<m;ee++){let j=ee/m,xe=d*Math.cos(j*Math.PI/2),pe=g*Math.sin(j*Math.PI/2)+x;for(let be=0,ke=X.length;be<ke;be++){let J=O(X[be],F[be],pe);_e(J.x,J.y,-xe),j===0&&re.push(J)}for(let be=0,ke=q;be<ke;be++){let J=I[be];ne=H[be];let E=[];for(let T=0,G=J.length;T<G;T++){let ie=O(J[T],ne[T],pe);_e(ie.x,ie.y,-xe),j===0&&E.push(ie)}j===0&&te.push(E)}}ae=ai.triangulateShape(re,te)}let z=ae.length,U=g+x;for(let re=0;re<se;re++){let te=f?O(b[re],ue[re],U):b[re];_?(w.copy(A.normals[0]).multiplyScalar(te.x),M.copy(A.binormals[0]).multiplyScalar(te.y),R.copy(y[0]).add(w).add(M),_e(R.x,R.y,R.z)):_e(te.x,te.y,0)}for(let re=1;re<=h;re++)for(let te=0;te<se;te++){let ee=f?O(b[te],ue[te],U):b[te];_?(w.copy(A.normals[re]).multiplyScalar(ee.x),M.copy(A.binormals[re]).multiplyScalar(ee.y),R.copy(y[re]).add(w).add(M),_e(R.x,R.y,R.z)):_e(ee.x,ee.y,u/h*re)}for(let re=m-1;re>=0;re--){let te=re/m,ee=d*Math.cos(te*Math.PI/2),j=g*Math.sin(te*Math.PI/2)+x;for(let xe=0,pe=X.length;xe<pe;xe++){let be=O(X[xe],F[xe],j);_e(be.x,be.y,u+ee)}for(let xe=0,pe=I.length;xe<pe;xe++){let be=I[xe];ne=H[xe];for(let ke=0,J=be.length;ke<J;ke++){let E=O(be[ke],ne[ke],j);_?_e(E.x,E.y+y[h-1].y,y[h-1].x+ee):_e(E.x,E.y,u+ee)}}}D(),Q();function D(){let re=i.length/3;if(f){let te=0,ee=se*te;for(let j=0;j<z;j++){let xe=ae[j];Ae(xe[2]+ee,xe[1]+ee,xe[0]+ee)}te=h+m*2,ee=se*te;for(let j=0;j<z;j++){let xe=ae[j];Ae(xe[0]+ee,xe[1]+ee,xe[2]+ee)}}else{for(let te=0;te<z;te++){let ee=ae[te];Ae(ee[2],ee[1],ee[0])}for(let te=0;te<z;te++){let ee=ae[te];Ae(ee[0]+se*h,ee[1]+se*h,ee[2]+se*h)}}n.addGroup(re,i.length/3-re,0)}function Q(){let re=i.length/3,te=0;fe(X,te),te+=X.length;for(let ee=0,j=I.length;ee<j;ee++){let xe=I[ee];fe(xe,te),te+=xe.length}n.addGroup(re,i.length/3-re,1)}function fe(re,te){let ee=re.length;for(;--ee>=0;){let j=ee,xe=ee-1;xe<0&&(xe=re.length-1);for(let pe=0,be=h+m*2;pe<be;pe++){let ke=se*pe,J=se*(pe+1),E=te+j+ke,T=te+xe+ke,G=te+xe+J,ie=te+j+J;ze(E,T,G,ie)}}}function _e(re,te,ee){l.push(re),l.push(te),l.push(ee)}function Ae(re,te,ee){We(re),We(te),We(ee);let j=i.length/3,xe=v.generateTopUV(n,i,j-3,j-2,j-1);P(xe[0]),P(xe[1]),P(xe[2])}function ze(re,te,ee,j){We(re),We(te),We(j),We(te),We(ee),We(j);let xe=i.length/3,pe=v.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);P(pe[0]),P(pe[1]),P(pe[3]),P(pe[1]),P(pe[2]),P(pe[3])}function We(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function P(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new za[i.type]().fromJSON(i)),new s(n,e.options)}},vm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(f,1-g),new ve(x,1-p)]:[new ve(a,1-l),new ve(h,1-u),new ve(d,1-g),new ve(m,1-p)]}};function ym(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var As=class s extends $e{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new ve,d=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*i,_=Math.sin(y),A=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*A,o.push(u.x,u.y,u.z),f.x=v/t,f.y=M/(e.length-1),a.push(f.x,f.y);let w=l[3*M+0]*_,R=l[3*M+1],S=l[3*M+0]*A;c.push(w,R,S)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,A=_,M=_+e.length,w=_+e.length+1,R=_+1;r.push(A,M,R),r.push(w,R,M)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Ft=class s extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),A=v+1+c*(p+1),M=v+1+c*p;d.push(y,_,M),d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class s extends $e{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new L,g=new ve;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,_=v+n+1,A=v+n+2,M=v+1;a.push(y,_,M),a.push(_,A,M)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Es=class s extends $e{constructor(e=new en([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(i,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;ai.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];ai.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=ai.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],y=v[0]+u,_=v[1]+u,A=v[2]+u;n.push(y,_,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Mm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ht=class s extends $e{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(i+M*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+M*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],A=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,M),(p!==n-1||l<Math.PI)&&d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mo=class s extends $e{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,v=(i+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Oi=class s extends $e{constructor(e=new go(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ve,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],A=o.binormals[y];for(let M=0;M<=i;M++){let w=M/i*Math.PI*2,R=Math.sin(w),S=-Math.cos(w);l.x=S*_.x+R*A.x,l.y=S*_.y+R*A.y,l.z=S*_.z+R*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let A=(i+1)*(y-1)+(_-1),M=(i+1)*y+(_-1),w=(i+1)*y+_,R=(i+1)*(y-1)+_;g.push(A,M,R),g.push(M,w,R)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pt=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Va=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var So=class extends li{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ta(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Sm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function td(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,a=2*t-n;break;case Ol:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=e,l=2*n-t;break;case Ol:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[c+A]+y*o[l+A]+_*o[u+A];return r}},Wa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Sm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ms;var zi=class extends _n{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ys;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};bo.prototype.ValueTypeName="color";var fi=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="number";var qa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)St.slerpFlat(r,0,o,c-a,o,c,l);return r}},di=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ys;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};pi.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,n=[],i=Ff){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(wm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=bm(l);l=Qu(l,1,h),c=Qu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];td(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new fi(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(pi,d+".position",f,"pos",i),n(di,d+".quaternion",f,"rot",i),n(pi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return bo;case"quaternion":return di;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tm(s.type);if(s.times===void 0){let t=[],n=[];td(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ya=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nd=new Ya,mi=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Gl=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:i});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let M=0,w=h.length;M<w;M++){let R=h[M];R.onProgress&&R.onProgress(A)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Gl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ci.add(`file:${e}`,c);let h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,Za=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=or.get(o);u===void 0&&(u=[],or.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=hr("img");function l(){h(),t&&t(this);let u=or.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ci.remove(`image:${e}`);let f=or.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var gi=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,o=new Za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Rs=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vi=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pl=new Je,ef=new L,tf=new L,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wl=class extends wo{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ao=class extends Rs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nf=new Je,Yr=new L,Ll=new L,Xl=class extends wo{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yr),Ll.copy(n.position),Ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ll),n.updateMatrixWorld(),i.makeTranslation(-Yr.x,-Yr.y,-Yr.z),nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf,n.coordinateSystem,n.reversedDepth)}},dn=class extends Rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cs=class extends so{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=class extends wo{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kt=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dl=new WeakMap,Eo=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Dl.has(o)===!0)i&&i(Dl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Dl.set(l,c),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ka=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",Am=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Em="[^"+gh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Lm=new RegExp("^"+Rm+Cm+Im+Pm+"$"),Dm=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Yl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var sf=new Je,Ro=class{constructor(e,t,n=0,i=1/0){this.ray=new is(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zl(e[i],this,n,t);return n.sort(rf),n}};function rf(s,e){return s.distance-e.distance}function Zl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Zl(r[o],e,t,!0)}}var Co=class extends hi{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ve(n),i=new Ve(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new $e;h.setAttribute("position",new He(l,3)),h.setAttribute("color",new He(c,3));let u=new li({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function _h(s,e,t,n){let i=Um(n);switch(t){case rh:return s*e;case cs:return s*e/i.components*i.byteLength;case lc:return s*e/i.components*i.byteLength;case ah:return s*e*2/i.components*i.byteLength;case hc:return s*e*2/i.components*i.byteLength;case oh:return s*e*3/i.components*i.byteLength;case Cn:return s*e*4/i.components*i.byteLength;case uc:return s*e*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(s,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(s,8)*Math.max(e,8)/2;case gc:case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Uc:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(s){switch(s){case ni:case th:return{byteLength:1,components:1};case Sr:case nh:case as:return{byteLength:2,components:1};case ac:case cc:return{byteLength:2,components:4};case os:case oc:case Vn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ad(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,l1=`#define TOON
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
}`,h1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:Zm,bsdfs:Km,iridescence_fragment:Jm,bumpmap_pars_fragment:$m,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:c0,displacementmap_pars_vertex:l0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:w0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:E0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:K0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:cg,iridescence_pars_fragment:lg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:vg,shadowmap_vertex:yg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:bg,skinning_vertex:Tg,skinnormal_vertex:wg,specularmap_fragment:Ag,specularmap_pars_fragment:Eg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Ig,transmission_pars_fragment:Pg,uv_pars_fragment:Lg,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:zg,cube_vert:kg,cube_frag:Vg,depth_vert:Hg,depth_frag:Gg,distanceRGBA_vert:Wg,distanceRGBA_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Kg,meshbasic_vert:Jg,meshbasic_frag:$g,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:o1,meshphysical_frag:a1,meshtoon_vert:c1,meshtoon_frag:l1,points_vert:h1,points_frag:u1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},Be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},_i={basic:{uniforms:nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:nn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:nn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:nn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:nn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:nn([Be.points,Be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:nn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:nn([Be.common,Be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:nn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:nn([Be.sprite,Be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:nn([Be.common,Be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:nn([Be.lights,Be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};_i.physical={uniforms:nn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Vc={r:0,b:0,g:0},Us=new hn,g1=new Je;function x1(s,e,t,n,i,r,o){let a=new Ve(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===Io)?(h===void 0&&(h=new je(new Bt(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Ds(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Us.copy(_.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(Us)),h.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new je(new Ft(2,2),new ht({name:"BackgroundMaterial",uniforms:Ds(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Vc,ph(s)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function _1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,I,N,V,q){let X=!1,O=u(V,N,I);r!==O&&(r=O,c(r.object)),X=d(b,V,N,q),X&&g(b,V,N,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(b,I,N,V),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,N){let V=N.wireframe===!0,q=n[b.id];q===void 0&&(q={},n[b.id]=q);let X=q[I.id];X===void 0&&(X={},q[I.id]=X);let O=X[V];return O===void 0&&(O=f(l()),X[V]=O),O}function f(b){let I=[],N=[],V=[];for(let q=0;q<t;q++)I[q]=0,N[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,I,N,V){let q=r.attributes,X=I.attributes,O=0,se=N.getAttributes();for(let W in se)if(se[W].location>=0){let H=q[W],ne=X[W];if(ne===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),H===void 0||H.attribute!==ne||ne&&H.data!==ne.data)return!0;O++}return r.attributesNum!==O||r.index!==V}function g(b,I,N,V){let q={},X=I.attributes,O=0,se=N.getAttributes();for(let W in se)if(se[W].location>=0){let H=X[W];H===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));let ne={};ne.attribute=H,H&&H.data&&(ne.data=H.data),q[W]=ne,O++}r.attributes=q,r.attributesNum=O,r.index=V}function x(){let b=r.newAttributes;for(let I=0,N=b.length;I<N;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let N=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;N[b]=1,V[b]===0&&(s.enableVertexAttribArray(b),V[b]=1),q[b]!==I&&(s.vertexAttribDivisor(b,I),q[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let N=0,V=I.length;N<V;N++)I[N]!==b[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function y(b,I,N,V,q,X,O){O===!0?s.vertexAttribIPointer(b,I,N,q,X):s.vertexAttribPointer(b,I,N,V,q,X)}function _(b,I,N,V){x();let q=V.attributes,X=N.getAttributes(),O=I.defaultAttributeValues;for(let se in X){let W=X[se];if(W.location>=0){let F=q[se];if(F===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let H=F.normalized,ne=F.itemSize,ue=e.get(F);if(ue===void 0)continue;let ae=ue.buffer,z=ue.type,U=ue.bytesPerElement,D=z===s.INT||z===s.UNSIGNED_INT||F.gpuType===oc;if(F.isInterleavedBufferAttribute){let Q=F.data,fe=Q.stride,_e=F.offset;if(Q.isInstancedInterleavedBuffer){for(let Ae=0;Ae<W.locationSize;Ae++)p(W.location+Ae,Q.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ae=0;Ae<W.locationSize;Ae++)m(W.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Ae=0;Ae<W.locationSize;Ae++)y(W.location+Ae,ne/W.locationSize,z,H,fe*U,(_e+ne/W.locationSize*Ae)*U,D)}else{if(F.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)p(W.location+Q,F.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Q=0;Q<W.locationSize;Q++)y(W.location+Q,ne/W.locationSize,z,H,ne*U,ne/W.locationSize*Q*U,D)}}else if(O!==void 0){let H=O[se];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(W.location,H);break;case 3:s.vertexAttrib3fv(W.location,H);break;case 4:s.vertexAttrib4fv(W.location,H);break;default:s.vertexAttrib1fv(W.location,H)}}}}v()}function A(){R();for(let b in n){let I=n[b];for(let N in I){let V=I[N];for(let q in V)h(V[q].object),delete V[q];delete I[N]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let N in I){let V=I[N];for(let q in V)h(V[q].object),delete V[q];delete I[N]}delete n[b.id]}function w(b){for(let I in n){let N=n[I];if(N[b.id]===void 0)continue;let V=N[b.id];for(let q in V)h(V[q].object),delete V[q];delete N[b.id]}}function R(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function v1(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Cn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ni&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vn&&!R)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function M1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Bn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let A=0;A!==y;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function S1(s){let e=new WeakMap;function t(o,a){return a===yr?o.mapping=Is:a===sc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yr||a===sc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Da(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Er=4,id=[.125,.215,.35,.446,.526,.582],Os=20,vh=new Cs,sd=new Ve,yh=null,Mh=0,Sh=0,bh=!1,Fs=(1+Math.sqrt(5))/2,Ar=1/Fs,rd=[new L(-Fs,Ar,0),new L(Fs,Ar,0),new L(-Ar,0,Fs),new L(Ar,0,Fs),new L(0,Fs,-Ar),new L(0,Fs,Ar),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],b1=new L,Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=b1}=r;yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,Mh,Sh),this._renderer.xr.enabled=bh,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:as,format:Cn,colorSpace:Zt,depthBuffer:!1},i=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T1(r)),this._blurMaterial=w1(r,e,t)}return i}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,i,r){let l=new yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(sd),u.toneMapping=Wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new tt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new je(new Bt,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(sd),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;Hc(i,_*A,y>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Is||e.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Hc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rd[(i-r-1)%rd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Os;m>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Os}`);let p=[],v=0;for(let w=0;w<Os;++w){let R=w/x,S=Math.exp(-R*R/2);p.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[i],A=3*_*(i>y-Er?i-y+Er:0),M=4*(this._cubeSize-_);Hc(t,A,M,3*_,2*_),l.setRenderTarget(t),l.render(u,vh)}};function T1(s){let e=[],t=[],n=[],i=s,r=s-Er+1+id.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Er?l=id[o-s+Er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,R=M>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(S,x*g*M),y.set(f,m*g*M);let b=[M,M,M,M,M,M];_.set(b,p*g*M)}let A=new $e;A.setAttribute("position",new wt(v,x)),A.setAttribute("uv",new wt(y,m)),A.setAttribute("faceIndex",new wt(_,p)),e.push(A),i>Er&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function od(s,e,t){let n=new kn(s,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function w1(s,e,t){let n=new Float32Array(Os),i=new L(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ad(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function cd(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function A1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yr||l===sc,h=l===Is||l===Ps;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wc(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Wc(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R1(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],M=v[y+1],w=v[y+2];f.push(A,M,M,w,w,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,M=y+1,w=y+2;f.push(A,M,M,w,w,A)}}else return;let m=new(dh(f)?io:no)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function C1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function P1(s,e,t){let n=new WeakMap,i=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*A*4*u),w=new to(M,_,A,u);w.type=Vn,w.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let I=m[b],N=p[b],V=v[b],q=_*A*4*b;for(let X=0;X<I.count;X++){let O=X*R;d===!0&&(i.fromBufferAttribute(I,X),M[q+O+0]=i.x,M[q+O+1]=i.y,M[q+O+2]=i.z,M[q+O+3]=0),g===!0&&(i.fromBufferAttribute(N,X),M[q+O+4]=i.x,M[q+O+5]=i.y,M[q+O+6]=i.z,M[q+O+7]=0),x===!0&&(i.fromBufferAttribute(V,X),M[q+O+8]=i.x,M[q+O+9]=i.y,M[q+O+10]=i.z,M[q+O+11]=V.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new ve(_,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function L1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ed=new Vt,ld=new ho(1,1),Rd=new to,Cd=new Pa,Id=new ro,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function Cr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qc(s,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function D1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function U1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function N1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function F1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function O1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;pd.set(n),s.uniformMatrix2fv(this.addr,!1,pd),Wt(t,n)}}function B1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;dd.set(n),s.uniformMatrix3fv(this.addr,!1,dd),Wt(t,n)}}function z1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;fd.set(n),s.uniformMatrix4fv(this.addr,!1,fd),Wt(t,n)}}function k1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function V1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function H1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function G1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function W1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function X1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function Y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function Z1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=hh,r=ld):r=Ed,t.setTexture2D(e||r,i)}function K1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cd,i)}function J1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Id,i)}function $1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function j1(s){switch(s){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(s,e){s.uniform1fv(this.addr,e)}function ex(s,e){let t=Cr(e,this.size,2);s.uniform2fv(this.addr,t)}function tx(s,e){let t=Cr(e,this.size,3);s.uniform3fv(this.addr,t)}function nx(s,e){let t=Cr(e,this.size,4);s.uniform4fv(this.addr,t)}function ix(s,e){let t=Cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sx(s,e){let t=Cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rx(s,e){let t=Cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ox(s,e){s.uniform1iv(this.addr,e)}function ax(s,e){s.uniform2iv(this.addr,e)}function cx(s,e){s.uniform3iv(this.addr,e)}function lx(s,e){s.uniform4iv(this.addr,e)}function hx(s,e){s.uniform1uiv(this.addr,e)}function ux(s,e){s.uniform2uiv(this.addr,e)}function fx(s,e){s.uniform3uiv(this.addr,e)}function dx(s,e){s.uniform4uiv(this.addr,e)}function px(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ed,r[o])}function mx(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cd,r[o])}function gx(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Id,r[o])}function xx(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function _x(s){switch(s){case 5126:return Q1;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function md(s,e){s.seq.push(e),s.map[e.id]=e}function vx(s,e,t){let n=s.name,i=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){md(t,c===void 0?new wh(a,s,e):new Ah(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Eh(a),md(t,u)),t=u}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);vx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function gd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var yx=37297,Mx=0;function Sx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xd=new et;function bx(s){dt._getMatrix(xd,dt.workingColorSpace,s);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Qr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _d(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sx(s.getShaderSource(e),a)}else return r}function Tx(s,e){let t=bx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wx(s,e){let t;switch(e){case Rf:t="Linear";break;case Cf:t="Reinhard";break;case If:t="Cineon";break;case Pf:t="ACESFilmic";break;case Df:t="AgX";break;case Uf:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new L;function Ax(){dt.getLuminanceCoefficients(Gc);let s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Rx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fo(s){return s!==""}function vd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(s){return s.replace(Ix,Lx)}var Px=new Map;function Lx(s,e){let t=rt[e];if(t===void 0){let n=Px.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(Dx,Ux)}function Ux(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Nx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ja?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ox(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function Bx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Ef:e="ENVMAP_BLENDING_ADD";break}return e}function zx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nx(t),c=Fx(t),h=Ox(t),u=Bx(t),f=zx(t),d=Ex(t),g=Rx(r),x=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Rh(o),o=vd(o,t),o=yd(o,t),a=Rh(a),a=vd(a,t),a=yd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,A=gd(i,i.VERTEX_SHADER,y),M=gd(i,i.FRAGMENT_SHADER,_);i.attachShader(x,A),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(I){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(A)||"",q=i.getShaderInfoLog(M)||"",X=N.trim(),O=V.trim(),se=q.trim(),W=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,M);else{let H=_d(i,A,"vertex"),ne=_d(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+H+`
`+ne)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||se==="")&&(F=!1);F&&(I.diagnostics={runnable:W,programLog:X,vertexShader:{log:O,prefix:m},fragmentShader:{log:se,prefix:p}})}i.deleteShader(A),i.deleteShader(M),R=new Rr(i,x),S=Cx(i,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,yx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}var Vx=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Hx(s,e,t,n,i,r,o){let a=new dr,l=new Ch,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,I,N,V){let q=N.fog,X=V.geometry,O=S.isMeshStandardMaterial?N.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),W=se&&se.mapping===Io?se.image.height:null,F=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let H=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=H!==void 0?H.length:0,ue=0;X.morphAttributes.position!==void 0&&(ue=1),X.morphAttributes.normal!==void 0&&(ue=2),X.morphAttributes.color!==void 0&&(ue=3);let ae,z,U,D;if(F){let nt=_i[F];ae=nt.vertexShader,z=nt.fragmentShader}else ae=S.vertexShader,z=S.fragmentShader,l.update(S),U=l.getVertexShaderID(S),D=l.getFragmentShaderID(S);let Q=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),_e=V.isInstancedMesh===!0,Ae=V.isBatchedMesh===!0,ze=!!S.map,We=!!S.matcap,P=!!se,re=!!S.aoMap,te=!!S.lightMap,ee=!!S.bumpMap,j=!!S.normalMap,xe=!!S.displacementMap,pe=!!S.emissiveMap,be=!!S.metalnessMap,ke=!!S.roughnessMap,J=S.anisotropy>0,E=S.clearcoat>0,T=S.dispersion>0,G=S.iridescence>0,ie=S.sheen>0,k=S.transmission>0,Z=J&&!!S.anisotropyMap,we=E&&!!S.clearcoatMap,me=E&&!!S.clearcoatNormalMap,Te=E&&!!S.clearcoatRoughnessMap,Ce=G&&!!S.iridescenceMap,ge=G&&!!S.iridescenceThicknessMap,Re=ie&&!!S.sheenColorMap,Fe=ie&&!!S.sheenRoughnessMap,Ue=!!S.specularMap,Ee=!!S.specularColorMap,Ke=!!S.specularIntensityMap,B=k&&!!S.transmissionMap,Me=k&&!!S.thicknessMap,Le=!!S.gradientMap,Ne=!!S.alphaMap,Se=S.alphaTest>0,de=!!S.alphaHash,Oe=!!S.extensions,Xe=Wi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xe=s.toneMapping);let at={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:z,defines:S.defines,customVertexShaderID:U,customFragmentShaderID:D,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&V._colorsTexture!==null,instancing:_e,instancingColor:_e&&V.instanceColor!==null,instancingMorph:_e&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Zt,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:We,envMap:P,envMapMode:P&&se.mapping,envMapCubeUVHeight:W,aoMap:re,lightMap:te,bumpMap:ee,normalMap:j,displacementMap:f&&xe,emissiveMap:pe,normalMapObjectSpace:j&&S.normalMapType===zf,normalMapTangentSpace:j&&S.normalMapType===lh,metalnessMap:be,roughnessMap:ke,anisotropy:J,anisotropyMap:Z,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:me,clearcoatRoughnessMap:Te,dispersion:T,iridescence:G,iridescenceMap:Ce,iridescenceThicknessMap:ge,sheen:ie,sheenColorMap:Re,sheenRoughnessMap:Fe,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:Ke,transmission:k,transmissionMap:B,thicknessMap:Me,gradientMap:Le,opaque:S.transparent===!1&&S.blending===_s&&S.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Se,alphaHash:de,combine:S.combine,mapUv:ze&&x(S.map.channel),aoMapUv:re&&x(S.aoMap.channel),lightMapUv:te&&x(S.lightMap.channel),bumpMapUv:ee&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:xe&&x(S.displacementMap.channel),emissiveMapUv:pe&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:ke&&x(S.roughnessMap.channel),anisotropyMapUv:Z&&x(S.anisotropyMap.channel),clearcoatMapUv:we&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(S.sheenRoughnessMap.channel),specularMapUv:Ue&&x(S.specularMap.channel),specularColorMapUv:Ee&&x(S.specularColorMap.channel),specularIntensityMapUv:Ke&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:Me&&x(S.thicknessMap.channel),alphaMapUv:Ne&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(j||J),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(ze||Ne),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],I;if(b){let N=_i[b];I=kc.clone(N.uniforms)}else I=S.uniforms;return I}function A(S,b){let I;for(let N=0,V=h.length;N<V;N++){let q=h[N];if(q.cacheKey===b){I=q,++I.usedTimes;break}}return I===void 0&&(I=new kx(s,b,S,r),h.push(I)),I}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:R}}function Gx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Wx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Td(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Wx),n.length>1&&n.sort(f||bd),i.length>1&&i.sort(f||bd)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Xx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Td,s.set(n,[o])):i>=r.length?(o=new Td,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function qx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Yx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Zx=0;function Kx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jx(s){let e=new qx,t=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,A=0,M=0,w=0;c.sort(Kx);for(let S=0,b=c.length;S<b;S++){let I=c[S],N=I.color,V=I.intensity,q=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*V,u+=N.g*V,f+=N.b*V;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],V);w++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let se=I.shadow,W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=O,d++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(N).multiplyScalar(V),O.distance=q,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[x]=O;let se=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,se.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[x]=se.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(N).multiplyScalar(V),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let se=I.shadow,W=t.get(I);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(V),O.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=w,n.version=Zx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function wd(s){let e=new Jx(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $x(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new wd(s),e.set(i,[a])):r>=o.length?(a=new wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function e_(s,e,t){let n=new gr,i=new ve,r=new ve,o=new ot,a=new Va({depthPacking:Bf}),l=new Ha,c={},h=t.maxTextureSize,u={[jn]:Jt,[Jt]:jn,[Lt]:Lt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(M,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=p!==xi&&this.type===xi,q=p===xi&&this.type!==xi;for(let X=0,O=M.length;X<O;X++){let se=M[X],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let F=W.getFrameExtents();if(i.multiply(F),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,W.mapSize.y=r.y)),W.map===null||V===!0||q===!0){let ne=this.type!==xi?{minFilter:Yt,magFilter:Yt}:{};W.map!==null&&W.map.dispose(),W.map=new kn(i.x,i.y,ne),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let H=W.getViewportCount();for(let ne=0;ne<H;ne++){let ue=W.getViewport(ne);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),N.viewport(o),W.updateMatrices(se,ne),n=W.getFrustum(),_(w,R,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&v(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,I)};function v(M,w){let R=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new kn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,R,d,x,null)}function y(M,w,R,S){let b=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=b.uuid,V=w.uuid,q=c[N];q===void 0&&(q={},c[N]=q);let X=q[V];X===void 0&&(X=b.clone(),q[V]=X,w.addEventListener("dispose",A)),b=X}if(b.visible=w.visible,b.wireframe=w.wireframe,S===xi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=R}return b}function _(M,w,R,S,b){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===xi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let V=e.update(M),q=M.material;if(Array.isArray(q)){let X=V.groups;for(let O=0,se=X.length;O<se;O++){let W=X[O],F=q[W.materialIndex];if(F&&F.visible){let H=y(M,F,S,b);M.onBeforeShadow(s,M,w,R,V,H,W),s.renderBufferDirect(R,null,V,H,M,W),M.onAfterShadow(s,M,w,R,V,H,W)}}}else if(q.visible){let X=y(M,q,S,b);M.onBeforeShadow(s,M,w,R,V,X,null),s.renderBufferDirect(R,null,V,X,M,null),M.onAfterShadow(s,M,w,R,V,X,null)}}let N=M.children;for(let V=0,q=N.length;V<q;V++)_(N[V],w,R,S,b)}function A(M){M.target.removeEventListener("dispose",A);for(let R in c){let S=c[R],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var t_={[$a]:ja,[Qa]:nc,[ec]:ic,[vs]:tc,[ja]:$a,[nc]:Qa,[ic]:ec,[tc]:vs};function n_(s,e){function t(){let B=!1,Me=new ot,Le=null,Ne=new ot(0,0,0,0);return{setMask:function(Se){Le!==Se&&!B&&(s.colorMask(Se,Se,Se,Se),Le=Se)},setLocked:function(Se){B=Se},setClear:function(Se,de,Oe,Xe,at){at===!0&&(Se*=Xe,de*=Xe,Oe*=Xe),Me.set(Se,de,Oe,Xe),Ne.equals(Me)===!1&&(s.clearColor(Se,de,Oe,Xe),Ne.copy(Me))},reset:function(){B=!1,Le=null,Ne.set(-1,0,0,0)}}}function n(){let B=!1,Me=!1,Le=null,Ne=null,Se=null;return{setReversed:function(de){if(Me!==de){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Me=de;let Xe=Se;Se=null,this.setClear(Xe)}},getReversed:function(){return Me},setTest:function(de){de?Q(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(de){Le!==de&&!B&&(s.depthMask(de),Le=de)},setFunc:function(de){if(Me&&(de=t_[de]),Ne!==de){switch(de){case $a:s.depthFunc(s.NEVER);break;case ja:s.depthFunc(s.ALWAYS);break;case Qa:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case ec:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case nc:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=de}},setLocked:function(de){B=de},setClear:function(de){Se!==de&&(Me&&(de=1-de),s.clearDepth(de),Se=de)},reset:function(){B=!1,Le=null,Ne=null,Se=null,Me=!1}}}function i(){let B=!1,Me=null,Le=null,Ne=null,Se=null,de=null,Oe=null,Xe=null,at=null;return{setTest:function(nt){B||(nt?Q(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(nt){Me!==nt&&!B&&(s.stencilMask(nt),Me=nt)},setFunc:function(nt,pn,on){(Le!==nt||Ne!==pn||Se!==on)&&(s.stencilFunc(nt,pn,on),Le=nt,Ne=pn,Se=on)},setOp:function(nt,pn,on){(de!==nt||Oe!==pn||Xe!==on)&&(s.stencilOp(nt,pn,on),de=nt,Oe=pn,Xe=on)},setLocked:function(nt){B=nt},setClear:function(nt){at!==nt&&(s.clearStencil(nt),at=nt)},reset:function(){B=!1,Me=null,Le=null,Ne=null,Se=null,de=null,Oe=null,Xe=null,at=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,M=null,w=new Ve(0,0,0),R=0,S=!1,b=null,I=null,N=null,V=null,q=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,se=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=se>=2);let F=null,H={},ne=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),ae=new ot().fromArray(ne),z=new ot().fromArray(ue);function U(B,Me,Le,Ne){let Se=new Uint8Array(4),de=s.createTexture();s.bindTexture(B,de),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Le;Oe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(Me,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(Me+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return de}let D={};D[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),D[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),D[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(vs),ee(!1),j(Kl),Q(s.CULL_FACE),re(Gi);function Q(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function fe(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function _e(B,Me){return u[B]!==Me?(s.bindFramebuffer(B,Me),u[B]=Me,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Me),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ae(B,Me){let Le=d,Ne=!1;if(B){Le=f.get(Me),Le===void 0&&(Le=[],f.set(Me,Le));let Se=B.textures;if(Le.length!==Se.length||Le[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Oe=Se.length;de<Oe;de++)Le[de]=s.COLOR_ATTACHMENT0+de;Le.length=Se.length,Ne=!0}}else Le[0]!==s.BACK&&(Le[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(Le)}function ze(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let We={[ns]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};We[uf]=s.MIN,We[ff]=s.MAX;let P={[df]:s.ZERO,[pf]:s.ONE,[mf]:s.SRC_COLOR,[Aa]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[vf]:s.DST_COLOR,[xf]:s.DST_ALPHA,[gf]:s.ONE_MINUS_SRC_COLOR,[Ea]:s.ONE_MINUS_SRC_ALPHA,[yf]:s.ONE_MINUS_DST_COLOR,[_f]:s.ONE_MINUS_DST_ALPHA,[Sf]:s.CONSTANT_COLOR,[bf]:s.ONE_MINUS_CONSTANT_COLOR,[Tf]:s.CONSTANT_ALPHA,[wf]:s.ONE_MINUS_CONSTANT_ALPHA};function re(B,Me,Le,Ne,Se,de,Oe,Xe,at,nt){if(B===Gi){x===!0&&(fe(s.BLEND),x=!1);return}if(x===!1&&(Q(s.BLEND),x=!0),B!==cf){if(B!==m||nt!==S){if((p!==ns||_!==ns)&&(s.blendEquation(s.FUNC_ADD),p=ns,_=ns),nt)switch(B){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Et:s.blendFunc(s.ONE,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Et:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,A=null,M=null,w.set(0,0,0),R=0,m=B,S=nt}return}Se=Se||Me,de=de||Le,Oe=Oe||Ne,(Me!==p||Se!==_)&&(s.blendEquationSeparate(We[Me],We[Se]),p=Me,_=Se),(Le!==v||Ne!==y||de!==A||Oe!==M)&&(s.blendFuncSeparate(P[Le],P[Ne],P[de],P[Oe]),v=Le,y=Ne,A=de,M=Oe),(Xe.equals(w)===!1||at!==R)&&(s.blendColor(Xe.r,Xe.g,Xe.b,at),w.copy(Xe),R=at),m=B,S=!1}function te(B,Me){B.side===Lt?fe(s.CULL_FACE):Q(s.CULL_FACE);let Le=B.side===Jt;Me&&(Le=!Le),ee(Le),B.blending===_s&&B.transparent===!1?re(Gi):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ne=B.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function j(B){B!==of?(Q(s.CULL_FACE),B!==I&&(B===Kl?s.cullFace(s.BACK):B===af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),I=B}function xe(B){B!==N&&(O&&s.lineWidth(B),N=B)}function pe(B,Me,Le){B?(Q(s.POLYGON_OFFSET_FILL),(V!==Me||q!==Le)&&(s.polygonOffset(Me,Le),V=Me,q=Le)):fe(s.POLYGON_OFFSET_FILL)}function be(B){B?Q(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function ke(B){B===void 0&&(B=s.TEXTURE0+X-1),F!==B&&(s.activeTexture(B),F=B)}function J(B,Me,Le){Le===void 0&&(F===null?Le=s.TEXTURE0+X-1:Le=F);let Ne=H[Le];Ne===void 0&&(Ne={type:void 0,texture:void 0},H[Le]=Ne),(Ne.type!==B||Ne.texture!==Me)&&(F!==Le&&(s.activeTexture(Le),F=Le),s.bindTexture(B,Me||D[B]),Ne.type=B,Ne.texture=Me)}function E(){let B=H[F];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(B){ae.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ae.copy(B))}function Fe(B){z.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),z.copy(B))}function Ue(B,Me){let Le=c.get(Me);Le===void 0&&(Le=new WeakMap,c.set(Me,Le));let Ne=Le.get(B);Ne===void 0&&(Ne=s.getUniformBlockIndex(Me,B.name),Le.set(B,Ne))}function Ee(B,Me){let Ne=c.get(Me).get(B);l.get(Me)!==Ne&&(s.uniformBlockBinding(Me,Ne,B.__bindingPointIndex),l.set(Me,Ne))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,H={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,M=null,w=new Ve(0,0,0),R=0,S=!1,b=null,I=null,N=null,V=null,q=null,ae.set(0,0,s.canvas.width,s.canvas.height),z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:fe,bindFramebuffer:_e,drawBuffers:Ae,useProgram:ze,setBlending:re,setMaterial:te,setFlipSided:ee,setCullFace:j,setLineWidth:xe,setPolygonOffset:pe,setScissorTest:be,activeTexture:ke,bindTexture:J,unbindTexture:E,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ce,texImage3D:ge,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:me,texStorage3D:Te,texSubImage2D:ie,texSubImage3D:k,compressedTexSubImage2D:Z,compressedTexSubImage3D:we,scissor:Re,viewport:Fe,reset:Ke}}function i_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,T){return d?new OffscreenCanvas(E,T):hr("canvas")}function x(E,T,G){let ie=1,k=J(E);if((k.width>G||k.height>G)&&(ie=G/Math.max(k.width,k.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(ie*k.width),we=Math.floor(ie*k.height);u===void 0&&(u=g(Z,we));let me=T?g(Z,we):u;return me.width=Z,me.height=we,me.getContext("2d").drawImage(E,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Z+"x"+we+")."),me}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(E,T,G,ie,k=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=T;if(T===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),T===s.RGBA){let we=k?Qr:dt.getTransfer(ie);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=we===Mt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(E,T){let G;return E?T===null||T===os||T===br?G=s.DEPTH24_STENCIL8:T===Vn?G=s.DEPTH32F_STENCIL8:T===Sr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===br?G=s.DEPTH_COMPONENT24:T===Vn?G=s.DEPTH_COMPONENT32F:T===Sr&&(G=s.DEPTH_COMPONENT16),G}function A(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Yt&&E.minFilter!==Ut?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function M(E){let T=E.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&h.delete(T)}function w(E){let T=E.target;T.removeEventListener("dispose",w),b(T)}function R(E){let T=n.get(E);if(T.__webglInit===void 0)return;let G=E.source,ie=f.get(G);if(ie){let k=ie[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&S(E),Object.keys(ie).length===0&&f.delete(G)}n.remove(E)}function S(E){let T=n.get(E);s.deleteTexture(T.__webglTexture);let G=E.source,ie=f.get(G);delete ie[T.__cacheKey],o.memory.textures--}function b(E){let T=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let k=0;k<T.__webglFramebuffer[ie].length;k++)s.deleteFramebuffer(T.__webglFramebuffer[ie][k]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=E.textures;for(let ie=0,k=G.length;ie<k;ie++){let Z=n.get(G[ie]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[ie])}n.remove(E)}let I=0;function N(){I=0}function V(){let E=I;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),I+=1,E}function q(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function X(E,T){let G=n.get(E);if(E.isVideoTexture&&be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let ie=E.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(G,E,T);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function O(E,T){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){D(G,E,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function se(E,T){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){D(G,E,T);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function W(E,T){let G=n.get(E);if(E.version>0&&G.__version!==E.version){Q(G,E,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let F={[kt]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},H={[Yt]:s.NEAREST,[rc]:s.NEAREST_MIPMAP_NEAREST,[Ls]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Mr]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},ne={[kf]:s.NEVER,[qf]:s.ALWAYS,[Vf]:s.LESS,[hh]:s.LEQUAL,[Hf]:s.EQUAL,[Xf]:s.GEQUAL,[Gf]:s.GREATER,[Wf]:s.NOTEQUAL};function ue(E,T){if(T.type===Vn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ut||T.magFilter===Mr||T.magFilter===Ls||T.magFilter===Rn||T.minFilter===Ut||T.minFilter===Mr||T.minFilter===Ls||T.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,F[T.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,F[T.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,F[T.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yt||T.minFilter!==Ls&&T.minFilter!==Rn||T.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ae(E,T){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",M));let ie=T.source,k=f.get(ie);k===void 0&&(k={},f.set(ie,k));let Z=q(T);if(Z!==E.__cacheKey){k[Z]===void 0&&(k[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),k[Z].usedTimes++;let we=k[E.__cacheKey];we!==void 0&&(k[E.__cacheKey].usedTimes--,we.usedTimes===0&&S(T)),E.__cacheKey=Z,E.__webglTexture=k[Z].texture}return G}function z(E,T,G){return Math.floor(Math.floor(E/G)/T)}function U(E,T,G,ie){let Z=E.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,ie,T.data);else{Z.sort((ge,Re)=>ge.start-Re.start);let we=0;for(let ge=1;ge<Z.length;ge++){let Re=Z[we],Fe=Z[ge],Ue=Re.start+Re.count,Ee=z(Fe.start,T.width,4),Ke=z(Re.start,T.width,4);Fe.start<=Ue+1&&Ee===Ke&&z(Fe.start+Fe.count-1,T.width,4)===Ee?Re.count=Math.max(Re.count,Fe.start+Fe.count-Re.start):(++we,Z[we]=Fe)}Z.length=we+1;let me=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),Ce=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ge=0,Re=Z.length;ge<Re;ge++){let Fe=Z[ge],Ue=Math.floor(Fe.start/4),Ee=Math.ceil(Fe.count/4),Ke=Ue%T.width,B=Math.floor(Ue/T.width),Me=Ee,Le=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Ke,B,Me,Le,G,ie,T.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function D(E,T,G){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);let k=ae(E,T),Z=T.source;t.bindTexture(ie,E.__webglTexture,s.TEXTURE0+G);let we=n.get(Z);if(Z.version!==we.__version||k===!0){t.activeTexture(s.TEXTURE0+G);let me=dt.getPrimaries(dt.workingColorSpace),Te=T.colorSpace===Xi?null:dt.getPrimaries(T.colorSpace),Ce=T.colorSpace===Xi||me===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ge=x(T.image,!1,i.maxTextureSize);ge=ke(T,ge);let Re=r.convert(T.format,T.colorSpace),Fe=r.convert(T.type),Ue=y(T.internalFormat,Re,Fe,T.colorSpace,T.isVideoTexture);ue(ie,T);let Ee,Ke=T.mipmaps,B=T.isVideoTexture!==!0,Me=we.__version===void 0||k===!0,Le=Z.dataReady,Ne=A(T,ge);if(T.isDepthTexture)Ue=_(T.format===Tr,T.type),Me&&(B?t.texStorage2D(s.TEXTURE_2D,1,Ue,ge.width,ge.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Re,Fe,null));else if(T.isDataTexture)if(Ke.length>0){B&&Me&&t.texStorage2D(s.TEXTURE_2D,Ne,Ue,Ke[0].width,Ke[0].height);for(let Se=0,de=Ke.length;Se<de;Se++)Ee=Ke[Se],B?Le&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Re,Fe,Ee.data):t.texImage2D(s.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Re,Fe,Ee.data);T.generateMipmaps=!1}else B?(Me&&t.texStorage2D(s.TEXTURE_2D,Ne,Ue,ge.width,ge.height),Le&&U(T,ge,Re,Fe)):t.texImage2D(s.TEXTURE_2D,0,Ue,ge.width,ge.height,0,Re,Fe,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Ue,Ke[0].width,Ke[0].height,ge.depth);for(let Se=0,de=Ke.length;Se<de;Se++)if(Ee=Ke[Se],T.format!==Cn)if(Re!==null)if(B){if(Le)if(T.layerUpdates.size>0){let Oe=_h(Ee.width,Ee.height,T.format,T.type);for(let Xe of T.layerUpdates){let at=Ee.data.subarray(Xe*Oe/Ee.data.BYTES_PER_ELEMENT,(Xe+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Xe,Ee.width,Ee.height,1,Re,at)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Ee.width,Ee.height,ge.depth,Re,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Ue,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Ee.width,Ee.height,ge.depth,Re,Fe,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,Ue,Ee.width,Ee.height,ge.depth,0,Re,Fe,Ee.data)}else{B&&Me&&t.texStorage2D(s.TEXTURE_2D,Ne,Ue,Ke[0].width,Ke[0].height);for(let Se=0,de=Ke.length;Se<de;Se++)Ee=Ke[Se],T.format!==Cn?Re!==null?B?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Re,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Le&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Re,Fe,Ee.data):t.texImage2D(s.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Re,Fe,Ee.data)}else if(T.isDataArrayTexture)if(B){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Ue,ge.width,ge.height,ge.depth),Le)if(T.layerUpdates.size>0){let Se=_h(ge.width,ge.height,T.format,T.type);for(let de of T.layerUpdates){let Oe=ge.data.subarray(de*Se/ge.data.BYTES_PER_ELEMENT,(de+1)*Se/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,ge.width,ge.height,1,Re,Fe,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,Fe,ge.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ge.width,ge.height,ge.depth,0,Re,Fe,ge.data);else if(T.isData3DTexture)B?(Me&&t.texStorage3D(s.TEXTURE_3D,Ne,Ue,ge.width,ge.height,ge.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,Fe,ge.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ge.width,ge.height,ge.depth,0,Re,Fe,ge.data);else if(T.isFramebufferTexture){if(Me)if(B)t.texStorage2D(s.TEXTURE_2D,Ne,Ue,ge.width,ge.height);else{let Se=ge.width,de=ge.height;for(let Oe=0;Oe<Ne;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Ue,Se,de,0,Re,Fe,null),Se>>=1,de>>=1}}else if(Ke.length>0){if(B&&Me){let Se=J(Ke[0]);t.texStorage2D(s.TEXTURE_2D,Ne,Ue,Se.width,Se.height)}for(let Se=0,de=Ke.length;Se<de;Se++)Ee=Ke[Se],B?Le&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Re,Fe,Ee):t.texImage2D(s.TEXTURE_2D,Se,Ue,Re,Fe,Ee);T.generateMipmaps=!1}else if(B){if(Me){let Se=J(ge);t.texStorage2D(s.TEXTURE_2D,Ne,Ue,Se.width,Se.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Fe,ge)}else t.texImage2D(s.TEXTURE_2D,0,Ue,Re,Fe,ge);m(T)&&p(ie),we.__version=Z.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Q(E,T,G){if(T.image.length!==6)return;let ie=ae(E,T),k=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+G);let Z=n.get(k);if(k.version!==Z.__version||ie===!0){t.activeTexture(s.TEXTURE0+G);let we=dt.getPrimaries(dt.workingColorSpace),me=T.colorSpace===Xi?null:dt.getPrimaries(T.colorSpace),Te=T.colorSpace===Xi||we===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let de=0;de<6;de++)!Ce&&!ge?Re[de]=x(T.image[de],!0,i.maxCubemapSize):Re[de]=ge?T.image[de].image:T.image[de],Re[de]=ke(T,Re[de]);let Fe=Re[0],Ue=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),Ke=y(T.internalFormat,Ue,Ee,T.colorSpace),B=T.isVideoTexture!==!0,Me=Z.__version===void 0||ie===!0,Le=k.dataReady,Ne=A(T,Fe);ue(s.TEXTURE_CUBE_MAP,T);let Se;if(Ce){B&&Me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Ke,Fe.width,Fe.height);for(let de=0;de<6;de++){Se=Re[de].mipmaps;for(let Oe=0;Oe<Se.length;Oe++){let Xe=Se[Oe];T.format!==Cn?Ue!==null?B?Le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,Xe.width,Xe.height,Ue,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,Ke,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,Xe.width,Xe.height,Ue,Ee,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,Ke,Xe.width,Xe.height,0,Ue,Ee,Xe.data)}}}else{if(Se=T.mipmaps,B&&Me){Se.length>0&&Ne++;let de=J(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,Ke,de.width,de.height)}for(let de=0;de<6;de++)if(ge){B?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Re[de].width,Re[de].height,Ue,Ee,Re[de].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,Re[de].width,Re[de].height,0,Ue,Ee,Re[de].data);for(let Oe=0;Oe<Se.length;Oe++){let at=Se[Oe].image[de].image;B?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,at.width,at.height,Ue,Ee,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,Ke,at.width,at.height,0,Ue,Ee,at.data)}}else{B?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue,Ee,Re[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,Ue,Ee,Re[de]);for(let Oe=0;Oe<Se.length;Oe++){let Xe=Se[Oe];B?Le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,Ue,Ee,Xe.image[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,Ke,Ue,Ee,Xe.image[de])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),Z.__version=k.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function fe(E,T,G,ie,k,Z){let we=r.convert(G.format,G.colorSpace),me=r.convert(G.type),Te=y(G.internalFormat,we,me,G.colorSpace),Ce=n.get(T),ge=n.get(G);if(ge.__renderTarget=T,!Ce.__hasExternalTextures){let Re=Math.max(1,T.width>>Z),Fe=Math.max(1,T.height>>Z);k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?t.texImage3D(k,Z,Te,Re,Fe,T.depth,0,we,me,null):t.texImage2D(k,Z,Te,Re,Fe,0,we,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,k,ge.__webglTexture,0,xe(T)):(k===s.TEXTURE_2D||k>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,k,ge.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(E,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,E),T.depthBuffer){let ie=T.depthTexture,k=ie&&ie.isDepthTexture?ie.type:null,Z=_(T.stencilBuffer,k),we=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=xe(T);pe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,Z,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,E)}else{let ie=T.textures;for(let k=0;k<ie.length;k++){let Z=ie[k],we=r.convert(Z.format,Z.colorSpace),me=r.convert(Z.type),Te=y(Z.internalFormat,we,me,Z.colorSpace),Ce=xe(T);G&&pe(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Te,T.width,T.height):pe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,Te,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Te,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let k=ie.__webglTexture,Z=xe(T);if(T.depthTexture.format===lr)pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0);else if(T.depthTexture.format===Tr)pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function ze(E){let T=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",k)};ie.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=ie}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ie=E.texture.mipmaps;ie&&ie.length>0?Ae(T.__webglFramebuffer[0],E):Ae(T.__webglFramebuffer,E)}else if(G){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[ie],E,!1);else{let k=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,Z)}}else{let ie=E.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,E,!1);else{let k=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(E,T,G){let ie=n.get(E);T!==void 0&&fe(ie.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ze(E)}function P(E){let T=E.texture,G=n.get(E),ie=n.get(T);E.addEventListener("dispose",w);let k=E.textures,Z=E.isWebGLCubeRenderTarget===!0,we=k.length>1;if(we||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let Te=0;Te<T.mipmaps.length;Te++)G.__webglFramebuffer[me][Te]=s.createFramebuffer()}else G.__webglFramebuffer[me]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)G.__webglFramebuffer[me]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(we)for(let me=0,Te=k.length;me<Te;me++){let Ce=n.get(k[me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&pe(E)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<k.length;me++){let Te=k[me];G.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[me]);let Ce=r.convert(Te.format,Te.colorSpace),ge=r.convert(Te.type),Re=y(Te.internalFormat,Ce,ge,Te.colorSpace,E.isXRRenderTarget===!0),Fe=xe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Re,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,G.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),ue(s.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)fe(G.__webglFramebuffer[me][Te],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else fe(G.__webglFramebuffer[me],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let me=0,Te=k.length;me<Te;me++){let Ce=k[me],ge=n.get(Ce),Re=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Re=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),ue(Re,Ce),fe(G.__webglFramebuffer,E,Ce,s.COLOR_ATTACHMENT0+me,Re,0),m(Ce)&&p(Re)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),ue(me,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)fe(G.__webglFramebuffer[Te],E,T,s.COLOR_ATTACHMENT0,me,Te);else fe(G.__webglFramebuffer,E,T,s.COLOR_ATTACHMENT0,me,0);m(T)&&p(me),t.unbindTexture()}E.depthBuffer&&ze(E)}function re(E){let T=E.textures;for(let G=0,ie=T.length;G<ie;G++){let k=T[G];if(m(k)){let Z=v(E),we=n.get(k).__webglTexture;t.bindTexture(Z,we),p(Z),t.unbindTexture()}}}let te=[],ee=[];function j(E){if(E.samples>0){if(pe(E)===!1){let T=E.textures,G=E.width,ie=E.height,k=s.COLOR_BUFFER_BIT,Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(E),me=T.length>1;if(me)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Te=E.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(k|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(k|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let ge=n.get(T[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,G,ie,0,0,G,ie,k,s.NEAREST),l===!0&&(te.length=0,ee.length=0,te.push(s.COLOR_ATTACHMENT0+Ce),E.depthBuffer&&E.resolveDepthBuffer===!1&&(te.push(Z),ee.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let ge=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function xe(E){return Math.min(i.maxSamples,E.samples)}function pe(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function be(E){let T=o.render.frame;h.get(E)!==T&&(h.set(E,T),E.update())}function ke(E,T){let G=E.colorSpace,ie=E.format,k=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Zt&&G!==Xi&&(dt.getTransfer(G)===Mt?(ie!==Cn||k!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function J(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=We,this.setupRenderTarget=P,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=pe}function s_(s,e){function t(n,i=Xi){let r,o=dt.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===ac)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return s.BYTE;if(n===nh)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===oc)return s.INT;if(n===os)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===as)return s.HALF_FLOAT;if(n===rh)return s.ALPHA;if(n===oh)return s.RGB;if(n===Cn)return s.RGBA;if(n===lr)return s.DEPTH_COMPONENT;if(n===Tr)return s.DEPTH_STENCIL;if(n===cs)return s.RED;if(n===lc)return s.RED_INTEGER;if(n===ah)return s.RG;if(n===hc)return s.RG_INTEGER;if(n===uc)return s.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===Uo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Uc||n===Nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ph,p={},v=t.getContextAttributes(),y=null,_=null,A=[],M=[],w=new ve,R=null,S=new yt;S.viewport=new ot;let b=new yt;b.viewport=new ot;let I=[S,b],N=new Ka,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let Q=A[D];return Q===void 0&&(Q=new pr,A[D]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(D){let Q=A[D];return Q===void 0&&(Q=new pr,A[D]=Q),Q.getGripSpace()},this.getHand=function(D){let Q=A[D];return Q===void 0&&(Q=new pr,A[D]=Q),Q.getHandSpace()};function X(D){let Q=M.indexOf(D.inputSource);if(Q===-1)return;let fe=A[Q];fe!==void 0&&(fe.update(D.inputSource,D.frame,c||o),fe.dispatchEvent({type:D.type,data:D.inputSource}))}function O(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",se);for(let D=0;D<A.length;D++){let Q=M[D];Q!==null&&(M[D]=null,A[D].disconnect(Q))}V=null,q=null,m.reset();for(let D in p)delete p[D];e.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,U.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",O),i.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,_e=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Tr:lr,_e=v.stencil?br:os);let ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new kn(f.textureWidth,f.textureHeight,{format:Cn,type:ni,depthTexture:new ho(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new kn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),U.setContext(i),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(D){for(let Q=0;Q<D.removed.length;Q++){let fe=D.removed[Q],_e=M.indexOf(fe);_e>=0&&(M[_e]=null,A[_e].disconnect(fe))}for(let Q=0;Q<D.added.length;Q++){let fe=D.added[Q],_e=M.indexOf(fe);if(_e===-1){for(let ze=0;ze<A.length;ze++)if(ze>=M.length){M.push(fe),_e=ze;break}else if(M[ze]===null){M[ze]=fe,_e=ze;break}if(_e===-1)break}let Ae=A[_e];Ae&&Ae.connect(fe)}}let W=new L,F=new L;function H(D,Q,fe){W.setFromMatrixPosition(Q.matrixWorld),F.setFromMatrixPosition(fe.matrixWorld);let _e=W.distanceTo(F),Ae=Q.projectionMatrix.elements,ze=fe.projectionMatrix.elements,We=Ae[14]/(Ae[10]-1),P=Ae[14]/(Ae[10]+1),re=(Ae[9]+1)/Ae[5],te=(Ae[9]-1)/Ae[5],ee=(Ae[8]-1)/Ae[0],j=(ze[8]+1)/ze[0],xe=We*ee,pe=We*j,be=_e/(-ee+j),ke=be*-ee;if(Q.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(ke),D.translateZ(be),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Ae[10]===-1)D.projectionMatrix.copy(Q.projectionMatrix),D.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let J=We+be,E=P+be,T=xe-ke,G=pe+(_e-ke),ie=re*P/E*J,k=te*P/E*J;D.projectionMatrix.makePerspective(T,G,ie,k,J,E),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ne(D,Q){Q===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(Q.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let Q=D.near,fe=D.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),N.near=b.near=S.near=Q,N.far=b.far=S.far=fe,(V!==N.near||q!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,q=N.far),N.layers.mask=D.layers.mask|6,S.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let _e=D.parent,Ae=N.cameras;ne(N,_e);for(let ze=0;ze<Ae.length;ze++)ne(Ae[ze],_e);Ae.length===2?H(N,S,b):N.projectionMatrix.copy(S.projectionMatrix),ue(D,N,_e)};function ue(D,Q,fe){fe===null?D.matrix.copy(Q.matrixWorld):(D.matrix.copy(fe.matrixWorld),D.matrix.invert(),D.matrix.multiply(Q.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(Q.projectionMatrix),D.projectionMatrixInverse.copy(Q.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ss*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(D){return p[D]};let ae=null;function z(D,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let _e=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let P=0;P<fe.length;P++){let re=fe[P],te=null;if(d!==null)te=d.getViewport(re);else{let j=u.getViewSubImage(f,re);te=j.viewport,P===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let ee=I[P];ee===void 0&&(ee=new yt,ee.layers.enable(P),ee.viewport=new ot,I[P]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(te.x,te.y,te.width,te.height),P===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(ee)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(fe[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<fe.length;P++){let re=fe[P].camera;if(re){let te=p[re];te||(te=new uo,p[re]=te);let ee=u.getCameraImage(re);te.sourceTexture=ee}}}}for(let fe=0;fe<A.length;fe++){let _e=M[fe],Ae=A[fe];_e!==null&&Ae!==void 0&&Ae.update(_e,Q,c||o)}ae&&ae(D,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let U=new Ad;U.setAnimationLoop(z),this.setAnimationLoop=function(D){ae=D},this.dispose=function(){}}},Ns=new hn,a_=new Je;function c_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Ns.copy(_),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(Ns)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),A=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,w=_.length;M<w;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=R.length;S<b;S++){let I=R[S];if(d(I,M,S,A)===!0){let N=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],q=0;for(let X=0;X<V.length;X++){let O=V[X],se=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,N+q,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,q),q+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,y,_,A){let M=v.value,w=y+"_"+_;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{let R=A[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[w]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(v){let y=v.uniforms,_=0,A=16;for(let w=0,R=y.length;w<R;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,I=S.length;b<I;b++){let N=S[b],V=Array.isArray(N.value)?N.value:[N.value];for(let q=0,X=V.length;q<X;q++){let O=V[q],se=x(O),W=_%A,F=W%se.boundary,H=W+F;_+=F,H!==0&&A-H<se.storage&&(_+=A-H),N.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=se.storage}}}let M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Xc=class{constructor(e={}){let{canvas:t=Yf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=vt;let M=0,w=0,R=null,S=-1,b=null,I=new ot,N=new ot,V=null,q=new Ve(0),X=0,O=t.width,se=t.height,W=1,F=null,H=null,ne=new ot(0,0,O,se),ue=new ot(0,0,O,se),ae=!1,z=new gr,U=!1,D=!1,Q=new Je,fe=new L,_e=new ot,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function We(){return R===null?W:1}let P=n;function re(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Se,!1),P===null){let K="webgl2";if(P=re(K,C),P===null)throw re(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let te,ee,j,xe,pe,be,ke,J,E,T,G,ie,k,Z,we,me,Te,Ce,ge,Re,Fe,Ue,Ee,Ke;function B(){te=new E1(P),te.init(),Ue=new s_(P,te),ee=new y1(P,te,e,Ue),j=new n_(P,te),ee.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),xe=new I1(P),pe=new Gx,be=new i_(P,te,j,pe,ee,Ue,xe),ke=new S1(_),J=new A1(_),E=new Fm(P),Ee=new _1(P,E),T=new R1(P,E,xe,Ee),G=new L1(P,T,E,xe),ge=new P1(P,ee,be),me=new M1(pe),ie=new Hx(_,ke,J,te,ee,Ee,me),k=new c_(_,pe),Z=new Xx,we=new $x(te),Ce=new x1(_,ke,J,j,G,d,l),Te=new e_(_,G,ee),Ke=new l_(P,xe,ee,j),Re=new v1(P,te,xe),Fe=new C1(P,te,xe),xe.programs=ie.programs,_.capabilities=ee,_.extensions=te,_.properties=pe,_.renderLists=Z,_.shadowMap=Te,_.state=j,_.info=xe}B();let Me=new Lh(_,P);this.xr=Me,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(O,se,!1))},this.getSize=function(C){return C.set(O,se)},this.setSize=function(C,K,le=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,se=K,t.width=Math.floor(C*W),t.height=Math.floor(K*W),le===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(O*W,se*W).floor()},this.setDrawingBufferSize=function(C,K,le){O=C,se=K,W=le,t.width=Math.floor(C*le),t.height=Math.floor(K*le),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,K,le,he){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,K,le,he),j.viewport(I.copy(ne).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,K,le,he){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,K,le,he),j.scissor(N.copy(ue).multiplyScalar(W).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){j.setScissorTest(ae=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){H=C},this.getClearColor=function(C){return C.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,le=!0){let he=0;if(C){let $=!1;if(R!==null){let Ie=R.texture.format;$=Ie===uc||Ie===hc||Ie===lc}if($){let Ie=R.texture.type,Y=Ie===ni||Ie===os||Ie===Sr||Ie===br||Ie===ac||Ie===cc,ce=Ce.getClearColor(),oe=Ce.getClearAlpha(),ye=ce.r,Pe=ce.g,De=ce.b;Y?(g[0]=ye,g[1]=Pe,g[2]=De,g[3]=oe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=ye,x[1]=Pe,x[2]=De,x[3]=oe,P.clearBufferiv(P.COLOR,0,x))}else he|=P.COLOR_BUFFER_BIT}K&&(he|=P.DEPTH_BUFFER_BIT),le&&(he|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ce.dispose(),Z.dispose(),we.dispose(),pe.dispose(),ke.dispose(),J.dispose(),G.dispose(),Ee.dispose(),Ke.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",on),Me.removeEventListener("sessionend",us),Mn.stop()};function Le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=xe.autoReset,K=Te.enabled,le=Te.autoUpdate,he=Te.needsUpdate,$=Te.type;B(),xe.autoReset=C,Te.enabled=K,Te.autoUpdate=le,Te.needsUpdate=he,Te.type=$}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function de(C){let K=C.target;K.removeEventListener("dispose",de),Oe(K)}function Oe(C){Xe(C),pe.remove(C)}function Xe(C){let K=pe.get(C).programs;K!==void 0&&(K.forEach(function(le){ie.releaseProgram(le)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,le,he,$,Ie){K===null&&(K=Ae);let Y=$.isMesh&&$.matrixWorld.determinant()<0,ce=jc(C,K,le,he,$);j.setMaterial(he,Y);let oe=le.index,ye=1;if(he.wireframe===!0){if(oe=T.getWireframeAttribute(le),oe===void 0)return;ye=2}let Pe=le.drawRange,De=le.attributes.position,Ge=Pe.start*ye,Qe=(Pe.start+Pe.count)*ye;Ie!==null&&(Ge=Math.max(Ge,Ie.start*ye),Qe=Math.min(Qe,(Ie.start+Ie.count)*ye)),oe!==null?(Ge=Math.max(Ge,0),Qe=Math.min(Qe,oe.count)):De!=null&&(Ge=Math.max(Ge,0),Qe=Math.min(Qe,De.count));let ct=Qe-Ge;if(ct<0||ct===1/0)return;Ee.setup($,he,ce,le,oe);let ft,it=Re;if(oe!==null&&(ft=E.get(oe),it=Fe,it.setIndex(ft)),$.isMesh)he.wireframe===!0?(j.setLineWidth(he.wireframeLinewidth*We()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if($.isLine){let Ye=he.linewidth;Ye===void 0&&(Ye=1),j.setLineWidth(Ye*We()),$.isLineSegments?it.setMode(P.LINES):$.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else $.isPoints?it.setMode(P.POINTS):$.isSprite&&it.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))it.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,gt=$._multiDrawCounts,lt=$._multiDrawCount,an=oe?E.get(oe).bytesPerElement:1,Ki=pe.get(he).currentProgram.getUniforms();for(let It=0;It<lt;It++)Ki.setValue(P,"_gl_DrawID",It),it.render(Ye[It]/an,gt[It])}else if($.isInstancedMesh)it.renderInstances(Ge,ct,$.count);else if(le.isInstancedBufferGeometry){let Ye=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,gt=Math.min(le.instanceCount,Ye);it.renderInstances(Ge,ct,gt)}else it.render(Ge,ct)};function at(C,K,le){C.transparent===!0&&C.side===Lt&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,ri(C,K,le),C.side=jn,C.needsUpdate=!0,ri(C,K,le),C.side=Lt):ri(C,K,le)}this.compile=function(C,K,le=null){le===null&&(le=C),p=we.get(le),p.init(K),y.push(p),le.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==le&&C.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let he=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ie=$.material;if(Ie)if(Array.isArray(Ie))for(let Y=0;Y<Ie.length;Y++){let ce=Ie[Y];at(ce,le,$),he.add(ce)}else at(Ie,le,$),he.add(Ie)}),p=y.pop(),he},this.compileAsync=function(C,K,le=null){let he=this.compile(C,K,le);return new Promise($=>{function Ie(){if(he.forEach(function(Y){pe.get(Y).currentProgram.isReady()&&he.delete(Y)}),he.size===0){$(C);return}setTimeout(Ie,10)}te.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let nt=null;function pn(C){nt&&nt(C)}function on(){Mn.stop()}function us(){Mn.start()}let Mn=new Ad;Mn.setAnimationLoop(pn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){nt=C,Me.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},Me.addEventListener("sessionstart",on),Me.addEventListener("sessionend",us),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,K,R),p=we.get(C,y.length),p.init(K),y.push(p),Q.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z.setFromProjectionMatrix(Q,$n,K.reversedDepth),D=this.localClippingEnabled,U=me.init(this.clippingPlanes,D),m=Z.get(C,v.length),m.init(),v.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Ie=_.xr.getDepthSensingMesh();Ie!==null&&si(Ie,K,-1/0,_.sortObjects)}si(C,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(F,H),ze=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ze&&Ce.addToRenderList(m,C),this.info.render.frame++,U===!0&&me.beginShadows();let le=p.state.shadowsArray;Te.render(le,C,K),U===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=m.opaque,$=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Ie=K.cameras;if($.length>0)for(let Y=0,ce=Ie.length;Y<ce;Y++){let oe=Ie[Y];Xo(he,$,C,oe)}ze&&Ce.render(C);for(let Y=0,ce=Ie.length;Y<ce;Y++){let oe=Ie[Y];bi(m,C,oe,oe.viewport)}}else $.length>0&&Xo(he,$,C,K),ze&&Ce.render(C),bi(m,C,K);R!==null&&w===0&&(be.updateMultisampleRenderTarget(R),be.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,K),Ee.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],U===!0&&me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function si(C,K,le,he){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||z.intersectsSprite(C)){he&&_e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let Y=G.update(C),ce=C.material;ce.visible&&m.push(C,Y,ce,le,_e.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||z.intersectsObject(C))){let Y=G.update(C),ce=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_e.copy(C.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),_e.copy(Y.boundingSphere.center)),_e.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(ce)){let oe=Y.groups;for(let ye=0,Pe=oe.length;ye<Pe;ye++){let De=oe[ye],Ge=ce[De.materialIndex];Ge&&Ge.visible&&m.push(C,Y,Ge,le,_e.z,De)}}else ce.visible&&m.push(C,Y,ce,le,_e.z,null)}}let Ie=C.children;for(let Y=0,ce=Ie.length;Y<ce;Y++)si(Ie[Y],K,le,he)}function bi(C,K,le,he){let $=C.opaque,Ie=C.transmissive,Y=C.transparent;p.setupLightsView(le),U===!0&&me.setGlobalState(_.clippingPlanes,le),he&&j.viewport(I.copy(he)),$.length>0&&Vs($,K,le),Ie.length>0&&Vs(Ie,K,le),Y.length>0&&Vs(Y,K,le),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Xo(C,K,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new kn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?as:ni,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ie=p.state.transmissionRenderTarget[he.id],Y=he.viewport||I;Ie.setSize(Y.z*_.transmissionResolutionScale,Y.w*_.transmissionResolutionScale);let ce=_.getRenderTarget(),oe=_.getActiveCubeFace(),ye=_.getActiveMipmapLevel();_.setRenderTarget(Ie),_.getClearColor(q),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),ze&&Ce.render(le);let Pe=_.toneMapping;_.toneMapping=Wi;let De=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),U===!0&&me.setGlobalState(_.clippingPlanes,he),Vs(C,le,he),be.updateMultisampleRenderTarget(Ie),be.updateRenderTargetMipmap(Ie),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Qe=0,ct=K.length;Qe<ct;Qe++){let ft=K[Qe],it=ft.object,Ye=ft.geometry,gt=ft.material,lt=ft.group;if(gt.side===Lt&&it.layers.test(he.layers)){let an=gt.side;gt.side=Jt,gt.needsUpdate=!0,Fr(it,le,he,Ye,gt,lt),gt.side=an,gt.needsUpdate=!0,Ge=!0}}Ge===!0&&(be.updateMultisampleRenderTarget(Ie),be.updateRenderTargetMipmap(Ie))}_.setRenderTarget(ce,oe,ye),_.setClearColor(q,X),De!==void 0&&(he.viewport=De),_.toneMapping=Pe}function Vs(C,K,le){let he=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Ie=C.length;$<Ie;$++){let Y=C[$],ce=Y.object,oe=Y.geometry,ye=Y.group,Pe=Y.material;Pe.allowOverride===!0&&he!==null&&(Pe=he),ce.layers.test(le.layers)&&Fr(ce,K,le,oe,Pe,ye)}}function Fr(C,K,le,he,$,Ie){C.onBeforeRender(_,K,le,he,$,Ie),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(_,K,le,he,C,Ie),$.transparent===!0&&$.side===Lt&&$.forceSinglePass===!1?($.side=Jt,$.needsUpdate=!0,_.renderBufferDirect(le,K,he,$,C,Ie),$.side=jn,$.needsUpdate=!0,_.renderBufferDirect(le,K,he,$,C,Ie),$.side=Lt):_.renderBufferDirect(le,K,he,$,C,Ie),C.onAfterRender(_,K,le,he,$,Ie)}function ri(C,K,le){K.isScene!==!0&&(K=Ae);let he=pe.get(C),$=p.state.lights,Ie=p.state.shadowsArray,Y=$.state.version,ce=ie.getParameters(C,$.state,Ie,K,le),oe=ie.getProgramCacheKey(ce),ye=he.programs;he.environment=C.isMeshStandardMaterial?K.environment:null,he.fog=K.fog,he.envMap=(C.isMeshStandardMaterial?J:ke).get(C.envMap||he.environment),he.envMapRotation=he.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,ye===void 0&&(C.addEventListener("dispose",de),ye=new Map,he.programs=ye);let Pe=ye.get(oe);if(Pe!==void 0){if(he.currentProgram===Pe&&he.lightsStateVersion===Y)return Yo(C,ce),Pe}else ce.uniforms=ie.getUniforms(C),C.onBeforeCompile(ce,_),Pe=ie.acquireProgram(ce,oe),ye.set(oe,Pe),he.uniforms=ce.uniforms;let De=he.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=me.uniform),Yo(C,ce),he.needsLights=Qc(C),he.lightsStateVersion=Y,he.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.directionalShadowMap.value=$.state.directionalShadowMap,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotShadowMap.value=$.state.spotShadowMap,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMap.value=$.state.pointShadowMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),he.currentProgram=Pe,he.uniformsList=null,Pe}function qo(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Rr.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Yo(C,K){let le=pe.get(C);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function jc(C,K,le,he,$){K.isScene!==!0&&(K=Ae),be.resetTextureUnits();let Ie=K.fog,Y=he.isMeshStandardMaterial?K.environment:null,ce=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zt,oe=(he.isMeshStandardMaterial?J:ke).get(he.envMap||Y),ye=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Pe=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),De=!!le.morphAttributes.position,Ge=!!le.morphAttributes.normal,Qe=!!le.morphAttributes.color,ct=Wi;he.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ct=_.toneMapping);let ft=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,it=ft!==void 0?ft.length:0,Ye=pe.get(he),gt=p.state.lights;if(U===!0&&(D===!0||C!==b)){let cn=C===b&&he.id===S;me.setState(he,C,cn)}let lt=!1;he.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==gt.state.version||Ye.outputColorSpace!==ce||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==oe||he.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==ye||Ye.vertexTangents!==Pe||Ye.morphTargets!==De||Ye.morphNormals!==Ge||Ye.morphColors!==Qe||Ye.toneMapping!==ct||Ye.morphTargetsCount!==it)&&(lt=!0):(lt=!0,Ye.__version=he.version);let an=Ye.currentProgram;lt===!0&&(an=ri(he,K,$));let Ki=!1,It=!1,Un=!1,xt=an.getUniforms(),Nn=Ye.uniforms;if(j.useProgram(an.program)&&(Ki=!0,It=!0,Un=!0),he.id!==S&&(S=he.id,It=!0),Ki||b!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xt.setValue(P,"projectionMatrix",C.projectionMatrix),xt.setValue(P,"viewMatrix",C.matrixWorldInverse);let mn=xt.map.cameraPosition;mn!==void 0&&mn.setValue(P,fe.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&xt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,It=!0,Un=!0)}if($.isSkinnedMesh){xt.setOptional(P,$,"bindMatrix"),xt.setOptional(P,$,"bindMatrixInverse");let cn=$.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xt.setValue(P,"boneTexture",cn.boneTexture,be))}$.isBatchedMesh&&(xt.setOptional(P,$,"batchingTexture"),xt.setValue(P,"batchingTexture",$._matricesTexture,be),xt.setOptional(P,$,"batchingIdTexture"),xt.setValue(P,"batchingIdTexture",$._indirectTexture,be),xt.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&xt.setValue(P,"batchingColorTexture",$._colorsTexture,be));let Fn=le.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ge.update($,le,an),(It||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,xt.setValue(P,"receiveShadow",$.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Nn.envMap.value=oe,Nn.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&K.environment!==null&&(Nn.envMapIntensity.value=K.environmentIntensity),It&&(xt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&Hs(Nn,Un),Ie&&he.fog===!0&&k.refreshFogUniforms(Nn,Ie),k.refreshMaterialUniforms(Nn,he,W,se,p.state.transmissionRenderTarget[C.id]),Rr.upload(P,qo(Ye),Nn,be)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Rr.upload(P,qo(Ye),Nn,be),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xt.setValue(P,"center",$.center),xt.setValue(P,"modelViewMatrix",$.modelViewMatrix),xt.setValue(P,"normalMatrix",$.normalMatrix),xt.setValue(P,"modelMatrix",$.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let cn=he.uniformsGroups;for(let mn=0,nl=cn.length;mn<nl;mn++){let fs=cn[mn];Ke.update(fs,an),Ke.bind(fs,an)}}return an}function Hs(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Qc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,K,le){let he=pe.get(C);he.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),pe.get(C.texture).__webglTexture=K,pe.get(C.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let le=pe.get(C);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0};let el=P.createFramebuffer();this.setRenderTarget=function(C,K=0,le=0){R=C,M=K,w=le;let he=!0,$=null,Ie=!1,Y=!1;if(C){let oe=pe.get(C);if(oe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),he=!1;else if(oe.__webglFramebuffer===void 0)be.setupRenderTarget(C);else if(oe.__hasExternalTextures)be.rebindTextures(C,pe.get(C.texture).__webglTexture,pe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let De=C.depthTexture;if(oe.__boundDepthTexture!==De){if(De!==null&&pe.has(De)&&(C.width!==De.image.width||C.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(C)}}let ye=C.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(Y=!0);let Pe=pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pe[K])?$=Pe[K][le]:$=Pe[K],Ie=!0):C.samples>0&&be.useMultisampledRTT(C)===!1?$=pe.get(C).__webglMultisampledFramebuffer:Array.isArray(Pe)?$=Pe[le]:$=Pe,I.copy(C.viewport),N.copy(C.scissor),V=C.scissorTest}else I.copy(ne).multiplyScalar(W).floor(),N.copy(ue).multiplyScalar(W).floor(),V=ae;if(le!==0&&($=el),j.bindFramebuffer(P.FRAMEBUFFER,$)&&he&&j.drawBuffers(C,$),j.viewport(I),j.scissor(N),j.setScissorTest(V),Ie){let oe=pe.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+K,oe.__webglTexture,le)}else if(Y){let oe=K;for(let ye=0;ye<C.textures.length;ye++){let Pe=pe.get(C.textures[ye]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,le,oe)}}else if(C!==null&&le!==0){let oe=pe.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,oe.__webglTexture,le)}S=-1},this.readRenderTargetPixels=function(C,K,le,he,$,Ie,Y,ce=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(oe=oe[Y]),oe){j.bindFramebuffer(P.FRAMEBUFFER,oe);try{let ye=C.textures[ce],Pe=ye.format,De=ye.type;if(!ee.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-he&&le>=0&&le<=C.height-$&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),P.readPixels(K,le,he,$,Ue.convert(Pe),Ue.convert(De),Ie))}finally{let ye=R!==null?pe.get(R).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(C,K,le,he,$,Ie,Y,ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Y!==void 0&&(oe=oe[Y]),oe)if(K>=0&&K<=C.width-he&&le>=0&&le<=C.height-$){j.bindFramebuffer(P.FRAMEBUFFER,oe);let ye=C.textures[ce],Pe=ye.format,De=ye.type;if(!ee.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.bufferData(P.PIXEL_PACK_BUFFER,Ie.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce),P.readPixels(K,le,he,$,Ue.convert(Pe),Ue.convert(De),0);let Qe=R!==null?pe.get(R).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Qe);let ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zf(P,ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ie),P.deleteBuffer(Ge),P.deleteSync(ct),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,le=0){let he=Math.pow(2,-le),$=Math.floor(C.image.width*he),Ie=Math.floor(C.image.height*he),Y=K!==null?K.x:0,ce=K!==null?K.y:0;be.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,le,0,0,Y,ce,$,Ie),j.unbindTexture()};let Zo=P.createFramebuffer(),tl=P.createFramebuffer();this.copyTextureToTexture=function(C,K,le=null,he=null,$=0,Ie=null){Ie===null&&($!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=$,$=0):Ie=0);let Y,ce,oe,ye,Pe,De,Ge,Qe,ct,ft=C.isCompressedTexture?C.mipmaps[Ie]:C.image;if(le!==null)Y=le.max.x-le.min.x,ce=le.max.y-le.min.y,oe=le.isBox3?le.max.z-le.min.z:1,ye=le.min.x,Pe=le.min.y,De=le.isBox3?le.min.z:0;else{let Fn=Math.pow(2,-$);Y=Math.floor(ft.width*Fn),ce=Math.floor(ft.height*Fn),C.isDataArrayTexture?oe=ft.depth:C.isData3DTexture?oe=Math.floor(ft.depth*Fn):oe=1,ye=0,Pe=0,De=0}he!==null?(Ge=he.x,Qe=he.y,ct=he.z):(Ge=0,Qe=0,ct=0);let it=Ue.convert(K.format),Ye=Ue.convert(K.type),gt;K.isData3DTexture?(be.setTexture3D(K,0),gt=P.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(be.setTexture2DArray(K,0),gt=P.TEXTURE_2D_ARRAY):(be.setTexture2D(K,0),gt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment);let lt=P.getParameter(P.UNPACK_ROW_LENGTH),an=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ki=P.getParameter(P.UNPACK_SKIP_PIXELS),It=P.getParameter(P.UNPACK_SKIP_ROWS),Un=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ye),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,De);let xt=C.isDataArrayTexture||C.isData3DTexture,Nn=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let Fn=pe.get(C),cn=pe.get(K),mn=pe.get(Fn.__renderTarget),nl=pe.get(cn.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let fs=0;fs<oe;fs++)xt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(C).__webglTexture,$,De+fs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(K).__webglTexture,Ie,ct+fs)),P.blitFramebuffer(ye,Pe,Y,ce,Ge,Qe,Y,ce,P.DEPTH_BUFFER_BIT,P.NEAREST);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||pe.has(C)){let Fn=pe.get(C),cn=pe.get(K);j.bindFramebuffer(P.READ_FRAMEBUFFER,Zo),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,tl);for(let mn=0;mn<oe;mn++)xt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fn.__webglTexture,$,De+mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fn.__webglTexture,$),Nn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,Ie,ct+mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,Ie),$!==0?P.blitFramebuffer(ye,Pe,Y,ce,Ge,Qe,Y,ce,P.COLOR_BUFFER_BIT,P.NEAREST):Nn?P.copyTexSubImage3D(gt,Ie,Ge,Qe,ct+mn,ye,Pe,Y,ce):P.copyTexSubImage2D(gt,Ie,Ge,Qe,ye,Pe,Y,ce);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Nn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(gt,Ie,Ge,Qe,ct,Y,ce,oe,it,Ye,ft.data):K.isCompressedArrayTexture?P.compressedTexSubImage3D(gt,Ie,Ge,Qe,ct,Y,ce,oe,it,ft.data):P.texSubImage3D(gt,Ie,Ge,Qe,ct,Y,ce,oe,it,Ye,ft):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ie,Ge,Qe,Y,ce,it,Ye,ft.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ie,Ge,Qe,ft.width,ft.height,it,ft.data):P.texSubImage2D(P.TEXTURE_2D,Ie,Ge,Qe,Y,ce,it,Ye,ft);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,an),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ki),P.pixelStorei(P.UNPACK_SKIP_ROWS,It),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Un),Ie===0&&K.generateMipmaps&&P.generateMipmap(gt),j.unbindTexture()},this.initRenderTarget=function(C){pe.get(C).__webglFramebuffer===void 0&&be.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?be.setTextureCube(C,0):C.isData3DTexture?be.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?be.setTexture2DArray(C,0):be.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){M=0,w=0,R=null,j.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Yi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new $e,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Pd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Pd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Uh(s,e){if(e===ch)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===wr||e===No){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===wr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Yc=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);o=Hi.resolveURL(c,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fd){try{o[ut.KHR_BINARY_GLTF]=new nu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new zh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new iu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new su;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new ru;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function h_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Zt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Kt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new dn(h),c.distance=u;break;case"spot":c=new Ao(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return tt}extendParams(e,t,n){let i=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(i)}},kh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],Zt),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],Zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},eu=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},tu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Je,m=new L,p=new St,v=new L(1,1,1),y=new Di(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,p,v));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];y.instanceColor=new rs(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Tt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Fd="glTF",Oo=12,Ld={JSON:1313821514,BIN:5130562},nu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Oo,r=new DataView(e,Oo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ld.JSON){let c=new Uint8Array(e,Oo+o,a);this.content=n.decode(c)}else if(l===Ld.BIN){let c=Oo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=au[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=au[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ir[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,Zt,f)})})}},su=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ru=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Zc=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let _=0;_!==a;_++){let A=o[x+_+a],M=o[x+_+l]*h,w=o[g+_+a],R=o[g+_]*h;r[_]=v*A+y*M+m*w+p*R}return r}},u_=new St,ou=class extends Zc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return u_.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dd={9728:Yt,9729:Ut,9984:rc,9985:Mr,9986:Ls,9987:Rn},Ud={33071:oi,33648:cr,10497:kt},Nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},au={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f_={CUBICSPLINE:void 0,LINEAR:Ms,STEP:ys},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function Bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function p_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function m_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function g_(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=s.indices+":"+Oh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oh(s.targets[n]);return e}function Oh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function x_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var __=new Je,lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new gi(this.options.manager):this.textureLoader=new Eo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Bs(r,a,i),vi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Hi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Nh[i.type],a=Ir[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new wt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Nh[i.type],c=Ir[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(v);y||(x=new c(a,p*d,i.count*d/h),y=new bs(x,d/h),t.cache.add(v,y)),m=new ss(y,l,f%d/h,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new wt(x,l,g);if(i.sparse!==void 0){let p=Nh.SCALAR,v=Ir[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new v(o[1],y,i.sparse.count*p),M=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=A.length;w<R;w++){let S=A[w];if(m.setX(S,M[w*l]),l>=2&&m.setY(S,M[w*l+1]),l>=3&&m.setZ(S,M[w*l+2]),l>=4&&m.setW(S,M[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dd[f.magFilter]||Ut,h.minFilter=Dd[f.minFilter]||Rn,h.wrapS=Ud[f.wrapS]||kt,h.wrapT=Ud[f.wrapT]||kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Vt(x);m.needsUpdate=!0,f(m)}),t.load(Hi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),vi(u,o),u.userData.mimeType=o.mimeType||x_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new An,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new li,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Zt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tt){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],Zt)}return r.emissiveTexture!==void 0&&o!==tt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Bs(i,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Nd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=g_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Nd(new $e,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?d_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=c[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ao(x,v):new je(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Uh(p.geometry,No):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Uh(p.geometry,wr));else if(m.mode===Hn.LINES)p=new hi(x,v);else if(m.mode===Hn.LINE_STRIP)p=new Ui(x,v);else if(m.mode===Hn.LINE_LOOP)p=new lo(x,v);else if(m.mode===Hn.POINTS)p=new Nt(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&m_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),vi(p,r),m.extensions&&Bs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Bs(i,u[0],r),u[0];let f=new qe;r.extensions&&Bs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(mt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new co(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let A=f[y],M=d[y],w=g[y],R=x[y],S=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,M,w,R,S);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}let v=new To(r,void 0,p);return vi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,__)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new mr:c.length>1?h=new qe:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&Bs(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qe;n.name&&(r.name=i.createUniqueName(n.name)),vi(r,n),n.extensions&&Bs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof un||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ls[r.path]){case ls.weights:c=fi;break;case ls.rotation:c=di;break;case ls.translation:case ls.scale:c=pi;break;default:n.itemSize===1?c=fi:c=pi;break}let h=i.interpolation!==void 0?f_[i.interpolation]:Ms,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ls[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof di?ou:Zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function v_(s,e,t){let n=e.attributes,i=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=cu(Ir[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=cu(Ir[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new gn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Nd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=au[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),vi(s,e),v_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?p_(s,e.targets,t):s})}var Bo=new L;function Gn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Bo.copy(e),Bo[n]=0,Bo.normalize();let c=.5*o/(o+a),h=1-Bo.angleTo(s)/l;return Math.sign(Bo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Pr=class s extends Bt{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Gn(x,c,"z","y",r,n),d[v+1]=1-Gn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Gn(x,c,"z","y",r,n),d[v+1]=1-Gn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Gn(x,c,"x","z",r,e),d[v+1]=Gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Gn(x,c,"x","z",r,e),d[v+1]=1-Gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Gn(x,c,"x","y",r,e),d[v+1]=1-Gn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Gn(x,c,"x","y",r,e),d[v+1]=1-Gn(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Wn=Math.PI,hu=Wn*2,Zi=(s,e=.35,t=.83,n={})=>new Pt({color:s,roughness:e,metalness:t,...n}),In=Zi(14277856,.27),yi=Zi(7831176,.36),Lr=Zi(1514018,.39),zo=Zi(16759904,.25,.91),y_=new tt({color:16744760});function vn(s,e,t,n=0,i=0,r=0){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}var Dt=(s,e,t,n,i,r,o,a,l=0)=>vn(s,l?new Pr(r,o,a,2,l):new Bt(r,o,a),e,t,n,i);function Dr(s,e,t,n,i,r,o,a=32){let l=vn(s,new At(r,r,o,a),e,t,n,i);return l.rotation.x=Wn/2,l}function zs(s,e,t,n,i=.018,r=8){let o=new L(...t),a=new L(...n),l=a.clone().sub(o),c=vn(s,new At(i,i,l.length(),r),e);return c.position.copy(o.lerp(a,.5)),c.quaternion.setFromUnitVectors(new L(0,1,0),l.normalize()),c}function ko(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new fn(n);return i.colorSpace=vt,i.anisotropy=4,i}function Od(s){let e=new Map;s.updateMatrixWorld(),s.traverse(t=>{if(!t.isMesh||t.userData.keep)return;let n=t.material;e.has(n)||e.set(n,[]),e.get(n).push(t)});for(let[t,n]of e){if(n.length<2)continue;let i=n.map(r=>{let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry;return o.applyMatrix4(r.matrixWorld),r.removeFromParent(),o});vn(s,Yi(i),t)}return s}function zd(){let s=ko(1024,512,(e,t,n)=>{let i=e.createLinearGradient(0,0,0,n);for(let[r,o]of[[0,"#adc8fe"],[.19,"#526687"],[.38,"#0a0d16"],[.51,"#010209"],[.52,"#fffbe8"],[.56,"#7d93ab"],[.7,"#16253f"],[1,"#9fc5ed"]])i.addColorStop(r,o);e.fillStyle=i,e.fillRect(0,0,t,n);for(let r of[16,170,445,655,815])e.fillStyle=r===445?"#f1b16b":"#fff",e.fillRect(r,90,54,165),e.fillStyle="#050608",e.fillRect(r+60,40,24,304)});return s.mapping=yr,s}function kd(s,e,t){s.userData.loading=!0,new Yc().load("./assets/orbit/"+e+".glb",({scene:n})=>{s.userData.loading=!1,s.add(n),t()},void 0,()=>{s.userData.failed=!0,t()})}function Kc(s,e,t){let n=new en;n.moveTo(-s+t,-e),n.lineTo(s-t,-e),n.absarc(s-t,-e+t,t,-Wn/2,0),n.lineTo(s,e-t),n.absarc(s-t,e-t,t,0,Wn/2),n.lineTo(-s+t,e),n.absarc(-s+t,e-t,t,Wn/2,Wn),n.lineTo(-s,-e+t),n.absarc(-s+t,-e+t,t,Wn,1.5*Wn);let i=new Es(n),r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)/(2*s)+.5,r.getY(o)/(2*e)+.5);return i}function Vd(s){let e=new qe;kd(e,"handset",s);let t=["today","course","what-if"].map(a=>{let l=new gi().load("./assets/orbit/"+a+".webp",s);return l.colorSpace=vt,l.anisotropy=8,l}),n=new tt({map:t[0]});e.userData.display=vn(e,Kc(1.3314,2.8946,.467),n,0,0,.178),vn(e,Kc(.3132,.1214,.1213),new tt({color:131587}),0,2.6806,.183),Dr(e,Zi(856356,.17,.45),.198,2.6806,.183,.056,.002);let i=new ht({transparent:!0,depthWrite:!1,uniforms:{focus:{value:new ve},amount:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec2 focus;uniform float amount;
      void main(){
        vec2 q=abs(vec2(v.x-.5,((1.-v.y)-focus.x)*2.174))-vec2(.427,focus.y*2.174-.035);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-.035;
        float mask=smoothstep(.0,.033,edge);
        float line=1.-smoothstep(.003,.008,abs(edge));
        gl_FragColor=vec4(mix(vec3(.05,.075,.16),vec3(.294,.23,1.),line),amount*max(.47*mask,line));
      }`}),r=vn(e,Kc(1.3314,2.8946,.467),i,0,0,.181);r.raycast=()=>{};let o=0;return e.userData.screen=(a,l)=>{n.map=t[a],i.uniforms.focus.value.set(...[[.344,.055],[.44,.027],[.391,.075]][a]),o=l?1:0},e.userData.animate=(a,l,c,h,u)=>{let f=i.uniforms.amount;f.value+=(o-f.value)*(u?1:l),r.visible=f.value>.002,e.rotation.set(-.045+.04*f.value,-.26+.2*f.value,-.096+.096*f.value,"ZYX"),e.scale.setScalar(1+f.value*.63),e.position.y=-.93*f.value},e}function Hd(){let s=new qe,e=new qe,t=Zi(13156018,.52,.4),n=Zi(3423051,.24,.72),i=Zi(2442896,.14,.64),r=ko(1024,1024,(a,l,c)=>{a.fillStyle="#999ea7",a.fillRect(0,0,l,c);for(let h=0;h<16;h++)for(let u=0;u<16;u++)a.fillStyle=["#6e8cb1","#879fbb","#93a9c3","#7791b5"][(h*u+h+u)%4],a.fillRect(h*64+1,u*64+1,62,62);a.fillStyle="#cad7f833";for(let h=0;h<l;h+=6)a.fillRect(h,0,1,c);a.fillStyle="#bdcdea";for(let h=0;h<l;h+=256)a.fillRect(0,h,l,3)}),o=Zi(16777215,.35,.52,{map:r});Dt(e,n,0,0,0,1.94,3.9,.22,.05),Dt(e,In,0,0,-.139,1.87,3.84,.075,.04);for(let a=-8;a<=8;a++)Dt(e,yi,0,a*.21,-.184,1.78,.028,.024),Dt(e,In,0,a*.21,-.205,1.74,.012,.018);for(let a of[-1,1]){for(let h of[-1,1]){let u=.455*a,f=1.356*h;Dt(e,Lr,u,f,-.226,.66,.68,.03,.022),Dt(e,yi,u,f,-.246,.609,.62,.018,.018);for(let d=-2;d<=2;d++)Dt(e,n,u,f+d*.098,-.259,.43,.034,.009);for(let d of[-1,1])Dr(e,zo,u+d*.255,f,-.26,.023,.019,10)}let l=a*.473;for(let h of[-1.16,0,1.16]){Dt(e,Lr,l,h,.13,.88,1.113,.075,.025),Dt(e,t,l,h,.171,.839,1.071,.024,.02);for(let u=0;u<3;u++)Dt(e,In,l+.414*a,h+.36*(u-1),.19,.045,.1,.025);for(let u of[-1,1])for(let f of[-1,1])Dr(e,yi,l+u*.386,h+f*.502,.186,.018,.016,8)}Dt(e,yi,a*.97,0,0,.054,3.97,.194,.018);for(let h=-19;h<=19;h++)Dr(e,h%4?In:zo,a*.965,.1*h,.106,.021,.028,8),h%3===0&&Dt(e,zo,a*1.013,h*.1,0,.05,.112,.07);for(let h of[-1,1]){Dt(e,In,0,1.79*h,.142,1.87,.045,.052),zs(e,In,[a*.967,h*.19,0],[a*2.02,h*.615,0],.024),zs(e,yi,[a*.99,h*.44,0],[a*2,h*.44,0],.017),zs(e,zo,[a*1.03,h*.35,.035],[a*2.14,h*.64,.025],.009);for(let u of[1.16*h,1.55*h])zs(e,In,[a*.95,u,0],[a*1.45,h*1.35,.16],.03);for(let[u,f,d,g]of[[.166,.255,.07,Lr],[.215,.266,.034,In],[.241,.243,.022,yi],[.26,.224,.021,n],[.276,.147,.018,Lr]])Dr(e,g,a*1.45,h*1.35,u,f,d,40)}for(let h=-1;h<=1;h++){let u=h*.62,f=a*1.9;Dt(e,Lr,u,f,.155,.31,.197,.17,.025);for(let[d,g,x]of[[yi,.119,.222],[In,.099,.263],[Lr,.079,.286],[i,.061,.31]])Dr(e,d,u,f,x,g,.046,24)}zs(e,yi,[a*.96,0,0],[a*2.15,0,0],.055);for(let h of[1.04,1.24,1.9,2.04])zs(e,zo,[a*h,0,0],[a*(h+.052),0,0],.087);let c=new qe;for(let h=0;h<5;h++){let u=a*(.89+h*1.78);Dt(c,o,u,0,0,1.774,1.52,.019);for(let f of[-1,1])Dt(c,yi,u,f*.694,-.018,1.756,.026,.017),Dt(c,In,u+f*.825,0,-.017,.028,1.395,.016),Dt(c,n,u+f*.86,f*.55,-.022,.044,.189,.024),zs(c,yi,[u-.81,f*.68,-.017],[u+.81,-f*.68,-.017],.009,5);for(let f of[-1,1])Dt(c,In,u,f*.763,0,1.78,.012,.025);Dt(c,n,u-a*.89,0,0,.016,1.54,.034);for(let f of[-1,0,1])Dt(c,In,u,f*.38,.012,1.78,.009,.007)}Od(c),c.position.x=a*2.045,c.rotation.x=.23,s.add(c)}return s.add(Od(e)),s.userData.animate=(a,l,c)=>{for(let h of s.children.slice(0,2))h.scale.x=.08+.92*(1-(1-c)**3),h.rotation.x=.28+.13*Math.sin(a*.4)+(1-c)*1.18},s}function Gd(s){let e=new qe;kd(e,"quad",()=>{e.children.find(c=>c.isGroup)?.scale.setScalar(1/6.15696),e.traverse(c=>{c.isMesh&&(c.receiveShadow=c.castShadow=!0,c.material.name.startsWith("Canopy")&&(c.material.side=Lt),c.material.name==="Bulb"&&c.material.emissive.set(16763768))}),s()});let t=ko(128,128,c=>{let h=c.createRadialGradient(64,64,0,64,64,64);for(let[u,f]of[[0,"#fffde8"],[.17,"#ffb05088"],[1,"#fd8d2200"]])h.addColorStop(u,f);c.fillStyle=h,c.fillRect(0,0,128,128)});for(let c of[-1,1])for(let h of[-1,1]){for(let[f,d]of[[.56,2.23],[2.23,.56]]){let g=new wn(new xn({map:t,transparent:!0,depthWrite:!1,blending:Et}));g.position.set(f*c,-1.866,d*h),g.scale.setScalar(.7),e.add(g)}let u=new dn(16759923,1.6,3);u.position.set(.81*c,-1.6,.81*h),e.add(u)}let n=new $e;n.setAttribute("position",new He(Array.from({length:420},(c,h)=>(Math.random()-.5)*(h%3===1?4.7:6.2)),3));let i=new Nt(n,new An({map:t,size:.094,depthWrite:!1,transparent:!0}));e.add(i);let r;e.userData.bells=c=>{r=c};let o=new wn(new xn({map:t,transparent:!0,depthWrite:!1,blending:Et}));o.position.set(.1,2.17,.46),e.add(o);let a=new dn(16758885,0,2.3);a.position.set(.14,2.16,.52),e.add(a);let l=[.16,1.12,2.09,2.93].map(c=>{let h=vn(e,new Fi(.988,1,128),new tt({color:16766625,transparent:!0,depthWrite:!1,side:Lt,blending:Et}),0,2.16,0);return h.rotation.x=Wn*.44,{wave:h,beat:c}});return e.userData.animate=(c,h,u,f,d)=>{i.rotation.y=c*.085,i.position.y=-.4+.26*Math.sin(c*.64);let g=r&&!r.paused?r.currentTime:-1,x=0;for(let{beat:m,wave:p}of l){let v=g-m;if(p.visible=!d&&v>=0&&v<1.18,!p.visible)continue;let y=Math.min(1,v/.055)*Math.exp(-v*3.4);x=Math.max(x,y),p.scale.setScalar(.34+2.6*(1-Math.exp(-1.74*v))),p.material.opacity=.76*(1-v/1.18)**2}o.visible=x>0,o.scale.setScalar(1.24+x*1.8),o.material.opacity=x,a.intensity=2.7*x},e}function Wd(s){let e=new qe,t=new qe,n=3,i=Wn/180;e.add(t);let r=new gi().load("./assets/orbit/night.webp",s);r.anisotropy=8;let o=new ht({uniforms:{night:{value:r}},vertexShader:`varying vec2 v;varying vec3 n,e;
    void main(){v=uv;n=normalMatrix*normal;vec4 point=modelViewMatrix*vec4(position,1.);e=-point.xyz;gl_Position=projectionMatrix*point;}`,fragmentShader:`varying vec2 v;varying vec3 n,e;uniform sampler2D night;
    void main(){
      vec3 N=normalize(n);float edge=1.-max(0.,dot(N,normalize(e)));
      vec3 map=texture2D(night,v).rgb;
      vec2 g=abs(fract(v*vec2(72.,36.)+.5)-.5)/max(fwidth(v)*vec2(72.,36.),vec2(.0001));
      float grid=1.-smoothstep(.0,.8,min(g.x,g.y));
      vec3 c=map*vec3(1.05,1.09,1.37)+vec3(.01,.028,.055)+grid*.052;
      c+=vec3(.15,.49,1.)*pow(edge,2.8)+vec3(.7,.84,1.)*pow(edge,15.);
      gl_FragColor=vec4(c,1.);
    }`});vn(t,new Ht(n,192,128),o);let a=[[41,-74.06],[33.21,-87.54],[41.05,-73.54],[47.67,-122.12]],l=a.map(([p,v])=>new L().setFromSphericalCoords(n+.005,(90-p)*i,(90+v)*i)),c=new tt({color:16776682}),h=l.map(p=>vn(t,new Ht(.013,18,12),c,...p.toArray())),u=vn(t,new Ht(.016,16,12),c),f=vn(t,new Fi(.026,.029,64),new tt({color:16764547,side:Lt,transparent:!0})),d=l.slice(1).map((p,v)=>{let y=l[v],_=y.distanceTo(p)*.135,A=new ui(Array.from({length:60},(w,R)=>{let S=R/59;return y.clone().lerp(p,S).setLength(n+.006+_*Math.sin(Wn*S))})),M=vn(t,new Oi(A,100,.0045,8),y_);return{curve:A,arc:M}}),g=0,x=0,m=[...document.querySelectorAll(".pin")];return e.userData.select=p=>{g=p,x=0,h.forEach((v,y)=>v.visible=y===p||y===p-1),d.forEach(({arc:v},y)=>v.visible=y===p-1),u.visible=!!p,f.position.copy(l[p]),f.quaternion.setFromUnitVectors(new L(0,0,1),l[p].clone().normalize()),s()},t.rotation.set(.55,.08,0),e.userData.animate=(p,v,y,_,A)=>{x+=_;let M=a[Math.max(0,g-1)],w=a[g];t.rotation.x+=(((M[0]+w[0])/2-3)*i-t.rotation.x)*v,t.rotation.y+=((-(M[1]+w[1])/2-90)*i-t.rotation.y)*v;let R=[3.45,4.05,4.05,2.13][g];if(t.scale.setScalar(t.scale.x+(R-t.scale.x)*v),t.position.z=n*(1-t.scale.x),f.scale.setScalar(A?1.4:1+p%1.8),f.material.opacity=A?1:1-p%1.8/1.8,g){let S=A?1:Math.min(1,x/1.55),{curve:b,arc:I}=d[g-1];I.geometry.setDrawRange(0,48*Math.ceil(S*100)),b.getPoint(S,u.position)}},e.userData.project=p=>{let v=t.getWorldPosition(new L);h.forEach((y,_)=>{let A=y.getWorldPosition(new L),M=m[_];M.hidden=!y.visible||A.clone().sub(v).dot(p.position.clone().sub(A))<0,!M.hidden&&(A.project(p),M.style.left=50+A.x*50+"%",M.style.top=50-A.y*50+"%",M.dataset.side=_===g?"end":"start")})},e}var M_="M268 625 Q265 551 301 555 L311 500 338 409 Q344 388 388 362 L431 326 437 324 436 303 452 295 439 274 422 232 421 209 Q410 177 437 128 Q440 118 464 115 L500 104 Q540 103 557 146 L567 174 576 193 585 236 618 217 Q623 173 698 148 Q714 144 727 160 L758 163 769 173 Q806 173 845 201 L857 221 1020 276 1060 755 267 758Z";function Xd(s){return s.translate(-512,-74),s.scale(2.015,2.015),new Path2D(M_)}function Bd(s,e,t,n,i,r=0){let o=r===2,a=r===3,l=a?"#231815":o?"#104073":"#a7072e",c="#faf4e4",h="#100f1a",u=o?"#0e1a35":"#490a1c",f=(A,M,w,R,S)=>{let b=s.createLinearGradient(A,M,w,R);return S.forEach((I,N)=>b.addColorStop(N/(S.length-1),I)),b},d=f(45,35,858,1390,o?["#a2b7cb","#e8f5ff","#ffffff","#85b4df","#a3e5ff","#ffffff","#7799b7","#ccdfff"]:["#996137","#ffeabb","#fffceb","#d09349","#ffefc6","#fffcf8","#915323","#fff5ce","#c5904e"]),g=f(0,1078,23,1280,["#777883","#f9fdff","#ebe6d8","#998e89","#fff9e6","#b19c80"]);function x(A,M,w,R=1){let S=new Path2D(A);M&&(s.fillStyle=M,s.fill(S)),w&&(s.strokeStyle=w,s.lineWidth=R,s.stroke(S))}let m=(A,M,w,R,S)=>{s.fillStyle=A,s.fillRect(M,w,R,S)};function p(A,M,w,R,S=c,b=0,I,N=0){s.font=R,s.fillStyle=S,s.textAlign="center",s.letterSpacing=b+"px",N&&(s.lineWidth=N,s.strokeStyle=I,s.strokeText(A,M,w)),s.fillText(A,M,w)}let v=A=>"italic 800 "+A+"px Card",y=A=>"800 "+A+"px Archivo";function _(A,M){s.save(),s.translate(A,M),x("M-103 -64 H103 L84 28 0 88 -84 28Z",h,d,8),x("M-90 -52 H90 L74 21 0 74 -74 21Z",l,d,2),s.scale(1.49,1.49),s.translate(-48,-16),x("M13 2h41L22 23h21l-6 7H0L31 9H8zM60 2h36l-5 7H63L49 23h23l4-5H64l5-6h19L75 30H39l13-19Z",c),s.restore()}if(m(h,0,0,e,t),i){let A=s.createRadialGradient(484,500,120,484,500,682);(a?["#fffbd8","#ffdb76","#ca872f","#69340f","#1a0e04"]:o?["#f4faff","#71edff","#2999eb","#215484","#071432"]:["#fff1cc","#f28567","#c10d36","#58061f","#140816"]).forEach((S,b)=>A.addColorStop(b/4,S)),m(A,0,0,e,t),s.save(),s.translate(497,525);for(let S=0;S<120;S++)s.rotate(hu/120),x("M0 0 L-21 -765 9 -642Z",S%4?"#fff9d222":"#33001d70"),x("M0 0 L12 -692 20 -753Z","#fff8dc40");for(let S=0;S<48;S++)s.beginPath(),s.arc(0,0,325+S*6.4,0,hu),s.lineWidth=S%12?1.8:8,s.strokeStyle=S%12?"#ffd69788":d,s.stroke();for(let S=0;S<90;S++)s.rotate(hu/90),x("M0 -470 L10 -516 0 -554 -10 -516Z",S%3?d:h,d,2);s.restore();for(let S=0;S<155;S++){let b=(Math.cos(S*45.1)+1)*512,I=(Math.sin(S*53.2)+1)*524;s.save(),s.translate(b,I);let N=S%11===0?2.5:.4;s.scale(N,N),x("M0 -20 L2 -2 14 0 2 2 0 20 -2 2 -14 0 -2 -2Z",c),s.restore()}for(let S=0;S<2;S++)s.save(),S&&(s.translate(e,0),s.scale(-1,1)),x("M0 0H340L75 284V799L240 1140H0Z",u,d,11),x("M0 0H313L48 274V819L209 1140H0Z",h,d,3),x("M0 0H280L31 264V831L179 1140H0Z",l,d,6),s.restore();p("24",162,237,v(245),h,0,h,29),p("24",162,230,v(245),g,0,d,7),_(862,144),s.save();let w=Xd(s);s.lineJoin="round";for(let[S,b]of[[11,h],[7,d],[2,c]])s.lineWidth=S,s.strokeStyle=b,s.stroke(w);s.clip(w),s.filter="contrast(1.1) saturate(1.27) brightness(1.16)",s.drawImage(n,0,0),s.restore();let R=f(0,935,0,t,["#56051b","#170b16","#080711","#480d1a"]);x("M0 835 L244 999 H780 L1024 835 V1424 H0Z",R,d,11),x("M0 860 L239 1013 H785 L1024 860 V1424 H0Z",null,d,3);for(let S=0;S<2;S++){s.save(),S&&(s.translate(e,0),s.scale(-1,1));for(let b=0;b<17;b++)x("M0 "+(885+b*23)+" L"+(255-b*8)+" "+(1042+b*15),null,"#c9915466",2);x("M0 899 L179 1019 0 978Z",l,d,4),x("M0 1011 L144 1064 0 1056Z",d),s.restore()}if(x("M164 1028 L261 945 H763 L860 1028 765 1066 H259Z",l,d,8),p("ZACHARY",518,1034,y(76),c,14),p("GROVES",502,1282,v(282),u,4,h,31),p("GROVES",502,1271,v(282),g,4,d,10),p("GROVES",502,1271,v(282),g,4,h,4),x("M0 1266 L202 1301 H822 L1024 1266 V1424 H0Z",l,d,8),r){p(a?"HAT TRICK   /   GOLD":"BREAKAWAY   /   ICE",515,1372,y(44),d,5);for(let S=0;S<r;S++)s.save(),s.translate(85,432+S*94),x("M0 -42 L11 -13 41 -13 17 6 26 37 0 18 -26 37 -17 6 -41 -13 -11 -13Z",d,h,6),s.restore()}else p("ALABAMA HOCKEY",515,1375,y(51),c,6)}else{m(c,28,28,e-56,t-56),x("M22 22 H1002 V307 L512 352 22 307Z",l,d,8),p("ALABAMA HOCKEY",415,124,y(39),c,7),p("ZACHARY GROVES",417,240,v(110)),p("24",889,218,v(140),d),m(h,55,372,914,523),s.drawImage(n,64,381,896,505),m(l,55,926,914,8);for(let[A,M,w]of[[213,"HEIGHT","5\u20328\u2033"],[512,"WEIGHT","160 LB"],[811,"SEASON","2026\u201327"]])p(M,A,1e3,y(34),l,3),p(w,A,1090,v(87),h);for(let A of[363,662])m("#b89c7c",A,966,3,133);m(h,55,1132,914,3),p("HOMETOWN",512,1194,y(35),l,5),p("WOODCLIFF LAKE, NJ",512,1289,v(95),h),m(l,25,1332,974,70),p("THE UNIVERSITY OF ALABAMA",512,1380,y(31),c,4)}for(let[A,M]of[[40,d],[15,h],[5,d]])s.strokeStyle=M,s.lineWidth=A,s.strokeRect(6,6,e-12,t-12)}function qd(s){let e=new qe;Dt(e,In,0,0,0,4.39,6.1,.044,.021),e.userData.loading=!0;let t=0,n,i;e.userData.edition=o=>{if(o===t||(t=o,!n))return;let a=n.image.getContext("2d");a.save(),Bd(a,1024,1424,r[0],!0,o),a.restore(),n.needsUpdate=!0,i.value=o,s()},e.userData.collect=()=>{if(!n||!t)return;let o=document.createElement("a");o.href=n.image.toDataURL("image/png"),o.download="Groves-24-"+(t===3?"Hat-Trick-Gold":"Breakaway-Ice")+".png",o.click()};let r=["bench","rush"].map(o=>{let a=new Image;return a.src="./assets/orbit/"+o+".webp",a});return Promise.all([document.fonts.load("italic 800 42px Card"),document.fonts.load("800 42px Archivo"),...r.map(o=>o.decode())]).then(()=>{let o=ko(1024,1424,(a,l,c)=>{a.fillStyle="white",a.fillRect(0,0,l,c),a.save();let h=Xd(a);a.fillStyle="black",a.fill(h),a.restore(),a.fillStyle="white",a.fill(new Path2D("M0 835 L244 999 H780 L1024 835 V1424 H0Z M164 1028 L261 945 H763 L860 1028 765 1066 H259Z"))});r.forEach((a,l)=>{let c=ko(1024,1424,(f,d,g)=>Bd(f,d,g,a,!l,l?0:t)),h=new ht({uniforms:{art:{value:c},plate:{value:o},front:{value:1-l},edition:{value:l?0:t}},vertexShader:"varying vec2 v; varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 n;uniform sampler2D art,plate; uniform float front,edition;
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
        }`});l||(n=c,i=h.uniforms.edition);let u=vn(e,Kc(2.19,3.046,.024),h,0,0,l?-.026:.026);u.rotation.y=l?Wn:0}),e.userData.loading=!1,s()}).catch(()=>{e.userData.failed=!0,s()}),e}var Ur=class s extends je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yt;let n=this,i=t.color!==void 0?new Ve(t.color):new Ve(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Bn,u=new L,f=new L,d=new L,g=new Je,x=new L(0,0,-1),m=new ot,p=new L,v=new L,y=new ot,_=new Je,A=this.camera,M=new kn(r,o,{samples:c,type:as}),w=new ht({name:l.name!==void 0?l.name:"unspecified",uniforms:kc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=M.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=_,this.material=w,this.onBeforeRender=function(R,S,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(v),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(A.projectionMatrix),_.multiply(A.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;y.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],y.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],y.z=-1,y.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(y)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-a,N.elements[14]=m.w,n.visible=!1;let V=R.getRenderTarget(),q=R.xr.enabled,X=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(M),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,A),R.xr.enabled=q,R.shadowMap.autoUpdate=X,R.setRenderTarget(V);let O=b.viewport;O!==void 0&&R.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var zt=L,Pn=Math.PI,pt=mt.clamp,Ct=(s,e=.5,t=.12)=>new Pt({color:s,metalness:t,roughness:e}),Vo=s=>new tt({color:s});function $t(s,e,t,n=0,i=0,r=0){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}function Ze(s,e,t,n,i,r,o,a,l=0){return $t(s,l?new Pr(r,o,a,2,l):new Bt(r,o,a),e,t,n,i)}function qt(s,e,t,n){let i=new ui(t.map(r=>new zt(...r)));return $t(s,new Oi(i,t.length*4,n,12),e)}function Ho(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new fn(n);return i.colorSpace=vt,i.anisotropy=8,i}var S_={transparent:!0,blending:Et,depthWrite:!1};function uu(s,e,t,n,i,r,o,a,l){let c=new wn(new xn({...S_,map:e,color:a,opacity:l}));return c.position.set(t,n,i),c.scale.set(r,o,1),s.add(c),c}function b_(s,e){let t=Ho(1536,1536,(o,a,l)=>{o.fillStyle="#99aabd",o.fillRect(0,0,a,l);for(let c=0;c<18e3;c++){let h=e()*a,u=e()*l,f=e()*1200+40,d=e()*Pn*2;o.strokeStyle=c%3===0?"#edf3ff":"#305680",o.globalAlpha=.05+e()*.29,o.lineWidth=.2+e()*1.1,o.beginPath(),o.arc(h+Math.cos(d)*f,u+Math.sin(d)*f,f,d+Pn,d+Pn+e()*160/f),o.stroke()}o.globalAlpha=.12;for(let c=0;c<13e3;c++)o.fillStyle=e()>.5?"white":"#49627a",o.fillRect(e()*a,e()*l,e()*3,1)});t.wrapS=t.wrapT=kt;let n=Ur.ReflectorShader,i={...n,uniforms:{...n.uniforms,scratches:{value:t}},vertexShader:`varying vec2 pos;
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
    }`},r=new Ur(new Ft(32,56),{textureWidth:640,textureHeight:448,multisample:0,shader:i});r.rotation.x=-Pn/2,s.add(r)}function T_(s,e,t){let n=new qe,i=Ct(3424853,.55,.62),r=Ct(10031917),o=Ct(14410223),a=Ct(14193938),l=Vo(15595775),c=Vo(16390209),h=Ho(2048,256,(v,y,_)=>{v.fillStyle="#b20e30",v.fillRect(0,0,y,_),v.fillStyle="#fcfaf3",v.textAlign="center",v.font="900 194px Archivo, sans-serif",v.fillText("ALABAMA   HOCKEY",y/2,194,y-410);for(let A of[7,242])v.fillRect(0,A,y,7)}),u=new tt({map:h}),f=Ho(1024,512,(v,y,_)=>{let A=v.createLinearGradient(0,0,0,_);A.addColorStop(0,"#727e94"),A.addColorStop(.16,"#c2d6ea"),A.addColorStop(.6,"#fff"),A.addColorStop(1,"#8b95a9"),v.fillStyle=A,v.fillRect(0,0,y,_);for(let M=0;M<450;M++)v.globalAlpha=.18*t(),v.fillStyle="#001322",v.save(),v.translate(y*t(),_*Math.pow(t(),.54)),v.rotate(t()-.5),v.fillRect(0,0,t()*52,t()*3.4),v.restore()});o.map=f;let d=new tn({color:10143708,transparent:!0,opacity:.105,roughness:.18,depthWrite:!1}),g=1.6;for(let v=-7;v<=7;v++){let y=v*g;Ze(n,o,y,.51,-3.42,g-.008,1.02,.092),Ze(n,a,y,.072,-3.363,g,.144,.02),Ze(n,r,y,1.055,-3.39,g,.07,.14),Ze(n,d,y,2.215,-3.43,g,2.25,.01),Ze(n,i,y+.8,2.21,-3.41,.037,2.32,.038),Ze(n,i,y,3.35,-3.41,g,.023,.04);for(let _=0;_<3;_++)Ze(n,i,y+.751,.21+.35*_,-3.366,.014,.014,.014)}Ze(n,i,0,.52,-8,33,1.04,4),Ze(n,i,0,4,-14,35,8,1),Ze(n,i,0,4.31,-10,30,.92,.5),$t(n,new Ft(6,.74),u,0,4.31,-9.35);for(let v of[3.82,4.8])Ze(n,l,0,v,-9.72,30,.03,.05);let x=new Di(new Bt(.396,.36,.15),Ct(16777215,.88),1200),m=0;for(let v=0;v<20;v++){let y=1.18+v*.285+(v>8?1.05:0),_=-5-v*.55;Ze(n,i,0,y-.31,_,30,.33,.56);for(let A=-30;A<30;A++){if(Math.abs(A)%12===6)continue;let M=new Ve(t()<.7?3212569:264219).multiplyScalar(.28+t()*.57);x.setMatrixAt(m,new Je().makeTranslation(A*.45,y,_)),x.setColorAt(m++,M)}}x.count=m,s.add(x);for(let v=-4;v<=4;v++){let y=v*2.6;for(let _ of[-6.12,-5.2]){let A=_===-6.12?2.79:4.58;Ze(n,i,y,A,_,1.64,.2,.3);for(let M=-4;M<=4;M++)Ze(n,l,y+M*.174,A,_+.16,.146,.108,.06);uu(s,e,y,A,_+.25,3.9,1.58,11459583,.98),uu(s,e,y,A,_+.25,6.7,.19,9946623,.7)}for(let _ of[3.1,3.42])Ze(n,i,y,_,-9.56,2.6,.047,.06);for(let _=0;_<4;_++)Ze(n,i,y-1+_*.6,3.26,-9.56,.047,.72,.05).rotation.z=_%2?.99:-.99;Math.abs(v)>0&&(Ze(n,r,y,.57,-3.365,1.95,.06,.02),Ze(n,r,y,.46,-3.365,1.66,.026,.02),Ze(n,c,y,1.22,-4.3,1.85,.028,.02))}for(let v=0;v<6;v++){let y=-11+v*3.8;for(let _ of[7.8,8.38])Ze(n,i,0,_,y,29,.07,.077);for(let _=-12;_<12;_+=.8)Ze(n,i,_,8.09,y,.05,1,.05).rotation.z=(Math.round(_/.8)%2?1:-1)*.95;for(let _=-2;_<=2;_++){let A=_*4.7;Ze(n,i,A,7.58,y,2.17,.25,.53),Ze(n,l,A,7.431,y,2.06,.053,.46)}}Ze(n,i,0,9.12,0,40,.4,36);for(let v of[-1,1]){Ze(n,o,v*12,.51,9,.1,1.02,25),Ze(n,r,v*12,1.055,9,.14,.07,25),Ze(n,a,v*11.94,.072,9,.023,.144,25),Ze(n,d,v*12,2.23,9,.01,2.28,25);for(let y=-1;y<13;y++)Ze(n,i,v*12,2.2,y*1.6,.04,2.34,.035)}let p=new Map;n.updateMatrixWorld();for(let v of n.children)p.has(v.material)||p.set(v.material,[]),p.get(v.material).push(v.geometry.applyMatrix4(v.matrixWorld));for(let[v,y]of p)$t(s,Yi(y),v)}function w_(s){let e=Ct(13305885,.28,.26),t=Ct(14804971);qt(s,e,[[-.94,.01,0],[-.94,1.13,0],[-.926,1.19,0],[-.877,1.234,0],[-.82,1.244,0],[.82,1.244,0],[.877,1.234,0],[.926,1.19,0],[.94,1.13,0],[.94,.01,0]],.026),qt(s,t,[[-.94,.04,0],[-.89,.04,-.55],[-.64,.04,-.91],[0,.04,-1.06],[.64,.04,-.91],[.89,.04,-.55],[.94,.04,0]],.038),qt(s,e,[[-.94,1.21,0],[-.77,1.21,-.39],[0,1.21,-.51],[.77,1.21,-.39],[.94,1.21,0]],.018),qt(s,t,[[0,.04,-1.06],[0,.45,-.86],[0,1.21,-.51]],.032);let n=[],i=[],r=86,o=34;for(let c=0;c<=o+12;c++)for(let h=0;h<=r;h++){let u=c*(r+1)+h,f=Math.min(1,c/o),d=(h/r-.5)*Pn,g=Math.sin(d),x=Math.cos(d),m=.936*g*(1+.22*x*x);n.push(m,.04+f*1.17,-Math.pow(Math.max(x,0),.66)*(1.05-f*.54)*(1-Math.max(0,c-o)/12)),c&&i.push(u-r-1,u),h&&i.push(u-1,u)}let a=new $e,l=new He(n,3);return a.setAttribute("position",l),a.setIndex(i),s.add(new hi(a,new li({color:16383999,transparent:!0,opacity:.75}))),(c,h,u)=>{let f=l.array;for(let d=0;d<n.length;d+=3){let g=Math.hypot(n[d]-c,n[d+1]-h),x=Math.max(0,u-g*.17);f[d+2]=n[d+2]-.28*Math.sin(26*x)*Math.exp(-x*6-g*2.4)*Math.min(1,-4*n[d+2])}l.needsUpdate=!0}}function A_(s){let e=Ct(1053466,.56,.02),t=Ct(1251618,.33,.5),n=Ct(1909552,.9,.05),i=Ct(16775397),r=new qe,o=new qe,a=[[0,-.013],[.036,-.013],[.038,-.0115],[.038,.0115],[.036,.013],[.034,.013],[.033,.011],[0,.011]];$t(r,new As(a.map(f=>new ve(...f)),80),e);let l=Ho(256,256,(f,d,g)=>{f.strokeStyle="#c3bdac",f.lineWidth=6,f.beginPath(),f.arc(128,128,116,0,2*Pn),f.stroke(),f.fillStyle="#e5e0d9",f.font="italic 900 126px Archivo, sans-serif",f.textAlign="center",f.fillText("ZG",123,172)});$t(r,new Ft(.063,.063),new tt({map:l,transparent:!0}),0,.0115,0).rotation.x=-Pn/2;let c=Ze(o,t,1.186,.652,.071,.033,2.24,.026,.004);c.rotation.z=-.999;let h=new en;h.moveTo(-.094,.002),h.quadraticCurveTo(-.123,.007,-.118,.042),h.quadraticCurveTo(-.119,.066,-.09,.067),h.lineTo(.19,.06),h.quadraticCurveTo(.232,.058,.266,.081),h.lineTo(.28,.045),h.quadraticCurveTo(.27,.001,.217,.001),h.closePath();let u=$t(o,new ti(h,{depth:.009,bevelSegments:3,bevelSize:.002,bevelThickness:.002}),t,0,0,.056);u.rotation.y=-.026;for(let f=0;f<24;f++)Ze(o,f%2?n:e,-.08+f*.011,.034,.061+f*28e-5,.0116,.064-f*21e-5,.016,.001).rotation.z=-.105;for(let f=0;f<4;f++){let d=.065+f*.022;Ze(c,f?i:Ct(14882873),0,d-1.12,0,.034,f?.006:.023,.029,.001)}return s.add(r,o),{puck:r,stick:o}}function E_(s,e){let t=new qe,n=new qe,i=new qe;s.add(t),t.add(n),n.add(i);let r=Ct(16119539,.23,.25),o=Ct(14673128,.65,.02),a=Ct(598090,.71,.02),l=Ct(593435,.55,.13),c=Ct(163274,.44,.15),h=Ct(12174541,.23,.83),u=Ct(198416,.88,.05),f=Ct(9214383,.72),d=Ct(15702824,.39,.22),g=new zt(0,1,0);function x(F,H,ne,ue,ae,z,U,D){let Q=$t(F,new Ht(1,24,16),H,ne,ue,ae);return Q.scale.set(z,U,D),Q}function m(F,H,ne){let ue=ne.clone().sub(H);F.position.copy(H),F.quaternion.setFromUnitVectors(g,ue.normalize()),F.scale.y=H.distanceTo(ne)}function p(F,H,ne,ue=0){let ae=[],z=[];for(let Q=0;Q<ne.length;Q++){let[fe,_e,Ae,ze=0]=ne[Q];for(let We=0;We<36;We++){let P=We*2*Pn/36,re=Q*36+We,te=Q*36+(We+1)%36,ee=1+ue*Math.sin(P*11+fe*17)*Math.sin(P*4-fe*8);ae.push(Math.sin(P)*_e*ee,fe,ze+Math.cos(P)*Ae*ee),Q&&z.push(re-36,te-36,re,te-36,te,re)}}let D=new $e;return D.setAttribute("position",new He(ae,3)),D.setIndex(z),D.computeVertexNormals(),$t(F,D,H)}function v(F){let H=new Map;for(let ne of[...F.children]){if(!ne.isMesh)continue;let ue=ne.geometry.index?ne.geometry.toNonIndexed():ne.geometry.clone();ue.deleteAttribute("uv"),ne.updateMatrix(),ue.applyMatrix4(ne.matrix),H.has(ne.material)||H.set(ne.material,[]),H.get(ne.material).push(ue),F.remove(ne)}for(let[ne,ue]of H)$t(F,Yi(ue),ne)}let y=()=>{let F=new qe;return t.add(F),F};p(n,a,[[-.054,.281,.191],[.09,.244,.187],[.16,.23,.202],[.25,.246,.219],[.37,.298,.215],[.45,.322,.186],[.516,.289,.143],[.554,.126,.125],[.55,.04,.04]],.025),p(n,c,[[-.047,.285,.201],[.006,.272,.202]],.018),p(n,o,[[.009,.272,.203],[.024,.268,.202]],.018),p(n,l,[[.499,.116,.106],[.616,.097,.088]]),qt(n,o,[[-.147,.533,.116],[0,.433,.202],[.147,.533,.116]],.012);for(let F=0;F<3;F++)qt(n,o,[[-.034,.438+F*.012,.209],[.034,.445+F*.012,.208]],.003);for(let[F,H,ne]of[[0,o,.123],[.014,c,.091]])qt(n,H,[[-ne,.296,.21+F],[-.061,.277,.225+F],[0,.177+F,.226+F],[.061,.277,.225+F],[ne,.296,.21+F]],.016);qt(n,d,[[-.042,.314,.225],[0,.276,.231],[.042,.314,.225]],.011);for(let F of[-1,1])x(n,a,F*.269,.423,0,.122,.127,.17),x(n,a,F*.265,.463,0,.12,.077,.155);v(n),p(i,r,[[-.108,.056,.085,.028],[-.066,.105,.124,.009],[.048,.121,.137],[.097,.105,.123],[.128,.073,.084],[.145,.003,.003]]),x(i,l,0,-.004,.085,.111,.119,.09),x(i,Ct(9851187),0,.016,.137,.083,.049,.042);for(let F of[-1,1]){x(i,u,.035*F,.023,.176,.022,.007,.006),qt(i,c,[[.015*F,.139,-.036],[.049*F,.118,.067],[.091*F,.071,.096],[.113*F,.037,.059]],.012),qt(i,r,[[.108*F,.038,.077],[.111*F,-.047,.085],[.066*F,-.117,.14],[.025*F,-.137,.158]],.02);for(let H=0;H<3;H++)x(i,l,.113*F,-.006+H*.023,.048,.006,.008,.01);for(let H of[.013,.077])qt(i,h,[[F*H,.076,.137-H*.41],[F*H,.042,.202-H*.48],[F*H,-.037,.198-H*.42],[F*H*.71,-.121,.172-H*.24]],.004)}for(let F of[.067,.041,-.003,-.034,-.062,-.09]){let H=.112-Math.max(0,-F)*.27,ne=.203-Math.abs(F)*.235;qt(i,h,[[-H,F,.087],[-H*.65,F,ne-.029],[0,F,ne],[H*.65,F,ne-.029],[H,F,.087]],.0037)}qt(i,r,[[-.115,.069,.081],[0,.078,.17],[.115,.069,.081]],.015),x(i,a,0,-.127,.14,.064,.044,.045),qt(i,h,[[-.091,-.081,.12],[0,-.184,.175],[.091,-.081,.12]],.005),i.position.set(0,.666,.035),i.scale.setScalar(1.055),v(i);function _(F){let H=y(),ne=y(),ue=y();Ze(H,l,0,.22,0,.233,.54,.14,.04),Ze(H,o,0,.273,.084,.266,.675,.099,.032),Ze(H,r,0,.318,.131,.227,.558,.026,.012);for(let ae of[.16,.188,.216,.39,.52])Ze(H,f,0,ae,.146,.205,.004,.003);for(let ae of[-1,1])Ze(H,a,.121*ae,.278,.139,.015,.612,.016,.006),qt(H,f,[[ae*.104,-.022,.146],[ae*.106,.308,.148],[ae*.104,.574,.145]],.0024);for(let ae=0;ae<3;ae++){let z=.287+ae*.043;Ze(H,ae===1?c:a,0,z,.153,.203,.027,.003).rotation.z=.54*F}Ze(H,r,0,.017,.164,.252,.105,.108,.028),Ze(H,a,0,.029,.217,.227,.017,.005),Ze(ne,l,0,.106,.032,.124,.134,.29,.041),Ze(ne,o,0,.039,.027,.065,.056,.29,.015),Ze(ne,h,0,.014,.022,.009,.028,.292,.006);for(let ae=0;ae<4;ae++)Ze(ne,f,0,.144-ae*.012,.082+ae*.015,.09,.006,.007);return p(ue,l,[[-.09,.11,.09],[.02,.16,.18],[.53,.171,.182],[.91,.147,.166],[1.12,.115,.136]],.018),Ze(ue,a,F*.133,.563,0,.045,.9,.19,.022),v(ue),v(ne),v(H),{side:F,pad:H,skate:ne,pants:ue,hip:new zt,knee:new zt,ankle:new zt}}function A(F){let H=y(),ne=y(),ue=y();if(p(H,a,[[-.08,.095,.117],[.17,.139,.129],[.63,.118,.115],[1,.113,.106],[1.16,.062,.078]],.022),p(H,c,[[.205,.141,.132],[.264,.137,.131]]),p(H,o,[[.56,.128,.12],[.69,.125,.119]]),p(H,c,[[.71,.124,.12],[.785,.12,.116]]),p(ne,a,[[-.18,.094,.102],[.08,.117,.111],[.73,.101,.092],[1,.099,.089]],.022),p(ne,o,[[.59,.113,.103],[.79,.106,.101]]),p(ne,c,[[.8,.106,.101],[.91,.104,.097]]),F<0){Ze(ue,l,0,-.012,0,.151,.152,.172,.051),Ze(ue,o,0,.015,.089,.211,.321,.083,.025),Ze(ue,a,0,.015,.133,.201,.31,.01,.005),Ze(ue,r,0,.015,.14,.179,.292,.01,.005);for(let ae=0;ae<3;ae++)Ze(ue,ae===1?c:a,0,.058-ae*.03,.148,.172,.021,.005).rotation.z=-.42}else{x(ue,a,0,0,0,.15,.15,.072),x(ue,l,.015,.026,.036,.112,.114,.047);for(let ae=0;ae<10;ae++){let z=-.66+ae*.355;qt(ue,o,[[Math.sin(z)*.1,.027+Math.cos(z)*.1,.068],[Math.sin(z)*.145,.027+Math.cos(z)*.15,.081]],.029)}for(let ae=0;ae<6;ae++){let z=-.072+ae*.029;qt(ue,f,[[z,-.07,.114],[z*.61,.02,.089],[z,.137,.11]],.004),qt(ue,f,[[-.083,z+.021,.112],[0,z+.021,.09],[.104,z+.021,.114]],.004)}x(ue,o,-.081,-.042,.081,.065,.12,.06).rotation.z=.68,Ze(ue,r,-.024,-.118,.085,.154,.087,.093,.027),Ze(ue,c,-.024,-.11,.135,.141,.019,.006)}return v(H),v(ne),v(ue),{side:F,upper:H,fore:ne,glove:ue,shoulder:new zt,elbow:new zt,hand:new zt}}let M=[_(-1),_(1)],w=[A(-1),A(1)],R=y(),S=y();Ze(R,l,0,1.38,0,.027,.89,.033),Ze(R,r,0,.52,0,.074,.985,.038),Ze(R,a,0,.41,.022,.072,.502,.01);for(let F=0;F<4;F++)Ze(R,c,0,.32+F*.06,.029,.063,.022,.004).rotation.z=-.33;Ze(S,l,.154,0,0,.371,.083,.041,.017);for(let F=0;F<12;F++)Ze(S,F%2?a:l,.031+F*.024,.001,.022,.021,.078,.005);v(R),v(S);let b=$t(t,new Ft(2.55,1.58),new tt({map:e,color:397346,transparent:!0,depthWrite:!1,opacity:.91}));b.rotation.x=-Pn/2,b.position.y=.004;let I,N;function V(F,H,ne,ue,ae,z,U,D,Q){t.position.set(F,0,H),N=ae,I=.701-ae*.342+D*.027,n.position.set(ne*.042,I,.005),n.rotation.set(.387+.031*ae,ue*.14,-ne*.104),i.rotation.set(-.253,ue*.24,ne*.058);for(let{side:fe,pad:_e,skate:Ae,pants:ze,hip:We,knee:P,ankle:re}of M){We.set(.125*fe,I,-.012),P.set((.228-.069*ae)*fe,.488-.339*ae,.194);let te=(1-ae)*Q*fe;re.set((.417+.204*ae+.074*te)*fe,.121+.022*ae,.027+.102*te),Ae.position.set(re.x,0,re.z),Ae.rotation.y=(.39+.28*te)*fe,Ae.rotation.z=.48*ae*fe,m(ze,We,P),_e.position.copy(re),_e.rotation.z=Math.atan2(re.x-P.x,P.y-re.y)}for(let{side:fe,upper:_e,fore:Ae,glove:ze,shoulder:We,elbow:P,hand:re}of w){let te=Math.max(0,fe*z);We.set(.273*fe+ne*.08,I+.392,.173),re.set((.447+te*.316)*fe+ne*.065+fe*D*.028,I+(fe>0?.125:-.033)+te*U+fe*.02*D,.44),P.lerpVectors(We,re,.48),P.x+=fe*.098*(1-te),P.y-=.184*(1-te*.8),P.z-=.085,m(_e,We,P),m(Ae,P,re),ze.position.copy(re),ze.rotation.z=fe>0?-.48+U*te:-.46,ze.rotation.y=-.24*fe}S.position.set(-.174+ne*.035,.048,.483),m(R,S.position,w[0].hand)}let q=new zt,X=new zt,O=new zt;function se(F,H,ne){q.set(F-t.position.x,H,ne-t.position.z);let ue=q.x,ae=q.z;if(Math.abs(ae-.48)<.061&&Math.abs(ue-S.position.x-.154)<.22&&H<.11||W(S.position,w[0].hand,.056))return"Stick save";for(let{hand:U,elbow:D,shoulder:Q,side:fe}of w){let _e=ue-U.x,Ae=H-U.y,ze=ae-U.z;if(fe>0){if(Math.hypot(_e/.19,(Ae-.022)/.18,(ze-.048)/.127)<1)return"Glove save"}else{let We=fe*.46,P=Math.cos(We),re=Math.sin(We);if(Math.abs(_e*P+Ae*re)<.143&&Math.abs(Ae*P-_e*re-.015)<.177&&Math.abs(ze-.076)<.101)return"Blocker save"}if(W(D,U,.13)||W(Q,D,.145))return"Arm save"}let z=n.position.x;if(Math.hypot((ue-z)/.169,(H-I-.63)/.17,(ae-.323)/.181)<1)return"Mask save";if(H>I-.103&&H<I+.526){let U=H>I+.268?.355:.284;if(Math.hypot((ue-z)/U,(ae-.055-.36*(H-I))/.242)<1)return"Chest save"}for(let{knee:U,ankle:D,hip:Q,pad:fe}of M){let _e=fe.rotation.z;if(O.copy(D),O.z+=.107,X.set(D.x-.552*Math.sin(_e),D.y+.552*Math.cos(_e),O.z),W(O,X,.149)||W(U,Q,.174))return N>.59?"Butterfly save":"Pad save";if(Math.abs(ue-D.x)<.09&&Math.abs(ae-D.z)<.188&&H<.16)return"Skate save"}return""}function W(F,H,ne){let ue=H.x-F.x,ae=H.y-F.y,z=H.z-F.z,U=q.x-F.x,D=q.y-F.y,Q=q.z-F.z,fe=pt((U*ue+D*ae+Q*z)/(ue*ue+ae*ae+z*z+1e-6),0,1);return(U-fe*ue)**2+(D-fe*ae)**2+(Q-fe*z)**2<ne*ne}return{pose:V,stop:se}}function Yd(s){let e=new Qn,t=new yt(27,1,.025,65);e.background=new Ve(462620),e.environment=s,e.environmentIntensity=.42,e.fog=new oo(396577,.031);let n=56,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Ho(128,128,(Y,ce,oe)=>{let ye=Y.createRadialGradient(64,64,0,64,64,64);ye.addColorStop(0,"white"),ye.addColorStop(.18,"#ffffff9f"),ye.addColorStop(.43,"#ffffff37"),ye.addColorStop(1,"#ffffff00"),Y.fillStyle=ye,Y.fillRect(0,0,ce,oe)}),o=new Kt(16186367,2.93);o.position.set(-1,5,2),e.add(o,new Vi(13626879,12897023,.82));let a=new Kt(12704767,2.3);a.position.set(2,4,-4),e.add(a),b_(e,i),T_(e,r,i);let l=w_(e),{puck:c,stick:h}=A_(e),u=$t(e,new Ft(.23,.22),new tt({map:r,color:396314,transparent:!0,depthWrite:!1}));u.rotation.x=-Pn/2;let f=uu(e,r,0,1.48,-.72,4.3,2.4,16717113,0),d=new dn(16716849,0,4);d.position.set(0,1.42,.21),e.add(d);let g=$t(e,new At(.06,.065,.144,18),Vo(10357027),0,1.38,-.46);Ze(e,Ct(1120549),0,1.27,-.46,.17,.072,.18,.014);let x=E_(e,r),m=new $e,p=new He(new Float32Array(234),3);m.setAttribute("position",p);let v=new Nt(m,new An({size:.014,color:15006207,transparent:!0,depthWrite:!1}));v.frustumCulled=!1,e.add(v);let y=Array.from({length:78},()=>new zt(i()-.5,i(),i())),_=Array.from({length:10},(Y,ce)=>{let oe=new tt({color:1250339,transparent:!0,opacity:.23-ce*.022,depthWrite:!1});return $t(e,new At(.036,.036,.023,20),oe)}),A=new $e,M=new He(new Float32Array(y.length*3),3);A.setAttribute("position",M);let w=new Nt(A,new An({size:.013,color:14349311,transparent:!0,depthWrite:!1}));w.frustumCulled=!1,e.add(w);function R(Y,ce){let oe=Math.abs(k);if(w.visible=!ce&&oe>.35&&xe<.36,!w.visible)return;w.material.opacity=pt((oe-.35)*.53,0,.8);let ye=Math.sign(k);y.forEach((Pe,De)=>{let Ge=(Y*3.85+Pe.z)%1;M.setXYZ(De,G-ye*(.4+we*.19+Ge*(.13+oe*.13))+.18*Pe.x*Ge,.016+Ge*(1-Ge)*Pe.y*.44,ie+.018+Pe.x*.38*Ge)}),M.needsUpdate=!0}function S(Y){let ce=ee-ne;v.visible=!Y&&ce>0&&ce<.38,v.visible&&(v.material.opacity=.92*(1-ce/.38),y.forEach((oe,ye)=>p.setXYZ(ye,se.x+oe.x*(.17+ce),Math.max(.01,ce*(oe.y*1.95-4.9*ce)),se.z-ce*oe.z*1.36)),p.needsUpdate=!0),_.forEach((oe,ye)=>{let Pe=ce-(ye+1)*.0045;oe.visible=!Y&&ee>=0&&Pe>0&&!j,oe.visible&&(oe.position.copy(se).addScaledVector(W,Pe),oe.position.y-=4.905*Pe*Pe,oe.rotation.copy(c.rotation))})}let b=new qe;e.add(b);let I=Vo(465191),N=Vo(16762197);for(let Y of[I,N])Y.depthTest=!1,Y.depthWrite=!1,Y.transparent=!0;$t(b,new Fi(.057,.082,48),I).renderOrder=3,$t(b,new Fi(.064,.076,48),N).renderOrder=4,$t(b,new Ts(.011,16),N).renderOrder=4;for(let Y=0;Y<4;Y++){let ce=Y*Pn*.5;Ze(b,N,.089*Math.sin(ce),.089*Math.cos(ce),.003,.009,.026,.001).rotation.z=-ce}let V=document.querySelector("#rink-score"),q=document.querySelector("#rink-feedback"),X=new Set,O=new zt,se=new zt,W=new zt,F=new zt,H=6.5,ne=.082,ue=[{lane:0,depth:1.26,pace:1.92,reflex:.223,push:6.8,shade:0},{lane:-2.55,depth:1.67,pace:2.04,reflex:.227,push:7.2,shade:.071},{lane:2.36,depth:1.12,pace:2.28,reflex:.183,push:8.5,shade:.164}],ae=new zt,z=new zt,U,D,Q,fe=mt.lerp,_e=Y=>Y*Y*(3-2*Y),Ae,ze,We=!1,P,re,te,ee,j,xe,pe,be,ke,J,E,T,G,ie,k,Z,we,me,Te,Ce,ge,Re,Fe,Ue,Ee=document.querySelector("#skip-replay"),Ke=new yt(34,1,.025,65),B=[],Me=new Array(9),Le=new Array(9),Ne=null,Se=!1,de=0,Oe=1.7;function Xe(){if(Ee){let Y=document.activeElement===Ee;Ee.hidden=!0,Y&&We&&document.querySelector("#field")?.focus({preventScroll:!0})}Ne&&(q.textContent=Ne.label),Ne=null,Se=!1,B.length=0}Ee&&(Ee.hidden=!0,Ee.onclick=()=>{!Ne||document.querySelector("#break")?.hidden===!1||Xe()});let at;function nt(){let Y=re+" goal"+(re===1?"":"s")+" \xB7 "+P+"/3 \xB7 "+Math.max(0,te).toFixed(1)+"s";Y===V.textContent&&j===at||(Y!==V.textContent&&(V.textContent=Y),at=j,V.dispatchEvent(new CustomEvent("rinkstatus",{detail:{attempt:P,remaining:Math.max(0,te),goals:re,result:j,windowTime:H}})))}function pn(){Xe(),te=H,j=null,ee=-1,xe=0,be=!1,ke=null,O.set(0,.61,0),q.textContent="",U=ue[P-1],J=U.lane,E=21.15,T=0,G=J*.127+U.shade*Re,k=0,ie=U.depth,Z=we=me=Te=0,se.set(J,.014,E-4),l(0,0,0),X.clear(),nt()}function on(Y,ce,oe){Ae=ce,ze=oe,We=!0,re=0,P=1,Re=0,pe=!1,de=0,at=void 0,pn()}function us(){We=!1,be=!1,X.clear(),Xe()}function Mn(Y,ce){O.set(pt(Y,-1.26,1.26),pt(ce,.038,1.58),0)}function si(Y,ce){let oe=new zt(Y,ce,.5).unproject(t).sub(t.position);oe.multiplyScalar(-t.position.z/oe.z).add(t.position),Mn(oe.x,oe.y)}function bi(){if(!We||j||ee>=0)return;ee=0,be=!1,ke=null,Se=!0;let Y=E-(1.18+.188*E);Ce=.082+.031*Math.hypot(Y,J-O.x,O.y)+.022*O.y,ge=ie+.68,Q=pt(55+Y*.7+4*T,48,80),Fe=pt(-G*O.x*4.5,0,1),W.subVectors(O,se).divideScalar(Ce),W.y+=4.905*Ce,ze("shot")}function Xo(Y,ce,oe){!We||j||ee>=0||!oe&&!be||(be=oe,ke=[Y,ce],si(Y,ce),oe||bi())}function Vs(Y,ce){if(We){if(Y===" "||Y==="Space"||Y==="Enter"){!pe&&ce&&bi(),pe=ce;return}ce?(X.add(Y),ke=null):X.delete(Y)}}function Fr(Y,ce,oe,ye){return Number(X.has(ce)||X.has(ye))-Number(X.has(Y)||X.has(oe))}function ri(Y,ce){j=Y,xe=0,F.copy(c.position),Ue=ce==="Glove save",Y==="goal"?(re++,nt()):Xe(),ee>=0&&(Re=Math.sign(O.x)),q.textContent=ce,ze(Y==="save"||Y==="time"?"miss":Y)}function qo(Y){if(!j)if(ee<0){te=Math.max(0,te-Y);let ce=pt(1-te/H,0,1),oe=pt(O.x,-1,1),ye=U.lane*(1-_e(pt(ce/.84,0,1))),Pe=(oe*1.31+ye-J)*9.84-T*4.23;if(T=pt(T+Y*Pe,-2.42,2.42),J+=T*Y,E=21.15-16.14*(1-(1-ce)**1.51),ke||Mn(O.x+Fr("ArrowLeft","ArrowRight","a","d")*Y*2.34,O.y+Fr("ArrowDown","ArrowUp","s","w")*Y*1.53),te<=0){ri("time","Ran out of ice");return}}else ee+=Y}function Yo(Y,ce){let oe=pt((E-5)/16,0,1),ye=ce?0:Math.sin((H-te)*6.7),Pe=ce||ee<0?0:_e(pt(ee/(Ce+.35),0,1)),De=.46+.34*oe+.014*ye*ye+.07*Pe,Ge=J+.053*ye;if(t.position.set(Ge,De,E-Pe*(.68+oe*4.2)),t.lookAt(.065*O.x*Pe,.63+.038*Pe*(O.y-.6),0),ce||t.rotateZ(-.012*T+.006*ye),t.fov=2*Math.atan(Y)*180/Pn,t.updateProjectionMatrix(),t.updateMatrixWorld(),ee<0){ke&&si(...ke);let Qe=new zt(pt(O.x,-1,1)*.24-.045,-.662,.5).unproject(t).sub(t.position);se.copy(t.position).addScaledVector(Qe,(.014-De)/Qe.y)}}function jc(Y,ce,oe){let ye=pt((E-5)/14,0,1),Pe=U.pace;if(ee<0){ie=.548+ye*(U.depth-.548),Te+=(O.x-Te)*(1-Math.exp(-Y*4.34));let gt=Te*G<0&&G*J>0;me=pt((gt?.136:.422)*Te+.22*J+U.shade*Re,-.648,.648),oe||(me+=.044*Math.sin(ce*3.3+P))}let De=U.reflex+(ee<0?0:Fe*.152),Ge=_e(pt((ee+xe-De)/.19,0,1)),Qe=pt((O.x-G)*2,-1,1),ct=fe(me,pt(O.x*.54,-.57,.57),Ge),ft=pt(30*(ct-G)-8.65*k,-U.push,U.push);if(k=pt(k+Y*ft,-Pe,Pe),(!j||ee>=0&&xe<.34)&&(G=pt(G+Y*k,-.71,.71)),ee>=0){let gt=1-_e(pt((xe-.74)/.63,0,1));Z=Ge*Qe*gt;let lt=fe(pt(1.43-O.y*.92,.32,1),1,pt(xe*3.25,0,1));we=Ge*lt*gt}let it=pt(O.y-.78+we*.39-(Z>0?.12:-.07),-.36,.45),Ye=oe?0:Math.sin(ce*7.4)*pt(Math.abs(k),0,1);Me[0]=G,Me[1]=ie,Me[2]=pt(k*.83,-1,1),Me[3]=pt(O.x,-1,1),Me[4]=we,Me[5]=Z,Me[6]=it,Me[7]=oe?0:Math.sin(ce*3.25),Me[8]=Ye,x.pose(...Me)}function Hs(Y){c.position.copy(se).addScaledVector(W,Y),c.position.y-=4.905*Y*Y}function Qc(Y,ce){let oe=0,ye=1,Pe=Math.abs(Y)/.936;for(let De=0;De<10;De++){let Ge=(oe+ye)/2;Ge*(1.22-.22*Ge*Ge)<Pe?oe=Ge:ye=Ge}return Math.max(0,(1.05-.54*pt((ce-.04)/1.17,0,1))*Math.pow(1-ye*ye,.33)-.038)}function el(){let Y=0,ce=1.1/-W.z;for(let oe=0;oe<11;oe++){let ye=(Y+ce)/2,Pe=F.x+ye*W.x,De=F.y+ye*(W.y-9.81*Ce)-4.905*ye*ye;-ye*W.z>=Qc(Pe,De)||De>1.199||Math.abs(Pe)>.907?ce=ye:Y=ye}D=Y,z.copy(F).addScaledVector(W,Y),z.y=Math.max(.014,z.y-9.81*Ce*Y-4.905*Y*Y)}function Zo(Y){let ce=(1-Math.exp(-1.45*Y))/1.45;c.position.copy(F).addScaledVector(ae,ce);let oe=Math.max(0,F.y-.014),ye=ae.y;for(let Pe=0;Pe<3;Pe++){let De=Math.sqrt(ye*ye+19.62*oe),Ge=(ye+De)/9.81;if(Y<=Ge){c.position.y=.014+oe+Y*(ye-4.905*Y);return}Y-=Ge,oe=0,ye=De*.31}c.position.y=.014}function tl(){if(c.visible=!(Ue&&j&&xe>.07),ee<0){c.position.copy(se),c.rotation.set(0,0,0);return}let Y=Math.max(0,ee-ne);if(!j){let oe=Math.max(ie-.298,se.z+W.z*Y);for(;ge>=oe&&!j;){Hs((ge-se.z)/W.z),ge-=.02;let ye=x.stop(...c.position);if(ye){ri("save",ye);let Pe=Math.sign(F.x-G)||1;ae.set(Pe*(2.36+Math.abs(W.x)*.23),.68+.66*F.y,Math.min(8,-W.z*.25))}}if(!j&&Y>=Ce){c.position.copy(O);let ye=Math.abs(O.x),Pe=O.y,De=Math.abs(Pe-1.244)<.041&&ye<.99;Math.abs(ye-.94)<.064&&Pe<1.28||De?(ri("post",De?"Off the bar":"Off the post"),ae.set(De?W.x*.81:Math.sign(F.x)*(ye>.94?5.1:-3.3),De?-3.1:.65,-W.z*.36)):ye<.876&&Pe<1.203?(ri("goal",Pe>.89?"Top shelf!":Pe<.29&&Math.abs(O.x-G)<.25?"Five-hole!":Fe>.52?"Great deke!":"Goal!"),el()):ri("miss",Pe>1.24?"Over the bar":O.x<0?"Wide left":"Wide right")}}let ce=xe;if(!j)Hs(Y);else if(j==="goal"){let oe=Math.max(0,ce-D);ce<D?Hs(Ce+ce):(c.position.copy(z),c.position.z+=.32*oe-.115*Math.sin(26*oe)*Math.exp(-oe*7),c.position.y-=4.905*oe*oe,c.position.x-=Math.sign(z.x)*Math.min(.13,Math.abs(z.x),oe*.25)),l(z.x,z.y,oe)}else if(j==="post"||j==="save")Ue||Zo(ce);else if(j==="miss"){let oe=3.304/-W.z;ce<oe?Hs(Ce+ce):(F.copy(O).addScaledVector(W,oe),F.y=Math.max(.014,F.y-9.81*Ce*oe-4.905*oe*oe),ae.set(W.x*.53,.7,-W.z*.26),Zo(ce-oe))}c.position.y=Math.max(.014,c.position.y),c.rotation.set(.14*Math.sin((ee+ce)*27),Q*(Y+.42*ce),0)}function C(){let Y=pt(ee/ne,0,1),ce=pt((ee-ne)/.22,0,1);h.position.copy(se),h.position.x+=.163+.012*Number(be)-Y*.101-ce*.19,h.position.y=.005+ce*.17,h.position.z-=.066-Y*.082+ce*.63,h.rotation.set(-.02-ce*.88,-.42-.17*O.x,-.006+ce*.31-.018*T),h.visible=ee<.305}function K(Y,ce){u.visible=c.visible,u.position.set(c.position.x,.002,c.position.z),u.material.opacity=.88/(1+6*c.position.y);let oe=Y>=0?ce?.45:Math.exp(-1.7*Y)*(.78+.22*Math.cos(20*Y)):0;f.material.opacity=oe,d.intensity=oe*5,g.material.color.set(oe?16775148:10357027)}function le(){if(!Se||xe>.4)return;let Y=j?xe:ee-ne-Ce;if(Y<-.32)return;C();let ce=B[B.length-1];ce&&ce.t===Y&&B.pop(),B.push({t:Y,playerX:J,playerZ:E,skate:T,keeper:Me.slice(),disc:[...c.position,c.rotation.x,c.rotation.y,c.rotation.z],blade:[...h.position,h.rotation.x,h.rotation.y,h.rotation.z],stick:h.visible})}function he(){let Y=B[0],ce=Math.sign(F.x-Y.keeper[0])||Math.sign(Y.playerX)||1,oe=-Math.min(.26,(Y.keeper[1]+.95)/Math.abs(W.z)),ye=D;Ne={elapsed:0,label:q.textContent,start:oe,side:ce,delay:ye},q.textContent="Replay",Ee&&(Ee.hidden=!1),b.visible=v.visible=w.visible=!1,_.forEach(Pe=>Pe.visible=!1)}function $(Y,ce){let oe=pt(Ne.elapsed/Oe,0,1),{side:ye,start:Pe,delay:De}=Ne,Ge=oe<.6?fe(Pe,0,oe/.6):fe(0,De+.201,(oe-.6)/.4),Qe=1;for(;Qe<B.length-1&&B[Qe].t<Ge;)Qe++;let ct=B[Qe-1],ft=B[Qe],it=pt((Ge-ct.t)/(ft.t-ct.t),0,1);for(let It=0;It<9;It++)Le[It]=fe(ct.keeper[It],ft.keeper[It],it);x.pose(...Le);let Ye=(It,Un,xt)=>{It.position.set(fe(Un[0],xt[0],it),fe(Un[1],xt[1],it),fe(Un[2],xt[2],it)),It.rotation.set(fe(Un[3],xt[3],it),fe(Un[4],xt[4],it),fe(Un[5],xt[5],it))};Ye(c,ct.disc,ft.disc),Ye(h,ct.blade,ft.blade),h.visible=it<.5?ct.stick:ft.stick,l(z.x,z.y,Math.max(0,Ge-De)),K(Ge,!1);let gt=pt(1.24-ce,0,1),lt=_e(oe),an=.71+F.y*.54+.14*gt,Ki=2.45-.32*gt+1.36*lt+.045*ct.skate;Ke.aspect=ce,Ke.fov=2*Math.atan(Math.max(.317,.363/ce))*180/Pn,Ke.position.set(ye*Ki+ct.playerX*.056,an+.24+.63*lt,3.55-1.37*lt+Math.min(1,ct.playerZ/20)*.29),Ke.lookAt(F.x*.31+Le[0]*.37,.43+.29*F.y,.48+.24*Math.max(0,c.position.z)),Ke.updateProjectionMatrix(),Y.render(e,Ke)}function Ie(Y,ce,oe,ye){if(!We)return;let Pe=Y.domElement,De=Pe.clientWidth/Pe.clientHeight;if(t.aspect=De,ye&&Se&&Xe(),Ne){if(Ne.elapsed+=oe,Ne.elapsed<Oe){de+=oe,$(Y,De);return}Xe()}if(j&&(xe+=oe,xe>1.46)){if(j==="goal"&&Se&&B.length>2){de+=oe,he(),$(Y,De);return}if(P===3){We=!1,Ae(re,3);return}P++,pn()}ce-=de;let Ge,Qe=Math.max(1,Math.ceil(oe*90)),ct=oe/Qe;for(let Ye=0;Ye<Qe;Ye++)qo(ct),Ge=Math.max(.166,.11/De)+_e(pt((16-E)/11,0,1))*Math.max(.146,.123/De),Yo(Ge,ye),jc(ct,ce-oe+(Ye+1)*ct,ye),tl(),le();S(ye),R(ce,ye),nt();let ft=ee<0&&!j,it=Math.abs(O.x)>=.876||O.y>=1.203;b.position.copy(O),b.visible=ft||(j==="post"||j==="miss")&&xe<1.08,N.color.set(it?16731451:16765549),N.opacity=I.opacity=ft?1:pt((1.08-xe)*4,0,1),b.scale.setScalar(Math.max(.9,E*Ge*.25/Math.min(.8,Math.max(.68,De)))),C(),K(j==="goal"?xe:-1,ye),Y.render(e,t)}return{enter:on,draw:Ie,pointer:Xo,key:Vs,leave:us}}function R_(s){let e=[],t=[498,334,544][s],n=[350,218,196][s],i=Math.min(10/t,6.88/n),r,o,a=f=>(f-t/2)*i,l=f=>(n/2-f)*i;function c(f,d,g=!1){g?(r=new Ni,o.holes.push(r)):(r=o=new en,e.push(o)),r.moveTo(a(f),l(d))}function h(...f){for(let d=0;d<f.length;d+=2)r.lineTo(a(f[d]),l(f[d+1]))}function u(f,d,g,x,m,p){r.bezierCurveTo(a(f),l(d),a(g),l(x),a(m),l(p))}if(s===0){c(42,0),h(79,0,79,36,110,24,122,59,90,69,110,98,80,118,61,91,42,118,12,98,32,69,0,59,11,24,42,36,42,0),c(14,141),h(97,141,97,299,120,299,120,349,14,349,14,299,37,299,37,190,14,190,14,141),c(277,147),u(263,142,241,139,220,139),u(167,139,141,167,141,201),u(141,249,180,258,206,268),u(226,275,231,280,231,289),u(231,303,217,305,201,302),h(191,300,189,278,143,278,143,339),u(159,346,188,350,207,350),u(258,350,286,325,286,285),u(286,241,253,229,223,218),u(204,211,196,207,196,198),u(196,186,209,183,222,185),h(231,187,234,208,277,208,277,147),c(478,148),u(452,141,433,139,412,139),u(345,139,302,183,302,248),u(302,317,341,350,403,350),u(437,350,460,345,478,338),h(478,230,402,230,402,271,426,275,426,298),u(419,301,413,301,406,301),u(378,301,359,280,359,246),u(359,207,381,188,410,188),h(431,190,434,213,478,213,478,148);let f=new en;f.absarc(a(505),l(157),15*i,0,Math.PI*2,!1);let d=new Ni;d.absarc(a(505),l(157),11.9*i,0,Math.PI*2,!0),f.holes.push(d),e.push(f),c(500,150),h(506,150),u(512,150,513,156,509,159),h(512,164,508,164,505,159,503,159,503,164,500,164,500,150),c(503,153,!0),h(503,156,506,156),u(509,156,509,153,506,153),h(503,153)}else if(s===1)c(0,218),h(81,0,155,0,236,218,175,218,161,177,75,177,61,218,0,218),c(89,133,!0),h(147,133,118,49,89,133),c(263,0),h(329,0,329,218,263,218,263,0);else{for(let f of[-13,367])c(f,194),h(f,50,f+44,50,f+44,69),u(f+56,53,f+75,46,f+98,46),u(f+139,46,f+164,67,f+164,109),h(f+164,194,f+117,194,f+117,116),u(f+117,94,f+106,85,f+87,85),u(f+66,85,f+47,98,f+47,123),h(f+47,194,f,194);c(259,0),u(304,0,333,21,333,52),u(333,73,324,84,305,92),u(327,98,342,114,342,139),u(342,174,310,196,259,196),u(208,196,176,174,176,139),u(176,114,191,98,213,92),u(194,84,185,73,185,52),u(185,21,214,0,259,0);for(let[f,d,g]of[[54,28,20],[135,34,23]]){let x=new Ni;x.absellipse(a(259),l(f),d*i,g*i,0,Math.PI*2,!0),o.holes.push(x)}}return e}function C_(s,e,t){let n=new ti(s,{curveSegments:22,depth:1.12,bevelEnabled:!0,bevelSegments:5,bevelSize:.022,bevelThickness:.036});n.translate(0,0,-.56);let i=new ht({uniforms:{...t,mode:{value:e}},vertexShader:`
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
      }`});return new je(n,i)}function I_(s,e,t){let n=[];for(let c of s)n.push(c,...c.holes);let i=[],r=[];for(let c of n){let h=Math.ceil(c.getLength()*29),u=c.getSpacedPoints(h);for(let f=0;f<6;f++){let d=.602-f*.24,g=Math.random();for(let x=0;x<=h;x++){let m=u[x];i.push(m.x,m.y,d),r.push(x/h,g,Math.random(),f)}}}let o=new $e;o.setAttribute("position",new He(i,3)),o.setAttribute("params",new He(r,4));let a=new ht({uniforms:{...t,mode:{value:e}},transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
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
      }`}),l=new Nt(o,a);return l.frustumCulled=!1,l}function P_(s,e){let t=[],n=[];for(let a of s){let l=a.getLength();if(l<2)continue;let c=a.getSpacedPoints(17);for(let h=0;h<17;h++){let u=c[h];t.push(u.x,u.y,.612),n.push(h/17+l*.27)}}let i=new $e;i.setAttribute("position",new He(t,3)),i.setAttribute("phase",new He(n,1));let r=new ht({uniforms:e,depthWrite:!1,transparent:!0,blending:Et,vertexShader:`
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
      }`}),o=new Nt(i,r);return o.renderOrder=2,o}function L_(s,e){let t=new je(new Ft(2,2),new ht({uniforms:e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}",fragmentShader:`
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
      }`}));t.renderOrder=-2,t.frustumCulled=!1,s.add(t);let n=[],i=[];for(let l=0;l<132;l++){let c=l%3,h=Math.random(),u=Math.random();for(let f=0;f<=170;f++){let d=-18+f*.22;f>0&&(n.push(d,0,0),i.push(c,h,u)),f<170&&(n.push(d,0,0),i.push(c,h,u))}}let r=new $e;r.setAttribute("position",new He(n,3)),r.setAttribute("param",new He(i,3));let o=new ht({uniforms:e,transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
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
      }`}),a=new hi(r,o);return a.frustumCulled=!1,s.add(a),a}function D_(s){let e=[];for(let i=0;i<1450;i++)e.push(Math.random()*19-9,Math.random()*15-7.5,Math.random()*12-8);let t=new $e;t.setAttribute("position",new He(e,3));let n=new ht({uniforms:s,depthWrite:!1,transparent:!0,blending:Et,vertexShader:`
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
      }`});return new Nt(t,n)}function Zd(s,e){let t=new Qn,n=new yt(30,1,.1,90);t.environment=s,n.position.z=27;let i=new qe;t.add(i);let r={time:{value:0},pulse:{value:0},px:{value:1},center:{value:new ve},scale:{value:new ve}},o=L_(t,r),a=D_(r);t.add(a);let l=[0,1,2].map(w=>{let R=new qe,S=R_(w),b={...r,scan:{value:0},energy:{value:1}},I=w===0?S.slice(0,4):S;return R.add(C_(S,w,b),I_(I,w,b),P_(I,b)),R.scale.z=w===1?1:.77,i.add(R),{group:R,uniforms:b}}),c=0,h=0,u=!0,f=0,d=0,g=0,x=0,m=[0,0,0],p=[0,0,0];function v(){g=x=0,e?.()}function y(){c=0,u=!0,h=0,f=d=0,v(),m.fill(0),p.fill(0),p[0]=.12}function _(w,R){g+=w,x=mt.clamp(x+R,-1.2,1.2),e?.()}function A(w){if(l[w]){if(w===c){v();return}for(let R=0;R<l.length;R++)p[R]=m[R];u=!1,h=0,c=w,v()}}function M(w,R,S,b){let I=w.domElement.clientWidth,N=w.domElement.clientHeight;if(!I||!N)return;let V=I/N<=1.1||I<=830,q=V?.5:.714,X=V?.616:.49,O=Math.min(I*(V?.89:.48)/10.63,N*(V?.32:.62)/7.22);r.center.value.set(q,1-X),r.scale.value.set(I/O,N/O),r.time.value=b?1.6:R,r.px.value=w.getPixelRatio()*mt.clamp(O/60,.65,1.55),n.fov=2*Math.atan(N/(54*O))*180/Math.PI,n.setViewOffset(I,N,I*(.5-q),N*(.5-X),I,N),n.updateProjectionMatrix(),h=b?3:h+S;let se=mt.smoothstep(h,0,u?1.54:1.38),W=b?1:1-Math.exp(-S*11);f+=(g-f)*W,d+=(x-d)*W;let F=b?0:Math.sin(R*.49),H=Math.sin(se*Math.PI);r.pulse.value=H;let ne=u?1-se:H;i.rotation.set(d+.129+F*.057,f-.304+(b?0:.094*Math.sin(.36*R))-.751*ne,.045+F*.015-.063*ne,"YXZ"),i.position.x=-.211,i.position.y=(b?0:.062*Math.cos(.87*R))-.41*ne,i.position.z=-1.74*ne,o.rotation.y=Math.sin(f)*.21,a.rotation.set(d*.25,f*.32,.02*F);for(let ue=0;ue<l.length;ue++){let{group:ae,uniforms:z}=l[ue],U=ue===c?mt.smoothstep(se,u?0:.288,1):mt.smoothstep(se,0,.7);m[ue]=mt.lerp(p[ue],ue===c?1:0,U),ae.visible=m[ue]>1e-4,z.scan.value=-6.6+13.6*m[ue],z.energy.value=mt.smoothstep(m[ue],0,.17),ae.position.z=(ue===c?-.16:.16)*H}w.render(t,n)}return{enter:y,draw:M,move:_,select:A,reset:v}}var{lerp:U_,smoothstep:ii}=mt,N_=new St().setFromAxisAngle(new L(1,0,0),-Math.PI/2),F_=.28,Go=(s,e=.77,t=.32)=>new Pt({color:s,metalness:e,roughness:t}),Kd=s=>new tt({color:s});function O_(s){s.traverse(e=>{if(!e.isMesh)return;let t=e.material=e.material.clone();t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 slot;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float c=cos(.28),s=sin(.28);
        slot=vec3(c*position.x-s*position.z,position.y-99.,s*position.x+c*position.z);
      `),n.fragmentShader=`varying vec3 slot;
`+n.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(slot.z>2.5&&abs(slot.x)<2.29&&abs(slot.y)<.642)discard;
      `)}})}function Jd(s){let e=new Map;function t(o,a,l,c,h,u=0,f=0){let d=o.index?o.toNonIndexed():o;d.rotateZ(f),d.rotateY(u),d.translate(l,c,h),e.has(a)||e.set(a,[]),e.get(a).push(d)}function n(o,a,l,c,h,u,f,d=0,g=0){t(new Bt(h,u,f),o,a,l,c,d,g)}function i(o,a,l,c,h=1.095){t(new At(a,a,c,70,1,!0,-h/2,h),o,0,l,0)}function r(){for(let[o,a]of e)s.add(new je(Yi(a),o))}return{box:n,band:i,add:t,finish:r}}function B_(s){let e=new qe,t=new qe;s.add(e),e.position.y=1,e.add(t);let{box:n,band:i,add:r,finish:o}=Jd(e),a=Go(11383995,.76,.42),l=Go(15067636,.87,.23),c=Go(1910328,.48,.52),h=Go(395794,.07,.92),u=Go(15180369,.64,.38),f=Kd(10672383),d=Kd(16754525);n(h,0,0,-.3,4.71,1.55,.14);for(let m of[-1,1]){n(h,2.316*m,0,1.89,.086,1.43,4.14),n(c,m*2.082,-.22,1.89,.13,.36,4.32),n(l,m*2.082,-.075,1.99,.14,.04,4.36),n(u,m*2.14,.28,1.92,.047,.045,4.08),n(h,0,m*.671,1.88,4.63,.068,4.38);let p=new en;p.moveTo(-2.28,3.64),p.lineTo(2.28,3.64);for(let _=0;_<=48;_++){let A=2.28-_*4.56/48;p.lineTo(A,Math.sqrt(4.51**2-A*A))}p.closePath(),r(new ti(p,{depth:.049,bevelEnabled:!1}).rotateX(Math.PI/2),a,0,m*.628+.0245,0);for(let[_,A,M,w]of[[4.518,.699,.18,c],[4.55,.665,.079,a],[4.563,.81,.032,l],[4.534,.926,.086,a],[4.557,1.007,.023,c],[4.51,1.826,.021,a]])i(w,_,m*A,M);let v=m*.547,y=(_,A,M,w,R,S)=>n(M,_*Math.sin(v),A,_*Math.cos(v),w,R,S,v);y(4.501,0,c,.31,2.04,.157),y(4.589,0,a,.16,1.82,.064);for(let _=0;_<8;_++)y(4.625,-.73+.206*_,_%3===1?u:c,.085,.108,.022),r(new At(.08,.08,.19,12),a,m*1.97,-.21,.49+_*.453,0,Math.PI/2);for(let _=-15;_<=15;_++){let A=_*.0332,M=(w,R,S,b,I,N)=>n(S,w*Math.sin(A),R*m,w*Math.cos(A),b,I,N,A);M(4.557,.921,_%3?c:l,.066,.048,.03),_%5===0&&(M(4.565,.804,c,.32,.154,.05),M(4.596,.804,_%10?d:f,.19,.032,.013),M(4.511,1.36,a,.072,.47,.024),M(4.534,1.51,c,.051,.073,.037))}for(let _=0;_<12;_++)n(_%3?a:u,m*2.25,-.55+.1*_,3.901,.084,.073,.16,.51*m)}for(let m=0;m<4;m++){let p=-Math.PI/2+.23+.63*m,v=Math.cos(p),y=Math.sin(p);for(let _ of[-4,2]){for(let[A,M,w]of[[.318,4.562,c],[.297,4.576,a],[.208,4.586,c],[.2,4.592,a]]){let R=new At(A,A,.012,40).rotateX(Math.PI/2);r(R,w,y*M,_,v*M,p)}for(let A=0;A<10;A++){let M=A*Math.PI/5,w=Math.sin(M)*.257;n(A%2?c:l,y*4.589+v*w,_+.257*Math.cos(M),v*4.589-y*w,.028,.028,.022,p)}}}o();let g=Jd(t);g.band(c,4.474,0,1.32);for(let m=0;m<3;m++){let p=(m-1)*.42;g.band(a,4.491,p,.398),g.band(c,4.493,p+.197,.015),g.band(l,4.495,p-.183,.026);for(let v of[-.43,-.399,.399,.43])g.box(c,4.49*Math.sin(v),p,4.49*Math.cos(v),.033,.31,.007,v)}g.finish();let x=new dn(12837119,0,4.6);return x.position.set(-1,.42,3.95),e.add(x),m=>{let p=ii(m,1.48,2.36)*(1-ii(m,4.08,4.84));t.position.y=1.43*p,t.visible=p<.998,x.intensity=1.71*p*(1-ii(m,3.38,4.5))}}function z_(s){let e=new ot(0,0,0,1),t=new L,n=new L,i=new Map;return s.traverse(r=>{if(!r.isMesh)return;if(i.has(r.material)){r.material=i.get(r.material);return}let o=r.material,a=o.clone();i.set(o,a),a.customProgramCacheKey=()=>o.customProgramCacheKey()+"-bay",a.onBeforeCompile=l=>{o.onBeforeCompile(l),l.uniforms.bayPlane={value:e},l.vertexShader=`varying float exposureAtHatch;uniform vec4 bayPlane;
`+l.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          exposureAtHatch=dot(bayPlane,modelMatrix*vec4(transformed,1.));
        `),l.fragmentShader=`varying float exposureAtHatch;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
          float opening=smoothstep(-.47,.46,exposureAtHatch);
          outgoingLight*=mix(vec3(.06,.112,.19),vec3(1.),opening);
          outgoingLight+=vec3(.06,.12,.18)*exp(-abs(exposureAtHatch-.16)*12.);
          #include <opaque_fragment>
        `)},r.material=a}),(r,o)=>{if(o>4.5){e.set(0,0,0,1);return}r.getWorldDirection(t),r.getWorldPosition(n),e.set(t.x,t.y,t.z,-t.dot(n)-4.14)}}function $d(s,e,t){O_(s.userData.hull);let n=new qe;n.rotation.y=F_,s.add(n);let i=B_(n),r=z_(e),o=new L,a=new L,l=new L,c=new St,h=new St,u=new St,f=new St,d=new hn(0,0,0,"ZXY");return(g,x,m,p,v)=>{if(r(n,g),g>=8.55)return;i(g);let y=-2.15;if(g<y){e.visible=!1;return}let _=ii(g,1.14,5.45),A=ii(g,2.12,3.35),M=ii(g,4.75,6.68),w=ii(g,5.32,8.55),R=Math.max(0,g-2.15),S=1.76+2.82*R+.94*R*R,b=ii(g,5.11,8.5),I=.28+.68*_+1.43*b,N=.19+.71*_-.71*b,V=.056+.19*_;n.getWorldPosition(o),n.getWorldQuaternion(c),u.copy(t.quaternion).invert().multiply(c),f.setFromEuler(d.set(N,-I,V)),u.slerp(f,ii(g,y,2.05));let q=6.35+x*6.36,X=ii(g,y,2.22)**1.25,O=(1.12+x*.7)*_,se=q*Math.pow(t.position.distanceTo(v)/q,1-X)+O+M*(4.12+x*1.31);a.copy(v).sub(o).applyQuaternion(h.copy(c).invert()),a.y+=ii(g,0,1.8),a.z+=U_(4.3*X,S,A),t.quaternion.copy(u).invert().premultiply(c),t.position.copy(a).applyQuaternion(c).add(o),t.translateZ(se),e.visible=g>=1.42,l.set(0,1.123,S).sub(a).applyQuaternion(u),l.z-=se,e.position.copy(l).lerp(m,w),e.quaternion.copy(u).multiply(N_).slerp(p,w)}}var jd=Math.PI/180,Qd=1600,{lerp:sn}=mt,Ln=(s,e,t)=>mt.smoothstep(s,e,t),tp=`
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
  }`,k_=tp+`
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
  }`,V_=tp+`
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
  }`;function H_(){let s=952,e=new Uint8Array(256*256*4);for(let n=0;n<e.length;n++)s=Math.imul(s,1664525)+1013904223>>>0,e[n]=s>>>24;let t=new ei(e,256,256);return t.wrapS=t.wrapT=kt,t.magFilter=t.minFilter=Ut,t.needsUpdate=!0,t}function G_(s){let e=s.children.slice(0,2),t=1.78,n=e.map(i=>{let r=Math.sign(i.position.x),o=Array.from({length:5},()=>new qe);for(let a of[...i.children]){let l=a.geometry;for(let c=0;c<5;c++){let h=new $e;for(let[u,f]of Object.entries(l.attributes)){let d=f.array.length/5;h.setAttribute(u,new wt(f.array.slice(c*d,(c+1)*d),f.itemSize))}h.translate(-r*c*t,0,0),o[c].add(new je(h,a.material))}i.remove(a),l.dispose()}return i.add(...o),{sections:o,side:r,wing:i}});return(i,r)=>{for(let{sections:o,side:a,wing:l}of n){let c=a<0?.045:0,h=Ln(i-c,.01,.94),u=Ln(i-c,.94,2.88);l.position.z=-.272*(1-h),l.rotation.x=(.28+.13*Math.sin(2.88+r*.4))*u;let f=0,d=0;o.forEach((g,x)=>{let m=(x%2?-1:1)*(Math.PI/2-.037),p=((1-h)*Math.PI/2+m)*(1-Ln(i-c,.94+x*.072,2.59+x*.072));g.position.set(f,0,d),g.rotation.y=a*p,f+=a*t*Math.cos(p),d-=t*Math.sin(p)})}}}var ep=8.6-3.2;function np(s,e,t){let n=new qe;s.add(n);let i=matchMedia("(max-aspect-ratio:11/10),(max-width:830px)"),r=new L,o=new ve,a=new ve,l={bank:{value:0},center:{value:r},lens:{value:o},sun:{value:a},radius:{value:0},day:{value:0},settled:{value:0},portrait:{value:0},clock:{value:0},grain:{value:H_()},night:{value:t}},c=new je(new Ft(2,2),new ht({vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:k_,uniforms:l,depthWrite:!1,depthTest:!1}));c.frustumCulled=!1,c.renderOrder=-100;let h=new qe;h.add(new je(new Ht(Qd,256,160),new ht({vertexShader:`
      varying vec2 v; varying vec3 view;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);view=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:V_,uniforms:l})));let u=Hd(),f=G_(u);u.traverse(V=>{if(!V.isMesh||!V.material.map)return;let q=V.material=V.material.clone();q.color.set(6856149),q.metalness=.65,q.roughness=.24,q.onBeforeCompile=X=>{X.uniforms.dawn=l.day,X.fragmentShader=`uniform float dawn;
`+X.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        float band=dot(reflected,normalize(vec3(.97,-.16,.045)));
        float amber=exp(-abs(band-.661)*27.);
        float ice=exp(-abs(band-.323)*12.);
        outgoingLight+=diffuseColor.rgb*ice*1.45;
        outgoingLight+=vec3(1.,.49,.095)*amber*dawn*.64;
        #include <opaque_fragment>
      `)}});let d=new Kt(16765843,0),g=new Kt(16754249,0),x=new Kt(9684991,0);d.position.set(4,-1,3),g.position.set(2,-3,-3),x.position.set(-3,4,3);for(let V of[d,g,x])V.target=s;n.add(c,h,u,d,g,x);let m=new L,p=new St,v=new hn(0,0,0,"ZYX"),y=1,_=new St,A=new St,M=new L,w=new L;function R(){_.identity(),y=1,e?.()}function S(V){y=V,e?.()}function b(V,q,X=0){let O=Math.hypot(V,q,X);O<1e-8||(M.set(q,V,X).multiplyScalar(1/O),_.premultiply(A.setFromAxisAngle(M,O)).normalize(),e?.())}function I(V,q,X,O,se,W){let F=se||W?-.94:-.12,H=.955,ne=se?.92:W?.31:.81,ue=se?-.77:-.84;for(let ae of[-1,1])for(let z of[-1,1])for(let U of[-1,1]){w.set(ae*10.96,z*.8,U*.38).multiplyScalar(X).applyQuaternion(p);let D=w.x/o.x,Q=w.y/o.y;O=Math.max(O,(D+H*w.z)/(H-V),(-D-F*w.z)/(V-F),(Q+ne*w.z)/(ne-q),(-Q-ue*w.z)/(q-ue))}return O}function N(V){if(n.visible=V>=5.04,!n.visible)return;let q=s.aspect,X=i.matches,O=V-11.6,se=Ln(V,5.04,12.55),W=Math.max(0,O-ep),F=Ln(O,1.96,8.28),H=Math.max(0,O-8.6);s.fov=sn(s.fov,44,F);let ne=Math.tan(s.fov*.5*jd);o.set(ne*q,ne);let ue=sn(sn(1.075,1.225,se),1.77,F),ae=Math.asin(1/ue),z=sn(sn(.046,.28,se),X?.22:.169,F),U=ae+sn(sn(-.193,.034,se),X?.174:.123,F);r.set(Math.sin(U)*Math.sin(z),-Math.sin(U)*Math.cos(z),-Math.cos(U));let D=sn(.275,X?.216:.19,F),Q=sn(sn(-94,-80,se),-104.7,F)+Math.sin(H*.073)*2.9;h.position.copy(r).multiplyScalar(ue*Qd),h.rotation.set(D-U,-(Q+90)*jd,z,"ZXY");let fe=.47*Math.min(q,1.32)-.74*se,_e=sn(sn(fe,fe*.932-.0723,se)*.933,Math.min(.55,o.x*(X?.47:.638)),F),Ae=1-1/(ue*ue),ze=r.x*_e-r.z,We=r.y*r.y-Ae,P=2*r.y*ze,re=ze*ze-Ae*(1+_e*_e),te=(-P-Math.sqrt(Math.max(0,P*P-4*We*re)))/(2*We),ee=Ln(W,1.27,2.83);a.set(_e,sn(sn(.31,(fe*.362+.1865)*.933,se),te+sn(-.022,.012,ee),Ln(O,.32,5.76)));let j=1-.84*Ln(O,1.69,5.89)+.84*ee;l.radius.value=ae,l.day.value=j,l.bank.value=Ln(O,0,4.67),l.clock.value=O,l.portrait.value=X?1:0,l.settled.value=Ln(W,1.96,2.93);let xe=Ln(W,0,8.6-ep),pe=document.body.classList.contains("detail"),be=pe?.88:X?Math.min(1.04,.81/q):Math.min(.568,1/q),ke=.83,J=pe?0:(X?.003:.438)*xe+Math.sin(H*.24)*.015,E=pe?.065:(X?-.22:.205)*xe+Math.sin(H*.35)*.017;v.set(-.55,.382,(X?Math.min(.68,.325/q):.436)+.028*Math.sin(H*.26),"ZYX"),p.setFromEuler(v).premultiply(_);let T=ke*10.95/(be*o.x),G=xe>.01?I(J,E,ke,T,pe,X):T,ie=sn(T,G,Ln(W,1.25,3.08))/y;u.scale.setScalar(ke),m.set(J*o.x*ie,E*o.y*ie,-ie),f(W,H),O>=8.55&&(u.visible=!0,u.position.copy(m),u.quaternion.copy(p));let k=Ln(O,0,1.97);d.intensity=(.74+2.01*ee)*k,g.intensity=j*7.2*k,x.intensity=1.5*k}return{update:N,craft:u,orbitPosition:m,orbitRotation:p,move:b,reset:R,zoom:S}}function $c(s){let e=new Map;s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert();s.traverse(n=>{if(!n.isMesh)return;let i=n.geometry.index?n.geometry.toNonIndexed():n.geometry;i.applyMatrix4(new Je().multiplyMatrices(t,n.matrixWorld)),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(i)}),s.clear(),e.forEach((n,i)=>s.add(new je(Yi(n),i)))}var Jc;function sp(s){if(!Jc){let e=document.createElement("canvas");e.width=512,e.height=2048;let t=e.getContext("2d");for(let n=0;n<e.height;n++){let i=160+Math.random()*18+Math.sin(n*.085)*10+Math.sin(.45*Math.floor(n/72))*19;t.fillStyle="rgb("+i+","+i+","+i+")",t.fillRect(0,n,e.width,1)}for(let n=0;n<9200;n++)t.fillStyle=n%2?"#0000000f":"#ffffff19",t.fillRect(Math.random()*512,Math.random()*2048,Math.random()*45,1);Jc=new fn(e),Jc.anisotropy=4}s.roughnessMap=s.bumpMap=Jc,s.roughness=.39,s.bumpScale=.034}var ks=Math.PI*2,Si=(s,e=.78,t=.31)=>new Pt({color:s,metalness:e,roughness:t});function qn(s,e,t,n,i,r){let o=new je(e,t);return o.position.set(n,i,r),s.add(o),o}function ip(s=!1){let e=new Uint8Array(16384);for(let r=0;r<e.length;r++)e[r]=Math.random()*256;let t=new ei(e,128,128,cs);t.magFilter=t.minFilter=Ut,t.wrapS=t.wrapT=kt,t.needsUpdate=!0;let n=new ht({uniforms:{t:{value:0},field:{value:t},cold:{value:s?1:0}},transparent:!0,blending:Et,depthWrite:!1,side:Lt,vertexShader:`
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
      }`}),i=new Ft(43,49);return i.translate(0,-24.5,0),new je(i,n)}function W_(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");e.fillStyle="#090909",e.fillRect(0,0,256,256),e.globalCompositeOperation="lighter";for(let r=4;r<=128;r*=2){let o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),l=a.createImageData(r,r);for(let c=0;c<l.data.length;c+=4){let h=Math.random()*255;l.data[c]=l.data[c+1]=l.data[c+2]=h,l.data[c+3]=255}a.putImageData(l,0,0),e.globalAlpha=.38*Math.pow(4/r,.61),e.drawImage(o,0,0,256,256)}let t=e.getImageData(0,0,256,256),n=t.data.slice();for(let r=1;r<255;r++)for(let o=1;o<255;o++){let a=4*(o+r*256),l=n[a]/255,c=n[a+4]-n[a-4],h=n[a+1024]-n[a-1024],u=Math.hypot(o-128,r-128)/128,f=mt.smoothstep(.33+.79*l-u,.03,.5),d=115+l*110+c*1.34-h*1.76+.21*(128-r);t.data[a]=d+4,t.data[a+1]=d,t.data[a+2]=d-3,t.data[a+3]=f*255}e.putImageData(t,0,0),e.clearRect(0,0,256,1),e.clearRect(0,255,256,1),e.clearRect(0,0,1,256),e.clearRect(255,0,1,256);let i=new fn(s);return i.colorSpace=vt,i}function rp(){let s=new qe,e=new qe,t=new qe,n=Si(13029852,.81,.29),i=Si(7436163),r=Si(1316638,.22,.84),o=Si(16382710),a=(z,U,D,Q,fe,_e=0,Ae=0,ze=fe,We=80)=>qn(z,new At(ze,fe,Q,We),U,_e,D,Ae),l=(z,U,D,Q,fe,_e,Ae,ze)=>qn(z,new Bt(_e,Ae,ze),U,D,Q,fe),c=0;e.position.x=c,s.add(e,t),sp(n),a(e,n,36.5,71,4.5);for(let z=2;z<71;z+=1.82)a(e,i,z,.052,4.521);for(let z=0;z<36;z++){let U=ks*z/36,D=z%9===0?.29:.058;a(e,z%9===0?o:i,12,21,D,4.5*Math.cos(U),4.5*Math.sin(U),D,8)}a(e,r,1.12,1.1,4.47);for(let z=0;z<20;z++){let U=z*ks/20;a(e,i,.46,.92,.53,3.77*Math.cos(U),3.77*Math.sin(U),.32,12)}for(let z of[-1,1]){l(e,i,4.48*z,40,.2,.32,50,.95);for(let U of[-2.85,2.85]){let D=new qe;e.add(D),D.position.set(z*3.47,67.25,U),D.rotation.y=-z*Math.sign(U)*.75;for(let Q=0;Q<=7;Q++)l(D,r,z*(.34+Q*.46),0,0,.12,3.5,1.13);for(let Q=0;Q<8;Q++)l(D,r,z*1.96,Q*.48-1.68,0,3.48,.12,1.13);l(D,i,.16*z,0,0,.34,4,1.32)}}a(e,r,70.6,2.75,4.506);for(let z=0;z<36;z++){let U=ks*z/36;l(e,n,4.48*Math.cos(U),70.6,4.48*Math.sin(U),.21,2.75,.21)}for(let z of[69.25,71.9,72.12])a(e,o,z,.21,4.535);let h=X_();s.userData.upper=h,h.position.y=98;for(let z of[-14,-8])for(let U of[-4,2]){l(t,i,z,60,U,.72,120,.72);for(let D=0;D<15;D++)U===2&&(l(t,n,z,4+D*8,-1,.28,10,.32).rotation.x=.648*(D%2?1:-1)),z===-8&&(l(t,n,-11,4+D*8,U,.35,10,.32).rotation.z=.648*(D%2?1:-1)),U===2&&l(t,i,z,8*D,-1,.49,.52,6),z===-8&&l(t,i,-11,8*D,U,6,.52,.52)}let u=new tt({color:16760683}),f=new tt({color:16774892});for(let z=0;z<16;z++){let U=z*8;for(let D of[-14,-8])l(t,i,D,U+.78,-1,.13,.16,6);l(t,i,-11,U+.78,2,6,.16,.13),l(t,z%3===0?f:u,-12,U+.54,2.22,1,.24,.28),l(t,r,-11,U-.38,-1,6.3,.13,6.3);for(let D=0;D<3;D++)l(t,i,-13+2*D,U+.43,2,.08,1,.08)}for(let z=0;z<6;z++)a(t,z%2===0?n:r,60,120,.19,-13.29+z*.65,1,void 0,8);a(t,i,125,10,.15,-13,0,.048,10),a(t,f,130,.43,.17,-13,0),l(t,r,-11,60,-1,2.1,120,2.1),l(t,n,-11,120,-1,7.8,2.5,7.8);let d=new qe;t.add(d);for(let z of[51,54,90]){l(d,i,-6,z,-1,8,1.1,6);for(let U of[-6,5])l(d,r,-4,z,U,14,1.07,1.5)}for(let z of[121,80,40])a(t,new tt({color:16733491}),z,.74,.31,-14,2);for(let z=0;z<6;z++){let U=z*ks/6;a(t,i,3,6,1.06,6*Math.cos(U),6*Math.sin(U))}a(t,r,6,2,7.2),a(t,n,7,.48,7.17),e.position.y=7.3,e.rotation.y=-.53;for(let z=0;z<4;z++){let U=15+z*6.2;a(t,n,6,12,2.6,U,-12),qn(t,new Ht(2.6,36,12),o,U,12,-12).scale.y=.55,a(t,r,13.45,.56,.36,U,-12),a(t,i,7,14,.1,U,-9.32,.1,8),l(t,n,U*.5,.67+z*.24,-7,U,.2,.24),a(t,i,6.5,12,.2,U,-8),l(t,i,U,12,-10,1,.28,4),l(t,u,U,11.94,-9.22,1,.16,.23);for(let D of[2,8,11.8])a(t,i,D,.21,2.62,U,-12)}for(let z=0;z<16;z++){let U=z*7.65;for(let D of[2.4,-4.4]){l(t,i,-11,U,D,8.7,.24,1.56),l(t,o,-11,U+.95,D+.72,8.65,.086,.075);for(let Q=0;Q<5;Q++)l(t,i,-15+Q*2,U+.5,D+.72,.08,1,.08)}for(let D of[-15,-14.4])l(t,n,D,U+3.82,-1,.14,9.93,.31).rotation.x=(z%2?1:-1)*.69;for(let D=0;D<12;D++)l(t,i,-14.75,U+.63*D,(z%2?1:-1)*(D*.515-3.1)-1,.76,.13,.49)}for(let z of[51,54,90])for(let U of[-6,5]){l(d,n,-4,z+1,U,14,.22,1.45);for(let D=0;D<9;D++)l(d,n,-10+D*1.54,z+.68,U+.67,.15,1.66,.13).rotation.z=(D%2?1:-1)*.94;l(d,u,2.78,z+.87,U,.35,.35,1.59)}for(let z=0;z<40;z++){let U=ks*z/40,D=7.28*Math.sin(U),Q=7.28*Math.cos(U);a(t,n,6.25,2.78,.078,D,Q,.078,7),l(t,z%3?i:f,D,5.7,Q,.8,.24,.38).rotation.y=U}for(let z of[7.58,6.77])qn(t,new Mo(7.28,.065,6,64),o,0,z,0).rotation.x=Math.PI/2;for(let z=0;z<6;z++){let U=z*ks/6;l(t,i,6*Math.sin(U),2.3,6*Math.cos(U),.5,5.89,1.02).rotation.set(0,U,-.77,"YXZ")}d.removeFromParent(),$c(d),$c(e),$c(t),t.add(d);let g=new qe,x=new qe;s.add(g),g.add(x,h),x.add(e),e.position.y=-36,h.rotation.y=-.53;let m=ip();e.add(m);let p=W_(),v=Array.from({length:88},(z,U)=>{let D=new wn(new xn({map:p,depthWrite:!1,rotation:U*.51}));return t.add(D),D}),y=document.createElement("canvas");y.width=y.height=128;let _=y.getContext("2d"),A=_.createRadialGradient(64,64,0,64,64,64);A.addColorStop(0,"#fff1d8"),A.addColorStop(.28,"#ff9334af"),A.addColorStop(1,"#ff5d2100"),_.fillStyle=A,_.fillRect(0,0,128,128);let M=new wn(new xn({map:new fn(y),depthWrite:!1,blending:Et}));e.add(M),M.position.y=-6;let w=new dn(16747321,0,72);w.position.set(c,6,4),t.add(w);let R=new Ve(16766364),S=new Ve(16738595),b=new Ve(12499131),I=mt.smoothstep,N=ip(!0);h.add(N),N.position.y=-27.25;let V=M.clone();V.material=M.material.clone(),h.add(V),V.position.y=-28.34;let q=new dn(8506879,0,42);h.add(q),q.position.y=-28;let X=new xn({map:M.material.map,depthWrite:!1,opacity:.71,blending:Et});for(let[z,U,D]of[[-13,130,0],[-14,120,3],[-14,80,3],[-14,40,3],[-8,112,3],[-8,64,3],[-8,16,3],[15,12,-9],[34,12,-9]]){let Q=new wn(X);Q.position.set(z,U,D),Q.scale.setScalar(U===130?5:3.2),t.add(Q)}let O=new $e,se=[],W=[];for(let z=0;z<188;z++){let U=z*2.39996,D=.15+Math.random()*.85;se.push(4.5*Math.cos(U),0,4.5*Math.sin(U)),W.push(Math.cos(U)*D,-Math.random(),Math.sin(U)*D)}O.setAttribute("position",new He(se,3)),O.setAttribute("velocity",new He(W,3));let F=new ht({transparent:!0,depthWrite:!1,blending:Et,uniforms:{age:{value:0},heat:{value:0}},vertexShader:`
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
      }`}),H=new Nt(O,F);H.frustumCulled=!1,g.add(H);let ne=Array.from({length:28},(z,U)=>{let D=new wn(new xn({map:p,depthWrite:!1,rotation:U*.78,color:12705023}));return g.add(D),D}),ue=new L,ae=-1;return s.userData.lift=z=>{ae=z},s.userData.target=z=>ue.set(0,z,0).applyQuaternion(g.quaternion).add(g.position),s.userData.animate=z=>{let U=Math.max(0,ae),D=Math.max(0,U-.35),Q=16*D*D,fe=.17*I(U,2.65,5.2)+.68*I(U,4.9,8.6)+.48*I(U,8.05,11.6),_e=Math.max(0,U-7.57),Ae=Q*.37*I(U,3.2,8);g.position.set(Ae,7.3+Q,0),g.rotation.z=-fe,t.visible=U<5.04;let ze=17*Math.max(0,_e-.42)**2;x.position.set(-6*_e*_e+ze*Math.sin(fe),36-28*_e*_e-5*_e-ze*Math.cos(fe),-5*_e*_e),x.rotation.z=1.81*I(_e,0,2.73),x.visible=U<11.6,h.rotation.y=-.53+.67*I(U,3.6,7.3)-.8*I(U,7.8,11.6),d.position.x=-6.9*I(U,0,1.14);let We=ae<0?0:(.26+.74*I(U,0,.53))*(1-I(U,7.12,7.54));m.visible=M.visible=We>0,m.material.uniforms.t.value=z,m.scale.set(1+.43*I(U,3.2,6.8),We*(1+.86*I(U,1.4,5.5))*(.96+.04*Math.sin(z*68)),1),M.scale.setScalar(49+6*Math.sin(z*39)),M.material.opacity=We*(.88-.47*I(U,1.1,3.25)),w.intensity=We*25400*(1-I(U,1.5,3.03))*(.895+.105*Math.sin(z*35)),H.visible=U>.46&&U<1.68||U>7.56&&U<8.78,H.position.y=U<7?2:72,F.uniforms.age.value=U<7?U-.46:U-7.56,F.uniforms.heat.value=U<7?1:0;let P=I(U,7.56,7.98)*(1-I(U,11.6-.12,11.6+.74));N.visible=V.visible=P>0,N.material.uniforms.t.value=z,N.scale.set(.7,P*(1.16+.038*Math.sin(z*56)),1),q.intensity=P*(1560-1180*I(U,7.87,8.57)),V.scale.setScalar(32+30*Math.exp(-Math.abs(U-7.96)*4)),V.material.opacity=P*.5,ne.forEach((re,te)=>{let ee=te*2.4,j=(z*.38+te/28)%1,xe=I(U,3.28,3.94)*(1-I(U,4.12,4.7)),pe=I(U,7.56,7.74)*(1-I(U,7.78,8.45)),be=U<2?1-I(U,.35,1.88):Math.max(xe,pe);if(re.visible=be>0,!!re.visible)if(U>7){let ke=4.61+_e*(11+te%14);re.position.set(ke*Math.cos(ee),72-_e*(6+te%12),ke*Math.sin(ee)),re.scale.setScalar(1.8+_e*12),re.material.opacity=.57*pe}else U<2?(re.position.set(4.38+j*9,(te%2?89:53)-j*9+Math.sin(ee),2.1+j*Math.cos(ee)*2),re.scale.setScalar(2+j*11),re.material.opacity=.22*be*Math.sin(j*Math.PI)):(re.position.set(Math.cos(ee)*(4+j*9),105-j*25,Math.sin(ee)*(4+j*9)),re.scale.setScalar(3+j*12),re.material.opacity=.57*be*Math.sin(j*Math.PI))}),t.visible&&v.forEach((re,te)=>{let ee=U-te%23*.059;if(re.visible=ee>0&&U<4.52,!re.visible)return;let j=te*2.4,xe=Math.sqrt(ee),pe=xe*(17+te%49),be=Math.sin(j)>0,ke=xe*(18+te%23)+2,J=be?(te%2?1:-1)*(ke*.43+3+pe*.52):Math.cos(j)*pe;re.position.set(J,xe*(2+te%12)+ee*ee,Math.sin(j)*pe*(be?.39:.94)),re.scale.setScalar(ke);let E=(1-I(pe,3,72))*(1-I(U,1.35,2.58));re.material.color.copy(b).lerp(S,.91*E).lerp(R,I(E,.68,1)),re.material.rotation=te*.51+ee*(te%2?-.59:.52),re.material.opacity=(be?.71:.94)*(1-I(U,2.96,4.52))})},s}function X_(){let s=new qe,e=new qe;e.add(s),s.position.y=-98;let t=Si(12830929,.86,.245),n=Si(8160141,.65,.28),i=Si(2106153,.24,.68),r=Si(16643564,.9,.22),o=(x,m,p,v,y,_=0,A=0,M=y,w=80)=>qn(x,new At(M,y,v,w),m,_,p,A),a=(x,m,p,v,y,_,A,M)=>qn(x,new Bt(_,A,M),m,p,v,y),l=document.createElement("canvas");l.width=768,l.height=1536;let c=l.getContext("2d");c.fillStyle="#414349",c.fillRect(0,0,768,1536);for(let x=0;x<102;x++)for(let m=-1;m<44;m++){c.beginPath();for(let v=0;v<6;v++)c.lineTo((m+x%2*.5)*17.32+9.6*Math.sin(v*Math.PI/3),x*15+9.6*Math.cos(v*Math.PI/3));let p=Math.floor(17+Math.random()*18);c.fillStyle="rgb("+p+","+(p+2)+","+(p+5)+")",c.fill()}let h=new fn(l);h.wrapT=kt,h.repeat.y=2,h.anisotropy=6,i.map=h,i.color.setHex(6580597),i.bumpMap=h,i.bumpScale=.07,sp(t);let u=[new ve(4.5,72),new ve(4.5,104)];for(let x=1;x<=32;x++)u.push(new ve(4.5*Math.pow(1-(x/32)**2,.72),104+20*x/32));let f=.28-Math.PI/2;for(let x of[t,i]){let m=new As(u,88,f+(x===t?0:Math.PI),Math.PI),{position:p,uv:v}=m.attributes;for(let y=0;y<v.count;y++)v.setY(y,(p.getY(y)-72)/52);qn(s,m,x,0,0,0)}let d=Si(6714241,.55,.48),g=Si(3422012,.48,.54);for(let x=73;x<104;x+=1.82)qn(s,new At(4.514,4.514,.048,48,1,!0,f,Math.PI),n,0,x,0);for(let x of[-1,1])for(let m of[!0,!1]){let p=m?[[3.4,106],[7.23,105.5],[6.6,110.4],[2.8,116.1]]:[[4.12,72.4],[8.67,72.4],[8.41,80],[4.12,86.1]],v=new en(p.map(([M,w])=>new ve(M*x,w))),y=qn(s,new ti(v,{depth:.47,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),d,0,0,-.2);y.rotation.y=.28;let _=y.geometry.attributes;for(let M=0;M<_.uv.count;M++)_.uv.setXY(M,_.position.getX(M)/14,_.position.getY(M)/52);let A=new qe;A.rotation.y=.28,s.add(A);for(let M of[1,-1]){let R=qn(A,new Es(v),M===1?d:i,0,0,M===1?.36:-.29).geometry.attributes.uv;for(let S=0;S<R.count;S++)R.setXY(S,R.getX(S)/14,R.getY(S)/52)}for(let M=0;M<4;M++){let[w,R]=p[M],[S,b]=p[(M+1)%4];a(A,g,x*(w+S)/2,(R+b)/2,.04,Math.hypot(w-S,R-b)+.07,.18,.81).rotation.z=Math.atan2(b-R,x*(S-w))}for(let M=0;M<(m?5:8);M++){let w=(m?106.3:73)+M*1.32,R=m?3.92:4.42,S=m?Math.min(2.7,(115-w)*.58):Math.min(3.96,(86-w)*.68);a(A,n,x*(R+S/2),w,.378,S,.044,.039),a(A,r,x*(R+.16),w,.39,.24,.11,.05)}o(s,n,m?110:79,m?8:13,.33,x*(m?3.8:4.3),-x*1.13)}for(let x=0;x<4;x++){let m=x*Math.PI/2+.28;for(let p of[74.48,95.88]){let v=4.495*Math.sin(m),y=4.495*Math.cos(m);a(s,n,v,p,y,.88,.54,.11).rotation.y=m;for(let _ of[-.2,.2])o(s,g,p,.16,.14,v+_*Math.cos(m),y-_*Math.sin(m),.14,12).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}}for(let x=0;x<5;x++){let m=105+x*2.25,p=4.5*Math.pow(1-((m-104)/20)**2,.72);qn(s,new At(p+.005,p+.005,.035,64,1,!0,f,Math.PI),n,0,m,0)}for(let x=0;x<4;x++){let m=f+.23+x*.63;for(let p of[74,87,95,101])o(s,n,p,.13,.31,4.48*Math.sin(m),4.48*Math.cos(m),.32,20).quaternion.setFromUnitVectors(new L(0,1,0),new L(Math.sin(m),0,Math.cos(m)))}for(let x of[-1,1]){let m=a(s,n,0,89,0,.28,32,.17),p=x>0?1.69:-1.13;m.position.x=Math.sin(p)*4.52,m.position.z=Math.cos(p)*4.52,m.rotation.y=p;for(let v=0;v<18;v++){let y=a(s,r,4.56*Math.sin(p),74+v*1.73,4.56*Math.cos(p),.38,.116,.27);y.rotation.y=p}}o(s,i,73,.1,4.47);for(let x=0;x<3;x++){let m=x*ks/3;for(let[p,v,y]of[[1.33,2.88,m],[.72,1.06,m+Math.PI/3]]){let _=Math.cos(y)*v,A=Math.sin(y)*v,M=qn(s,new At(p*.45,p,2.9,36,4,!0),n,_,72.18,A);M.material.side=Lt;for(let w=0;w<9;w++)o(s,t,70.79+w*.26,.063,p*(1-.049*w),_,A);o(s,i,70.752,.03,p*.947,_,A)}}return $c(s),e.userData.hull=s,e}var pu=Math.PI*2,rn=mt.smoothstep;function Nr(s,e,t,n,i,r){let o=new je(s,e);return o.position.set(t,n,i),r.add(o),o}var q_=`
  varying vec2 uv0;
  void main(){
    uv0=uv;
    gl_Position=vec4(position.xy,.999999,1.);
  }`,du=`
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
`;function Y_(s){let t=new Uint8Array(65536);for(let u=0;u<t.length;u++)t[u]=Math.random()*256;let n=new ei(t,256,256,cs);n.wrapS=n.wrapT=kt,n.magFilter=Ut,n.minFilter=Rn,n.generateMipmaps=!0,n.needsUpdate=!0;let i={t:{value:0},sec:{value:0},field:{value:n},aspect:{value:1}},r=new ht({uniforms:i,side:Jt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${du}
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
    }`}),o=Nr(new Ht(2750,40,26),r,0,0,0,s);o.renderOrder=-2;let a=new ht({uniforms:i,vertexShader:"varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",fragmentShader:`${du} varying vec3 v;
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
    }`}),l=Nr(new Ft(15e3,15e3),a,0,-2.8,0,s);l.rotation.x=-Math.PI/2;let c=new ht({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:q_,fragmentShader:`${du} varying vec2 uv0;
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
      }`}),h=Nr(new Ft(2,2),c,0,0,0,s);return h.frustumCulled=!1,h.renderOrder=18,(u,f,d)=>{i.t.value=u,i.sec.value=d,i.aspect.value=f.aspect,o.position.copy(f.position),o.visible=l.visible=d<5.04,h.visible=d>3.73&&d<6.27}}function Z_(){let s=document.createElement("canvas");s.width=s.height=1024;let e=s.getContext("2d");e.translate(512,512),e.scale(8.65,8.65);for(let i=-10;i<10;i++)for(let r=-10;r<10;r++){let o=75+Math.random()*20;e.fillStyle="rgb("+o+","+(o+1)+","+(o+4)+")",e.fillRect(i*6,r*6,5.93,5.93)}for(let i=0;i<22e3;i++)e.fillStyle=i%2?"#ffffff13":"#08081224",e.fillRect(Math.random()*118-59,Math.random()*118-59,.14,.14);let t=(i,r,o,a=[])=>{e.setLineDash(a),e.beginPath(),e.arc(0,0,i,0,pu),e.lineWidth=r,e.strokeStyle=o,e.stroke()};t(49,6,"#191b23"),t(49,.22,"#c4b28f",[2,1]),t(45,.22,"#dad9de"),t(53,.22,"#dad9de"),t(58,1,"#1a1b22"),t(58,.8,"#c69c56",[2,2]),t(23,.28,"#d39a56"),t(22,.55,"#d39a56",[.5,.6]),t(10,5,"#17191f"),t(8,.18,"#d39a56");for(let[i,r,o]of[[-11,1,14],[0,0,15],[15,-12,7],[21,-12,7],[27,-12,7],[34,-12,7]]){let a=e.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"#0a0912"),a.addColorStop(1,"#08071200"),e.fillStyle=a,e.fillRect(i-o,r-o,2*o,2*o)}for(let i=0;i<18;i++){e.rotate(pu/18);let r=e.createRadialGradient(56,0,0,56,0,6);r.addColorStop(0,"#ffefd8"),r.addColorStop(.3,"#e48d50a0"),r.addColorStop(1,"#ff913600"),e.fillStyle=r,e.fillRect(50,-6,12,12)}let n=new fn(s);return n.anisotropy=8,n.colorSpace=vt,n}function K_(s){let e=new ht({vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p;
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
    }`});Nr(new Ft(2600,1400),e,0,-1.68,0,s).rotation.x=-Math.PI/2}function J_(s){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");for(let M=0;M<32;M++)for(let w=0;w<32;w++){let R=75+Math.random()*18;t.fillStyle="rgb("+R+","+(R+1)+","+(R+3)+")",t.fillRect(M*16,w*16,15.74,15.74)}for(let[M,w,R]of[[-37,-28,22],[-42,28,16],[-95,-34,24],[-95,25,22],[-90,39,16],[33,-11,13],[-8,2,18]]){let S=(M+128)*512/188,b=(w+69)*512/124,I=t.createRadialGradient(S,b,0,S,b,R*3.7);I.addColorStop(0,"#060812f3"),I.addColorStop(1,"#05060b00"),t.fillStyle=I,t.fillRect(0,0,512,512)}let n=new fn(e);n.colorSpace=vt,n.anisotropy=4;let i=new Pt({color:14867673,roughness:.84,map:n}),r=new Pt({color:8818846,metalness:.6,roughness:.42}),o=new Pt({color:2303276,metalness:.38,roughness:.76}),a=new Pt({color:13406803,metalness:.47,roughness:.65}),l=new tt({color:16759652}),c=new tt({color:13822975}),h=new tt({color:16727832}),u=new At(1,1,1,24),f=new Bt(1,1,1),d=new Ht(1,20,10),g=new Map,x=(M,w,R,S,b,I,N,V,q=0,X=0,O=0)=>{let se=M.id+"-"+w.id;g.has(se)||g.set(se,{shape:M,m:w,matrices:[]});let W=new Tt;W.rotation.set(q,X,O,"YXZ"),W.position.set(R,S,b),W.scale.set(I,N,V),W.updateMatrix(),g.get(se).matrices.push(W.matrix)},m=(M,...w)=>x(f,M,...w),p=(M,w,R,S,b,I,N=0)=>x(u,M,w,R,S,b,I,b,0,0,N),v=[];function y(M,w,R,S,b=l){m(b,M,w,R,S*.46,S*.28,S*.38),v.push([M,w,R,S,b.color])}m(i,-34,-1.16,-7,188,2.28,124),m(i,-69,-.97,-80,112,1.73,47),m(o,-30,.011,-50,190,.046,9),m(o,-34,-1.71,55,189,3.78,1),m(o,-127,-1.71,-6,1,3.78,122),m(o,59,-1.71,-6,1,3.78,122);for(let M=0;M<44;M++){let w=-127+M*4.27;m(r,w,-1.3,55.48,.36,3.41,.58),m(a,w,.57,55,.1,1.19,.13),m(a,w+2.12,1.06,55,4.25,.11,.12),M%5===0&&y(w,1.3,55,.81)}for(let M=0;M<29;M++){let w=-62+M*4;m(r,59.68,-1.22,w,.88,3.45,.67),m(a,59,.62,w,.12,1.22,.12),m(a,59,1.16,w+2,.12,.09,4.02)}m(o,-89,.07,47,78,.12,7),m(o,-104,.06,13,9,.13,69);for(let M=0;M<18;M++)m(a,-124+M*4,.14,47,2,.043,.15);for(let M=0;M<9;M++){let w=-112+M*5.3;m(r,w,1.5,38,4.4,3,9.2),m(o,w,1.4,42.65,4.1,2.7,.18),m(r,w,3.45,38,3.8,.91,4.1),y(w,3.11,42.72,.93,M%3===0?l:c)}for(let M=0;M<42;M++)m(a,55-M*4,.057,-50,2,.043,.15);m(o,-57,.024,-1,8,.08,103);for(let M=0;M<15;M++)m(a,-57,.07,46-M*6,.15,.06,2.6);for(let[M,w,R]of[[-37,-23,1],[-48,-23,1],[-37,-36,.93],[-48,-36,.93],[-37,28,.75],[-45,28,.75]]){let S=24*R;p(i,M,1,w,5.1,2),p(r,M,S/2+1,w,4.13*R,S),x(d,r,M,S+1,w,4.12*R,1.85,4.12*R),p(o,M,S+3,w,.56,1.12);for(let b=0;b<7;b++)p(b===5?a:o,M,2+S*b/7,w,4.18*R,.19);p(r,M-1,S/2+1,w+4.32*R,.21,S),p(o,M+1,S/2+1,w+4.32*R,.11,S),m(r,M,S+.72,w+4.23*R,4,.14,2.24);for(let b=0;b<7;b++)m(r,M+1.9-b*.65,S+1.24,w+4.88*R,.075,.98,.075);m(r,M,S+1.7,w+4.88*R,4,.09,.09),y(M,S+1.76,w+4.94*R,.9,c)}for(let M of[-12,18]){for(let w=0;w<12;w++){let R=-7-w*6;m(o,R,1.96,M,.27,3.92,1.54),m(r,R,3.89,M,.55,.33,4.1),m(r,R,3.1,M+.89,.16,2.56,.15,.89),y(R,4.39,M+2.2,.6)}for(let w=0;w<5;w++)p(w===0?a:r,-40,4.39,M-1.69+w*.81,.26,72,Math.PI/2)}for(let[M,w]of[[-92,-24],[-103,-45],[-84,26],[-88,-74]]){m(i,M,2.83,w,23,5.8,13),m(o,M,5.7,w,24,.58,14);for(let R=0;R<4;R++)m(r,M+8-R*5,6.53,w,3,1.21,3),m(o,M+8-R*5,2.43,w+6.54,3,4.82,.06),y(M+8-R*5,4.88,w+6.74,1.1);for(let R=0;R<8;R++)m(r,M+11.65,2.83,w-6+R*1.6,.26,5.8,.13)}for(let[M,w,R]of[[-64,-42,46],[-68,29,27],[39,-38,36],[47,22,19],[-119,-71,35],[11,-54,27]]){let S=Math.ceil(R/4),b=2.68;for(let I of[-1,1]){for(let N of[-1,1])m(r,M+I*b/2,R/2,w+N*b/2,.16,R,.16);for(let N=0;N<S;N++){let V=R/S;m(o,M,V*N,w+I*b/2,b,.21,.18),m(r,M,V*(N+.5),w+I*b/2,.15,Math.hypot(b,V),.15,0,0,Math.atan(b/V)*(N%2?1:-1)),m(r,M+I*b/2,V*(N+.5),w,.15,Math.hypot(b,V),.15,Math.atan(b/V)*(N%2?1:-1))}}m(o,M,R,w,4,.64,4),p(r,M,R+2,w,.124,4),y(M,R+4,w,1.25,h);for(let I of[-1,0,1])y(M+I*.82,R-.14,w+2.04,1.48,c)}for(let M=0;M<118;M++){let w=M*pu/118,R=56*Math.sin(w),S=56*Math.cos(w);m(a,R,.6,S,.08,1.18,.08),m(o,R,1.18,S,3.02,.088,.088,0,w),M%4===0&&y(R,1.3,S,.95)}for(let M=0;M<32;M++)y(-119+5.3*M,.84,-56,1.15,M%3===0?c:l);for(let{shape:M,m:w,matrices:R}of g.values()){let S=new Di(M,w,R.length);R.forEach((b,I)=>S.setMatrixAt(I,b)),s.add(S)}let _=new $e;_.setAttribute("position",new He(v.flatMap(M=>M.slice(0,3)),3)),_.setAttribute("color",new He(v.flatMap(M=>M[4].toArray()),3)),_.setAttribute("size",new He(v.map(M=>M[3]),1));let A=new ht({transparent:!0,depthWrite:!1,vertexColors:!0,blending:Et,vertexShader:`varying vec3 pigment;attribute float size;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      pigment=color;
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*4900./max(1.,-p.z),2.,120.);
    }`,fragmentShader:`varying vec3 pigment;void main(){
      vec2 p=gl_PointCoord-.5;
      float a=exp(-length(p)*9.)*.57+exp(-length(p*vec2(6.,83.)))*.34;
      gl_FragColor=vec4(pigment,a);
    }`});s.add(new Nt(_,A))}function op(s,e,t){let n=new Qn,i=new yt(52,1,.15,8100);n.environment=s;let r=np(i,t,e),o=new Kt(16757352,5.7);o.position.set(4,4,-10);let a=new Kt(10668031,1.84);a.position.set(-3,6,10);let l=new Vi,c=new Ve(13229055),h=new Ve(16749915),u=new Ve(16777215),f=new Ve(5404079),d=new St,g=new St;n.add(i,o,a,l);let x,m,p,v;function y(){p=Y_(n),x=rp(),v=$d(x.userData.upper,r.craft,i),m=new qe,n.add(x,m),K_(m),J_(m);let N=new Pt({map:Z_(),roughness:.81,metalness:.1});Nr(new Ts(55.86,100),N,0,.083,0,m).rotation.x=-Math.PI/2;let V=new Pt({color:2433831,roughness:.8});Nr(new At(56.1,61,2.6,88),V,0,-1.26,0,m)}let _=0,A=0,M=-1,w=new L,R=new Ve(16757352),S=new Ve(16772824);function b(N,V,q,X,O,se){let W=i.aspect,F=W<1.06,H=Math.max(0,O);_+=(A-_)*(X?1:1-Math.exp(-q*6)),i.fov=52,x.userData.lift(O),x.userData.animate(V),m.visible=O<5.04;let ne=_+.28+Math.sin(V*.19)*.055,ue=0;if(H<.76){let ae=rn(H,0,.86),z=F?Math.max(0,770-N.domElement.clientHeight)*.23*(1-ae):0,U=F?282-102*ae+z*2.55:185-44*ae,D=F?106-44*ae+z:66-13*ae,Q=F?0:Math.min(58,W*30)*(1-ae),fe=ne+H*.14;i.position.set(Math.sin(fe)*U-Q*.4,31-18*ae,Math.cos(fe)*U),w.set(-Q,D,0),ue=ae*.41}else if(H<1.84){let ae=(H-.76)/1.08,z=.134-ae*.22,U=52+ae*18+se*14;i.position.set(Math.sin(z)*U,11.3+ae*9,Math.cos(z)*U),w.copy(x.userData.target(12-13*ae)),i.fov=51+ae*12,ue=.21}else if(H<5.04){let ae=(H-1.84)/3.2,z=x.userData.target(0).y,U=.23-.92*ae,D=201-36*ae+se*24;w.copy(x.userData.target(58)),i.position.set(w.x+D*Math.sin(U),z-18-ae*46,D*Math.cos(U)),i.fov=50+ae*5,ue=.31*(1-ae)}else{let ae=rn(H,5.04,7.49),z=rn(H,7.88,9.45),U=rn(H,8.43,11.6+.63),D=-.73+.85*ae+.27*z+.38*U,Q=58+4*ae+36*rn(H,7.88,10.44),fe=(191-14*ae-91*rn(H,7.45,10.39)-16*U)*(1+se*(.15+.26*ae+.37*z));w.copy(x.userData.target(Q)),i.position.set(w.x+fe*Math.sin(D),w.y+fe*(.43-.65*ae+.08*z-.35*U),fe*Math.cos(D)),i.fov=50-4*z+U*4,ue=.32*Math.exp(-Math.abs(H-7.76)*6)}w.x+=ue*Math.sin(H*81),w.y+=ue*Math.cos(H*65),i.lookAt(w),H>5.04&&i.rotateZ(-.13*rn(H,5.04,7.24)+.17*rn(H,8.1,10.24)-se*.28*rn(H,5.04,8.86))}function I(N,V,q,X,O){let se=O??(M<0?-1:X?20.2:(performance.now()-M)/1e3),W=Math.max(0,se),F=se-11.6,H=N.domElement.clientWidth/N.domElement.clientHeight,ne=rn(1.17-H,0,.75);i.aspect=H,x&&(x.visible=F<8.55,F<8.55?b(N,V,q,X,se,ne):m.visible=!1,p(V,i,W)),r.update(se),v?.(F,ne,r.orbitPosition,r.orbitRotation,w);let ue=rn(W,8.95,10.9)*(1-rn(W,10.9,12.94));if(ue){let D=i.position.distanceTo(w)*ue;i.translateX(-D*(.109-.085*ne)),i.translateY(-D*.092)}i.updateProjectionMatrix();let ae=rn(W,4.3,7.08);o.color.copy(R).lerp(S,ae);let z=rn(F,0,1.97),U=1-rn(F,.08,2.7);return o.intensity=(5.7+ae*1.46)*U,a.intensity=(1.84+.76*ae)*U,l.color.copy(c).lerp(u,z),l.groundColor.copy(h).lerp(f,z),l.intensity=.65-.25*z,n.environmentIntensity=1.04-.19*z,g.copy(d).slerp(i.quaternion,rn(F,.08,2.7)),n.environmentRotation.setFromQuaternion(g),N.render(n,i),se>=20.2?1:Math.max(0,F/8.6)}return{draw:I,reset:r.reset,zoom:r.zoom,enter(){x||y(),M=-1,_=A=0,r.reset()},finish(){M=performance.now()-20.2*1e3,r.reset()},move(N,V,q){M<0?A+=N:r.move(N,V,q)},active:()=>M>=0,lift(){M<0&&(M=performance.now())}}}var ap=[[[-.17,2.99,0],[-.07,5.23,.03],[-.04,7.42,-.13],[.15,8.85,-.37],[.26,10.32,-.72],[1.39,.93,.72],[1.25,-4.81,4.6],[1.14,-11.87,6.84],[1.4,-11.33,8.75],[3.2,8.39,-.23],[3.57,3.86,-2.26],[3.99,.72,-3.35],[4.15,-.06,-3.34],[-2.11,1.4,.51],[-1.49,-5.17,-2.25],[-.86,-11.72,-4.99],[-.56,-12.97,-3.32],[-3.29,8.31,.47],[-4.6,3.3,1.09],[-4.04,1.15,3.62],[-4.34,.79,4.02]],[[-.14,2.95,0],[-.04,5.18,.03],[-.01,7.38,-.13],[.19,8.81,-.37],[.3,10.27,-.72],[1.4,.88,.73],[1.25,-4.87,4.58],[1.1,-11.99,6.63],[1.35,-11.49,8.55],[3.25,8.32,-.26],[3.6,3.83,-2.34],[4,.71,-3.52],[4.15,-.07,-3.53],[-2.09,1.36,.51],[-1.49,-5.13,-2.45],[-.89,-11.6,-5.39],[-.58,-12.92,-3.78],[-3.24,8.29,.49],[-4.54,3.28,1.15],[-3.98,1.15,3.7],[-4.29,.8,4.11]],[[-.12,2.91,0],[-.01,5.14,.02],[.03,7.34,-.15],[.22,8.77,-.39],[.33,10.23,-.74],[1.42,.83,.72],[1.27,-4.94,4.55],[1.06,-12.14,6.28],[1.32,-11.83,8.24],[3.28,8.25,-.28],[3.62,3.79,-2.43],[4.01,.69,-3.66],[4.16,-.09,-3.68],[-2.08,1.33,.51],[-1.49,-5.08,-2.61],[-.91,-11.48,-5.71],[-.62,-12.89,-4.17],[-3.2,8.27,.49],[-4.48,3.26,1.18],[-3.92,1.14,3.73],[-4.23,.8,4.15]],[[-.09,2.91,0],[.02,5.15,.02],[.08,7.34,-.15],[.27,8.77,-.41],[.39,10.23,-.76],[1.45,.84,.73],[1.31,-4.93,4.56],[1.07,-12.18,6.05],[1.35,-12.15,8.03],[3.34,8.25,-.29],[3.65,3.81,-2.5],[4.02,.72,-3.77],[4.16,-.06,-3.79],[-2.04,1.33,.51],[-1.49,-5.01,-2.77],[-.95,-11.32,-6.03],[-.67,-12.84,-4.58],[-3.15,8.29,.49],[-4.43,3.27,1.18],[-3.86,1.16,3.73],[-4.2,.81,4.12]],[[-.07,2.92,0],[.06,5.16,.02],[.14,7.35,-.15],[.34,8.78,-.4],[.47,10.24,-.76],[1.52,.89,.73],[1.4,-4.89,4.54],[1.11,-12.18,5.81],[1.41,-12.35,7.78],[3.4,8.24,-.3],[3.69,3.8,-2.51],[4.03,.72,-3.8],[4.17,-.06,-3.83],[-1.99,1.29,.5],[-1.47,-4.97,-2.92],[-.95,-11.21,-6.32],[-.71,-12.83,-4.99],[-3.08,8.31,.49],[-4.36,3.29,1.12],[-3.85,1.14,3.66],[-4.16,.79,4.07]],[[-.05,2.95,0],[.09,5.18,.03],[.19,7.38,-.14],[.4,8.8,-.4],[.53,10.26,-.75],[1.58,.95,.74],[1.49,-4.88,4.47],[1.16,-12.22,5.4],[1.44,-12.52,7.35],[3.45,8.26,-.32],[3.71,3.82,-2.52],[4.03,.73,-3.81],[4.17,-.05,-3.85],[-1.94,1.28,.52],[-1.44,-4.91,-3.03],[-.95,-11.08,-6.57],[-.79,-12.83,-5.4],[-3.02,8.35,.53],[-4.27,3.31,1.08],[-3.77,1.12,3.59],[-4.1,.77,3.99]],[[-.03,2.97,0],[.12,5.21,.04],[.25,7.4,-.13],[.45,8.82,-.41],[.58,10.28,-.77],[1.64,1.01,.74],[1.59,-4.84,4.46],[1.14,-12.2,5.05],[1.37,-12.59,7],[3.51,8.27,-.31],[3.75,3.8,-2.46],[4.06,.71,-3.73],[4.19,-.08,-3.75],[-1.88,1.28,.53],[-1.44,-5.18,-2.52],[-.94,-10.91,-6.73],[-.8,-12.78,-5.77],[-2.96,8.38,.52],[-4.18,3.33,.99],[-3.74,1.08,3.45],[-4.06,.72,3.85]],[[0,3,0],[.15,5.23,.04],[.28,7.42,-.13],[.51,8.84,-.4],[.64,10.3,-.76],[1.69,1.05,.73],[1.67,-4.83,4.39],[1.12,-12.21,4.68],[1.32,-12.65,6.62],[3.55,8.28,-.34],[3.77,3.79,-2.44],[4.09,.67,-3.64],[4.23,-.12,-3.65],[-1.83,1.29,.55],[-1.45,-5.33,-2.13],[-.92,-10.71,-6.79],[-.86,-12.7,-6.09],[-2.92,8.42,.54],[-4.08,3.35,.93],[-3.69,1.03,3.34],[-4.02,.67,3.72]],[[.05,3.04,0],[.19,5.28,.04],[.33,7.47,-.13],[.54,8.89,-.41],[.68,10.35,-.76],[1.77,1.12,.73],[1.73,-4.85,4.24],[1.11,-12.22,4.29],[1.3,-12.68,6.23],[3.6,8.33,-.32],[3.8,3.79,-2.34],[4.11,.65,-3.48],[4.24,-.14,-3.46],[-1.76,1.31,.57],[-1.46,-5.46,-1.7],[-.88,-10.45,-6.77],[-.88,-12.51,-6.32],[-2.88,8.47,.52],[-4,3.38,.83],[-3.64,1.01,3.19],[-3.98,.63,3.53]],[[.11,3.1,0],[.24,5.33,.04],[.38,7.52,-.12],[.6,8.95,-.39],[.75,10.4,-.74],[1.89,1.24,.73],[1.79,-4.86,4.02],[1.12,-12.23,3.9],[1.29,-12.68,5.84],[3.66,8.38,-.3],[3.86,3.8,-2.2],[4.19,.62,-3.24],[4.32,-.16,-3.2],[-1.64,1.32,.59],[-1.46,-5.6,-1.24],[-.8,-10.2,-6.65],[-.81,-12.3,-6.48],[-2.82,8.53,.52],[-3.89,3.43,.75],[-3.54,1,3.05],[-3.93,.61,3.34]],[[.15,3.18,0],[.27,5.42,.05],[.43,7.61,-.11],[.65,9.03,-.38],[.79,10.49,-.73],[1.98,1.37,.74],[1.81,-4.87,3.73],[1.11,-12.24,3.5],[1.29,-12.7,5.43],[3.71,8.47,-.28],[3.89,3.85,-2.12],[4.25,.65,-3.04],[4.39,-.13,-2.95],[-1.55,1.35,.57],[-1.48,-5.68,-.75],[-.73,-9.91,-6.44],[-.81,-12.02,-6.49],[-2.77,8.61,.52],[-3.79,3.5,.69],[-3.5,.98,2.91],[-3.87,.57,3.19]],[[.19,3.26,0],[.29,5.5,.06],[.46,7.69,-.09],[.67,9.11,-.39],[.81,10.57,-.73],[2.07,1.5,.75],[1.84,-4.88,3.42],[1.12,-12.25,3.13],[1.3,-12.7,5.07],[3.74,8.53,-.26],[3.93,3.87,-1.95],[4.32,.63,-2.74],[4.45,-.15,-2.61],[-1.46,1.38,.58],[-1.49,-5.72,-.26],[-.67,-9.61,-6.18],[-.89,-11.7,-6.36],[-2.74,8.71,.54],[-3.68,3.57,.64],[-3.43,.98,2.78],[-3.81,.57,3.05]],[[.23,3.34,0],[.33,5.58,.06],[.5,7.77,-.1],[.71,9.19,-.38],[.86,10.65,-.71],[2.14,1.62,.76],[1.86,-4.89,3.09],[1.12,-12.25,2.76],[1.3,-12.7,4.7],[3.77,8.63,-.23],[3.97,3.92,-1.78],[4.42,.65,-2.42],[4.55,-.11,-2.24],[-1.38,1.43,.57],[-1.51,-5.71,.2],[-.6,-9.37,-5.85],[-1.02,-11.43,-6.04],[-2.72,8.77,.48],[-3.61,3.63,.53],[-3.39,.97,2.59],[-3.76,.54,2.82]],[[.26,3.43,0],[.35,5.66,.05],[.5,7.85,-.11],[.71,9.28,-.37],[.87,10.74,-.68],[2.16,1.68,.75],[1.87,-4.92,2.81],[1.14,-12.28,2.38],[1.31,-12.72,4.33],[3.78,8.73,-.2],[3.98,3.95,-1.55],[4.44,.66,-2.04],[4.56,-.09,-1.81],[-1.37,1.53,.57],[-1.52,-5.62,.65],[-.5,-9.2,-5.44],[-1.01,-11.25,-5.55],[-2.72,8.84,.44],[-3.57,3.69,.46],[-3.4,.97,2.42],[-3.75,.51,2.65]],[[.3,3.51,0],[.37,5.75,.05],[.51,7.94,-.11],[.71,9.36,-.38],[.86,10.83,-.68],[2.19,1.75,.74],[1.87,-4.92,2.56],[1.14,-12.27,2.01],[1.32,-12.72,3.95],[3.78,8.82,-.19],[4,3.99,-1.35],[4.5,.69,-1.68],[4.61,-.05,-1.39],[-1.35,1.63,.58],[-1.51,-5.51,1.07],[-.41,-9.12,-4.98],[-.95,-11.16,-5],[-2.72,8.93,.4],[-3.53,3.77,.35],[-3.39,.97,2.22],[-3.74,.51,2.44]],[[.33,3.56,0],[.4,5.8,.05],[.52,7.99,-.12],[.72,9.42,-.37],[.87,10.89,-.66],[2.22,1.81,.73],[1.86,-4.93,2.28],[1.14,-12.27,1.65],[1.32,-12.71,3.59],[3.79,8.89,-.15],[4.01,4.03,-1.15],[4.52,.71,-1.28],[4.63,-0,-.94],[-1.31,1.68,.6],[-1.45,-5.41,1.5],[-.37,-9.1,-4.51],[-.94,-11.13,-4.41],[-2.72,8.97,.36],[-3.48,3.81,.22],[-3.38,.95,2],[-3.74,.48,2.18]],[[.35,3.6,0],[.43,5.84,.04],[.54,8.03,-.13],[.71,9.46,-.39],[.87,10.94,-.65],[2.24,1.84,.72],[1.84,-4.96,1.98],[1.13,-12.3,1.32],[1.32,-12.76,3.26],[3.8,8.96,-.14],[4.03,4.06,-.92],[4.5,.73,-.82],[4.59,.05,-.43],[-1.29,1.74,.62],[-1.41,-5.3,1.91],[-.35,-9.13,-4.01],[-.94,-11.14,-3.74],[-2.72,8.98,.3],[-3.46,3.82,.08],[-3.39,.91,1.76],[-3.74,.42,1.93]],[[.39,3.64,0],[.45,5.88,.02],[.56,8.07,-.17],[.72,9.5,-.42],[.87,10.98,-.66],[2.3,1.89,.7],[1.83,-4.96,1.64],[1.11,-12.29,.93],[1.31,-12.75,2.87],[3.82,9,-.15],[4.08,4.07,-.74],[4.51,.76,-.39],[4.58,.1,.05],[-1.24,1.76,.64],[-1.37,-5.2,2.27],[-.34,-9.24,-3.52],[-.97,-11.2,-3.06],[-2.7,9,.24],[-3.44,3.85,-.08],[-3.39,.89,1.53],[-3.74,.4,1.68]],[[.42,3.65,0],[.47,5.89,.01],[.56,8.08,-.19],[.72,9.51,-.43],[.86,11,-.66],[2.33,1.89,.67],[1.82,-4.98,1.4],[1.1,-12.3,.57],[1.31,-12.75,2.51],[3.82,9.02,-.16],[4.1,4.08,-.53],[4.49,.8,.08],[4.55,.21,.62],[-1.21,1.78,.67],[-1.31,-5.1,2.64],[-.34,-9.41,-2.95],[-.96,-11.31,-2.25],[-2.7,9,.2],[-3.43,3.85,-.24],[-3.39,.85,1.29],[-3.75,.36,1.4]],[[.43,3.62,0],[.49,5.86,.01],[.58,8.05,-.19],[.72,9.49,-.43],[.86,10.97,-.64],[2.34,1.86,.63],[1.83,-5.02,1.23],[1.1,-12.32,.23],[1.32,-12.79,2.17],[3.83,9.01,-.12],[4.14,4.06,-.24],[4.49,.82,.59],[4.53,.28,1.17],[-1.19,1.76,.7],[-1.25,-5.02,3],[-.34,-9.66,-2.34],[-.91,-11.45,-1.38],[-2.7,8.96,.16],[-3.42,3.82,-.38],[-3.41,.79,1.08],[-3.79,.31,1.2]],[[.45,3.59,0],[.51,5.83,0],[.59,8.02,-.21],[.76,9.45,-.43],[.92,10.94,-.64],[2.38,1.83,.61],[1.86,-5.05,1.14],[1.1,-12.32,-.1],[1.32,-12.8,1.83],[3.83,9,-.13],[4.21,4.05,-.04],[4.46,.88,1.05],[4.52,.35,1.64],[-1.16,1.72,.73],[-1.2,-4.95,3.32],[-.34,-9.93,-1.71],[-.86,-11.62,-.55],[-2.69,8.9,.15],[-3.42,3.78,-.51],[-3.4,.71,.89],[-3.78,.24,1.01]],[[.45,3.54,0],[.52,5.78,0],[.61,7.97,-.2],[.73,9.4,-.45],[.85,10.89,-.65],[2.39,1.78,.59],[1.87,-5.11,1.02],[1.1,-12.33,-.44],[1.31,-12.82,1.48],[3.84,8.95,-.1],[4.26,4.01,.19],[4.44,.94,1.53],[4.45,.43,2.14],[-1.14,1.68,.76],[-1.13,-4.89,3.61],[-.35,-10.24,-1.04],[-.83,-11.81,.28],[-2.68,8.85,.12],[-3.41,3.74,-.66],[-3.4,.65,.66],[-3.78,.18,.79]],[[.46,3.48,0],[.53,5.72,.02],[.63,7.91,-.19],[.74,9.34,-.44],[.86,10.84,-.63],[2.42,1.74,.57],[1.91,-5.15,.91],[1.09,-12.32,-.77],[1.32,-12.81,1.15],[3.86,8.92,-.06],[4.32,4,.44],[4.43,1.04,2.02],[4.38,.58,2.66],[-1.11,1.61,.78],[-1.08,-4.85,3.87],[-.37,-10.57,-.32],[-.81,-12,1.18],[-2.67,8.77,.1],[-3.42,3.69,-.83],[-3.41,.57,.44],[-3.79,.09,.55]],[[.46,3.41,0],[.53,5.65,0],[.62,7.84,-.2],[.75,9.27,-.45],[.86,10.77,-.62],[2.43,1.68,.54],[1.91,-5.22,.75],[1.07,-12.34,-1.11],[1.32,-12.83,.81],[3.86,8.84,-.07],[4.39,3.95,.64],[4.4,1.12,2.44],[4.32,.7,3.12],[-1.09,1.53,.81],[-1,-4.84,4.07],[-.38,-10.92,.41],[-.81,-12.17,2.05],[-2.67,8.71,.11],[-3.41,3.65,-.95],[-3.41,.51,.26],[-3.77,.02,.36]],[[.46,3.35,0],[.54,5.59,.01],[.65,7.78,-.19],[.77,9.22,-.43],[.88,10.71,-.61],[2.46,1.64,.51],[1.92,-5.26,.52],[1.07,-12.34,-1.46],[1.31,-12.83,.46],[3.87,8.8,-.05],[4.46,3.95,.85],[4.38,1.21,2.79],[4.28,.89,3.51],[-1.06,1.46,.83],[-.91,-4.84,4.23],[-.43,-11.26,1.16],[-.76,-12.29,2.97],[-2.65,8.63,.1],[-3.4,3.61,-1.1],[-3.4,.45,.07],[-3.77,-.05,.13]],[[.45,3.33,0],[.54,5.57,.01],[.64,7.76,-.19],[.77,9.2,-.43],[.89,10.69,-.6],[2.46,1.62,.49],[1.91,-5.27,.2],[1.07,-12.35,-1.82],[1.3,-12.87,.1],[3.87,8.79,-.03],[4.49,3.99,1.07],[4.33,1.4,3.21],[4.21,1.12,3.94],[-1.06,1.43,.82],[-.83,-4.8,4.33],[-.52,-11.51,1.93],[-.78,-12.33,3.86],[-2.66,8.6,.09],[-3.39,3.61,-1.25],[-3.42,.43,-.15],[-3.79,-.07,-.1]],[[.46,3.29,0],[.54,5.52,.01],[.65,7.71,-.19],[.78,9.15,-.42],[.88,10.65,-.6],[2.48,1.59,.47],[1.88,-5.27,-.2],[1.05,-12.36,-2.19],[1.29,-12.88,-.28],[3.88,8.73,-.02],[4.56,3.99,1.28],[4.31,1.56,3.59],[4.16,1.32,4.34],[-1.03,1.37,.84],[-.74,-4.82,4.41],[-.57,-11.76,2.77],[-.78,-12.33,4.79],[-2.65,8.56,.09],[-3.36,3.6,-1.36],[-3.4,.39,-.35],[-3.77,-.11,-.33]],[[.45,3.23,0],[.54,5.47,0],[.66,7.66,-.2],[.78,9.1,-.42],[.88,10.6,-.59],[2.49,1.55,.44],[1.86,-5.26,-.62],[1.06,-12.36,-2.56],[1.29,-12.89,-.64],[3.88,8.68,0],[4.58,3.99,1.48],[4.27,1.7,3.91],[4.1,1.51,4.67],[-1.02,1.3,.84],[-.65,-4.86,4.45],[-.63,-11.94,3.58],[-.75,-12.26,5.66],[-2.64,8.51,.06],[-3.34,3.57,-1.48],[-3.42,.34,-.54],[-3.78,-.16,-.54]],[[.45,3.19,0],[.54,5.42,-.01],[.65,7.61,-.21],[.78,9.05,-.44],[.88,10.55,-.61],[2.49,1.51,.43],[1.79,-5.19,-1.2],[1.05,-12.35,-2.94],[1.28,-12.89,-1.03],[3.87,8.64,-.01],[4.6,4,1.62],[4.21,1.86,4.18],[4.03,1.72,4.95],[-1.01,1.25,.83],[-.59,-4.89,4.49],[-.65,-12.01,4.32],[-.69,-12.08,6.43],[-2.65,8.45,.04],[-3.31,3.54,-1.59],[-3.42,.28,-.77],[-3.78,-.23,-.79]],[[.44,3.15,0],[.52,5.38,-.02],[.64,7.57,-.23],[.76,9.01,-.45],[.86,10.51,-.62],[2.49,1.47,.42],[1.8,-5.18,-1.38],[1.05,-12.29,-3.31],[1.29,-12.85,-1.4],[3.86,8.58,-.02],[4.6,4,1.74],[4.16,1.99,4.39],[3.97,1.9,5.16],[-1.01,1.2,.83],[-.47,-4.87,4.59],[-.64,-11.98,5.01],[-.62,-11.82,7.12],[-2.67,8.42,.03],[-3.27,3.53,-1.69],[-3.43,.25,-.95],[-3.78,-.25,-.95]],[[.43,3.11,0],[.52,5.35,-.03],[.64,7.54,-.25],[.76,8.98,-.47],[.86,10.47,-.64],[2.48,1.44,.4],[1.79,-5.16,-1.59],[1.05,-12.21,-3.73],[1.29,-12.8,-1.83],[3.85,8.57,-.01],[4.58,4.03,1.87],[4.1,2.15,4.61],[3.91,2.11,5.39],[-1.02,1.16,.82],[-.42,-4.8,4.73],[-.62,-11.88,5.58],[-.52,-11.52,7.66],[-2.67,8.37,-.03],[-3.25,3.5,-1.83],[-3.41,.2,-1.19],[-3.79,-.29,-1.22]],[[.42,3.06,0],[.5,5.3,-.04],[.62,7.48,-.27],[.75,8.92,-.5],[.85,10.42,-.67],[2.51,1.41,.4],[1.8,-5.12,-1.78],[1.05,-12.11,-4.1],[1.29,-12.74,-2.22],[3.84,8.5,-.03],[4.57,4,1.95],[4.05,2.24,4.76],[3.86,2.24,5.54],[-.99,1.08,.82],[-.41,-4.76,4.92],[-.59,-11.79,6.07],[-.38,-11.32,8.12],[-2.68,8.33,-.03],[-3.23,3.49,-1.93],[-3.37,.18,-1.36],[-3.76,-.3,-1.41]],[[.41,3.01,0],[.49,5.24,-.05],[.61,7.43,-.28],[.73,8.87,-.52],[.83,10.36,-.69],[2.49,1.35,.39],[1.8,-5.12,-1.98],[1.06,-12.04,-4.5],[1.29,-12.72,-2.64],[3.83,8.46,-.01],[4.56,3.99,2.04],[4.02,2.33,4.91],[3.85,2.36,5.68],[-1.01,1.04,.82],[-.41,-4.74,5],[-.55,-11.76,6.25],[-.29,-11.24,8.28],[-2.7,8.26,-.08],[-3.23,3.47,-2.07],[-3.38,.14,-1.57],[-3.77,-.34,-1.63]],[[.4,2.95,0],[.48,5.19,-.04],[.6,7.38,-.28],[.72,8.82,-.51],[.82,10.31,-.68],[2.49,1.33,.4],[1.81,-5.08,-2.15],[1.08,-11.92,-4.87],[1.3,-12.67,-3.03],[3.81,8.41,0],[4.54,3.97,2.09],[3.95,2.41,5.01],[3.79,2.46,5.79],[-1,.96,.8],[-.41,-4.8,5.01],[-.54,-11.82,6.23],[-.28,-11.33,8.27],[-2.71,8.2,-.1],[-3.17,3.4,-2.09],[-3.43,.06,-1.73],[-3.8,-.43,-1.84]],[[.38,2.9,0],[.46,5.13,-.06],[.6,7.32,-.3],[.71,8.75,-.55],[.81,10.25,-.73],[2.49,1.3,.43],[1.82,-5.01,-2.33],[1.1,-11.76,-5.29],[1.3,-12.59,-3.48],[3.8,8.37,.02],[4.5,3.91,2.1],[3.9,2.43,5.05],[3.76,2.5,5.84],[-1,.89,.82],[-.41,-4.94,4.92],[-.53,-11.99,6],[-.28,-11.6,8.06],[-2.72,8.13,-.18],[-3.12,3.31,-2.15],[-3.43,-.03,-1.93],[-3.79,-.53,-2.04]],[[.31,2.85,0],[.41,5.09,-.02],[.54,7.27,-.25],[.66,8.71,-.51],[.76,10.2,-.7],[2.38,1.2,.44],[1.8,-5.04,-2.49],[1.17,-11.72,-5.63],[1.33,-12.65,-3.86],[3.74,8.34,.09],[4.45,3.87,2.14],[3.83,2.45,5.12],[3.7,2.54,5.9],[-1.13,.87,.78],[-.52,-5.01,4.81],[-.46,-12.08,5.72],[-.25,-11.87,7.81],[-2.78,8.07,-.14],[-3.12,3.24,-2.08],[-3.47,-.11,-1.97],[-3.84,-.59,-2.08]],[[.29,2.79,0],[.38,5.03,-.04],[.51,7.21,-.27],[.61,8.65,-.54],[.71,10.14,-.73],[2.35,1.15,.47],[1.79,-5,-2.67],[1.18,-11.57,-6.03],[1.34,-12.6,-4.33],[3.71,8.27,.1],[4.41,3.78,2.1],[3.78,2.4,5.09],[3.65,2.52,5.87],[-1.16,.82,.78],[-.6,-5.08,4.79],[-.41,-12.17,5.48],[-.25,-12.25,7.59],[-2.81,8.02,-.19],[-3.07,3.16,-2.08],[-3.44,-.18,-2.1],[-3.84,-.65,-2.18]],[[.25,2.8,0],[.34,5.03,-.06],[.45,7.22,-.3],[.56,8.65,-.57],[.66,10.14,-.77],[2.29,1.13,.49],[1.75,-4.92,-2.83],[1.17,-11.39,-6.38],[1.35,-12.55,-4.76],[3.65,8.28,.07],[4.36,3.77,2.03],[3.72,2.41,5.03],[3.59,2.53,5.81],[-1.22,.85,.79],[-.66,-5.05,4.81],[-.46,-12.17,5.23],[-.27,-12.45,7.32],[-2.87,8.02,-.22],[-3.07,3.13,-2.04],[-3.48,-.21,-2.16],[-3.88,-.66,-2.3]],[[.21,2.8,0],[.31,5.03,-.06],[.41,7.22,-.3],[.5,8.65,-.59],[.6,10.14,-.79],[2.22,1.09,.51],[1.71,-4.88,-2.97],[1.18,-11.26,-6.68],[1.39,-12.58,-5.2],[3.6,8.3,.12],[4.31,3.74,1.97],[3.65,2.37,4.97],[3.54,2.5,5.74],[-1.31,.88,.8],[-.75,-5.06,4.74],[-.48,-12.19,4.84],[-.27,-12.64,6.89],[-2.91,8,-.28],[-3.1,3.08,-2.01],[-3.53,-.25,-2.22],[-3.92,-.69,-2.41]],[[.17,2.8,0],[.27,5.03,-.07],[.37,7.22,-.32],[.46,8.65,-.61],[.55,10.14,-.81],[2.15,1.07,.53],[1.67,-4.81,-3.09],[1.16,-11.1,-6.97],[1.45,-12.62,-5.7],[3.55,8.31,.12],[4.28,3.72,1.87],[3.61,2.29,4.83],[3.49,2.41,5.61],[-1.37,.91,.8],[-.82,-5.07,4.69],[-.45,-12.18,4.47],[-.21,-12.74,6.5],[-2.96,7.99,-.34],[-3.12,3.04,-1.99],[-3.63,-.28,-2.28],[-4,-.75,-2.44]],[[.12,2.82,0],[.23,5.06,-.07],[.33,7.24,-.33],[.43,8.67,-.61],[.52,10.16,-.82],[2.09,1.09,.55],[1.75,-5.03,-2.68],[1.09,-10.88,-7.17],[1.44,-12.57,-6.16],[3.51,8.34,.12],[4.25,3.7,1.73],[3.57,2.22,4.67],[3.46,2.31,5.45],[-1.43,.95,.8],[-.87,-5.07,4.63],[-.42,-12.17,4.06],[-.15,-12.8,6.06],[-3,8.01,-.36],[-3.13,3.03,-1.94],[-3.65,-.28,-2.24],[-4.04,-.72,-2.43]],[[.09,2.86,0],[.2,5.1,-.07],[.29,7.28,-.34],[.38,8.71,-.63],[.47,10.2,-.85],[2.05,1.11,.55],[1.9,-5.28,-2.11],[1.05,-10.54,-7.25],[1.38,-12.35,-6.46],[3.47,8.38,.1],[4.19,3.69,1.58],[3.54,2.11,4.46],[3.42,2.18,5.25],[-1.48,1.01,.82],[-.92,-5.12,4.48],[-.4,-12.17,3.61],[-.11,-12.82,5.6],[-3.04,8.05,-.36],[-3.19,3.06,-1.87],[-3.71,-.25,-2.19],[-4.12,-.66,-2.4]],[[.03,2.93,0],[.15,5.16,-.07],[.24,7.35,-.33],[.33,8.78,-.62],[.4,10.27,-.85],[1.94,1.12,.53],[2.02,-5.47,-1.59],[1.02,-10.27,-7.14],[1.47,-12.16,-6.67],[3.42,8.44,.1],[4.15,3.72,1.48],[3.52,2.03,4.31],[3.39,2.08,5.1],[-1.59,1.12,.84],[-.99,-5.14,4.25],[-.39,-12.16,3.17],[-.08,-12.82,5.15],[-3.09,8.13,-.35],[-3.21,3.11,-1.76],[-3.75,-.2,-2.06],[-4.16,-.62,-2.27]],[[-.01,2.99,0],[.12,5.23,-.07],[.19,7.42,-.32],[.28,8.84,-.62],[.36,10.34,-.84],[1.85,1.13,.51],[2.11,-5.6,-1.07],[.98,-9.98,-6.94],[1.45,-11.9,-6.65],[3.37,8.51,.07],[4.07,3.76,1.34],[3.46,1.95,4.1],[3.32,1.96,4.88],[-1.67,1.24,.84],[-1.05,-5.17,3.96],[-.39,-12.17,2.76],[-.07,-12.84,4.74],[-3.14,8.19,-.31],[-3.29,3.16,-1.69],[-3.83,-.16,-1.92],[-4.24,-.58,-2.11]],[[-.05,3.06,0],[.09,5.29,-.06],[.15,7.48,-.31],[.26,8.91,-.58],[.32,10.4,-.8],[1.77,1.16,.52],[2.19,-5.67,-.57],[.93,-9.71,-6.64],[1.5,-11.62,-6.43],[3.34,8.58,.05],[4.01,3.8,1.2],[3.43,1.83,3.86],[3.3,1.81,4.65],[-1.75,1.34,.86],[-1.09,-5.21,3.67],[-.4,-12.18,2.37],[-.07,-12.86,4.34],[-3.18,8.25,-.26],[-3.35,3.2,-1.59],[-3.9,-.12,-1.75],[-4.28,-.58,-1.9]],[[-.06,3.14,0],[.08,5.38,-.05],[.13,7.57,-.3],[.23,9,-.59],[.3,10.49,-.81],[1.73,1.22,.51],[2.26,-5.66,-.09],[.88,-9.48,-6.28],[1.52,-11.36,-6.06],[3.32,8.67,.01],[3.97,3.86,1.05],[3.44,1.74,3.6],[3.3,1.66,4.38],[-1.78,1.46,.88],[-1.12,-5.22,3.37],[-.41,-12.17,1.96],[-.08,-12.85,3.93],[-3.2,8.33,-.21],[-3.41,3.28,-1.49],[-3.96,-.04,-1.59],[-4.35,-.49,-1.75]],[[-.09,3.22,0],[.06,5.46,-.06],[.13,7.65,-.31],[.21,9.08,-.58],[.27,10.57,-.81],[1.71,1.3,.51],[2.29,-5.6,.41],[.86,-9.35,-5.81],[1.57,-11.2,-5.56],[3.32,8.74,-.03],[3.93,3.9,.91],[3.47,1.63,3.34],[3.32,1.48,4.11],[-1.8,1.53,.88],[-1.12,-5.24,3.08],[-.42,-12.18,1.58],[-.08,-12.86,3.55],[-3.2,8.42,-.16],[-3.42,3.34,-1.35],[-3.96,.02,-1.35],[-4.36,-.43,-1.49]],[[-.1,3.29,0],[.05,5.53,-.06],[.12,7.71,-.3],[.22,9.15,-.57],[.28,10.64,-.8],[1.72,1.39,.51],[2.3,-5.5,.86],[.84,-9.28,-5.34],[1.64,-11.06,-4.92],[3.32,8.81,-.09],[3.89,3.95,.77],[3.5,1.51,3.04],[3.35,1.29,3.79],[-1.8,1.57,.86],[-1.14,-5.28,2.79],[-.43,-12.2,1.21],[-.08,-12.89,3.18],[-3.2,8.49,-.09],[-3.45,3.4,-1.23],[-3.97,.08,-1.08],[-4.34,-.38,-1.27]],[[-.13,3.36,0],[.04,5.59,-.04],[.11,7.78,-.28],[.21,9.21,-.55],[.26,10.71,-.77],[1.68,1.45,.52],[2.3,-5.4,1.31],[.88,-9.34,-4.8],[1.66,-11.12,-4.34],[3.31,8.88,-.12],[3.83,3.99,.59],[3.53,1.4,2.7],[3.39,1.12,3.44],[-1.84,1.65,.85],[-1.14,-5.28,2.53],[-.41,-12.17,.86],[-.07,-12.87,2.82],[-3.21,8.55,-.03],[-3.52,3.45,-1.1],[-4.01,.14,-.82],[-4.42,-.31,-.94]],[[-.12,3.43,0],[.03,5.66,-.06],[.11,7.85,-.32],[.21,9.28,-.61],[.27,10.77,-.82],[1.72,1.55,.55],[2.27,-5.26,1.66],[.86,-9.35,-4.36],[1.63,-11.08,-3.72],[3.31,8.93,-.23],[3.82,4.03,.35],[3.6,1.31,2.31],[3.46,.96,3.01],[-1.81,1.69,.84],[-1.14,-5.3,2.21],[-.42,-12.17,.43],[-.08,-12.89,2.38],[-3.21,8.63,-.01],[-3.56,3.51,-.92],[-4.02,.2,-.51],[-4.44,-.26,-.58]],[[-.16,3.44,0],[0,5.68,-.04],[.07,7.86,-.28],[.18,9.29,-.57],[.24,10.79,-.78],[1.64,1.53,.56],[2.26,-5.19,2.14],[.9,-9.58,-3.67],[1.66,-11.24,-2.86],[3.28,8.93,-.22],[3.76,4.01,.21],[3.61,1.18,2.02],[3.49,.77,2.69],[-1.89,1.73,.81],[-1.13,-5.28,2],[-.39,-12.13,.15],[-.06,-12.86,2.1],[-3.23,8.67,.08],[-3.63,3.53,-.74],[-4.06,.24,-.19],[-4.49,-.21,-.21]],[[-.15,3.46,0],[-.01,5.69,-.04],[.07,7.88,-.28],[.18,9.31,-.57],[.24,10.8,-.79],[1.66,1.56,.57],[2.22,-5.06,2.55],[.93,-9.76,-3.03],[1.67,-11.36,-2.08],[3.29,8.93,-.25],[3.77,3.99,.04],[3.7,1.06,1.68],[3.59,.59,2.31],[-1.87,1.73,.78],[-1.13,-5.33,1.73],[-.37,-12.13,-.25],[-.06,-12.88,1.7],[-3.23,8.7,.11],[-3.68,3.55,-.55],[-4.09,.28,.15],[-4.5,-.19,.15]],[[-.16,3.42,0],[-.02,5.65,-.03],[.05,7.84,-.25],[.17,9.27,-.53],[.24,10.76,-.75],[1.63,1.5,.58],[2.17,-4.99,2.93],[.91,-10.04,-2.34],[1.65,-11.55,-1.26],[3.27,8.88,-.26],[3.75,3.93,-.15],[3.75,.92,1.33],[3.66,.4,1.93],[-1.9,1.7,.75],[-1.13,-5.37,1.54],[-.33,-12.14,-.57],[-.04,-12.89,1.38],[-3.24,8.68,.18],[-3.76,3.51,-.37],[-4.11,.28,.5],[-4.53,-.18,.51]],[[-.14,3.4,0],[-.02,5.63,-.01],[.05,7.82,-.24],[.16,9.25,-.53],[.24,10.74,-.75],[1.62,1.47,.6],[2.12,-4.89,3.29],[.94,-10.32,-1.6],[1.67,-11.75,-.4],[3.27,8.86,-.25],[3.74,3.91,-.3],[3.82,.81,.99],[3.73,.22,1.51],[-1.91,1.68,.73],[-1.14,-5.4,1.35],[-.29,-12.12,-.89],[-.04,-12.87,1.07],[-3.24,8.66,.2],[-3.84,3.49,-.23],[-4.12,.3,.79],[-4.53,-.15,.91]],[[-.14,3.37,0],[-.02,5.6,0],[.03,7.79,-.21],[.16,9.22,-.5],[.24,10.71,-.72],[1.6,1.42,.62],[2.06,-4.81,3.59],[.96,-10.65,-.83],[1.7,-11.9,.55],[3.26,8.82,-.26],[3.73,3.88,-.52],[3.88,.71,.57],[3.81,.09,1.07],[-1.93,1.67,.71],[-1.14,-5.43,1.15],[-.26,-12.09,-1.22],[-.01,-12.84,.74],[-3.25,8.64,.25],[-3.94,3.48,-.11],[-4.14,.36,1.13],[-4.54,-.09,1.26]],[[-.11,3.37,0],[0,5.6,0],[.04,7.79,-.21],[.17,9.22,-.5],[.26,10.71,-.73],[1.62,1.42,.64],[2,-4.73,3.8],[.98,-10.94,-.1],[1.7,-12.05,1.41],[3.27,8.82,-.26],[3.74,3.89,-.71],[3.95,.66,.17],[3.89,.03,.65],[-1.91,1.66,.68],[-1.16,-5.45,.87],[-.26,-12.07,-1.61],[-.02,-12.88,.32],[-3.23,8.64,.26],[-4.01,3.48,.02],[-4.12,.43,1.44],[-4.52,-.02,1.58]],[[-.11,3.35,0],[0,5.59,.01],[.04,7.78,-.19],[.17,9.21,-.46],[.25,10.7,-.69],[1.58,1.38,.66],[1.92,-4.66,4.03],[1.03,-11.27,.8],[1.74,-12.16,2.44],[3.26,8.8,-.23],[3.71,3.9,-.87],[3.99,.62,-.2],[3.95,-.03,.26],[-1.95,1.67,.64],[-1.15,-5.44,.58],[-.23,-12.04,-1.94],[-.01,-12.87,-.01],[-3.24,8.62,.29],[-4.1,3.48,.15],[-4.14,.51,1.75],[-4.53,.07,1.92]],[[-.12,3.35,0],[-.01,5.59,.03],[.03,7.78,-.16],[.16,9.21,-.43],[.25,10.7,-.66],[1.56,1.37,.68],[1.84,-4.57,4.22],[1.11,-11.52,1.75],[1.79,-12.22,3.49],[3.26,8.81,-.19],[3.7,3.93,-1.03],[4.02,.62,-.55],[4.01,-.05,-.12],[-1.97,1.69,.62],[-1.14,-5.41,.27],[-.22,-12,-2.28],[-.01,-12.86,-.36],[-3.25,8.63,.32],[-4.16,3.49,.31],[-4.12,.62,2.08],[-4.53,.19,2.26]],[[-.09,3.33,0],[.01,5.56,.03],[.04,7.76,-.15],[.18,9.19,-.4],[.28,10.68,-.63],[1.57,1.33,.69],[1.77,-4.58,4.29],[1.15,-11.77,2.63],[1.81,-12.25,4.46],[3.27,8.78,-.18],[3.69,3.94,-1.22],[4.07,.61,-.95],[4.08,-.07,-.53],[-1.95,1.67,.59],[-1.16,-5.42,-.03],[-.23,-11.99,-2.64],[-.01,-12.89,-.75],[-3.24,8.6,.34],[-4.22,3.48,.45],[-4.1,.7,2.35],[-4.47,.26,2.58]],[[-.07,3.29,0],[.02,5.52,.03],[.05,7.72,-.14],[.19,9.15,-.4],[.29,10.64,-.63],[1.57,1.29,.7],[1.68,-4.62,4.32],[1.2,-11.96,3.53],[1.83,-12.23,5.41],[3.28,8.73,-.16],[3.69,3.93,-1.36],[4.13,.6,-1.29],[4.16,-.11,-.93],[-1.95,1.62,.55],[-1.16,-5.44,-.31],[-.23,-11.98,-2.98],[-.01,-12.91,-1.1],[-3.22,8.56,.35],[-4.26,3.45,.61],[-4.08,.77,2.63],[-4.45,.34,2.88]],[[-.06,3.25,0],[.03,5.49,.04],[.06,7.69,-.14],[.2,9.12,-.39],[.3,10.61,-.62],[1.57,1.24,.71],[1.61,-4.65,4.35],[1.26,-12.05,4.45],[1.84,-12.09,6.36],[3.29,8.69,-.16],[3.69,3.92,-1.51],[4.17,.6,-1.63],[4.22,-.14,-1.33],[-1.95,1.6,.52],[-1.17,-5.42,-.61],[-.23,-11.94,-3.33],[-.03,-12.9,-1.47],[-3.21,8.54,.37],[-4.29,3.45,.74],[-4.05,.87,2.88],[-4.42,.45,3.16]],[[-.02,3.21,0],[.06,5.45,.04],[.08,7.64,-.13],[.22,9.08,-.37],[.33,10.56,-.6],[1.56,1.18,.74],[1.5,-4.72,4.38],[1.32,-12.06,5.3],[1.8,-11.89,7.23],[3.31,8.65,-.12],[3.7,3.93,-1.63],[4.21,.63,-1.97],[4.28,-.11,-1.7],[-1.94,1.58,.48],[-1.18,-5.4,-.92],[-.25,-11.9,-3.69],[-.04,-12.92,-1.85],[-3.2,8.49,.35],[-4.31,3.41,.83],[-4.02,.94,3.09],[-4.38,.53,3.39]],[[0,3.16,0],[.08,5.4,.04],[.1,7.59,-.12],[.25,9.03,-.38],[.36,10.51,-.61],[1.58,1.13,.76],[1.41,-4.75,4.41],[1.37,-11.98,6],[1.74,-11.6,7.93],[3.34,8.6,-.12],[3.7,3.92,-1.76],[4.21,.66,-2.37],[4.3,-.08,-2.1],[-1.92,1.52,.46],[-1.16,-5.38,-1.27],[-.28,-11.88,-4.05],[-.07,-12.95,-2.24],[-3.17,8.45,.36],[-4.32,3.38,.9],[-3.96,1.03,3.27],[-4.34,.64,3.57]],[[.03,3.13,0],[.1,5.37,.04],[.12,7.56,-.13],[.27,9,-.39],[.38,10.48,-.62],[1.59,1.09,.76],[1.43,-4.72,4.53],[1.39,-11.84,6.56],[1.63,-11.35,8.48],[3.36,8.56,-.13],[3.71,3.92,-1.87],[4.28,.68,-2.57],[4.36,-.09,-2.39],[-1.91,1.5,.43],[-1.15,-5.28,-1.73],[-.33,-11.82,-4.43],[-.12,-12.95,-2.66],[-3.15,8.43,.37],[-4.33,3.38,1.02],[-3.95,1.1,3.46],[-4.29,.72,3.81]],[[.04,3.1,0],[.13,5.34,.03],[.15,7.54,-.14],[.29,8.97,-.39],[.41,10.46,-.62],[1.6,1.07,.8],[1.41,-4.69,4.64],[1.35,-11.76,6.85],[1.57,-11.16,8.75],[3.39,8.53,-.13],[3.72,3.92,-1.95],[4.24,.7,-2.77],[4.32,-.08,-2.63],[-1.89,1.47,.41],[-1.12,-5.14,-2.21],[-.35,-11.73,-4.82],[-.15,-12.92,-3.09],[-3.12,8.4,.35],[-4.32,3.37,1.09],[-3.9,1.17,3.6],[-4.24,.81,3.97]]];var yn=L,Dn=ap.map(s=>s.map(e=>new yn(...e))),hs=(s,e=13)=>180-180/Math.PI*s[e].clone().sub(s[e+1]).angleTo(s[e+2].clone().sub(s[e+1]));function cp(s){let e=new qe,t=new qe;e.add(t),t.scale.setScalar(.224);let n=new qe;t.add(n);let i=Dn[0].map(k=>k.clone()),r=new yn,o=new yn(0,1,0),a=new tt({color:11788799}),l=new tt({color:16755798}),c=[],h=[],u=new ht({transparent:!0,depthWrite:!1,blending:Et,uniforms:{burst:{value:0},time:{value:0},ratio:{value:Math.min(devicePixelRatio,2)}},vertexShader:`uniform float burst,time,ratio;
      varying float hue;attribute vec3 scatter;
      void main(){
        vec4 a=modelMatrix*vec4(position,1.);
        hue=.16+.67*abs(scatter.x)+.42*pow(.5+.5*cos(3.1*a.y-time*4.),9.);
        a.xyz+=scatter*burst*(1.2+.12*sin(time+scatter.x*5.));
        gl_Position=projectionMatrix*viewMatrix*a;gl_PointSize=ratio*(1.1+hue*.88);
      }`,fragmentShader:`varying float hue;uniform float burst;
      void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(.18,.65,1.),vec3(.78,1.,1.),hue),(.56-.435*burst)*(1.-smoothstep(.2,.5,r)));}`}),f=24,d=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296;function g(k,Z,we,me=1,Te=0){let Ce=[],ge=[],Re=i[k].distanceTo(i[Z]),Fe=Math.ceil(Re*7);for(let Me=0;Me<=Fe;Me++){let Le=Me/Fe,Ne=Le*(we.length-1),Se=Math.floor(Ne),de=mt.lerp(we[Se],we[Se+1]??we[Se],Ne-Se),Oe=Math.max(9,Math.ceil(de*49));for(let Xe=0;Xe<Oe;Xe++){let at=(Xe+d()*.32)*Math.PI*2/Oe;Ce.push(de*Math.cos(at),Le*Re,de*Math.sin(at)*me+Te),ge.push(d()*2-1,d()*2-1,d()*2-1)}}let Ue=new $e;Ue.setAttribute("position",new He(Ce,3)),Ue.setAttribute("scatter",new He(ge,3));let Ee=new Nt(Ue,u);Ee.frustumCulled=!1,t.add(Ee),c.push([k,Z,Ee]);let Ke=k===13||k===14?l:a,B=new je(new At(.052,.052,1,8),Ke);n.add(B),h.push([k,Z,B])}i.push(new yn,new yn);function x(k=i){k[21].copy(k[4]).add(new yn(0,2.84,.36)),k[22].lerpVectors(k[5],k[13],.5).y-=.64}x(),g(22,0,[1.6,2.61,2.62,2.35],.75),g(0,3,[2.32,2.39,2.79,3.04,3.16,.99],.645,.25),g(3,4,[.89,.8,.92]),g(4,21,[.84,1.24,1.33,1.29,1.07,.21],1.24,.44);for(let k of[5,13])g(k,k+1,[1.28,1.31,1.21,.97,.79,.84]),g(k+1,k+2,[.82,.96,1,.72,.53,.48]),g(k+2,k+3,[.58,.67,.73,.6],.72),g(k+4,k+5,[.82,.89,.79,.65,.58]),g(k+5,k+6,[.61,.65,.52,.36]),g(k+6,k+7,[.38,.52,.37],.68);let m=i.map((k,Z)=>{let we=new je(new Ht(Z===14?.35:.17,14,10),[13,14,15].includes(Z)?l:a);return n.add(we),we}),p=new $e,v=new wt(new Float32Array(81),3);p.setAttribute("position",v),p.setIndex(Array.from({length:25},(k,Z)=>[0,Z+1,Z+2]).flat());let y=new je(p,new tt({color:16756051,transparent:!0,opacity:.58,side:Lt,depthWrite:!1}));y.frustumCulled=!1,n.add(y);let _=new yn,A=new yn,M=new yn,w=new Co(8,22,4547972,2376545);w.position.y=-3.07,w.material.transparent=!0,w.material.opacity=.42,e.add(w);let R=document.querySelector("#marker"),S=document.querySelector("#other-marker"),b=document.querySelector("#left-angle");document.querySelector("#other-trace").setAttribute("d",Dn.map((k,Z)=>(Z?"L":"M")+Z*320/(Dn.length-1)+" "+(72-hs(k,5))).join(" ")),document.querySelector("#trace").setAttribute("d",Dn.map((k,Z)=>(Z?"L":"M")+Z*320/(Dn.length-1)+" "+(72-hs(k))).join(" "));let N=document.querySelector("#phase"),V=document.querySelector("#angle"),q=document.querySelector("#cursor"),X=.18,O=!matchMedia("(prefers-reduced-motion:reduce)").matches,se=!1,W=document.querySelector("#play");function F(k){O=!k,W.dataset.paused=String(k),W.textContent=k?"Play walk":"Pause walk",s()}let H=[13,5].map((k,Z)=>{let we=Dn.map(Ce=>hs(Ce,k)),me=Math.max(...we),Te=we.indexOf(me);return{hip:k,angle:me,index:Te,phase:Te/(Dn.length-1),name:Z?"Left":"Right",color:Z?9558783:16758634}}),[ne,ue]=H,ae=k=>Math.round(k)+"\xB0",z=new qe;z.visible=!1,e.add(z);function U({hip:k,index:Z,color:we}){let me=new qe;z.add(me);let Te=Dn[Z].map(Oe=>Oe.clone());Te.push(new yn,new yn),x(Te);let Ce=[],ge=new yn,Re=new St,Fe=new tt({color:we}),Ue=new tt({color:we,transparent:!0,opacity:.48,depthWrite:!1});for(let[Oe,Xe,at]of c){let nt=new yn().subVectors(Te[Xe],Te[Oe]),pn=nt.length();Re.setFromUnitVectors(o,nt.normalize());let on=at.geometry.getAttribute("position");for(let bi=0;bi<on.count;bi++)ge.fromBufferAttribute(on,bi).applyQuaternion(Re).add(Te[Oe]),Ce.push(ge.x,ge.y,ge.z);let us=Oe===k||Oe===k+1,Mn=us?.094:.049,si=new je(new At(Mn,Mn,pn,8),us?Fe:Ue);si.quaternion.copy(Re),si.position.lerpVectors(Te[Oe],Te[Xe],.5),me.add(si)}let Ee=new $e;Ee.setAttribute("position",new He(Ce,3));let Ke=new Nt(Ee,new An({color:we,size:1.34,sizeAttenuation:!1,transparent:!0,opacity:.19,depthWrite:!1,blending:Et}));me.add(Ke),Te.forEach((Oe,Xe)=>{let at=Xe>=k&&Xe<=k+2,nt=new je(new Ht(at?.33:.16,12,10),at?Fe:Ue);nt.position.copy(Oe),me.add(nt)});let B=Te[k+1],Me=B.clone().sub(Te[k]).normalize(),Le=Te[k+2].clone().sub(B).normalize(),Ne=Array.from({length:27},(Oe,Xe)=>Me.clone().lerp(Le,Xe/26).setLength(3.1).add(B)),Se=new $e().setFromPoints([B,...Ne]);Se.setIndex(Array.from({length:26},(Oe,Xe)=>[0,Xe+1,Xe+2]).flat()),me.add(new je(Se,new tt({color:we,transparent:!0,opacity:.47,side:Lt,depthWrite:!1}))),me.add(new je(new Oi(new ui(Ne),28,.069,6),Fe));let de=new Ui(new $e().setFromPoints([B,Me.multiplyScalar(4.6).add(B)]),new So({color:we,dashSize:.32,gapSize:.19}));return de.computeLineDistances(),me.add(de),{pose:me,cloud:Ke}}let D=document.createElement("button");D.id="compare-peaks",D.type="button",D.setAttribute("aria-pressed","false"),D.textContent="Compare peaks";let Q=document.querySelector("#peak"),fe=Q.textContent;Q.setAttribute("aria-label",fe);let _e=document.createElement("span"),Ae=document.createElement("span");_e.className="full-peak",_e.textContent=fe,Ae.className="short-peak",Ae.textContent="Right knee peak",Q.replaceChildren(_e,Ae),Q.after(D);let ze=document.createElement("div");ze.id="peak-finding",ze.hidden=!0,ze.setAttribute("role","status");let We=hs(Dn[ne.index],ue.hip);ze.textContent="When the right knee reaches "+ae(ne.angle)+", the left is at "+ae(We)+". The left peaks later at "+ae(ue.angle)+".",document.querySelector("#engineering").append(ze);let P=q.cloneNode(!1);P.id="left-peak-cursor",q.after(P);let re=document.querySelector("#lab"),te=document.querySelector("#model"),ee=H.map(k=>{let Z=document.createElement("span");return Z.className="peak-tag",Z.hidden=!0,Z.setAttribute("aria-hidden","true"),Z.textContent=k.name+" "+ae(k.angle),Z.style.color="#"+k.color.toString(16),te.append(Z),Z}),j=new St,xe=new yn,pe=document.querySelector("#progressNote"),be=document.querySelector("#space"),ke=!1,J,E=!1,T=0;function G(k){ke!==k&&(k&&(J??=H.map(U),E=O,F(!0),pe.textContent="",V.textContent=ae(ne.angle),b.textContent=ae(ue.angle),S.setAttribute("cx",ue.phase*320),S.setAttribute("cy",72-ue.angle),R.setAttribute("cx",ne.phase*320),R.setAttribute("cy",72-ne.angle),q.setAttribute("transform","translate("+ne.phase*320+" 0)"),P.setAttribute("transform","translate("+ue.phase*320+" 0)")),ke=k,T=0,D.setAttribute("aria-pressed",String(k)),D.textContent=k?"Back to stride":"Compare peaks",re.classList.toggle("paired",k),ee.forEach(Z=>Z.hidden=!k),ze.hidden=!k,t.visible=!k,z.visible=k,s())}D.onclick=()=>{G(!ke),ke||F(!E)},e.addEventListener("removed",()=>{ke&&(G(!1),F(!E))});function ie(k,Z){T=Z?1:T+(1-T)*Math.min(1,2.3*k);let we=te.clientHeight,me=te.clientWidth/Math.max(1,we),Te=mt.clamp(me*1.71,1.22,2.15),Ce=mt.clamp(me*.93,.68,.86);e.getWorldQuaternion(j).invert(),J.forEach(({pose:ge,cloud:Re},Fe)=>{ge.position.set((Fe?1:-1)*Te*T,-.12,0).applyQuaternion(j),ge.scale.setScalar(.224*Ce),Re.material.opacity=(se?.034:.19)*mt.clamp(we/360,.39,1)})}return e.userData.project=k=>{if(!ke)return;let Z=te.getBoundingClientRect(),we=be.getBoundingClientRect();J.forEach(({pose:me},Te)=>{me.getWorldPosition(xe).project(k),ee[Te].style.left=we.left-Z.left+we.width*(1+xe.x)/2+"px",ee[Te].style.opacity=String(Math.max(0,2*T-1))})},F(!O),N.oninput=()=>{G(!1),pe.textContent="",X=+N.value/1e3,F(!0)},W.onclick=()=>{G(!1),pe.textContent="",F(O)},e.userData.open=k=>{se=k,s()},e.userData.peak=()=>(G(!1),X=ne.phase,F(!0),Math.round(ne.angle)),e.userData.playing=()=>O,e.userData.animate=(k,Z,we,me,Te)=>{if(ke){ie(Z,Te);return}O&&(X=(X+me*.56)%1);let Ce=X*(Dn.length-1),ge=Math.floor(Ce);Dn[ge].forEach((Fe,Ue)=>i[Ue].lerpVectors(Fe,Dn[Math.min(Dn.length-1,ge+1)][Ue],Ce-ge)),x();for(let[Fe,Ue,Ee]of c)Ee.position.copy(i[Fe]),Ee.quaternion.setFromUnitVectors(o,r.subVectors(i[Ue],i[Fe]).normalize());h.forEach(([Fe,Ue,Ee],Ke)=>{Ee.position.lerpVectors(i[Fe],i[Ue],.5),Ee.quaternion.copy(c[Ke][2].quaternion),Ee.scale.y=i[Fe].distanceTo(i[Ue])}),m.forEach((Fe,Ue)=>Fe.position.copy(i[Ue])),_.subVectors(i[14],i[13]).normalize(),A.subVectors(i[15],i[14]).normalize(),y.position.copy(i[14]);for(let Fe=0;Fe<=25;Fe++)M.lerpVectors(_,A,Fe/25).setLength(2.15),v.setXYZ(Fe+1,M.x,M.y,M.z);v.needsUpdate=!0;let Re=u.uniforms;Re.time.value=k,Re.burst.value+=((se?1:0)-Re.burst.value)*Z,n.visible=Re.burst.value>.15,N.value=X*1e3,V.textContent=Math.round(hs(i))+"\xB0",b.textContent=Math.round(hs(i,5))+"\xB0",S.setAttribute("cx",X*320),S.setAttribute("cy",72-hs(i,5)),R.setAttribute("cx",X*320),R.setAttribute("cy",72-hs(i)),q.setAttribute("transform","translate("+X*320+" 0)")},e}var j_=[[-.49,.34,.52],[-.045,-.26,-.096],[0,1.08,0],[.127,-.23,0],[.034,-.18,.098],[0,0,0],[0,0,0],[-.34,-.58,-.94],[0,0,0]],Q_=[null,[.72,.19,.12,-1.5,.86,890],[0,0,0,0,.99,880],[-.47,0,0,-1.3,.87,1260],[Math.PI*1.47,-.36,.85,.12,.55,1340],[.12,0,0,0,.93,980],null,[-.14,.21,-9,-3.6,.42,1800],[.48,0,0,-1.15,.94,1160]],ev=[null,Vd,cp,Gd,qd,Wd,null,null,null];function uM(s,e,t,n,i,r){let o=new Xc({canvas:s,alpha:!0,antialias:!0});o.shadowMap.enabled=!0,o.shadowMap.type=Ja;let a=new Qn,l=new yt(30,1,1,90);l.position.z=26,a.environment=zd(),a.environmentIntensity=.9;let c=new qe,h=new qe;a.add(c),c.add(h);let u=[];for(let[J,E,T,G,ie]of[[16773853,2.55,4,6,4],[16760952,4.3,3,5,-5],[9747967,1.38,-5,-1,1]]){let k=new Kt(J,E);T===4&&(k.castShadow=!0,k.shadow.mapSize.set(1536,1536),Object.assign(k.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:19}),k.shadow.normalBias=.006,k.shadow.bias=-18e-5),u.push(k),k.position.set(T,G,ie),a.add(k)}a.add(new Vi(14018559,8740683,.55));let f=[],d,g,x=!1,m=0,p,v,y=()=>A===6,_,A=0,M=0,w=0,R=0,S=0,b,I=!1,N=0,V=0,q=0,X=0,O=0,se=0,W=1,F=1,H=1,ne=0,ue=0;function ae(J){!g&&!y()&&A!==0||J>250||J<14||x||n.matches||(ne=J>30?ne+1:Math.max(0,ne-1),ue=J<19?ue+1:0,ne>=16&&H>.65?(H=Math.max(.65,H-.15),ne=ue=0,D()):ue>=150&&H<1&&(H=Math.min(1,H+.1),ue=ne=0,D()))}let z=()=>A===3&&s.parentElement?.id==="club-tower",U=()=>{!M&&!I&&!document.hidden&&(i.hidden||z())&&(M=requestAnimationFrame(P))};function D(){let J=s.clientWidth,E=s.clientHeight,T=t.matches;if(!J||!E)return;let ie=Math.min(devicePixelRatio||1,2,Math.sqrt((g?T?125e4:26e5:39e5)/(J*E)))*H;if(o.getPixelRatio()!==ie&&o.setPixelRatio(ie),(s.width!==Math.floor(J*ie)||s.height!==Math.floor(E*ie))&&o.setSize(J,E,!1),g||!A||A>=7||y()||!z()&&(!i.hidden||document.body.dataset.mode!=="scene")){U();return}let k=s.getBoundingClientRect(),Z=z()?k:e.getBoundingClientRect(),we=Z.left+Z.width/2-k.left,me=Z.top+Z.height/2-k.top,Te=[[17.8,11.8],[3.6,6.3],[5.2,6.4],[7.5,7.85],[5.12,6.76],[5.85,5.95],[76,142],[7.55,6.86],[8.8,7.25]][A],Ce=Math.min(Z.width/Te[0],Z.height/Te[1]);l.fov=2*Math.atan(E/(52*Ce))*180/Math.PI,l.setViewOffset(J,E,J*.5-we,E*.5-me,J,E),l.updateProjectionMatrix(),U()}let Q=!1,fe=!1,_e,Ae;function ze(){return Ae||(Ae=new gi().load("./assets/orbit/night.webp",U),Ae.wrapS=kt,Ae.anisotropy=4),Ae}function We(){if(Q&&(fe||!Ae.image))return;let J=o.getViewport(new ot);o.setViewport(0,0,96,60);try{let E=Q?[8.3,15,20.2]:[0,.6,1,4,5.5,6.6,8.3,10.8,13.2,15,19.6,20.2];for(let T of E)d.draw(o,S,0,!1,T);fe=!!Ae.image,Q=!0}finally{o.setViewport(J)}}function P(J){if(M=0,I||document.hidden||!i.hidden&&!z()||!_&&!g)return;let E=n.matches,T=Math.min(g?.12:A===0||y()?.13:.05,(J-w)/1e3);if(!E&&J-w<14){U();return}if(ae(J-w),w=J,E||(S+=T),g){x?g.draw(o,m,0,E):(m+=T,g.draw(o,m,T,E),U());return}if(A===8){v.draw(o,S,T,E),document.body.classList.add("ready"),E||U();return}if(!A||y()){y()&&!E&&We(),_e&&(fe||J>=_e.deadline)&&(d.lift(),_e.ignition?.(),_e=null);let Ue=d.draw(o,S,T,E);document.body.classList.add("ready"),y()&&Ue>0&&s.dispatchEvent(new CustomEvent("arrival",{detail:Ue})),(!E||_e||y()&&d.active())&&U();return}let G=E?1:1-Math.exp(-T*9);N+=(q-N)*G,V+=(X-V)*G,W+=(F-W)*G;let[ie,k,Z,we,me,Te]=Q_[A],Ce=E?1:mt.clamp((J-R)/Te,0,1),ge=Math.pow(1-Ce,3),Re=E||b||A===5||A===6||A===2?0:1;if(h.rotation.set(V+Re*(Math.sin(S*.48)*.038+se*.15),N+Re*(Math.sin(S*.39)*.084+O*.23)+ge*ie,ge*k,"YXZ"),c.position.y=Re*.052*Math.sin(S*.96)+ge*we,c.position.x=ge*Z,c.scale.setScalar((1-ge*(1-me))*W),A===3&&(_.rotation.y=-.21+Re*.115*Math.sin(S*.38)),_.userData.animate?.(S,E?1:G*.55,Ce,T,E),_.userData.failed){I=!0,s.hidden=!0,r();return}if(_.userData.loading){o.clear(),R=J;return}let Fe=l;o.render(a,Fe),_.userData.project?.(Fe),document.body.classList.add("ready"),(!E||_.userData.playing?.())&&U()}function re(){A||d?.reset(),A===8&&v?.reset(),X=q=O=se=0,F=1,document.body.classList.remove("turned"),U()}let te=new Map;function ee(J){if(te.clear(),_e=null,J===0&&y()&&!g&&d?.active()&&i.hidden){A=0,b=null,U();return}if(document.body.classList.remove("ready"),A=J,J!==0&&J!==6&&(H=1,ne=ue=0),_?.isObject3D&&h.remove(_),be(),b=null,A===7||A===3&&!z()&&!document.body.classList.contains("quad")){_=null,document.body.classList.add("ready");return}if(A===8){ze(),v??=Zd(a.environment,U),_=v,v.enter(),D();return}if(!A||y()){d??=op(a.environment,ze(),U),_=d,y()?d.enter():d.finish(),w=performance.now(),b=null,D();return}_=f[J]??=ev[J](U),h.add(_),_.rotation.set(...j_[J],"ZYX"),u[0].position.set(4,6,5),J===2&&_.userData.open(!1),u[0].intensity=J===3?1.72:2.55,u[1].intensity=J===3?2.2:4.3,R=performance.now(),W=1,N=V=0,b=null,re(),D()}function j(J,E,T=0){if(!A){d.move(J,E,T),document.body.classList.add("turned");return}if(A===8||y()){_.move(J,E),U();return}X=mt.clamp(X+E,-1.34,1.34),q+=J,document.body.classList.toggle("turned",Math.abs(X)+Math.abs(q)>.25),U()}e.onpointerdown=J=>{J.button!==0||g||(e.setPointerCapture(J.pointerId),!A&&J.pointerType==="touch"&&te.set(J.pointerId,{x:J.clientX,y:J.clientY}),b={x:J.clientX,y:J.clientY,id:J.pointerId,distance:0})},e.onpointermove=J=>{if(!A&&te.has(J.pointerId)){let T=te.get(J.pointerId);if(te.size===2){let G=[...te.values()].find(Ce=>Ce!==T),ie=T.x-G.x,k=T.y-G.y,Z=J.clientX-G.x,we=J.clientY-G.y,me=Math.hypot(ie,k),Te=Math.hypot(Z,we);if(me>12&&Te>12&&(j(0,0,Math.atan2(k*Z-ie*we,ie*Z+k*we)),document.body.classList.contains("detail"))){let Ce=document.querySelector("#magnify");F=mt.clamp(F*Te/me,.65,2),Ce.value=Math.round(F*100),d.zoom(F)}T.x=J.clientX,T.y=J.clientY;return}T.x=J.clientX,T.y=J.clientY}if(b?.id!==J.pointerId)return;let E=A?(t.matches?.013:.0075)/W*(A===5?.32:1):Math.PI/Math.max(180,e.clientWidth*.54);b.distance+=Math.hypot(J.clientX-b.x,J.clientY-b.y),!A&&J.shiftKey?j(0,0,-(J.clientX-b.x)*E):j((J.clientX-b.x)*E,(J.clientY-b.y)*E),b.x=J.clientX,b.y=J.clientY};let xe=new Ro;e.onpointerup=J=>{if(b?.id!==J.pointerId||b.distance>6)return;if(A===8){e.dispatchEvent(new Event("inspect"));return}if(!A||y()||!_)return;let E=s.getBoundingClientRect();xe.setFromCamera({x:2*(J.clientX-E.left)/E.width-1,y:1-2*(J.clientY-E.top)/E.height},l);let T=xe.intersectObject(_,!0)[0];T&&e.dispatchEvent(new CustomEvent("inspect",{detail:{display:T.object===_.userData.display,uv:T.uv}}))},e.onlostpointercapture=J=>{te.delete(J.pointerId);let[E]=te;b=E?{id:E[0],...E[1],distance:10}:null,U()};let pe=new ResizeObserver(D);pe.observe(s),pe.observe(e),document.addEventListener("visibilitychange",U),n.addEventListener("change",()=>{O=se=0,U()}),s.addEventListener("webglcontextlost",()=>{I=!0,pe.disconnect(),s.hidden=!0,r()});function be(){g?.leave(),g=null,x=!1}function ke(J,E){be(),m=0,g=p??=Yd(a.environment),g.enter("hockey",J,E),x=!0,w=performance.now(),D(),U()}return{show:ee,reset:re,startGame:ke,leave:be,finish(){_e=null,d?.finish(),U()},pause(J){x=J,w=performance.now(),U()},move(J,E,T){x||g?.pointer(J,E,T)},steer(J,E){(!x||!E)&&g?.key(J,E)},bells(J){f[3]?.userData.bells(J),U()},role(J){v?.select(J),U()},edition(J){_?.userData?.edition?.(J),U()},collect(){_?.userData?.collect?.()},peak(){return _?.userData?.peak?.()},lift(J){_e={ignition:J,deadline:performance.now()+1600},U()},select(J){re(),_?.userData?.select?.(J)},flip(){q=Math.round(q/Math.PI)*Math.PI+Math.PI,X=0,U()},zoom(J){F=J,A||d?.zoom(J),U()},open(J){_?.userData?.open?.(J),U()},hover(J,E){O=J,se=E},screen(J,E){_?.userData?.screen?.(J,E),U()},key(J){J==="Enter"||J==="Escape"?re():!A&&["q","e"].includes(J)?j(0,0,J==="q"?.22:-.22):j(J==="ArrowRight"?.28:J==="ArrowLeft"?-.28:0,J==="ArrowDown"?.28:J==="ArrowUp"?-.28:0)}}}export{uM as createStage};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
