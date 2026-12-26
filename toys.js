const colors={
 red:'ffb284 ff4131 d90c26 900720',blue:'89eaff 209cff 125bd4 143883',
 navy:'6584a8 2d496d 142741 091932',black:'607087 344157 19243a 10182c',
 glass:'ffffff 8decff 2da8ed 1262a8',white:'ffffff f7fcff c9e0ef 829fbd',
 silver:'ffffff c3d8ef 7896b7 455e81',gold:'fff49a ffc526 ff9408 d95300',
 green:'ecff76 98e91a 32b837 127b51',purple:'dba4ff 9947ff 6324cb 34147e',
 orange:'ffdc81 ff8a12 fc510e c42713'}
const gradients=Object.entries(colors).map(([id,c])=>`<linearGradient id="${id}" x2="0" y2="1">${c.split(' ').map((s,i)=>`<stop offset="${[0,.23,.74,1][i]}" stop-color="#${s}"/>`).join('')}</linearGradient>`).join('')
const paint=c=>colors[c]?`url(#${c})`:c
const path=(d,c,w=2.5,s='#132c50')=>`<path d="${d}" fill="${paint(c)}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const line=(d,s='#fff',w=3)=>path(d,'none',w,s)
const box=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${paint(c)}" stroke="#142c4c" stroke-width="2.5"/>`
const dot=(x,y,r,c,w=2.4,s='#122847')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${paint(c)}" stroke="${s}" stroke-width="${w}"/>`
const group=(t,body,cls='')=>`<g class="${cls}" transform="${t}">${body}</g>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const wheel=(x,y,r,c='silver',big=false)=>group(`translate(${x} ${y}) scale(${r/40})`,
 `<g class="spin">`+dot(0,0,39,'black')+(big?repeat(16,i=>group(`rotate(${i*22.5})`,box(-6,-42,12,9,'black',2))):line('M-29 -14Q-20 -34 4 -33','#94a7ba',2))+
 dot(0,0,25,c)+dot(0,0,18,'navy')+repeat(6,i=>group(`rotate(${60*i})`,path('M-3 0L-5 -18H5L3 0Z',c,1)))+dot(0,0,8,'silver')+dot(0,0,3,'black',1)+'</g>')
const star=path('M0 -16L5 -6L16 -5L8 3L10 15L0 9L-10 15L-8 3L-16 -5L-5 -6Z','gold',1.8)
const toys=[]
function toy(name,hue,parts){
 toys.push({name,hue,parts:parts.map(([name,art])=>({name,art}))})
}
toy('Rennwagen','#ce231f',[
 ['Boden',box(33,130,263,22,'navy',10)],
 ['Heckflügel',path('M39 112L24 72H44L65 111Z','black')+box(11,60,65,17,'red')],
 ['Cockpit',path('M83 112Q129 20 215 107Z','navy')+path('M130 81Q161 61 199 98L124 98Z','glass')+line('M140 80L158 78')],
 ['Karosserie',path('M26 126L31 94Q54 79 113 92L209 99Q276 103 298 124L299 143H26Z','red')+line('M48 93Q73 88 107 96M202 104L249 110','#ffb19b',4)],
 ['Stoßstange',box(263,136,46,15,'black')],
 ['Lufteinlass',path('M98 108H142L127 137H91Z','black')+line('M107 116H131M108 124H125','#8cabc5',2)],
 ['Streifen',path('M151 144L196 111H228L187 144Z','gold',0)],
 ['Scheinwerfer',path('M263 112Q296 115 297 129H280Z','gold')],
 ['Spiegel',box(189,88,24,12,'red')],
 ['Startnummer',dot(166,121,22,'white')+path('M155 108H178L165 134H156L169 115H155Z','black',0)],
 ['Rücklicht',box(19,100,16,20,'gold')],
 ['Auspuff',box(11,128,39,13,'silver')],
 ['Hinterrad',wheel(68,140,41,'gold')],
 ['Schweller',box(110,144,99,10,'red')],
 ['Vorderrad',wheel(249,143,37,'gold')]
])
toy('Spidertruck','#7035ca',[
 ['Rahmen',box(50,99,216,25,'black')],
 ['Dach',path('M82 88L103 27Q110 18 123 18H186Q207 18 231 78Z','purple')],
 ['Federung',line('M73 151L133 102L190 142L235 105','#172746',14)+line('M73 151L133 102L190 142L235 105','#9be441',7)],
 ['Ladefläche',box(22,52,84,47,'purple',10)+line('M31 60H88','#dfadff')],
 ['Kabine',path('M81 63H219L285 72V110H84Z','purple')],
 ['Windschutzscheibe',path('M151 29H184Q196 30 211 61H151Z','glass')+line('M171 36L159 51')],
 ['Seitenfenster',path('M115 29H140V61H104Z','glass')],
 ['Kühler',box(265,78,32,31,'black')+line('M276 86H290M276 94H290','#bbcde1')],
 ['Dachlampen',repeat(4,i=>dot(125+i*18,16,8,'gold'))],
 ['Spinnennetz',line('M106 68L195 106M106 106L195 68M150 66V108M110 87H197M120 74Q150 82 181 74Q169 87 181 100Q150 92 120 100Q132 87 120 74Z','#fff',2)+dot(150,87,7,'green')],
 ['Frontlicht',box(259,68,31,15,'green')],
 ['Stoßstange',box(260,104,47,18,'silver')],
 ['Hinterrad',wheel(73,137,53,'green',true)],
 ['Trittbrett',box(133,125,55,14,'green')],
 ['Vorderrad',wheel(246,137,53,'green',true)]
])
const ladder=box(19,26,276,24,'silver')+repeat(15,i=>box(26+i*17.6,32,12,12,'#e1f4fb',1))+line('M24 28H289','#fff',2)
toy('Feuerwehr','#be301d',[
 ['Fahrgestell',box(20,129,278,28,'black')],
 ['Gerätekasten',box(18,65,172,78,'red',8)],
 ['Fahrerhaus',path('M194 144V69Q194 54 207 54H261Q275 54 290 100V144Z','red')],
 ['Rolltor',box(32,81,91,50,'silver')+repeat(5,i=>line(`M37 ${88+i*9}H118`,'#526780',2))],
 ['Fenster',path('M210 66H260Q268 67 278 99H210Z','glass')+line('M236 72L219 91M251 72L244 81')],
 ['Blaulicht',box(219,34,32,19,'blue',8)+line('M227 41H232')],
 ['Schlauch',dot(156,103,23,'black')+dot(156,103,16,'gold')+dot(156,103,8,'silver')],
 ['Drehkranz',box(45,48,66,19,'black')],
 ['Drehleiter',group('',ladder,'ladder')],
 ['Türgriff',box(209,107,21,8,'silver')],
 ['Scheinwerfer',box(271,112,23,19,'gold')],
 ['Stoßstange',box(268,140,36,17,'silver')],
 ['Hinterrad',wheel(71,153,34,'silver')],
 ['Trittbrett',box(118,147,83,12,'white')],
 ['Vorderrad',wheel(239,153,34,'silver')]
])
toy('Hubschrauber','#107894',[
 ['Kufenhalter',line('M159 130L147 173M222 131L235 173','#233958',10)],
 ['Heck',path('M161 92L46 69L32 44H12L25 91L161 126Z','gold')],
 ['Rotorachse',box(173,24,23,50,'silver')],
 ['Kabine',path('M106 99Q112 48 167 48H211Q257 48 284 105Q304 150 232 151H169Q119 149 106 99Z','gold')+line('M132 65L165 54','#fff4ba',4)],
 ['Frontscheibe',path('M213 57Q251 55 278 109Q250 116 213 101Z','glass')+line('M226 66L220 81M237 71L226 93')],
 ['Tür',box(144,64,59,76,'orange',11)],
 ['Seitenfenster',box(151,71,45,34,'glass',7)],
 ['Heckrotor',group('translate(37 76)',group('',box(-6,-34,12,68,'red')+box(-34,-6,68,12,'red')+dot(0,0,10,'white'),'spin'))],
 ['Suchscheinwerfer',dot(263,146,12,'white')],
 ['Landekufe',line('M110 174H253Q267 174 273 164','#162d49',12)+line('M110 172H254','#8aaaca')],
 ['Türgriff',box(153,111,15,7,'silver')],
 ['Stern',group('translate(238 130) scale(.8)',star)],
 ['Rotor links',group('',box(57,18,127,11,'black'),'rotor')],
 ['Rotorkopf',dot(184,23,13,'red')],
 ['Rotor rechts',group('',box(195,18,116,11,'black'),'rotor')]
])
toy('Flugzeug','#1461c6',[
 ['Leitwerk',path('M51 111L17 39Q13 30 37 31L113 99Z','blue')+line('M32 43L63 70')],
 ['Tragfläche hinten',path('M172 99L99 27H132L231 90Z','blue')],
 ['Fahrwerk',line('M120 115V162M246 115V162','#344663',9)],
 ['Rumpf',path('M23 104Q18 78 203 71Q268 64 302 110Q310 141 200 138Q71 143 23 104Z','white')],
 ['Zierstreifen',path('M32 109Q154 126 302 110Q302 137 180 137Q73 136 32 109Z','blue',0)],
 ['Cockpit',path('M226 78Q262 72 286 101H241Z','glass')+line('M254 82L266 101','#254569',4)],
 ['Fenster vorne',dot(201,97,10,'glass')],
 ['Fenster Mitte',dot(168,97,10,'glass')],
 ['Fenster hinten',dot(135,97,10,'glass')],
 ['Höhenruder',path('M77 98L9 86L15 98L69 113Z','red')],
 ['Bugrad',wheel(246,164,14)],
 ['Hauptrad',wheel(120,164,15)],
 ['Tragfläche vorne',path('M212 117L110 161H66L149 116Z','blue')+line('M159 121L104 150','#83ddff')],
 ['Triebwerk',box(156,130,56,30,'red',14)+dot(205,145,14,'silver')+dot(205,145,9,'black')],
 ['Nase',path('M290 100Q322 113 291 127Z','red')]
])
toy('Rakete','#a93a90',[
 ['Triebwerk',path('M63 77H99V123H63L47 131V69Z','black')],
 ['Obere Flosse',path('M78 83Q61 28 31 16Q101 3 154 66Z','red')],
 ['Untere Flosse',path('M78 117Q61 172 31 184Q101 197 154 134Z','red')],
 ['Rumpf',path('M75 68Q184 12 295 100Q184 188 75 132Z','white')],
 ['Spitze',path('M230 61Q266 72 296 100Q266 128 230 139Q249 100 230 61Z','red')+line('M246 73L265 85','#ffcab6',5)],
 ['Ring',path('M86 63L107 56V144L86 137Z','blue')],
 ['Fensterrahmen',dot(182,100,36,'navy')],
 ['Düse oben',box(32,68,22,18,'silver')],
 ['Düse unten',box(32,115,22,18,'silver')],
 ['Bullauge',dot(182,100,27,'glass')+line('M165 94Q169 82 183 82','#fff',5)],
 ['Seitenflosse',path('M137 100Q110 84 54 96L37 100L54 104Q110 116 137 100Z','red')],
 ['Stern',group('translate(126 73) scale(.64)',star)],
 ['Niete oben',dot(182,69,4,'white',1)],
 ['Niete rechts',dot(213,100,4,'white',1)],
 ['Niete unten',dot(182,131,4,'white',1)]
])
function art(id){
 return toys[id].parts.map(p=>p.art).join('')
}
function picture(id){
 const angle=[0,0,0,-6,-10,-34,0][id]
 return `<svg aria-hidden="true" viewBox="0 0 320 210"><ellipse cx="160" cy="188" rx="${id>2?83:130}" ry="10" fill="#204e78" opacity=".14"/>${group((id===5?"translate(37 15) scale(.8) ":"")+`rotate(${angle} 160 100)`,art(id))}</svg>`
}

const lifebuoy=dot(99,101,21,'white')+repeat(4,k=>group('rotate('+90*k+' 99 101)',path('M92 82Q99 79 106 82L102 92H96Z','red',0)))+dot(99,101,10,'navy')
toy('Schiff','#006a79',[
 ['Rumpf',path('M13 120Q160 139 306 105L270 163Q257 183 231 183H74Q36 183 13 120Z','blue')+line('M47 135Q160 147 285 119','#67e3ff',4)],
 ['Kabine',box(64,85,180,40,'gold',9)],
 ['Steuerhaus',path('M121 88L113 47H219L231 88Z','white')],
 ['Schornstein',box(63,40,32,49,'red')+box(59,34,40,13,'navy')+line('M65 64H93','#fff',9)],
 ['Dach',box(103,37,131,14,'red',7)],
 ['Fahne',line('M156 37V8','#143451',5)+path('M158 9Q173 3 197 15L158 29Z','gold')],
 ['Fenster hinten',box(126,55,36,26,'glass')+line('M133 71L143 61')],
 ['Fenster vorne',path('M173 55H211L218 81H173Z','glass')+line('M181 71L191 61')],
 ['Rettungsring',lifebuoy],
 ['Bugreling',line('M249 112V86L291 79V108M270 83V110','#183b61',5)],
 ['Bullauge links',dot(150,105,12,'navy')+dot(150,105,8,'glass',0)],
 ['Bullauge rechts',dot(192,104,12,'navy')+dot(192,104,8,'glass',0)],
 ['Stoßreifen',dot(54,128,20,'black')+dot(54,128,10,'blue')],
 ['Kiel',path('M42 169Q156 177 271 159Q256 185 231 185H74Q54 184 42 169Z','red')],
 ['Anker',line('M239 134V158M224 145Q239 171 254 145M230 140H248','#fff',5)+dot(239,131,5,'white',2)]
])
