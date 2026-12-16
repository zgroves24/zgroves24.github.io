import * as T from 'three'
import frames from './walk.json'

// CMU Graphics Lab trial 07_01, source frames 56..184. Relative positions
// at 60 Hz, translated onto a treadmill. All angles use the 3D joint vectors.
const V=T.Vector3
const clip=frames.map(sample=>sample.map(p=>new V(...p)))
const flex=(p,i=13)=>180-180/Math.PI*p[i].clone().sub(p[i+1]).angleTo(p[i+2].clone().sub(p[i+1]))
export function stride(redraw){
  const p=new T.Group(),scan=new T.Group()
  p.add(scan);scan.scale.setScalar(.224)
  const rig=new T.Group();scan.add(rig)
  const joints=clip[0].map(v=>v.clone())
  const vec=new V(),up=new V(0,1,0)
  const white=new T.MeshBasicMaterial({color:0xb3e1ff})
  const amber=new T.MeshBasicMaterial({color:0xffac56})
  const parts=[],bones=[]
  const points=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{burst:{value:0},time:{value:0},ratio:{value:Math.min(devicePixelRatio,2)}},
    vertexShader:`uniform float burst,time,ratio;
      varying float hue;attribute vec3 scatter;
      void main(){
        vec4 a=modelMatrix*vec4(position,1.);
        hue=.16+.67*abs(scatter.x)+.42*pow(.5+.5*cos(3.1*a.y-time*4.),9.);
        a.xyz+=scatter*burst*(1.2+.12*sin(time+scatter.x*5.));
        gl_Position=projectionMatrix*viewMatrix*a;gl_PointSize=ratio*(1.1+hue*.88);
      }`,
    fragmentShader:`varying float hue;uniform float burst;
      void main(){float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(.18,.65,1.),vec3(.78,1.,1.),hue),(.56-.435*burst)*(1.-smoothstep(.2,.5,r)));}`})
  let seed=24
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  function limb(a,b,widths,depth=1,offset=0){
    const pos=[],dir=[],length=joints[a].distanceTo(joints[b])
    const steps=Math.ceil(length*7)
    for(let row=0;row<=steps;row++){
      const t=row/steps,u=t*(widths.length-1),k=Math.floor(u)
      const r=T.MathUtils.lerp(widths[k],widths[k+1]??widths[k],u-k)
      const n=Math.max(9,Math.ceil(r*49))
      for(let j=0;j<n;j++){
        const phi=(j+rand()*.32)*Math.PI*2/n
        pos.push(r*Math.cos(phi),t*length,r*Math.sin(phi)*depth+offset)
        dir.push(rand()*2-1,rand()*2-1,rand()*2-1)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('scatter',new T.Float32BufferAttribute(dir,3))
    const shell=new T.Points(geo,points)
    shell.frustumCulled=false;scan.add(shell);parts.push([a,b,shell])
    const color=a===13||a===14?amber:white
    const core=new T.Mesh(new T.CylinderGeometry(.052,.052,1,8),color)
    rig.add(core);bones.push([a,b,core])
  }
  // Extra landmarks for the crown and lower trunk
  joints.push(new V(),new V())
  function landmarks(frame=joints){
    frame[21].copy(frame[4]).add(new V(0,2.84,.36))
    frame[22].lerpVectors(frame[5],frame[13],.5).y-=.64
  }
  landmarks()
  limb(22,0,[1.6,2.61,2.62,2.35],.75)
  limb(0,3,[2.32,2.39,2.79,3.04,3.16,.99],.645,.25)
  limb(3,4,[.89,.8,.92])
  limb(4,21,[.84,1.24,1.33,1.29,1.07,.21],1.24,.44)
  for(const i of [5,13]){
    limb(i,i+1,[1.28,1.31,1.21,.97,.79,.84])
    limb(i+1,i+2,[.82,.96,1,.72,.53,.48])
    limb(i+2,i+3,[.58,.67,.73,.6],.72)
    limb(i+4,i+5,[.82,.89,.79,.65,.58])
    limb(i+5,i+6,[.61,.65,.52,.36])
    limb(i+6,i+7,[.38,.52,.37],.68)
  }
  const dots=joints.map((v,i)=>{
    const dot=new T.Mesh(new T.SphereGeometry(i===14?.35:.17,14,10),[13,14,15].includes(i)?amber:white)
    rig.add(dot);return dot
  })
  // Draw the angle between the extended thigh and the tibia in their actual plane.
  const wedge=new T.BufferGeometry(),fan=new T.BufferAttribute(new Float32Array(27*3),3)
  wedge.setAttribute('position',fan)
  wedge.setIndex(Array.from({length:25},(_,n)=>[0,n+1,n+2]).flat())
  const field=new T.Mesh(wedge,new T.MeshBasicMaterial({color:0xffad53,transparent:true,opacity:.58,side:T.DoubleSide,depthWrite:false}))
  field.frustumCulled=false;rig.add(field)
  const thigh=new V(),shin=new V(),radial=new V()
  const floor=new T.GridHelper(8,22,0x456584,0x244361)
  floor.position.y=-3.07;floor.material.transparent=true;floor.material.opacity=.42;p.add(floor)
  const marker=document.querySelector('#marker'),other=document.querySelector('#other-marker')
  const left=document.querySelector('#left-angle')
  document.querySelector('#other-trace').setAttribute('d',clip.map((v,i)=>(i?'L':'M')+i*320/(clip.length-1)+' '+(72-flex(v,5))).join(' '))
  const graph=document.querySelector('#trace')
  graph.setAttribute('d',clip.map((v,i)=>(i?'L':'M')+i*320/(clip.length-1)+' '+(72-flex(v))).join(' '))
  const slider=document.querySelector('#phase'),readout=document.querySelector('#angle'),cursor=document.querySelector('#cursor')
  let phase=.18,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,expanded=false
  const play=document.querySelector('#play')
  function pause(v){playing=!v;play.dataset.paused=String(v);play.textContent=v?"Play walk":"Pause walk";redraw()}
  // Keep the two actual samples distinct. A simultaneous pair of readings
  // answers a different question from the two maxima across a stride.
  const peaks=[13,5].map((hip,i)=>{
    const angles=clip.map(frame=>flex(frame,hip))
    const angle=Math.max(...angles),index=angles.indexOf(angle)
    return {hip,angle,index,phase:index/(clip.length-1),name:i?'Left':'Right',color:i?0x91daff:0xffb76a}
  })
  const [rightPeak,leftPeak]=peaks
  const deg=n=>Math.round(n)+'°'
  const comparison=new T.Group()
  comparison.visible=false;p.add(comparison)
  function makeSnapshot({hip,index,color}){
    const pose=new T.Group()
    comparison.add(pose)
    const sample=clip[index].map(v=>v.clone())
    sample.push(new V(),new V());landmarks(sample)
    // Freeze the same scan geometry at the measured joint locations.
    const positions=[],dot=new V(),rotation=new T.Quaternion()
    const highlight=new T.MeshBasicMaterial({color})
    const line=new T.MeshBasicMaterial({color,transparent:true,opacity:.48,depthWrite:false})
    for(const [a,b,o] of parts){
      const direction=new V().subVectors(sample[b],sample[a])
      const length=direction.length()
      rotation.setFromUnitVectors(up,direction.normalize())
      const source=o.geometry.getAttribute('position')
      for(let j=0;j<source.count;j++){
        dot.fromBufferAttribute(source,j).applyQuaternion(rotation).add(sample[a])
        positions.push(dot.x,dot.y,dot.z)
      }
      const focus=a===hip||a===hip+1
      const radius=focus?.094:.049
      const bone=new T.Mesh(new T.CylinderGeometry(radius,radius,length,8),focus?highlight:line)
      bone.quaternion.copy(rotation);bone.position.lerpVectors(sample[a],sample[b],.5)
      pose.add(bone)
    }
    const surface=new T.BufferGeometry()
    surface.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    const cloud=new T.Points(surface,new T.PointsMaterial({
      color,size:1.34,sizeAttenuation:false,transparent:true,opacity:.19,
      depthWrite:false,blending:T.AdditiveBlending
    }))
    pose.add(cloud)
    sample.forEach((joint,i)=>{
      const focus=i>=hip&&i<=hip+2
      const mark=new T.Mesh(new T.SphereGeometry(focus?.33:.16,12,10),focus?highlight:line)
      mark.position.copy(joint);pose.add(mark)
    })
    const knee=sample[hip+1]
    const extension=knee.clone().sub(sample[hip]).normalize()
    const lower=sample[hip+2].clone().sub(knee).normalize()
    const arc=Array.from({length:27},(_,i)=>extension.clone().lerp(lower,i/26).setLength(3.1).add(knee))
    const sector=new T.BufferGeometry().setFromPoints([knee,...arc])
    sector.setIndex(Array.from({length:26},(_,i)=>[0,i+1,i+2]).flat())
    pose.add(new T.Mesh(sector,new T.MeshBasicMaterial({color,transparent:true,opacity:.47,side:T.DoubleSide,depthWrite:false})))
    pose.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(arc),28,.069,6),highlight))
    const ruler=new T.Line(new T.BufferGeometry().setFromPoints([knee,extension.multiplyScalar(4.6).add(knee)]),
      new T.LineDashedMaterial({color,dashSize:.32,gapSize:.19}))
    ruler.computeLineDistances();pose.add(ruler)
    return {pose,cloud}
  }
  const compare=document.createElement('button')
  compare.id='compare-peaks';compare.type='button'
  compare.setAttribute('aria-pressed','false');compare.textContent='Compare peaks'
  const peakControl=document.querySelector('#peak')
  const fullLabel=peakControl.textContent
  peakControl.setAttribute('aria-label',fullLabel)
  const full=document.createElement('span'),compact=document.createElement('span')
  full.className='full-peak';full.textContent=fullLabel
  compact.className='short-peak';compact.textContent='Right knee peak'
  peakControl.replaceChildren(full,compact);peakControl.after(compare)
  const summary=document.createElement('div')
  summary.id='peak-finding';summary.hidden=true;summary.setAttribute('role','status')
  const sameFrame=flex(clip[rightPeak.index],leftPeak.hip)
  summary.textContent='When the right knee reaches '+deg(rightPeak.angle)+', the left is at '+deg(sameFrame)+'. The left peaks later at '+deg(leftPeak.angle)+'.'
  document.querySelector('#engineering').append(summary)
  const second=cursor.cloneNode(false);second.id='left-peak-cursor'
  cursor.after(second)
  const lab=document.querySelector('#lab')
  const model=document.querySelector('#model')
  const labels=peaks.map(peak=>{
    const label=document.createElement('span')
    label.className='peak-tag';label.hidden=true;label.setAttribute('aria-hidden','true')
    label.textContent=peak.name+' '+deg(peak.angle)
    label.style.color='#'+peak.color.toString(16)
    model.append(label)
    return label
  })
  const inverse=new T.Quaternion(),center=new V()
  const progressNote=document.querySelector('#progressNote')
  const canvas=document.querySelector('#space')
  let paired=false,snapshots,resume=false,spread=0
  function toggle(enabled){
    if(paired===enabled)return
    if(enabled){
      snapshots??=peaks.map(makeSnapshot)
      resume=playing;pause(true)
      progressNote.textContent=''
      readout.textContent=deg(rightPeak.angle);left.textContent=deg(leftPeak.angle)
      other.setAttribute('cx',leftPeak.phase*320);other.setAttribute('cy',72-leftPeak.angle)
      marker.setAttribute('cx',rightPeak.phase*320);marker.setAttribute('cy',72-rightPeak.angle)
      cursor.setAttribute('transform','translate('+rightPeak.phase*320+' 0)')
      second.setAttribute('transform','translate('+leftPeak.phase*320+' 0)')
    }
    paired=enabled;spread=0
    compare.setAttribute('aria-pressed',String(enabled))
    compare.textContent=enabled?'Back to stride':'Compare peaks'
    lab.classList.toggle('paired',enabled)
    labels.forEach(label=>label.hidden=!enabled)
    summary.hidden=!enabled;scan.visible=!enabled;comparison.visible=enabled
    redraw()
  }
  compare.onclick=()=>{
    toggle(!paired)
    if(!paired)pause(!resume)
  }
  p.addEventListener('removed',()=>{
    if(paired){toggle(false);pause(!resume)}
  })
  function renderPair(e,still){
    spread=still?1:spread+(1-spread)*Math.min(1,2.3*e)
    const height=model.clientHeight
    const aspect=model.clientWidth/Math.max(1,height)
    const spacing=T.MathUtils.clamp(aspect*1.71,1.22,2.15)
    const size=T.MathUtils.clamp(aspect*.93,.68,.86)
    p.getWorldQuaternion(inverse).invert()
    snapshots.forEach(({pose,cloud},i)=>{
      // Separate along camera X so rotating the models never swaps their sides.
      pose.position.set((i?1:-1)*spacing*spread,-.12,0).applyQuaternion(inverse)
      pose.scale.setScalar(.224*size)
      cloud.material.opacity=(expanded?.034:.19)*T.MathUtils.clamp(height/360,.39,1)
    })
  }
  p.userData.project=camera=>{
    if(!paired)return
    const rect=model.getBoundingClientRect(),view=canvas.getBoundingClientRect()
    snapshots.forEach(({pose},i)=>{
      pose.getWorldPosition(center).project(camera)
      labels[i].style.left=(view.left-rect.left+view.width*(1+center.x)/2)+'px'
      labels[i].style.opacity=String(Math.max(0,2*spread-1))
    })
  }
  pause(!playing)
  slider.oninput=()=>{
    toggle(false);progressNote.textContent=''
    phase=+slider.value/1000;pause(true)
  }
  play.onclick=()=>{toggle(false);progressNote.textContent='';pause(playing)}
  p.userData.open=value=>{expanded=value;redraw()}
  p.userData.peak=()=>{
    toggle(false)
    phase=rightPeak.phase
    pause(true);return Math.round(rightPeak.angle)
  }
  p.userData.playing=()=>playing
  p.userData.settled=()=>paired?spread>.999:Math.abs(points.uniforms.burst.value-Number(expanded))<.001
  p.userData.animate=(t,e,progress,dt,still)=>{
    if(paired){renderPair(e,still);return}
    if(playing)phase=(phase+dt*.56)%1
    const u=phase*(clip.length-1),k=Math.floor(u)
    clip[k].forEach((pt,i)=>joints[i].lerpVectors(pt,clip[Math.min(clip.length-1,k+1)][i],u-k))
    landmarks()
    for(const [a,b,o] of parts){
      o.position.copy(joints[a]);o.quaternion.setFromUnitVectors(up,vec.subVectors(joints[b],joints[a]).normalize())
    }
    bones.forEach(([a,b,o],i)=>{
      o.position.lerpVectors(joints[a],joints[b],.5);o.quaternion.copy(parts[i][2].quaternion);o.scale.y=joints[a].distanceTo(joints[b])
    })
    dots.forEach((o,i)=>o.position.copy(joints[i]))
    thigh.subVectors(joints[14],joints[13]).normalize()
    shin.subVectors(joints[15],joints[14]).normalize()
    field.position.copy(joints[14])
    for(let i=0;i<=25;i++){
      radial.lerpVectors(thigh,shin,i/25).setLength(2.15)
      fan.setXYZ(i+1,radial.x,radial.y,radial.z)
    }
    fan.needsUpdate=true
    const uni=points.uniforms
    uni.time.value=t
    uni.burst.value+=((expanded?1:0)-uni.burst.value)*e
    rig.visible=uni.burst.value>.15
    const a=flex(joints),b=flex(joints,5)
    slider.value=phase*1000
    if(readout.textContent!==deg(a))readout.textContent=deg(a)
    if(left.textContent!==deg(b))left.textContent=deg(b)
    other.setAttribute('cx',phase*320);other.setAttribute('cy',72-b)
    marker.setAttribute('cx',phase*320);marker.setAttribute('cy',72-a)
    cursor.setAttribute('transform','translate('+phase*320+' 0)')
  }
  return p
}
