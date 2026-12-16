import * as T from 'three'

// Outlines follow the proportions of assets/isg/isg-logo-trimmed.png.
// Use curves, including the counters, so light can travel over real bevels.
function outlines(mode){
  const shapes=[]
  const w=[498,334,544][mode],h=[350,218,196][mode]
  const scale=Math.min(10/w,6.88/h)
  let path,shape
  const x=v=>(v-w/2)*scale,y=v=>(h/2-v)*scale
  function start(a,b,hole=false){
    if(hole){
      path=new T.Path()
      shape.holes.push(path)
    }else{
      path=shape=new T.Shape()
      shapes.push(shape)
    }
    path.moveTo(x(a),y(b))
  }
  function line(...p){
    for(let i=0;i<p.length;i+=2)path.lineTo(x(p[i]),y(p[i+1]))
  }
  function curve(a,b,c,d,e,f){path.bezierCurveTo(x(a),y(b),x(c),y(d),x(e),y(f))}
  if(mode===0){
    start(42,0)
    line(79,0,79,36,110,24,122,59,90,69,110,98,80,118,61,91,42,118,12,98,32,69,0,59,11,24,42,36,42,0)
    start(14,141)
    line(97,141,97,299,120,299,120,349,14,349,14,299,37,299,37,190,14,190,14,141)
    start(277,147)
    curve(263,142,241,139,220,139)
    curve(167,139,141,167,141,201)
    curve(141,249,180,258,206,268)
    curve(226,275,231,280,231,289)
    curve(231,303,217,305,201,302)
    line(191,300,189,278,143,278,143,339)
    curve(159,346,188,350,207,350)
    curve(258,350,286,325,286,285)
    curve(286,241,253,229,223,218)
    curve(204,211,196,207,196,198)
    curve(196,186,209,183,222,185)
    line(231,187,234,208,277,208,277,147)
    start(478,148)
    curve(452,141,433,139,412,139)
    curve(345,139,302,183,302,248)
    curve(302,317,341,350,403,350)
    curve(437,350,460,345,478,338)
    line(478,230,402,230,402,271,426,275,426,298)
    curve(419,301,413,301,406,301)
    curve(378,301,359,280,359,246)
    curve(359,207,381,188,410,188)
    line(431,190,434,213,478,213,478,148)
    // The registered mark is another machined part, offset from the G.
    const mark=new T.Shape()
    mark.absarc(x(505),y(157),15*scale,0,Math.PI*2,false)
    const inner=new T.Path()
    inner.absarc(x(505),y(157),11.9*scale,0,Math.PI*2,true)
    mark.holes.push(inner);shapes.push(mark)
    start(500,150);line(506,150);curve(512,150,513,156,509,159)
    line(512,164,508,164,505,159,503,159,503,164,500,164,500,150)
    start(503,153,true);line(503,156,506,156);curve(509,156,509,153,506,153);line(503,153)
  }else if(mode===1){
    start(0,218);line(81,0,155,0,236,218,175,218,161,177,75,177,61,218,0,218)
    start(89,133,true);line(147,133,118,49,89,133)
    start(263,0);line(329,0,329,218,263,218,263,0)
  }else{
    for(const a of [-13,367]){
      start(a,194);line(a,50,a+44,50,a+44,69)
      curve(a+56,53,a+75,46,a+98,46)
      curve(a+139,46,a+164,67,a+164,109)
      line(a+164,194,a+117,194,a+117,116)
      curve(a+117,94,a+106,85,a+87,85)
      curve(a+66,85,a+47,98,a+47,123)
      line(a+47,194,a,194)
    }
    start(259,0)
    curve(304,0,333,21,333,52)
    curve(333,73,324,84,305,92)
    curve(327,98,342,114,342,139)
    curve(342,174,310,196,259,196)
    curve(208,196,176,174,176,139)
    curve(176,114,191,98,213,92)
    curve(194,84,185,73,185,52)
    curve(185,21,214,0,259,0)
    for(const [v,a,b] of [[54,28,20],[135,34,23]]){
      const hole=new T.Path()
      hole.absellipse(x(259),y(v),a*scale,b*scale,0,Math.PI*2,true)
      shape.holes.push(hole)
    }
  }
  return shapes
}

function machined(shapes,index,uniforms){
  const geometry=new T.ExtrudeGeometry(shapes,{
    curveSegments:22,depth:1.12,bevelEnabled:true,bevelSegments:5,bevelSize:.022,bevelThickness:.036
  })
  geometry.translate(0,0,-.56)
  // A polished front, graphite wells and individually illuminated fiber
  // layers share a continuous surface. Highlights shift with the viewing ray.
  const metal=new T.ShaderMaterial({
    uniforms:{...uniforms,mode:{value:index}},
    vertexShader:`
      varying vec3 p,n,eye;
      void main(){
        p=position;
        vec4 q=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-q.xyz;
        gl_Position=projectionMatrix*q;
      }`,
    fragmentShader:`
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
      }`
  })
  return new T.Mesh(geometry,metal)
}

// Each sample follows an equal-length route over the glyph contours.
// Off the surface it becomes a luminous fiber moving through the scene.
function stream(shapes,index,uniforms){
  const traces=[]
  for(const shape of shapes)traces.push(shape,...shape.holes)
  const vertices=[],parameters=[]
  for(const path of traces){
    const count=Math.ceil(path.getLength()*29)
    const points=path.getSpacedPoints(count)
    for(let layer=0;layer<6;layer++){
      const z=.602-layer*.24
      const lane=Math.random()
      for(let k=0;k<=count;k++){
        const a=points[k]
        vertices.push(a.x,a.y,z)
        parameters.push(k/count,lane,Math.random(),layer)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('params',new T.Float32BufferAttribute(parameters,4))
  const glow=new T.ShaderMaterial({
    uniforms:{...uniforms,mode:{value:index}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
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
      }`,
    fragmentShader:`
      varying vec3 color;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(color,alpha*exp(-16.*d*d));
      }`
  })
  const points=new T.Points(geo,glow)
  points.frustumCulled=false
  return points
}

// A localized, anamorphic highlight follows the finish across the face.
// Anchors are in the same object space as the type, including during drag.
function glints(paths,uniforms){
  const anchors=[],phases=[]
  for(const path of paths){
    const length=path.getLength()
    if(length<2)continue
    const points=path.getSpacedPoints(17)
    for(let k=0;k<17;k++){
      const p=points[k]
      anchors.push(p.x,p.y,.612)
      phases.push(k/17+length*.27)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(anchors,3))
  geo.setAttribute('phase',new T.Float32BufferAttribute(phases,1))
  const mat=new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`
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
      }`,
    fragmentShader:`
      varying float amount;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float flare=exp(-29.*length(q))+.26*exp(-length(q*vec2(6.2,187.)))+.086*exp(-8.*length(q));
        gl_FragColor=vec4(.79,.95,1.,amount*flare);
      }`
  })
  const points=new T.Points(geo,mat)
  points.renderOrder=2
  return points
}

function field(scene,uniforms){
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}`,
    fragmentShader:`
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
      }`
  }))
  sky.renderOrder=-2;sky.frustumCulled=false;scene.add(sky)

  // Three bands of hairline glass fibers. Wider waves move more slowly.
  const xyz=[],params=[]
  for(let j=0;j<132;j++){
    const group=j%3,s=Math.random(),seed=Math.random()
    for(let k=0;k<=170;k++){
      const x=-18+k*.22
      if(k>0){xyz.push(x,0,0);params.push(group,s,seed)}
      if(k<170){xyz.push(x,0,0);params.push(group,s,seed)}
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('param',new T.Float32BufferAttribute(params,3))
  const fiber=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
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
      }`,
    fragmentShader:`
      varying float phase;
      varying vec3 tint;
      varying float opacity;
      void main(){
        float glow=pow(max(0.,cos(phase)),41.);
        gl_FragColor=vec4(tint,opacity*(.71+4.46*glow));
      }`
  })
  const arcs=new T.LineSegments(geometry,fiber)
  arcs.frustumCulled=false;scene.add(arcs)
  return arcs
}

function dust(uniforms){
  const coord=[]
  for(let i=0;i<1450;i++)coord.push(Math.random()*19-9,Math.random()*15-7.5,Math.random()*12-8)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(coord,3))
  const mat=new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`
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
      }`,
    fragmentShader:`
      varying vec3 hue;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(hue,alpha*exp(-d*d*13.));
      }`
  })
  return new T.Points(geo,mat)
}

export function createStudio(env,request){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,90)
  scene.environment=env
  camera.position.z=27
  const movement=new T.Group()
  scene.add(movement)
  const shared={
    time:{value:0},pulse:{value:0},px:{value:1},
    center:{value:new T.Vector2()},scale:{value:new T.Vector2()}
  }
  const arcs=field(scene,shared)
  const dustCloud=dust(shared)
  scene.add(dustCloud)
  const forms=[0,1,2].map(i=>{
    const group=new T.Group()
    const paths=outlines(i)
    const uniforms={...shared,scan:{value:0},energy:{value:1}}
    const large=i===0?paths.slice(0,4):paths
    group.add(machined(paths,i,uniforms),stream(large,i,uniforms),glints(large,uniforms))
    group.scale.z=i===1?1:.77
    movement.add(group)
    return {group,uniforms}
  })
  let current=0,elapsed=0,initial=true
  let yaw=0,pitch=0,goalX=0,goalY=0
  const sweep=[0,0,0],from=[0,0,0]
  function reset(){
    goalX=goalY=0;request?.()
  }
  function enter(){
    current=0;initial=true;elapsed=0
    yaw=pitch=0;reset()
    sweep.fill(0);from.fill(0);from[0]=.12
  }
  function move(dx,dy){
    goalX+=dx
    goalY=T.MathUtils.clamp(goalY+dy,-1.2,1.2)
    request?.()
  }
  function select(i){
    if(!forms[i])return
    if(i===current){reset();return}
    for(let n=0;n<forms.length;n++)from[n]=sweep[n]
    initial=false;elapsed=0;current=i
    reset()
  }
  function draw(renderer,t,dt,still){
    const w=renderer.domElement.clientWidth,h=renderer.domElement.clientHeight
    if(!w||!h)return
    const mobile=w/h<=1.1||w<=830
    const x=mobile?.5:.714,y=mobile?.616:.49
    const unit=Math.min(w*(mobile?.89:.48)/10.63,h*(mobile?.32:.62)/7.22)
    shared.center.value.set(x,1-y)
    shared.scale.value.set(w/unit,h/unit)
    shared.time.value=still?1.6:t
    shared.px.value=renderer.getPixelRatio()*T.MathUtils.clamp(unit/60,.65,1.55)
    camera.fov=2*Math.atan(h/(54*unit))*180/Math.PI
    camera.setViewOffset(w,h,w*(.5-x),h*(.5-y),w,h)
    camera.updateProjectionMatrix()
    elapsed=still?3:elapsed+dt
    const a=T.MathUtils.smoothstep(elapsed,0,initial?1.54:1.38)
    const ease=still?1:1-Math.exp(-dt*11)
    yaw+=(goalX-yaw)*ease;pitch+=(goalY-pitch)*ease
    const wave=still?0:Math.sin(t*.49)
    const pulse=Math.sin(a*Math.PI)
    shared.pulse.value=pulse
    const expansion=initial?1-a:pulse
    movement.rotation.set(pitch+.129+wave*.057,
      yaw-.304+(still?0:.094*Math.sin(.36*t))-.751*expansion,
      .045+wave*.015-.063*expansion,'YXZ')
    movement.position.x=-.211
    movement.position.y=(still?0:.062*Math.cos(.87*t))-.41*expansion
    movement.position.z=-1.74*expansion
    arcs.rotation.y=Math.sin(yaw)*.21
    dustCloud.rotation.set(pitch*.25,yaw*.32,.02*wave)
    for(let i=0;i<forms.length;i++){
      const {group,uniforms}=forms[i]
      const mix=i===current?T.MathUtils.smoothstep(a,initial?0:.288,1):T.MathUtils.smoothstep(a,0,.70)
      sweep[i]=T.MathUtils.lerp(from[i],i===current?1:0,mix)
      group.visible=sweep[i]>.0001
      uniforms.scan.value=-6.6+13.6*sweep[i]
      uniforms.energy.value=T.MathUtils.smoothstep(sweep[i],0,.17)
      group.position.z=(i===current?-.16:.16)*pulse
    }
    renderer.render(scene,camera)
  }
  return {enter,draw,move,select,reset}
}
