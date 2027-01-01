/* RG Fitness 3.12.4-r2 · read-only view over the live exercise library */
const Guide312=(()=>{
 const media={__proto__:null,
  "m0":[400, "Heupen", "Enkels", "Houding", "Rust"],
  "m1":[401, "Heupen", "", "Andere zijde", "Terug"],
  "m2":[402, "Heupflexoren", "", "Houding", "Rust"],
  "m3":[403, "Hamstrings", "", "Houding", "Rust"],
  "m4":[404, "Heupflexoren", "", "Links", "Rechts"],
  "m5":[405, "Binnenkant bovenbenen", "", "Houding", "Rust"],
  "m6":[406, "Schouders", "", "Omhoog", "Omlaag"],
  "m7":[407, "Bovenrug", "", "Opendraaien", "Terug"],
  "m8":[408, "Polsen", "", "Voorover", "Terug"],
  "m10":[409, "Hamstrings", "", "Houding", "Rust"],
  "m11":[410, "Schouders", "", "Hoog", "Achter"],
  "m12":[411, "Rug", "", "Holle rug", "Terug"],
  "m362-blocks":[412, "Hamstrings", "", "Houding", "Rust"],
  "m362-roller":[413, "Bovenrug", "", "Strekken", "Terug"],

  "new-dead":[300, "Benen en billen", "Rug en grip", "Rechtop", "Terug"],
  "new-rdl":[301, "Hamstrings en billen", "Rug en grip", "Heupen terug", "Strekken"],
  "new-drdl":[302, "Hamstrings en billen", "Rug en grip", "Heupen terug", "Strekken"],
  "new-squat":[303, "Benen en billen", "Adductoren", "Zakken", "Opstaan"],
  "new-goblet":[304, "Benen en billen", "Adductoren", "Zakken", "Opstaan"],
  "new-bss":[305, "Benen en billen", "Adductoren", "Zakken", "Opstaan"],
  "new-lunge":[306, "Benen en billen", "Adductoren", "Diepste punt", "Terugstappen"],
  "new-thrust":[307, "Billen", "Hamstrings", "Heupen hoog", "Zakken"],
  "sk37-weightp":[308, "Quadriceps", "Billen", "Zakken", "Opstaan"],
  "sk37-extra":[309, "Kuiten", "", "Hiel omhoog", "Zakken"],
  "g0":[310, "Borst", "Triceps en schouders", "Bij de borst", "Uitdrukken"],
  "bench-alt-0":[311, "Borst", "Triceps en schouders", "Naast de borst", "Uitdrukken"],
  "bench-alt-1":[312, "Borst", "Triceps en schouders", "Bovenborst", "Uitdrukken"],
  "bench-alt-2":[313, "Borst", "Triceps en schouders", "Naast de borst", "Uitdrukken"],
  "g1":[314, "Schouders", "Triceps", "Boven je hoofd", "Zakken"],
  "new-dsp":[315, "Schouders", "Triceps", "Boven je hoofd", "Zakken"],
  "new-lat":[316, "Schouders", "Trapezius", "Opzij", "Zakken"],
  "new-dr":[317, "Rug", "Biceps en grip", "Aantrekken", "Zakken"],
  "new-shrug":[318, "Trapezius", "Onderarmen", "Schouders op", "Zakken"],
  "new-farmer":[319, "Grip en trapezius", "", "Halverwege", "Laatste stap"],
  "g-weighted-pullup":[320, "Rug", "Biceps en grip", "Kin boven stang", "Zakken"],
  "sk37-wch":[321, "Rug", "Biceps", "Kin boven stang", "Zakken"],
  "g6":[322, "Biceps", "Onderarmen", "Buigen", "Zakken"],
  "new-ic":[323, "Biceps", "Onderarmen", "Buigen", "Zakken"],
  "new-hammer":[324, "Biceps en onderarmen", "", "Buigen", "Zakken"],
  "new-bcurl":[325, "Biceps", "Onderarmen", "Buigen", "Zakken"],
  "new-ote-cable":[327, "Triceps", "", "Strekken", "Buigen"],
  "new-ote":[326, "Triceps", "", "Buigen", "Strekken"],

  'lv37-h0-3':[103, "Borst", "Triceps", "Pauze", "Opdrukken"],
  'lv37-h0-4':[104, "Borst", "Triceps", "Dicht bij vloer", "Opdrukken"],
  'lv37-h0-5':[105, "Borst", "Triceps", "Eén kant", "Andere kant"],
  'lv37-h0-6':[106, "Borst", "Triceps", "Voorover", "Opdrukken"],
  'lv37-h1-1':[111, "Quadriceps", "Billen", "Pauze", "Opstaan"],
  'lv37-h1-2':[112, "Quadriceps", "Billen", "Uitstappen", "Terugstappen"],
  'lv37-h1-3':[113, "Quadriceps", "Billen", "Zakken", "Omhoog"],
  'lv37-h1-4':[114, "Quadriceps", "Billen", "Zakken", "Omhoog"],
  'lv37-h1-5':[115, "Quadriceps", "Billen", "Zakken", "Omhoog"],
  'lv37-h2-0':[120, "Rug", "Schouders", "Optillen", "Zak terug"],
  'lv37-h2-1':[121, "Rug", "Schouders", "T", "W"],
  'lv37-h2-2':[122, "Rug", "Schouders", "Uitstrekken", "Terug"],
  'lv37-h2-3':[123, "Rug", "Schouders", "Trekken", "Uitstrekken"],
  'lv37-h3-0':[130, "Billen", "Hamstrings", "Heffen", "Zakken"],
  'lv37-h3-1':[131, "Billen", "Hamstrings", "Heffen", "Zakken"],
  'lv37-h3-2':[132, "Billen", "Hamstrings", "Heffen", "Zakken"],
  'lv37-h3-3':[133, "Billen", "Hamstrings", "Uitlopen", "Terug"],
  'lv37-h3-4':[134, "Hamstrings", "Billen", "Uitschuiven", "Terug"],
  'lv37-h4-0':[140, "Schouders", "Triceps", "Vasthouden", "Terug"],
  'lv37-h4-1':[141, "Schouders", "Triceps", "Zakken", "Opdrukken"],
  'lv37-h4-2':[142, "Schouders", "Triceps", "Zakken", "Opdrukken"],
  'lv37-h4-3':[143, "Schouders", "Triceps", "Zakken", "Opdrukken"],
  'lv37-h4-4':[144, "Schouders", "Triceps", "Vasthouden", "Balans"],
  'lv37-h4-5':[145, "Schouders", "Triceps", "Kort zakken", "Opdrukken"],
  'lv37-h4-6':[146, "Schouders", "Triceps", "Zakken", "Opdrukken"],
  'lv37-h5-0':[150, "Centrale buikspieren", "", "Eén kant", "Andere kant"],
  'lv37-h5-1':[151, "Centrale buikspieren", "", "Houding", "Balans"],
  'lv37-h5-2':[152, "Centrale buikspieren", "", "Houding", "Balans"],
  'lv37-h5-3':[153, "Centrale buikspieren", "", "Houding", "Balans"],
  'lv37-h5-4':[154, "Centrale buikspieren", "", "Houding", "Balans"],
  'lv37-h5-5':[155, "Centrale buikspieren", "", "Vooruit", "Terug"],
  'lv37-h6-0':[160, "Buik en heupflexoren", "Schouders", "Houding", "Balans"],
  'lv37-h6-1':[161, "Buik en heupflexoren", "Schouders", "Houding", "Balans"],
  'lv37-h6-2':[162, "Buik en heupflexoren", "Schouders", "Houding", "Balans"],
  'lv37-h6-3':[163, "Buik en heupflexoren", "Schouders", "Houding", "Balans"],
  'lv37-h6-4':[164, "Buik en heupflexoren", "Schouders", "Wissel", "Terug"],
  'lv37-h6-5':[165, "Buik en heupflexoren", "Schouders", "Houding", "Balans"],
  'lv37-h6-6':[166, "Buik en heupflexoren", "Schouders", "Omhoog", "Terug"],
  'lv37-h7-1':[171, "Kuiten", "", "Vasthouden", "Zakken"],
  'lv37-h7-2':[172, "Kuiten", "", "Heffen", "Zakken"],
  'lv37-h7-3':[173, "Kuiten", "", "Vasthouden", "Zakken"],
  'sk37-hang':[180, "Rug", "", "Houding", "Balans"],
  'sk37-chin':[181, "Rug", "Biceps", "Optrekken", "Zakken"],
  'sk37-widepull':[182, "Rug", "Biceps", "Optrekken", "Zakken"],
  'sk37-lsitpull':[183, "Rug", "Biceps", "Optrekken", "Zakken"],
  'sk37-lsch':[184, "Rug", "Biceps", "Optrekken", "Zakken"],
  'sk37-expl':[185, "Rug", "Biceps", "Optrekken", "Zakken"],
  'eq362-inv':[190, "Rug", "Biceps", "Trekken", "Zakken"],
  'sk37-incr':[191, "Rug", "Biceps", "Trekken", "Zakken"],
  'sk37-dr':[192, "Rug", "Biceps", "Trekken", "Zakken"],
  'new-dips':[193, "Borst en triceps", "", "Zakken", "Opdrukken"],
  'new-knee':[194, "Centrale buikspieren", "Heupflexoren", "Heffen", "Zakken"],
  'sk37-hl':[195, "Centrale buikspieren", "Heupflexoren", "Heffen", "Zakken"],
  'sk37-ttb':[196, "Centrale buikspieren", "Heupflexoren", "Heffen", "Zakken"],
  'sk37-free':[200, "Schouders", "Triceps", "Houding", "Balans"],
  'sk37-tuckhand':[201, "Schouders", "Triceps", "Intrekken", "Uitstrekken"],
  'sk37-tuckp':[210, "Schouders", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-onep':[211, "Schouders", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-plan':[212, "Schouders", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-lean':[213, "Schouders", "Centrale buikspieren", "Leunen", "Terug"],
  'sk37-plpress':[214, "Borst", "Triceps", "Zakken", "Opdrukken"],
  'sk37-tuckl':[220, "Rug", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-atuckl':[221, "Rug", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-fl':[222, "Rug", "Centrale buikspieren", "Houding", "Balans"],
  'sk37-trow':[223, "Rug", "Centrale buikspieren", "Trekken", "Zakken"],
  'sk37-frow':[224, "Rug", "Centrale buikspieren", "Trekken", "Zakken"],
  'sk37-wide':[230, "Borst", "Triceps", "Zakken", "Opdrukken"],
  'sk37-decl':[231, "Borst", "Triceps", "Zakken", "Opdrukken"],
  'sk37-cr':[240, "Centrale buikspieren", "Heupflexoren", "Opkomen", "Zakken"],
  'sk37-sit':[241, "Centrale buikspieren", "Heupflexoren", "Opkomen", "Zakken"],

  'lv37-h0-2':[0,'Borst','Triceps','Zakken','Opdrukken'],
  'new-pu':[1,'Rug','Biceps','Optrekken','Zakken'],
  'lv37-h1-0':[2,'Quadriceps','Billen','Zakken','Opstaan'],
  'lv37-h7-0':[4,'Kuiten','','Heffen','Zakken'],
  m9:[5,'Enkel','','Naar voren','Terug'],
  'lv37-h0-0':[6,'Borst','Triceps','Zakken','Wegduwen'],
  'lv37-h0-1':[7,'Borst','Triceps','Zakken','Opdrukken']
 }
 const holds=new Set([400,402,403,405,409,412,140,144,151,152,153,154,160,161,162,163,164,165,166,180,200,201,210,211,212,220,221,222])
 const backView=new Set([180,220,221,222])
 const revised=new Set([6, 103, 120, 133, 141, 142, 143, 150, 153, 154, 155, 161, 171, 173, 190, 191, 192, 196, 223, 224, 240, 241, 317, 327, 410, 411])
 const longClips=new Set([103,133,171,173,410])
 const framesFor=code=>longClips.has(code)?200:120
 const path=(code,ext)=>'guides/'+code+(Theme372.appearance==='dark'?'11':'01')+'.'+ext+(revised.has(code)?'?v=3.12.4-r2':[401,413].includes(code)?'?v=3.12.4-r1':code>=400?'?v=3.12.4':code===303?'?v=3.12.3-r2':code>=300?'?v=3.12.3-r1':'?v=3.12.2-'+([1,4,171,172,173,182,183,185].includes(code)?'r4':'r3'))
 const special={__proto__:null,'new-ote-cable':'Kabelstation met touw','new-back':'Rugextensiebank','new-tib':'Muur','sk37-se':'Rugextensiebank','sk37-longext':'Rugextensiebank','sk37-flagup':'Stevige bank met vaste handgreep','sk37-dragon':'Stevige bank met vaste handgreep','sk37-inv':'Inversietoestel','sk37-straight':'Vaste horizontale stang','sk37-mu':'Hoge optrekstang','sk37-smu':'Hoge optrekstang','sk37-stat':'Hoge optrekstang','sk37-human':'Verticale stang','sk37-sk':'Ringen of vaste stang','sk37-nord':'Mat en enkelsteun','sk37-advn':'Mat en enkelsteun'}
 const icons={book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14',close:'M6 6l12 12M6 18 18 6',back:'M19 12H5m7-7-7 7 7 7',more:'m9 6 6 6-6 6',loop:'M3 11V9a3 3 0 0 1 3-3h14m-4-4 4 4-4 4M21 13v2a3 3 0 0 1-3 3H4m4-4-4 4 4 4',movie:'M3 5h13v14H3zM16 10l5-3v10l-5-3'}
 const icon=k=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 const key=e=>typeof e==='string'?e:Skills37.stable(e)
 const type=e=>e.cat==='mob'?'Mobiliteit':e.cat==='cardio'?'Cardio':e.skill37||e.type==='body'||e.type==='static'?'Calisthenics':'Kracht'
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'')
 function button(e,small=false){
  if(!e||!key(e))return ''
  const name=typeof e==='string'?'':e.name
  return '<button type="button" class="alt guide312 '+(small?'mini312':'')+'" data-key="'+esc(key(e))+'" title="Uitleg" aria-label="Uitleg'+(name?' bij '+esc(name):'')+'" onclick="event.preventDefault();event.stopPropagation();Guide312.open(this.dataset.key)">'+icon('book')+(small?'':' Uitleg')+'</button>'
 }
 const series=['Push-ups','Squats en lunges','Rug en schouderbladen','Heupbruggen','Pike en handstand','Plank en hollow','Steun en L-sit','Kuiten','Optrekken en roeien','Planche en front lever','Overige','Vrije gewichten','Deadlifts','Squats, heupen en kuiten','Borst en schouders','Rug, grip en optrekken','Armen','Mobiliteit · oefeningen','Heupen, benen en enkels','Rug, schouders en polsen','Mobiliteitsmetingen'];
 // Use a measurement's own ID for navigation, instructions and results.
 // Only the visual reference points at the exercise.
 const demonstrations={__proto__:null,t9:'m9',t3:'m3',t0:'m0',t6:'m6',t8:'m8',t4:'m4'}
 const clipFor=k=>media[demonstrations[k]||k]
 const lower=['m0','m1','m2','m3','m4','m5','m9','m10','m362-blocks']
 const upper=['m6','m7','m8','m11','m12','m362-roller']
 const ranks=[...lower,...upper,...Object.keys(demonstrations)]
 const inSeries=(e,id)=>{
   const c=clipFor(key(e))?.[0]
   if(id===11)return c>=300&&c<=326
   if(id===17)return [18,19].includes(group(e))
   return group(e)===id
 }
 const order=(a,b)=>group(a)-group(b)||(group(a)>=18?ranks.indexOf(key(a))-ranks.indexOf(key(b)):
   clipFor(key(a))[0]>=300?clipFor(key(a))[0]-clipFor(key(b))[0]:key(a).localeCompare(key(b),'nl',{numeric:true}))
 const variant=e=>key(e)==='new-lunge'?' · Dumbbells':key(e)==='lv37-h1-2'?' · Lichaamsgewicht':'';
 const aliases=e=>({g0:'barbell bench press',g1:'barbell shoulder press',g6:'dumbbell biceps curl','new-lunge':'dumbbell reverse lunge','new-rdl':'barbell romanian deadlift rdl','new-drdl':'dumbbell rdl','new-dead':'barbell deadlift','new-thrust':'barbell hip thrust','new-ote':'dumbbell overhead triceps extension','new-ote-cable':'overhead cable triceps extension cable overhead triceps extension kabelstation touw rope extension'})[key(e)]||'';
 function group(e){
  const k=key(e),level=/^lv37-h([0-7])-/.exec(k);
  if(demonstrations[k])return 20
  if(lower.includes(k))return 18
  if(upper.includes(k))return 19
  if(level)return Number(level[1]);
  const c=clipFor(k)?.[0];
  if(c>=300)return c<303?12:c<310?13:c<317?14:c<322?15:16;
  if(c===1||c>=180&&c<=192)return 8;
  if(c===200||c===201)return 4;
  if(c>=210&&c<=224)return 9;
  if(c===230||c===231)return 0;
  return 10
 }
 let box,rows,byId,stack,sequence,allMedia,cleanup,query,filter,source,seriesId=-1
 function launch(k){
  if(box?.open){go(k);return}
  // The dialog close event can be queued until the next rendering opportunity.
  if(box)dispose(box)
  rows=libRows()
  allMedia=rows.filter(e=>e.active!==false&&clipFor(key(e))).sort(order).map(key)
  sequence=allMedia
  byId=new Map(rows.map(e=>[e.id,e]))
  for(const e of rows)byId.set(key(e),e)
  source=document.activeElement;stack=[];query='';filter='Alle';seriesId=-1
  box=document.createElement('dialog');box.id='g312';box.setAttribute('aria-labelledby','title312')
  document.body.appendChild(box)
  box.addEventListener('click',ev=>{
   const hit=ev.target.closest('button[data-jump]')
   if(hit){go(hit.dataset.jump);return}
   if(ev.target===box)box.close()
  })
  box.onclose=ev=>dispose(ev.currentTarget)
  function dispose(dialog){
   if(dialog!==box)return
   dialog.onclose=null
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
  box.innerHTML='<div class="shell312"><div class="bar312">'+(stack.length>1?'<button aria-label="Terug" id="back312">'+icon('back')+'</button>':'')+'<div><small>'+esc(!k?'RG FITNESS':e?type(e)+Skills37.label(e)+variant(e):'Uitleg')+'</small><h2 id="title312">'+esc(!k?'Oefeningengids':e?.name||'Niet beschikbaar')+'</h2></div><button id="close312" aria-label="Sluiten" autofocus>'+icon('close')+'</button></div><div class="body312"></div></div>'
  get('#close312').onclick=()=>box.close()
  if(stack.length>1)get('#back312').onclick=()=>{stack.pop();go(stack.at(-1).k,true)}
  const body=get('.body312')
  if(!k)catalog(body)
  else if(e){
   body.innerHTML=detail(e,rows)
   if(clipFor(key(e))){
    browseButtons(key(e))
    const entry=clipFor(key(e))
    if(holds.has(entry[0]))photo(entry[0])
    else player(entry)
   }
  }else body.innerHTML='<p>Deze oefening staat niet meer in je bibliotheek.</p>'
  body.scrollTop=stack.at(-1).top
  if(box.open)get('#close312').focus({preventScroll:true})
 }
 function browseButtons(k){
  const list=sequence.includes(k)?sequence:allMedia
  const i=list.indexOf(k)
  if(i<0||list.length<2)return
  const nav=document.createElement('div');nav.setAttribute('role','group')
  nav.className='step312'
  nav.setAttribute('aria-label','Oefeningen met beeld')
  nav.innerHTML='<button id="prev312">'+icon('back')+' Vorige</button><span aria-live="polite">'+(i+1)+' / '+list.length+'</span><button id="next312">Volgende '+icon('more')+'</button>'
  get('.bar312').after(nav)
  function step(dir,id){
   const next=list[(i+dir+list.length)%list.length]
   stack[stack.length-1]={k:next,top:0}
   go(next,true)
   get(id)?.focus({preventScroll:true})
  }
  get('#prev312').onclick=()=>step(-1,'#prev312')
  get('#next312').onclick=()=>step(1,'#next312')
 }
 function link(e,label){
  return '<button class="link312" data-jump="'+esc(key(e))+'"><span><small>'+esc(label)+'</small>'+esc(e.name)+'</span>'+(clipFor(key(e))?icon('movie'):'')+icon('more')+'</button>'
 }
 function catalog(body){
  const types=['Alle','Met animatie','Calisthenics','Kracht','Mobiliteit','Cardio']
  body.innerHTML='<input id="find312" type="search" aria-label="Zoek in de gids" placeholder="Zoek een oefening of spiergroep" value="'+esc(query)+'"><div class="filters312">'+types.map(t=>'<button>'+t+'</button>').join('')+'</div><div id="series312" hidden></div><small id="count312" aria-live="polite"></small><div id="list312"></div>'
  const filters=body.querySelectorAll('.filters312 button')
  const data=rows.filter(e=>e.active!==false).map(e=>({e,m:!!clipFor(key(e)),s:normalize([e.name,e.area,e.family,variant(e),aliases(e),...Object.keys(e.map||{})].join(' '))})).sort((a,b)=>b.m-a.m||a.e.name.localeCompare(b.e.name,'nl'))
  const groups=get('#series312');
  function mountSeries(){
   const mob=filter==='Mobiliteit'
   groups.hidden=!mob&&filter!=='Met animatie'
   groups.innerHTML='<label for="group312">'+(mob?'Mobiliteit':'Animatiereeks')+'</label><select id="group312"><option value="-1">'+(mob?'Alle oefeningen en metingen':'Alle reeksen')+'</option>'+series.map((label,i)=>{
    if(mob&&i<17)return ''
    const count=data.filter(x=>x.m&&inSeries(x.e,i)).length
    return count?'<option value="'+i+'">'+label+' ('+count+')</option>':''
   }).join('')+'</select>'
   const list=get('#group312')
   list.value=String(seriesId)
   list.onchange=()=>{seriesId=Number(list.value);update()}
  }
  mountSeries()
  function update(){
   const q=normalize(query)
   const hits=data.filter(({e,m,s})=>s.includes(q)&&(filter==='Alle'||(filter==='Met animatie'?m:type(e)===filter))&&(seriesId<0||m&&inSeries(e,seriesId)))
   if(filter==='Met animatie'||filter==='Mobiliteit')hits.sort((x,y)=>x.m&&y.m?order(x.e,y.e):Number(y.m)-Number(x.m)||x.e.name.localeCompare(y.e.name,'nl'))
   sequence=hits.filter(x=>x.m).map(x=>key(x.e))
   filters.forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
   const nTests=hits.filter(x=>demonstrations[key(x.e)]).length,nExercises=hits.length-nTests
   get('#count312').textContent=hits.length?[nExercises&&nExercises+(nExercises===1?' oefening':' oefeningen'),nTests&&nTests+(nTests===1?' meting':' metingen')].filter(Boolean).join(' · '):'Geen resultaten. Kies een ander filter of een kortere zoekterm.'
   get('#list312').innerHTML=hits.map(({e,m})=>link(e,(demonstrations[key(e)]?'Meting':type(e))+Skills37.label(e)+variant(e)+(m?holds.has(clipFor(key(e))[0])?' · Twee aanzichten':' · Animatie':''))).join('')
  }
  filters.forEach(b=>b.onclick=()=>{filter=b.textContent;seriesId=-1;mountSeries();update()})
  get('#find312').oninput=ev=>{query=ev.target.value;update()};update()
 }
 const primaryArea=e=>Object.keys(e.map||{}).find(m=>e.map[m]>=1)
 function related(e,all){
  const n=Skills37.ref(e),used=new Set([key(e)])
  const valid=x=>demonstrations[key(x)]!==key(e)&&demonstrations[key(e)]!==key(x)&&x.active!==false&&!e.excluded?.includes(x.id)&&!x.excluded?.includes(e.id)&&!used.has(key(x))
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
 function companion(e,all){
  const k=key(e),demo=demonstrations[k]
  const target=demo||Object.keys(demonstrations).find(t=>demonstrations[t]===k)
  if(!target)return ''
  const other=all.find(x=>key(x)===target&&x.active!==false)
  const jump=other?link(other,demo?'Bekijk de oefening':'Zo meet je de voortgang'):''
  if(!demo)return jump
  const label=e.kind==='cm'?'Afstand in centimeters':'Bereikte positie'
  const sides=e.bilateral?' · links en rechts apart':''
  const options=e.q&&Object.hasOwn(mobQuality,e.q)?mobQuality[e.q]:[]
  const choices=options.length?'<details><summary>Keuzes bij het invullen</summary><ul>'+options.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></details>':''
  return '<div class="cue312"><b>Wat noteer je?</b> '+label+sides+'.</div>'+choices+jump
 }
 function detail(e,all){
  const k=key(e),ins=Object.hasOwn(Instructions312,k)?Instructions312[k]:null,clip=clipFor(k)
  const muscles=Object.entries(e.map||{}),primary=muscles.filter(x=>x[1]>=1).map(x=>x[0]),secondary=muscles.filter(x=>x[1]>0&&x[1]<1).map(x=>x[0])
  const gear=e.homeRule362?Gear362.desc(e.homeRule362):special[k]||(e.machine?e.name:e.equipment)||(k==='c:Buiten fietsen'?'Fiets':k==='c:Overig'?'Afhankelijk van de activiteit':'Geen extra materiaal')
  const line=(t,a)=>a?'<div class="fact312"><strong>'+t+'</strong><span>'+esc(a)+'</span></div>':''
  const note=e.instruction?'<p class="note312">'+esc(e.instruction)+'</p>':''
  const measurement=!!demonstrations[k]
  return (clip?movie(clip):'')+
   line('Materiaal',gear)+line('Gebied',e.area)+line('Primair',primary.join(', '))+line('Secundair',secondary.join(', '))+
   (ins?'<h3>'+(measurement?'Zo meet je':'Uitvoering')+'</h3><ol>'+ins.slice(0,3).map((text,i)=>'<li><b>'+(measurement?['Start','Meten','Noteren']:['Start','Beweging','Afronding'])[i]+'</b> '+esc(text)+'</li>').join('')+'</ol><div class="cue312"><b>Let op</b> '+esc(ins[3])+'</div>':'')+
   (ins&&note?'<details><summary>Instructie uit oefeningenbeheer</summary>'+note+'</details>':note||(!ins?'<p>Je kunt bij Oefeningenbeheer zelf een uitvoeringsinstructie toevoegen.</p>':''))+
   companion(e,all)+related(e,all)
 }
 function chapters(code,m,r){
  if(code===401)return [['Eén zijde',0],['Midden',1.2],['Andere zijde',2.4]]
  if(code===404)return [['Start',0],['Links',1.2],['Rechts',3.6]]
  if(code===410)return [['Vooruit',1.4],['Wissel',4],['Achteruit',5.4]]
  if(code===133)return [['Heupen op',.6],['Uitgelopen',4],['Terug',6]]
  if(longClips.has(code))return [['Start',0],[m,4],[r,6]]
  if(code===411)return [['Bolle rug',0],['Neutraal',1.2],['Holle rug',2.4]]
  if(code===319)return [['Start',0],[m,2.4],[r,4.32]];
  if(code===121)return [['Y',.4],['T',1.2],['W',2]];
  if(code===105||code===150)return [['Start',0],[m,1.2],[r,3.6]];
  return [['Start',0],[m,2.4],[r,3.6]]
 }
 function photo(code){
  const picture=get('#pose312')
  const buttons=box.querySelectorAll('.angles312 button')
  const status=get('[role=status]')
  picture.onload=()=>{status.hidden=true}
  picture.onerror=()=>{status.textContent='Beeld ontbreekt. Volg de stappen hieronder.'}
  function select(index){
   picture.style.objectPosition=index?'center bottom':'center top'
   picture.alt=get('#title312').textContent+' · '+buttons[index].textContent
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))
  }
  buttons.forEach((b,j)=>b.onclick=()=>select(j))
  select(0)
  picture.src=path(code,'webp')
  cleanup=()=>{picture.onload=picture.onerror=null}
 }
 function movie([code,a,b,m,r]){
  if(holds.has(code))return '<div class="movie312"><div class="frame312"><img id="pose312" alt=""><span role="status">Houding laden…</span></div>'+
   '<div class="tools312 angles312"><button>Zijaanzicht</button><button>'+(backView.has(code)?'Achteraanzicht':'Vooraanzicht')+'</button></div>'+
   '<div id="legend312"><span>'+a+'</span>'+(b?'<span>'+b+'</span>':'')+'</div></div>'
  const grip=({
   303:'Bovenhands · vingers achter de stang, duimen ervoor',
   310:'Bovenhands · handpalmen richting je voeten',
   311:'Bovenhands · handpalmen richting je voeten',
   312:'Bovenhands · handpalmen richting je voeten',
   313:'Bovenhands · handpalmen richting je voeten',
   314:'Bovenhands · handpalmen naar voren',
   315:'Bovenhands · handpalmen naar voren',
   317:'Rechterhand roeit · linkerhand en linkerknie op de bank',
   322:'Onderhands · begin met de handpalmen naar voren',
   323:'Onderhands · begin met de handpalmen naar voren',
   324:'Neutraal · handpalmen naar elkaar',
   325:'Onderhands · begin met de handpalmen naar voren',
   401:'Tel elke kant apart. De handen bieden steun.',
   404:'Wissel links en rechts af.',
   407:'Wissel na de reeks van kant.',
   408:'Noteer de tijd waarin je de rek vasthoudt.',
   410:'Eerst voorwaarts, daarna achterwaarts.',
   103:'Zak langzaam, pauzeer kort en druk beheerst op.',
   133:'Verplaats één hiel tegelijk. Houd de andere hiel op de grond.',
   171:'Kom langzaam omhoog, pauzeer en zak rustig terug.',
   173:'Kom langzaam omhoog, pauzeer en zak rustig terug.',
   413:'Noteer de tijd waarin je de positie vasthoudt.',
   327:'Neutraal · één touwuiteinde per hand'
  })[code]||([181,184,321].includes(code)?'Onderhands · handpalmen naar je toe':[1,182,183,185,320].includes(code)?'Bovenhands · handpalmen van je af':'');
  const fps=25;
  return '<div class="movie312"><div class="frame312"><video muted playsinline loop aria-label="Voorbeeld van de beweging"></video><span role="status">Animatie laden…</span></div>'+
   '<div class="controls312"><button id="play312" aria-label="Pauzeren">'+icon('pause')+'</button><input id="time312" type="range" min="0" max="'+(framesFor(code)-1)+'" step="1" value="0" aria-label="Positie in de beweging"><button id="rate312" aria-label="Halve snelheid">1×</button><button id="loop312" aria-label="Herhalen">'+icon('loop')+'</button></div>'+
   '<div class="phase312">'+chapters(code,m,r).map(([t])=>'<button>'+t+'</button>').join('')+'</div>'+
   (grip?'<div class="grip312">'+grip+'</div>':'')+
   (code===2?'<div class="tools312"><button id="angle312">Zijaanzicht</button></div>':'')+
   '<div id="legend312"><span>'+a+'</span>'+(b?'<span>'+b+'</span>':'')+'</div></div>'
 }
 function player([code,a,b,m,r]){
  const fps=25,stops=chapters(code,m,r).map(x=>x[1]);
  const video=get('video'),msg=get('[role=status]'),play=get('#play312'),rate=get('#rate312'),loop=get('#loop312'),range=get('#time312'),angle=get('#angle312'),phases=box.querySelectorAll('.phase312 button'),legend=get('#legend312')
  let t=0,speed=1,want=!matchMedia('(prefers-reduced-motion: reduce)').matches,repeat=true,front=false,ready=false,url,rev=0,request
  const press=(el,on)=>el.setAttribute('aria-pressed',String(on))
  function paint(){
   const cycle=code===121||code===401||code===411;
   const pos=cycle?Math.min(t,framesFor(code)/fps-t):t;
   const idx=stops.reduce((best,x,i)=>Math.abs(pos-x)<Math.abs(pos-stops[best])?i:best,0)
   range.value=Math.min(+range.max,Math.round(t*fps));range.setAttribute('aria-valuetext',t.toFixed(1)+' seconden')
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
   const file=path(code+Number(front),'mp4')
   msg.hidden=false;msg.textContent='Animatie laden…'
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
     ready=true;msg.hidden=true;video.currentTime=Math.min(t,(framesFor(code)-1)/fps);video.playbackRate=speed;paint();toggle()
    }
    video.muted=true;video.src=url||file
   }catch{fail()}
  }
  video.ontimeupdate=()=>{if(ready){t=video.currentTime;paint()}}
  video.onended=()=>{if(ready&&!repeat){want=false;toggle()}}
  play.onclick=()=>{if(video.ended){seek(0);want=true}else want=!want;toggle()}
  video.onclick=()=>play.click()
  rate.onclick=()=>{speed=speed===1 ? .5 : 1;video.playbackRate=speed;rate.textContent=speed===1?'1×':'½×';press(rate,speed===.5)}
  loop.onclick=()=>{repeat=!repeat;video.loop=repeat;press(loop,repeat)}
  if(angle)angle.onclick=()=>{front=!front;load()}
  phases.forEach((p,i)=>p.onclick=()=>seek(stops[i]))
  range.oninput=()=>seek(Number(range.value)/fps)
  press(loop,true);press(rate,false);toggle();paint();load()
  cleanup=()=>{video.ontimeupdate=video.onended=null;release()}
 }
 return {open:launch,browse:()=>launch(null),button,detail,media,clipFor,isHold:code=>holds.has(code)}
})()
