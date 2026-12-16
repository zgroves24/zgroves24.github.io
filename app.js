const $ = s => document.querySelector(s)
const icons = {
  expand:'M3 9V3h6M15 3h6v6M3 15v6h6M15 21h6v-6',
  play:'M6 4L19 12L6 20Z'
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
function makeSound(){
  let ctx,master,noise,enabled=true,engine
  function atmosphere(){
    if(engine){
      const {source,level}=engine
      level.gain.setTargetAtTime(0,ctx.currentTime,.07)
      source.stop(ctx.currentTime+.42)
      engine=null
    }
    if(!enabled||!ctx||!round||ended||paused||document.hidden)return
    const source=ctx.createBufferSource(),level=ctx.createGain(),filter=ctx.createBiquadFilter()
    source.buffer=noise;source.loop=true
    filter.type='bandpass'
    filter.Q.value=2
    filter.frequency.value=490
    level.gain.value=.0001
    level.gain.setTargetAtTime(.062,ctx.currentTime,.42)
    source.connect(filter).connect(level).connect(master)
    source.start()
    engine={source,level,filter}
  }
  function cue(type){
    if(!enabled||!ctx||document.hidden)return
    const t=ctx.currentTime
    if(['goal','post','miss','shot','impact'].includes(type)){
      const seq={goal:[392,494,587,784],miss:[196,147],post:[1120,860],shot:[108],impact:[82,44]}[type]
      seq.forEach((hz,i)=>{
        const o=ctx.createOscillator(),g=ctx.createGain(),at=t+i*.072
        o.type=type==='goal'||type==='impact'?'triangle':'sine'
        o.frequency.setValueAtTime(hz,at)
        if(type==='shot'||type==='impact')o.frequency.exponentialRampToValueAtTime(40,at+.1)
        g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(type==='shot'?.35:.1,at+.008)
        g.gain.exponentialRampToValueAtTime(.0001,at+.39)
        o.connect(g).connect(master);o.start(at);o.stop(at+.4)
      })
      if(type==='shot'||type==='impact'||type==='goal'){
        const src=ctx.createBufferSource(),g=ctx.createGain(),band=ctx.createBiquadFilter()
        src.buffer=noise;band.type='bandpass';band.frequency.value=type==='shot'?2900:type==='impact'?135:820
        const length=type==='shot'?.12:type==='impact'?.52:.88
        g.gain.setValueAtTime(.38,t);g.gain.exponentialRampToValueAtTime(.0001,t+length)
        src.connect(band).connect(g).connect(master);src.start(t);src.stop(t+length)
      }
      return
    }
    if(type==='lift'){
      const sub=ctx.createBiquadFilter(),env=ctx.createGain(),engine=ctx.createBufferSource()
      engine.buffer=noise;engine.loop=true
      sub.type='lowpass';sub.Q.value=1.6
      sub.frequency.setValueAtTime(65,t)
      sub.frequency.exponentialRampToValueAtTime(530,t+1.25)
      sub.frequency.exponentialRampToValueAtTime(1150,t+4.65)
      sub.frequency.exponentialRampToValueAtTime(112,t+7.24)
      sub.frequency.exponentialRampToValueAtTime(660,t+7.76)
      sub.frequency.exponentialRampToValueAtTime(88,t+11.5)
      env.gain.setValueAtTime(0,t)
      env.gain.linearRampToValueAtTime(.73,t+.38)
      env.gain.linearRampToValueAtTime(1.14,t+2.45)
      env.gain.linearRampToValueAtTime(.68,t+5.3)
      env.gain.exponentialRampToValueAtTime(.01,t+7.3)
      env.gain.setValueAtTime(.01,t+7.65)
      env.gain.linearRampToValueAtTime(.5,t+7.81)
      env.gain.exponentialRampToValueAtTime(.0001,t+11.5)
      engine.connect(sub).connect(env).connect(master)
      engine.start(t);engine.stop(t+11.6)
      const stop=()=>{env.gain.cancelScheduledValues(ctx.currentTime);env.gain.setTargetAtTime(0,ctx.currentTime,.08)}
      window.addEventListener('hashchange',stop,{once:true})
      return
    }
    const sweep=type==='flight'||type==='flip'
    const duration=type==='flight'?.86:sweep?.36:.095
    const bus=ctx.createStereoPanner(),gain=ctx.createGain()
    bus.pan.setValueAtTime(sweep?-.62:0,t);bus.pan.linearRampToValueAtTime(sweep?.6:0,t+duration)
    bus.connect(gain).connect(master)
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(sweep?.23:.1,t+duration*.16)
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
    src.buffer=noise;filter.type='bandpass'
    filter.frequency.setValueAtTime(sweep?280:3800,t)
    filter.frequency.exponentialRampToValueAtTime(type==='flip'?5000:sweep?1600:820,t+duration*.39)
    filter.frequency.exponentialRampToValueAtTime(160,t+duration)
    src.connect(filter).connect(bus);src.start(t);src.stop(t+duration)
    const note=ctx.createOscillator()
    note.frequency.setValueAtTime(sweep?[110,165,220,147,98,123,86,180,135][index]:740,t)
    note.frequency.exponentialRampToValueAtTime(sweep?47:310,t+duration*.72)
    const g=ctx.createGain();g.gain.value=sweep?.34:.3
    note.connect(g).connect(bus);note.start();note.stop(t+duration)
  }
  // Start the context within a user gesture so the very first action can
  // play its own cue on browsers with restricted audio autoplay.
  function unlock(){
    if(!enabled||ctx?.state==='running'||!window.AudioContext)return
    try{
      if(!ctx){
        ctx=new AudioContext()
        master=ctx.createGain();master.connect(ctx.destination)
        noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
        const data=noise.getChannelData(0)
        for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
      }
      ctx.resume().catch(()=>{})
    }catch{ctx=null}
  }
  for(const event of ['pointerdown','pointerup','keydown','click']){
    document.addEventListener(event,unlock,{capture:true,passive:true})
  }
  $('#audio').onclick=()=>{
    enabled=!enabled
    unlock()
    if(master)master.gain.value=enabled?1:0
    if(enabled)cue('flight')
    else chime.pause()
    $('#ring').disabled=!enabled
    chime.onended()
    atmosphere()
    $('#mute').textContent=$('#audio span').textContent=enabled?'Sound on':'Sound off'
    for(const button of [$('#audio'),$('#mute')])button.setAttribute('aria-pressed',String(enabled))
  }
  return {cue,atmosphere}
}
const sound=makeSound()
function mountGallery(){
  const shots=[
    ['rush','Carrying the puck for Alabama','On the ice','I play for Alabama’s ACHA Division III team. As captain, I’m usually the one talking with our coaches about what the guys are seeing on the ice.'],
    ['bench','Greeting teammates at the bench','Behind the bench','I helped recruit our head coach and assistant coach. Once we knew who we wanted behind the bench, I worked on negotiating both contracts.'],
    ['tunnel','Heading out onto the ice','Game day','For a road game, I’m working on travel and making sure everyone’s eligible to play. For a home game, one of the first things I have to figure out is when we can get the ice.'],
    ['shot','Following through on a shot','The season budget','Ice time, travel and coaching all come out of our season budget. Our treasurers and I manage more than $150,000 over the course of the year.']
  ]
  const prev=$('#prev-photo'),next=$('#next-photo'),finish=$('#after-season')
  let current=Math.min(shots.length-1,Math.max(0,Number(history.state?.photo)||0)),start
  const game=$('#game')
  function change(d){
    if(current+d<0||current+d>=shots.length)return
    current+=d
    history.replaceState({...history.state,photo:current},'')
    const focused=document.activeElement
    prev.hidden=current===0
    next.hidden=current===shots.length-1
    finish.hidden=!next.hidden
    if(focused.hidden&&[prev,next,finish].includes(focused)){
      const target=next.hidden?finish:next
      target.focus({preventScroll:true})
    }
    const [src,alt,title,story]=shots[current]
    game.src='assets/orbit/'+src+'.webp';game.alt=alt
    $('#gallery span').textContent=title
    $('#photo-count').textContent=(current+1)+' of '+shots.length
    $('#story').textContent=story
    if(d&&!reduced.matches)game.animate([{opacity:.42,transform:'translateX('+d*13+'px)'},{opacity:1,transform:'none'}],{duration:340})
  }
  change(0)
  prev.onclick=()=>change(-1)
  next.onclick=()=>change(1)
  game.onpointerdown=e=>{start=e.clientX;game.setPointerCapture(e.pointerId)}
  game.onpointerup=e=>{if(Math.abs(start-e.clientX)>32)change(start>e.clientX?1:-1)}
  game.ondragstart=e=>e.preventDefault()
}

const chapters=[...document.querySelectorAll('#copy section')]
const sequence=['home','hockey','engineering','ai-club','gradepath','isg','launch','orbit']
const titles={home:'Home',hockey:'Alabama Hockey','ai-club':'UA AI Club',gradepath:'GradePath',engineering:'Gait research',isg:'ISG in Stamford',launch:'SpaceX',quad:'The Quad',orbit:'Starlink',map:'Places'}
const reader=$('#reader'),content=$('#content'),model=$('#model'),field=$('#field')
const mobile=matchMedia('(max-aspect-ratio:11/10),(max-width:830px)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let index=7,stage,page,place=0,screenIndex=0,round,paused,ended,failed=false
const poster=$('#poster')
const chime=new Audio('assets/orbit/quarter.mp3')
chime.preload='none'
const record={best:null,last:null}
try{Object.assign(record,JSON.parse(localStorage.getItem('groves-breakaway-v2')||'{}'))}catch{}
function save(){try{localStorage.setItem('groves-breakaway-v2',JSON.stringify(record))}catch{}}
function setPoster(name){
  const variant=(name===6||name===0||name===8)&&mobile.matches?name+'-portrait':name
  const path='assets/orbit/'+(name===7?'tunnel':variant)+'.webp'
  if(poster.getAttribute('src')!==path)poster.src=path
}
mobile.addEventListener('change',()=>{if(index===8&&failed)chooseRole(role);else if(index===6||!index||index===8)setPoster(index)})
function ring(){
  if($('#ring').disabled)return
  chime.pause();chime.currentTime=0
  document.body.classList.add('ringing')
  bellLabel('Ringing…')
  stage?.bells(chime)
  chime.play().catch(error=>{if(error.name==='AbortError')return;chime.onended();bellLabel('Try the bells again')})
}
function bellLabel(label){
  $('#ring').textContent=label
  if($('#club-shot')){
    $('#club-shot').disabled=$('#ring').disabled
    $('#club-label').textContent=label
  }
}
chime.onended=()=>{
  document.body.classList.remove('ringing')
  bellLabel($('#ring').disabled?'Turn sound on to ring the bells':'Ring Denny Chimes')
}
$('#ring').onclick=ring
const roles=[
  'I spent last summer in Stamford, Connecticut, building AI tools for ISG’s advisors.',
  'I looked into how we could use fewer tokens when working with AI and wrote up what I learned for the team.',
  'I helped automate parts of the review process for AI assistants in n8n. We kept a human in the loop for approvals.'
]
const rolesNav=[...document.querySelectorAll('#intern-steps button')]
let role=0
function chooseRole(n){
  role=n
  rolesNav.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
  const p=$('#intern-story')
  p.textContent=roles[n]
  if(!reduced.matches)p.animate([{opacity:0,transform:'translateY(8px)'},{opacity:.9,transform:'none'}],{duration:360})
  if(failed)setPoster(n?'role-'+n+(mobile.matches?'-portrait':''):8)
  stage?.role(n)
}
rolesNav.forEach((button,i)=>button.onclick=()=>{chooseRole(i);sound.cue('flip')})
const places=[...document.querySelectorAll('#places button')]
function visit(i){
  place=(i+4)%4
  const destinations=[['about'],['quad','hockey','engineering','ai-club','gradepath'],['isg'],['launch']][place]
  document.querySelectorAll('#stops article').forEach((s,n)=>s.hidden=n!==place)
  places.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===place)))
  $('.map-links').replaceChildren(...destinations.map(id=>{
    const a=document.createElement('a')
    a.href='#'+id;a.textContent=titles[id]||'About me'
    return a
  }))
  $('#travel').textContent='Next stop'
  if(failed)setPoster(place?'5-'+place:5)
  stage?.select(place)

}
places.forEach((b,i)=>b.onclick=()=>{visit(i);sound.cue('flight')})
$('#travel').onclick=()=>places[(place+1)%4].click()
const explanation=[
  ['College Algebra', 'This is a sample class. The 82% on the home screen is what I’d need on the final to finish with an A.', 'Course grades'],
  ['The grading policy', 'My lowest midterm here is a 67%. In this class, a higher final replaces that score.', 'Final exam'],
  ['An 82% on the final', 'That 82% counts for the final and replaces the 67% on the midterm. My projected grade comes out to 90%.', 'Done']
]
let explaining=false
function rule(on,n=0){
  explaining=on
  $('#gradepath').classList.toggle('demonstrating',on)
  $('#rule-story').hidden=!on
  if(on)stage?.reset()
  screen(n)
}
$('#rule').onclick=()=>rule(true)
$('#prev-step').onclick=()=>rule(true,Math.max(0,screenIndex-1))
$('#next-step').onclick=()=>{if(screenIndex===2)rule(false);else rule(true,screenIndex+1)}
$('#end-rule').onclick=()=>rule(false)
function screen(i){
  if(explaining){
    const [title,text,action]=explanation[i]
    $('#rule-title').textContent=title
    $('#rule-text').textContent=text
    $('#prev-step').hidden=!i
    $('#next-step').textContent=action
    if(!reduced.matches)$('#rule-story').animate([{opacity:.25,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:280})
  }
  if(page==='gradepath'&&failed)setPoster(['today','course','what-if'][i])
  screenIndex=i
  $('#homeScreen').setAttribute('aria-pressed',String(!i))
  $('#advance').textContent=['Open course','What if','Back to course'][i]
  stage?.screen(i,explaining)
}
$('#homeScreen').onclick=()=>screen(0)
$('#advance').onclick=()=>screen(screenIndex===1?2:1)
$('#zoom').onclick=()=>location.hash='enlarge'
const inDetail=()=>document.body.classList.contains('detail')
function detail(on){
  document.body.classList.toggle('detail',on)
  $('#large').setAttribute('aria-pressed',String(on))
  $('#magnify').value=100
  stage?.zoom(1)
  ;(on?model:$('#large')).focus({preventScroll:true})
}
$('#magnify').oninput=e=>stage?.zoom(e.target.valueAsNumber/100)
$('#large').onclick=()=>detail(true)
$('#done').onclick=()=>detail(false)
$('#reset').onclick=()=>{$('#magnify').value=100;stage?.reset()}
$('#flip').onclick=()=>{
  if(stage)stage.flip()
  else setPoster(poster.src.endsWith('4.webp')?'reverse':4)
  sound.cue('flip')
}
$('#explode').onclick=e=>{
  const on=e.currentTarget.getAttribute('aria-pressed')!=='true'
  e.currentTarget.setAttribute('aria-pressed',String(on))
  e.currentTarget.textContent=on?'Restore scan':'Reveal joints'
  stage?.open(on);sound.cue('flight')
}
$('#peak').onclick=()=>{
  const result=stage?.peak()
  if(result)$('#progressNote').textContent='Peak right knee bend  ·  '+result+'°'
  if($('#explode').getAttribute('aria-pressed')!=='true')$('#explode').click()
}
model.addEventListener('inspect',event=>{
  if(inDetail()&&index!==4){
    const input=$('#magnify')
    input.value=input.valueAsNumber>105?100:147
    stage?.zoom(input.valueAsNumber/100);return
  }
  if(index===7)location.hash='hockey'
  if(index===1){
    if(event.detail&&!event.detail.display){stage?.reset();return}
    const uv=event.detail?.uv
    if(explaining){screen((screenIndex+1)%3);return}
    if(!screenIndex)screen(uv&&uv.x>.58&&uv.y>.37&&uv.y<.58?2:1)
    else if(screenIndex===1)screen(uv&&uv.y<.14?0:2)
    else screen(0)
  }
  if(index===2)$('#explode').click()
  if(index===3)ring()
  if(index===4)$('#flip').click()
  if(index===5)$('#travel').click()
  if(index===6)$('#lift').click()
  if(index===8)chooseRole((role+1)%3)
})
function pageView(id,template,previous){
  content.replaceChildren(template.content.cloneNode(true))
  const title=content.querySelector('h2')
  title.id='page-title'
  const parent={team:'hockey',campus:'ai-club',product:'gradepath',research:'engineering',enlarge:previous==='product'?'product':'gradepath',battery:'work',venture:'work'}
  if(parent[id]){
    const back=document.createElement('a')
    back.className='back';back.href='#'+parent[id]
    back.textContent='Back to '+(titles[parent[id]]||{product:'how it works',work:'work'}[parent[id]])
    content.prepend(back)
  }
  if(id==='campus'){
    index=3
    body.dataset.scene='3'
    $('#club-tower').append($('#space'))
    $('#club-shot').onclick=ring
    chime.onended()
    stage?.show(index)
  }
  if(id==='team')mountGallery()
  if(id==='work'){
    const image=$('#workCover img')
    const previews={github:'github',audio:'sound-slice',review:'model-review',orbit:0,gradepath:1,engineering:2,'ai-club':'presenting',hockey:4,isg:8,battery:'',venture:''}
    for(const link of content.querySelectorAll('.directory a')){
      link.onmouseenter=link.onfocus=()=>{
        const n=previews[link.dataset.preview||link.hash.slice(1)]
        if(n!==0&&!n)return
        image.src='assets/orbit/'+n+(n==='github'?'.svg':'.webp')
        if(!reduced.matches)image.animate([{opacity:.35,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:320})
      }
    }
  }
  if(id==='enlarge'){
    if(previous!=='gradepath')screenIndex=0
    const tabs=[...content.querySelectorAll('button')]
    const choose=n=>{
      screenIndex=n
      $('#inspect').src='assets/orbit/'+['today','course','what-if'][n]+'.webp'
      tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)))
    }
    tabs.forEach((el,i)=>el.onclick=()=>choose(i))
    $('#inspect').onclick=()=>choose((screenIndex+1)%3)
    choose(screenIndex)
  }
  if(id==='contact')$('#copyMail').onclick=async()=>{
    try{await navigator.clipboard.writeText($('.mail').textContent);$('#copyMail').textContent='Email copied'}
    catch{window.getSelection().selectAllChildren($('.mail'));$('#copyMail').textContent='Email selected'}
  }
  document.title=(title.textContent||'GradePath')+' | Zachary Groves'
}
const touch=matchMedia('(pointer:coarse)')
const instructions=()=>touch.matches?'Drag to move the goalie, then cut back and lift your finger to shoot. Aim for gold. Red means you’re wide or on the post.':'Drag to pull the goalie across, then release to shoot. Or aim with the arrow keys and shoot with Space. Red means you’re wide or on the post.'
const markers=[...document.querySelectorAll('#markers i')]
const scoreboard=$('#scoreboard'),clock=$('#time-left'),clockFill=$('#clock-track div'),count=$('#goal-count')
$('#rink-score').addEventListener('rinkstatus',({detail})=>{
  const {attempt,remaining,goals,result,windowTime}=detail
  const marker=markers[attempt-1]
  const state=result?result==='goal'?'goal':'miss':'current'
  if(marker.dataset.state!==state){
    marker.dataset.state=state
    if(!reduced.matches&&result)marker.animate([{transform:'scale(1.65)'},{transform:'scale(1)'}],{duration:250})
  }
  const label=goals+' goal'+(goals===1?'':'s')
  if(count.textContent!==label)count.textContent=label
  clock.textContent=remaining.toFixed(1)+'s'
  clockFill.style.transform='scaleX('+remaining/windowTime+')'
  scoreboard.classList.toggle('urgent',remaining<1.65&&!result)
})
let edition=0
const finishes=['Original','','Breakaway Ice','Hat Trick Gold']
function setEdition(n){
  edition=n
  $('#collection').hidden=failed||!(record.best>=2)
  $('#collect').hidden=!n
  $('#edition').textContent=finishes[n]+'  ·  Change finish'
  $('#edition').setAttribute('aria-label',finishes[n]+'. Change card finish')
  stage?.edition(n)
}
$('#edition').onclick=()=>{
  setEdition(edition===record.best?0:edition===0?2:3)
  sound.cue('flip')
}
$('#collect').onclick=()=>stage?.collect()
function startRound(){
  if(failed){location.replace('#hockey');return}
  round={dest:'hockey'}
  markers.forEach(m=>delete m.dataset.state)
  paused=true;ended=false
  document.body.dataset.mode='rink'
  $('#arcade').hidden=false
  $('#roundName').textContent='Alabama Hockey  ·  Breakaway'
  document.title='Breakaway | Zachary Groves'
  $('#instructions').textContent=touch.matches?'Drag to aim. Lift to shoot.':'Drag and release to shoot, or aim with the arrows and press Space.'
  $('#bypass').textContent='Leave ice'
  field.setAttribute('aria-label','Alabama hockey breakaway')
  $('#continue').disabled=!stage
  if(stage)stage.startGame(complete,sound.cue)
  intermission('Alabama Hockey','Breakaway','Three shots. Score twice for Breakaway Ice or all three for Hat Trick Gold. '+instructions(),stage?'Drop the puck':'Loading rink…')
}
function intermission(label,title,body,action){
  $('.hud').inert=true;field.inert=true;finger=null
  $('#break-caption').textContent=label
  $('#break-title').textContent=title
  $('#break-text').textContent=body
  $('#continue').textContent=action
  $('#retry').hidden=!ended
  $('#break').hidden=false;$('#continue').focus({preventScroll:true})
  stage?.pause(true);sound.atmosphere()
}
function complete(score,max){
  if(!round)return
  ended=true
  round.won=score>=2
  record.best=Math.max(score,record.best||0)
  save()
  const titles=['Shut out','One short','You win','Hat trick']
  const result=['Try pulling the goalie to one post before you cut back to the other.','You got one past the goalie. It takes two to win the round.','You earned Breakaway Ice. Score all three to collect the gold edition.','Three for three. You earned the Hat Trick Gold card.'][score]
  intermission(score+' / '+max+' goals',titles[score],result,round.won?'See the card':'Behind the season')
}
function pause(on){
  if(!round||ended||!stage||paused===on)return
  paused=on
  if(on){
    for(const k of ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','a','s','w','d',' ','Enter'])stage.steer(k,false)
    intermission('Alabama Hockey','Paused',instructions(),'Resume')
  }else{
    $('.hud').inert=false;field.inert=false
    $('#break').hidden=true
    field.focus({preventScroll:true})
    stage.pause(false);sound.atmosphere()
  }
}
$('#continue').onclick=()=>{
  if(paused)pause(false)
  else location.hash=round.won?'hockey':'team'
}
$('#pause').onclick=()=>pause(true)
$('#retry').onclick=()=>{startRound();pause(false)}
$('#bypass').onclick=()=>location.hash='hockey'
$('#mute').onclick=()=>{$('#audio').click();field.focus({preventScroll:true})}
let finger
function pointer(e,down){
  const r=field.getBoundingClientRect()
  stage?.move(2*(e.clientX-r.x)/r.width-1,1-2*(e.clientY-r.y)/r.height,down)
}
field.onpointerdown=e=>{
  if(e.button||!e.isPrimary||paused||ended)return
  finger=e.pointerId;field.setPointerCapture(finger);pointer(e,true)
}
field.onpointermove=e=>{if(e.pointerId===finger)pointer(e,true)}
field.onpointerup=e=>{if(e.pointerId===finger){pointer(e,false);finger=null}}
field.onpointercancel=()=>{finger=null;pause(true)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&round)pause(true)})
const body=document.body
function cinema(active){
  $('main').inert=$('header').inert=$('footer').inert=active
  body.classList.toggle('launching',active)
  if(active){arrivalCue=0;$('#skip').focus({preventScroll:true})}
}
let relaunch=false,arrivalCue=0
$('#replay').onclick=()=>{
  relaunch=!!stage&&!reduced.matches
  location.hash='launch'
}
$('#lift').onclick=()=>{
  if(reduced.matches||!stage){location.hash='orbit';return}
  $('#skip').textContent='Skip to Starlink'
  cinema(true)
  stage.lift(()=>sound.cue('lift'))
}
function land(){
  cinema(false)
  $('#orbit').hidden=false
  if(!reduced.matches)$('#orbit').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'})
  if(document.activeElement===$('#skip'))$('#orbit a').focus({preventScroll:true})
}
$('#space').addEventListener('arrival',e=>{
  if(page!=='launch'||!body.classList.contains('launching'))return
  if(arrivalCue===0&&e.detail>=.186){arrivalCue=1;sound.cue('flip')}
  if(arrivalCue===1&&e.detail>=.64){arrivalCue=2;sound.cue('flight')}
  if(e.detail>=1&&location.hash!=='#orbit')location.hash='orbit'
})
$('#skip').onclick=()=>{
  stage?.finish()
  location.hash='orbit'
}
function render(){
  const previous=page,wasLaunching=body.classList.contains('launching')
  let id=location.hash.slice(1)||'home'
  const redirects={top:'home',scale:'launch',signal:'orbit',links:'contact',spacex:'orbit',experience:'isg','projects-title':'work',chimes:'quad',places:'map',log:'map'}
  if(id.startsWith('fly/'))id=id.slice(4)
  if(Object.hasOwn(redirects,id))id=redirects[id]
  const template=document.getElementById(id)
  const full=template instanceof HTMLTemplateElement
  const playing=id==='shootout'
  if(!full&&!playing&&!chapters.some(s=>s.id===id))id='home'
  if(inDetail())detail(false)
  if(round){stage?.leave();finger=null;round=null;sound.atmosphere()}
  $('main').inert=$('header').inert=$('footer').inert=false
  document.body.classList.remove('launching','turned','quad','alternate')
  body.classList.toggle('quad',id==='quad')
  explaining=false
  $('#gradepath').classList.remove('demonstrating')
  $('#rule-story').hidden=true
  model.tabIndex=failed||id==='home'||id==='ai-club'?-1:0
  if(previous&&previous!==id&&!document.startViewTransition&&sequence.includes(id)&&!reduced.matches&&id!=='orbit'){
    const transition=document.querySelector('#light-cut')
    if(previous==='home'||id==='hockey')transition.animate([{opacity:.38},{opacity:0}],{duration:550,easing:'ease-out'})
  }
  document.body.dataset.mode=full?'page':'scene'
  document.body.dataset.page=page=id
  window.scrollTo(0,0)
  chime.pause();chime.onended()
  reader.hidden=!full
  $('#arcade').hidden=true
  if($('#club-tower'))$('.stage').append($('#space'))
  content.replaceChildren()
  for(const a of document.querySelectorAll('header nav a')){
    const active=id==='quad'?'map':full&&!['about','contact'].includes(id)?'work':id
    if(a.hash==='#'+active)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  if(full){pageView(id,template,previous);return}
  if(playing){startRound();return}
  document.title=(titles[id]||'Portfolio')+' | Zachary Groves'
  index=id==='quad'?3:chapters.findIndex(s=>s.id===id)
  document.body.dataset.scene=index
  chapters.forEach(s=>s.hidden=s.id!==id)
  $('#progressNote').textContent=''
  $('#explode').setAttribute('aria-pressed','false');$('#explode').textContent='Reveal joints'
  $('#hint').textContent=['Drag to rotate','Tap the screen','','Tap the tower','Drag the card','Drag the globe','','',''][index]
  model.title=id==='orbit'?'Drag to rotate. Shift-drag or twist with two fingers to roll.':''
  $('#large').title=id==='orbit'?'Full screen and zoom':'Inspect in full screen'
  model.setAttribute('aria-label',id==='orbit'?'Starlink satellite. Drag or use arrow keys to rotate. Shift and drag, or press Q and E, to roll. Enter resets.':titles[id]+'. Arrow keys rotate. Space explores. Enter resets.')
  setPoster(index)
  stage?.show(index)
  if(!index&&previous==='launch'&&wasLaunching)land()
  if(index===8)chooseRole(0)
  if(index===6){
    $('#lift').hidden=failed||reduced.matches
    $('#launch a').textContent=failed||reduced.matches?'Continue to Starlink':'Skip to Starlink'
  }
  if(!index)$('#replay').hidden=failed||reduced.matches
  if(index===6&&relaunch){relaunch=false;requestAnimationFrame(()=>{if(page==='launch')$('#lift').click()})}
  const locationIndex={quad:1,home:0,about:0,hockey:1,team:1,'ai-club':1,campus:1,gradepath:1,engineering:1,isg:2,launch:3,orbit:3}
  if(index===5)visit(locationIndex[previous]??locationIndex[record.last]??0)
  const current=sequence.indexOf(id)
  const next=id==='quad'?'ai-club':sequence[current+1]||'contact'
  const prev=id==='quad'&&previous==='map'?'map':previous==='quad'&&['ai-club','engineering'].includes(id)?'quad':sequence[current-1]||'home'
  $('#forward').href='#'+next
  $('#forward').textContent=titles[next]||'Contact'
  $('#earlier').href='#'+prev;$('#earlier').textContent=titles[prev]
  $('#itinerary').textContent=['Woodcliff Lake, NJ','Tuscaloosa, AL','Stamford, CT','Redmond, WA'][locationIndex[id]]||''
  if(id==='home'){
    const resume=record.last&&sequence.includes(record.last)
    const shortcut=$('.routeLink')
    shortcut.href=resume?'#'+record.last:'#about'
    shortcut.textContent=resume?'Resume at '+titles[record.last]:'More about me'
  }
  if(id==='hockey')setEdition(record.best>=2?record.best:0)
  if(id==='hockey'&&record.best!==null)$('#progressNote').textContent='Best round  ·  '+record.best+' / 3 goals'
  if(sequence.includes(id)&&id!=='home'){record.last=id;save()}
  screen(previous==='enlarge'&&id==='gradepath'?screenIndex:0)
}
const alternate=on=>{if(page==='home')body.classList.toggle('alternate',on)}
const campusLink=$('#off-ice')
campusLink.onmouseenter=campusLink.onfocus=()=>alternate(true)
campusLink.onmouseleave=campusLink.onblur=()=>alternate(false)
let transition
window.addEventListener('hashchange',()=>{
  const next=location.hash.slice(1)
  const cut=document.startViewTransition&&!reduced.matches&&!round&&!body.classList.contains('launching')
    &&next!=='shootout'&&next!=='orbit'&&!relaunch&&page!=='orbit'
  transition?.skipTransition()
  if(!cut){render();return}
  const backwards=next==='home'||(sequence.indexOf(next)>=0&&sequence.indexOf(next)<sequence.indexOf(page))
  document.documentElement.classList.toggle('returning',backwards)
  transition=document.startViewTransition(render)
  transition.ready.catch(()=>{})
})
window.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  if(round){
    if(e.key==='Escape'){if(ended)location.hash=round.dest;else pause(!paused);return}
    if(paused||ended||e.target.closest('button,a'))return
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','w','a','s','d'].includes(e.key)){
      e.preventDefault();stage?.steer(e.key,true)
    }
    return
  }
  if(e.key==='Escape'){
    if(explaining)rule(false)
    else if(inDetail())detail(false)
    else if(document.body.classList.contains('launching'))$('#skip').click()
    else location.hash=$('.back')?.hash||'home'
    return
  }
  if(e.target.matches('input'))return
  if(!reader.hidden){
    if(page==='team'&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      const step=$(e.key==='ArrowRight'?'#next-photo':'#prev-photo')
      if(!step.hidden&&!e.repeat)step.click()
    }
    return
  }
  if(document.body.classList.contains('launching'))return
  if(page==='engineering'&&e.key===' '&&!e.target.closest('a,button:not(#play)')&&!e.repeat){
    e.preventDefault();$('#play').click();return
  }
  if(e.target===model&&stage){
    if(e.key===' '){e.preventDefault();model.dispatchEvent(new Event('inspect'));return}
    if(page==='orbit'&&['q','e'].includes(e.key.toLowerCase())){
      e.preventDefault();stage.key(e.key.toLowerCase());return
    }
    if(e.key.startsWith('Arrow')||e.key==='Enter'){
      e.preventDefault();if(e.key==='Enter')$('#reset').click();else stage.key(e.key);return
    }
  }
  if(inDetail())return
  if(explaining&&['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();screen(Math.max(0,Math.min(2,screenIndex+(e.key==='ArrowRight'?1:-1))));return
  }
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    if(page==='map')visit(place+(e.key==='ArrowRight'?1:-1))
    else if(page==='home')location.hash='hockey'
    else if(page==='launch'&&e.key==='ArrowRight')$('#lift').click()
    else $(e.key==='ArrowRight'?'#forward':'#earlier').click()
  }
})
window.addEventListener('keyup',e=>{if(round)stage?.steer(e.key,false)})
window.addEventListener('pointermove',e=>{
  if(round||reduced.matches||!reader.hidden||e.pointerType!=='mouse')return
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
  if(page==='home'||page==='ai-club'){
    const cover=$('#cover')
    cover.style.setProperty('--x',x*14+'px');cover.style.setProperty('--y',y*10+'px')
  }
  $('.sky').style.setProperty('--panX',-x*13+'px')
  $('.sky').style.setProperty('--panY',-y*10+'px')
  stage?.hover(x,y)
})
window.addEventListener('wheel',e=>{
  if(inDetail()&&!e.ctrlKey){
    const input=$('#magnify')
    input.value=input.valueAsNumber-Math.min(7,Math.max(-7,e.deltaY*.21))
    stage?.zoom(input.valueAsNumber/100)
  }
},{passive:true})
document.addEventListener('click',e=>{
  if(e.target.closest('a,button')&&!e.target.closest('#audio,#mute,#ring,#club-shot,#lift,#flip,#explode,#travel,#places'))sound.cue('tap')
})
function fallback(){
  if(inDetail())detail(false)
  stage=null;failed=true
  document.body.classList.remove('ready','launching')
  document.body.classList.add('static')
  model.tabIndex=-1
  if(round)location.replace('#'+round.dest)
  else render()
}
render()
import('./assets/orbit/stage.js?v=12').then(({createStage})=>{
  stage=createStage($('#space'),model,mobile,reduced,reader,fallback)
  if(!round)stage.show(index)
  if(index===8)stage.role(role)
  if(round)startRound()
  else if(index===5)visit(place)
  else if(index===1)screen(screenIndex)
  else if(index===4)setEdition(edition)
}).catch(e=>{console.warn('Static scene mode',e);fallback()})
