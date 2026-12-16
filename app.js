const $ = s => document.querySelector(s)
const icons = {
  expand:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  arrow:'M3 12h18m-7-7 7 7-7 7', external:'M5 19 19 5M6 5h13v13',cross:'M5 5l14 14M19 5 5 19',
  layers:'m1 7 11-5 11 5-11 5ZM1 12l11 5 11-5M1 17l11 5 11-5',
  code:'M6 6l-5 6 5 6m12-12 5 6-5 6M15 3 9 21',
  people:'M2 20v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3m6 0v-3q0-4-4-4M9 2a4 4 0 1 0 .01 8A4 4 0 0 0 9 2ZM15 3q6 3 0 7',
  sticks:'M5 2l13 19 5-1-1-3-5 1M19 2 6 21l-5-1 1-3 5 1',
  equalizer:'M2 10v8m5-14v16m5-13v11m5-15v17m5-11v9'
}
const filled = {
  github:'M12 .5a11.75 11.75 0 0 0-3.72 22.9c.58.1.8-.25.8-.56v-2.2c-3.28.72-3.97-1.4-3.97-1.4-.53-1.36-1.3-1.72-1.3-1.72-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.05 1.8 2.75 1.28 3.42.98.11-.76.41-1.28.75-1.58-2.61-.3-5.36-1.3-5.36-5.8 0-1.29.46-2.34 1.21-3.16-.12-.3-.52-1.5.12-3.12 0 0 .99-.32 3.23 1.2a11.2 11.2 0 0 1 5.88 0c2.24-1.52 3.22-1.2 3.22-1.2.65 1.62.25 2.82.13 3.12a4.53 4.53 0 0 1 1.21 3.16c0 4.51-2.75 5.5-5.37 5.79.42.36.8 1.08.8 2.18v3.26c0 .31.2.67.81.56A11.75 11.75 0 0 0 12 .5Z',
  linkedin:'M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.5 8.4h3.2v10H4.5Zm1.6-5A1.86 1.86 0 1 0 6.11 8a1.86 1.86 0 0 0-.01-3.6Zm3.6 5h3v1.4h.05q1-1.7 3.1-1.7c3.2 0 3.8 2.1 3.8 4.8v5.5h-3.2v-5c0-1.2 0-2.7-1.67-2.7s-1.9 1.28-1.9 2.64v5.06H9.7Z'
}
for(const el of document.querySelectorAll('[data-icon]')){
  const n = el.dataset.icon
  const shape = n==='orbit' ? '<circle cx="12" cy="12" r="7.4"/><ellipse cx="12" cy="12" rx="13" ry="3.3" transform="rotate(-24 12 12)"/>' :
    filled[n] ? '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="'+filled[n]+'"/>' : '<path d="'+icons[n]+'"/>'
  el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+(n==='orbit'?1.3:1.65)+'" stroke-linecap="round" stroke-linejoin="round" fill="none">'+shape+'</svg>'
}
const chapters = [...document.querySelectorAll('#copy section')]
const labels = ['Satellite','GradePath phone','Processor','Denny Chimes','Alabama hockey card','Globe']
const dialog = $('dialog'), content = $('#content'), model=$('#model')
const mobile = matchMedia('(max-aspect-ratio:11/10),(max-width:830px)')
const reduced = matchMedia('(prefers-reduced-motion:reduce)')
let index=0, stage, page, audio, volume
const stops=[...document.querySelectorAll('#stops article')]
const places=[...document.querySelectorAll('#places button')]
let place=0
function visit(i){
  place=(i+stops.length)%stops.length
  stops.forEach((s,n)=>s.hidden=n!==place)
  places.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===place)))
  $('#travel').textContent=place===3?'Return home':'Next stop'
  stage?.select(place)
}
places.forEach((b,n)=>b.onclick=()=>visit(n))
$('#travel').onclick=()=>visit(place+1)
model.addEventListener('inspect',()=>{
  if(!index)location.hash='map'
  else if(index===1)location.hash='enlarge'
  else if(index===5)visit(place+1)
  else [null,null,$('#explode'),$('#bell'),$('#flip')][index].click()
})
function move(delta){
  if(index===5){visit(place+delta);return}
  location.hash=chapters[(index+delta+5)%5].id
}
let screenIndex=0
function screen(num){
  screenIndex=num
  document.querySelectorAll('#screens button:not(#zoom)').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===num)))
  stage?.screen(num)
}
function render(){
  let id=location.hash.slice(1)
  id=({top:'orbit',links:'contact',experience:'isg','projects-title':'work'})[id]||id
  const template=document.getElementById(id)
  const panel=template instanceof HTMLTemplateElement
  if(panel){
    content.replaceChildren(template.content.cloneNode(true))
    content.querySelector('h2').id='panel-title'
    if(!['work','contact','about','enlarge'].includes(id)){
      const back=document.createElement('a')
      back.href='#work';back.className='back';back.textContent='← All work'
      content.append(back)
    }
    if(id==='research')mountStride()
    if(id==='team')mountGallery()
    if(id==='product'){
      const slider=$('#score')
      slider.oninput=()=>{
        const x=Number(slider.value)
        // 19 quiz points, 10 attendance, 9.4 homework and two 20% midterms.
        const grade=(384+2*(94+Math.max(67,x)+x))/10
        $('#scoreLabel').textContent=x+'%'
        $('#result').textContent=grade+'%'
        $('#verdict').textContent=grade>=90?'You hit the 90% goal.':'You need 82% on the final to reach 90%.'
      }
    }
    if(id==='enlarge'){
      const tabs=[...content.querySelectorAll('button')]
      const choose=n=>{
        screen(n)
        $('#inspect').src='assets/orbit/'+['today','course','what-if'][n]+'.webp'
        tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)))
      }
      tabs.forEach((el,i)=>el.onclick=()=>choose(i))
      choose(screenIndex)
    }
    if(!dialog.open)dialog.showModal()
    $('#close').focus({preventScroll:true})
    dialog.scrollTop=0;requestAnimationFrame(()=>dialog.scrollTop=0)
  }else{
    dialog.close()
    const next=Math.max(0,chapters.findIndex(section=>section.id===id))
    chapters.forEach((el,i)=>el.hidden=next!==i)
    if(page===undefined||index!==next){
      index=next
      $('#poster').src='assets/orbit/'+(index===5?0:index)+'.webp'
      document.body.dataset.scene=index
      document.body.classList.remove('turned')
      $('#count').textContent=index===5?'Map':'0'+(index+1)+' / 05'
      $('#screens').hidden=index!==1||!stage
      $('#explode').setAttribute('aria-pressed','false');$('#explode').textContent='Separate layers'
      stage?.show(index)
      if(index===5)visit(0)
      screen(0)
      model.setAttribute('aria-label',labels[index]+'. Drag or use the arrow keys to rotate. Space explores. Enter resets the view.')
      if(page!==undefined)chime()
    }
  }
  page=id
  for(const a of document.querySelectorAll('nav a')){
    const current=a.closest('header') ? panel?(['about','contact'].includes(id)?id:'work'):index===5?'map':index?'work':'orbit' : chapters[index].id
    if(a.hash==='#'+current)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
}
function closePanel(){location.hash=chapters[index].id}
$('#close').onclick=closePanel
dialog.oncancel=e=>{e.preventDefault();closePanel()}
dialog.onclick=e=>{if(e.target===dialog)closePanel()}
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
document.querySelectorAll('#screens button:not(#zoom)').forEach((el,i)=>el.onclick=()=>screen(i))
window.addEventListener('hashchange',render)
window.addEventListener('keydown',e=>{
  if(dialog.open&&$('#gallery')&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    $('#gallery button:'+(e.key==='ArrowRight'?'last-child':'first-child')).click()
    return
  }
  if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.target===model&&stage){
    if(e.key===' '){e.preventDefault();model.dispatchEvent(new Event('inspect'));return}
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter','Escape'].includes(e.key)){
      e.preventDefault();stage.key(e.key);return
    }
  }
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
})
window.addEventListener('pointermove',e=>{
  if(reduced.matches||dialog.open||e.pointerType!=='mouse')return
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
  $('.sky').style.setProperty('--panX',-x*13+'px')
  $('.sky').style.setProperty('--panY',-y*10+'px')
  stage?.hover(x,y)
})
// A quiet synthesized chord, opt-in and entirely local.
function chime(){
  if(!audio||audio.state!=='running')return
  const tone=audio.createOscillator(), env=audio.createGain(), t=audio.currentTime
  tone.frequency.value=[330,392,494,440,294,349][index]
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.2,t+.05)
  env.gain.exponentialRampToValueAtTime(.0001,t+1.8)
  tone.connect(env).connect(volume);tone.start();tone.stop(t+2)
}
$('#audio').onclick=async()=>{
  if(!audio){
    audio=new AudioContext();volume=audio.createGain();volume.gain.value=.055;volume.connect(audio.destination)
    for(const f of [110,164.81,220.16,277.18]){
      const osc=audio.createOscillator(),g=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain()
      osc.frequency.value=f;g.gain.value=.19;lfo.frequency.value=f/2300;depth.gain.value=.13
      lfo.connect(depth).connect(g.gain);osc.connect(g).connect(volume);osc.start();lfo.start()
    }
  }
  const on=$('#audio').getAttribute('aria-pressed')!=='true'
  if(on){await audio.resume();chime()}else await audio.suspend()
  $('#audio span').textContent=on?'Sound on':'Sound off'
  $('#audio').setAttribute('aria-pressed',String(on))
}
render()
function fallback(){
  document.body.classList.remove('ready')
  $('#poster').src='assets/orbit/'+(index===5?0:index)+'.webp'
  stage=null;model.hidden=true;$('#screens').hidden=true
}
import('./assets/orbit/stage.js').then(({createStage})=>{
  stage=createStage($('#space'),model,mobile,reduced,dialog,fallback)
  stage.show(index)
  if(index===5)visit(place)
  $('#screens').hidden=index!==1
  screen(screenIndex)
}).catch(e=>{console.warn('Static scene mode',e);fallback()})
$('#zoom').onclick=()=>location.hash='enlarge'
$('#flip').onclick=()=>stage?.flip()
$('#explode').onclick=e=>{
  const v=e.currentTarget.getAttribute('aria-pressed')!=='true'
  e.currentTarget.setAttribute('aria-pressed',String(v))
  e.currentTarget.textContent=v?'Reassemble':'Separate layers'
  stage?.open(v)
}
let bells
$('#bell').onclick=async()=>{
  bells??=new AudioContext()
  await bells.resume()
  const start=bells.currentTime
  for(const [n,note] of [659.25,523.25,587.33,392].entries()){
    const at=start+.33*n
    for(const [ratio,level] of [[.5,.042],[1,.085],[1.19,.025],[2.01,.028],[2.74,.013],[4.03,.01]]){
      const o=bells.createOscillator(),g=bells.createGain()
      o.frequency.value=note*ratio
      g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(level,at+.005)
      g.gain.exponentialRampToValueAtTime(.0001,at+2.8/Math.sqrt(ratio))
      o.connect(g).connect(bells.destination);o.start(at);o.stop(at+4.1)
    }
  }
  $('#bell').disabled=true;$('#bell').textContent='Ringing…'
  setTimeout(()=>{$('#bell').disabled=false;$('#bell').textContent='Ring Denny Chimes'},2400)
}

function mountGallery(){
  const shots=[
    ['rush','Zachary Groves carrying the puck for Alabama'],
    ['bench','Groves greeting his teammates at the bench'],
    ['tunnel','Groves and his teammates heading onto the ice'],
    ['shot','Groves following through on a shot']
  ]
  let current=0,start
  const game=$('#game')
  function change(d){
    current=(current+d+shots.length)%shots.length
    const [src,alt]=shots[current]
    game.src='assets/orbit/'+src+'.webp';game.alt=alt
    $('#gallery span').textContent='0'+(current+1)+' / 04'
  }
  $('#gallery button:first-child').onclick=()=>change(-1)
  $('#gallery button:last-child').onclick=()=>change(1)
  game.onpointerdown=e=>{start=e.clientX;game.setPointerCapture(e.pointerId)}
  game.onpointerup=e=>{if(Math.abs(start-e.clientX)>32)change(start>e.clientX?1:-1)}
  game.ondragstart=e=>e.preventDefault()
}

// A public illustration with synthetic angles. No lab or participant data.
function mountStride(){
  const phase=$('#phase')
  const cycle=[6,13,17,15,10,6,4,5,8,14,22,34,47,58,62,59,47,32,17,8,6]
  const knee=t=>{
    const d=(t%100)/5,i=Math.floor(d),u=d-i
    const a=cycle[(i+19)%20],b=cycle[i],c=cycle[i+1],e=cycle[(i+2)%20]
    return b+.5*u*(c-a+u*(2*a-5*b+4*c-e+u*(3*b-a-3*c+e)))
  }
  const px=t=>230+t*2.3,py=t=>216-knee(t)*2.65
  $('#curve').setAttribute('d',Array.from({length:101},(_,i)=>(i?'L':'M')+px(i)+' '+py(i)).join(' '))
  const joint=([x,y],angle,length)=>[x+Math.sin(angle*Math.PI/180)*length,y+Math.cos(angle*Math.PI/180)*length]
  const line=(points,c)=>'<polyline points="'+points.join(' ')+'" stroke="'+c+'"/>'
  function update(){
    const t=+phase.value
    const legs=[t+50,t].map(u=>{
      const hip=9+22*Math.cos((u/100+.038)*Math.PI*2)
      const thigh=joint([0,0],hip,50)
      const foot=joint(thigh,hip-knee(u),49)
      return {hip,thigh,foot}
    })
    const y=210-Math.max(...legs.map(l=>l.foot[1]))
    const torso=[100,y],neck=[105,y-65]
    let drawing=line([torso,neck],'#ced9e8')+'<circle cx="107" cy="'+(y-81)+'" r="11" stroke="#ecf1ff"/>'
    legs.forEach(({hip,thigh,foot},i)=>{
      const color=i?'#ff9133':'#7490ac',elbow=joint(neck,3-hip,34)
      const k=[100+thigh[0],y+thigh[1]],ankle=[100+foot[0],y+foot[1]]
      drawing+=line([neck,elbow,joint(elbow,43-hip,32)],i?'#e9f0ff':color)
      drawing+=line([torso,k,ankle,joint(ankle,81,16)],color)
      if(i)drawing+='<circle cx="'+k[0]+'" cy="'+k[1]+'" r="5" fill="white" stroke="#ff9133" stroke-width="3"/>'
    })
    $('#walker').innerHTML=drawing
    $('#cursor').setAttribute('d','M'+px(t)+' 35V216')
    $('#sample').setAttribute('cx',px(t));$('#sample').setAttribute('cy',py(t))
    $('#angle').textContent='Knee flexion '+Math.round(knee(t))+'°'
    $('#percent').textContent=t+'%'
  }
  phase.oninput=update;update()
}
