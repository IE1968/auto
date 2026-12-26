const testing=location.search==='?test'&&window!==window.top
const $=q=>document.querySelector(q), main=$('main')
$('#paints').innerHTML=gradients
function read(key){if(testing)return null;try{return localStorage.getItem('toys-'+key)}catch{return null}}
function store(key,val){if(testing)return;try{localStorage.setItem('toys-'+key,val)}catch{}}
let sound=!testing&&read('sound')!=='off',audio,timer,id=-1,selected=-1,stop=()=>{}
const saved=toys.map((t,i)=>new Set((read(i)||'').split(',').filter(n=>/^(?:[0-9]|1[0-4])$/.test(n)).map(Number)))
function speak(message){
 if(!sound||!window.speechSynthesis)return
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(message)
 u.lang='de-DE';u.rate=.91
 const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('de'))
 if(voice)u.voice=voice
 speechSynthesis.speak(u)
}
function note(message){
 clearTimeout(timer);$('#notice').textContent=message;speak(message)
 timer=setTimeout(()=>$('#notice').textContent='',1700)
}
function audioChannel(){
 const Context=window.AudioContext||window.webkitAudioContext
 if(!sound||!Context)return
 if(!audio||audio.state==='closed')audio=new Context()
 if(audio.state!=='running')audio.resume().catch(()=>note('Bitte schalte den Ton ein.'))
 return audio
}
let hornGain
function shipHorn(){
 if(!sound){note('Schalte oben den Ton ein.');return}
 const ctx=audioChannel()
 if(!ctx){note('Ton ist hier nicht verfügbar.');return}
 window.speechSynthesis?.cancel()
 const now=ctx.currentTime
 hornGain?.disconnect()
 hornGain=ctx.createGain()
 const volume=hornGain.gain
 volume.setValueAtTime(0,now)
 volume.linearRampToValueAtTime(.32,now+.055)
 volume.setValueAtTime(.29,now+.87)
 volume.linearRampToValueAtTime(0,now+1.15)
 hornGain.connect(ctx.destination)
 for(const hz of [196,247]){
  const tone=ctx.createOscillator()
  tone.type='triangle'
  tone.frequency.setValueAtTime(hz*.96,now)
  tone.frequency.linearRampToValueAtTime(hz,now+.09)
  tone.connect(hornGain)
  tone.start(now);tone.stop(now+1.16)
 }
}
function beep(freq=520){
 if(!audioChannel())return
 const a=audio.createOscillator(),v=audio.createGain()
 a.frequency.value=freq;v.gain.value=.09
 v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.28)
 a.connect(v).connect(audio.destination);a.start();a.stop(audio.currentTime+.3)
}
function speaker(){
 return `<svg aria-hidden="true" viewBox="0 0 32 32">${path('M3 11H9L17 4V28L9 21H3Z','#15416b',0)+line(sound?'M21 10Q27 16 21 22M25 5Q36 16 25 27':'M21 11L30 21M30 11L21 21','#15416b',3)}</svg>`
}
function page(mode,title,html){
 stop();stop=()=>{};window.speechSynthesis?.cancel();$('#notice').textContent=''
 main.className=mode
 main.innerHTML=`<header><button class="round back" aria-label="${mode==='home'?'Spiel erklären':'Fahrzeugauswahl'}">${mode==='home'?'?':'<svg viewBox="0 0 32 32">'+path('M2 16L16 3L30 16H26V29H19V20H13V29H6V16Z','#123868',1)+'</svg>'}</button><h1>${title}</h1><button class="round sound" aria-label="Ton" aria-pressed="${sound}">${speaker()}</button></header>${html}`
 $('.back').onclick=mode==='home'?()=>note('Wähle ein Fahrzeug und bau es zusammen!'):home
 $('.sound').onclick=e=>{
  sound=!sound;store('sound',sound?'on':'off')
  e.currentTarget.innerHTML=speaker();e.currentTarget.setAttribute('aria-pressed',sound)
  if(sound){audioChannel();speak('Ton an')}
  else{hornGain?.disconnect();window.speechSynthesis?.cancel()}
 }
}
function home(){
 id=-1
 page('home','Meine <b>Werkstatt</b>',`<div class="grid">${toys.map((t,i)=>`<button class="card" style="--tint:${t.hue}">${picture(i)}<span class="label">${t.name}</span>${saved[i].size?`<span class="badge">${saved[i].size===15?'✓':saved[i].size+'/15'}</span>`:''}</button>`).join('')}</div>`)
 document.querySelectorAll('.card').forEach((b,i)=>b.onclick=()=>{
  id=i;build()
  speak(toys[i].name+(saved[i].size===15?'. Los geht’s!':'. Wähle ein Teil. Tippe dann auf das Plus.'))
 })
}
function build(){
 selected=-1
 const done=saved[id],parts=toys[id].parts
 const available=parts.map((_,i)=>i).filter(i=>!done.has(i)).slice(0,3)
 page('build',toys[id].name,`<div class="board"><svg viewBox="0 0 320 205">${parts.map((p,i)=>`<g id="part${i}" opacity="${done.has(i)?1:available.includes(i)?.32:.075}">${p.art}</g>`).join('')}<g id="guide"></g></svg><div class="progress">${done.size} / 15</div></div><div class="tray"></div>`)
 const tray=$('.tray'),board=$('.board svg')
 if(done.size===parts.length){
  tray.innerHTML='<button class="action again">↺ Neu bauen</button><button class="action start">▶ Los geht’s!</button>'
  $('.start').onclick=()=>{if(saved[id].size===parts.length)ride(id)}
  $('.again').onclick=()=>{
   tray.innerHTML='<button class="action yes">Teile lösen</button><button class="action no">Zurück</button>'
   $('.yes').onclick=()=>{done.clear();store(id,'');build()};$('.no').onclick=build
  }
  return
 }
 const bounds=i=>$('#part'+i).getBBox()
 function choose(i){
  selected=i
  const {x,y,width:w,height:h}=bounds(i)
  const r=Math.max(15,Math.min(25,Math.max(w,h)/2))
  $('#guide').innerHTML=`<g opacity=".66">${parts[i].art}</g>`+dot(x+w/2,y+h/2,r,'#ffec5666',6,'white')+dot(x+w/2,y+h/2,r,'none',3,'#b45600')+line(`M${x+w/2-6} ${y+h/2}h12m-6 -6v12`,'#663900',3)
  tray.querySelectorAll('button').forEach(b=>b.classList.toggle('chosen',+b.dataset.n===i))
  speak(parts[i].name)
 }
 function fit(x,y){
  if(selected<0){note('Wähle zuerst ein Teil.');return}
  const i=selected,b=bounds(i)
  const p=new DOMPoint(x,y).matrixTransform(board.getScreenCTM().inverse())
  const dx=p.x-b.x-b.width/2,dy=p.y-b.y-b.height/2
  if(Math.abs(dx)>Math.min(45,Math.max(24,b.width/2+6))||Math.abs(dy)>Math.min(45,Math.max(24,b.height/2+6))){
   note('Tippe auf das Plus.');return
  }
  done.add(i);store(id,[...done].join(','));beep(440+done.size*30);build()
  if(done.size===15)note('Geschafft! Los geht’s!')
 }
 board.onclick=e=>fit(e.clientX,e.clientY)
 for(const i of available){
  const b=document.createElement('button'),{x,y,width:w,height:h}=bounds(i)
  const width=Math.max(w+10,(h+10)*1.6,42)
  b.className='piece';b.dataset.n=i;b.setAttribute('aria-label',parts[i].name)
  b.innerHTML=`<svg viewBox="${x+w/2-width/2} ${y+h/2-width/3.2} ${width} ${width/1.6}">${parts[i].art}</svg>`
  tray.append(b)
  b.onclick=e=>{
   if(e.detail)return
   if(selected!==i){choose(i);return}
   const p=new DOMPoint(x+w/2,y+h/2).matrixTransform(board.getScreenCTM())
   fit(p.x,p.y);$('.piece,.start')?.focus()
  }
  b.onpointerdown=e=>{
   if(!e.isPrimary)return
   choose(i);b.setPointerCapture(e.pointerId)
   let ghost
   b.onpointermove=m=>{
    if(!ghost&&Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)>9){
     ghost=document.createElement('div');ghost.className='ghost';ghost.innerHTML=b.innerHTML;main.append(ghost)
    }
    if(ghost){ghost.style.left=m.clientX+'px';ghost.style.top=m.clientY+'px'}
   }
   b.onpointerup=b.onpointercancel=m=>{
    b.onpointermove=null;ghost?.remove()
    if(ghost&&m.type==='pointerup')fit(m.clientX,m.clientY)
   }
  }
 }
}
home()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn)
