import * as T from 'three'
import {satellite,phone,processor,campus,card,atlas,skybox} from './models.js'

const poses=[
  [-.24,.39,.49],[-.028,-.255,-.086],[.58,-.44,.52],[.22,-.50,0],[.035,-.17,.105],[0,0,0]
]
const factories=[satellite,phone,processor,campus,card,atlas]
export function createStage(canvas,handle,mobile,reduced,dialog,lost){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,80)
  camera.position.z=20
  scene.environment=skybox()
  scene.environmentIntensity=1.03
  const world=new T.Group(),spin=new T.Group()
  scene.add(world);world.add(spin)
  for(const [color,intensity,x,y,z] of [[0xfff2dd,2.6,4,6,4],[0xffc078,4.3,3,5,-5],[0x94bdff,1.38,-5,-1,1]]){
    const lamp=new T.DirectionalLight(color,intensity)
    if(x===4){
      lamp.castShadow=true
      lamp.shadow.mapSize.set(1024,1024)
      Object.assign(lamp.shadow.camera,{left:-4,right:4,bottom:-4,top:4,near:.2,far:19})
      lamp.shadow.normalBias=.009;lamp.shadow.bias=-.00035
    }
    lamp.position.set(x,y,z);scene.add(lamp)
  }
  scene.add(new T.HemisphereLight(0xd5e7ff,0x855f4b,.72))
  const models=[]
  let expanded=0,goal=0
  let active,index=0,frame=0,previous=0,start=0,time=0,drag,dead=false
  let yaw=0,pitch=0,targetY=0,targetX=0,mx=0,my=0
  const request=()=>{if(!frame&&!dead&&!document.hidden&&!dialog.open)frame=requestAnimationFrame(tick)}
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,small=mobile.matches
    const dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(3200000/(w*h)))
    renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
    const x=small?(index?.5:.558):(index?.70:.64)
    let y=small?(index===1?.596:index===0?.619:.587):(index===1?.433:index?.436:.447)
    let unit=small?(index?Math.min(w/8.7,(h-110)/(index===1?14.4:15.8)):Math.min(w/13.25,(h-110)/19.8)):
                         (index?Math.min(w/13,h/(index===1?9.35:10.2)):Math.min(w/17.9,h/9.95))
    if(small&&index){
      const copy=document.querySelector('#copy')
      const safeTop=copy.offsetTop+copy.offsetHeight+14
      const safeBottom=h-176
      y=(safeTop+safeBottom)/(2*h)
      unit=Math.min(unit*1.17,Math.max(18,(safeBottom-safeTop)/7))
      handle.style.top=safeTop+'px'
    }else handle.style.top=''
    camera.fov=2*Math.atan(h/(40*unit))*180/Math.PI
    camera.setViewOffset(w,h,w*(.5-x),h*(.5-y),w,h)
    camera.updateProjectionMatrix();request()
  }
  function tick(now){
    frame=0
    if(dead||document.hidden||dialog.open||!active)return
    const still=reduced.matches
    const dt=Math.min(.05,(now-previous)/1000)
    if(!still&&now-previous<30){request();return}
    previous=now
    if(!still)time+=dt
    const ease=still?1:1-Math.exp(-dt*10)
    yaw+=(targetY-yaw)*ease;pitch+=(targetX-pitch)*ease
    const t=still?1:Math.min(1,(now-start)/920)
    const offset=Math.pow(1-t,4)
    const float=still||drag?0:index===0?.46:1
    spin.rotation.set(pitch+float*(Math.sin(time*.48)*.042+my*.15),
      yaw+float*(Math.sin(time*.39)*.082+mx*.23)-offset*1.31,0,'YXZ')
    world.position.y=float*.068*Math.sin(time*.96)-offset*.48
    world.position.x=offset*3
    world.scale.setScalar(1-offset*.42)
    if(index===3)active.rotation.y=-.50+float*.21*Math.sin(time*.38)
    expanded+=(goal-expanded)*ease
    if(index===2){
      active.userData.open(expanded)
      active.rotation.x=.58+.34*expanded
      world.position.y+=.68*expanded
    }
    active.userData.animate?.(time,still?1:ease*.45)
    if(active.userData.failed){dead=true;canvas.hidden=true;lost();return}
    if(active.userData.loading){renderer.clear();return}
    renderer.render(scene,camera)
    document.body.classList.add('ready')
    if(!still)request()
  }
  function reset(){
    targetX=targetY=mx=my=0;document.body.classList.remove('turned');request()
  }
  function show(i){
    document.body.classList.remove("ready")
    index=i;goal=expanded=0
    if(active)spin.remove(active)
    const first=!active
    active=models[i]??=factories[i](request)
    spin.add(active)
    if(!i)active.traverse(o=>{if(o.isMesh)o.receiveShadow=o.castShadow=true})
    active.rotation.set(...poses[i],'ZYX')
    start=first?-2000:performance.now()
    yaw=pitch=0;drag=null;reset();resize()
  }
  function turn(x,y){
    targetX+=y;targetY+=x
    document.body.classList.toggle('turned',Math.abs(targetX)+Math.abs(targetY)>.25)
    request()
  }
  handle.onpointerdown=e=>{
    if(e.button!==0)return
    handle.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,distance:0}
  }
  handle.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    const gain=mobile.matches?.013:.0075
    drag.distance+=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)
    turn((e.clientX-drag.x)*gain,(e.clientY-drag.y)*gain)
    drag.x=e.clientX;drag.y=e.clientY
  }
  const ray=new T.Raycaster()
  handle.onpointerup=e=>{
    if(drag?.id!==e.pointerId||drag.distance>6)return
    const r=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
    if(ray.intersectObject(active,true).length)handle.dispatchEvent(new Event('inspect'))
  }
  handle.onlostpointercapture=()=>{drag=null;request()}
  handle.ondblclick=e=>{if(e.target===handle)reset()}
  const observer=new ResizeObserver(resize);observer.observe(canvas)
  const copy=document.querySelector('#copy')
  if(copy)observer.observe(copy)
  document.addEventListener('visibilitychange',request)
  dialog.addEventListener('close',request)
  reduced.addEventListener('change',()=>{mx=my=0;request()})
  canvas.addEventListener('webglcontextlost',()=>{
    dead=true;observer.disconnect();canvas.hidden=true;lost()
  })
  return {show,select(i){reset();active?.userData.select?.(i)},flip(){targetY+=Math.PI;request()},open(v){goal=Number(v);request()},hover(x,y){mx=x;my=y},screen(i){active?.userData.screen?.(i);request()},
    key(k){if(k==='Enter'||k==='Escape')reset()
      else turn(k==='ArrowRight'?.28:k==='ArrowLeft'?-.28:0,k==='ArrowDown'?.28:k==='ArrowUp'?-.28:0)}}
}
