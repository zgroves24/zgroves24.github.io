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
function panelTexture(){
  return surface(768,1024,(c,w,h)=>{
    c.fillStyle='#b79a6c';c.fillRect(0,0,w,h)
    for(let i=0;i<6;i++)for(let j=0;j<12;j++){
      const x=i*128,y=j*h/12,f=h/12
      c.fillStyle=['#112445','#0b1a36','#0f203e','#101d38'][(i*j+i+j)%4]
      c.beginPath();c.roundRect(x+1,y+1,126,f-2,7);c.fill()
      c.fillStyle='#708cc044'
      for(let k=1;k<32;k++)c.fillRect(x+4*k,y+3,.9,f-6)
      c.fillStyle='#d2ae8466';c.fillRect(x,y+f/2,128,1.3)
    }
  })
}
function foil(w,h,d){
  const g=new T.BoxGeometry(w,h,d,60,48,39)
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
    const crinkle=1+.025*Math.sin(x*37+y*19-z*9)*Math.sin(y*26+z*13)+.017*Math.cos(12*x-17*y+14*z)
    pos.setXYZ(i,x*crinkle,y*crinkle,z*crinkle)
  }
  g.computeVertexNormals()
  return g
}
export function satellite(){
  const p=new T.Group()
  const cells=metal(0xb2c0ff,.43,.63,{map:panelTexture()})
  const blanket=metal(0xe38c2e,.19,.95)
  box(p,black,0,0,0,2.64,2.26,2.14)
  mesh(p,foil(2.57,2.21,2.18),blanket)
  for(const s of [-1,1]){
    box(p,alloy,s*1.29,0,0,.12,2.26,2.2)
    box(p,silver,s*1.36,0,.13,.06,1.76,1.7)
    for(let k=-3;k<=3;k++)box(p,black,s*1.4,k*.19,.17,.04,.11,1.3)
    for(const j of [-1,1]){
      for(const z of [-1.1,1.1]){
        box(p,silver,0,j*1.13,z,2.71,.054,.046)
        box(p,gold,s*1.33,0,z,.05,2.25,.05)
        box(p,alloy,s*1.31,j*1.11,z,.17,.14,.14)
      }
      box(p,silver,s*1.31,j*1.13,0,.08,.07,2.28)
      box(p,alloy,s*.84,j*1.22,0,.81,.16,1.94)
      box(p,silver,s*.84,j*1.315,0,.74,.04,1.86)
      for(let k=-4;k<=4;k++)box(p,black,s*.84,j*1.35,k*.18,.6,.04,.09)
      for(let k=-4;k<=4;k++)cyl(p,silver,k*.3,j*1.13,1.14,.028,.04,8)
      rod(p,silver,[s*1.82,0,0],[s*2.28,j*.73,0],.031)
      rod(p,gold,[s*1.8,0,0],[s*2.29,j*.82,.09],.015)
      box(p,gold,s*1.12,j*.55,1.17,.09,.91,.04)
      for(let k=0;k<4;k++)cyl(p,alloy,s*1.12,j*(.21+k*.2),1.2,.029,.06,8)
    }
    for(const [x,r,len,m] of [[1.55,.26,.32,black],[1.68,.19,.13,gold],[1.86,.105,.47,silver],[2.05,.14,.1,alloy]]){
      rod(p,m,[s*(x-len/2),0,0],[s*(x+len/2),0,0],r,24)
    }
    const wing=new T.Group();p.add(wing);wing.rotation.x=.24
    for(let n=0;n<4;n++){
      const x=s*(2.87+1.205*n)
      box(wing,alloy,x,0,0,1.19,1.6,.038)
      for(const j of [-1,1]){
        box(wing,cells,x,0,j*.023,1.167,1.57,.006)
        box(wing,gold,x+j*.59,0,0,.016,1.6,.052)
        box(wing,silver,x,j*.797,0,1.18,.012,.05)
        for(const h of [-.6,0,.6])box(wing,gold,x+j*.58,h,.036,.08,.076,.04)
      }
    }
  }
  box(p,alloy,0,0,-1.13,2.35,1.96,.14)
  mesh(p,foil(1.72,.64,.88),blanket,0,-1.42,-.19)
  box(p,silver,0,-1.74,-.19,1.74,.065,.92)
  for(const x of [-.9,.9]){
    rod(p,silver,[x,1.29,-.74],[x,1.81,-.74],.037)
    rod(p,alloy,[x,1.75,-.74],[x,1.93,-.74],.112,16)
    cyl(p,black,x,-.77,1.2,.29,.27);cyl(p,silver,x,-.77,1.36,.235,.09)
    cyl(p,black,x,-.77,1.42,.18,.06);cyl(p,alloy,x,-.77,1.46,.083,.08)
  }
  cyl(p,black,.28,.32,1.24,.6,.35)
  cyl(p,alloy,.28,.32,1.46,.30,.29)
  const dish=new T.Group();p.add(dish);dish.position.set(.38,.38,1.74)
  dish.rotation.set(-.02,.36,0)
  const radius=1.18, profile=[]
  for(let i=0;i<=36;i++)profile.push(new T.Vector2(radius*i/36,.39*(i/36)**2))
  const ceramic=metal(0xbeb8ad,.48,.41,{side:T.DoubleSide})
  mesh(dish,new T.LatheGeometry(profile,96),ceramic).rotation.x=pi/2
  mesh(dish,new T.TorusGeometry(radius,.017,8,96),silver,0,0,.39)
  for(let n=0;n<16;n++){
    const a=n*pi/8,x=Math.cos(a),y=Math.sin(a)
    const pts=profile.map(({x:r,y:z})=>new T.Vector3(r*x,r*y,z+.004))
    mesh(dish,new T.TubeGeometry(new T.CatmullRomCurve3(pts),17,.004,4),alloy)

    if(n%4===0){
      const b=[x*.9,y*.9,.225]
      cyl(dish,alloy,...b,.048,.05)
      rod(dish,silver,b,[0,0,1.07],.018)
      rod(dish,gold,[x*.68,y*.68,.13],[0,0,1],.009)
    }
  }
  for(const [z,r,h,m] of [[.03,.17,.07,alloy],[1,.067,.26,gold],[1.15,.116,.16,black],[1.24,.121,.052,silver],[1.28,.076,.04,black]])cyl(dish,m,0,0,z,r,h)
  return batch(p)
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
  blenderModel(p,'aluminum',redraw)
  const maps=['today','course','what-if'].map(name=>{
    const t=new T.TextureLoader().load('./assets/orbit/'+name+'.webp',redraw)
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
  })
  const screen=new T.MeshBasicMaterial({map:maps[0]})
  mesh(p,roundedPlane(1.3314,2.8946,.467),screen,0,0,.1759)
  mesh(p,roundedPlane(.3132,.1214,.1213),new T.MeshBasicMaterial({color:0x020203}),0,2.6806,.179)
  cyl(p,metal(0x0d1124,.17,.45),.198,2.6806,.181,.056,.002)
  p.userData.screen=i=>{screen.map=maps[i]}
  return p
}
export function processor(){
  const p=new T.Group()
  const pcb=surface(1024,1024,(c,w,h)=>{
    c.fillStyle='#09141f';c.fillRect(0,0,w,h);c.translate(w/2,h/2)
    for(let side=0;side<4;side++){
      c.rotate(pi/2)
      for(let i=-22;i<22;i++){
        const x=20*i,dy=(i+22)%5*24
        c.strokeStyle=i%6?'#57809c':'#ff924b';c.lineWidth=3.5
        c.beginPath();c.moveTo(x,490);c.lineTo(x,430-dy);c.lineTo(.68*x,430-dy-Math.abs(.32*x));c.lineTo(.68*x,195);c.stroke()
        c.fillStyle='#efc595';c.beginPath();c.arc(x,490,5,0,tau);c.fill()
      }
    }
  })
  box(p,metal(0xffffff,.43,.46,{map:pcb}),0,0,0,4.5,4.5,.18,.055)
  box(p,black,0,0,.26,3,3,.47,.09)
  const rim=box(p,alloy,0,0,.53,2.92,2.92,.145,.063);rim.userData.keep=true
  const mark=surface(768,768,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#ffffff');grad.addColorStop(.45,'#b7c3cb');grad.addColorStop(1,'#686e78')
    c.fillStyle=grad;c.fillRect(0,0,w,h)
    c.fillStyle='#141926';c.font='italic 900 270px Arial';c.fillText('ZG',160,470)
    c.font='32px monospace';c.fillText('GROVES    /    CE',190,566)
    c.fillRect(54,62,78,16);c.fillRect(54,62,16,78)
  })
  const lid=box(p,metal(0xffffff,.38,.6,{map:mark}),0,0,.62,2.63,2.63,.14,.045)
  const die=box(p,metal(0x4687bc,.18,.75,{map:pcb}),0,0,.50,2.28,2.28,.044)
  p.userData.open=f=>{rim.position.z=.53+f;lid.position.z=.62+2.1*f;die.position.z=.5+f*.45}
  for(let i=0;i<4;i++){
    const edge=new T.Group();edge.rotation.z=i*pi/2;p.add(edge)
    for(let j=-19;j<=19;j++){
      box(edge,gold,j*.11,2.18,0,.06,.42,.08)
      if(Math.abs(j)<15)box(edge,gold,j*.098,1.58,.24,.048,.29,.09)
      if(j%4===0){
        box(edge,alloy,j*.11,1.93,.16,.28,.16,.16)
        box(edge,black,j*.11,1.93,.18,.19,.17,.16)
      }
    }
    cyl(edge,light,1.72,1.72,.134,.064,.06)
  }
  return batch(p)
}

export function campus(redraw){
  const p=new T.Group()
  blenderModel(p,'chimes',redraw)
  return p
}
// Both faces use real 2026 game photos, printed beneath a metallic edge.
export function card(redraw){
  const p=new T.Group()
  box(p,silver,0,0,0,4.39,6.10,.084,.041)
  p.userData.loading=2
  for(const side of [1,-1]){
    const img=new Image()
    img.onload=()=>{
      const map=surface(1024,1424,(c,w,h)=>{
        c.fillStyle='#efebe0';c.fillRect(0,0,w,h)
        const scale=Math.max(976/img.width,1376/img.height)
        const left=(w-img.width*scale)/2+(side===1?.051:.062)*img.width*scale
        c.save();c.beginPath();c.rect(24,24,976,1376);c.clip()
        c.drawImage(img,left,24,img.width*scale,img.height*scale)
        const fade=c.createLinearGradient(0,740,0,h)
        fade.addColorStop(0,'#0c030500');fade.addColorStop(.72,'#1b090eea');fade.addColorStop(1,'#140409')
        c.fillStyle=fade;c.fillRect(0,0,w,h)
        c.fillStyle='#911936';c.fillRect(60,24,151,183)
        c.fillStyle='#fff4df';c.font='italic 900 103px Arial';c.fillText('24',73,160)
        c.font='bold 31px monospace';c.fillText('ALABAMA   /   2026–27',70,1115)
        c.font='italic 900 146px Arial';c.fillText('GROVES',58,1262)
        c.fillStyle='#d3ac79';c.fillRect(66,1303,887,4)
        c.font='bold 34px monospace';c.fillStyle='#fff4df';c.fillText('ZACHARY GROVES',68,1360);c.textAlign='right';c.fillText('CAPTAIN',952,1360)
        c.restore()
      })
      const face=mesh(p,roundedPlane(2.176,3.032,.04),new T.MeshBasicMaterial({map}),0,0,side*.044)
      face.rotation.y=side===1?0:pi;p.userData.loading--;redraw()
    }
    img.src='./assets/orbit/'+(side===1?'bench':'shot')+'.webp'
  }
  return p
}

// Land mask from Natural Earth. Longitude follows Three's sphere UV seam.
export function atlas(redraw){
  const group=new T.Group(), planet=new T.Group()
  group.add(planet)
  const rad=pi/180,R=3.01
  const land=new T.TextureLoader().load('./assets/orbit/land.webp',redraw)
  const vertexShader=`
    varying vec2 tex;
    varying vec3 n;
    varying vec3 eye;
    void main(){
      tex=uv;
      vec4 p=modelViewMatrix*vec4(position,1.);
      eye=-p.xyz;
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*p;
    }`
  const globe=new T.ShaderMaterial({uniforms:{mask:{value:land}},vertexShader,fragmentShader:`
    uniform sampler2D mask;
    varying vec2 tex;
    varying vec3 n;
    varying vec3 eye;
    void main(){
      vec3 N=normalize(n);
      float rim=1.-max(0.,dot(N,normalize(eye)));
      float L=max(.0,dot(N,normalize(vec3(.6,.72,.55))));
      float coast=texture2D(mask,tex).r;
      vec2 dotUV=fract(tex*vec2(540.,270.))-.5;
      float ink=mix(1.-smoothstep(.24,.46,length(dotUV)),.385,smoothstep(.32,.82,fwidth(tex.y)*270.));
      vec2 grid=abs(fract(tex*vec2(36.,18.)+.5)-.5);
      float lines=1.-smoothstep(.001,.024,min(grid.x,grid.y));
      vec3 sea=vec3(.012,.036,.076)+vec3(.015,.066,.124)*L+lines*.048;
      vec3 ground=vec3(.045,.119,.211)+(.28+.72*L)*vec3(.30,.47,.61)*(.38+ink*.79);
      vec3 col=mix(sea,ground,coast);
      col+=vec3(.13,.37,.62)*pow(rim,2.6)+vec3(.8,.85,1.)*pow(rim,13.);
      gl_FragColor=vec4(col,1.);
    }`})
  mesh(planet,new T.SphereGeometry(R,144,96),globe)
  const stops=[[41,-74.06],[33.21,-87.54],[41.05,-73.54],[47.67,-122.12]]
  const places=stops.map(([lat,lon])=>new T.Vector3().setFromSphericalCoords(R+.02,(90-lat)*rad,(90+lon)*rad))
  const warm=new T.MeshBasicMaterial({color:0xff8829})
  const ivory=new T.MeshBasicMaterial({color:0xfff2c5})
  const markers=places.map(v=>mesh(planet,new T.SphereGeometry(.033,16,12),ivory,...v.toArray()))
  const arcs=places.slice(1).map((v,i)=>{
    const a=places[i],d=a.distanceTo(v)
    const path=new T.CatmullRomCurve3(Array.from({length:33},(_,j)=>{
      const t=j/32
      return a.clone().lerp(v,t).setLength(R+.022+(.2+.18*d)*Math.sin(pi*t))
    }))
    const line=mesh(planet,new T.TubeGeometry(path,64,.013,8,false),warm)
    return {path,line}
  })
  const ring=mesh(planet,new T.RingGeometry(.123,.14,48),new T.MeshBasicMaterial({color:0xffad53,transparent:true,side:T.DoubleSide}))
  const dot=mesh(planet,new T.SphereGeometry(.044,16,12),ivory)
  let idx=0
  group.userData.select=i=>{
    idx=i
    ring.position.copy(places[i])
    ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),places[i].clone().normalize())
    markers.forEach((m,j)=>{m.material=i===j?warm:ivory;m.scale.setScalar(i===j?1.9:.85)})
    arcs.forEach(({line},j)=>line.material=j===Math.max(i-1,0)?warm:ivory)
    redraw()
  }
  group.userData.select(0)
  planet.rotation.order='XYZ'
  planet.rotation.x=.57;planet.rotation.y=.05
  group.userData.animate=(time,ease)=>{
    const [lat,lon]=stops[idx]
    planet.rotation.x+=((lat-6)*rad-planet.rotation.x)*ease
    planet.rotation.y+=((-lon-90+(idx===3?-11:11))*rad-planet.rotation.y)*ease
    const phase=(time*.63)%1
    ring.scale.setScalar(.9+phase*1.25)
    ring.material.opacity=1-phase
    arcs[Math.max(0,idx-1)].path.getPoint((.45+time*.29)%1,dot.position)
  }
  return group
}
