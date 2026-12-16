import {radius as joinRadius,speed as joinSpeed} from './flight-path.js'
import * as T from 'three'
import {launchSite} from './launch.js'

const tau=Math.PI*2, smooth=T.MathUtils.smoothstep
const duration=11.6
function mesh(geo,mat,x,y,z,parent){
  const o=new T.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o
}
const fullVertex=`
  varying vec2 uv0;
  void main(){
    uv0=uv;
    gl_Position=vec4(position.xy,.999999,1.);
  }`
const noiseField=`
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
`

function landscape(world,night){
  const n=256,bytes=new Uint8Array(n*n)
  for(let i=0;i<bytes.length;i++)bytes[i]=Math.random()*256
  const noise=new T.DataTexture(bytes,n,n,T.RedFormat)
  noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
  noise.generateMipmaps=true;noise.needsUpdate=true
  const uniforms={resolution:{value:new T.Vector2()},t:{value:0},sec:{value:0},field:{value:noise},night:{value:night},aspect:{value:1}}
  const sky=new T.ShaderMaterial({
    uniforms,side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`${noiseField}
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
    }`
  })
  const dome=mesh(new T.SphereGeometry(2750,40,26),sky,0,0,0,world)
  dome.renderOrder=-2
  const water=new T.ShaderMaterial({
    uniforms,
    vertexShader:`varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,
    fragmentShader:`${noiseField} varying vec3 v;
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
    }`})
  const sea=mesh(new T.PlaneGeometry(15000,15000),water,0,-2.8,0,world)
  sea.rotation.x=-Math.PI/2
  // A moving, multi-depth cloud bank obscures the horizon as the lens
  // passes through it. The phase change to space happens inside whiteout.
  const mist=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,depthTest:false,vertexShader:fullVertex,
    fragmentShader:`${noiseField} varying vec2 uv0;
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
      }`
  })
  const veil=mesh(new T.PlaneGeometry(2,2),mist,0,0,0,world)
  veil.frustumCulled=false;veil.renderOrder=18
  return (t,camera,sec,renderer)=>{
    uniforms.t.value=t;uniforms.sec.value=sec;uniforms.aspect.value=camera.aspect
    renderer.getDrawingBufferSize(uniforms.resolution.value)
    dome.position.copy(camera.position)
    sea.visible=sec<5.04
    veil.visible=sec>3.73&&sec<6.27
  }
}
// Paint joints, service routes, contact shadows and the work-light spill
// once on the concrete. This replaces a ring of nine dynamic point lights.
function apron(){
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const ctx=c.getContext('2d')
  ctx.translate(512,512);ctx.scale(8.65,8.65)
  for(let i=-10;i<10;i++)for(let j=-10;j<10;j++){
    const v=75+Math.random()*20
    ctx.fillStyle='rgb('+v+','+(v+1)+','+(v+4)+')'
    ctx.fillRect(i*6,j*6,5.93,5.93)
  }
  for(let i=0;i<22000;i++){
    ctx.fillStyle=i%2?'#ffffff13':'#08081224'
    ctx.fillRect(Math.random()*118-59,Math.random()*118-59,.14,.14)
  }
  const ring=(r,w,color,dash=[])=>{
    ctx.setLineDash(dash)
    ctx.beginPath();ctx.arc(0,0,r,0,tau)
    ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()
  }
  ring(49,6,'#191b23');ring(49,.22,'#c4b28f',[2,1])
  ring(45,.22,'#dad9de');ring(53,.22,'#dad9de')
  ring(58,1,'#1a1b22');ring(58,.8,'#c69c56',[2,2])
  ring(23,.28,'#d39a56');ring(22,.55,'#d39a56',[.5,.6])
  ring(10,5,'#17191f');ring(8,.18,'#d39a56')
  for(const [x,z,r] of [[-11,1,14],[0,0,15],[15,-12,7],[21,-12,7],[27,-12,7],[34,-12,7]]){
    const g=ctx.createRadialGradient(x,z,0,x,z,r)
    g.addColorStop(0,'#0a0912');g.addColorStop(1,'#08071200')
    ctx.fillStyle=g;ctx.fillRect(x-r,z-r,2*r,2*r)
  }
  for(let i=0;i<18;i++){
    ctx.rotate(tau/18)
    const g=ctx.createRadialGradient(56,0,0,56,0,6)
    g.addColorStop(0,'#ffefd8');g.addColorStop(.3,'#e48d50a0');g.addColorStop(1,'#ff913600')
    ctx.fillStyle=g;ctx.fillRect(50,-6,12,12)
  }
  const tex=new T.CanvasTexture(c);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace
  return tex
}


// The launch site sits on a low spit of land. The procedural shoreline
// is viewed from different sides as the camera circles the vehicle.
function coast(site){
  const dirt=new T.ShaderMaterial({
    vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec3 p;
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
    }`})
  mesh(new T.PlaneGeometry(2600,1400),dirt,0,-1.68,0,site).rotation.x=-Math.PI/2
}

function industry(site){
  const pavement=document.createElement('canvas')
  pavement.width=512;pavement.height=512
  const paint=pavement.getContext('2d')
  for(let i=0;i<32;i++)for(let j=0;j<32;j++){
    const l=75+Math.random()*18
    paint.fillStyle='rgb('+l+','+(l+1)+','+(l+3)+')'
    paint.fillRect(i*16,j*16,15.74,15.74)
  }
  for(const [x,z,r] of [[-37,-28,22],[-42,28,16],[-95,-34,24],[-95,25,22],[-90,39,16],[33,-11,13],[-8,2,18]]){
    const u=(x+128)*512/188,v=(z+69)*512/124
    const shadow=paint.createRadialGradient(u,v,0,u,v,r*3.7)
    shadow.addColorStop(0,'#060812f3');shadow.addColorStop(1,'#05060b00')
    paint.fillStyle=shadow;paint.fillRect(0,0,512,512)
  }
  const mat=new T.CanvasTexture(pavement);mat.colorSpace=T.SRGBColorSpace;mat.anisotropy=4
  const concrete=new T.MeshStandardMaterial({color:0xe2dcd9,roughness:.84,map:mat})
  const steel=new T.MeshStandardMaterial({color:0x86909e,metalness:.6,roughness:.42})
  const dark=new T.MeshStandardMaterial({color:0x23252c,metalness:.38,roughness:.76})
  const sand=new T.MeshStandardMaterial({color:0xcc9253,metalness:.47,roughness:.65})
  const glow=new T.MeshBasicMaterial({color:0xffbb64})
  const cold=new T.MeshBasicMaterial({color:0xd2ebff})
  const red=new T.MeshBasicMaterial({color:0xff3f18})
  const cylinder=new T.CylinderGeometry(1,1,1,24)
  const cube=new T.BoxGeometry(1,1,1)
  const sphere=new T.SphereGeometry(1,20,10)
  const bins=new Map()
  const add=(shape,m,x,y,z,w,h,d,rotX=0,rotY=0,rotZ=0)=>{
    const key=shape.id+'-'+m.id
    if(!bins.has(key))bins.set(key,{shape,m,matrices:[]})
    const pose=new T.Object3D()
    pose.rotation.set(rotX,rotY,rotZ,'YXZ')
    pose.position.set(x,y,z);pose.scale.set(w,h,d)
    pose.updateMatrix();bins.get(key).matrices.push(pose.matrix)
  }
  const box=(m,...args)=>add(cube,m,...args)
  const pipe=(m,x,y,z,r,h,angle=0)=>add(cylinder,m,x,y,z,r,h,r,0,0,angle)
  const glare=[]
  function lamp(x,y,z,size,m=glow){
    box(m,x,y,z,size*.46,size*.28,size*.38)
    glare.push([x,y,z,size,m.color])
  }
  box(concrete,-34,-1.16,-7,188,2.28,124)
  box(concrete,-69,-.97,-80,112,1.73,47)
  // Perimeter service road, tidal retaining wall and mooring posts.
  box(dark,-30,.011,-50,190,.046,9)
  box(dark,-34,-1.71,55,189,3.78,1)
  box(dark,-127,-1.71,-6,1,3.78,122)
  box(dark,59,-1.71,-6,1,3.78,122)
  for(let j=0;j<44;j++){
    const x=-127+j*4.27
    box(steel,x,-1.3,55.48,.36,3.41,.58)
    box(sand,x,.57,55,.1,1.19,.13)
    box(sand,x+2.12,1.06,55,4.25,.11,.12)
    if(j%5===0)lamp(x,1.3,55,.81)
  }
  for(let j=0;j<29;j++){
    const z=-62+j*4
    box(steel,59.68,-1.22,z,.88,3.45,.67)
    box(sand,59,.62,z,.12,1.22,.12)
    box(sand,59,1.16,z+2,.12,.09,4.02)
  }
  box(dark,-89,.07,47,78,.12,7)
  box(dark,-104,.06,13,9,.13,69)
  for(let j=0;j<18;j++)box(sand,-124+j*4,.14,47,2,.043,.15)
  for(let j=0;j<9;j++){
    const x=-112+j*5.3
    box(steel,x,1.5,38,4.4,3,9.2)
    box(dark,x,1.4,42.65,4.1,2.7,.18)
    box(steel,x,3.45,38,3.8,.91,4.1)
    lamp(x,3.11,42.72,.93,j%3===0?glow:cold)
  }
  for(let j=0;j<42;j++)box(sand,55-j*4,.057,-50,2,.043,.15)
  box(dark,-57,.024,-1,8,.08,103)
  for(let j=0;j<15;j++)box(sand,-57,.07,46-j*6,.15,.06,2.6)
  for(const [x,z,scale] of [[-37,-23,1],[-48,-23,1],[-37,-36,.93],[-48,-36,.93],[-37,28,.75],[-45,28,.75]]){
    const h=24*scale
    pipe(concrete,x,1,z,5.1,2)
    pipe(steel,x,h/2+1,z,4.13*scale,h)
    add(sphere,steel,x,h+1,z,4.12*scale,1.85,4.12*scale)
    pipe(dark,x,h+3,z,.56,1.12)
    for(let j=0;j<7;j++)pipe(j===5?sand:dark,x,2+h*j/7,z,4.18*scale,.19)
    pipe(steel,x-1,h/2+1,z+4.32*scale,.21,h)
    pipe(dark,x+1,h/2+1,z+4.32*scale,.11,h)
    box(steel,x,h+.72,z+4.23*scale,4,.14,2.24)
    for(let j=0;j<7;j++)box(steel,x+1.9-j*.65,h+1.24,z+4.88*scale,.075,.98,.075)
    box(steel,x,h+1.7,z+4.88*scale,4,.09,.09)
    lamp(x,h+1.76,z+4.94*scale,.9,cold)
  }
  // Twin pipe racks with cantilever braces and repeated access lights.
  for(const z of [-12,18]){
    for(let j=0;j<12;j++){
      const x=-7-j*6
      box(dark,x,1.96,z,.27,3.92,1.54)
      box(steel,x,3.89,z,.55,.33,4.1)
      box(steel,x,3.1,z+.89,.16,2.56,.15,.89)
      lamp(x,4.39,z+2.2,.6)
    }
    for(let j=0;j<5;j++)pipe(j===0?sand:steel,-40,4.39,z-1.69+j*.81,.26,72,Math.PI/2)
  }
  for(const [x,z] of [[-92,-24],[-103,-45],[-84,26],[-88,-74]]){
    box(concrete,x,2.83,z,23,5.8,13)
    box(dark,x,5.7,z,24,.58,14)
    for(let k=0;k<4;k++){
      box(steel,x+8-k*5,6.53,z,3,1.21,3)
      box(dark,x+8-k*5,2.43,z+6.54,3,4.82,.06)
      lamp(x+8-k*5,4.88,z+6.74,1.1)
    }
    for(let k=0;k<8;k++)box(steel,x+11.65,2.83,z-6+k*1.6,.26,5.8,.13)
  }
  for(const [x,z,h] of [[-64,-42,46],[-68,29,27],[39,-38,36],[47,22,19],[-119,-71,35],[11,-54,27]]){
    const count=Math.ceil(h/4)
    const w=2.68
    for(const j of [-1,1]){
      for(const k of [-1,1])box(steel,x+j*w/2,h/2,z+k*w/2,.16,h,.16)
      for(let k=0;k<count;k++){
        const l=h/count
        box(dark,x,l*k,z+j*w/2,w,.21,.18)
        box(steel,x,l*(k+.5),z+j*w/2,.15,Math.hypot(w,l),.15,0,0,Math.atan(w/l)*(k%2?1:-1))
        box(steel,x+j*w/2,l*(k+.5),z,.15,Math.hypot(w,l),.15,Math.atan(w/l)*(k%2?1:-1))
      }
    }
    box(dark,x,h,z,4,.64,4)
    pipe(steel,x,h+2,z,.124,4)
    lamp(x,h+4,z,1.25,red)
    for(const j of [-1,0,1])lamp(x+j*.82,h-.14,z+2.04,1.48,cold)
  }
  for(let i=0;i<118;i++){
    const a=i*tau/118
    const x=56*Math.sin(a),z=56*Math.cos(a)
    box(sand,x,.6,z,.08,1.18,.08)
    box(dark,x,1.18,z,3.02,.088,.088,0,a)
    if(i%4===0)lamp(x,1.3,z,.95)
  }
  for(let j=0;j<32;j++)lamp(-119+5.3*j,.84,-56,1.15,j%3===0?cold:glow)
  // Lights are one point-cloud draw, with size attenuated by view distance.
  for(const {shape,m,matrices} of bins.values()){
    const batch=new T.InstancedMesh(shape,m,matrices.length)
    matrices.forEach((matrix,i)=>batch.setMatrixAt(i,matrix))
    site.add(batch)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(glare.flatMap(row=>row.slice(0,3)),3))
  geo.setAttribute('color',new T.Float32BufferAttribute(glare.flatMap(row=>row[4].toArray()),3))
  geo.setAttribute('size',new T.Float32BufferAttribute(glare.map(row=>row[3]),1))
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,vertexColors:true,blending:T.AdditiveBlending,
    vertexShader:`varying vec3 pigment;attribute float size;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      pigment=color;
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*4900./max(1.,-p.z),2.,120.);
    }`,
    fragmentShader:`varying vec3 pigment;void main(){
      vec2 p=gl_PointCoord-.5;
      float a=exp(-length(p)*9.)*.57+exp(-length(p*vec2(6.,83.)))*.34;
      gl_FragColor=vec4(pigment,a);
    }`
  })
  site.add(new T.Points(geo,material))
}
export function createPad(environment,night){
  const world=new T.Scene(),camera=new T.PerspectiveCamera(52,1,.45,8100)
  world.environment=environment;world.environmentIntensity=1.04
  const sky=landscape(world,night)
  const pad=launchSite(),site=new T.Group()
  world.add(pad,site)
  const sun=new T.DirectionalLight(0xffb268,5.7)
  sun.position.set(4,4,-10)
  const cold=new T.DirectionalLight(0xa2c7ff,1.84)
  cold.position.set(-3,6,10)
  world.add(sun,cold,new T.HemisphereLight(0xc9dbff,0xff955b,.65))
  coast(site);industry(site)
  const pavement=new T.MeshStandardMaterial({map:apron(),roughness:.81,metalness:.1})
  mesh(new T.CircleGeometry(55.86,100),pavement,0,.083,0,site).rotation.x=-Math.PI/2
  const foot=new T.MeshStandardMaterial({color:0x252327,roughness:.8})
  mesh(new T.CylinderGeometry(56.1,61,2.6,88),foot,0,-1.26,0,site)
  let angle=0,goal=0,flight=-1
  const aim=new T.Vector3()
  const dawn=new T.Color(0xffb268),light=new T.Color(0xffeed8)
  function draw(renderer,t,dt,still,previewTime){
    const ratio=renderer.domElement.clientWidth/renderer.domElement.clientHeight
    const mobile=ratio<1.06
    const portrait=smooth(1.17-ratio,0,.75)
    const sec=previewTime??(flight<0?-1:Math.min(duration,(performance.now()-flight)/1000))
    const u=Math.max(0,sec)
    angle+=(goal-angle)*(still?1:1-Math.exp(-dt*6))
    camera.aspect=ratio
    camera.fov=52
    pad.userData.lift(sec)
    pad.userData.animate(t)
    site.visible=sec<5.04
    const pan=angle+.28+Math.sin(t*.19)*.055
    let shake=0
    if(u<.76){
      // Establish the coast, then dolly in on the first burst of light.
      const q=smooth(u,0,.86)
      const inset=mobile?Math.max(0,770-renderer.domElement.clientHeight)*.23*(1-q):0
      const r=mobile?282-102*q+inset*2.55:185-44*q
      const height=mobile?106-44*q+inset:66-13*q
      const off=mobile?0:Math.min(58,ratio*30)*(1-q)
      const a=pan+u*.14
      camera.position.set(Math.sin(a)*r-off*.4,31-18*q,Math.cos(a)*r)
      aim.set(-off,height,0)
      shake=q*.41
    }else if(u<1.84){
      // Cut below the plume as it throws steam across the concrete.
      const q=(u-.76)/1.08
      const a=.134-q*.22
      const r=52+q*18+portrait*14
      camera.position.set(Math.sin(a)*r,11.3+q*9,Math.cos(a)*r)
      aim.copy(pad.userData.target(12-13*q))
      camera.fov=51+q*12
      shake=.21
    }else if(u<5.04){
      // Keep the whole vehicle in frame while the pad drops away.
      const q=(u-1.84)/3.2
      const rise=pad.userData.target(0).y
      const a=.23-.92*q
      const r=201-36*q+portrait*24
      aim.copy(pad.userData.target(58))
      camera.position.set(aim.x+r*Math.sin(a),rise-18-q*46,r*Math.cos(a))
      camera.fov=50+q*5
      shake=.31*(1-q)
    }else{
      // Track the hot-stage ring through separation, then move alongside
      // the upper stage. Portrait keeps the pitch steeper on screen.
      const q=smooth(u,5.04,7.49),follow=smooth(u,7.88,9.45)
      const pass=smooth(u,9.28,duration)
      const a=-.73+.85*q+.27*follow+.72*pass
      const height=58+4*q+36*follow
      // Hermite end tangent carries straight into the logarithmic dolly.
      const travel=T.MathUtils.clamp((u-9.28)/(duration-9.28),0,1)
      const tangent=joinRadius*joinSpeed*(duration-9.28)*travel*travel*(1-travel)
      const r=(191-14*q-92*follow+(joinRadius-85)*pass+tangent)*(1+portrait*(.15+.26*q+.37*follow))
      aim.copy(pad.userData.target(height))
      camera.position.set(aim.x+r*Math.sin(a),aim.y+r*(.43-.65*q+.08*follow-.35*pass),r*Math.cos(a))
      camera.fov=50-4*follow+pass*4
      shake=.32*Math.exp(-Math.abs(u-7.76)*6.)
    }
    aim.x+=shake*Math.sin(u*81)
    aim.y+=shake*Math.cos(u*65)
    camera.lookAt(aim)
    if(u>5.04)camera.rotateZ(-.13*smooth(u,5.04,7.24)+.17*smooth(u,8.1,10.24)-portrait*.28*smooth(u,5.04,8.86))
    camera.updateProjectionMatrix()
    const high=smooth(u,4.3,7.08)
    sun.color.copy(dawn).lerp(light,high)
    sun.intensity=5.7+high*1.46
    cold.intensity=1.84+.76*high
    sky(t,camera,u,renderer)
    renderer.render(world,camera)
    return sec>=duration
  }
  return {
    draw,
    enter(){flight=-1;angle=goal=0},
    move(x){if(flight<0)goal+=x},
    active:()=>flight>=0,
    lift(){if(flight<0)flight=performance.now()}
  }
}
