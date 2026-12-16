import * as T from 'three'
import {satellite} from './models.js'
import {deployment} from './deployment.js'

const rad=Math.PI/180, R=800
const {lerp}=T.MathUtils
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)

// The lens, solar disc, atmosphere and the surface share one apparent
// angular radius. This keeps the sunrise on the horizon as the camera banks.
const atmosphere=`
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
  }`

const space=atmosphere+`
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
  }`

const terrain=atmosphere+`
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
  }`

function noiseMap(){
  let seed=952
  const bytes=new Uint8Array(256*256*4)
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    bytes[i]=seed>>>24
  }
  const map=new T.DataTexture(bytes,256,256)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}

// Preserve each cell and rail's dimensions as the five leaves unfold.
// The wing meshes are batched by finish, in hinge order, in satellite().
function hinges(craft){
  const wings=craft.children.slice(0,2)
  const width=1.78
  const leaves=wings.map(wing=>{
    const side=Math.sign(wing.position.x)
    const sections=Array.from({length:5},()=>new T.Group())
    for(const layer of [...wing.children]){
      const shape=layer.geometry
      for(let i=0;i<5;i++){
        const panel=new T.BufferGeometry()
        for(const [name,attribute] of Object.entries(shape.attributes)){
          const span=attribute.array.length/5
          panel.setAttribute(name,new T.BufferAttribute(attribute.array.slice(i*span,(i+1)*span),attribute.itemSize))
        }
        panel.translate(-side*i*width,0,0)
        sections[i].add(new T.Mesh(panel,layer.material))
      }
      wing.remove(layer)
      shape.dispose()
    }
    wing.add(...sections)
    return {sections,side,wing}
  })
  return (t,rest)=>{
    for(const {sections,side,wing} of leaves){
      const lag=side<0?.045:0
      // Fold back over the bus for the narrow bay. The complete packet
      // first swings clear, then the five rigid leaves open like a concertina.
      const swing=ease(t-lag,.01,.94)
      const unfolding=ease(t-lag,.94,2.88)
      wing.position.z=-.272*(1-swing)
      wing.rotation.x=(.28+.13*Math.sin(2.88+rest*.4))*unfolding
      let x=0,z=0
      sections.forEach((section,i)=>{
        const amplitude=(i%2?-1:1)*(Math.PI/2-.037)
        const angle=((1-swing)*Math.PI/2+amplitude)*(1-ease(t-lag,.94+i*.072,2.59+i*.072))
        section.position.set(x,0,z)
        section.rotation.y=side*angle
        x+=side*width*Math.cos(angle)
        z-=width*Math.sin(angle)
      })
    }
  }
}

export const arrivalDuration=8.6
const duration=arrivalDuration,prelude=duration-3.2
export function createArrival(env,request,map){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.15,3200)
  const mobile=matchMedia('(max-aspect-ratio:11/10),(max-width:830px)')
  const center=new T.Vector3(),lens=new T.Vector2(),sun=new T.Vector2()
  const uniforms={bank:{value:0},center:{value:center},lens:{value:lens},sun:{value:sun},radius:{value:0},day:{value:0},
    settled:{value:0},portrait:{value:0},clock:{value:0},grain:{value:noiseMap()},night:{value:map}}
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:space,uniforms,depthWrite:false,depthTest:false
  }))
  sky.frustumCulled=false;sky.renderOrder=-100
  const planet=new T.Group()
  planet.add(new T.Mesh(new T.SphereGeometry(R,256,160),new T.ShaderMaterial({
    vertexShader:`
      varying vec2 v; varying vec3 view;
      void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);view=p.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader:terrain,uniforms
  })))
  const craft=satellite(),unfold=hinges(craft)
  // Use the cells' thin glass coating to catch a long reflection of the
  // horizon. The glint follows the panel normal as each array unfolds.
  craft.traverse(part=>{
    if(!part.isMesh||!part.material.map)return
    const film=part.material=part.material.clone()
    film.color.set(0x689dd5)
    film.metalness=.65;film.roughness=.24
    film.onBeforeCompile=shader=>{
      shader.uniforms.dawn=uniforms.day
      shader.fragmentShader='uniform float dawn;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        float band=dot(reflected,normalize(vec3(.97,-.16,.045)));
        float amber=exp(-abs(band-.661)*27.);
        float ice=exp(-abs(band-.323)*12.);
        outgoingLight+=diffuseColor.rgb*ice*1.45;
        outgoingLight+=vec3(1.,.49,.095)*amber*dawn*.64;
        #include <opaque_fragment>
      `)
    }
  })
  scene.environment=env
  scene.environmentIntensity=.85
  const key=new T.DirectionalLight(0xffd393,3.5),edge=new T.DirectionalLight(0xffa649,5)
  const skyFill=new T.DirectionalLight(0x93c7ff,1.5)
  key.position.set(4,-1,3);edge.position.set(2,-3,-3);skyFill.position.set(-3,4,3)
  scene.add(sky,planet,craft,key,edge,skyFill,new T.HemisphereLight(0xffffff,0x5275af,.4))

  const deploy=deployment(scene,craft)
  const orbitPosition=new T.Vector3(),orbitRotation=new T.Quaternion()
  const orientation=new T.Euler(0,0,0,'ZYX')
  let age=0,zoomFactor=1
  // Accumulate turns about the screen axes. Incremental quaternions avoid
  // angle limits and keep both axes usable even after a full somersault.
  const spin=new T.Quaternion(),delta=new T.Quaternion(),axis=new T.Vector3()
  const corner=new T.Vector3()
  function reset(){spin.identity();zoomFactor=1;request?.()}
  function enter(){age=0;reset()}
  function finish(){age=duration;reset()}
  function zoom(v){zoomFactor=v;request?.()}
  function move(x,y,roll=0){
    const angle=Math.hypot(x,y,roll)
    if(angle<1e-8)return
    axis.set(y,x,roll).multiplyScalar(1/angle)
    spin.premultiply(delta.setFromAxisAngle(axis,angle)).normalize()
    request?.()
  }
  // Project the tips and the body into the viewport. As the panels turn
  // vertical, back up enough to stay clear of the copy and screen edges.
  function fit(x,y,scale,depth,detail,small){
    const left=detail||small?-.94:-.12,right=.955
    const top=detail?.92:small?.31:.81,bottom=detail?-.77:-.84
    for(const side of [-1,1])for(const up of [-1,1])for(const face of [-1,1]){
      corner.set(side*10.96,up*.80,face*.38).multiplyScalar(scale).applyQuaternion(orbitRotation)
      const u=corner.x/lens.x,v=corner.y/lens.y
      depth=Math.max(depth,(u+right*corner.z)/(right-x),(-u-left*corner.z)/(x-left),
        (v+top*corner.z)/(top-y),(-v-bottom*corner.z)/(y-bottom))
    }
    return depth
  }
  function draw(renderer,time,dt,still){
    const {width:w,height:h}=renderer.domElement
    const aspect=w/h,small=mobile.matches
    age=still?duration:age+dt
    const t=Math.max(0,age-prelude)
    const bank=ease(age,1.96,8.28),rest=Math.max(0,age-duration)
    const fov=lerp(50,44,bank)
    camera.aspect=aspect;camera.fov=fov;camera.updateProjectionMatrix()
    const f=Math.tan(fov*.5*rad)
    lens.set(f*aspect,f)
    // Match the upper stage's last frame. As the camera turns around
    // the folded satellite, the solar disc grazes the limb behind it.
    const distance=lerp(1.225,1.77,bank)
    const radius=Math.asin(1/distance)
    const roll=lerp(.28,small?.22:.169,bank)
    const tilt=radius+lerp(.034,small?.174:.123,bank)
    center.set(Math.sin(tilt)*Math.sin(roll),-Math.sin(tilt)*Math.cos(roll),-Math.cos(tilt))
    const latitude=lerp(.275,small?.216:.19,bank)
    const longitude=lerp(-80,-104.7,bank)+Math.sin(rest*.073)*2.9
    planet.position.copy(center).multiplyScalar(distance*R)
    planet.rotation.set(latitude-tilt,-(longitude+90)*rad,roll,'ZXY')
    const initialX=.47*Math.min(aspect,1.32)-.74
    const sx=lerp((initialX*.932-.0723)*.933,Math.min(.55,lens.x*(small?.47:.638)),bank)
    const cos2=1-1/(distance*distance),k=center.x*sx-center.z
    const a=center.y*center.y-cos2,b=2*center.y*k,c=k*k-cos2*(1+sx*sx)
    const horizon=(-b-Math.sqrt(Math.max(0,b*b-4*a*c)))/(2*a)
    const dawn=ease(t,1.27,2.83)
    sun.set(sx,lerp((initialX*.362+.1865)*.933,horizon+lerp(-.022,.012,dawn),ease(age,.32,5.76)))
    const day=1-.84*ease(age,1.69,5.89)+.84*dawn
    uniforms.radius.value=radius;uniforms.day.value=day;uniforms.bank.value=ease(age,0,4.67)
    uniforms.clock.value=age;uniforms.portrait.value=small?1:0;uniforms.settled.value=ease(t,1.96,2.93)
    const portrait=ease(1.17-aspect,0,.75)
    const pose=ease(t,0,duration-prelude)
    const detail=document.body.classList.contains('detail')
    const span=detail?.88:small?Math.min(1.04,.81/aspect):Math.min(.568,1/aspect)
    const scale=.83
    const x=detail?0:(small?.003:.438)*pose+Math.sin(rest*.24)*.015
    const y=detail?.065:(small?-.22:.205)*pose+Math.sin(rest*.35)*.017
    orientation.set(-.55,.382,(small?Math.min(.68,.325/aspect):.436)+.028*Math.sin(rest*.26),'ZYX')
    orbitRotation.setFromEuler(orientation).premultiply(spin)
    const distanceAtRest=scale*10.95/(span*lens.x)
    // Blend to the fitted framing as the last hinge opens.
    const fitted=pose>.01?fit(x,y,scale,distanceAtRest,detail,small):distanceAtRest
    const z=lerp(distanceAtRest,fitted,ease(t,1.25,3.08))/zoomFactor
    craft.scale.setScalar(scale)
    orbitPosition.set(x*lens.x*z,y*lens.y*z,-z)
    unfold(t,rest)
    deploy(age,portrait,orbitPosition,orbitRotation)
    const handoff=ease(age,0,1.97)
    scene.environmentIntensity=lerp(1.04,.85,handoff)
    key.intensity=(.74+2.01*dawn)*handoff
    edge.intensity=day*7.2*handoff
    skyFill.intensity=1.5*handoff
    renderer.render(scene,camera)
    return Math.min(1,age/duration)
  }
  return {enter,finish,draw,move,reset,zoom}
}
