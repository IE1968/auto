function scenery(i){
 const sky=repeat(5,k=>group(`translate(${k*250} ${50+k%3*58})`,dot(0,0,29,'white',0)+dot(42,-10,38,'white',0)+dot(75,0,29,'white',0)))
 if(i===6)return sky+coast()
 const ground=path('M0 320Q150 140 360 310Q530 140 790 300Q990 105 1200 320V480H0Z','#72cb64',0)
 const street=path('M0 395H1200V530H0Z','#4a607c',0)+line('M0 404H1200M0 521H1200','#f5eebb',6)+repeat(10,k=>line(`M${k*120} 471h68`,'white',7))
 const pines=repeat(9,k=>group(`translate(${k*137} 387) scale(${.55+k%3*.25})`,box(0,-50,15,50,'orange')+path('M7 -144L-32 -82H-16L-45 -34H56L29 -82H45Z','green')))
 const city=repeat(6,k=>group(`translate(${k*200} 380)`,box(0,-170-k%3*35,170,170+k%3*35,['orange','blue','gold'][k%3])+repeat(9,j=>box(18+j%3*50,-144+Math.floor(j/3)*49,33,37,'glass'))))
 const airport=box(610,256,400,126,'white')+box(626,271,365,45,'glass')+box(500,180,66,201,'white')+path('M478 123H591L572 185H494Z','glass')+box(472,106,125,22,'navy')+dot(530,96,10,'red')+repeat(7,k=>box(649+k*50,335,28,47,'navy'))
 return sky+ground+(i===2?city:i>=3?airport:pines)+street+
 (i===0?repeat(20,k=>`<rect x="${800+k%2*20}" y="${402+Math.floor(k/2)*12}" width="20" height="12" fill="${(k+Math.floor(k/2))%2?'white':'#18253f'}"/>`):'')+
 (i===1?path('M710 435L785 375L854 435Z','orange'):'')
}
const space=()=>repeat(105,k=>dot((k*173+31*k*k)%1200,Math.abs(Math.sin(k*473.82))*592,1+k%3,'#fffbea',0))+
 group('translate(790 196) rotate(-17)',dot(0,0,74,'orange')+`<ellipse rx="123" ry="19" fill="none" stroke="#ffe38b" stroke-width="14"/>`)+dot(410,450,47,'purple')+
 repeat(4,k=>group(`translate(${615+k*124} ${336+k*74%210})`,path('M-25 -9L-4 -28L24 -12L21 18L-12 26L-28 9Z','silver')+dot(6,-6,8,'navy',0)+dot(-8,9,5,'navy',0)))
function ride(i){
 if(saved[i].size!==toys[i].parts.length)return
 const ship=i===6,rocket=i===5,fly=i>=3&&i<=5
 const buttons=rocket?['left','right','down','up']:fly?['brake','go','down','up']:['brake','go',...i===0?[]:['special']]
 const labels={left:'Links',right:'Rechts',brake:'Bremsen',go:'Gas',up:'Hoch',down:'Runter',special:ship?'Horn':i===1?'Springen':'Löschen'}
 const signs={left:'←',right:'→',brake:'Ⅱ',go:'▶',up:'↑',down:'↓',special:ship?'♫':i===1?'↗':'💧'}
 page('ride',toys[i].name,`<div class="scene">
 <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice">
 <g id="stars" opacity="0">${rocket?space()+group('translate(0 -600)',space()):''}</g>
 <g id="land">${rocket?box(-400,405,1900,150,'silver')+box(125,368,330,42,'navy')+box(119,54,49,312,'red')+repeat(6,k=>box(119,60+k*49,49,21,'white'))+box(144,102,105,19,'silver'):repeat(3,k=>group(`translate(${1200*k} 0)`,scenery(i)))}</g>
 <g id="clouds"></g><g id="fire">${i===2?path('M0 0Q-50 -54 -14 -91L0 -66Q26 -110 13 -130Q102 -33 42 0Z','orange')+path('M10 0Q0 -30 23 -56Q55 -15 32 0Z','gold'):''}</g>
 <g id="vehicle">${rocket?path('M40 77L-40 100L40 123Z','gold',0):''}${art(i)}</g>
 <g id="water"></g></svg></div>
 <div class="controls">${buttons.map(k=>`<button class="action ${k}" data-key="${k}" aria-label="${labels[k]}"><span>${signs[k]}</span>${labels[k]}</button>`).join('')}</div>`)
 const keys=new Set(),held=new Map()
 const keymap={ArrowLeft:rocket?'left':'brake',ArrowRight:rocket?'right':'go',ArrowUp:fly?'up':'special',ArrowDown:fly?'down':'brake',' ':'special'}
 function press(k){
  if(k==='special'&&ship)shipHorn()
  if(k==='special'&&i===1&&height===0)vy=550
  if(k==='special'&&i===2){spray=3;beep(680)}
  if(k==='special'&&i===2&&((distance+420)%1200<360||(distance+420)%1200>=510))note('Fahr näher ans Feuer.')
  if(k==='go')speed=Math.max(speed,100)
 }
 function keyboard(e){
  if(e.key==='Escape'){home();return}
  if(e.key===' '&&e.target.tagName==='BUTTON')return
  const k=keymap[e.key];if(!buttons.includes(k))return
  e.preventDefault()
  if(e.type==='keydown'){if(!e.repeat)press(k);keys.add(k)}else keys.delete(k)
 }
 const heldKey=k=>keys.has(k)||[...held.values()].includes(k)
 let height=0,speed=0,vy=0,distance=0,x=310,spray=0,jump=0,frame,last=performance.now()
 const vehicle=$('#vehicle'),land=$('#land'),stars=$('#stars'),fire=$('#fire'),water=$('#water')
 const clouds=$('#clouds')
 if(fly&&!rocket)clouds.innerHTML=repeat(8,k=>group('translate('+(k*340)+' '+(-370+k%3*125)+')',dot(0,0,46,'white',0)+dot(51,-21,57,'white',0)+dot(118,0,37,'white',0)))
 if(ship)water.innerHTML=line('M-200 174Q-120 155 0 174T135 176M139 176Q207 189 282 162','#e9ffff',10)+line('M-120 192Q-45 178 59 192','#baffff',6)
 const ladderEl=vehicle.querySelector('.ladder')
 const clear=()=>{held.clear();keys.clear();speed=0;spray=0}
 window.addEventListener('keydown',keyboard);window.addEventListener('keyup',keyboard);window.addEventListener('blur',clear)
 for(const b of document.querySelectorAll('[data-key]')){
  const k=b.dataset.key
  if(ship&&k==='special'){b.onclick=shipHorn;continue}
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held.set(e.pointerId,k);press(k)}
  b.onlostpointercapture=e=>held.delete(e.pointerId)
  b.onclick=e=>{if(!e.detail){press(k);keys.add(k);setTimeout(()=>keys.delete(k),380)}}
  b.oncontextmenu=e=>e.preventDefault()
 }
 const set=(el,t)=>el.setAttribute('transform',t)
 function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now
  const vertical=Number(heldKey('up'))-Number(heldKey('down'))
  if(fly){
   height=Math.max(0,Math.min(rocket?5000:660,height+vertical*dt*(rocket?285:190)))
   if(i===4&&height>0)speed=Math.max(speed,130)
  }
  if(rocket){
   const side=height>250?Number(heldKey('right'))-Number(heldKey('left')):0
   x=height>250?Math.min(820,Math.max(170,x+side*dt*240)):x+(310-x)*Math.min(1,dt*10)
   stars.style.opacity=Math.max(0,Math.min(1,(height-200)/270))
   set(stars,`translate(0 ${height%600})`)
   set(land,`translate(0 ${Math.max(0,height-131)})`)
   $('.scene').style.background=`linear-gradient(rgba(18,9,73,${Math.min(1,height/530)}),rgba(69,26,125,${Math.min(1,height/530)})),#71d9ff`
   set(vehicle,`translate(${x} ${266-Math.min(120,height)}) rotate(${-90+side*12}) scale(.79) translate(-160 -100)`)
   vehicle.firstElementChild.style.opacity=vertical>0?1:0
  }else{
   speed=Math.max(0,Math.min(ship?300:520,speed+dt*(heldKey('brake')?-950:heldKey('go')?430:-82)))
   distance+=dt*speed
   const lift=Math.max(0,height-224)
   set(land,`translate(${-distance%1200} ${lift})`)
   if(fly)set(clouds,`translate(${-distance*.65%1360} ${lift})`)
   if(i===1){
    vy-=1130*dt;height=Math.max(0,height+vy*dt)
    if(!height){vy=0;const dx=Math.abs(distance%1200-480);jump=Math.max(0,60-dx*.55)}
    else jump=0
   }
   if(ship){
    const phase=distance/65+now/670
    const bob=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.sin(phase)
    set(vehicle,`translate(145 ${242+5*bob}) rotate(${2*bob} 160 160)`)
    set(water,'translate(145 242)')
    water.style.opacity=speed/300
   }else set(vehicle,`translate(145 ${236-height+lift-jump})`)
   vehicle.querySelectorAll('.spin').forEach(el=>set(el,`rotate(${i===3?now*.44:distance*1.35})`))
   vehicle.querySelectorAll('.rotor').forEach(el=>set(el,`translate(184 0) scale(${Math.cos(now*.018)} 1) translate(-184 0)`))
   if(i===2){
    spray=Math.max(0,spray-dt)
    set(ladderEl,`rotate(${spray?-25:0} 74 40)`)
    set(fire,`translate(${632-(distance+420)%1200+420} 376)`)
    water.innerHTML=spray?line('M417 184Q560 65 650 365','#147ad2',15)+line('M417 184Q560 65 650 365','#8cf7ff',8):''
    if(spray&&(distance+420)%1200>=360&&(distance+420)%1200<510&&fire.style.opacity!=='0'){fire.style.opacity=0;note('Feuer gelöscht!')}
    if((distance+420)%1200>800)fire.style.opacity=1
   }
  }
  frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
 stop=()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',keyboard);window.removeEventListener('keyup',keyboard);window.removeEventListener('blur',clear)}
 speak(ship?'Halte Gas gedrückt. Drücke auf die Note für das Schiffshorn.':rocket?'Halte Hoch gedrückt, um ins Weltall zu fliegen.':fly?'Drücke Hoch zum Abheben.':'Halte Gas gedrückt, um zu fahren.')
}

function coast(){
 const island=path('M430 274Q558 135 670 220Q826 157 987 274Z','green')+
  path('M430 274Q714 221 987 274Z','gold')
 const tower=path('M681 245L705 90H765L790 245Z','white')+
  path('M696 142H773L779 182H690Z','red')+box(706,57,58,42,'gold')+
  box(692,93,86,12,'navy')+path('M691 57L735 23L779 57Z','red')+
  box(722,203,26,41,'navy',10)+dot(735,122,10,'glass')
 const waves=repeat(27,k=>group('translate('+(k%9*132+20)+' '+(308+Math.floor(k/9)*95+18*Math.sin(k*13))+')',
  line('M0 0q18 14 36 0q18 14 36 0',k%3?'#7ceaff':'#ffffff',5)))
 const buoy=group('translate(864 389)',box(-10,-49,20,45,'white')+dot(0,-53,11,'red')+
  path('M-34 -8H34L22 11H-22Z','red')+line('M-42 10Q0 21 42 10','#e3ffff',6))
 return dot(155,91,53,'gold',0)+island+tower+
  path('M0 273H1200V560H0Z','glass',0)+waves+buoy
}
