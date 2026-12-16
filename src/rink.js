import {indexed} from './geometry.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const V=T.Vector3, PI=Math.PI, clamp=T.MathUtils.clamp
const paint=(color,roughness=.5,metalness=.12)=>new T.MeshStandardMaterial({color,metalness,roughness})
const lit=color=>new T.MeshBasicMaterial({color})
function mesh(parent,g,m,x=0,y=0,z=0){
  const obj=new T.Mesh(g,m)
  obj.position.set(x,y,z);parent.add(obj)
  return obj
}
function box(parent,m,x,y,z,w,h,d,r=0){
  return mesh(parent,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
}
function tube(parent,m,coords,r){
  const curve=new T.CatmullRomCurve3(coords.map(v=>new V(...v)))
  return mesh(parent,new T.TubeGeometry(curve,coords.length*4,r,12),m)
}
function texture(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  return t
}
const additive={transparent:true,blending:T.AdditiveBlending,depthWrite:false}
function glow(parent,map,x,y,z,w,h,color,opacity){
  const s=new T.Sprite(new T.SpriteMaterial({...additive,map,color,opacity}))
  s.position.set(x,y,z);s.scale.set(w,h,1);parent.add(s)
  return s
}

// A planar second view of the rink broken up by blade grooves and cloudy ice.
function surface(scene,rand,compact){
  const grooves=texture(1536,1536,(c,w,h)=>{
    c.fillStyle='#99aabd';c.fillRect(0,0,w,h)
    for(let i=0;i<18000;i++){
      const x=rand()*w,y=rand()*h,r=rand()*1200+40,a=rand()*PI*2
      c.strokeStyle=i%3===0?'#edf3ff':'#305680';c.globalAlpha=.05+rand()*.29
      c.lineWidth=.2+rand()*1.1
      c.beginPath();c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r,a+PI,a+PI+rand()*160/r);c.stroke()
    }
    c.globalAlpha=.12
    for(let i=0;i<13000;i++){
      c.fillStyle=rand()>.5?'white':'#49627a';c.fillRect(rand()*w,rand()*h,rand()*3,1)
    }
  })
  grooves.wrapS=grooves.wrapT=T.RepeatWrapping
  const base=Reflector.ReflectorShader
  const shader={...base,uniforms:{...base.uniforms,scratches:{value:grooves}},
    vertexShader:'varying vec2 pos;\n'+base.vertexShader.replace('vUv =','pos=position.xy; vUv ='),
    fragmentShader:`varying vec2 pos;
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
    }`}
  const floor=new Reflector(new T.PlaneGeometry(32,56),{textureWidth:compact?384:640,textureHeight:compact?320:448,multisample:0,shader})
  floor.rotation.x=-PI/2
  scene.add(floor)
}

function arena(scene,flare,rand){
  const fixed=new T.Group()
  const steel=paint(0x344255,.55,.62),crimson=paint(0x99132d),white=paint(0xdbe1ef),trim=paint(0xd89512)
  const lamp=lit(0xedf8ff),led=lit(0xfa1841)
  const rinkName=texture(2048,256,(c,w,h)=>{
    c.fillStyle='#b20e30';c.fillRect(0,0,w,h)
    c.fillStyle='#fcfaf3';c.textAlign='center';c.font='900 194px Archivo, sans-serif'
    c.fillText('ALABAMA   HOCKEY',w/2,194,w-410)
    for(const y of [7,242])c.fillRect(0,y,w,7)
  })
  const sign=new T.MeshBasicMaterial({map:rinkName})
  const boardTexture=texture(1024,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h)
    g.addColorStop(0,'#727e94');g.addColorStop(.16,'#c2d6ea');g.addColorStop(.6,'#fff');g.addColorStop(1,'#8b95a9')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    for(let i=0;i<450;i++){
      c.globalAlpha=.18*rand();c.fillStyle='#001322'
      c.save();c.translate(w*rand(),h*Math.pow(rand(),.54));c.rotate(rand()-.5)
      c.fillRect(0,0,rand()*52,rand()*3.4);c.restore()
    }
  })
  white.map=boardTexture
  const glass=new T.MeshPhysicalMaterial({color:0x9ac7dc,transparent:true,opacity:.105,roughness:.18,depthWrite:false})
  const panel=1.6
  for(let i=-7;i<=7;i++){
    const x=i*panel
    box(fixed,white,x,.51,-3.42,panel-.008,1.02,.092)
    box(fixed,trim,x,.072,-3.363,panel,.144,.02)
    box(fixed,crimson,x,1.055,-3.39,panel,.07,.14)
    box(fixed,glass,x,2.215,-3.43,panel,2.25,.01)
    box(fixed,steel,x+.8,2.21,-3.41,.037,2.32,.038)
    box(fixed,steel,x,3.35,-3.41,panel,.023,.04)
    for(let k=0;k<3;k++){
      box(fixed,steel,x+.751,.21+.35*k,-3.366,.014,.014,.014)
    }
  }
  box(fixed,steel,0,.52,-8,33,1.04,4)
  box(fixed,steel,0,4,-14,35,8,1)
  box(fixed,steel,0,4.31,-10,30,.92,.5)
  mesh(fixed,new T.PlaneGeometry(6,.74),sign,0,4.31,-9.35)
  for(const y of [3.82,4.8])box(fixed,lamp,0,y,-9.72,30,.03,.05)
  const seats=new T.InstancedMesh(new T.BoxGeometry(.396,.36,.15),paint(0xffffff,.88),20*60)
  let count=0
  for(let row=0;row<20;row++){
    const y=1.18+row*.285+(row>8?1.05:0),z=-5-row*.55
    box(fixed,steel,0,y-.31,z,30,.33,.56)
    for(let j=-30;j<30;j++){
      if(Math.abs(j)%12===6)continue
      const tint=new T.Color(rand()<.7?0x310519:0x04081b).multiplyScalar(.28+rand()*.57)
      seats.setMatrixAt(count,new T.Matrix4().makeTranslation(j*.45,y,z))
      seats.setColorAt(count++,tint)
    }
  }
  seats.count=count;scene.add(seats)
  // Camera-facing light halos, including in the reflected view. A single
  // batch replaces 36 separate sprites in each pass.
  const halos=[]
  function halo(x,y,z,w,h,color,opacity){
    const g=new T.PlaneGeometry(w,h)
    const tint=new T.Color(color)
    const c=new T.BufferAttribute(new Float32Array(16),4)
    const centers=new T.BufferAttribute(new Float32Array(12),3)
    for(let i=0;i<4;i++){
      c.setXYZW(i,tint.r,tint.g,tint.b,opacity)
      centers.setXYZ(i,x,y,z)
    }
    g.setAttribute('centerPoint',centers);g.setAttribute('color',c)
    halos.push(g)
  }
  for(let i=-4;i<=4;i++){
    const x=i*2.6
    for(const z of [-6.12,-5.2]){
      const y=z===-6.12?2.79:4.58
      box(fixed,steel,x,y,z,1.64,.2,.3)
      for(let k=-4;k<=4;k++)box(fixed,lamp,x+k*.174,y,z+.16,.146,.108,.06)
      halo(x,y,z+.25,3.9,1.58,0xaedbff,.98)
      halo(x,y,z+.25,6.7,.19,0x97c5ff,.7)
    }
    for(const y of [3.1,3.42])box(fixed,steel,x,y,-9.56,2.6,.047,.06)
    for(let k=0;k<4;k++)box(fixed,steel,x-1+k*.6,3.26,-9.56,.047,.72,.05).rotation.z=k%2?.99:-.99
    if(Math.abs(i)>0){
      box(fixed,crimson,x,.57,-3.365,1.95,.06,.02)
      box(fixed,crimson,x,.46,-3.365,1.66,.026,.02)
      box(fixed,led,x,1.22,-4.3,1.85,.028,.02)
    }
  }
  const bloom=new T.MeshBasicMaterial({...additive,map:flare,vertexColors:true})
  bloom.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 centerPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=modelViewMatrix*vec4(centerPoint,1.);
      mvPosition.xy+=position.xy;
      gl_Position=projectionMatrix*mvPosition;
    `)
  }
  mesh(scene,mergeGeometries(halos),bloom).frustumCulled=false
  // Beams and uplights over the end zone.
  for(let j=0;j<6;j++){
    const z=-11+j*3.8
    for(const y of [7.8,8.38])box(fixed,steel,0,y,z,29,.07,.077)
    for(let i=-12;i<12;i+=.8){
      box(fixed,steel,i,8.09,z,.05,1,.05).rotation.z=(Math.round(i/.8)%2?1:-1)*.95
    }
    for(let i=-2;i<=2;i++){
      const x=i*4.7
      box(fixed,steel,x,7.58,z,2.17,.25,.53)
      box(fixed,lamp,x,7.431,z,2.06,.053,.46)
    }
  }
  box(fixed,steel,0,9.12,0,40,.4,36)
  for(const side of [-1,1]){
    box(fixed,white,side*12,.51,9,.1,1.02,25)
    box(fixed,crimson,side*12,1.055,9,.14,.07,25)
    box(fixed,trim,side*11.94,.072,9,.023,.144,25)
    box(fixed,glass,side*12,2.23,9,.01,2.28,25)
    for(let k=-1;k<13;k++)box(fixed,steel,side*12,2.2,k*1.6,.04,2.34,.035)
  }
  // Static scenery is batched per material so the mirrored pass stays cheap.
  const batches=new Map()
  fixed.updateMatrixWorld()
  for(const o of fixed.children){
    if(!batches.has(o.material))batches.set(o.material,[])
    batches.get(o.material).push(o.geometry.applyMatrix4(o.matrixWorld))
  }
  for(const [m,gs] of batches)mesh(scene,mergeGeometries(gs),m)
}

function goal(scene){
  const red=paint(0xcb081d,.28,.26),ivory=paint(0xe1e7eb)
  tube(scene,red,[[-.94,.01,0],[-.94,1.13,0],[-.926,1.19,0],[-.877,1.234,0],[-.82,1.244,0],[.82,1.244,0],[.877,1.234,0],[.926,1.19,0],[.94,1.13,0],[.94,.01,0]],.026)
  tube(scene,ivory,[[-.94,.04,0],[-.89,.04,-.55],[-.64,.04,-.91],[0,.04,-1.06],[.64,.04,-.91],[.89,.04,-.55],[.94,.04,0]],.038)
  tube(scene,red,[[-.94,1.21,0],[-.77,1.21,-.39],[0,1.21,-.51],[.77,1.21,-.39],[.94,1.21,0]],.018)
  tube(scene,ivory,[[0,.04,-1.06],[0,.45,-.86],[0,1.21,-.51]],.032)
  // Knit connected rear, roof and side twine. The impact wave decays into the edges.
  const pts=[],edges=[]
  const N=86,H=34
  for(let j=0;j<=H+12;j++)for(let i=0;i<=N;i++){
    const k=j*(N+1)+i,h=Math.min(1,j/H),s=(i/N-.5)*PI
    const u=Math.sin(s),v=Math.cos(s)
    const x=.936*u*(1+.22*v*v)
    pts.push(x,.04+h*1.17,-Math.pow(Math.max(v,0),.66)*(1.05-h*.54)*(1-Math.max(0,j-H)/12))
    if(j)edges.push(k-N-1,k)
    if(i)edges.push(k-1,k)
  }
  const geo=new T.BufferGeometry(),attr=new T.Float32BufferAttribute(pts,3)
  geo.setAttribute('position',attr);geo.setIndex(edges)
  scene.add(new T.LineSegments(geo,new T.LineBasicMaterial({color:0xf9ffff,transparent:true,opacity:.75})))
  return (x,y,t)=>{
    const a=attr.array
    for(let i=0;i<pts.length;i+=3){
      const d=Math.hypot(pts[i]-x,pts[i+1]-y)
      const u=Math.max(0,t-d*.17)
      a[i+2]=pts[i+2]-.28*Math.sin(26*u)*Math.exp(-u*6-d*2.4)*Math.min(1,-4*pts[i+2])
    }
    attr.needsUpdate=true
  }
}

// Each group moves as one rigid piece. Store the original linear color,
// roughness and metalness on the vertices so even the tape and mask can
// share a draw without losing the difference between steel and fabric.
const gear=new T.MeshStandardMaterial({vertexColors:true})
gear.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 finish; varying vec2 vFinish;\n'+shader.vertexShader.replace(
    '#include <color_vertex>','#include <color_vertex>\n vFinish=finish;')
  shader.fragmentShader='varying vec2 vFinish;\n'+shader.fragmentShader
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=vFinish.x;')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=vFinish.y;')
}
function batch(group){
  const pieces=[]
  for(const o of [...group.children]){
    if(!o.isMesh)continue
    const g=indexed(o.geometry),m=o.material
    o.updateMatrix();g.applyMatrix4(o.matrix)
    const n=g.attributes.position.count
    g.deleteAttribute('uv')
    const colors=new T.BufferAttribute(new Float32Array(n*3),3)
    const finish=new T.BufferAttribute(new Uint8Array(n*2),2,true)
    for(let i=0;i<n;i++){
      colors.setXYZ(i,m.color.r,m.color.g,m.color.b)
      finish.setXY(i,m.roughness,m.metalness)
    }
    g.setAttribute('color',colors);g.setAttribute('finish',finish)
    pieces.push(g);group.remove(o)
  }
  mesh(group,mergeGeometries(pieces),gear)
}

function equipment(scene){
  const rubber=paint(0x10131a,.56,.02),graphite=paint(0x131922,.33,.5),tape=paint(0x1d2330,.9,.05),ivory=paint(0xfff8e5)
  const puck=new T.Group(),stick=new T.Group()
  const profile=[[0,-.013],[.036,-.013],[.038,-.0115],[.038,.0115],[.036,.013],[.034,.013],[.033,.011],[0,.011]]
  mesh(puck,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),80),rubber)
  const logo=texture(256,256,(c,w,h)=>{
    c.strokeStyle='#c3bdac';c.lineWidth=6;c.beginPath();c.arc(128,128,116,0,2*PI);c.stroke()
    c.fillStyle='#e5e0d9';c.font='italic 900 126px Archivo, sans-serif';c.textAlign='center';c.fillText('ZG',123,172)
  })
  mesh(puck,new T.PlaneGeometry(.063,.063),new T.MeshBasicMaterial({map:logo,transparent:true}),0,.0115,0).rotation.x=-PI/2
  const shaft=box(stick,graphite,1.186,.652,.071,.033,2.24,.026,.004)
  shaft.rotation.z=-.999
  const blade=new T.Shape()
  blade.moveTo(-.094,.002);blade.quadraticCurveTo(-.123,.007,-.118,.042)
  blade.quadraticCurveTo(-.119,.066,-.09,.067);blade.lineTo(.19,.06)
  blade.quadraticCurveTo(.232,.058,.266,.081);blade.lineTo(.28,.045)
  blade.quadraticCurveTo(.27,.001,.217,.001);blade.closePath()
  const head=mesh(stick,new T.ExtrudeGeometry(blade,{depth:.009,bevelSegments:3,bevelSize:.002,bevelThickness:.002}),graphite,0,0,.056)
  head.rotation.y=-.026
  for(let i=0;i<24;i++){
    box(stick,i%2?tape:rubber,-.08+i*.011,.034,.061+i*.00028,.0116,.064-i*.00021,.016,.001).rotation.z=-.105
  }
  for(let i=0;i<4;i++){
    const dist=.065+i*.022
    box(shaft,i?ivory:paint(0xe31839),0,dist-1.12,0,.034,i?.006:.023,.029,.001)
  }
  for(const stripe of [...shaft.children])stick.attach(stripe)
  batch(stick)
  scene.add(puck,stick)
  return {puck,stick}
}

// Anatomical landmarks are in metres. Pads and arms follow the same
// joint positions used to test puck contact at the keeper's depth.
function createKeeper(scene,flare){
  const rig=new T.Group(),torso=new T.Group(),helmet=new T.Group()
  scene.add(rig);rig.add(torso);torso.add(helmet)
  const shell=paint(0xf5f6f3,.23,.25),leather=paint(0xdfe4e8,.65,.02)
  const navy=paint(0x09204a,.71,.02),boot=paint(0x090e1b,.55,.13),blue=paint(0x027dca,.44,.15)
  const steel=paint(0xb9c4cd,.23,.83),black=paint(0x030710,.88,.05),lace=paint(0x8c99af,.72)
  const gold=paint(0xef9b28,.39,.22)
  const up=new V(0,1,0)
  function oval(group,mat,x,y,z,w,h,d){
    const o=mesh(group,new T.SphereGeometry(1,24,16),mat,x,y,z)
    o.scale.set(w,h,d);return o
  }
  const delta=new V()
  function connect(obj,a,b){
    delta.subVectors(b,a)
    obj.position.copy(a)
    obj.quaternion.setFromUnitVectors(up,delta.normalize())
    obj.scale.y=a.distanceTo(b)
  }
  // Elliptical sections loft the equipment, with subtle folds around the waist.
  function loft(parent,mat,rings,folds=0){
    const xyz=[],idx=[],N=36
    for(let j=0;j<rings.length;j++){
      const [y,w,d,z=0]=rings[j]
      for(let i=0;i<N;i++){
        const t=i*2*PI/N,k=j*N+i,l=j*N+(i+1)%N
        const f=1+folds*Math.sin(t*11+y*17)*Math.sin(t*4-y*8)
        xyz.push(Math.sin(t)*w*f,y,z+Math.cos(t)*d*f)
        if(j)idx.push(k-N,l-N,k,l-N,l,k)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    geo.setIndex(idx);geo.computeVertexNormals()
    return mesh(parent,geo,mat)
  }
  const collect=()=>{
    const g=new T.Group()
    rig.add(g)
    return g
  }
  loft(torso,navy,[[-.054,.281,.191],[.09,.244,.187],[.16,.23,.202],[.25,.246,.219],[.37,.298,.215],[.45,.322,.186],[.516,.289,.143],[.554,.126,.125],[.55,.04,.04]],.025)
  loft(torso,blue,[[-.047,.285,.201],[.006,.272,.202]],.018)
  loft(torso,leather,[[.009,.272,.203],[.024,.268,.202]],.018)
  loft(torso,boot,[[.499,.116,.106],[.616,.097,.088]])
  tube(torso,leather,[[-.147,.533,.116],[0,.433,.202],[.147,.533,.116]],.012)
  for(let i=0;i<3;i++)tube(torso,leather,[[-.034,.438+i*.012,.209],[.034,.445+i*.012,.208]],.003)
  // Embroidered alpine crest on a deep navy practice sweater.
  for(const [d,m,size] of [[0,leather,.123],[.014,blue,.091]]){
    tube(torso,m,[[-size,.296,.21+d],[-.061,.277,.225+d],[0,.177+d,.226+d],[.061,.277,.225+d],[size,.296,.21+d]],.016)
  }
  tube(torso,gold,[[-.042,.314,.225],[0,.276,.231],[.042,.314,.225]],.011)
  for(const side of [-1,1]){
    oval(torso,navy,side*.269,.423,0,.122,.127,.17)
    oval(torso,navy,side*.265,.463,0,.12,.077,.155)
  }
  batch(torso)
  // Mask shell, throat guard, harness and a curved welded steel face cage.
  loft(helmet,shell,[[-.108,.056,.085,.028],[-.066,.105,.124,.009],[.048,.121,.137],[.097,.105,.123],[.128,.073,.084],[.145,.003,.003]])
  oval(helmet,boot,0,-.004,.085,.111,.119,.09)
  oval(helmet,paint(0x965133),0,.016,.137,.083,.049,.042)
  for(const s of [-1,1]){
    oval(helmet,black,.035*s,.023,.176,.022,.007,.006)
    tube(helmet,blue,[[.015*s,.139,-.036],[.049*s,.118,.067],[.091*s,.071,.096],[.113*s,.037,.059]],.012)
    tube(helmet,shell,[[.108*s,.038,.077],[.111*s,-.047,.085],[.066*s,-.117,.14],[.025*s,-.137,.158]],.02)
    for(let i=0;i<3;i++)oval(helmet,boot,.113*s,-.006+i*.023,.048,.006,.008,.01)
    for(const k of [.013,.077])tube(helmet,steel,[[s*k,.076,.137-k*.41],[s*k,.042,.202-k*.48],[s*k,-.037,.198-k*.42],[s*k*.71,-.121,.172-k*.24]],.004)
  }
  for(const y of [.067,.041,-.003,-.034,-.062,-.09]){
    const w=.112-Math.max(0,-y)*.27,z=.203-Math.abs(y)*.235
    tube(helmet,steel,[[-w,y,.087],[-w*.65,y,z-.029],[0,y,z],[w*.65,y,z-.029],[w,y,.087]],.0037)
  }
  tube(helmet,shell,[[-.115,.069,.081],[0,.078,.17],[.115,.069,.081]],.015)
  oval(helmet,navy,0,-.127,.14,.064,.044,.045)
  tube(helmet,steel,[[-.091,-.081,.12],[0,-.184,.175],[.091,-.081,.12]],.005)
  helmet.position.set(0,.666,.035)
  helmet.scale.setScalar(1.055)
  batch(helmet)

  function leg(side){
    const pad=collect(),skate=collect(),pants=collect()
    box(pad,boot,0,.22,0,.233,.54,.14,.04)
    box(pad,leather,0,.273,.084,.266,.675,.099,.032)
    box(pad,shell,0,.318,.131,.227,.558,.026,.012)
    for(const y of [.16,.188,.216,.39,.52])box(pad,lace,0,y,.146,.205,.004,.003)
    for(const s of [-1,1]){
      box(pad,navy,.121*s,.278,.139,.015,.612,.016,.006)
      tube(pad,lace,[[s*.104,-.022,.146],[s*.106,.308,.148],[s*.104,.574,.145]],.0024)
    }
    for(let i=0;i<3;i++){
      const y=.287+i*.043
      box(pad,i===1?blue:navy,0,y,.153,.203,.027,.003).rotation.z=.54*side
    }
    box(pad,shell,0,.017,.164,.252,.105,.108,.028)
    box(pad,navy,0,.029,.217,.227,.017,.005)
    box(skate,boot,0,.106,.032,.124,.134,.29,.041)
    box(skate,leather,0,.039,.027,.065,.056,.29,.015)
    box(skate,steel,0,.014,.022,.009,.028,.292,.006)
    for(let i=0;i<4;i++)box(skate,lace,0,.144-i*.012,.082+i*.015,.09,.006,.007)
    loft(pants,boot,[[-.09,.11,.09],[.02,.16,.18],[.53,.171,.182],[.91,.147,.166],[1.12,.115,.136]],.018)
    box(pants,navy,side*.133,.563,0,.045,.9,.19,.022)
    batch(pants);batch(skate);batch(pad)
    return {side,pad,skate,pants,hip:new V(),knee:new V(),ankle:new V()}
  }
  function arm(side){
    const upper=collect(),fore=collect(),glove=collect()
    loft(upper,navy,[[-.08,.095,.117],[.17,.139,.129],[.63,.118,.115],[1,.113,.106],[1.16,.062,.078]],.022)
    loft(upper,blue,[[.205,.141,.132],[.264,.137,.131]])
    loft(upper,leather,[[.56,.128,.12],[.69,.125,.119]])
    loft(upper,blue,[[.71,.124,.12],[.785,.12,.116]])
    loft(fore,navy,[[-.18,.094,.102],[.08,.117,.111],[.73,.101,.092],[1,.099,.089]],.022)
    loft(fore,leather,[[.59,.113,.103],[.79,.106,.101]])
    loft(fore,blue,[[.8,.106,.101],[.91,.104,.097]])
    if(side<0){
      box(glove,boot,0,-.012,0,.151,.152,.172,.051)
      box(glove,leather,0,.015,.089,.211,.321,.083,.025)
      box(glove,navy,0,.015,.133,.201,.31,.01,.005)
      box(glove,shell,0,.015,.14,.179,.292,.01,.005)
      for(let i=0;i<3;i++)box(glove,i===1?blue:navy,0,.058-i*.03,.148,.172,.021,.005).rotation.z=-.42
    }else{
      oval(glove,navy,0,0,0,.15,.15,.072)
      oval(glove,boot,.015,.026,.036,.112,.114,.047)
      for(let i=0;i<10;i++){
        const a=-.66+i*.355
        tube(glove,leather,[[Math.sin(a)*.1,.027+Math.cos(a)*.1,.068],[Math.sin(a)*.145,.027+Math.cos(a)*.15,.081]],.029)
      }
      for(let j=0;j<6;j++){
        const x=-.072+j*.029
        tube(glove,lace,[[x,-.07,.114],[x*.61,.02,.089],[x,.137,.11]],.004)
        tube(glove,lace,[[-.083,x+.021,.112],[0,x+.021,.09],[.104,x+.021,.114]],.004)
      }
      oval(glove,leather,-.081,-.042,.081,.065,.12,.06).rotation.z=.68
      box(glove,shell,-.024,-.118,.085,.154,.087,.093,.027)
      box(glove,blue,-.024,-.11,.135,.141,.019,.006)
    }
    batch(upper);batch(fore);batch(glove)
    return {side,upper,fore,glove,shoulder:new V(),elbow:new V(),hand:new V()}
  }
  const legs=[leg(-1),leg(1)],arms=[arm(-1),arm(1)]
  const shaft=collect(),blade=collect()
  box(shaft,boot,0,1.38,0,.027,.89,.033)
  box(shaft,shell,0,.52,0,.074,.985,.038)
  box(shaft,navy,0,.41,.022,.072,.502,.01)
  for(let i=0;i<4;i++)box(shaft,blue,0,.32+i*.06,.029,.063,.022,.004).rotation.z=-.33
  box(blade,boot,.154,0,0,.371,.083,.041,.017)
  for(let i=0;i<12;i++)box(blade,i%2?navy:boot,.031+i*.024,.001,.022,.021,.078,.005)
  batch(shaft);batch(blade)
  const shadow=mesh(rig,new T.PlaneGeometry(2.55,1.58),new T.MeshBasicMaterial({map:flare,color:0x061022,transparent:true,depthWrite:false,opacity:.91}))
  shadow.rotation.x=-PI/2;shadow.position.y=.004
  let hipHeight,drop
  function pose(x,z,lean,eye,dive,reach,lift,breath,stride){
    rig.position.set(x,0,z)
    drop=dive
    hipHeight=.701-dive*.342+breath*.027
    torso.position.set(lean*.042,hipHeight,.005)
    torso.rotation.set(.387+.031*dive,eye*.14,-lean*.104)
    helmet.rotation.set(-.253,eye*.24,lean*.058)
    for(const {side,pad,skate,pants,hip,knee,ankle} of legs){
      hip.set(.125*side,hipHeight,-.012)
      knee.set((.228-.069*dive)*side,.488-.339*dive,.194)
      const push=(1-dive)*stride*side
      ankle.set((.417+.204*dive+.074*push)*side,.121+.022*dive,.027+.102*push)
      skate.position.set(ankle.x,0,ankle.z)
      skate.rotation.y=(.39+.28*push)*side
      skate.rotation.z=.48*dive*side
      connect(pants,hip,knee)
      pad.position.copy(ankle)
      pad.rotation.z=Math.atan2(ankle.x-knee.x,knee.y-ankle.y)
    }
    for(const {side,upper,fore,glove,shoulder,elbow,hand} of arms){
      const chasing=Math.max(0,side*reach)
      shoulder.set(.273*side+lean*.08,hipHeight+.392,.173)
      hand.set((.447+chasing*.316)*side+lean*.065+side*breath*.028,hipHeight+(side>0?.125:-.033)+chasing*lift+side*.02*breath,.44)
      elbow.lerpVectors(shoulder,hand,.48)
      elbow.x+=side*.098*(1-chasing);elbow.y-=.184*(1-chasing*.8);elbow.z-=.085
      connect(upper,shoulder,elbow);connect(fore,elbow,hand)
      glove.position.copy(hand)
      glove.rotation.z=side>0?-.48+lift*chasing:-.46
      glove.rotation.y=-.24*side
    }
    blade.position.set(-.174+lean*.035,.048,.483)
    connect(shaft,blade.position,arms[0].hand)
  }
  // Test the puck against the moving equipment in depth order, rather
  // than flattening the outstretched glove and the knees onto one plane.
  const contact=new V(),padEnd=new V(),padStart=new V()
  function stop(x,y,z){
    contact.set(x-rig.position.x,y,z-rig.position.z)
    const q=contact.x,d=contact.z
    if(Math.abs(d-.48)<.061&&Math.abs(q-blade.position.x-.154)<.22&&y<.11)return 'Stick save'
    if(near(blade.position,arms[0].hand,.056))return 'Stick save'
    for(const {hand,elbow,shoulder,side} of arms){
      const dx=q-hand.x,dy=y-hand.y,dz=d-hand.z
      if(side>0){
        if(Math.hypot(dx/.19,(dy-.022)/.18,(dz-.048)/.127)<1)return 'Glove save'
      }else{
        const angle=side*.46,c=Math.cos(angle),s=Math.sin(angle)
        if(Math.abs(dx*c+dy*s)<.143&&Math.abs(dy*c-dx*s-.015)<.177&&Math.abs(dz-.076)<.101)return 'Blocker save'
      }
      if(near(elbow,hand,.13)||near(shoulder,elbow,.145))return 'Arm save'
    }
    const lean=torso.position.x
    if(Math.hypot((q-lean)/.169,(y-hipHeight-.63)/.17,(d-.323)/.181)<1)return 'Mask save'
    if(y>hipHeight-.103&&y<hipHeight+.526){
      const width=y>hipHeight+.268?.355:.284
      if(Math.hypot((q-lean)/width,(d-.055-.36*(y-hipHeight))/.242)<1)return 'Chest save'
    }
    for(const {knee,ankle,hip,pad} of legs){
      const angle=pad.rotation.z
      padStart.copy(ankle);padStart.z+=.107
      padEnd.set(ankle.x-.552*Math.sin(angle),ankle.y+.552*Math.cos(angle),padStart.z)
      if(near(padStart,padEnd,.149)||near(knee,hip,.174))return drop>.59?'Butterfly save':'Pad save'
      if(Math.abs(q-ankle.x)<.09&&Math.abs(d-ankle.z)<.188&&y<.16)return 'Skate save'
    }
    return ''
  }
  function near(a,b,r){
    const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
    const x=contact.x-a.x,y=contact.y-a.y,z=contact.z-a.z
    const f=clamp((x*dx+y*dy+z*dz)/(dx*dx+dy*dy+dz*dz+.000001),0,1)
    return (x-f*dx)**2+(y-f*dy)**2+(z-f*dz)**2<r*r
  }
  return {pose,stop}
}

export function createRink(env,compact){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.025,65)
  scene.background=new T.Color(0x070f1c)
  scene.environment=env;scene.environmentIntensity=.42
  scene.fog=new T.FogExp2(0x060d21,.031)
  let seed=56
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const flare=texture(128,128,(c,w,h)=>{
    const g=c.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'white');g.addColorStop(.18,'#ffffff9f');g.addColorStop(.43,'#ffffff37');g.addColorStop(1,'#ffffff00')
    c.fillStyle=g;c.fillRect(0,0,w,h)
  })
  const sun=new T.DirectionalLight(0xf6fbff,2.93)
  sun.position.set(-1,5,2)
  scene.add(sun,new T.HemisphereLight(0xcfedff,0xc4caff,.82))
  const rim=new T.DirectionalLight(0xc1dbff,2.3)
  rim.position.set(2,4,-4);scene.add(rim)
  surface(scene,rand,compact);arena(scene,flare,rand)
  const flex=goal(scene)
  const {puck,stick}=equipment(scene)
  const shadow=mesh(scene,new T.PlaneGeometry(.23,.22),new T.MeshBasicMaterial({map:flare,color:0x060c1a,transparent:true,depthWrite:false}))
  shadow.rotation.x=-PI/2
  const red=glow(scene,flare,0,1.48,-.72,4.3,2.4,0xff1539,0)
  const redLight=new T.PointLight(0xff1431,0,4)
  redLight.position.set(0,1.42,.21);scene.add(redLight)
  const siren=mesh(scene,new T.CylinderGeometry(.06,.065,.144,18),lit(0x9e0923),0,1.38,-.46)
  box(scene,paint(0x111925),0,1.27,-.46,.17,.072,.18,.014)

  const keeper=createKeeper(scene,flare)
  // Tiny ice shavings catch light as the shooter's blade loads.
  const iceChips=new T.BufferGeometry(),dots=new T.Float32BufferAttribute(new Float32Array(78*3),3)
  iceChips.setAttribute('position',dots)
  const spray=new T.Points(iceChips,new T.PointsMaterial({
    size:.014,color:0xe4f9ff,transparent:true,depthWrite:false
  }))
  spray.frustumCulled=false;scene.add(spray)
  const chips=Array.from({length:78},()=>new V(rand()-.5,rand(),rand()))
  const wake=Array.from({length:10},(_,i)=>{
    const tint=new T.MeshBasicMaterial({color:0x131423,transparent:true,opacity:.23-i*.022,depthWrite:false})
    return mesh(scene,new T.CylinderGeometry(.036,.036,.023,20),tint)
  })
  // Short fans of ice follow the outside edge of a hard lateral stop.
  const slivers=new T.BufferGeometry()
  const grit=new T.Float32BufferAttribute(new Float32Array(chips.length*3),3)
  slivers.setAttribute('position',grit)
  const skid=new T.Points(slivers,new T.PointsMaterial({size:.013,color:0xdaf3ff,transparent:true,depthWrite:false}))
  skid.frustumCulled=false;scene.add(skid)
  function scrape(time,still){
    const power=Math.abs(goalV)
    skid.visible=!still&&power>.35&&settle<.36
    if(!skid.visible)return
    skid.material.opacity=clamp((power-.35)*.53,0,.8)
    const side=Math.sign(goalV)
    chips.forEach((p,i)=>{
      const t=(time*3.85+p.z)%1
      grit.setXYZ(i,goalX-side*(.4+drop*.19+t*(.13+power*.13))+.18*p.x*t,
        .016+t*(1-t)*p.y*.44,goalZ+.018+p.x*.38*t)
    })
    grit.needsUpdate=true
  }
  function shotEffects(still){
    const t=shot-windup
    spray.visible=!still&&t>0&&t<.38
    if(spray.visible){
      spray.material.opacity=.92*(1-t/.38)
      chips.forEach((p,i)=>dots.setXYZ(i,origin.x+p.x*(.17+t),Math.max(.01,t*(p.y*1.95-4.9*t)),origin.z-t*p.z*1.36))
      dots.needsUpdate=true
    }
    wake.forEach((o,i)=>{
      const u=t-(i+1)*.0045
      o.visible=!still&&shot>=0&&u>0&&!result
      if(!o.visible)return
      o.position.copy(origin).addScaledVector(velocity,u)
      o.position.y-=4.905*u*u
      o.rotation.copy(puck.rotation)
    })
  }
  const sight=new T.Group()
  scene.add(sight)
  const outline=lit(0x071927),center=lit(0xffc555)
  for(const m of [outline,center]){m.depthTest=false;m.depthWrite=false;m.transparent=true}
  mesh(sight,new T.RingGeometry(.057,.082,48),outline).renderOrder=3
  mesh(sight,new T.RingGeometry(.064,.076,48),center).renderOrder=4
  mesh(sight,new T.CircleGeometry(.011,16),center).renderOrder=4
  for(let i=0;i<4;i++){
    const a=i*PI*.5
    box(sight,center,.089*Math.sin(a),.089*Math.cos(a),.003,.009,.026,.001).rotation.z=-a
  }
  const score=document.querySelector('#rink-score'),feedback=document.querySelector('#rink-feedback')
  const keys=new Set(),aim=new V(),origin=new V(),velocity=new V(),impact=new V()
  const windowTime=6.5,windup=.082
  // Straight rush, wide forehand entry, then a quicker read on the opposite edge.
  const rushes=[
    {lane:0,depth:1.26,pace:1.92,reflex:.223,push:6.8,shade:0},
    {lane:-2.55,depth:1.67,pace:2.04,reflex:.227,push:7.2,shade:.071},
    {lane:2.36,depth:1.12,pace:2.28,reflex:.183,push:8.5,shade:.164}
  ]
  const rebound=new V(),netHit=new V()
  let style,netDelay,spin
  const mix=T.MathUtils.lerp,smooth=t=>t*t*(3-2*t)
  let finish,cue,game=false,attempt,goals,remaining,shot,result,settle,held,dragging,mouse
  let playerX,playerZ,skate,goalX,goalZ,goalV,reach,drop,read,track,travel,checked,lastSide,deception,caught
  const skip=document.querySelector('#skip-replay')
  const replayCamera=new T.PerspectiveCamera(34,1,.025,65)
  const samples=[],keeperPose=new Array(9),replayPose=new Array(9)
  let replay=null,recording=false,excludedTime=0
  const replayLength=1.7
  function clearReplay(){
    if(skip){
      const focused=document.activeElement===skip
      skip.hidden=true
      if(focused&&game)document.querySelector('#field')?.focus({preventScroll:true})
    }
    if(replay)feedback.textContent=replay.label
    replay=null
    recording=false
    samples.length=0
  }
  if(skip){
    skip.hidden=true
    skip.onclick=()=>{
      if(!replay||document.querySelector('#break')?.hidden===false)return
      clearReplay()
    }
  }
  let reportedResult
  function hud(){
    const s=goals+' goal'+(goals===1?'':'s')+' · '+attempt+'/3 · '+Math.max(0,remaining).toFixed(1)+'s'
    if(s===score.textContent&&result===reportedResult)return
    if(s!==score.textContent)score.textContent=s
    reportedResult=result
    score.dispatchEvent(new CustomEvent('rinkstatus',{detail:{attempt,remaining:Math.max(0,remaining),goals,result,windowTime}}))
  }
  function ready(){
    clearReplay()
    remaining=windowTime
    result=null;shot=-1;settle=0;dragging=false;mouse=null
    aim.set(0,.61,0)
    feedback.textContent=''
    style=rushes[attempt-1]
    playerX=style.lane;playerZ=21.15;skate=0
    goalX=playerX*.127+style.shade*lastSide;goalV=0;goalZ=style.depth;reach=drop=read=track=0
    origin.set(playerX,.014,playerZ-4)
    flex(0,0,0);keys.clear()
    hud()
  }
  function enter(id,done,play){
    finish=done;cue=play;game=true
    goals=0;attempt=1;lastSide=0;held=false;excludedTime=0;reportedResult=undefined
    ready()
  }
  function leave(){game=false;dragging=false;keys.clear();clearReplay()}
  function setAim(x,y){
    aim.set(clamp(x,-1.26,1.26),clamp(y,.038,1.58),0)
  }
  function point(x,y){
    const ray=new V(x,y,.5).unproject(camera).sub(camera.position)
    ray.multiplyScalar(-camera.position.z/ray.z).add(camera.position)
    setAim(ray.x,ray.y)
  }
  function fire(){
    if(!game||result||shot>=0)return
    shot=0;dragging=false;mouse=null;recording=true
    // Release speed follows the lane, not the camera's aspect ratio.
    // The blade sits closer to the lens in portrait mode.
    const run=playerZ-(1.18+.188*playerZ)
    travel=.082+.031*Math.hypot(run,playerX-aim.x,aim.y)+.022*aim.y
    checked=goalZ+.68
    spin=clamp(55+run*.7+4*skate,48,80)
    // Reversing the play after drawing a lateral push costs a second edge change.
    deception=clamp(-goalX*aim.x*4.5,0,1)
    velocity.subVectors(aim,origin).divideScalar(travel)
    velocity.y+=4.905*travel
    cue('shot')
  }
  function pointer(x,y,pressed){
    if(!game||result||shot>=0||(!pressed&&!dragging))return
    dragging=pressed;mouse=[x,y]
    point(x,y)
    if(!pressed)fire()
  }
  function key(k,down){
    if(!game)return
    if(k===' '||k==='Space'||k==='Enter'){
      if(!held&&down)fire()
      held=down;return
    }
    if(down){keys.add(k);mouse=null}
    else keys.delete(k)
  }
  function axis(left,right,a,b){return Number(keys.has(right)||keys.has(b))-Number(keys.has(left)||keys.has(a))}
  function conclude(type,text){
    result=type;settle=0;impact.copy(puck.position)
    caught=text==='Glove save'
    if(type==='goal'){goals++;hud()}
    else clearReplay()
    if(shot>=0)lastSide=Math.sign(aim.x)
    feedback.textContent=text
    cue(type==='save'||type==='time'?'miss':type)
  }
  function updateSkater(dt){
    if(result)return
    if(shot<0){
      remaining=Math.max(0,remaining-dt)
      const rush=clamp(1-remaining/windowTime,0,1)
      const steer=clamp(aim.x,-1,1)
      // Weight shifts over the outside edge, then carries through each cut.
      const lane=style.lane*(1-smooth(clamp(rush/.84,0,1)))
      const accel=(steer*1.31+lane-playerX)*9.84-skate*4.23
      skate=clamp(skate+dt*accel,-2.42,2.42)
      playerX+=skate*dt
      playerZ=21.15-16.14*(1-(1-rush)**1.51)
      if(!mouse)setAim(aim.x+axis('ArrowLeft','ArrowRight','a','d')*dt*2.34,
        aim.y+axis('ArrowDown','ArrowUp','s','w')*dt*1.53)
      if(remaining<=0){conclude('time','Ran out of ice');return}
    }else shot+=dt
  }
  function view(half,still){
    const pct=clamp((playerZ-5)/16,0,1)
    const bob=still?0:Math.sin((windowTime-remaining)*6.7)
    const zoom=still||shot<0?0:smooth(clamp(shot/(travel+.35),0,1))
    const h=.46+.34*pct+.014*bob*bob+.07*zoom
    const x=playerX+.053*bob
    camera.position.set(x,h,playerZ-zoom*(.68+pct*4.2))
    camera.lookAt(.065*aim.x*zoom,.63+.038*zoom*(aim.y-.6),0)
    if(!still)camera.rotateZ(-.012*skate+.006*bob)
    camera.fov=2*Math.atan(half)*180/PI
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    if(shot<0){
      if(mouse)point(...mouse)
      // Project the blade down to the ice at the lower edge of the view.
      const ray=new V(clamp(aim.x,-1,1)*.24-.045,-.662,.5).unproject(camera).sub(camera.position)
      origin.copy(camera.position).addScaledVector(ray,(.014-h)/ray.y)
    }
  }
  function tend(dt,time,still){
    // Delayed reads and acceleration limits keep the keeper committed after a deke.
    const depth=clamp((playerZ-5)/14,0,1)
    const speed=style.pace
    if(shot<0){
      goalZ=.548+depth*(style.depth-.548)
      track+=(aim.x-track)*(1-Math.exp(-dt*4.34))
      const reversal=track*goalX<0&&goalX*playerX>0
      read=clamp((reversal?.136:.422)*track+.22*playerX+style.shade*lastSide,-.648,.648)
      if(!still)read+=.044*Math.sin(time*3.3+attempt)
    }
    const reflex=style.reflex+(shot<0?0:deception*.152)
    const reaction=smooth(clamp((shot+settle-reflex)/.19,0,1))
    const dive=clamp((aim.x-goalX)*2,-1,1)
    const intention=mix(read,clamp(aim.x*.54,-.57,.57),reaction)
    const a=clamp(30*(intention-goalX)-8.65*goalV,-style.push,style.push)
    goalV=clamp(goalV+dt*a,-speed,speed)
    if(!result||(shot>=0&&settle<.34))goalX=clamp(goalX+dt*goalV,-.71,.71)
    if(shot>=0){
      const recovery=1-smooth(clamp((settle-.74)/.63,0,1))
      reach=reaction*dive*recovery
      // A late read still results in a reaching, sliding save attempt after the puck passes.
      const butterfly=mix(clamp(1.43-aim.y*.92,.32,1),1,clamp(settle*3.25,0,1))
      drop=reaction*butterfly*recovery
    }
    const lift=clamp(aim.y-.78+drop*.39-(reach>0?.12:-.07),-.36,.45)
    const kneeDrive=still?0:Math.sin(time*7.4)*clamp(Math.abs(goalV),0,1)
    keeperPose[0]=goalX;keeperPose[1]=goalZ;keeperPose[2]=clamp(goalV*.83,-1,1)
    keeperPose[3]=clamp(aim.x,-1,1);keeperPose[4]=drop;keeperPose[5]=reach
    keeperPose[6]=lift;keeperPose[7]=still?0:Math.sin(time*3.25);keeperPose[8]=kneeDrive
    keeper.pose(...keeperPose)
  }
  function at(u){
    puck.position.copy(origin).addScaledVector(velocity,u)
    puck.position.y-=4.905*u*u
  }
  // The twine is the same tapered half-oval used by goal(). Find where the
  // puck actually touches it, including off-centre shots and roof contact.
  function depthAt(x,y){
    let lo=0,hi=1
    const span=Math.abs(x)/.936
    for(let j=0;j<10;j++){
      const m=(lo+hi)/2
      if(m*(1.22-.22*m*m)<span)lo=m
      else hi=m
    }
    return Math.max(0,(1.05-.54*clamp((y-.04)/1.17,0,1))*Math.pow(1-hi*hi,.33)-.038)
  }
  function hitNet(){
    let lo=0,hi=1.1/-velocity.z
    for(let j=0;j<11;j++){
      const t=(lo+hi)/2
      const x=impact.x+t*velocity.x,y=impact.y+t*(velocity.y-9.81*travel)-4.905*t*t
      if(-t*velocity.z>=depthAt(x,y)||y>1.199||Math.abs(x)>.907)hi=t
      else lo=t
    }
    netDelay=lo
    netHit.copy(impact).addScaledVector(velocity,lo)
    netHit.y=Math.max(.014,netHit.y-9.81*travel*lo-4.905*lo*lo)
  }
  function reboundAt(t){
    // Horizontal drag and a short, damped second bounce off the ice.
    const glide=(1-Math.exp(-1.45*t))/1.45
    puck.position.copy(impact).addScaledVector(rebound,glide)
    let h=Math.max(0,impact.y-.014),v=rebound.y
    for(let i=0;i<3;i++){
      const speed=Math.sqrt(v*v+19.62*h)
      const contact=(v+speed)/9.81
      if(t<=contact){puck.position.y=.014+h+t*(v-4.905*t);return}
      t-=contact;h=0;v=speed*.31
    }
    puck.position.y=.014
  }
  function fly(){
    puck.visible=!(caught&&result&&settle>.07)
    if(shot<0){puck.position.copy(origin);puck.rotation.set(0,0,0);return}
    const u=Math.max(0,shot-windup)
    if(!result){
      // Sweep through the moving rig at 2 cm intervals even when frames
      // straddle the entire save. The shot can clear a glove and hit a pad.
      const depth=Math.max(goalZ-.298,origin.z+velocity.z*u)
      while(checked>=depth&&!result){
        at((checked-origin.z)/velocity.z)
        checked-=.02
        const save=keeper.stop(...puck.position)
        if(save){
          conclude('save',save)
          const side=Math.sign(impact.x-goalX)||1
          rebound.set(side*(2.36+Math.abs(velocity.x)*.23),.68+.66*impact.y,Math.min(8,-velocity.z*.25))
        }
      }
      if(!result&&u>=travel){
        puck.position.copy(aim)
        const x=Math.abs(aim.x),y=aim.y
        const bar=Math.abs(y-1.244)<.041&&x<.99
        if((Math.abs(x-.94)<.064&&y<1.28)||bar){
          conclude('post',bar?'Off the bar':'Off the post')
          rebound.set(bar?velocity.x*.81:Math.sign(impact.x)*(x>.94?5.1:-3.3),bar?-3.1:.65,-velocity.z*.36)
        }else if(x<.876&&y<1.203){
          conclude('goal',y>.89?'Top shelf!':y<.29&&Math.abs(aim.x-goalX)<.25?'Five-hole!':deception>.52?'Great deke!':'Goal!')
          hitNet()
        }else conclude('miss',y>1.24?'Over the bar':aim.x<0?'Wide left':'Wide right')
      }
    }
    const t=settle
    if(!result)at(u)
    else if(result==='goal'){
      const s=Math.max(0,t-netDelay)
      if(t<netDelay)at(travel+t)
      else{
        puck.position.copy(netHit)
        puck.position.z+=.32*s-.115*Math.sin(26*s)*Math.exp(-s*7)
        puck.position.y-=4.905*s*s
        puck.position.x-=Math.sign(netHit.x)*Math.min(.13,Math.abs(netHit.x),s*.25)
      }
      flex(netHit.x,netHit.y,s)
    }else if(result==='post'||result==='save'){
      if(!caught)reboundAt(t)
    }else if(result==='miss'){
      const board=3.304/-velocity.z
      if(t<board)at(travel+t)
      else{
        impact.copy(aim).addScaledVector(velocity,board)
        impact.y=Math.max(.014,impact.y-9.81*travel*board-4.905*board*board)
        rebound.set(velocity.x*.53,.7,-velocity.z*.26)
        reboundAt(t-board)
      }
    }
    puck.position.y=Math.max(.014,puck.position.y)
    puck.rotation.set(.14*Math.sin((shot+t)*27),spin*(u+.42*t),0)
  }
  function placeStick(){
    const reach=clamp(shot/windup,0,1),swing=clamp((shot-windup)/.22,0,1)
    stick.position.copy(origin)
    stick.position.x+=.163+.012*Number(dragging)-reach*.101-swing*.19
    stick.position.y=.005+swing*.17
    stick.position.z-=.066-reach*.082+swing*.63
    stick.rotation.set(-.02-swing*.88,-.42-.17*aim.x,-.006+swing*.31-.018*skate)
    stick.visible=shot<.305
  }
  function goalLights(elapsed,still){
    shadow.visible=puck.visible;shadow.position.set(puck.position.x,.002,puck.position.z)
    shadow.material.opacity=.88/(1+6*puck.position.y)
    const flash=elapsed>=0?(still?.45:Math.exp(-1.7*elapsed)*(.78+.22*Math.cos(20*elapsed))):0
    red.material.opacity=flash
    redLight.intensity=flash*5
    siren.material.color.set(flash?0xfff7ec:0x9e0923)
  }

  // Keep the real substep timing and the exact nine inputs to the keeper rig.
  // Playback only changes rendered transforms. It never runs a collision,
  // advances the game clock, or sends another scoring or sound event.
  function recordFrame(){
    if(!recording||settle>.4)return
    const t=result?settle:shot-windup-travel
    if(t<-.32)return
    placeStick()
    const last=samples[samples.length-1]
    if(last&&last.t===t)samples.pop()
    samples.push({t,playerX,playerZ,skate,keeper:keeperPose.slice(),
      disc:[...puck.position,puck.rotation.x,puck.rotation.y,puck.rotation.z],
      blade:[...stick.position,stick.rotation.x,stick.rotation.y,stick.rotation.z],stick:stick.visible})
  }
  function startReplay(){
    const shooter=samples[0]
    const side=Math.sign(impact.x-shooter.keeper[0])||Math.sign(shooter.playerX)||1
    const start=-Math.min(.26,(shooter.keeper[1]+.95)/Math.abs(velocity.z))
    const delay=netDelay
    replay={elapsed:0,label:feedback.textContent,start,side,delay}
    feedback.textContent='Replay'
    if(skip)skip.hidden=false
    sight.visible=spray.visible=skid.visible=false
    wake.forEach(o=>o.visible=false)
  }
  function replayFrame(renderer,ratio){
    const u=clamp(replay.elapsed/replayLength,0,1)
    const {side,start,delay}=replay
    const t=u<.6?mix(start,0,u/.6):mix(0,delay+.201,(u-.6)/.4)
    let i=1
    while(i<samples.length-1&&samples[i].t<t)i++
    const a=samples[i-1],b=samples[i]
    const f=clamp((t-a.t)/(b.t-a.t),0,1)
    for(let j=0;j<9;j++)replayPose[j]=mix(a.keeper[j],b.keeper[j],f)
    keeper.pose(...replayPose)
    const restore=(object,from,to)=>{
      object.position.set(mix(from[0],to[0],f),mix(from[1],to[1],f),mix(from[2],to[2],f))
      object.rotation.set(mix(from[3],to[3],f),mix(from[4],to[4],f),mix(from[5],to[5],f))
    }
    restore(puck,a.disc,b.disc)
    restore(stick,a.blade,b.blade)
    stick.visible=f<.5?a.stick:b.stick
    flex(netHit.x,netHit.y,Math.max(0,t-delay))
    goalLights(t,false)

    // A rink-side camera moves along the crease toward the scoring post.
    const portrait=clamp(1.24-ratio,0,1)
    const push=smooth(u)
    const height=.71+impact.y*.54+.14*portrait
    const lateral=2.45-.32*portrait+1.36*push+.045*a.skate
    replayCamera.aspect=ratio
    replayCamera.fov=2*Math.atan(Math.max(.317,.363/ratio))*180/PI
    replayCamera.position.set(side*lateral+a.playerX*.056,height+.24+.63*push,
      3.55-1.37*push+Math.min(1,a.playerZ/20)*.29)
    replayCamera.lookAt(impact.x*.31+replayPose[0]*.37,.43+.29*impact.y,
      .48+.24*Math.max(0,puck.position.z))
    replayCamera.updateProjectionMatrix()
    renderer.render(scene,replayCamera)
  }
  function draw(renderer,time,dt,still){
    if(!game)return
    const canvas=renderer.domElement
    const ratio=canvas.clientWidth/canvas.clientHeight
    camera.aspect=ratio
    if(still&&recording)clearReplay()
    if(replay){
      replay.elapsed+=dt
      if(replay.elapsed<replayLength){excludedTime+=dt;replayFrame(renderer,ratio);return}
      clearReplay()
    }
    if(result){
      settle+=dt
      if(settle>1.46){
        if(result==='goal'&&recording&&samples.length>2){
          excludedTime+=dt;startReplay();replayFrame(renderer,ratio);return
        }
        if(attempt===3){game=false;finish(goals,3);return}
        attempt++;ready()
      }
    }
    time-=excludedTime
    // Resolve the goalie's coverage at puck arrival, even when a slow frame
    // spans the entire wind-up. Draw the ice and reflection just once.
    let half
    const steps=Math.max(1,Math.ceil(dt*90)),step=dt/steps
    for(let n=0;n<steps;n++){
      updateSkater(step)
      half=Math.max(.166,.11/ratio)+smooth(clamp((16-playerZ)/11,0,1))*Math.max(.146,.123/ratio)
      view(half,still)
      tend(step,time-dt+(n+1)*step,still)
      fly()
      recordFrame()
    }
    shotEffects(still);scrape(time,still);hud()
    // Keep the exact aim point visible after a miss. A red centre means
    // the current line will clip a pipe or go wide, independent of saves.
    const aiming=shot<0&&!result
    const outside=Math.abs(aim.x)>=.876||aim.y>=1.203
    sight.position.copy(aim)
    sight.visible=aiming||((result==='post'||result==='miss')&&settle<1.08)
    center.color.set(outside?0xff4d3b:0xffd26d)
    center.opacity=outline.opacity=aiming?1:clamp((1.08-settle)*4,0,1)
    sight.scale.setScalar(Math.max(.9,playerZ*half*.25/Math.min(.8,Math.max(.68,ratio))))
    placeStick()
    goalLights(result==='goal'?settle:-1,still)
    renderer.render(scene,camera)
  }
  return {enter,draw,pointer,key,leave}
}
