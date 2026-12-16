import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const pi=Math.PI,tau=pi*2
const metal=(color,roughness=.35,metalness=.83,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra})
const silver=metal(0xd9dce0,.27), alloy=metal(0x777e88,.36), black=metal(0x171a22,.39), gold=metal(0xffbc60,.25,.91)
const light=new T.MeshBasicMaterial({color:0xff8138})
function mesh(p,geo,mat,x=0,y=0,z=0){
  const o=new T.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);return o
}
const box=(p,m,x,y,z,w,h,d,r=0)=>mesh(p,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
function cyl(p,m,x,y,z,r,h,n=32){
  const o=mesh(p,new T.CylinderGeometry(r,r,h,n),m,x,y,z)
  o.rotation.x=pi/2;return o
}
function rod(p,m,a,b,r=.018,n=8){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),dir=end.clone().sub(start)
  const o=mesh(p,new T.CylinderGeometry(r,r,dir.length(),n),m)
  o.position.copy(start.lerp(end,.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o
}
function surface(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
// Batch rigid parts by material so the struts, rails and fasteners cost one draw per finish.
function batch(p){
  const bins=new Map()
  p.updateMatrixWorld()
  p.traverse(o=>{
    if(!o.isMesh||o.userData.keep)return
    const key=o.material
    if(!bins.has(key))bins.set(key,[])
    bins.get(key).push(o)
  })
  for(const [mat,objects] of bins){
    if(objects.length<2)continue
    const geos=objects.map(o=>{
      const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry
      g.applyMatrix4(o.matrixWorld);o.removeFromParent()
      return g
    })
    mesh(p,mergeGeometries(geos),mat)
  }
  return p
}
export function skybox(){
  const t=surface(1024,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h)
    for(const [stop,color] of [[0,'#adc8fe'],[.19,'#526687'],[.38,'#0a0d16'],[.51,'#010209'],[.52,'#fffbe8'],[.56,'#7d93ab'],[.7,'#16253f'],[1,'#9fc5ed']])g.addColorStop(stop,color)
    c.fillStyle=g;c.fillRect(0,0,w,h)
    for(const x of [16,170,445,655,815]){
      c.fillStyle=x===445?'#f1b16b':'#fff';c.fillRect(x,90,54,165)
      c.fillStyle='#050608';c.fillRect(x+60,40,24,304)
    }
  })
  t.mapping=T.EquirectangularReflectionMapping
  return t
}
function blenderModel(parent,name,redraw){
  parent.userData.loading=true
  new GLTFLoader().load('./assets/orbit/'+name+'.glb',({scene})=>{
    parent.userData.loading=false;parent.add(scene);redraw()
  },undefined,()=>{parent.userData.failed=true;redraw()})
}
function roundedPlane(x,y,r){
  const rect=new T.Shape()
  rect.moveTo(-x+r,-y);rect.lineTo(x-r,-y);rect.absarc(x-r,-y+r,r,-pi/2,0)
  rect.lineTo(x,y-r);rect.absarc(x-r,y-r,r,0,pi/2)
  rect.lineTo(-x+r,y);rect.absarc(-x+r,y-r,r,pi/2,pi)
  rect.lineTo(-x,-y+r);rect.absarc(-x+r,-y+r,r,pi,1.5*pi)
  const geo=new T.ShapeGeometry(rect),uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/(2*x)+.5,uv.getY(i)/(2*y)+.5)
  return geo
}
export function phone(redraw){
  const p=new T.Group()
  blenderModel(p,'handset',redraw)
  const maps=['today','course','what-if'].map(name=>{
    const t=new T.TextureLoader().load('./assets/orbit/'+name+'.webp',redraw)
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
  })
  const screen=new T.MeshBasicMaterial({map:maps[0]})
  p.userData.display=mesh(p,roundedPlane(1.3314,2.8946,.467),screen,0,0,.178)
  mesh(p,roundedPlane(.3132,.1214,.1213),new T.MeshBasicMaterial({color:0x020203}),0,2.6806,.183)
  cyl(p,metal(0x0d1124,.17,.45),.198,2.6806,.183,.056,.002)
  // Normalized line bounds in the three real sample captures. This layer
  // stays on the glass as the phone tilts and never alters the original image.
  const guide=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{focus:{value:new T.Vector2()},amount:{value:0}},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec2 focus;uniform float amount;
      void main(){
        vec2 q=abs(vec2(v.x-.5,((1.-v.y)-focus.x)*2.174))-vec2(.427,focus.y*2.174-.035);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-.035;
        float mask=smoothstep(.0,.033,edge);
        float line=1.-smoothstep(.003,.008,abs(edge));
        gl_FragColor=vec4(mix(vec3(.05,.075,.16),vec3(.294,.23,1.),line),amount*max(.47*mask,line));
      }`
  })
  const gloss=mesh(p,roundedPlane(1.3314,2.8946,.467),guide,0,0,.181)
  gloss.raycast=()=>{}
  let target=0
  p.userData.screen=(i,highlight)=>{
    screen.map=maps[i]
    guide.uniforms.focus.value.set(...[[.344,.055],[.44,.027],[.391,.075]][i])
    target=highlight?1:0
  }
  p.userData.animate=(t,e,progress,dt,still)=>{
    const a=guide.uniforms.amount
    a.value+=(target-a.value)*(still?1:e)
    gloss.visible=a.value>.002
    p.rotation.set(-.045+.04*a.value,-.26+.20*a.value,-.096+.096*a.value,'ZYX')
    p.scale.setScalar(1+a.value*.63)
    p.position.y=-.93*a.value
  }
  return p
}
// Artist's study of the deployed V3. Four strips per blanket, six optics,
// four side antennas. The five hinged sections of each wing are driven by arrival.js.
export function satellite(){
  const body=new T.Group(),core=new T.Group()
  const ceramic=metal(0xc8beb2,.52,.4), rim=metal(0x343b4b,.24,.72)
  const glass=metal(0x254690,.14,.64)
  const film=surface(1024,1024,(ctx,w,h)=>{
    ctx.fillStyle='#999ea7';ctx.fillRect(0,0,w,h)
    for(let i=0;i<16;i++)for(let j=0;j<16;j++){
      ctx.fillStyle=['#6e8cb1','#879fbb','#93a9c3','#7791b5'][(i*j+i+j)%4]
      ctx.fillRect(i*64+1,j*64+1,62,62)
    }
    ctx.fillStyle='#cad7f833'
    for(let i=0;i<w;i+=6)ctx.fillRect(i,0,1,h)
    ctx.fillStyle='#bdcdea'
    for(let i=0;i<w;i+=256)ctx.fillRect(0,i,w,3)
  })
  const cells=metal(0xffffff,.35,.52,{map:film})
  box(core,rim,0,0,0,1.94,3.9,.22,.05)
  box(core,silver,0,0,-.139,1.87,3.84,.075,.04)
  for(let i=-8;i<=8;i++){
    box(core,alloy,0,i*.21,-.184,1.78,.028,.024)
    box(core,silver,0,i*.21,-.205,1.74,.012,.018)
  }
  // Recessed rear service panels and hinge hardware are visible on a full turn.
  for(const side of [-1,1]){
    for(const sign of [-1,1]){
      const rx=.455*side,ry=1.356*sign
      box(core,black,rx,ry,-.226,.66,.68,.03,.022)
      box(core,alloy,rx,ry,-.246,.609,.62,.018,.018)
      for(let k=-2;k<=2;k++)box(core,rim,rx,ry+k*.098,-.259,.43,.034,.009)
      for(const k of [-1,1])cyl(core,gold,rx+k*.255,ry,-.26,.023,.019,10)
    }
    const x=side*.473
    for(const y of [-1.16,0,1.16]){
      box(core,black,x,y,.13,.88,1.113,.075,.025)
      box(core,ceramic,x,y,.171,.839,1.071,.024,.02)
      for(let j=0;j<3;j++)box(core,silver,x+.414*side,y+.36*(j-1),.19,.045,.1,.025)
      for(const a of [-1,1])for(const b of [-1,1])
        cyl(core,alloy,x+a*.386,y+b*.502,.186,.018,.016,8)
    }
    box(core,alloy,side*.97,0,0,.054,3.97,.194,.018)
    for(let i=-19;i<=19;i++){
      cyl(core,i%4?silver:gold,side*.965,.1*i,.106,.021,.028,8)
      if(i%3===0)box(core,gold,side*1.013,i*.1,0,.05,.112,.07)
    }
    for(const a of [-1,1]){
      box(core,silver,0,1.79*a,.142,1.87,.045,.052)
      rod(core,silver,[side*.967,a*.19,0],[side*2.02,a*.615,0],.024)
      rod(core,alloy,[side*.99,a*.44,0],[side*2,a*.44,0],.017)
      rod(core,gold,[side*1.03,a*.35,.035],[side*2.14,a*.64,.025],.009)
      for(const y of [1.16*a,1.55*a])
        rod(core,silver,[side*.95,y,0],[side*1.45,a*1.35,.16],.03)
      for(const [z,r,d,m] of [[.166,.255,.07,black],[.215,.266,.034,silver],[.241,.243,.022,alloy],[.26,.224,.021,rim],[.276,.147,.018,black]])
        cyl(core,m,side*1.45,a*1.35,z,r,d,40)
    }
    for(let i=-1;i<=1;i++){
      const xx=i*.62,y=side*1.9
      box(core,black,xx,y,.155,.31,.197,.17,.025)
      for(const [m,r,z] of [[alloy,.119,.222],[silver,.099,.263],[black,.079,.286],[glass,.061,.31]])cyl(core,m,xx,y,z,r,.046,24)
    }
    rod(core,alloy,[side*.96,0,0],[side*2.15,0,0],.055)
    for(const x of [1.04,1.24,1.9,2.04])rod(core,gold,[side*x,0,0],[side*(x+.052),0,0],.087)
    const wing=new T.Group()
    for(let j=0;j<5;j++){
      const x=side*(.89+j*1.78)
      box(wing,cells,x,0,0,1.774,1.52,.019)
      for(const edge of [-1,1]){
        box(wing,alloy,x,edge*.694,-.018,1.756,.026,.017)
        box(wing,silver,x+edge*.825,0,-.017,.028,1.395,.016)
        box(wing,rim,x+edge*.86,edge*.55,-.022,.044,.189,.024)
        rod(wing,alloy,[x-.81,edge*.68,-.017],[x+.81,-edge*.68,-.017],.009,5)
      }
      for(const a of [-1,1])box(wing,silver,x,a*.763,0,1.78,.012,.025)
      box(wing,rim,x-side*.89,0,0,.016,1.54,.034)
      for(const a of [-1,0,1])box(wing,silver,x,a*.38,.012,1.78,.009,.007)
    }
    batch(wing);wing.position.x=side*2.045;wing.rotation.x=.23
    body.add(wing)
  }
  body.add(batch(core))
  body.userData.animate=(t,e,progress)=>{
    for(const wing of body.children.slice(0,2)){
      wing.scale.x=.08+.92*(1-(1-progress)**3)
      wing.rotation.x=.28+.13*Math.sin(t*.4)+(1-progress)*1.18
    }
  }
  return body
}

export function campus(redraw){
  const p=new T.Group()
  blenderModel(p,'quad',()=>{
    p.children.find(o=>o.isGroup)?.scale.setScalar(1/6.15696)
    p.traverse(o=>{
      if(!o.isMesh)return
      o.receiveShadow=o.castShadow=true
      if(o.material.name.startsWith('Canopy'))o.material.side=T.DoubleSide
      if(o.material.name==='Bulb')o.material.emissive.set(0xffcb78)
    })
    redraw()
  })
  const halo=surface(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    for(const [t,color] of [[0,'#fffde8'],[.17,'#ffb05088'],[1,'#fd8d2200']])g.addColorStop(t,color)
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  for(const a of [-1,1])for(const b of [-1,1]){
    for(const [x,z] of [[.56,2.23],[2.23,.56]]){
      const bulb=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
      bulb.position.set(x*a,-1.866,z*b);bulb.scale.setScalar(.7);p.add(bulb)
    }
    const light=new T.PointLight(0xffbc73,1.6,3)
    light.position.set(.81*a,-1.6,.81*b);p.add(light)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:420},(_,i)=>(Math.random()-.5)*(i%3===1?4.7:6.2)),3))
  const motes=new T.Points(geo,new T.PointsMaterial({map:halo,size:.094,depthWrite:false,transparent:true}))
  p.add(motes)
  // The bell strikes in quarter.mp3 are about a second apart. Use the
  // media clock so the light stays in time if playback stalls or restarts.
  let chime
  p.userData.bells=audio=>{chime=audio}
  const glow=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  glow.position.set(.1,2.17,.46)
  p.add(glow)
  const lamp=new T.PointLight(0xffb865,0,2.3)
  lamp.position.set(.14,2.16,.52);p.add(lamp)
  const waves=[.16,1.12,2.09,2.93].map(beat=>{
    const wave=mesh(p,new T.RingGeometry(.988,1,128),new T.MeshBasicMaterial({
      color:0xffd6a1,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
    }),0,2.16,0)
    wave.rotation.x=pi*.44
    return {wave,beat}
  })
  p.userData.animate=(t,e,progress,dt,still)=>{
    motes.rotation.y=t*.085;motes.position.y=-.4+.26*Math.sin(t*.64)
    const now=chime&&!chime.paused?chime.currentTime:-1
    let pulse=0
    for(const {beat,wave} of waves){
      const a=now-beat
      wave.visible=!still&&a>=0&&a<1.18
      if(!wave.visible)continue
      const strength=Math.min(1,a/.055)*Math.exp(-a*3.4)
      pulse=Math.max(pulse,strength)
      wave.scale.setScalar(.34+2.6*(1-Math.exp(-1.74*a)))
      wave.material.opacity=.76*(1-a/1.18)**2
    }
    glow.visible=pulse>0
    glow.scale.setScalar(1.24+pulse*1.8)
    glow.material.opacity=pulse
    lamp.intensity=2.7*pulse
  }
  return p
}

export function atlas(redraw){
  const p=new T.Group(),earth=new T.Group(),R=3,rad=pi/180
  p.add(earth)
  const tex=new T.TextureLoader().load('./assets/orbit/night.webp',redraw)
  tex.anisotropy=8
  const mat=new T.ShaderMaterial({uniforms:{night:{value:tex}},
    vertexShader:`varying vec2 v;varying vec3 n,e;
    void main(){v=uv;n=normalMatrix*normal;vec4 point=modelViewMatrix*vec4(position,1.);e=-point.xyz;gl_Position=projectionMatrix*point;}`,
    fragmentShader:`varying vec2 v;varying vec3 n,e;uniform sampler2D night;
    void main(){
      vec3 N=normalize(n);float edge=1.-max(0.,dot(N,normalize(e)));
      vec3 map=texture2D(night,v).rgb;
      vec2 g=abs(fract(v*vec2(72.,36.)+.5)-.5)/max(fwidth(v)*vec2(72.,36.),vec2(.0001));
      float grid=1.-smoothstep(.0,.8,min(g.x,g.y));
      vec3 c=map*vec3(1.05,1.09,1.37)+vec3(.01,.028,.055)+grid*.052;
      c+=vec3(.15,.49,1.)*pow(edge,2.8)+vec3(.7,.84,1.)*pow(edge,15.);
      gl_FragColor=vec4(c,1.);
    }`})
  mesh(earth,new T.SphereGeometry(R,192,128),mat)
  const coords=[[41,-74.06],[33.21,-87.54],[41.05,-73.54],[47.67,-122.12]]
  const pts=coords.map(([lat,lon])=>new T.Vector3().setFromSphericalCoords(R+.005,(90-lat)*rad,(90+lon)*rad))
  const white=new T.MeshBasicMaterial({color:0xfffdea})
  const pins=pts.map(v=>mesh(earth,new T.SphereGeometry(.013,18,12),white,...v.toArray()))
  const flight=mesh(earth,new T.SphereGeometry(.016,16,12),white)
  const ring=mesh(earth,new T.RingGeometry(.026,.029,64),new T.MeshBasicMaterial({color:0xffce83,side:T.DoubleSide,transparent:true}))
  const paths=pts.slice(1).map((b,i)=>{
    const a=pts[i],h=a.distanceTo(b)*.135
    const curve=new T.CatmullRomCurve3(Array.from({length:60},(_,k)=>{
      const f=k/59
      return a.clone().lerp(b,f).setLength(R+.006+h*Math.sin(pi*f))
    }))
    const arc=mesh(earth,new T.TubeGeometry(curve,100,.0045,8),light)
    return {curve,arc}
  })
  let idx=0,elapsed=0
  const labels=[...document.querySelectorAll('.pin')]
  p.userData.select=i=>{
    idx=i;elapsed=0
    pins.forEach((m,j)=>m.visible=j===i||j===i-1)
    paths.forEach(({arc},n)=>arc.visible=n===i-1)
    flight.visible=!!i
    ring.position.copy(pts[i]);ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),pts[i].clone().normalize())
    redraw()
  }
  earth.rotation.set(.55,.08,0)
  p.userData.animate=(t,e,progress,dt,still)=>{
    elapsed+=dt
    const a=coords[Math.max(0,idx-1)],b=coords[idx]
    earth.rotation.x+=(((a[0]+b[0])/2-3)*rad-earth.rotation.x)*e
    earth.rotation.y+=((-(a[1]+b[1])/2-90)*rad-earth.rotation.y)*e
    const zoom=[3.45,4.05,4.05,2.13][idx]
    earth.scale.setScalar(earth.scale.x+(zoom-earth.scale.x)*e)
    earth.position.z=R*(1-earth.scale.x)
    ring.scale.setScalar(still?1.4:1+(t%1.8));ring.material.opacity=still?1:1-(t%1.8)/1.8
    if(idx){
      const f=still?1:Math.min(1,elapsed/1.55)
      const {curve,arc}=paths[idx-1]
      arc.geometry.setDrawRange(0,48*Math.ceil(f*100))
      curve.getPoint(f,flight.position)
    }
  }
  p.userData.project=camera=>{
    const center=earth.getWorldPosition(new T.Vector3())
    pins.forEach((m,i)=>{
      const v=m.getWorldPosition(new T.Vector3()),el=labels[i]
      el.hidden=!m.visible||v.clone().sub(center).dot(camera.position.clone().sub(v))<0
      if(el.hidden)return
      v.project(camera)
      el.style.left=(50+v.x*50)+'%';el.style.top=(50-v.y*50)+'%'
      el.dataset.side=i===idx?'end':'start'
    })
  }
  return p
}

// The outline is drawn in the original bench photo's pixel coordinates.
// The separate varnish plate keeps the diffraction off the player's face.
const contour='M268 625 Q265 551 301 555 L311 500 338 409 Q344 388 388 362 L431 326 437 324 436 303 452 295 439 274 422 232 421 209 Q410 177 437 128 Q440 118 464 115 L500 104 Q540 103 557 146 L567 174 576 193 585 236 618 217 Q623 173 698 148 Q714 144 727 160 L758 163 769 173 Q806 173 845 201 L857 221 1020 276 1060 755 267 758Z'
function portrait(c){
  c.translate(-512,-74);c.scale(2.015,2.015)
  return new Path2D(contour)
}
function print(c,w,h,photo,front,edition=0){
  const ice=edition===2,champion=edition===3
  const red=champion?'#231815':ice?'#104073':'#a7072e',paper='#faf4e4',navy='#100f1a',ink=ice?'#0e1a35':'#490a1c'
  const gradient=(a,b,d,e,colors)=>{
    const g=c.createLinearGradient(a,b,d,e)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  const gold=gradient(45,35,858,1390,ice?['#a2b7cb','#e8f5ff','#ffffff','#85b4df','#a3e5ff','#ffffff','#7799b7','#ccdfff']:['#996137','#ffeabb','#fffceb','#d09349','#ffefc6','#fffcf8','#915323','#fff5ce','#c5904e'])
  const metal=gradient(0,1078,23,1280,['#777883','#f9fdff','#ebe6d8','#998e89','#fff9e6','#b19c80'])
  function path(str,fill,stroke,width=1){
    const p=new Path2D(str)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
  }
  const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  function label(str,x,y,font,color=paper,spacing=0,stroke,width=0){
    c.font=font;c.fillStyle=color;c.textAlign='center';c.letterSpacing=spacing+'px'
    if(width){c.lineWidth=width;c.strokeStyle=stroke;c.strokeText(str,x,y)}
    c.fillText(str,x,y)
  }
  const block=size=>'italic 800 '+size+'px Card'
  const face=size=>'800 '+size+'px Archivo'
  function crest(x,y){
    c.save();c.translate(x,y)
    path('M-103 -64 H103 L84 28 0 88 -84 28Z',navy,gold,8)
    path('M-90 -52 H90 L74 21 0 74 -74 21Z',red,gold,2)
    c.scale(1.49,1.49);c.translate(-48,-16)
    path('M13 2h41L22 23h21l-6 7H0L31 9H8zM60 2h36l-5 7H63L49 23h23l4-5H64l5-6h19L75 30H39l13-19Z',paper)
    c.restore()
  }
  rect(navy,0,0,w,h)
  if(front){
    const ruby=c.createRadialGradient(484,500,120,484,500,682)
    const shades=champion?['#fffbd8','#ffdb76','#ca872f','#69340f','#1a0e04']:ice?['#f4faff','#71edff','#2999eb','#215484','#071432']:['#fff1cc','#f28567','#c10d36','#58061f','#140816']
    shades.forEach((v,i)=>ruby.addColorStop(i/4,v))
    rect(ruby,0,0,w,h)
    c.save();c.translate(497,525)
    for(let i=0;i<120;i++){
      c.rotate(tau/120)
      path('M0 0 L-21 -765 9 -642Z',i%4?'#fff9d222':'#33001d70')
      path('M0 0 L12 -692 20 -753Z','#fff8dc40')
    }
    for(let j=0;j<48;j++){
      c.beginPath();c.arc(0,0,325+j*6.4,0,tau)
      c.lineWidth=j%12?1.8:8;c.strokeStyle=j%12?'#ffd69788':gold;c.stroke()
    }
    for(let j=0;j<90;j++){
      c.rotate(tau/90)
      path('M0 -470 L10 -516 0 -554 -10 -516Z',j%3?gold:navy,gold,2)
    }
    c.restore()
    for(let i=0;i<155;i++){
      const x=(Math.cos(i*45.1)+1)*512,y=(Math.sin(i*53.2)+1)*524
      c.save();c.translate(x,y)
      const r=i%11===0?2.5:.4
      c.scale(r,r);path('M0 -20 L2 -2 14 0 2 2 0 20 -2 2 -14 0 -2 -2Z',paper);c.restore()
    }
    for(let i=0;i<2;i++){
      c.save()
      if(i){c.translate(w,0);c.scale(-1,1)}
      path('M0 0H340L75 284V799L240 1140H0Z',ink,gold,11)
      path('M0 0H313L48 274V819L209 1140H0Z',navy,gold,3)
      path('M0 0H280L31 264V831L179 1140H0Z',red,gold,6)
      c.restore()
    }
    label('24',162,237,block(245),navy,0,navy,29)
    label('24',162,230,block(245),metal,0,gold,7)
    crest(862,144)
    c.save()
    const outline=portrait(c)
    c.lineJoin='round'
    for(const [width,color] of [[11,navy],[7,gold],[2,paper]]){
      c.lineWidth=width;c.strokeStyle=color;c.stroke(outline)
    }
    c.clip(outline);c.filter='contrast(1.1) saturate(1.27) brightness(1.16)'
    c.drawImage(photo,0,0);c.restore()
    const ribbon=gradient(0,935,0,h,['#56051b','#170b16','#080711','#480d1a'])
    path('M0 835 L244 999 H780 L1024 835 V1424 H0Z',ribbon,gold,11)
    path('M0 860 L239 1013 H785 L1024 860 V1424 H0Z',null,gold,3)
    for(let i=0;i<2;i++){
      c.save()
      if(i){c.translate(w,0);c.scale(-1,1)}
      for(let j=0;j<17;j++)path('M0 '+(885+j*23)+' L'+(255-j*8)+' '+(1042+j*15),null,'#c9915466',2)
      path('M0 899 L179 1019 0 978Z',red,gold,4)
      path('M0 1011 L144 1064 0 1056Z',gold)
      c.restore()
    }
    path('M164 1028 L261 945 H763 L860 1028 765 1066 H259Z',red,gold,8)
    label('ZACHARY',518,1034,face(76),paper,14)
    label('GROVES',502,1282,block(282),ink,4,navy,31)
    label('GROVES',502,1271,block(282),metal,4,gold,10)
    label('GROVES',502,1271,block(282),metal,4,navy,4)
    path('M0 1266 L202 1301 H822 L1024 1266 V1424 H0Z',red,gold,8)
    if(edition){
      label(champion?'HAT TRICK   /   GOLD':'BREAKAWAY   /   ICE',515,1372,face(44),gold,5)
      // Die-stamped stars sit clear of the player's portrait.
      for(let i=0;i<edition;i++){
        c.save();c.translate(85,432+i*94)
        path('M0 -42 L11 -13 41 -13 17 6 26 37 0 18 -26 37 -17 6 -41 -13 -11 -13Z',gold,navy,6)
        c.restore()
      }
    }else label('ALABAMA HOCKEY',515,1375,face(51),paper,6)
  }else{
    rect(paper,28,28,w-56,h-56)
    path('M22 22 H1002 V307 L512 352 22 307Z',red,gold,8)
    label('ALABAMA HOCKEY',415,124,face(39),paper,7)
    label('ZACHARY GROVES',417,240,block(110))
    label('24',889,218,block(140),gold)
    rect(navy,55,372,914,523)
    c.drawImage(photo,64,381,896,505)
    rect(red,55,926,914,8)
    for(const [x,k,v] of [[213,'HEIGHT','5′8″'],[512,'WEIGHT','160 LB'],[811,'SEASON','2026–27']]){
      label(k,x,1000,face(34),red,3)
      label(v,x,1090,block(87),navy)
    }
    for(const x of [363,662])rect('#b89c7c',x,966,3,133)
    rect(navy,55,1132,914,3)
    label('HOMETOWN',512,1194,face(35),red,5)
    label('WOODCLIFF LAKE, NJ',512,1289,block(95),navy)
    rect(red,25,1332,974,70)
    label('THE UNIVERSITY OF ALABAMA',512,1380,face(31),paper,4)
  }
  for(const [width,color] of [[40,gold],[15,navy],[5,gold]]){
    c.strokeStyle=color;c.lineWidth=width;c.strokeRect(6,6,w-12,h-12)
  }
}
export function card(redraw){
  const p=new T.Group()
  box(p,silver,0,0,0,4.39,6.1,.044,.021)
  p.userData.loading=true
  let edition=0,faceMap,ink
  p.userData.edition=n=>{
    if(n===edition)return
    edition=n
    if(!faceMap)return
    const c=faceMap.image.getContext('2d')
    c.save();print(c,1024,1424,images[0],true,n);c.restore()
    faceMap.needsUpdate=true;ink.value=n;redraw()
  }
  p.userData.collect=()=>{
    if(!faceMap||!edition)return
    const a=document.createElement('a')
    a.href=faceMap.image.toDataURL('image/png')
    a.download='Groves-24-'+(edition===3?'Hat-Trick-Gold':'Breakaway-Ice')+'.png'
    a.click()
  }
  const images=['bench','rush'].map(name=>{const img=new Image();img.src='./assets/orbit/'+name+'.webp';return img})
  Promise.all([document.fonts.load('italic 800 42px Card'),document.fonts.load('800 42px Archivo'),...images.map(img=>img.decode())]).then(()=>{
    const plate=surface(1024,1424,(c,w,h)=>{
      c.fillStyle='white';c.fillRect(0,0,w,h)
      c.save();const shape=portrait(c);c.fillStyle='black';c.fill(shape);c.restore()
      c.fillStyle='white';c.fill(new Path2D('M0 835 L244 999 H780 L1024 835 V1424 H0Z M164 1028 L261 945 H763 L860 1028 765 1066 H259Z'))
    })
    images.forEach((photo,i)=>{
      const map=surface(1024,1424,(c,w,h)=>print(c,w,h,photo,!i,i?0:edition))
      const m=new T.ShaderMaterial({uniforms:{art:{value:map},plate:{value:plate},front:{value:1-i},edition:{value:i?0:edition}},
        vertexShader:`varying vec2 v; varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader:`varying vec2 v;varying vec3 n;uniform sampler2D art,plate; uniform float front,edition;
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
        }`})
      if(!i){faceMap=map;ink=m.uniforms.edition}
      const face=mesh(p,roundedPlane(2.19,3.046,.024),m,0,0,i?-.026:.026)
      face.rotation.y=i?pi:0
    })
    p.userData.loading=false;redraw()
  }).catch(()=>{p.userData.failed=true;redraw()})
  return p
}
