import * as T from 'three'
import {phone,campus,card,atlas,skybox} from './models.js'
import {createArrival} from './arrival.js'
import {createRink} from './rink.js'
import {createStudio} from './studio.js'
import {createPad} from './world.js'
import {stride} from './stride.js'

const poses=[
  [-.49,.34,.52],[-.045,-.26,-.096],[0,1.08,0],[.127,-.23,0],[.034,-.18,.098],[0,0,0],[0,0,0],[-.34,-.58,-.94],[0,0,0]
]
// Entry yaw, roll, horizontal and vertical travel, initial scale and duration.
const entries=[null,[.72,.19,.12,-1.5,.86,890],[0,0,0,0,.99,880],[-.47,0,0,-1.3,.87,1260],
  [Math.PI*1.47,-.36,.85,.12,.55,1340],[.12,0,0,0,.93,980],null,[-.14,.21,-9,-3.6,.42,1800],[.48,0,0,-1.15,.94,1160]]
const factories=[null,phone,stride,campus,card,atlas,null,null,null]
export function createStage(canvas,handle,mobile,reduced,reader,lost){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,1,90)
  camera.position.z=26
  scene.environment=skybox()
  scene.environmentIntensity=.9
  const world=new T.Group(),spin=new T.Group()
  scene.add(world);world.add(spin)
  const lights=[]
  for(const [color,intensity,x,y,z] of [[0xfff2dd,2.55,4,6,4],[0xffc078,4.3,3,5,-5],[0x94bdff,1.38,-5,-1,1]]){
    const lamp=new T.DirectionalLight(color,intensity)
    if(x===4){
      lamp.castShadow=true
      lamp.shadow.mapSize.set(1536,1536)
      Object.assign(lamp.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:19})
      lamp.shadow.normalBias=.006;lamp.shadow.bias=-.00018
    }
    lights.push(lamp);lamp.position.set(x,y,z);scene.add(lamp)
  }
  scene.add(new T.HemisphereLight(0xd5e7ff,0x855f4b,.55))
  const models=[]
  let launch,game,paused=false,gameTime=0
  let rink,studio,arrival,deploying=false
  const onPad=()=>index===6
  let active,index=0,frame=0,previous=0,start=0,time=0,drag,dead=false
  let yaw=0,pitch=0,targetY=0,targetX=0,mx=0,my=0,zoom=1,targetZoom=1
  // Protect input latency under sustained GPU load. A short burst
  // of shader compilation alone shouldn't lower the resolution.
  let quality=1,slow=0,fast=0
  function adapt(ms){
    if(!game&&!onPad()&&index!==0)return
    if(ms>250||ms<14||paused||reduced.matches)return
    slow=ms>30?slow+1:Math.max(0,slow-1)
    fast=ms<19?fast+1:0
    if(slow>=16&&quality>.65){
      quality=Math.max(.65,quality-.15);slow=fast=0;resize()
    }else if(fast>=150&&quality<1){
      quality=Math.min(1,quality+.1);fast=slow=0;resize()
    }
  }
  const inClub=()=>index===3&&canvas.parentElement?.id==='club-tower'
  const request=()=>{if(!frame&&!dead&&!document.hidden&&(reader.hidden||inClub()))frame=requestAnimationFrame(tick)}
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight,small=mobile.matches
    if(!w||!h)return
    // Keep the reflection pass and the sky shader within a mobile GPU budget.
    const budget=game?(small?1250000:2600000):3900000
    const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(budget/(w*h)))*quality
    if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setSize(w,h,false)
    if(game||!index||index>=7||onPad()||(!inClub()&&(!reader.hidden||document.body.dataset.mode!=='scene'))){request();return}
    const c=canvas.getBoundingClientRect(),r=inClub()?c:handle.getBoundingClientRect()
    const x=r.left+r.width/2-c.left,y=r.top+r.height/2-c.top
    const dim=[[17.8,11.8],[3.6,6.3],[5.2,6.4],[7.5,7.85],[5.12,6.76],[5.85,5.95],[76,142],[7.55,6.86],[8.8,7.25]][index]
    let unit=Math.min(r.width/dim[0],r.height/dim[1])

    camera.fov=2*Math.atan(h/(52*unit))*180/Math.PI
    camera.setViewOffset(w,h,w*.5-x,h*.5-y,w,h)
    camera.updateProjectionMatrix()
    request()
  }
  // Exercise the actual screen shaders (including normally hidden meshes)
  // before ignition. The next pad draw overwrites this miniature viewport
  // in the same frame. No render target or extra canvas is allocated.
  let flightReady=false,nightReady=false,pendingLift,night
  function earthTexture(){
    if(!night){
      night=new T.TextureLoader().load('./assets/orbit/night.webp',request)
      night.wrapS=T.RepeatWrapping
      night.anisotropy=4
    }
    return night
  }
  function prepareFlight(){
    if(flightReady&&(nightReady||!night.image))return
    const box=renderer.getViewport(new T.Vector4())
    renderer.setViewport(0,0,96,60)
    try{
      if(!flightReady)for(const sec of [0,.6,1,4,6,8.3,10.8])launch.draw(renderer,time,0,false,sec)
      arrival.enter()
      for(const dt of [0,3.4,5.2])arrival.draw(renderer,time,dt,false)
      nightReady=!!night.image
      flightReady=true
    }finally{
      arrival.enter()
      renderer.setViewport(box)
    }
  }
  function tick(now){
    frame=0
    if(dead||document.hidden||(!reader.hidden&&!inClub())||(!active&&!game))return
    const still=reduced.matches
    const dt=Math.min(game ? .12 : (index===0||deploying) ? .13 : .05,(now-previous)/1000)
    if(!still&&now-previous<14){request();return}
    adapt(now-previous)
    previous=now
    if(!still)time+=dt
    if(game){
      if(!paused){
        gameTime+=dt
        game.draw(renderer,gameTime,dt,still)
        request()
      }else game.draw(renderer,gameTime,0,still)
      return
    }
    if(index===8){
      studio.draw(renderer,time,dt,still)
      document.body.classList.add('ready')
      if(!still)request()
      return
    }
    // One continuous shot. Keep the last upper-stage frame on screen while
    // the bay renderer takes over. No route change, poster or canvas reset.
    if(!index||deploying){
      const progress=arrival.draw(renderer,time,dt,still)
      document.body.classList.add('ready')
      if(deploying)canvas.dispatchEvent(new CustomEvent('arrival',{detail:progress}))
      if(!still)request()
      return
    }
    if(onPad()){
      if(!still)prepareFlight()
      // A cold deep link may reach the pad before Earth has decoded.
      // Keep ignition, the engine cue and the flight clock together.
      if(pendingLift&&(nightReady||now>=pendingLift.deadline)){
        launch.lift()
        pendingLift.ignition?.()
        pendingLift=null
      }
      if(launch.draw(renderer,time,dt,still)){
        deploying=true
        arrival.enter()
        active=arrival
      }
      document.body.classList.add('ready')
      if(!still||deploying||launch.active())request()
      return
    }
    const ease=still?1:1-Math.exp(-dt*9)
    yaw+=(targetY-yaw)*ease;pitch+=(targetX-pitch)*ease;zoom+=(targetZoom-zoom)*ease
    const [turn,bank,dx,dy,scale,duration]=entries[index]
    const t=still?1:T.MathUtils.clamp((now-start)/duration,0,1)
    const offset=Math.pow(1-t,3)
    const float=still||drag||index===5||index===6||index===2?0:1
    spin.rotation.set(pitch+float*(Math.sin(time*.48)*.038+my*.15),
      yaw+float*(Math.sin(time*.39)*.084+mx*.23)+offset*turn,offset*bank,'YXZ')
    world.position.y=float*.052*Math.sin(time*.96)+offset*dy

    world.position.x=offset*dx
    world.scale.setScalar((1-offset*(1-scale))*zoom)
    if(index===3)active.rotation.y=-.21+float*.115*Math.sin(time*.38)
    active.userData.animate?.(time,still?1:ease*.55,t,dt,still)
    if(active.userData.failed){dead=true;canvas.hidden=true;lost();return}
    if(active.userData.loading){renderer.clear();start=now;return}
    const lens=camera
    renderer.render(scene,lens)
    active.userData.project?.(lens)
    document.body.classList.add('ready')
    if(!still||active.userData.playing?.())request()
  }
  function reset(){
    if(!index)arrival?.reset()
    if(index===8)studio?.reset()
    targetX=targetY=mx=my=0;targetZoom=1;document.body.classList.remove('turned');request()
  }
  const touches=new Map()
  function show(i){
    touches.clear()
    pendingLift=null
    const arrived=i===0&&deploying
    deploying=false
    if(arrived){
      index=0;drag=null
      request()
      return
    }
    document.body.classList.remove('ready')
    index=i
    if(i!==0&&i!==6){quality=1;slow=fast=0}
    if(active?.isObject3D)spin.remove(active)
    leave()
    drag=null
    if(index===7||(index===3&&!inClub()&&!document.body.classList.contains('quad'))){
      active=null
      document.body.classList.add('ready')
      return
    }
    if(index===8){
      earthTexture()
      studio??=createStudio(scene.environment,request)
      active=studio;studio.enter();resize();return
    }
    if(!index){
      arrival??=createArrival(scene.environment,request,earthTexture())
      active=arrival;arrival.finish();previous=performance.now()
      drag=null;resize();return
    }
    if(onPad()){
      // Prepare the next set while the rocket is on the pad.
      arrival??=createArrival(scene.environment,request,earthTexture())
      // Reuse the same GPU texture on both sides of the camera handoff.
      launch??=createPad(scene.environment,night)
      active=launch
      launch.enter(i);drag=null;resize();return
    }
    active=models[i]??=factories[i](request)
    spin.add(active)
    active.rotation.set(...poses[i],'ZYX')
    lights[0].position.set(4,6,5)
    if(i===2)active.userData.open(false)
    lights[0].intensity=i===3?1.72:2.55
    lights[1].intensity=i===3?2.2:4.3
    start=performance.now();zoom=1
    yaw=pitch=0;drag=null;reset();resize()
  }
  function turn(x,y,roll=0){
    if(!index){
      arrival.move(x,y,roll)
      document.body.classList.add('turned')
      return
    }
    if(index===8||onPad()){active.move(x,y);request();return}
    targetX=T.MathUtils.clamp(targetX+y,-1.34,1.34)
    targetY+=x
    document.body.classList.toggle('turned',Math.abs(targetX)+Math.abs(targetY)>.25)
    request()
  }
  handle.onpointerdown=e=>{
    if(e.button!==0||game)return
    handle.setPointerCapture(e.pointerId)
    if(!index&&e.pointerType==='touch')touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,distance:0}
  }
  handle.onpointermove=e=>{
    if(!index&&touches.has(e.pointerId)){
      const point=touches.get(e.pointerId)
      if(touches.size===2){
        const other=[...touches.values()].find(p=>p!==point)
        const a=point.x-other.x,b=point.y-other.y
        const c=e.clientX-other.x,d=e.clientY-other.y
        const oldLength=Math.hypot(a,b),newLength=Math.hypot(c,d)
        if(oldLength>12&&newLength>12){
          turn(0,0,Math.atan2(b*c-a*d,a*c+b*d))
          if(document.body.classList.contains('detail')){
            const input=document.querySelector('#magnify')
            targetZoom=T.MathUtils.clamp(targetZoom*newLength/oldLength,.65,2)
            input.value=Math.round(targetZoom*100)
            arrival.zoom(targetZoom)
          }
        }
        point.x=e.clientX;point.y=e.clientY
        return
      }
      point.x=e.clientX;point.y=e.clientY
    }
    if(drag?.id!==e.pointerId)return
    const gain=!index?Math.PI/Math.max(180,handle.clientWidth*.54):(mobile.matches?.013:.0075)/zoom*(index===5?.32:1)
    drag.distance+=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)
    if(!index&&e.shiftKey)turn(0,0,-(e.clientX-drag.x)*gain)
    else turn((e.clientX-drag.x)*gain,(e.clientY-drag.y)*gain)
    drag.x=e.clientX;drag.y=e.clientY
  }
  const ray=new T.Raycaster()
  handle.onpointerup=e=>{
    if(drag?.id!==e.pointerId||drag.distance>6)return
    if(index===8){handle.dispatchEvent(new Event("inspect"));return}
    if(!index||onPad()||!active)return
    const r=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
    const hit=ray.intersectObject(active,true)[0]
    if(hit)handle.dispatchEvent(new CustomEvent('inspect',{detail:{display:hit.object===active.userData.display,uv:hit.uv}}))
  }
  handle.onlostpointercapture=e=>{
    touches.delete(e.pointerId)
    const [next]=touches
    drag=next?{id:next[0],...next[1],distance:10}:null
    request()
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);observer.observe(handle)
  document.addEventListener('visibilitychange',request)

  reduced.addEventListener('change',()=>{mx=my=0;request()})
  canvas.addEventListener('webglcontextlost',()=>{
    dead=true;observer.disconnect();canvas.hidden=true;lost()
  })
  function leave(){
    game?.leave();game=null;paused=false
  }
  function startGame(done,cue){
    leave()
    gameTime=0
    game=rink??=createRink(scene.environment)
    game.enter('hockey',done,cue)
    paused=true
    previous=performance.now();resize();request()
  }
  return {show,reset,startGame,leave,
    finish(){pendingLift=null;arrival?.finish();request()},
    pause(value){paused=value;previous=performance.now();request()},
    move(x,y,pressed){if(!paused)game?.pointer(x,y,pressed)},
    steer(k,down){if(!paused||!down)game?.key(k,down)},
    bells(audio){models[3]?.userData.bells(audio);request()},
    role(n){studio?.select(n);request()},
    edition(n){active?.userData?.edition?.(n);request()},
    collect(){active?.userData?.collect?.()},
    peak(){return active?.userData?.peak?.()},
    lift(ignition){
      pendingLift={ignition,deadline:performance.now()+1600}
      request()
    },
    select(i){reset();active?.userData?.select?.(i)},flip(){targetY=Math.round(targetY/Math.PI)*Math.PI+Math.PI;targetX=0;request()},
    zoom(v){targetZoom=v;if(!index)arrival?.zoom(v);request()},open(v){active?.userData?.open?.(v);request()},hover(x,y){mx=x;my=y},screen(i,on){active?.userData?.screen?.(i,on);request()},
    key(k){if(k==='Enter'||k==='Escape')reset()
      else if(!index&&['q','e'].includes(k))turn(0,0,k==='q'?.22:-.22)
      else turn(k==='ArrowRight'?.28:k==='ArrowLeft'?-.28:0,k==='ArrowDown'?.28:k==='ArrowUp'?-.28:0)}}
}
