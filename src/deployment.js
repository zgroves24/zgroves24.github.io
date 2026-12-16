import {indexed} from './geometry.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {lerp,smoothstep:ease}=T.MathUtils
const folded=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
const hatch=.28
const metal=(color,m=.77,r=.32)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
const lit=color=>new T.MeshBasicMaterial({color})

// Cut the opening in the launch vehicle's baked hull, before the first
// frame. The shutter and the payload ride in this bay from the pad.
function openHull(ship){
  ship.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material=o.material.clone()
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 slot;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float c=cos(.28),s=sin(.28);
        slot=vec3(c*position.x-s*position.z,position.y-99.,s*position.x+c*position.z);
      `)
      shader.fragmentShader='varying vec3 slot;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
        #include <clipping_planes_fragment>
        if(slot.z>2.5&&abs(slot.x)<2.29&&abs(slot.y)<.642)discard;
      `)
    }
  })
}

// Batch each finish once. The bay's moving parts retain separate pivots.
function fabrication(parent){
  const bins=new Map()
  function add(geo,material,x,y,z,angle=0,tilt=0){
    const g=indexed(geo)
    g.rotateZ(tilt);g.rotateY(angle);g.translate(x,y,z)
    if(!bins.has(material))bins.set(material,[])
    bins.get(material).push(g)
  }
  function box(material,x,y,z,w,h,d,angle=0,tilt=0){
    add(new T.BoxGeometry(w,h,d),material,x,y,z,angle,tilt)
  }
  function band(material,r,y,h,arc=1.095){
    add(new T.CylinderGeometry(r,r,h,70,1,true,-arc/2,arc),material,0,y,0)
  }
  function finish(){
    for(const [m,parts] of bins)parent.add(new T.Mesh(mergeGeometries(parts),m))
  }
  return {box,band,add,finish}
}
function payloadBay(frame){
  const shell=new T.Group(),shutter=new T.Group()
  frame.add(shell);shell.position.y=1;shell.add(shutter)
  const {box,band,add,finish}=fabrication(shell)
  const nickel=metal(0xadb4bb,.76,.42)
  const trim=metal(0xe5e9f4,.87,.23)
  const dark=metal(0x1d2638,.48,.52)
  const lining=metal(0x060a12,.07,.92)
  const gold=metal(0xe7a251,.64,.38)
  const cold=lit(0xa2d8ff),warm=lit(0xffa75d)

  box(lining,0,0,-.3,4.71,1.55,.14)
  for(const side of [-1,1]){
    box(lining,2.316*side,0,1.89,.086,1.43,4.14)
    box(dark,side*2.082,-.22,1.89,.13,.36,4.32)
    box(trim,side*2.082,-.075,1.99,.14,.04,4.36)
    box(gold,side*2.14,.28,1.92,.047,.045,4.08)
    box(lining,0,side*.671,1.88,4.63,.068,4.38)
    // Shaped ledge spans the opening from the inner tray to the rounded lip.
    const deck=new T.Shape()
    deck.moveTo(-2.28,3.64);deck.lineTo(2.28,3.64)
    for(let i=0;i<=48;i++){
      const x=2.28-i*4.56/48
      deck.lineTo(x,Math.sqrt(4.51**2-x*x))
    }
    deck.closePath()
    add(new T.ExtrudeGeometry(deck,{depth:.049,bevelEnabled:false}).rotateX(Math.PI/2),
      nickel,0,side*.628+.0245,0)
    for(const [r,y,h,m] of [[4.518,.699,.18,dark],[4.55,.665,.079,nickel],[4.563,.81,.032,trim],
      [4.534,.926,.086,nickel],[4.557,1.007,.023,dark],[4.51,1.826,.021,nickel]])band(m,r,side*y,h)
    const a=side*.547
    const post=(r,y,m,w,h,d)=>box(m,r*Math.sin(a),y,r*Math.cos(a),w,h,d,a)
    post(4.501,0,dark,.31,2.04,.157)
    post(4.589,0,nickel,.16,1.82,.064)
    for(let i=0;i<8;i++){
      post(4.625,-.73+.206*i,i%3===1?gold:dark,.085,.108,.022)
      add(new T.CylinderGeometry(.08,.08,.19,12),nickel,side*1.97,-.21,.49+i*.453,0,Math.PI/2)
    }
    for(let i=-15;i<=15;i++){
      const b=i*.0332
      const at=(r,y,m,w,h,d)=>box(m,r*Math.sin(b),y*side,r*Math.cos(b),w,h,d,b)
      at(4.557,.921,i%3?dark:trim,.066,.048,.03)
      if(i%5===0){
        at(4.565,.804,dark,.32,.154,.05)
        at(4.596,.804,i%10?warm:cold,.19,.032,.013)
        at(4.511,1.36,nickel,.072,.47,.024)
        at(4.534,1.51,dark,.051,.073,.037)
      }
    }
    // The segmented jambs span the angled corners without intersecting the tray.
    for(let j=0;j<12;j++)box(j%3?nickel:gold,side*2.25,-.55+.1*j,3.901,.084,.073,.16,.51*side)
  }
  // Flush access covers, seams, and small fasteners catch the rim light
  // in the close pass without becoming another texture over the vehicle.
  for(let k=0;k<4;k++){
    const angle=-Math.PI/2+.23+.63*k
    const c=Math.cos(angle),s=Math.sin(angle)
    for(const h of [-4,2]){
      for(const [r,depth,m] of [[.318,4.562,dark],[.297,4.576,nickel],[.208,4.586,dark],[.2,4.592,nickel]]){
        const cap=new T.CylinderGeometry(r,r,.012,40).rotateX(Math.PI/2)
        add(cap,m,s*depth,h,c*depth,angle)
      }
      for(let j=0;j<10;j++){
        const phi=j*Math.PI/5,offset=Math.sin(phi)*.257
        box(j%2?dark:trim,s*4.589+c*offset,h+.257*Math.cos(phi),c*4.589-s*offset,.028,.028,.022,angle)
      }
    }
  }
  finish()

  const door=fabrication(shutter)
  door.band(dark,4.474,0,1.32)
  for(let i=0;i<3;i++){
    const y=(i-1)*.42
    door.band(nickel,4.491,y,.398)
    door.band(dark,4.493,y+.197,.015)
    door.band(trim,4.495,y-.183,.026)
    for(const x of [-.43,-.399,.399,.43]){
      door.box(dark,4.49*Math.sin(x),y,4.49*Math.cos(x),.033,.31,.007,x)
    }
  }
  door.finish()
  const strip=new T.PointLight(0xc3e0ff,0,4.6)
  strip.position.set(-1,.42,3.95)
  shell.add(strip)
  return t=>{
    const opened=ease(t,1.48,2.36)*(1-ease(t,4.08,4.84))
    shutter.position.y=1.43*opened
    shutter.visible=opened<.998
    strip.intensity=1.71*opened*(1-ease(t,3.38,4.5))
  }
}

// A soft-edged, moving occlusion plane is attached to the hatch. Every
// rigid section of the folded satellite crosses it at the same depth.
function bayShadow(craft){
  const plane=new T.Vector4(0,0,0,1)
  const normal=new T.Vector3(),origin=new T.Vector3()
  const finishes=new Map()
  craft.traverse(o=>{
    if(!o.isMesh)return
    if(finishes.has(o.material)){o.material=finishes.get(o.material);return}
    const src=o.material,mat=src.clone()
    finishes.set(src,mat)
    mat.customProgramCacheKey=()=>src.customProgramCacheKey()+'-bay'
    mat.onBeforeCompile=shader=>{
      src.onBeforeCompile(shader)
      shader.uniforms.bayPlane={value:plane}
      shader.vertexShader='varying float exposureAtHatch;uniform vec4 bayPlane;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',`
          #include <project_vertex>
          exposureAtHatch=dot(bayPlane,modelMatrix*vec4(transformed,1.));
        `)
      shader.fragmentShader='varying float exposureAtHatch;\n'+shader.fragmentShader.replace(
        '#include <opaque_fragment>',`
          float opening=smoothstep(-.47,.46,exposureAtHatch);
          outgoingLight*=mix(vec3(.06,.112,.19),vec3(1.),opening);
          outgoingLight+=vec3(.06,.12,.18)*exp(-abs(exposureAtHatch-.16)*12.);
          #include <opaque_fragment>
        `)
    }
    o.material=mat
  })
  return (frame,t)=>{
    if(t>4.5){plane.set(0,0,0,1);return}
    frame.getWorldDirection(normal)
    frame.getWorldPosition(origin)
    plane.set(normal.x,normal.y,normal.z,-normal.dot(origin)-4.14)
  }
}

// This mount never detaches from the upper stage. Blend the tracking
// camera into a short orbit around the real hatch, then track the payload.
export function deployment(upper,craft,camera){
  openHull(upper.userData.hull)
  const mount=new T.Group()
  mount.rotation.y=hatch
  upper.add(mount)
  const shutter=payloadBay(mount),shade=bayShadow(craft)
  const origin=new T.Vector3(),focus=new T.Vector3(),local=new T.Vector3()
  const basis=new T.Quaternion(),inverse=new T.Quaternion(),view=new T.Quaternion(),goal=new T.Quaternion()
  const angles=new T.Euler(0,0,0,'ZXY')
  return (t,portrait,finalPosition,finalRotation,aim)=>{
    shade(mount,t)
    if(t>=8.55)return
    shutter(t)
    const chaseStart=-2.15
    if(t<chaseStart){craft.visible=false;return}
    const arc=ease(t,1.14,5.45)
    const locked=ease(t,2.12,3.35)
    const exit=ease(t,4.75,6.68)
    const coast=ease(t,5.32,8.55)
    const release=Math.max(0,t-2.15)
    const path=1.76+2.82*release+.94*release*release
    const away=ease(t,5.11,8.5)
    // Keep turning past the payload until the ship is behind the camera.
    const yaw=.28+.68*arc+1.43*away
    const pitch=.19+.71*arc-.71*away
    const bank=.056+.19*arc
    mount.getWorldPosition(origin)
    mount.getWorldQuaternion(basis)
    // Compute the starting bearing from this frame's actual chase camera.
    // Both turns and the dolly overlap engine cutoff.
    view.copy(camera.quaternion).invert().multiply(basis)
    goal.setFromEuler(angles.set(pitch,-yaw,bank))
    view.slerp(goal,ease(t,chaseStart,2.05))
    const close=6.35+portrait*6.36
    const approach=ease(t,chaseStart,2.22)**1.25
    const pull=(1.12+portrait*.7)*arc
    const distance=close*Math.pow(camera.position.distanceTo(aim)/close,1-approach)+pull+exit*(4.12+portrait*1.31)
    // Keep the moving chase target in hatch coordinates. Re-centering on
    // the ship here would cancel the final part of the separation move.
    focus.copy(aim).sub(origin).applyQuaternion(inverse.copy(basis).invert())
    focus.y+=ease(t,0,1.8)
    focus.z+=lerp(4.3*approach,path,locked)
    camera.quaternion.copy(view).invert().premultiply(basis)
    camera.position.copy(focus).applyQuaternion(basis).add(origin)
    camera.translateZ(distance)

    // The payload and planet share camera space. Project the actual rail
    // point into that space until the satellite has cleared the vehicle.
    craft.visible=t>=1.42
    local.set(0,1.123,path).sub(focus).applyQuaternion(view)
    local.z-=distance
    craft.position.copy(local).lerp(finalPosition,coast)
    craft.quaternion.copy(view).multiply(folded).slerp(finalRotation,coast)
  }
}
