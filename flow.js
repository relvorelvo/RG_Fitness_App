/* Training and proposal components, 3.12.1. All ids remain native library ids. */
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
    const bar=$('timer'),height=bar&&!bar.hidden?bar.getBoundingClientRect().height:0;
    window.scrollBy({top:el.getBoundingClientRect().top-height-12,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   })
 }
 function at(i){scroll($('proposal121_'+i))}
 function card(i,n){
  const lock=`<button class="alt" onclick="smartLock35(${n})" aria-pressed="${!!i.locked}">${i.locked?'✓ Vastgezet':'Vastzetten'}</button>`;
  const alt=`<button class="alt" onclick="smartPick35(${n},true)">Alternatieven</button>`;
  return `<div class="setcard proposal121" id="proposal121_${n}"><div class="title121"><h3>${n+1}. ${esc(i.name)}</h3>${lock}</div>
  ${i.locked?'<details><summary>Opties en alternatieven</summary>':''}
  ${Guide312.button(i.exerciseId)}<p>${esc(i.form)} · ca. ${i.estimatedMinutes} min</p><label>${i.form==='Cardio'?'Minuten':'Sets'}<input type="number" min="1" max="${i.form==='Cardio'?240:20}" value="${i.form==='Cardio'?i.minutes:i.sets}" onchange="smartEdit35(${n},this.value)"></label>
  ${i.repeat310?`<p>${esc(Journal310.preview(i))}</p>`:i.target!=null?`<p>Doel per set · ${esc(i.target)} ${i.weight!=null?' · '+esc(i.weight)+' kg':''}</p>`:''}
  <details><summary>Waarom geselecteerd?</summary>${(i.reasons||[]).map(r=>`<p>${esc(r)}</p>`).join('')}${i.recovery===2?'<p class="warn">Minder aanbevolen wegens recente belasting.</p>':''}</details>
  <div class="smart-actions">${alt}<button class="alt" onclick="smartPick35(${n},false)">Vervangen</button><button class="alt" onclick="smartRemove35(${n})">Verwijderen</button><button class="alt" ${n===0?'disabled':''} onclick="smartMove35(${n},-1)">↑ Omhoog</button><button class="alt" ${n===smartProposal35.items.length-1?'disabled':''} onclick="smartMove35(${n},1)">↓ Omlaag</button></div>${i.locked?'</details>':''}</div>`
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
  v.innerHTML=`<section class="picker121"><button class="alt" onclick="Flow.back()">← Terug</button><h2>${esc(p.title)}</h2>${p.items?position(p.items,p.pos):''}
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
  if(!q.trim()&&p.group==='Cardio'){
   out+=`<label>Cardioactiviteit<select onchange="Flow.choose(+this.value)"><option value="-1">Kies een activiteit</option>${a.map(e=>`<option value="${p.rows.indexOf(e)}">${esc(e.name)}</option>`).join('')}</select></label>`
  }else if(!p.found.length)out+='<p>Geen passende oefeningen gevonden.</p>';
  else if(a.length)out+=Adaptive310.batch(()=>a.map(e=>`<div class="grow312"><button class="full alt" onclick="Flow.choose(${p.rows.indexOf(e)})"><span>${esc(e.name)}${esc(Skills37.label(e))}<small>${esc(status345(e)[1])}</small></span></button>${Guide312.button(e,true)}</div>`).join(''));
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
   },cRender,replace?null:CD.items)
 }
 function effort(x,i){
  return '<label>Inspanning</label><div class="seg121 effort121">'+efforts.map(([k,t])=>btn(t,`Flow.effortPick(this,${i},'${k}')`,x.effort===k)).join('')+'</div>'
 }
 function effortPick(b,i,key){
  setField(i,'effort',key);
  b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 }
 function canWarm(e){
   return !e.setData.some(x=>x.warm)&&!e.setData[0]?.done&&Theme372.visible(0)&&!Theme372.all
 }
 function warm(){
   const e=item();if(!canWarm(e))return;
   const a=e.setData[0],x={...a,warm:true,done:false,effort:'normal'};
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
 function top(){scroll(v.querySelector?.('.setlist372')||v)}
 function bottom(){scroll($('context121')||$('actions121'))}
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
  <button class="full alt" onclick="mixedAdjust35('short')">Inkorten</button><button class="full alt" onclick="mixedAdjust35('long')">Verlengen</button><button class="full alt" onclick="mixedAdjust35('easy')">Intensiteit verlagen</button><button class="full" onclick="mixedFinish35()">Training afronden</button></div></section>`
 }
 function next(){
   let a=mixed35.items,n=mixed35.index;
   for(let j=1;j<a.length;j++){let i=(n+j)%a.length;if(mixedRemaining35(a[i]))return i}
   return -1
 }
 function actions(){
   let open=mixedRemaining35(mixedCurrent35());
   return `<section class="actions121" id="actions121">
   ${open?'<button class="full alt" onclick="mixedPick35()">Alternatief kiezen</button><button class="full alt" onclick="mixedSkip35()">Resterend onderdeel overslaan</button>':''}
   <button class="full" onclick="mixedNext35()">${next()<0?'Terug naar overzicht':'Volgende oefening'}</button>
   <button class="full alt" onclick="mixedFinish35()">Training afronden</button></section>`
 }
 function nav(){
  return `<div class="title121"><b>Oefening ${mixed35.index+1} van ${mixed35.items.length}</b><button class="alt" onclick="mixedOverview35()">Overzicht</button></div>`
 }
 function pauseHome(){if(!Timing380.paused)Timing380.pause();show(0)}
 return {pauseHome,manual,pickMob,pickCardio,settings,cycle,select,focus,avoid,card,at,scroll,picker,search,tree,choose,destination,
   back:()=>pick.back(),position:n=>pick.pos=n,group:g=>{pick.group=g;search(pick.q)},muscle:i=>{pick.muscle=muscles[i]||'';search(pick.q)},
   canWarm,warm,setName,effort,effortPick,context,contextPick,remember,help,top,bottom,status,overview,actions,nav,next}
})();
