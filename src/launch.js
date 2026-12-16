import {indexed} from './geometry.js'
import {bayApproach,orbitalEntry} from './flight-path.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Combine rigid parts sharing a finish. Moving pieces stay on separate pivots.
function bake(group){
  const bins=new Map()
  group.updateMatrixWorld(true)
  const local=group.matrixWorld.clone().invert()
  group.traverse(part=>{
    if(!part.isMesh)return
    const g=indexed(part.geometry)
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(local,part.matrixWorld))
    if(!bins.has(part.material))bins.set(part.material,[])
    bins.get(part.material).push(g)
  })
  group.clear()
  bins.forEach((geos,material)=>group.add(new T.Mesh(mergeGeometries(geos),material)))
}

// Small differences between rolled steel courses keep specular bands from
// looking like polished plastic, especially when the ship banks into the sun.
let grain
function brushed(material){
  if(!grain){
    const c=document.createElement('canvas')
    c.width=512;c.height=2048
    const ctx=c.getContext('2d')
    for(let y=0;y<c.height;y++){
      const l=160+Math.random()*18+Math.sin(y*.085)*10+Math.sin(.45*Math.floor(y/72))*19
      ctx.fillStyle='rgb('+l+','+l+','+l+')';ctx.fillRect(0,y,c.width,1)
    }
    for(let i=0;i<9200;i++){
      ctx.fillStyle=i%2?'#0000000f':'#ffffff19'
      ctx.fillRect(Math.random()*512,Math.random()*2048,Math.random()*45,1)
    }
    grain=new T.CanvasTexture(c)
    grain.anisotropy=4
  }
  material.roughnessMap=material.bumpMap=grain
  material.roughness=.39;material.bumpScale=.034
}

// The launch pad uses meters with the base at y = 0. Nominal dimensions
// from SpaceX's 124 m stack. External panel and fairing shapes are illustrative.
const tau=Math.PI*2
const metal=(color,metalness=.78,roughness=.31)=>new T.MeshStandardMaterial({color,metalness,roughness})
function part(p,geo,mat,x,y,z){
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m
}
// The long plume is a camera-facing ribbon anchored to the ship axis.
// Layered turbulence travels downstream, with a cooler fringe near ignition.
function plume(vacuum=false){
  const texels=new Uint8Array(128*128)
  for(let i=0;i<texels.length;i++)texels[i]=Math.random()*256
  const source=new T.DataTexture(texels,128,128,T.RedFormat)
  source.magFilter=source.minFilter=T.LinearFilter
  source.wrapS=source.wrapT=T.RepeatWrapping;source.needsUpdate=true
  const m=new T.ShaderMaterial({
    uniforms:{t:{value:0},field:{value:source},cold:{value:vacuum?1:0}},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
    vertexShader:`
      varying vec2 v;
      void main(){
        v=uv;
        vec4 center=modelViewMatrix*vec4(0.,position.y,0.,1.);
        center.xy+=normalize(vec2(modelViewMatrix[1].y,-modelViewMatrix[1].x))*position.x*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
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
      }`})
  const geometry=new T.PlaneGeometry(43,49)
  geometry.translate(0,-24.5,0)
  return new T.Mesh(geometry,m)
}

// Bake diffuse lighting and density into soft particles once at startup.
function vapour(){
  const c=document.createElement('canvas');c.width=c.height=256
  const ctx=c.getContext('2d')
  // Generate ridges at six scales, then light their gradients from below.
  ctx.fillStyle='#090909';ctx.fillRect(0,0,256,256)
  ctx.globalCompositeOperation='lighter'
  for(let n=4;n<=128;n*=2){
    const o=document.createElement('canvas')
    o.width=o.height=n
    const a=o.getContext('2d'),b=a.createImageData(n,n)
    for(let i=0;i<b.data.length;i+=4){
      const v=Math.random()*255
      b.data[i]=b.data[i+1]=b.data[i+2]=v;b.data[i+3]=255
    }
    a.putImageData(b,0,0)
    ctx.globalAlpha=.38*Math.pow(4/n,.61)
    ctx.drawImage(o,0,0,256,256)
  }
  const image=ctx.getImageData(0,0,256,256),src=image.data.slice()
  for(let y=1;y<255;y++)for(let x=1;x<255;x++){
    const i=4*(x+y*256)
    const l=src[i]/255
    const dx=src[i+4]-src[i-4],dy=src[i+1024]-src[i-1024]
    const dist=Math.hypot(x-128,y-128)/128
    const alpha=T.MathUtils.smoothstep(.33+.79*l-dist,.03,.5)
    const value=115+l*110+dx*1.34-dy*1.76+.21*(128-y)
    image.data[i]=value+4;image.data[i+1]=value;image.data[i+2]=value-3
    image.data[i+3]=alpha*255
  }
  ctx.putImageData(image,0,0)
  ctx.clearRect(0,0,256,1);ctx.clearRect(0,255,256,1)
  ctx.clearRect(0,0,1,256);ctx.clearRect(255,0,1,256)
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
  return texture
}
export function launchSite(){
  const exhibit=new T.Group(),ship=new T.Group(),pad=new T.Group()
  const steel=metal(0xc6d1dc,.81,.29),seam=metal(0x717783),coal=metal(0x14171e,.22,.84),foil=metal(0xf9faf6)
  const barrel=(parent,m,y,h,r,x=0,z=0,top=r,n=80)=>part(parent,new T.CylinderGeometry(top,r,h,n),m,x,y,z)
  const box=(parent,m,x,y,z,w,h,d)=>part(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
  const shipX=0
  ship.position.x=shipX
  exhibit.add(ship,pad)
  brushed(steel)
  barrel(ship,steel,36.5,71,4.5)
  for(let y=2;y<71;y+=1.82)barrel(ship,seam,y,.052,4.521)
  for(let i=0;i<36;i++){
    const a=tau*i/36
    const r=i%9===0?.29:.058
    barrel(ship,i%9===0?foil:seam,12,21,r,4.5*Math.cos(a),4.5*Math.sin(a),r,8)
  }
  barrel(ship,coal,1.12,1.1,4.47)
  for(let i=0;i<20;i++){
    const a=i*tau/20
    barrel(ship,seam,.46,.92,.53,3.77*Math.cos(a),3.77*Math.sin(a),.32,12)
  }
  for(const side of [-1,1]){
    box(ship,seam,4.48*side,40,.2,.32,50,.95)
    for(const z of [-2.85,2.85]){
      const fin=new T.Group()
      ship.add(fin);fin.position.set(side*3.47,67.25,z)
      fin.rotation.y=-side*Math.sign(z)*.75
      for(let k=0;k<=7;k++)box(fin,coal,side*(.34+k*.46),0,0,.12,3.5,1.13)
      for(let k=0;k<8;k++)box(fin,coal,side*1.96,k*.48-1.68,0,3.48,.12,1.13)
      box(fin,seam,.16*side,0,0,.34,4,1.32)
    }
  }
  barrel(ship,coal,70.6,2.75,4.506)
  for(let k=0;k<36;k++){
    const a=tau*k/36
    box(ship,steel,4.48*Math.cos(a),70.6,4.48*Math.sin(a),.21,2.75,.21)
  }
  for(const y of [69.25,71.9,72.12])barrel(ship,foil,y,.21,4.535)
  const upper=spacecraft()
  exhibit.userData.upper=upper
  upper.position.y=98
  // Service tower and launch mount
  for(const x of [-14,-8])for(const z of [-4,2]){
    box(pad,seam,x,60,z,.72,120,.72)
    for(let i=0;i<15;i++){
      if(z===2)box(pad,steel,x,4+i*8,-1,.28,10,.32).rotation.x=.648*(i%2?1:-1)
      if(x===-8)box(pad,steel,-11,4+i*8,z,.35,10,.32).rotation.z=.648*(i%2?1:-1)
      if(z===2)box(pad,seam,x,8*i,-1,.49,.52,6)
      if(x===-8)box(pad,seam,-11,8*i,z,6,.52,.52)
    }
  }
  const amber=new T.MeshBasicMaterial({color:0xffbf6b})
  const white=new T.MeshBasicMaterial({color:0xfff6ec})
  for(let j=0;j<16;j++){
    const y=j*8
    for(const x of [-14,-8])box(pad,seam,x,y+.78,-1,.13,.16,6)
    box(pad,seam,-11,y+.78,2,6,.16,.13)
    box(pad,j%3===0?white:amber,-12,y+.54,2.22,1,.24,.28)
    box(pad,coal,-11,y-.38,-1,6.3,.13,6.3)
    for(let k=0;k<3;k++)box(pad,seam,-13+2*k,y+.43,2,.08,1,.08)
  }
  for(let k=0;k<6;k++)barrel(pad,k%2===0?steel:coal,60,120,.19,-13.29+k*.65,1,undefined,8)
  barrel(pad,seam,125,10,.15,-13,0,.048,10)
  barrel(pad,white,130,.43,.17,-13,0)
  box(pad,coal,-11,60,-1,2.1,120,2.1)
  box(pad,steel,-11,120,-1,7.8,2.5,7.8)
  // The service gantries peel away independently of the rigid tower.
  const rail=new T.Group()
  pad.add(rail)
  for(const y of [51,54,90]){
    box(rail,seam,-6,y,-1,8,1.1,6)
    for(const z of [-6,5])box(rail,coal,-4,y,z,14,1.07,1.5)
  }
  for(const y of [121,80,40])barrel(pad,new T.MeshBasicMaterial({color:0xff5533}),y,.74,.31,-14,2)
  for(let k=0;k<6;k++){
    const a=k*tau/6
    barrel(pad,seam,3,6,1.06,6*Math.cos(a),6*Math.sin(a))
  }
  barrel(pad,coal,6,2,7.2)
  barrel(pad,steel,7,.48,7.17)
  ship.position.y=7.3
  ship.rotation.y=-.53
  for(let i=0;i<4;i++){
    const x=15+i*6.2
    barrel(pad,steel,6,12,2.6,x,-12)
    part(pad,new T.SphereGeometry(2.6,36,12),foil,x,12,-12).scale.y=.55
    barrel(pad,coal,13.45,.56,.36,x,-12)
    barrel(pad,seam,7,14,.1,x,-9.32,.1,8)
    box(pad,steel,x*.5,.67+i*.24,-7,x,.2,.24)
    barrel(pad,seam,6.5,12,.2,x,-8)
    box(pad,seam,x,12,-10,1,.28,4)
    box(pad,amber,x,11.94,-9.22,1,.16,.23)
    for(const y of [2,8,11.8])barrel(pad,seam,y,.21,2.62,x,-12)
  }
  // Service decks, perimeter lighting, access stairs and suspended pipework.
  for(let i=0;i<16;i++){
    const y=i*7.65
    for(const z of [2.4,-4.4]){
      box(pad,seam,-11,y,z,8.7,.24,1.56)
      box(pad,foil,-11,y+.95,z+.72,8.65,.086,.075)
      for(let j=0;j<5;j++)box(pad,seam,-15+j*2,y+.5,z+.72,.08,1,.08)
    }
    for(const x of [-15,-14.4])box(pad,steel,x,y+3.82,-1,.14,9.93,.31).rotation.x=(i%2?1:-1)*.69
    for(let k=0;k<12;k++){
      box(pad,seam,-14.75,y+.63*k,(i%2?1:-1)*(k*.515-3.1)-1,.76,.13,.49)
    }
  }
  for(const y of [51,54,90]){
    for(const z of [-6,5]){
      box(rail,steel,-4,y+1,z,14,.22,1.45)
      for(let j=0;j<9;j++)box(rail,steel,-10+j*1.54,y+.68,z+.67,.15,1.66,.13).rotation.z=(j%2?1:-1)*.94
      box(rail,amber,2.78,y+.87,z,.35,.35,1.59)
    }
  }
  for(let j=0;j<40;j++){
    const a=tau*j/40
    const x=7.28*Math.sin(a),z=7.28*Math.cos(a)
    barrel(pad,steel,6.25,2.78,.078,x,z,.078,7)
    box(pad,j%3?seam:white,x,5.7,z,.8,.24,.38).rotation.y=a
  }
  for(const y of [7.58,6.77]){
    part(pad,new T.TorusGeometry(7.28,.065,6,64),foil,0,y,0).rotation.x=Math.PI/2
  }
  for(let i=0;i<6;i++){
    const a=i*tau/6
    const girder=box(pad,seam,6*Math.sin(a),2.3,6*Math.cos(a),.5,5.89,1.02)
    girder.rotation.set(0,a,-.77,'YXZ')
  }
  rail.removeFromParent()
  bake(rail);bake(ship);bake(pad)
  pad.add(rail)
  const stack=new T.Group(),booster=new T.Group()
  exhibit.add(stack)
  stack.add(booster,upper)
  booster.add(ship)
  ship.position.y=-36
  upper.rotation.y=-.53
  const flame=plume()
  ship.add(flame)
  const map=vapour()
  const smoke=Array.from({length:88},(_,i)=>{
    const o=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,rotation:i*.51}))
    pad.add(o);return o
  })
  const c=document.createElement('canvas');c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fff1d8');g.addColorStop(.28,'#ff9334af');g.addColorStop(1,'#ff5d2100')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  const spark=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthWrite:false,blending:T.AdditiveBlending}))
  ship.add(spark);spark.position.y=-6
  const flare=new T.PointLight(0xff8b39,0,72);flare.position.set(shipX,6,4);pad.add(flare)
  const whiteHot=new T.Color(0xffd59c),fire=new T.Color(0xff6923),ash=new T.Color(0xbeb8bb)
  const smooth=T.MathUtils.smoothstep
  const gas=plume(true)
  upper.add(gas)
  gas.position.y=-27.25
  const igniter=spark.clone()
  igniter.material=spark.material.clone()
  upper.add(igniter)
  igniter.position.y=-28.34
  const vent=new T.PointLight(0x81cdff,0,42)
  upper.add(vent);vent.position.y=-28
  // One set of light halos, anchored to the tower's work decks.
  const star=new T.SpriteMaterial({map:spark.material.map,depthWrite:false,opacity:.71,blending:T.AdditiveBlending})
  for(const [x,y,z] of [[-13,130,0],[-14,120,3],[-14,80,3],[-14,40,3],[-8,112,3],[-8,64,3],[-8,16,3],[15,12,-9],[34,12,-9]]){
    const glint=new T.Sprite(star);glint.position.set(x,y,z)
    glint.scale.setScalar(y===130?5:3.2);pad.add(glint)
  }
  // Frost fragments scatter in the wake. They stay in the moving launch
  // frame, so the two stages quickly climb away from the separation cloud.
  const fragments=new T.BufferGeometry()
  const pos=[],motion=[]
  for(let i=0;i<188;i++){
    const a=i*2.39996,s=.15+Math.random()*.85
    pos.push(4.5*Math.cos(a),0,4.5*Math.sin(a))
    motion.push(Math.cos(a)*s,-Math.random(),Math.sin(a)*s)
  }
  fragments.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  fragments.setAttribute('velocity',new T.Float32BufferAttribute(motion,3))
  const fragmentsMaterial=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{age:{value:0},heat:{value:0}},
    vertexShader:`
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
      }`,
    fragmentShader:`
      uniform float age,heat;
      varying float power;
      void main(){
        float shape=1.-smoothstep(.1,.51,length(gl_PointCoord-.5));
        vec3 color=mix(vec3(.64,.86,1.),vec3(1.,.71,.33),heat);
        gl_FragColor=vec4(color,shape*power*(1.-smoothstep(.35,1.22,age)));
      }`
  })
  const ice=new T.Points(fragments,fragmentsMaterial)
  ice.frustumCulled=false;stack.add(ice)
  const vapor=Array.from({length:28},(_,i)=>{
    const p=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,rotation:i*.78,color:0xc1dcff}))
    stack.add(p)
    return p
  })
  // This is a condensed visual sequence. The camera shares the same
  // moving frame as the stack, including its pitch and the separation.
  const point=new T.Vector3()
  let progress=-1
  exhibit.userData.lift=f=>{progress=f}
  exhibit.userData.target=(height)=>point.set(0,height,0).applyQuaternion(stack.quaternion).add(stack.position)
  exhibit.userData.animate=t=>{
    const sec=Math.max(0,progress)
    const flight=Math.max(0,sec-.35)
    const rise=16*flight*flight
    const tilt=.17*smooth(sec,2.65,5.2)+.68*smooth(sec,4.9,8.6)+.48*smooth(sec,8.05,bayApproach)
    const split=Math.max(0,sec-7.57)
    const arc=rise*.37*smooth(sec,3.2,8)
    stack.position.set(arc,7.3+rise,0)
    stack.rotation.z=-tilt
    pad.visible=sec<orbitalEntry
    // Keep the separated booster falling in world space while the upper
    // stage pitches over. Let it leave the frame before hiding its meshes.
    const drop=17*Math.max(0,split-.42)**2
    booster.position.set(-6*split*split+drop*Math.sin(tilt),
      36-28*split*split-5*split-drop*Math.cos(tilt),-5*split*split)
    booster.rotation.z=1.81*smooth(split,0,2.73)
    booster.visible=sec<bayApproach
    upper.rotation.y=-.53+.67*smooth(sec,3.6,7.3)-.8*smooth(sec,7.8,bayApproach)
    rail.position.x=-6.9*smooth(sec,0,1.14)
    const burn=progress<0?0:(.26+.74*smooth(sec,0,.53))*(1-smooth(sec,7.12,7.54))
    flame.visible=spark.visible=burn>0
    flame.material.uniforms.t.value=t
    flame.scale.set(1+.43*smooth(sec,3.2,6.8),burn*(1+.86*smooth(sec,1.4,5.5))*(.96+.04*Math.sin(t*68)),1)
    spark.scale.setScalar(49+6*Math.sin(t*39));spark.material.opacity=burn*(.88-.47*smooth(sec,1.1,3.25))
    flare.intensity=burn*25400*(1-smooth(sec,1.5,3.03))*(.895+.105*Math.sin(t*35))
    ice.visible=(sec>.46&&sec<1.68)||(sec>7.56&&sec<8.78)
    ice.position.y=sec<7?2:72
    fragmentsMaterial.uniforms.age.value=sec<7?sec-.46:sec-7.56
    fragmentsMaterial.uniforms.heat.value=sec<7?1:0
    const second=smooth(sec,7.56,7.98)*(1-smooth(sec,bayApproach-.12,bayApproach+.74))
    gas.visible=igniter.visible=second>0
    gas.material.uniforms.t.value=t
    gas.scale.set(.7,second*(1.16+.038*Math.sin(t*56)),1)
    vent.intensity=second*(1560-1180*smooth(sec,7.87,8.57))
    igniter.scale.setScalar(32+30*Math.exp(-Math.abs(sec-7.96)*4))
    igniter.material.opacity=second*.5
    vapor.forEach((o,i)=>{
      // Continuous wisps stream from the frost-covered stack before release.
      const a=i*2.4
      const age=(t*.38+i/28)%1
      const veil=smooth(sec,3.28,3.94)*(1-smooth(sec,4.12,4.7))
      const part=smooth(sec,7.56,7.74)*(1-smooth(sec,7.78,8.45))
      const fog=sec<2?1-smooth(sec,.35,1.88):Math.max(veil,part)
      o.visible=fog>0
      if(!o.visible)return
      if(sec>7){
        const radius=4.61+split*(11+i%14)
        o.position.set(radius*Math.cos(a),72-split*(6+i%12),radius*Math.sin(a))
        o.scale.setScalar(1.8+split*12)
        o.material.opacity=.57*part
      }else if(sec<2){
        o.position.set(4.38+age*9,(i%2?89:53)-age*9+Math.sin(a),2.1+age*Math.cos(a)*2)
        o.scale.setScalar(2+age*11)
        o.material.opacity=.22*fog*Math.sin(age*Math.PI)
      }else{
        o.position.set(Math.cos(a)*(4+age*9),105-age*25,Math.sin(a)*(4+age*9))
        o.scale.setScalar(3+age*12)
        o.material.opacity=.57*fog*Math.sin(age*Math.PI)
      }
    })
    if(pad.visible)smoke.forEach((o,i)=>{
      const age=sec-(i%23)*.059
      o.visible=age>0&&sec<4.52
      if(!o.visible)return
      const a=i*2.4,amt=Math.sqrt(age)
      const radius=amt*(17+i%49)
      const front=Math.sin(a)>0
      const width=amt*(18+i%23)+2
      // Steam is deflected laterally to leave a window into the ignition.
      const x=front?(i%2?1:-1)*(width*.43+3+radius*.52):Math.cos(a)*radius
      o.position.set(x,amt*(2+i%12)+age*age,Math.sin(a)*radius*(front?.39:.94))
      o.scale.setScalar(width)
      const heat=(1-smooth(radius,3,72))*(1-smooth(sec,1.35,2.58))
      o.material.color.copy(ash).lerp(fire,.91*heat).lerp(whiteHot,smooth(heat,.68,1))
      o.material.rotation=i*.51+age*(i%2?-.59:.52)
      o.material.opacity=(front?.71:.94)*(1-smooth(sec,2.96,4.52))
    })
  }
  return exhibit
}

function spacecraft(){
  const ship=new T.Group(),vehicle=new T.Group();vehicle.add(ship);ship.position.y=-98
  const steel=metal(0xc3c8d1,.86,.245),seam=metal(0x7c838d,.65,.28),coal=metal(0x202329,.24,.68),foil=metal(0xfdf5ec,.9,.22)
  const barrel=(parent,m,y,h,r,x=0,z=0,top=r,n=80)=>part(parent,new T.CylinderGeometry(top,r,h,n),m,x,y,z)
  const box=(parent,m,x,y,z,w,h,d)=>part(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
  const c=document.createElement('canvas');c.width=768;c.height=1536
  const ctx=c.getContext('2d')
  ctx.fillStyle='#414349';ctx.fillRect(0,0,768,1536)
  for(let j=0;j<102;j++){
    for(let i=-1;i<44;i++){
      ctx.beginPath()
      for(let k=0;k<6;k++)ctx.lineTo((i+j%2*.5)*17.32+9.6*Math.sin(k*Math.PI/3),j*15+9.6*Math.cos(k*Math.PI/3))
      const n=Math.floor(17+Math.random()*18)
      ctx.fillStyle='rgb('+n+','+(n+2)+','+(n+5)+')';ctx.fill()
    }
  }
  const tiles=new T.CanvasTexture(c)
  tiles.wrapT=T.RepeatWrapping;tiles.repeat.y=2;tiles.anisotropy=6
  coal.map=tiles;coal.color.setHex(0x646975);coal.bumpMap=tiles;coal.bumpScale=.07
  brushed(steel)
  const profile=[new T.Vector2(4.5,72),new T.Vector2(4.5,104)]
  for(let i=1;i<=32;i++)profile.push(new T.Vector2(4.5*Math.pow(1-(i/32)**2,.72),104+20*i/32))
  const split=.28-Math.PI/2
  for(const m of [steel,coal]){
    const skin=new T.LatheGeometry(profile,88,split+(m===steel?0:Math.PI),Math.PI)
    const {position,uv}=skin.attributes
    for(let i=0;i<uv.count;i++)uv.setY(i,(position.getY(i)-72)/52)
    part(ship,skin,m,0,0,0)
  }
  const flap=metal(0x667381,.55,.48)
  const edge=metal(0x34373c,.48,.54)

  for(let y=73;y<104;y+=1.82)
    part(ship,new T.CylinderGeometry(4.514,4.514,.048,48,1,true,split,Math.PI),seam,0,y,0)
  for(const side of [-1,1]){
    for(const high of [true,false]){
      const points=high?[[3.4,106],[7.23,105.5],[6.6,110.4],[2.8,116.1]]:[[4.12,72.4],[8.67,72.4],[8.41,80],[4.12,86.1]]
      const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x*side,y)))
      const fin=part(ship,new T.ExtrudeGeometry(shape,{depth:.47,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),flap,0,0,-.2)
      fin.rotation.y=.28
      const attr=fin.geometry.attributes
      for(let j=0;j<attr.uv.count;j++)attr.uv.setXY(j,attr.position.getX(j)/14,attr.position.getY(j)/52)
      const trim=new T.Group()
      trim.rotation.y=.28;ship.add(trim)
      for(const sign of [1,-1]){
        const skin=part(trim,new T.ShapeGeometry(shape),sign===1?flap:coal,0,0,sign===1?.36:-.29)
        const uv=skin.geometry.attributes.uv
        for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)/14,uv.getY(j)/52)
      }
      for(let k=0;k<4;k++){
        const [x,y]=points[k],[u,v]=points[(k+1)%4]
        box(trim,edge,side*(x+u)/2,(y+v)/2,.04,Math.hypot(x-u,y-v)+.07,.18,.81).rotation.z=Math.atan2(v-y,side*(u-x))
      }
      for(let j=0;j<(high?5:8);j++){
        const y=(high?106.3:73)+j*1.32
        const x=high?3.92:4.42
        const w=high?Math.min(2.7,(115-y)*.58):Math.min(3.96,(86-y)*.68)
        box(trim,seam,side*(x+w/2),y,.378,w,.044,.039)
        box(trim,foil,side*(x+.16),y,.39,.24,.11,.05)
      }
      barrel(ship,seam,high?110:79,high?8:13,.33,side*(high?3.8:4.3),-side*1.13)
    }
  }
  for(let k=0;k<4;k++){
    const a=k*Math.PI/2+.28
    for(const y of [74.48,95.88]){
      const x=4.495*Math.sin(a),z=4.495*Math.cos(a)
      box(ship,seam,x,y,z,.88,.54,.11).rotation.y=a
      for(const d of [-.20,.20]){
        const hole=barrel(ship,edge,y,.16,.14,x+d*Math.cos(a),z-d*Math.sin(a),.14,12)
        hole.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(a),0,Math.cos(a)))
      }
    }
  }

  for(let j=0;j<5;j++){
    const yy=105+j*2.25,rr=4.5*Math.pow(1-((yy-104)/20)**2,.72)
    part(ship,new T.CylinderGeometry(rr+.005,rr+.005,.035,64,1,true,split,Math.PI),seam,0,yy,0)
  }
  for(let i=0;i<4;i++){
    const phi=split+.23+i*.63
    for(const y of [74,87,95,101]){
      const port=barrel(ship,seam,y,.13,.31,4.48*Math.sin(phi),4.48*Math.cos(phi),.32,20)
      port.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(phi),0,Math.cos(phi)))
    }
  }
  for(const s of [-1,1]){
    const duct=box(ship,seam,0,89,0,.28,32,.17)
    const a=s>0?1.69:-1.13
    duct.position.x=Math.sin(a)*4.52;duct.position.z=Math.cos(a)*4.52;duct.rotation.y=a
    for(let i=0;i<18;i++){
      const clamp=box(ship,foil,4.56*Math.sin(a),74+i*1.73,4.56*Math.cos(a),.38,.116,.27);clamp.rotation.y=a
    }
  }
  barrel(ship,coal,73,.1,4.47)
  for(let j=0;j<3;j++){
    const a=j*tau/3
    for(const [r,d,phi] of [[1.33,2.88,a],[.72,1.06,a+Math.PI/3]]){
      const x=Math.cos(phi)*d,z=Math.sin(phi)*d
      const nozzle=part(ship,new T.CylinderGeometry(r*.45,r,2.9,36,4,true),seam,x,72.18,z)
      nozzle.material.side=T.DoubleSide
      for(let k=0;k<9;k++)barrel(ship,steel,70.79+k*.26,.063,r*(1-.049*k),x,z)
      barrel(ship,coal,70.752,.03,r*.947,x,z)
    }
  }
  bake(ship)
  vehicle.userData.hull=ship
  return vehicle
}
