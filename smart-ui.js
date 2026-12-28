/* Smart Training proposal editor and learning controls. */
let smartOptions35=null,smartProposal35=null,smartPicker35=[];
const smartForms35=['Kracht','Calisthenics','Cardio','Mobiliteit'];
const smartFocus35=['Automatisch','Full body','Bovenlichaam','Onderlichaam','Push','Pull','Borst','Rug','Schouders','Armen','Core','Centrale buikspieren','Schuine buikspieren','Skills','Conditie','Herstel'];
function smartDefaults35(){return {location:'gym',minutes:45,energy:'normal',focus:'Automatisch',intensity:'auto',allowed:[...smartForms35],required:[],avoid:[],seed:0,...S.planner?.options,avoid:[...new Set((S.planner?.options?.avoid||[]).flatMap(m=>m==='Core'?['Centrale buikspieren','Schuine buikspieren']:[m]))],energy:'normal'}}
function smartOpen35(){smartOptions35=smartDefaults35();smartProposal35=null;smartSettings35()}
function smartSettings35(){let p=smartOptions35;const select=(key,values)=>`<select id="smart_${key}">${values.map(([k,n])=>`<option value="${esc(k)}" ${p[key]===k?'selected':''}>${esc(n)}</option>`).join('')}</select>`;v.innerHTML=`<section class="smart35"><h2>Slimme training</h2><p class="muted">Je keuzes en gemeten trainingstijd tellen mee na afronding. Bekijk of wis wat de planner leert via Meer → Slimme training.</p><form onsubmit="smartGenerate35(event)"><label>Locatie${select('location',[['home','Thuis'],['gym','Gym'],['out','Buiten']])}</label><label>Beschikbare minuten<input id="smart_minutes" type="number" min="5" max="120" required value="${+p.minutes}"></label><label>Energie${select('energy',[['low','Laag'],['normal','Normaal'],['high','Hoog']])}</label><h3>Trainingsvormen</h3>${smartForms35.map((f,i)=>`<label>${esc(f)}<select id="smart_form${i}"><option value="off" ${!p.allowed.includes(f)?'selected':''}>Niet opnemen</option><option value="allow" ${p.allowed.includes(f)&&!p.required.includes(f)?'selected':''}>Toegestaan</option><option value="require" ${p.required.includes(f)?'selected':''}>Verplicht</option></select></label>`).join('')}<label>Focus${select('focus',smartFocus35.map(f=>[f,f]))}</label><details><summary>Aanvullende voorkeuren</summary><label>Intensiteit${select('intensity',[['auto','Automatisch'],['low','Rustig'],['normal','Normaal'],['high','Uitdagend']])}</label><p>Vandaag niet belasten</p><div class="smart-muscles">${muscles.map((m,i)=>`<label><input type="checkbox" id="smart_avoid${i}" ${p.avoid.includes(m)?'checked':''}> ${esc(m)}</label>`).join('')}</div></details><p id="smart_error" class="warn" role="alert"></p><button class="full" type="submit">Genereer training</button>${p.appointment371?'':'<button class="full alt" type="submit" value="schedule39">Inplannen op datum</button>'}<button type="button" class="full alt" onclick="show(0)">Terug</button></form></section>`}
function smartGenerate35(ev){ev.preventDefault();let p={...smartOptions35};for(let k of ['location','energy','focus','intensity'])p[k]=$('smart_'+k).value;p.minutes=+$('smart_minutes').value;p.allowed=smartForms35.filter((f,i)=>$('smart_form'+i).value!=='off');p.required=smartForms35.filter((f,i)=>$('smart_form'+i).value==='require');p.avoid=muscles.filter((m,i)=>$('smart_avoid'+i).checked);if(!p.allowed.length||!Number.isInteger(p.minutes)||p.minutes<5||p.minutes>120){$('smart_error').textContent='Kies minstens één trainingsvorm en 5–120 minuten.';return}if(ev.submitter?.value==='schedule39')return Schedule39.fromSmart(p);try{smartProposal35=smartPlan35({...p,fromMap37:true});
const {energy,seed,coach311,...remember}=p,previous=S.planner;
if(!p.coach311)S.planner=typeof RGSync35==='undefined'?{...previous,options:remember}:RGSync35.remember(previous,remember,smartOptions35);
if(save()===false){S.planner=previous;$('smart_error').textContent='Instellingen niet opgeslagen.';return}
smartOptions35=p;smartRender35()}catch(e){$('smart_error').textContent='Voorstel niet beschikbaar: '+e.message}}
function smartRecalc35(){const p=smartProposal35,lib=libRows(),times=smartLearning35(smartOptions35.location,lib).timings;p.warmupMinutes=p.items.some(i=>['Kracht','Calisthenics'].includes(i.form))?Math.min(5,Math.floor(smartOptions35.minutes*.15)):0;for(let i of p.items){let e=lib.find(e=>e.id===i.exerciseId);i.estimatedMinutes=SmartPlanner.estimate(i,e,times)}p.estimatedMinutes=p.warmupMinutes+p.items.reduce((s,i)=>s+i.estimatedMinutes,0);p.unfulfilled=smartOptions35.required.filter(f=>!p.items.some(i=>i.form===f));p.warnings=p.warnings.filter(w=>!/^Voorstel overschrijdt|^Vastgezette oefeningen|^Verplichte trainingsvorm|^Hoge recente belasting|^Geen passende oefeningen|^Geen oefeningen geselecteerd/.test(w));if(p.estimatedMinutes>smartOptions35.minutes)p.warnings.push('Voorstel overschrijdt beschikbare tijd.');if(p.items.some(i=>i.recovery===2))p.warnings.push('Hoge recente belasting: beoordeel herstel.');if(!p.items.length)p.warnings.push('Geen oefeningen geselecteerd.');for(let f of p.unfulfilled)p.warnings.push('Verplichte trainingsvorm ontbreekt: '+f);p.warnings=[...new Set(p.warnings)];return p}
function smartRender35(){smartProposal35.original36??=smartProposal35.items.map(i=>[i.exerciseId,i.sets,i.minutes,i.estimatedMinutes]);let p=smartRecalc35();let load={};for(let i of p.items)for(let [m,w] of Object.entries(i.map||{}))load[m]=(load[m]||0)+w*i.sets;v.innerHTML=`<section class="smart35"><h2>Jouw trainingsvoorstel</h2>${smartOptions35.coach311?`<p>Coach · ${esc(smartOptions35.coach311.title)}</p><button class="alt" onclick="Coach311.open()">Terug naar coach</button>`:''}${typeof Schedule39==='undefined'?'':Schedule39.notice(smartOptions35)}<p><b>${p.estimatedMinutes} / ${smartOptions35.minutes} min</b> · ${p.items.length} oefeningen · warming-up ${p.warmupMinutes} min</p>${p.warnings.map(w=>`<p class="warn" role="status">${esc(w)}</p>`).join('')}<button class="full alt" onclick="D36.planned()">Bekijk spierkaart</button><details><summary>Geplande spierbelasting</summary><p class="muted">Gewogen geplande sets, geen herstelmeting.</p>${Object.entries(load).sort((a,b)=>b[1]-a[1]).map(([m,w])=>`<p>${esc(m)}: ${Math.round(w*10)/10}</p>`).join('')||'<p>Geen spierbelasting geregistreerd.</p>'}</details>${p.items.map((i,n)=>`<div class="setcard"><h3>${esc(i.name)}</h3>${Guide312.button(i.exerciseId)}<p>${esc(i.form)} · ca. ${i.estimatedMinutes} min</p><label>${i.form==='Cardio'?'Minuten':'Sets'}<input type="number" min="1" max="${i.form==='Cardio'?120:20}" value="${i.form==='Cardio'?i.minutes:i.sets}" onchange="smartEdit35(${n},this.value)"></label>${i.repeat310?`<p>${esc(Journal310.preview(i))}</p>`:i.target!=null?`<p>Doel per set: ${esc(String(i.target))}${i.weight!=null?' · '+esc(String(i.weight))+' kg':''}</p>`:''}<details><summary>Waarom geselecteerd?</summary>${(i.reasons||[]).map(r=>`<p>${esc(r)}</p>`).join('')}${i.recovery===2?'<p class="warn">Minder aanbevolen wegens recente belasting.</p>':''}</details><div class="smart-actions"><button class="alt" onclick="smartLock35(${n})" aria-pressed="${!!i.locked}">${i.locked?'Vastgezet':'Vastzetten'}</button><button class="alt" onclick="smartPick35(${n},true)">Alternatieven</button><button class="alt" onclick="smartPick35(${n},false)">Vervangen</button><button class="alt" onclick="smartRemove35(${n})">Verwijderen</button><button class="alt" ${n===0?'disabled':''} onclick="smartMove35(${n},-1)">↑ Omhoog</button><button class="alt" ${n===p.items.length-1?'disabled':''} onclick="smartMove35(${n},1)">↓ Omlaag</button></div></div>`).join('')}<button class="full alt" onclick="smartPick35(-1,false)">+ Oefening toevoegen</button><button class="full alt" onclick="smartRegenerate35()">Opnieuw genereren (vastgezette behouden)</button><button class="full alt" onclick="smartSettings35()">Voorkeuren wijzigen</button><button class="full alt" onclick="show(0)">Terug naar start</button><button class="full" onclick="mixedStart35()" ${p.items.length?'':'disabled'}>Start slimme training</button></section>`}
function smartEdit35(n,val){let i=smartProposal35.items[n],x=Number(val);if(Number.isInteger(x)&&x>=1&&x<=(i.form==='Cardio'?120:20)){i[i.form==='Cardio'?'minutes':'sets']=x;i.edited=true}smartRender35()}
function smartLock35(n){let i=smartProposal35.items[n];i.locked=!i.locked;smartRender35()}
function smartRemove35(n){const [old]=smartProposal35.items.splice(n,1);
const id=old.choice?old.choice.from:old.exerciseId;
if(id)(smartProposal35.removed??=[]).push(id);
smartRender35()}
function smartMove35(n,d){let a=smartProposal35.items,j=n+d;if(j>=0&&j<a.length){a[n].moved=true;[a[n],a[j]]=[a[j],a[n]];}smartRender35()}
function smartRegenerate35(){
  const fixed=smartProposal35.items.filter(i=>i.locked),removed=smartProposal35.removed||[];
  smartOptions35.seed=(smartOptions35.seed||0)+1;
  smartProposal35=smartPlan35({...smartOptions35,fixed});
  smartProposal35.removed=removed;
  smartRender35();
}
function smartPick35(n,alts){let lib=libRows(),old=lib.find(e=>e.id===smartProposal35.items[n]?.exerciseId);smartPicker35=lib.filter(e=>(typeof Skills37==='undefined'||Skills37.allowed(e))&&e.active&&e.locations.includes(smartOptions35.location)&&!smartProposal35.items.some(i=>i.exerciseId===e.id)&&!(e.cat==='mob'&&e.id.startsWith('t'))&&(!alts||old&&linked345(old,e)));v.innerHTML=`<section><h2>${alts?'Alternatieven':n<0?'Oefening toevoegen':'Oefening vervangen'}</h2><input id="smart_search" placeholder="Zoek oefening of spiergroep" oninput="smartSearch35(${n})"><div id="smart_results"></div><button class="full alt" onclick="smartRender35()">Terug</button></section>`;smartSearch35(n)}
function smartSearch35(n){let q=$('smart_search').value.toLowerCase();$('smart_results').innerHTML=grouped345(smartPicker35.filter(e=>[e.name,e.family,e.equipment,...Object.keys(e.map||{})].join(' ').toLowerCase().includes(q)),e=>`<div class="grow312"><button class="full alt" onclick="smartChoose35(${n},${smartPicker35.indexOf(e)})">${esc(e.name)} · ${esc(status345(e)[1])}</button>${Guide312.button(e,true)}</div>`,'smartPick')||'<p>Geen geschikte oefeningen gevonden.</p>';if(q)$('smart_results').querySelectorAll('details').forEach(d=>d.open=true)}
function smartChoose35(n,j){let e=smartPicker35[j];if(!e)return;let a=smartPlan35({...smartOptions35,allowed:[SmartPlanner.form(e)],required:[],avoid:[],fixed:[{exerciseId:e.id}],minutes:5});let i=a.items.find(i=>i.exerciseId===e.id);if(!i){alert('Geen voorstel mogelijk (bijvoorbeeld eerder gemelde pijn).');return}i.locked=false;
if(typeof Learning35!=='undefined')i.choice=Learning35.choose(smartProposal35.items[n]);
i.reasons.push('Handmatig gekozen');if(!smartOptions35.allowed.includes(i.form))i.reasons.push('Wijkt af van toegestane trainingsvormen');if(smartOptions35.avoid.some(m=>i.map?.[m]>=.5))i.reasons.push('Let op: belast een uitgesloten spiergroep');if(n<0)smartProposal35.items.push(i);else smartProposal35.items[n]=i;smartRender35()}

function smartLearning35(location,library=libRows(),now=Date.now()){
  if(typeof Learning35==='undefined')return {preferences:{},timings:{}};
  const profiles=new Map(cAll().map(e=>[e.id,e]));
  const comparable=library.map(e=>{
    if(e.cat!=='cardio')return e;
    const last=profiles.get(e.id);
    return {...e,device:e.machine?last?.device||'':'',
      program:e.machine?last?.program||'Constant / handmatig':''};
  });
  return Learning35.derive(S,comparable,location,now);
}
function smartLearningPanel35(){
  const lib=libRows();
  const lists=Object.entries({home:'Thuis',gym:'Gym',out:'Buiten'}).map(([key,title])=>{
    const model=smartLearning35(key,lib);
    const lines=lib.map(e=>{
      const id=e.id,c=model.choices[id],t=model.timings[id],bias=model.preferences[id];
      if(!c&&!t)return '';
      let info=[];
      if(c)info.push(c.positive+'× gekozen, '+c.negative+'× vervangen of verwijderd',
        bias>0?'vaker voorstellen':bias<0?'minder vaak voorstellen':'nog geen voorkeur');
      if(t)info.push(t.count<3?t.count+' van 3 tijdmetingen':
        (t.extra!=null?smartDuration35(t.extra*60000)+' extra':smartDuration35(t.perSet*60000)+' per set')+' · '+t.count+' metingen');
      return '<p><b>'+esc(e.name)+'</b><br>'+info.join(' · ')+'</p>';
    }).join('');
    return lines?'<details><summary>'+title+'</summary>'+lines+'</details>':'';
  }).join('');
  return `<section><h2>Slimme training</h2><details><summary>Wat heeft de planner geleerd?</summary>
  <p>Toevoegen, vastzetten, vervangen en verwijderen tellen mee vanaf twee keuzes. Overslaan en inkorten tellen niet als afwijzing. Recente keuzes wegen zwaarder. Herstel blijft voorrang krijgen.</p>
  <p>Na drie vergelijkbare trainingen telt je eigen tempo mee. Rust tussen sets telt mee, pauzes en tijd buiten het oefenscherm niet. Bij cardio blijft je trainingsduur leidend.</p>
  ${lists||'<p>Nog geen bruikbare metingen of keuzes.</p>'}
  <p class="muted">Een reset geldt voor alle locaties. Je historie, prestatiedoelen en laatst gekozen instellingen blijven behouden. De planner leert opnieuw vanaf de volgende nieuwe training.</p>
  <button class="full alt" onclick="smartReset35('preferences')">Geleerde voorkeuren wissen</button>
  <button class="full alt" onclick="smartReset35('timings')">Persoonlijke tijden wissen</button>
  <button class="full alt" onclick="smartReset35('both')">Beide wissen</button></details></section>`;
}
function smartReset35(key){
  const label={preferences:'Geleerde voorkeuren',timings:'Persoonlijke tijden',both:'Geleerde voorkeuren en persoonlijke tijden'}[key];
  if(!label||!confirm(label+' wissen voor alle locaties? Je historie blijft behouden.'))return;
  const previous=S.planner, resetAt={...previous?.resetAt},now=Date.now();
  for(const name of ['preferences','timings'])if(key===name||key==='both')resetAt[name]=Math.max(now,(resetAt[name]||0)+1);
  S.planner={...previous,resetAt};
  if(save()===false){S.planner=previous;return}
  settings();
  v.insertAdjacentHTML('afterbegin','<p role="status">'+label+' gewist.</p>');
}
