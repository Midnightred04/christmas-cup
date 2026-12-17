(()=>{
const svg=(d,box='0 0 24 24',cls='icon')=>`<svg class="${cls}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${d}</svg>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const mirror=x=>x+`<g transform="translate(160) scale(-1 1)">${x}</g>`
const line=(d,c,w)=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
const shape=(d,c)=>`<path fill="${c}" d="${d}"/>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const ink='#321c28',white='#fffefa',red='#ed3749'
const eyes=(x,y)=>mirror(oval(x,y,5.4,7,ink)+circle(x-1.5,y-2.4,2,white))
const blush=(x,y)=>mirror(oval(x,y,8,4.8,'#ff8d88'))
const smile=(y)=>line(`M71 ${y}q9 10 18 0`,ink,3.4)
const scarf=shape('M39 114Q80 105 121 114L122 149H38Z','#ae193b')+line('M43 118Q80 131 117 118',red,20)+line('M58 123l-2 11M73 126l-1 10M105 124l3 10','#ffb07a',4)
const hat=shape('M30 60Q30 15 67 13Q97 10 137 40L125 50L103 43L122 66Z','#c61f3c')+shape('M31 56Q31 15 67 13Q94 12 127 34Q90 18 97 52Z',red)+line('M30 60Q73 44 124 63','#e3efff',22)+line('M30 57Q73 41 124 60',white,19)+circle(133,45,15,white)
const cookie=()=>circle(80,81,59,'#f9c782')+circle(80,79,57,'#b95a28')+circle(80,76,55,'#eb943f')+line('M32 70Q33 43 55 36M50 116Q79 139 110 117','#ffb85c',4)+shape('M44 46Q45 22 72 27Q98 12 118 40Q108 55 100 44Q93 34 85 49Q75 62 68 47Q61 34 56 47Q50 57 44 46',white)+eyes(56,75)+blush(42,88)+line('M58 92Q80 118 102 92',white,6)+mirror(line('M53 96l9-9',white,4))+shape('M79 129Q39 107 47 142Q49 154 79 138Q113 157 113 133Q115 112 79 129','#da273e')+circle(80,134,9,'#ff4b51')
const deer=()=>mirror(line('M54 68Q27 47 36 19M34 36Q19 36 16 22M40 50Q52 45 51 32','#693521',11)+line('M36 47Q30 35 35 18M33 34Q20 34 16 22M40 49Q52 45 51 32','#9b5531',6)+shape('M49 77Q14 92 6 53Q25 42 49 65','#bf692e')+shape('M40 72Q17 79 13 57Q28 56 40 72','#ffad84'))+scarf+oval(80,87,53,46,'#9c4d24')+shape('M28 89Q30 44 80 43Q130 44 132 89C138 139 22 139 28 89','#d9843f')+mirror(oval(52,67,3.5,4,'#ffd59a')+circle(61,61,3,'#ffd59a'))+eyes(56,85)+blush(43,96)+oval(80,111,31,20,'#ffe1ab')+smile(115)+oval(80,102,17,13,'#ac142e')+oval(80,99,16,12,'#ff3245')+oval(74,95,5,3,'#ffc3af')
const snowman=()=>scarf+oval(80,85,56,47,'#a2d2ed')+oval(80,82,55,46,white)+eyes(55,83)+blush(41,95)+[0,1,2,3,4].map(i=>circle(61+i*9.5,114-2*(i-2)**2,2.7,ink)).join('')+shape('M74 87Q68 99 79 101L106 92Q108 90 104 89L81 85Q76 84 74 87','#ff8127')+line('M78 89l15 1','#ffbb48',3)+hat
const bear=()=>mirror(circle(39,53,22,'#deedff')+circle(39,53,13,'#ffa5a2'))+scarf+oval(80,83,58,50,'#e7f6ff')+eyes(55,83)+blush(42,95)+oval(80,106,24,18,white)+oval(80,99,12,8,ink)+smile(111)
const penguin=()=>oval(80,82,61,59,'#122944')+mirror(oval(59,90,32,39,white))+oval(80,109,34,22,white)+eyes(57,85)+blush(44,99)+shape('M65 97Q80 82 95 97Q80 119 65 97','#ffae28')+scarf+hat
const elf=()=>mirror(shape('M30 77L3 64Q5 103 36 103','#ffa074'))+oval(80,80,56,53,'#ffbd84')+eyes(57,87)+blush(42,99)+smile(106)+mirror(circle(32,68,11,'#ae4425')+circle(47,62,13,'#ae4425'))+shape('M22 58Q34 5 126 16Q98 25 134 60Z','#0bba81')+line('M26 61Q80 44 134 61',red,17)+circle(125,16,13,'#ffc332')
function mascot(id){return svg([deer,snowman,cookie,penguin,elf,bear][id%6](),'0 0 160 150','face')}
const trophy=svg(line('M15 15H5Q6 37 23 36M49 15H59Q58 37 41 36','#ffb72e',5)+line('M32 35V53','#ffab12',8)+shape('M13 8H51Q52 44 32 45Q12 43 13 8','#ffbd20')+shape('M13 8H44Q44 39 27 42Q13 38 13 8','#ffdc55')+line('M13 8H51','#fff29d',5)+shape('M32 13L35 20L43 21L37 27L38 34L32 30L25 34L27 26L21 21L29 20','#f69213')+line('M24 53H40','#ffdf60',6)+line('M19 58H45','#ffad22',6),'0 0 64 64','cup')
const holly=svg(shape('M52 48Q41 33 24 39Q25 22 7 7Q33 15 43 3Q43 17 58 23Z','#16ad78')+shape('M49 46Q35 39 22 47Q17 61 2 65Q19 72 24 87Q34 74 55 80Z','#5cd494')+line('M49 47L23 21M49 55L20 66','#08765c',3)+circle(53,43,12,'#ef2648')+circle(50,40,4,'#ffaf98')+circle(68,60,13,'#cb173b')+circle(66,55,4,'#ff7472')+circle(44,66,13,'#ff4052')+circle(41,62,4,'#ffab93'),'0 0 84 90','holly')
const icons={
 full:line('M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15','currentColor',2),
 exit:line('M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20','currentColor',2),
 settings:line('M3 7H8M12 7H21M3 17H13M17 17H21','currentColor',2)+[ [10,7],[15,17] ].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.7" fill="none" stroke="currentColor" stroke-width="2"/>`).join(''),
 close:line('M6 6L18 18M6 18L18 6','currentColor',2),
 down:line('M6 9L12 15L18 9','currentColor',2.5),
 plus:line('M5 12H19M12 5V19','currentColor',2.5),minus:line('M5 12H19','currentColor',2.5)
}
const icon=k=>svg(icons[k])

function landscape(){
 let seed=724, random=()=>((seed=seed*16807%2147483647)/2147483647)
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const pine=(x,y,h,c,snow)=>`<g transform="translate(${x} ${y}) scale(${h/130})"><path fill="${c}" d="M-5 0v-30H5V0z"/>
 ${many(4,i=>{const w=43-7*i,base=-10-23*i;return `<g transform="translate(0 ${base}) scale(${w/40} ${1-i*.085})"><path fill="${c}" d="M0-63Q-13-26-40-4Q-29 3-16-3Q0 9 16-3Q30 2 40-4Q13-30 0-63"/>
 ${snow?`<path fill="${snow}" d="M0-64 Q-12-34-37-13Q-41-4-26-10Q-17-15-11-9Q0-1 10-9Q16-15 26-10Q40-3 37-13Q13-35 0-64"/>`:''}</g>`})}</g>`
 const house=(x,y,s,col,roof)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M20-82Q15-95 24-106T22-127" stroke="#d1eaff" fill="none" stroke-linecap="round" opacity=".2" stroke-width="8"/>
 <path d="M15-54V-86H28V-45" fill="#542e45"/><rect x="12" y="-88" width="19" height="6" rx="3" fill="#e8f5ff"/>
 <path fill="${col}" d="M-60 0V-46L-24-80H29L62-46V0Z"/><path fill="#311f48" opacity=".55" d="M-60 0V-46H3V0Z"/>
 <path fill="${roof}" d="M-70-39L-34-82H32L71-39H60L29-70 1-39Z"/>
 <path fill="#b5d9ff" d="M-69-46L-36-84H33L-1-46Z"/>
 <path stroke="#edfaff" fill="none" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" d="M-66-45H-1L31-82L67-45M-68-45L-35-82H31"/>
 ${many(8,i=>`<circle cx="${-61+i*8}" cy="-38" r="1.9" fill="${i%2?'#ffb347':'#fffac1'}"/>`)}
 ${many(4,i=>`<g transform="translate(${[-46,-18,31,31][i]} ${i===3?-50:-21}) scale(${i===3?.65:1})"><circle r="29" fill="url(#light)"/><rect x="-8" y="-10" width="16" height="20" rx="2" fill="#ffd078"/><path stroke="#a84f36" stroke-width="2" d="M0-10V10M-8-1H8"/></g>`)}
 <ellipse cy="1" rx="83" ry="6" fill="#a7ceff"/></g>`
 let art=`<svg viewBox="0 0 1440 900" preserveAspectRatio="none" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="light"><stop stop-color="#ffab3b" stop-opacity=".8"/><stop offset="1" stop-color="#ff913e" stop-opacity="0"/></radialGradient>
 <linearGradient id="bank" x2="0" y2="1"><stop stop-color="#9cc5f8"/><stop offset="1" stop-color="#3964a9"/></linearGradient></defs>
 <path fill="#25549b" d="M0 523Q145 495 283 587Q650 422 987 560Q1188 550 1440 463V900H0Z"/>
 ${many(115,i=>pine(i*13,585+30*Math.sin(i*.34),55+random()*90,'#204889'))}
 <path fill="#3169ad" d="M0 535Q105 504 381 602T1440 502V900H0Z"/>
 ${many(85,i=>pine(i*18,614+30*Math.sin(i*.22),55+random()*117,'#183e79','#4378b5'))}
 <path fill="#729ee1" d="M0 616Q187 552 380 628T1440 590V900H0Z"/>
 ${house(58,610,.75,'#ac4c4b','#772746')}${house(253,624,.71,'#563c69','#38235b')}${house(1208,623,.82,'#a55849','#813544')}${house(1371,591,.65,'#a55849','#813544')}
 <path fill="#487abf" d="M0 614Q102 569 345 651T1440 589V900H0Z"/>
 ${pine(64,668,254,'#103164','#699ed7')}${pine(125,653,170,'#14346c','#7cb0ec')}${pine(1370,650,287,'#102f65','#6499d8')}${pine(1300,642,196,'#123974','#659ed9')}
 <path fill="url(#bank)" d="M0 648Q159 601 402 696L1114 680Q1362 575 1440 645V900H0Z"/>
 ${house(188,689,1.27,'#9f4543','#72273d')}${house(1280,685,1.24,'#924648','#73253d')}
 ${pine(281,706,135,'#102f62','#badfff')}${pine(1179,701,125,'#102f62','#b5dcff')}
 <path fill="#c7e4ff" d="M0 681 Q170 656 372 711T1440 663V900H0Z"/>
 <path fill="#92bcf0" d="M0 706 Q191 663 423 730T1440 672V900H0Z"/>
 ${pine(35,775,318,'#0d2955','#b5dcff')}${pine(1410,767,309,'#0d2955','#b5dcff')}
 <path fill="#5080c6" d="M0 730Q105 703 411 789T1440 738V900H0Z"/>
 <path fill="url(#bank)" d="M0 724Q162 726 411 813T1440 717V900H0Z"/>
 ${pine(145,865,213,'#103266','#89b5eb')}${pine(1282,876,193,'#113366','#88b2e9')}${pine(231,885,135,'#0d2d5d','#759fdd')}${pine(1224,913,160,'#0d2d5d','#719fdd')}
 <path fill="#5c8fd6" d="M0 811Q200 853 471 819T1440 797V900H0Z"/>
 <path fill="#97bff1" d="M0 826Q178 788 417 857T1440 826V900H0Z"/>
 ${pine(27,954,313,'#091f48','#3869a5')}${pine(1418,961,325,'#0b214e','#3869a5')}
 </svg>`
 document.querySelector('#village').innerHTML=art
 document.querySelector('#flakes').innerHTML=many(260,i=>{
 const r=1+random()**3*4
 const fall=(21-2.8*r+random()*6)/0.9
 const sway=10+random()*27
 return `<i style="left:${random()*100}%;top:${random()*100}%;width:${r}px;height:${r}px;opacity:${.18+random()*.74};--fall:${fall}s;--sway:${sway}px;--wind:${2+random()*3}s;animation-delay:-${random()*fall}s,-${random()*10}s"></i>`
 })
}
landscape()

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const clone=structuredClone, esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// The Firebase field stays "teams" for compatibility with saved player scores.
const maxPlayers=30
const sample={games:['Holiday Charades','Gift Wrap Relay','Christmas Trivia','Snowball Toss','Name That Carol','Candy Cane Race'],round:2,finished:false,
teams:['Reindeers','Snow Squad','Ginger Snaps','Penguins','The Elves','Polar Bears'].map((name,id)=>({name,id,scores:[...[[40,35,45],[35,40,30],[30,30,35],[25,25,30],[25,20,20],[15,20,15]][id],0,0,0]}))}
let board=clone(sample),version=-1,draft,mode,editRound,base,saving=false,previous=null,timer
const panel=$('#panel'),body=$('#body'),foot=$('#foot')
$('#brand').innerHTML=trophy+'Neha\'s Christmas Cup'

$('#hostCup').innerHTML=trophy
$('#full').innerHTML=icon('full')
$('[data-action=close]').innerHTML=icon('close')
function toast(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3600)}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Use your browser’s full screen option.')}}
document.onfullscreenchange=()=>{const active=!!document.fullscreenElement;$('#full').innerHTML=icon(active?'exit':'full');$('#full').title=active?'Exit full screen':'Full screen';$('#full').setAttribute('aria-label',$('#full').title)}
const ledge=svg(shape('M1 15Q0 4 12 4Q28 -1 52 3Q86 6 117 3Q165 0 195 4Q230 1 251 5Q263 7 259 17Q257 22 251 21Q245 20 245 26Q244 34 237 32Q231 31 231 25Q231 18 224 19Q210 24 188 20Q170 17 158 21Q140 24 112 20Q100 18 86 20Q79 22 74 19Q65 16 63 22Q60 29 55 26Q53 25 51 21Q49 18 43 19Q33 21 27 19Q20 17 20 25Q18 34 12 31Q8 30 8 23Q1 23 1 15','#f6fbff'),'0 0 260 34','ledge').replace('<svg','<svg preserveAspectRatio="none"')
const crown=svg(shape('M9 35L4 7L20 21L32 2L44 21L60 7L55 35Z','#ffc323')+shape('M9 34L4 7L21 23L32 3V35Z','#ffe154')+line('M11 39H53','#ffda3f',5)+[4,32,60].map((x,i)=>circle(x,i===1?4:8,4,'#fff29b')).join('')+circle(32,24,4,'#f98332'),'0 0 64 45','crown')
const total=t=>t.scores.slice(0,board.round+1).reduce((s,n)=>s+n,0)
function ranked(){
 const list=[...board.teams].sort((a,b)=>total(b)-total(a))
 return list.map((t,i)=>({...t,rank:1+list.findIndex(x=>total(x)===total(t))}))
}
const gridIcon=svg(line('M3 4H21V20H3ZM3 10H21M3 15H21M10 4V20M16 4V20','currentColor',1.9))
const podiumIcon=svg(line('M2 20V10H9V20M9 20V4H15V20M15 13H22V20H2','currentColor',2))
let localView,phaseKey
$('#switch').onclick=()=>{
 localView=localView==='grid'?'podium':'grid'
 render()
}
function scorecard(){
 const live=!board.finished&&!board.between
 const state=i=>i>board.round?'future':i===board.round&&live?'playing':''
 const head=board.games.map((game,i)=>`<th scope="col" class="${state(i)}" aria-label="Game ${i+1}, ${esc(game)}" ${state(i)==='playing'?'aria-current="step"':''}>
 <span class="frame"><span>Game </span>${i+1}</span><span class="gametitle">${esc(game)}</span></th>`).join('')
 const score=n=>`<span class="digits d${String(n).length}">${n}</span>`
 const rows=board.teams.map(t=>`<tr><th scope="row"><div class="player">${mascot(t.id)}<span>${esc(t.name)}</span></div></th>${
 t.scores.map((points,i)=>`<td class="${state(i)}">${i>board.round?'<span aria-label="Upcoming">–</span>':score(points)}</td>`).join('')
 }<td class="sum">${score(total(t))}</td></tr>`).join('')
 return `<table aria-label="Player scores by game"><colgroup><col class="names"><col span="6"><col class="totals"></colgroup>
 <thead><tr><th scope="col">Player</th>${head}<th scope="col" class="sum">${trophy}Total</th></tr></thead><tbody>${rows}</tbody></table>`
}
function showBoard(){
 const key=[board.round,!!board.between,board.finished].join('-')
 if(phaseKey!==key){
  localView=board.between||board.finished?'podium':'grid'
  phaseKey=key
  window.scrollTo(0,0)
 }
 const grid=localView==='grid'
 $('main').classList.toggle('gridview',grid)
 $('#switch').innerHTML=grid?podiumIcon+'Podium':gridIcon+'Scorecard'
 $('h1').innerHTML=holly+(grid?'Scorecard':'Leaderboard')+holly
 const state=demo?'Demo':version===0?'Sample':board.finished?'Final':board.between?'Results':'Live'
 $('#status').innerHTML=`<span class="live ${state==='Live'?'':'done'}">${state.toUpperCase()}</span>${board.finished?'6 of 6 games complete':'Game '+(board.round+1)+' of 6<span class="game">'+esc(board.games[board.round])+'</span>'}${icon('down')}`
 if($('#details').open)detail()
 $('#card').innerHTML=grid?scorecard():''
 if(grid){
  $('#podium').replaceChildren()
  $('#rows').replaceChildren()
 }
 return grid
}
function render(){
 const old=new Map($$('[data-team]').map(el=>[el.dataset.team,el.getBoundingClientRect()]))
 if(showBoard())return
 const teams=ranked()
 const unscored=total(teams[0])===0
 const flat=unscored||teams[3]?.rank===teams[2]?.rank&&teams.length>3
 $('#podium').innerHTML=(flat?[]:[1,0,2]).map(i=>{
 const t=teams[i];if(!t)return ''
 const size=t.name.length>15?'72%':t.name.length>12?'84%':'100%'
 return `<section data-team="${t.id}" class="place ${['gold','silver','bronze'][t.rank-1]}">${t.rank===1?crown:''}${mascot(t.id)}<div class="stand">${ledge}<span class="rank">${t.rank}</span><div class="name"><span style="font-size:${size}">${esc(t.name)}</span></div><div class="points"><span style="font-size:${total(t)>9999?'72%':total(t)>999?'85%':'100%'}">${total(t)}</span> <small>pts</small></div></div></section>`
 }).join('')
 $('#rows').innerHTML=teams.slice(flat?0:3).map(t=>`<div data-team="${t.id}" class="row"><b>${unscored?'–':t.rank}</b>${mascot(t.id)}<span class="team">${esc(t.name)}</span><span class="score">${total(t)} <small>pts</small></span></div>`).join('')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(const el of $$('[data-team]')){
 const rect=el.getBoundingClientRect(),prev=old.get(el.dataset.team)
 if(prev&&(Math.abs(prev.y-rect.y)>4||Math.abs(prev.x-rect.x)>4))el.animate([{transform:'translate('+(prev.x-rect.x)+'px,'+(prev.y-rect.y)+'px)',opacity:.65},{transform:'none',opacity:1}],{duration:560,easing:'cubic-bezier(.2,.75,.3,1)'})
 }
 if(!flat)for(const label of $$('.name')){
  let scale=1
  while(label.scrollHeight>label.parentElement.clientHeight*.42 && scale>.66){
    scale-=.05
    label.firstElementChild.style.fontSize=(scale*100)+'%'
  }
 }
}
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<95;i++){
 const el=document.createElement('i');el.className='confetti';el.style.cssText='left:'+Math.random()*100+'vw;background:'+['#ffd338','#ff4656','#47dba8','#fff','#80ccff'][i%5]+';animation-delay:'+Math.random()*1.4+'s;animation-duration:'+(2+Math.random()*2)+'s';document.body.append(el);setTimeout(()=>el.remove(),6000)
 }
}
function detail(){
 $('#breakdown').innerHTML='<table><thead><tr><th>Player</th>'+board.games.map((g,i)=>`<th class="${board.round===i?'current':''}">${i+1}</th>`).join('')+'<th>Total</th></tr></thead><tbody>'+ranked().map(t=>`<tr><th>${esc(t.name)}</th>${t.scores.map((n,i)=>`<td class="${board.round===i?'current':''}">${i<=board.round?n:'–'}</td>`).join('')}<td>${total(t)}</td></tr>`).join('')+'</tbody></table><h3>Game lineup</h3>'+board.games.map((g,i)=>`<p>${i+1}. ${esc(g)}${i===board.round&&!board.finished&&!board.between?' · Live':''}</p>`).join('')
}
$('#status').onclick=()=>{detail();$('#details').showModal()}
$('[data-action=close]').onclick=()=>$('#details').close()
const btn=(act,text,cls='',attrs='')=>`<button type="button" data-action="${act}" class="${cls}" ${attrs}>${text}</button>`
function openHost(){
 if(!authenticated||!hostPath())return
 draft=clone(board);base=version;editRound=board.round;mode='scores'
 hostPanel();body.scrollTop=0
}

function hostPanel(){
 $('#tabs').innerHTML=btn('scores','Enter points',mode==='scores'?'active':'')+btn('setup','Party setup',mode==='setup'?'active':'')
 if(mode==='scores'){
 body.innerHTML=(base===0?'<p>Sample scores are showing. Use Party setup to start at zero.</p>':'')+'<div class="gamepick">'+draft.games.map((g,i)=>btn('game',i+1,i===editRound?'selected':'',`data-i="${i}" aria-label="Game ${i+1}: ${esc(g)}" ${i>draft.round?'disabled':''}`)).join('')+'</div><h3>Game '+(editRound+1)+' · '+esc(draft.games[editRound])+'</h3><p>'+(editRound!==draft.round?'Edit points for this game only.':draft.finished?'Edit the final scores or reopen Game 6.':draft.between?'Game over. Start the next game when everyone is ready.':draft.round===5?'Finish the party to show the final results on TV.':'Save points during play. End the game to show results on TV.')+'</p>'+draft.teams.map((t,i)=>`<div class="edit">${mascot(t.id)}<span>${esc(t.name)}</span><div class="step">${btn('less',icon('minus'),'','data-i="'+i+'" aria-label="Subtract a point from '+esc(t.name)+'"')}<input type="number" inputmode="numeric" min="0" max="9999" required step="1" data-score="${i}" value="${t.scores[editRound]}" aria-label="${esc(t.name)} points">${btn('more',icon('plus'),'','data-i="'+i+'" aria-label="Add a point to '+esc(t.name)+'"')}</div></div>`).join('')+(previous?btn('undo','Undo last save','subtle'):'')
 }else{
 body.innerHTML='<h3>Players <small class="playerCount">'+draft.teams.length+' / '+maxPlayers+'</small></h3>'+draft.teams.map((t,i)=>`<div class="setup">${mascot(t.id)}<input required maxlength="20" value="${esc(t.name)}" data-name="${i}" aria-label="Player ${i+1}">${btn('remove',icon('minus'),'danger',`data-i="${i}" aria-label="Remove player ${i+1}" ${draft.teams.length<3?'disabled':''}`)}</div>`).join('')+(draft.teams.length<maxPlayers?btn('add',icon('plus')+'Add player','subtle'):'')+'<h3>Six games</h3>'+draft.games.map((g,i)=>`<label class="setup">${i+1}<input maxlength="32" required data-label="${i}" value="${esc(g)}" aria-label="Game ${i+1} name"></label>`).join('')
 }
 foot.innerHTML='<div id="message" role="status"></div><div class="actions">'+(mode==='setup'?btn('reset','Start at zero','danger')+btn('save','Save setup','primary'):btn('save','Save scores','primary')+(draft.finished?btn('reopen','Reopen final'):editRound===draft.round?(draft.between?btn('advance','Start game '+(draft.round+2),'finish'):btn('end',draft.round===5?'Finish party':'End game','finish')):''))+'</div>'
 if(base!==version)conflict()
}
function conflict(){
 $('#message').innerHTML='<p class="error">Another screen updated the scores. Reload before editing.</p>'+btn('reload','Reload scores')
}
function message(s){$('#message').innerHTML='<p class="error">'+esc(s)+'</p>'}
function validDraft(){
 if(!$('#form').reportValidity())return false
 if(draft.teams.some(t=>!t.name.trim())||draft.games.some(g=>!g.trim())){message('Give every player and game a name.');return false}
 if(new Set(draft.teams.map(t=>t.name.trim().toLowerCase())).size!==draft.teams.length){message('Give each player a different name.');return false}
 return true
}
function clearSaved(){if($('#message .saved'))$('#message').textContent=''}
panel.oninput=e=>{
 clearSaved()
 const el=e.target,d=el.dataset
 if(d.score!=null)draft.teams[d.score].scores[editRound]=Number(el.value)
 if(d.name!=null)draft.teams[d.name].name=el.value
 if(d.label!=null)draft.games[d.label]=el.value
}
panel.onfocusin=e=>{if(e.target.dataset.score!=null)e.target.select()}
$('#form').onsubmit=e=>e.preventDefault()
panel.onclick=e=>{
 if(saving||!authenticated||!hostPath())return
 const b=e.target.closest('[data-action]');if(!b)return
 const {action:a,i}=b.dataset
 if(a==='reload'){openHost();return}
 if(a==='logout'){logout();return}
 if(a==='less'||a==='more'){
 clearSaved()
 const el=$('[data-score="'+i+'"]')
 el.value=draft.teams[i].scores[editRound]=Math.max(0,Math.min(9999,Math.round(+el.value)+(a==='less'?-1:1)));return
 }
 if(a==='add'||a==='remove'){
 const scroll=body.scrollTop
 if(a==='add'){
 if(draft.teams.length>=maxPlayers)return
 const id=Math.max(...draft.teams.map(t=>t.id))+1
 let number=draft.teams.length+1
 while(draft.teams.some(t=>t.name.trim().toLowerCase()==='player '+number))number++
 draft.teams.push({id,name:'Player '+number,scores:Array(6).fill(0)})
 }else draft.teams.splice(+i,1)
 hostPanel();body.scrollTop=scroll
 if(a==='add'){
 const added=$$('[data-name]').at(-1)
 added.focus()
 added.select?.()
 }
 return
 }
 if(a==='undo'){save(clone(previous),a);return}
 if(!validDraft())return
 if(a==='setup'||a==='scores'||a==='game'){
 if(a==='game')editRound=+i;else mode=a
 hostPanel();body.scrollTop=0;return
 }
 if(a==='reset'){
 $('#message').innerHTML='<p>Keep these names, clear all points and return to Game 1?</p><div class="actions">'+btn('confirm','Clear scores & start','danger')+btn('setup','Cancel')+'</div>'
 $('#foot > .actions').style.display='none';return
 }
 const next=clone(draft)
 if(a==='confirm'){next.teams.forEach(t=>t.scores.fill(0));next.round=0;next.finished=false;next.between=false}
 if(a==='end'){next.finished=next.round===5;next.between=!next.finished}
 if(a==='advance'){next.round++;next.between=false}
 if(a==='reopen')next.finished=false
 save(next,a)
}
function valid(b){
 const label=(x,max)=>typeof x==='string'&&x.trim()&&x.length<=max
 const six=x=>Array.isArray(x)&&x.length===6
 return b&&Number.isInteger(b.round)&&b.round>=0&&b.round<6&&typeof b.finished==='boolean'&&(!b.finished||b.round===5)
 &&(b.between===undefined||typeof b.between==='boolean')&&(!b.between||b.round<5)
 &&six(b.games)&&b.games.every(g=>label(g,32))&&Array.isArray(b.teams)&&b.teams.length>=2&&b.teams.length<=maxPlayers
 &&b.teams.every(t=>t&&Number.isInteger(t.id)&&t.id>=0&&t.id<1000000&&label(t.name,20)&&six(t.scores)&&t.scores.every(n=>Number.isInteger(n)&&n>=0&&n<=9999))
 &&new Set(b.teams.map(t=>t.id)).size===b.teams.length
}
const demo=window.cupConfig===null
const notice=$('#notice')
let online=demo,storeBoard,signInHost,signOutHost,authenticated=false,queued
function accept(data){
 if(saving){queued=data;return}
 if(!data)data={version:0,board:clone(sample)}
 if(!Number.isSafeInteger(data.version)||!valid(data.board)){notice.textContent='Invalid scoreboard data. Contact the host.';return}
 if(data.version<=version)return
 const win=version>=0&&data.board.finished&&!board.finished
 board=data.board;version=data.version;previous=null;
 if(hostPath()){
  if(authenticated&&base!==version)conflict()
  return
 }
 render()
 if(win)celebrate()
}
const hostPath=()=>location.hash==='#host'
$('#loginBrand').innerHTML=trophy+'Neha\'s Christmas Cup'
$('.hosts').innerHTML=mascot(1)+mascot(0)+mascot(2)
function resetPassword(){
 $('#password').value=''
 $('#password').type='password'
 $('#reveal').textContent='Show'
 $('#reveal').setAttribute('aria-label','Show password')
}
$('#reveal').onclick=()=>{
 const show=$('#password').type==='password'
 $('#password').type=show?'text':'password'
 $('#reveal').textContent=show?'Hide':'Show'
 $('#reveal').setAttribute('aria-label',show?'Hide password':'Show password')
}
function updateRoute(){
 const host=hostPath()
 const locked=host&&!authenticated
 if(host&&$('#details').open)$('#details').close()
 document.documentElement.classList.toggle('hostMode',host)
 document.documentElement.classList.toggle('locked',locked)
 document.title=host?(locked?'Host sign-in':'Host controls')+" • Neha's Christmas Cup":"Neha's Christmas Cup • Live Leaderboard"
 panel.hidden=!host||locked
 if(host)$('#tabs').before(notice)
 else $('main').append(notice)
 $('#login').hidden=!locked
 if(!host&&authenticated){logout();return}
 if(!host){resetPassword();$('#loginError').textContent=''}
 if(!host&&version>=0)render()
}
window.addEventListener('hashchange',updateRoute)
async function logout(){
 authenticated=false
 draft=null;previous=null
 body.innerHTML=foot.innerHTML=$('#tabs').innerHTML=''
 resetPassword()
 $('#email').value=''
 $('#loginError').textContent=''
 updateRoute()
 if(signOutHost)await signOutHost()
}
$('#loginForm').onsubmit=async e=>{
 e.preventDefault()
 if(!hostPath()||authenticated||e.currentTarget.inert)return
 const form=e.currentTarget,msg=$('#loginError')
 if(!signInHost||!online||version<0){msg.textContent=notice.textContent||'Waiting for a connection. Please try again.';return}
 form.inert=true
 $('#enter').textContent='Signing in…'
 msg.textContent=''
 try{
 const result=await signInHost($('#email').value.trim(),$('#password').value)
 // Limit the host interface to the configured host. Database rules enforce writes.
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(result.user.uid))
 const id=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')
 if(!hostPath()||id!=='2fdd4a2fc4941a7399feb80d761089f6caa1b203d4439f8abc2d88023e3bb7bf'){
  await signOutHost()
  if(hostPath())msg.textContent='This account does not have host access.'
  return
 }
 authenticated=true
 updateRoute()
 openHost()
 }catch(err){
 msg.textContent=err.code==='auth/too-many-requests'?'Too many attempts. Try again later.':err.code==='auth/network-request-failed'?'Check your connection and try again.':'Sign-in failed. Check your email and password.'
 }finally{form.inert=false;$('#enter').textContent='Sign in';resetPassword()}
}
async function save(next,action){
 if(!hostPath()||!authenticated)return
 if(base!==version){conflict();return}
 if(!valid(next)){message('Check your names and scores.');return}
 if(!online||version<0||(!demo&&!authenticated)){message('Check your connection and sign in again.');return}
 saving=true;$('#form').inert=true;$('#message').textContent='Saving…'
 const expected=base
 try{
 const data={version:expected+1,board:next}
 if(!demo&&!(await storeBoard(data,expected))){conflict();return}
 previous=action==='undo'?null:board
 board=next;version=data.version
 if(!hostPath()){render();return}
 if(!authenticated)return
 if(action==='save'){
  const scroll=body.scrollTop
  draft=clone(board);base=version
  hostPanel();body.scrollTop=scroll
 }else openHost()
 const feedback={undo:'Last save undone',confirm:'Game 1 started',end:board.finished?'Party finished':'Game ended',advance:'Game '+(board.round+1)+' started',reopen:'Final game reopened'}
 $('#message').innerHTML='<span class="saved">'+(feedback[action]||(mode==='setup'?'Setup saved':'Scores saved'))+'</span>'
 }catch{message('Save failed. Check your connection and the host UID in the database rules.')}
 finally{
 saving=false;$('#form').inert=false
 if(queued){const pending=queued;queued=null;accept(pending)}
 }
}
async function connect(){
 updateRoute()
 if(demo){accept(null);return}
 notice.textContent='Connecting to live scores…'
 try{
 const config=window.cupConfig
 if(!config?.databaseURL||!config.apiKey||!config.projectId||!config.appId)throw Error()
 const sdk='https://www.gstatic.com/firebasejs/12.7.0/'
 const [appSDK,authSDK,dbSDK]=await Promise.all(['app','auth','database'].map(name=>import(sdk+'firebase-'+name+'.js')))
 const app=appSDK.initializeApp(config)
 const auth=authSDK.initializeAuth(app,{persistence:authSDK.inMemoryPersistence})
 signInHost=(email,password)=>authSDK.signInWithEmailAndPassword(auth,email,password)
 signOutHost=()=>authSDK.signOut(auth)
 const db=dbSDK.getDatabase(app),path=dbSDK.ref(db,'christmasCup')
 storeBoard=async(data,expected)=>{
 const result=await dbSDK.runTransaction(path,current=>(current?.version??0)===expected?data:undefined,{applyLocally:false})
 return result.committed
 }
 dbSDK.onValue(dbSDK.ref(db,'.info/connected'),snap=>{
 online=snap.val()===true
 notice.textContent=online?'':'Reconnecting to live scores…'
 })
 dbSDK.onValue(path,snap=>accept(snap.val()),()=>{notice.textContent='Cannot read scores. Check the database rules.'})
 }catch{notice.textContent='Connection failed. Check config.js and reload.'}
}
connect()


})()
