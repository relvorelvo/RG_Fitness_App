/* RG Fitness 3.12.0 · read-only view over the live exercise library */
const Guide312=(()=>{
 const media={__proto__:null,
  'lv37-h0-2':[0,'Borst','Triceps','Zakken','Opdrukken'],
  'new-pu':[1,'Rug','Onderarmen','Optrekken','Zakken'],
  'lv37-h1-0':[2,'Quadriceps','Billen','Zakken','Opstaan'],
  'lv37-h7-0':[4,'Kuiten','','Heffen','Zakken'],
  m9:[5,'Enkel','','Naar voren','Terug'],
  'lv37-h0-0':[6,'Borst','Triceps','Zakken','Wegduwen'],
  'lv37-h0-1':[7,'Borst','Triceps','Zakken','Opdrukken']
 }
 const special={__proto__:null,'new-back':'Rugextensiebank','new-tib':'Muur','sk37-se':'Rugextensiebank','sk37-longext':'Rugextensiebank','sk37-flagup':'Stevige bank met vaste handgreep','sk37-dragon':'Stevige bank met vaste handgreep','sk37-inv':'Inversietoestel','sk37-straight':'Vaste horizontale stang','sk37-mu':'Hoge optrekstang','sk37-smu':'Hoge optrekstang','sk37-stat':'Hoge optrekstang','sk37-human':'Verticale stang','sk37-sk':'Ringen of vaste stang','sk37-nord':'Mat en enkelsteun','sk37-advn':'Mat en enkelsteun'}
 const icons={book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14',close:'M6 6l12 12M6 18 18 6',back:'M19 12H5m7-7-7 7 7 7',more:'m9 6 6 6-6 6',loop:'M3 11V9a3 3 0 0 1 3-3h14m-4-4 4 4-4 4M21 13v2a3 3 0 0 1-3 3H4m4-4-4 4 4 4',movie:'M3 5h13v14H3zM16 10l5-3v10l-5-3'}
 const icon=k=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 const key=e=>typeof e==='string'?e:Skills37.stable(e)
 const type=e=>e.cat==='mob'?'Mobiliteit':e.cat==='cardio'?'Cardio':e.skill37||e.type==='body'?'Calisthenics':'Kracht'
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'')
 function button(e,small=false){
  if(!e||!key(e))return ''
  const name=typeof e==='string'?'':e.name
  return '<button type="button" class="alt guide312 '+(small?'mini312':'')+'" data-key="'+esc(key(e))+'" title="Uitleg" aria-label="Uitleg'+(name?' bij '+esc(name):'')+'" onclick="event.preventDefault();event.stopPropagation();Guide312.open(this.dataset.key)">'+icon('book')+(small?'':' Uitleg')+'</button>'
 }
 let box,rows,byId,stack,cleanup,query,filter,source
 function launch(k){
  if(box){if(box.open)go(k);return}
  rows=libRows()
  byId=new Map(rows.map(e=>[e.id,e]))
  for(const e of rows)byId.set(key(e),e)
  source=document.activeElement;stack=[];query='';filter='Alle'
  box=document.createElement('dialog');box.id='g312';box.setAttribute('aria-labelledby','title312')
  document.body.appendChild(box)
  box.addEventListener('click',ev=>{
   const hit=ev.target.closest('button[data-jump]')
   if(hit){go(hit.dataset.jump);return}
   if(ev.target===box)box.close()
  })
  box.onclose=()=>{
   cleanup?.();cleanup=null;box.remove();box=null;byId=null;rows=null
   if(source?.isConnected)source.focus({preventScroll:true})
  }
  go(k);box.showModal()
 }
 const get=s=>box.querySelector(s)
 function go(k,back=false){
  if(stack.length&&!back)stack.at(-1).top=get('.body312').scrollTop
  cleanup?.();cleanup=null
  if(!back)stack.push({k,top:0})
  const e=byId.get(k)
  box.innerHTML='<div class="shell312"><div class="bar312">'+(stack.length>1?'<button aria-label="Terug" id="back312">'+icon('back')+'</button>':'')+'<div><small>'+esc(!k?'RG FITNESS':e?type(e)+Skills37.label(e):'Uitleg')+'</small><h2 id="title312">'+esc(!k?'Oefeningengids':e?.name||'Niet beschikbaar')+'</h2></div><button id="close312" aria-label="Sluiten" autofocus>'+icon('close')+'</button></div><div class="body312"></div></div>'
  get('#close312').onclick=()=>box.close()
  if(stack.length>1)get('#back312').onclick=()=>{stack.pop();go(stack.at(-1).k,true)}
  const body=get('.body312')
  if(!k)catalog(body)
  else if(e){
   body.innerHTML=detail(e,rows)
   if(media[key(e)])player(media[key(e)])
  }else body.innerHTML='<p>Deze oefening staat niet meer in je bibliotheek.</p>'
  body.scrollTop=stack.at(-1).top
  if(box.open)get('#close312').focus({preventScroll:true})
 }
 function link(e,label){
  return '<button class="link312" data-jump="'+esc(key(e))+'"><span><small>'+esc(label)+'</small>'+esc(e.name)+'</span>'+(media[key(e)]?icon('movie'):'')+icon('more')+'</button>'
 }
 function catalog(body){
  const types=['Alle','Met animatie','Calisthenics','Kracht','Mobiliteit','Cardio']
  body.innerHTML='<input id="find312" type="search" aria-label="Zoek in de gids" placeholder="Zoek een oefening of spiergroep" value="'+esc(query)+'"><div class="filters312">'+types.map(t=>'<button>'+t+'</button>').join('')+'</div><small id="count312" aria-live="polite"></small><div id="list312"></div>'
  const filters=body.querySelectorAll('.filters312 button')
  const data=rows.filter(e=>e.active!==false).map(e=>({e,m:!!media[key(e)],s:normalize([e.name,e.area,e.family,...Object.keys(e.map||{})].join(' '))})).sort((a,b)=>b.m-a.m||a.e.name.localeCompare(b.e.name,'nl'))
  function update(){
   const q=normalize(query)
   const hits=data.filter(({e,m,s})=>s.includes(q)&&(filter==='Alle'||(filter==='Met animatie'?m:type(e)===filter)))
   filters.forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
   get('#count312').textContent=hits.length?hits.length+(hits.length===1?' oefening':' oefeningen'):'Geen resultaten. Kies een ander filter of een kortere zoekterm.'
   get('#list312').innerHTML=hits.map(({e,m})=>link(e,type(e)+Skills37.label(e)+(m?' · Animatie':''))).join('')
  }
  filters.forEach(b=>b.onclick=()=>{filter=b.textContent;update()})
  get('#find312').oninput=ev=>{query=ev.target.value;update()};update()
 }
 const primaryArea=e=>Object.keys(e.map||{}).find(m=>e.map[m]>=1)
 function related(e,all){
  const n=Skills37.ref(e),used=new Set([key(e)])
  const valid=x=>x.active!==false&&!e.excluded?.includes(x.id)&&!x.excluded?.includes(e.id)&&!used.has(key(x))
  function add(test,label,limit=3){
   const links=all.filter(x=>valid(x)&&test(x)).slice(0,limit)
   links.forEach(x=>used.add(key(x)))
   return links.map(x=>link(x,label)).join('')
  }
  let html=''
  if(n){
   if(n.parent)html+=add(x=>x.skill37===n.parent,'Lichtere stap')
   html+=add(x=>Skills37.ref(x)?.parent===n.id,'Volgende stap')
   if(n.mob)html+=add(x=>x.skill37===n.mob,'Ondersteunende mobiliteit')
   if(n.ref)html+=add(x=>x.skill37===n.ref,'Bijpassende skill')
  }
  if(!n&&e.cat==='strength'&&primaryArea(e)){
   html+=add(x=>x.cat==='mob'&&x.area===primaryArea(e),'Ondersteunende mobiliteit',1)
  }
  if(e.area)html+=add(x=>x.area===e.area,'Zelfde gebied')
  html+=add(x=>linked345(e,x),'Alternatief')
  return html?'<details><summary>Varianten en ondersteuning</summary>'+html+'</details>':''
 }
 function detail(e,all){
  const k=key(e),ins=Object.hasOwn(Instructions312,k)?Instructions312[k]:null,clip=media[k]
  const muscles=Object.entries(e.map||{}),primary=muscles.filter(x=>x[1]>=1).map(x=>x[0]),secondary=muscles.filter(x=>x[1]>0&&x[1]<1).map(x=>x[0])
  const gear=e.homeRule362?Gear362.desc(e.homeRule362):special[k]||(e.machine?e.name:e.equipment)||(k==='c:Buiten fietsen'?'Fiets':k==='c:Overig'?'Afhankelijk van de activiteit':'Geen extra materiaal')
  const line=(t,a)=>a?'<div class="fact312"><strong>'+t+'</strong><span>'+esc(a)+'</span></div>':''
  const note=e.instruction?'<p class="note312">'+esc(e.instruction)+'</p>':''
  return (clip?movie(clip):'')+
   line('Materiaal',gear)+line('Gebied',e.area)+line('Primair',primary.join(', '))+line('Secundair',secondary.join(', '))+
   (ins?'<h3>Uitvoering</h3><ol>'+ins.slice(0,3).map((text,i)=>'<li><b>'+['Start','Beweging','Afronding'][i]+'</b> '+esc(text)+'</li>').join('')+'</ol><div class="cue312"><b>Let op</b> '+esc(ins[3])+'</div>':'')+
   (ins&&note?'<details><summary>Instructie uit oefeningenbeheer</summary>'+note+'</details>':note||(!ins?'<p>Je kunt bij Oefeningenbeheer zelf een uitvoeringsinstructie toevoegen.</p>':''))+
   related(e,all)
 }
 function movie([code,a,b,m,r]){
  return '<div class="movie312"><div class="frame312"><video muted playsinline loop aria-label="Voorbeeld van de beweging"></video><span role="status">Animatie laden…</span></div>'+
   '<div class="controls312"><button id="play312" aria-label="Pauzeren">'+icon('pause')+'</button><input id="time312" type="range" min="0" max="119" step="1" value="0" aria-label="Positie in de beweging"><button id="rate312" aria-label="Halve snelheid">1×</button><button id="loop312" aria-label="Herhalen">'+icon('loop')+'</button></div>'+
   '<div class="phase312">'+['Start',m,r].map(t=>'<button>'+t+'</button>').join('')+'</div>'+
   '<div class="tools312"><button id="marks312">'+(code===5?'Accent':'Spieraccenten')+'</button>'+(code===2?'<button id="angle312">Zijaanzicht</button>':'')+'</div>'+
   '<div id="legend312"><span>'+a+'</span>'+(b?'<span>'+b+'</span>':'')+'</div></div>'
 }
 function player([code,a,b]){
  const video=get('video'),msg=get('[role=status]'),play=get('#play312'),rate=get('#rate312'),loop=get('#loop312'),range=get('#time312'),marks=get('#marks312'),angle=get('#angle312'),phases=box.querySelectorAll('.phase312 button'),legend=get('#legend312')
  let t=0,speed=1,want=!matchMedia('(prefers-reduced-motion: reduce)').matches,repeat=true,show=true,front=false,ready=false,url,rev=0,request
  const press=(el,on)=>el.setAttribute('aria-pressed',String(on))
  function paint(){
   const idx=t<.32||t>4.65?0:t<=2.41?1:2
   range.value=Math.round(t*25);range.setAttribute('aria-valuetext',t.toFixed(1)+' seconden')
   phases.forEach((s,j)=>press(s,j===idx))
  }
  function toggle(){
   play.innerHTML=icon(want?'pause':'play');play.setAttribute('aria-label',want?'Pauzeren':'Afspelen')
   if(!ready)return
   if(!want){video.pause();return}
   const id=rev
   video.play().catch(err=>{if(id===rev&&err.name!=='AbortError'){want=false;toggle()}})
  }
  function seek(x){want=false;t=x;if(ready)video.currentTime=x;toggle();paint()}
  function release(){
   ++rev;request?.abort();ready=false;video.onloadedmetadata=video.onerror=null;video.pause();video.removeAttribute('src');video.load()
   if(url){URL.revokeObjectURL(url);url=null}
  }
  async function load(){
   if(ready)t=video.currentTime
   release();const id=rev
   const file='guides/'+(code+Number(front))+Number(Theme372.appearance==='dark')+Number(show)+'.mp4?v=3.12.0'
   msg.hidden=false;msg.textContent='Animatie laden…'
   press(marks,show);legend.hidden=!show
   if(angle){angle.textContent=front?'Vooraanzicht':'Zijaanzicht';angle.title=front?'Bekijk van opzij':'Bekijk van voren';legend.lastElementChild.hidden=front}
   const fail=()=>{if(id===rev){ready=false;msg.hidden=false;msg.textContent='Animatie niet beschikbaar. Volg de stappen hieronder.'}}
   try{
    // Fetch the complete cached response. The video element seeks inside its own local Blob.
    if(location.protocol!=='file:'){
     request=new AbortController()
     const r=await fetch(file,{signal:request.signal})
     if(!r.ok)throw Error('media')
     const blob=await r.blob()
     if(id!==rev)return
     url=URL.createObjectURL(blob)
    }
    video.onerror=fail
    video.onloadedmetadata=()=>{
     if(id!==rev)return
     ready=true;msg.hidden=true;video.currentTime=Math.min(t,4.76);video.playbackRate=speed;paint();toggle()
    }
    video.muted=true;video.src=url||file
   }catch{fail()}
  }
  video.ontimeupdate=()=>{if(ready){t=video.currentTime;paint()}}
  video.onended=()=>{if(ready&&!repeat){want=false;toggle()}}
  play.onclick=()=>{if(video.ended)seek(0);want=!want;toggle()}
  video.onclick=()=>play.click()
  rate.onclick=()=>{speed=speed===1 ? .5 : 1;video.playbackRate=speed;rate.textContent=speed===1?'1×':'½×';press(rate,speed===.5)}
  loop.onclick=()=>{repeat=!repeat;video.loop=repeat;press(loop,repeat)}
  marks.onclick=()=>{show=!show;load()}
  if(angle)angle.onclick=()=>{front=!front;load()}
  phases.forEach((p,i)=>p.onclick=()=>seek([0,2.4,3.6][i]))
  range.oninput=()=>seek(Number(range.value)/25)
  press(loop,true);press(rate,false);toggle();paint();load()
  cleanup=()=>{video.ontimeupdate=video.onended=null;release()}
 }
 return {open:launch,browse:()=>launch(null),button,detail,media}
})()
