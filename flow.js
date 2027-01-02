/* Training and proposal components, 3.12.2. All ids remain native library ids. */
const Flow=(()=>{
 const tri={allow:['Toegestaan','○'],require:['Verplicht','✓'],off:['Uitgesloten','−']};
 const glyph=['M2 9v6M5 6v12m14-12v12m3-9v6M5 12h14','M3 4h18M6 4v5l6 3 6-3V4M12 12v5l-4 5m4-5 4 5M11 8h2','M2 12h5l3-8 4 16 3-8h5','M11 4a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 1 1-3.6 0M3 7l10 2 7-5m-7 5-3 6-6 6m6-6 10 5'];
 const btn=(title,code,on=false)=>`<button type="button" class="alt" aria-pressed="${on}" onclick="${code}">${esc(title)}</button>`;
 function group(id,choices,val){
  return `<input type="hidden" id="smart_${id}" value="${esc(val)}"><div class="seg121">${choices.map(([k,t])=>btn(t,`Flow.select(this,'${id}','${k}')`,k===val)).join('')}</div>`
 }
 function select(el,id,key){
  $('smart_'+id).value=key;
  el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
 }
 function cycle(i,el){
  let x=$('smart_form'+i); x.value={allow:'require',require:'off',off:'allow'}[x.value];
  el.dataset.state=x.value;el.querySelector('small').textContent=tri[x.value].slice().reverse().join(' ')
 }
 function settings(p){
  let f=p.focus,extra=smartFocus35.slice(4).filter(x=>!['Herstel','Conditie','Skills'].includes(x));
  const focusButtons=a=>a.map(x=>btn(x,`Flow.focus(this,'${x}')`,f===x)).join('');
  return `<section class="smart35 flow121"><h2>Slimme training</h2><form onsubmit="smartGenerate35(event)">
  <b>Locatie</b>${group('location',[['home','Thuis'],['gym','Gym'],['out','Buiten']],p.location)}
  <div class="min121"><label for="smart_minutes">Beschikbare minuten</label><input id="smart_minutes" type="number" min="5" max="240" required value="${+p.minutes}" oninput="$('slider121').value=this.value"></div>
  <input id="slider121" aria-label="Minuten" type="range" min="30" max="120" step="5" value="${+p.minutes}" oninput="$('smart_minutes').value=this.value">
  <small class="muted">30 – 120 min  ·  Tik op het getal voor 5 – 240 min</small>
  <h3>Energie</h3>${group('energy',[['low','Laag'],['normal','Normaal'],['high','Hoog']],p.energy)}
  <h3>Trainingsvormen</h3><div class="forms121">${smartForms35.map((n,i)=>{
   let state=!p.allowed.includes(n)?'off':p.required.includes(n)?'require':'allow';
   return `<input type="hidden" id="smart_form${i}" value="${state}"><button type="button" class="alt" data-state="${state}" onclick="Flow.cycle(${i},this)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${glyph[i]}"/></svg>${esc(n)}<small>${tri[state].slice().reverse().join(' ')}</small></button>`
  }).join('')}</div><small class="muted">Tik om te wisselen tussen toegestaan, verplicht en uitgesloten.</small>
  <h3>Focus</h3><input type="hidden" id="smart_focus" value="${esc(f)}"><div id="focus121"><div class="seg121 wrap121">${focusButtons(['Automatisch','Full body','Bovenlichaam','Onderlichaam','Skills','Conditie','Herstel'])}</div>
  <details ${extra.includes(f)?'open':''}><summary>Gericht trainen</summary><div class="seg121 wrap121">${focusButtons(extra)}</div></details></div>
  <details><summary>Aanvullende voorkeuren</summary><h4>Intensiteit</h4>${group('intensity',[['auto','Auto'],['low','Rustig'],['normal','Normaal'],['high','Zwaar']],p.intensity)}
  <h4>Vandaag niet belasten</h4><small class="muted">Tik op de kaart of kies een spiergroep uit de lijst.</small>
  <div id="avoid121">${avoidMap(p.avoid)}</div><details><summary>Alle spiergroepen</summary><div class="wrap121">${muscles.map((m,i)=>`<label><input type="checkbox" id="smart_avoid${i}" ${p.avoid.includes(m)?'checked':''} onchange="Flow.avoid(-1)"> ${esc(m)}</label>`).join('')}</div></details></details>
  <p id="smart_error" class="warn" role="alert"></p><button class="full" type="submit">Genereer training</button>
  ${p.appointment371?'':'<button class="full alt" type="submit" value="schedule39">Inplannen op datum</button>'}<button type="button" class="full alt" onclick="show(0)">Terug</button></form></section>`
 }
 function focus(el,f){$('smart_focus').value=f;$('focus121').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(el===b)))}
 function bodyMap(fn,color,current){
  if(typeof D36==='undefined')return '';
  return '<div class="body121">'+D36.mapSVG371(()=>{},color,current,m=>m,fn)+'</div>'
 }
 function avoidMap(arr){
  return bodyMap('Flow.avoid',m=>arr.includes(m)?'#dc5565':'var(--stroke)',null)+'<div class="wrap121">'+(arr.map(m=>btn(m+' ×','Flow.avoid('+muscles.indexOf(m)+')')).join('')||'Geen uitsluitingen')+'</div>'
 }
 function avoid(i){
  if(i>=0){let a=$('smart_avoid'+i);a.checked=!a.checked}
  $('avoid121').innerHTML=avoidMap(muscles.filter((m,j)=>$('smart_avoid'+j).checked))
 }
 function scroll(el,instant=false){
   if(!el?.getBoundingClientRect)return;
   requestAnimationFrame(()=>{
    if(!el.isConnected)return;
    const bar=$('timer'),extra=el.matches?.('.plan125')?'.begin125':el.matches?.('.setcard')?'.mob125 .head125':null;
    const height=(bar&&!bar.hidden?bar.getBoundingClientRect().height:0)+(extra?v.querySelector(extra)?.getBoundingClientRect().height||0:0);
    window.scrollBy({top:el.getBoundingClientRect().top-height-12,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   })
 }
 function at(i){scroll($('proposal121_'+i))}
 function describe(i,e){
   if(i.form==='Cardio')return i.minutes+' min actief'+(i.resistance!=null&&i.resistance!==''?' · niveau '+i.resistance:'');
   if(i.repeat310?.mobMode==='test')return 'Meting';
   const unit=e.kind==='hold'||e.type==='static'?'sec':e.registration==='distance'?'m':'herh.';
   const sides=e.bilateral||e.registration?.endsWith('-side');
   let txt=i.target!=null?i.sets+' × '+i.target+' '+unit+(sides?' per zijde':''):i.sets+' sets';
   if(e.type==='weight'){
    if((i.weight==null||i.weight===''||+i.weight===0)&&e.registration!=='weighted')txt+=' · gewicht zelf kiezen';
    else if(+i.weight>0)txt+=' · '+String(i.weight).replace('.',',')+' kg'+(e.registration?.startsWith('dumbbell')||e.registration==='distance'?' per hand':e.registration==='weighted'?' extra':e.registration==='netassist'?' netto':'')
   }
   return txt
 }
 function card(i,n,lib,expanded){
  const e=lib.find(e=>e.id===i.exerciseId)||{},measure=i.form==='Cardio'?'Minuten':'Sets';
  const all=[...new Set((i.reasons||[]).map(s=>String(s).trim()).filter(Boolean))];
  const specific=all.find(s=>/uitgesloten spiergroep|pijn/i.test(s))||all.find(s=>/handmatig gekozen|wijkt af/i.test(s))||all.find(s=>/op basis van|gekozen focus|je doel|vaker|weinig recente/i.test(s));
  const caution=i.recovery===2?'Recent zwaar belast · controleer je herstel':i.recovery===1?'Recent belast · houd rekening met herstel':'';
  const reason=caution||specific||all.find(t=>!/beperkte historie|geen vergelijkbare|geen eerdere/i.test(t))||all[0]||'Past binnen je gekozen trainingsduur';
  const primary=Object.entries(i.map||{}).filter(([,w])=>w>0).sort((a,b)=>b[1]-a[1])[0]?.[0];
  const short=reason.split(/[;]|\.\s/)[0].replace('Relatief weinig recente trainingsaandacht',primary?primary+' recent weinig getraind':'Recent weinig getraind');
  let seen=/beperkte historie|geen vergelijkbare|geen eerdere/i.test(short);
  const details=all.filter(t=>{if(!/beperkte historie|geen vergelijkbare|geen eerdere/i.test(t))return true;if(seen)return false;seen=true;return true});
  const lock='<button class="alt pin125" aria-label="'+(i.locked?'Losmaken':'Vastzetten')+' · '+esc(i.name)+'" onclick="smartLock35('+n+')" aria-pressed="'+!!i.locked+'">'+(i.locked?'✓ Vastgezet':'Vastzetten')+'</button>';
  return `<div class="proposal121 plan125" id="proposal121_${n}">
    <div class="title121"><h3><span>${n+1}</span> ${esc(i.name)}</h3>${lock}</div>
    <div class="goal125">${esc(describe(i,e))} · ca. ${esc(i.estimatedMinutes)} min</div>
    <details class="edit125" ${i===expanded?'open':''}><summary><span class="${caution?'warn':''}">${esc(short)}</span> <b>Details</b></summary>
    <div class="title121"><strong>${esc(i.form)}</strong>${Guide312.button(i.exerciseId)}</div>
    <label>${measure}<input type="number" min="1" max="${i.form==='Cardio'?240:20}" value="${i.form==='Cardio'?i.minutes:i.sets}" oninput="smartEdit35(${n},this.value,this)" onchange="this.value=smartProposal35.items[${n}].${i.form==='Cardio'?'minutes':'sets'}"></label>
    ${i.repeat310?`<p class="repeat125">${esc(Journal310.preview(i))}</p>`:''}
    ${details.length?`<details><summary>Waarom geselecteerd?</summary>${details.map(r=>`<p>${esc(r)}</p>`).join('')}</details>`:''}
    <div class="smart-actions"><button class="alt" onclick="smartPick35(${n},true)">Alternatieven</button><button class="alt" onclick="smartPick35(${n},false)">Vervangen</button><button class="alt" ${n===0?'disabled':''} onclick="smartMove35(${n},-1)">↑ Omhoog</button><button class="alt" ${n===smartProposal35.items.length-1?'disabled':''} onclick="smartMove35(${n},1)">↓ Omlaag</button><button class="alt" onclick="smartRemove35(${n})">Verwijderen</button></div></details></div>`
 }
 let pick;
 function picker(rows,title,done,back,items=null,loc='gym'){
   pick={rows,title,done,back,items,loc,pos:items?.length,group:'',muscle:'',q:''};
   pickerView()
 }
 function position(items,selected){
  return `<label>Invoegen op positie<select id="position121" onchange="Flow.position(+this.value)">${[...items,''].map((e,i)=>`<option value="${i}" ${i===selected?'selected':''}>${i+1}. ${i===items.length?'Aan het einde':'Vóór '+esc(e.name)}</option>`).join('')}</select></label>`
 }
 function pickerView(){
  let p=pick;
  v.innerHTML=`<section class="picker121"><button class="alt" onclick="Flow.back()">← Terug</button><h2>${esc(p.title)}</h2>${p.items?.length?position(p.items,p.pos):''}
   <input type="search" value="${esc(p.q)}" id="smart_search" placeholder="Zoek oefening of spiergroep" oninput="Flow.search(this.value)">
   <div id="options121"></div><div id="smart_results"></div></section>`;
  search(p.q);scroll(v,true)
 }
 function search(q){
  let p=pick;p.q=q;p.found=p.rows.filter(e=>[e.name,e.family,e.equipment,...Object.keys(e.map||{})].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  const group=e=>e.cat==='mob'?'Mobiliteit':e.cat==='cardio'?'Cardio':e.skill37||['body','static'].includes(e.type)?'Calisthenics':'Kracht';
  let groups=['Kracht','Calisthenics','Mobiliteit','Cardio'].filter(g=>p.found.some(e=>group(e)===g));
  if(!groups.includes(p.group))p.group=groups[0]||'';
  p.groupRows=p.found.filter(e=>group(e)===p.group);
  const tree=p.groupRows.some(e=>e.skill37);
  $('options121').innerHTML=q.trim()?'':`<div class="seg121 wrap121">${groups.map(g=>btn(g,`Flow.group('${g}')`,p.group===g)).join('')}</div>
  ${tree?'<button class="full" onclick="Flow.tree()">Kies op de skillkaart →</button>':''}`;
  let a=q.trim()?p.found:p.groupRows;
  let out='';
  if(!q.trim()&&p.group==='Kracht'&&a.some(e=>muscles.some(m=>e.map?.[m]>0))){
   const states=muscles.map(m=>status345({map:{[m]:1}})[0]);
   const available=m=>a.some(e=>e.map?.[m]>0);
   const usable=muscles.filter(available);
   if(!usable.includes(p.muscle))p.muscle='';
   out=bodyMap('Flow.muscle',m=>!available(m)?'var(--border)':p.muscle===m?'var(--accent)':({0:'#54b890',1:'#e1ae48',2:'#e56e77',3:'#8ca2b2',4:'#e1ae48'})[states[muscles.indexOf(m)]],p.muscle)+
    '<small>Groen · inzetbaar &nbsp; Geel · recent belast &nbsp; Rood · zwaar belast &nbsp; Grijsblauw · onbekend</small>'+
    '<select aria-label="Spiergroep" onchange="Flow.muscle(+this.value)"><option value="-1">Kies een spiergroep</option>'+usable.map(m=>`<option value="${muscles.indexOf(m)}" ${p.muscle===m?'selected':''}>${esc(m)}</option>`).join('')+'</select>';
   let m=p.muscle;
   a=m?a.filter(e=>e.map?.[m]>0).sort((a,b)=>b.map[m]-a.map[m]):[];
   if(!m&&a.some(e=>!muscles.some(k=>e.map?.[k]>0)))a=p.groupRows.filter(e=>!muscles.some(k=>e.map?.[k]>0));
   if(m)out+='<b>'+esc(m)+'</b> · '+esc(status345({map:{[m]:1}})[1]);
  }
  if(!q.trim()&&p.group==='Cardio'&&p.items?.length!==0){
   out+=`<label>Cardioactiviteit<select onchange="Flow.choose(+this.value)"><option value="-1">Kies een activiteit</option>${a.map(e=>`<option value="${p.rows.indexOf(e)}">${esc(e.name)}</option>`).join('')}</select></label>`
  }else if(!p.found.length)out+='<p>Geen passende oefeningen gevonden.</p>';
  else if(a.length)out+=Adaptive310.batch(()=>a.map(e=>`<div class="grow312"><button class="full alt" onclick="Flow.choose(${p.rows.indexOf(e)})"><span>${esc(e.name)}${esc(Skills37.label(e))}<small>${esc(e.cat==='cardio'?'':status345(e)[1])}</small></span></button>${Guide312.button(e,true)}</div>`).join(''));
  $('smart_results').innerHTML=out
 }
 function tree(){
  const p=pick,choose=e=>{if(!e)return pickerView();const j=p.rows.findIndex(x=>x.id===e.id);if(j>=0){pickerView();pick.done(j,p.pos)}};
  choose.picker=p.rows.map(e=>e.id);choose.mob=p.group==='Mobiliteit';
  Skills37.open(false,false,false,choose);scroll(v,true)
 }
 function destination(n){return pick?.pos??n}
 function choose(j){if(pick.rows[j])pick.done(j,pick.pos)}

 function manual(replace){
   Timing380.detach();
   const d=S.draft,rows=exerciseChoices(d.type);
   picker(rows,replace?'Oefening vervangen':'Oefening toevoegen',(j,pos)=>{
     if(replace)return insertExercise(j,true);
     d.items.splice(pos,0,makeItem(advice(rows[j])));d.index=pos;save();session();top()
   },session,replace?null:d.items)
 }
 function pickMob(replace){
   const rows=mobCatalog(MD.mode).filter(e=>!MD.items.some(x=>x.id===e.id)).map(e=>({...libRows().find(x=>x.id===e.id),...e,cat:'mob'}));
   picker(rows,replace?'Mobiliteit vervangen':'Mobiliteit toevoegen',(j,pos)=>{
     const x=mobNew(rows[j].id);if(replace)MD.items[MD.index]=x;else{MD.items.splice(pos,0,x);MD.index=pos}mobRender();top()
   },mobRender,replace?null:MD.items.map(x=>({name:mobilityCatalog.find(e=>e.id===x.id)?.name||x.name})))
 }
 function pickCardio(replace){
   const rows=libRows().filter(e=>e.cat==='cardio'&&e.active&&e.locations.includes(CD.place));
   picker(rows,replace?'Cardio vervangen':'Cardio toevoegen',(j,pos)=>{
      if(replace)return cInsert(rows[j].name,true);
      CD.items.splice(pos,0,cNew(rows[j].name));CD.index=pos;cRender();top()
   },()=>{if(CD.items.length)return cRender();CD=null;Daily125.saveLocal();cardio()},replace?null:CD.items)
 }
 function effort(x,i){
  return '<label>Inspanning <small id="source125_'+i+'">'+Daily125.effortLabel(x)+'</small></label><div class="seg121 effort121">'+efforts.map(([k,t])=>btn(t,`Flow.effortPick(this,${i},'${k}')`,x.effort===k&&x.effortSource!=='default')).join('')+'</div>'
 }
 function effortPick(b,i,key){
  setField(i,'effort',key);
  $('source125_'+i).textContent='Zelf gekozen';
  $('pain125').hidden=!(item().blocked||item().setData.some(x=>x.effort==='pain'));
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 }
 function canWarm(e){
   return !e.setData.some(x=>x.warm)&&!e.setData[0]?.done&&Theme372.visible(0)&&!Theme372.all
 }
 function warm(){
   const e=item();if(!canWarm(e))return;
   const a=e.setData[0],x={...a,warm:true,done:false,effort:'normal',effortSource:'default'};
   delete x.restMs310;
   if(e.type==='weight'&&e.registration!=='netassist'&&a.weight!=='')x.weight=Math.round((+a.weight||0)*50)/100;
   e.setData.unshift(x);
   save();Theme372.focus(0)
 }
 function setName(e,i){return e.setData[i].warm?'Warming-up':'Set '+e.setData.slice(0,i+1).filter(x=>!x.warm).length}
 function owner(){return mixedAttached35?mixed35:S.draft}
 function context(){
  let d=owner(),c=d.context||{};
  return `<section id="context121"><details ${d.openContext121?'open':''} ontoggle="Flow.remember(this)"><summary>Optionele trainingscontext</summary>
  <div class="context121">${['energy','sleep','soreness'].map((k,i)=>`<h4>${['Energie bij de start','Slaapkwaliteit afgelopen nacht','Spierpijn bij de start'][i]}</h4><div class="seg121">${['low','normal','high'].map((key,j)=>btn(['Laag','Normaal','Hoog'][j],`Flow.contextPick(this,'${k}','${key}')`,c[k]===key)).join('')}</div>`).join('')}</div>
  <small>Tik nogmaals om een antwoord te wissen.</small></details>
  <button class="alt help121" aria-label="Uitleg trainingscontext" aria-expanded="false" onclick="Flow.help(this)">?</button>
  <p hidden id="help121">Vul dit één keer per training in. Denk aan hoe je je bij de start voelde, ook als je dit na afloop invult. Lage energie, slechte slaap of veel bestaande spierpijn kunnen bij meerdere trainingen in zeven dagen leiden tot een lichter voorstel. Je huidige sets veranderen hierdoor niet.</p></section>`
 }
 function contextPick(b,k,key){
  const d=owner(),c=d.context??={};
  if(c[k]===key)delete c[k];else c[k]=key;
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&!!c[k])));
  if(mixedAttached35)mixedPersist35();else save()
 }
 function remember(el){if(el.isConnected&&owner())owner().openContext121=el.open}
 function help(el){let p=$('help121');p.hidden=!p.hidden;el.setAttribute('aria-expanded',String(!p.hidden))}
 function top(){scroll(v.querySelector?.('.work125')||v,true)}
 function bottom(){scroll(v.querySelector?.('#actions121')||v)}
 function status(x){
  const index=x.omitted||x.native.status==='skip'?3:!mixedRemaining35(x)?2:mixedCompleted35(x)?1:0;
  let label=['Open','Deels afgerond','Afgerond','Overgeslagen'][index];
  return `<span class="dot121" aria-label="${label}">${['○','◐','✓','–'][index]}</span> ${esc(x.plan.name)}`
 }
 function overview(){
  let d=mixed35;
  return `<section class="summary121"><h2>Slimme training</h2><p>${d.items.filter(x=>mixedCompleted35(x)&&!mixedRemaining35(x)&&!x.omitted).length} van ${d.items.length} afgerond</p>
  ${d.items.map((x,i)=>`<div class="grow312"><button class="full alt state121" data-state="${x.omitted||x.native.status==='skip'?'skip':!mixedRemaining35(x)?'done':mixedCompleted35(x)?'part':'open'}" onclick="mixedJump35(${i})">${status(x)}</button>${Guide312.button(x.plan.exerciseId,true)}</div>`).join('')}
  <div class="actions121"><button class="full alt" id="overviewPause121" onclick="Timing380.pause()">Pauzeren</button>
  <button class="full alt" onclick="mixedAdjust35('short')">Inkorten</button><button class="full alt" onclick="mixedAdjust35('long')">Verlengen</button><button class="full alt" onclick="mixedAdjust35('easy')">Intensiteit verlagen</button>${d.items.some(x=>mixedRemaining35(x))?'<details class="more125"><summary>Meer acties</summary><button class="full alt" onclick="mixedFinish35()">Training afronden · voortijdig</button></details>':'<button class="full" onclick="mixedFinish35()">Training afronden</button>'}</div></section>`
 }
 function next(){
   let a=mixed35.items,n=mixed35.index;
   for(let j=1;j<a.length;j++){let i=(n+j)%a.length;if(mixedRemaining35(a[i]))return i}
   return -1
 }
 function actions(){return Daily125.onward('smart')}
 function nav(){
  return `<button class="alt" onclick="mixedOverview35()">Overzicht</button>`
 }
 function pauseHome(){if(!Timing380.paused)Timing380.pause();show(0)}
 return {pauseHome,manual,pickMob,pickCardio,settings,cycle,select,focus,avoid,card,describe,at,scroll,picker,search,tree,choose,destination,
   back:()=>pick.back(),position:n=>pick.pos=n,group:g=>{pick.group=g;search(pick.q)},muscle:i=>{pick.muscle=muscles[i]||'';search(pick.q)},
   canWarm,warm,setName,effort,effortPick,context,contextPick,remember,help,top,bottom,status,overview,actions,nav,next}
})();

// Daily session navigation. Work on native drafts, never duplicate the mixed adapter.
const Daily125=(()=>{
 const localKey='rg-activities125';
 function saveLocal(){
   if(mixedAttached35)return;
   try{
    const mob=MD?.items.length&&!MD.editId?MD:null,cardio=CD?.items.length&&!CD.editId?CD:null;
    if(mob||cardio)disk36.setItem(localKey,JSON.stringify({mob,cardio,place:mobPlace345}));
    else disk36.removeItem(localKey);
   }catch{const el=$('localnotice35');if(el){el.hidden=false;el.textContent='Kon deze sessie niet lokaal bewaren. Controleer je opslagruimte.'}}
 }
 function restore(){
   try{
    const x=JSON.parse(disk36.getItem(localKey)||'null');
    if(!x)return;
    const valid=d=>Array.isArray(d?.items)&&Number.isInteger(d.index)&&d.items[d.index]&&!d.editId;
    if(valid(x.mob)&&x.mob.items.every(y=>Array.isArray(y.sets)&&mobilityCatalog.some(e=>e.id===y.id))){
      MD=x.mob;mobPlace345=x.place||'home'
    }
    if(valid(x.cardio)&&x.cardio.items.every(y=>y.name&&CC[y.name]))CD=x.cardio
   }catch{console.warn('Lokaal concept niet leesbaar.')}
 }
 function hero(icon){
   const sessions=[['strength',S.draft],['cardio',CD],['mob',MD],['smart',mixed35]]
    .filter(([,d])=>d?.items?.length)
    .sort(([,a],[,b])=>Number(!!a.time380?.live?.paused)-Number(!!b.time380?.live?.paused)||(b.time380?.live?.stamp||0)-(a.time380?.live?.stamp||0));
   if(!sessions.length)return '';
   return sessions.map(([k,d],i)=>{
     const x=d.items[d.index],name=x?.plan?.name||x?.name||mobilityCatalog.find(e=>e.id===x?.id)?.name;
     const title=d.editId?'bewerking':k==='smart'?'slimme training':k==='cardio'?'cardio':k==='mob'?d.mode==='test'?'meting':'mobiliteit':({Gym:'gymtraining',Thuis:'thuistraining',Buiten:'buitentraining'})[d.type]||'training';
     const btn='<button class="full '+(i?'alt':'')+'" onclick="Daily125.resume(\''+k+'\')">Hervat '+title+' '+icon(6)+'</button>';
     return i?btn:'<section class="today372"><div class="tag">'+(d.time380?.live?.paused?'Gepauzeerd':'Open training')+'</div><h2>'+esc(name||title)+'</h2><p>'+(k==='mob'&&d.mode==='test'?'Meting ':'Oefening ')+(d.index+1)+' van '+d.items.length+'</p>'+btn+'</section>'
   }).join('')+'<button class="full alt" onclick="show(1)">Nieuwe training kiezen</button>'
 }
 function resume(k){
   if(k==='smart'&&!mixedAttached35&&(S.draft||MD||CD))return alert('Rond eerst de handmatige training af.');
   if(k==='smart')mixedRender35();else if(k==='mob')mobility();else if(k==='cardio')cardio();else session();
   if(!draft(k)?.editId&&draft(k)?.mode!=='test'&&Timing380.paused&&!(k==='smart'&&!mixedAttached35))Timing380.pause();
   Flow.top()
 }
 function open(x,k){
   if(k==='smart')return mixedRemaining35(x)>0;
   if(k==='cardio')return !['done','skip'].includes(x.status);
   if(k==='mob')return x.status!=='skip'&&x.sets.some(s=>!s.done);
   return !x.skip&&normalize(x).setData.some(s=>!s.done||!validSet(s,x))
 }
 function draft(k){return k==='smart'?mixed35:k==='cardio'?CD:k==='mob'?MD:S.draft}
 function next(k){
   const d=draft(k);
   for(let j=1;j<d.items.length;j++){
    const i=(d.index+j)%d.items.length;
    if(open(d.items[i],k))return i
   }
   return -1
 }
 function go(k){
   const i=next(k);if(i<0)return;
   if(k==='smart')mixedJump35(i);
   else if(k==='strength')jump(i);
   else {draft(k).index=i;k==='mob'?mobRender():cRender();Flow.top()}
 }
 function finishText(d,k){return d.editId?'Wijzigingen opslaan':k==='mob'&&d.mode==='test'?'Meting afronden':'Training afronden'}
 function onward(k){
   const d=draft(k),n=next(k),current=d.items[d.index],active=open(current,k);
   const finish=({smart:'mixedFinish35()',strength:'finish()',mob:'mobFinish()',cardio:'cFinish()'})[k];
   const button=(act,txt,alt=false)=>'<button class="full '+(alt?'alt':'')+'" onclick="'+act+'">'+txt+'</button>';
   const extras=k==='smart'&&mixedCurrent35().native.setData?button('addSet(false)','+ Werkset',true)+removeButtons(item()):'';
   const more=k==='smart'?extras+(active?button('mixedPick35()','Alternatief kiezen',true)+button('mixedSkip35()','Resterend onderdeel overslaan',true):'')+button('mixedOverview35()','Terug naar overzicht',true):'';
   const currentSets=k==='strength'?current.setData:k==='smart'?current.native.setData:null;
   const pending=active&&currentSets&&!Theme372.all&&currentSets.some((x,i)=>x.done&&Theme372.visible(i))?currentSets.findIndex(x=>!x.done):-1;
   const primary=pending>=0?button('Theme372.focus('+pending+');Flow.top()','Naar '+Flow.setName(item(),pending).toLowerCase()):active?'':n>=0?button("Daily125.go('"+k+"')",'Volgende oefening'):button(finish,finishText(d,k));
   const later=active&&n>=0?button("Daily125.go('"+k+"')",'Verder zonder afvinken',true):'';
   const stop=active||n>=0?button(finish,finishText(d,k)+(d.editId?'':' · voortijdig'),true):'';
   return '<div class="onward125" id="actions121">'+primary+
    (k==='smart'||k==='strength'?'<details class="more125"><summary>Meer acties</summary>'+later+more+(k==='strength'?manualActions(d):'')+Flow.context()+stop+'</details>':(later||stop?'<details class="more125"><summary>Meer acties</summary>'+later+stop+'</details>':''))+'</div>'
 }
 function refresh(k){
   const node=v.querySelector?.('#actions121');
   if(node)node.outerHTML=onward(mixedAttached35?'smart':k)
 }
 function manualActions(d){
   const e=item();
   return '<button class="full alt" onclick="addSet(false)">+ Werkset</button>'+removeButtons(e)+
    '<button class="full alt" onclick="Daily125.skip()">'+(e.skip?'Oefening hervatten':'Resterende sets overslaan')+'</button>'+
    '<button class="full alt" onclick="chooseExercise(false)">+ Oefening toevoegen</button>'+
    '<div class="grid"><button class="alt" onclick="chooseExercise(true)">Vervangen</button><button class="alt" onclick="alternatives(\'strength\')">Alternatieven</button>'+
    '<button class="alt" onclick="reorder(-1)" '+(d.index===0?'disabled':'')+'>↑ Omhoog</button><button class="alt" onclick="reorder(1)" '+(d.index===d.items.length-1?'disabled':'')+'>↓ Omlaag</button></div>'+
    '<button class="full alt" onclick="removeExercise()" '+(d.items.length===1?'disabled':'')+'>Oefening verwijderen</button>'+
    (d.editId?'':'<button class="full alt" onclick="Flow.pauseHome()">Pauzeren en naar Home</button>')
 }
 function removeButtons(e){
   return '<details><summary>Set verwijderen</summary>'+e.setData.map((x,i)=>'<button class="full alt" onclick="Daily125.remove('+i+')">'+Flow.setName(e,i)+' verwijderen</button>').join('')+'</details>'
 }
 function remove(i){if(!item().setData[i].done||confirm('Ook de ingevulde prestatie van deze set verwijderen?'))removeSet(i)}
 function skip(){
   const e=item();e.skip=!e.skip;save();session();Flow.top()
 }
 function earlier(e,i){
   if(!e.setData[i]||e.setData[i].warm||e.setData[i].done)return;
   return e.setData.slice(0,i).reverse().find(x=>x.done&&!x.warm&&validSet(x,e))
 }
 function copy(i){
   const e=item(),prev=earlier(e,i),x=e.setData[i];if(!prev)return;
   for(const k of ['reps',...(e.type==='weight'?['weight']:[]),...(e.registration?.endsWith('-side')?['right']:[])])x[k]=prev[k];
   save();session();
   const b=v.querySelector?.('#take125_'+i);
   if(b){b.textContent='✓ Waarden overgenomen';b.focus({preventScroll:true})}
 }
 function number(x){return String(x??'').replace('.',',')}
 function previous(e,p,i){
   if(!p||p.level!==e.level||p.type!==e.type||p.registration&&p.registration!==e.registration)return '';
   const a=(p.setData||p.reps?.map(reps=>({reps,weight:p.weight}))||[]).filter(s=>!s.warm&&s.done!==false);
   const j=e.setData.slice(0,i).filter(x=>!x.warm).length;
   const s=a[j];if(!s||e.setData[i].warm)return '';
   return (e.type==='weight'&&s.weight!=null?number(s.weight)+' kg × ':'')+
    (s.right!=null?'L '+s.reps+' / R '+s.right:s.reps)+(e.registration==='distance'?' m':e.type==='static'?' sec':'')
 }
 function effortLabel(x){
   return x.effortSource==='chosen'?'Zelf gekozen':x.effortSource==='default'?'Standaard · niet beoordeeld':'Eerder opgeslagen'
 }
 const advice125=new WeakMap();
 function strength(d,e,p){
   const mix=mixedAttached35,trial=e.proof37||e.state37==='try',hasPain=e.setData.some(x=>x.effort==='pain');
   const sets=Theme372.sets(e),idx=Theme372.all?e.setData.findIndex(s=>!s.done):e.setData.findIndex((s,i)=>Theme372.visible(i));
   const old=previous(e,p,Math.max(0,idx));
   const short=trial?'Proef '+(e.count37||0)+'/2 geslaagd · 2 sets op instapniveau'+(!p?' · nog geen trainingshistorie':''):
    'Doel · '+e.setData.filter(x=>!x.warm).length+' × '+(e.target??(e.min+'–'+e.max))+' '+(e.registration==='distance'?'m':e.type==='static'?'sec':'herh.')+(e.registration?.endsWith('-side')?' per zijde':'');
   const warning=hasPain||e.blocked||/pijn gemeld/i.test(e.note||'');
   const sessionOwner=mix?mixed35:d;
   let note=String(e.note||'').replace(/Volg de ingestelde oefening\.?|Nog geen vergelijkbare prestaties: rustig uitgangsniveau bepalen\.|\(0 vergelijkbare trainingen\)/gi,'').trim();
   const shared=note.match(/Lichtere periode van \d+ dagen\.|Hersteladvies: één werkset minder; overweeg een lichte week\./i)?.[0];
   if(shared){
    if(!advice125.has(sessionOwner))advice125.set(sessionOwner,e);
    note=note.replace(shared,'').trim()
   }
   const showShared=shared&&advice125.get(sessionOwner)===e;
   if(trial)note=note.split(/(?<=\.)\s+/).filter(x=>/belast|herstel|stagnatie|inspanning|belasting|gewicht/i.test(x)).join(' ');
   const hint=String(e.hint||'').replace(/^(?:Gecontroleerde uitvoering; stop bij pijn|Volg de ingestelde oefening)\.?$/i,'').trim();
   const setTag=e.skip?'':Theme372.all?' · Alle sets':' · '+Flow.setName(e,Math.max(0,idx));
   const title='<div class="head125"><div><div class="tag">'+(mix?'Oefening '+(mixed35.index+1)+' van '+mixed35.items.length:'Oefening '+(d.index+1)+' van '+d.items.length)+setTag+'</div><h2>'+esc(e.name)+'</h2></div>'+Guide312.button(e,true)+(mix?'<button class="alt" onclick="mixedOverview35()">Overzicht</button>':'')+'</div>';
   const cards=e.setData.map((x,i)=>{
     const side=e.registration?.endsWith('-side'),prev=earlier(e,i);
     const field=(key,label,val,step,max)=>'<div class="field125"><label>'+esc(label)+'</label>'+stepper(i,key,val,step,max)+'</div>';
     return '<div '+(Theme372.visible(i)?'':'hidden')+' class="setcard set125 '+(x.done?'done':'')+'">'+
      '<div class="row"><strong>'+Flow.setName(e,i)+'</strong>'+(prev?'<button class="alt take125" id="take125_'+i+'" onclick="Daily125.copy('+i+')">Vorige set overnemen</button>':'')+'</div>'+
      (e.type==='weight'?field('weight',weightLabel(e),x.weight,e.step||2.5,2000):'')+
      field('reps',side?'Links · herh.':repLabel(e),x.reps,1,600)+(side?field('right','Rechts · herh.',x.right??'',1,600):'')+
      Flow.effort(x,i)+'<div class="row"><button class="full" onclick="toggleDone('+i+')">'+(x.done?'✓ Afgerond · wijzigen':'Set afronden')+'</button></div></div>'
   }).join('');
   const complete=e.setData.every(s=>s.done&&validSet(s,e));
   const overview=mix?'':'<details class="overview125"><summary>Trainingsoverzicht</summary><div class="overview-list">'+d.items.map((x,i)=>'<button class="alt overview-item '+(i===d.index?'selected':'')+'" aria-pressed="'+(i===d.index)+'" onclick="jump('+i+')"><span>'+(i+1)+'. '+esc(x.name)+'</span><small>'+exerciseStatus(x)+'</small></button>').join('')+'</div></details>';
   const actions=onward(mix?'smart':'strength');
   return '<section class="work125">'+title+
    '<div class="line125">'+esc(short)+'</div>'+
    (old?'<div class="prior372">Vorige keer · '+esc(old)+'</div>':!trial&&!p?'<div class="prior372">Nog geen trainingshistorie</div>':'')+
    (showShared?'<p class="specific125">'+esc(shared)+'</p>':'')+
    '<div id="pain125" role="alert" class="warn" '+(warning?'':'hidden')+'>Pijn gemeld · stop de oefening en beoordeel de oorzaak.</div>'+
    (e.skip?'<p>Overgeslagen · afgeronde sets blijven bewaard.</p><button class="full alt" onclick="Daily125.skip()">Oefening hervatten</button>':
    sets+(Flow.canWarm(e)?'<button class="alt" id="warm121" onclick="Flow.warm()">+ Warming-up toevoegen</button>':'')+
    (complete?'<p class="success125">✓ Alle sets afgerond</p>':'')+cards)+
    actions+
    (note||hint?'<details class="tips372"><summary>Uitvoering en advies</summary>'+(note?'<p>'+esc(note)+'</p>':'')+(hint?'<p>'+esc(hint)+'</p>':'')+'</details>':'')+overview+'</section>'
 }
 function focusMob(a,i){
   let j=a.sets.findIndex((s,k)=>k>i&&!s.done);
   if(j<0)j=a.sets.findIndex(s=>!s.done);
   if(j<0)Flow.bottom();else Flow.scroll(v.querySelectorAll('.setcard')[j])
 }
 return {focusMob,hero,resume,saveLocal,restore,next,go,onward,refresh,skip,copy,remove,strength,removeButtons,effortLabel}
})();

// Read-only projection. Keep historical identifiers, mixed sessions and sync payloads intact.
const Log125=(()=>{
 const present=x=>x!=null&&String(x).trim()!==''&&Number.isFinite(+x);
 const number=x=>Number(x).toLocaleString('nl-NL',{maximumFractionDigits:2});
 const cm=x=>Number(x).toLocaleString('nl-NL',{minimumFractionDigits:1,maximumFractionDigits:2})+' cm';
 const measurement=(e,h)=>e.mobMode==='test'||(e.mobMode!=='train'&&(e.mobSets||e.type==='mobility')&&
   (/^t[034689]$/.test(e.id)||/meting|measurement/i.test(h?.type||e.purpose||'')||e.mobInfo374?.kind==='cm'||/\bmeting\b/i.test(e.name||'')));
 const normal=(e,h)=>measurement(e,h)?{...e,mobMode:'test'}:e;
 const testCount=a=>a.reduce((n,e)=>n+(measurement(e)?(e.mobSets||[]).filter(s=>s.done!==false&&s.feeling!=='pain'&&[...s.values||[],...s.quality||[]].some(present)).length:0),0);
 const work=records=>records.flatMap(h=>(h.entries||[]).filter(e=>!measurement(e,h)));
 function time(records){
  const entries=work(records),cardio=entries.filter(e=>e.type==='cardio');
  const app=records.map(h=>h.time380?.activeMs??h.smartLearning?.sessionMs).find(Number.isFinite);
  const minutes=cardio.reduce((n,e)=>n+(+e.minutes>0?+e.minutes:0),0);
  const only=cardio.length>0&&cardio.length===entries.length;
  // A mixed session has one clock. Cardio is a component, never an addition.
  const duration=!entries.length?undefined:only&&minutes?minutes*60000:app;
  return {app,minutes,only,duration}
 }
 function clock(ms){
  if(!Number.isFinite(ms))return '—';
  const s=Math.round(ms/1000);
  return [s>=3600?Math.floor(s/3600)+' u':'',s>=60?Math.floor(s/60)%60+' min':'',s%60||s===0?s%60+' sec':''].filter(Boolean).join(' ')
 }
 function side(e,s){
   return e.registration?.endsWith('-side')||s.right!=null?'L'+(present(s.reps)?number(s.reps):'—')+'/R'+(present(s.right)?number(s.right):'—'):null
 }
 function read(e,s){
   const meta=e.mobInfo374||mobilityCatalog.find(t=>t.id===e.id)||e;
   const opts=meta.qualityOptions||mobQuality[meta.q]||[],dist=meta.kind==='cm';
   const vals=(dist?s?.values:s?.quality)||[];
   return {dist,opts,vals,both:!!meta.bilateral||vals.length===2,kind:meta.kind}
 }
 function result(e,s=e.mobSets?.[0],prev){
   if(!s)return e.note||'Geen meetwaarde';
   if(s.feeling==='pain')return 'Pijn gemeld · geen geldige meting';
   const {dist,opts,vals,both,kind}=read(e,s);
   const p=prev&&read(prev,prev.mobSets?.[0]);
   const same=p&&kind===p.kind&&both===p.both&&JSON.stringify(opts)===JSON.stringify(p.opts)&&prev.mobSets?.[0]?.feeling!=='pain';
   const value=x=>present(x)?dist?cm(x):opts[+x]||'—':'—';
   const out=[],diff=[];
   for(let j=0;j<(both?2:1);j++){
     const suffix=both?j?' rechts':' links':'',x=vals[j],y=p?.vals?.[j];
     out.push(value(x)+suffix);
     if(same&&present(x)&&present(y)){
      const d=+x- +y;
      diff.push((d===0?'gelijk':dist?(d>0?'+':'')+cm(d):value(y)+' → '+value(x))+suffix)
     }
   }
   if(both&&!dist&&present(vals[0])&&present(vals[1]))out.push(+vals[0]===+vals[1]?'Beide zijden gelijk':'Verschillende posities');
   if(both&&dist&&present(vals[0])&&present(vals[1]))out.push(cm(Math.abs(vals[0]-vals[1]))+' verschil');
   if(diff.length)out.push('Vorige meting → nu · '+diff.join(' · '));
   return out.join(' · ')
 }
 function home(){
  const records=sessions35(),train=records.filter(g=>work(g).length),tests=records.reduce((n,g)=>n+testCount(g.flatMap(h=>(h.entries||[]).map(e=>normal(e,h)))),0);
  return {last:train[0]?.[0],tests,count:train.length}
 }
 function gymCounts(list){
   const counts=[0,0,0,0,0];for(const e of list)counts[status345(e)[0]]++;
   const short='<small class="ready125">'+counts[0]+' goed inzetbaar · '+counts[3]+' nog onbekend</small>';
   const detail='<details class="spread125"><summary>Volledige verdeling</summary>'+counts.map((n,i)=>'<div>'+statusNames345[i]+' · '+n+'</div>').join('')+'</details>';
   return {short,detail}
 }
 return {present,number,cm,measurement,normal,testCount,work,time,clock,side,result,home,gymCounts}
})();
