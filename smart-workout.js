const snapshot374=e=>({kind:e.kind,bilateral:!!e.bilateral,area:e.area||'',qualityOptions:[...(e.qualityOptions||(e.q&&typeof mobQuality!=='undefined'&&mobQuality[e.q])||[])]});
/* Step 4: mixed session coordinator. Native registration objects are retained. */
let mixed35=null,mixedAttached35=false,mixedChoices35=[];
const mixedClone35=x=>JSON.parse(JSON.stringify(x));
function mixedNative35(p){if(p.repeat310&&typeof Journal310!=='undefined')return Journal310.native(p);let e=libRows().find(x=>x.id===p.exerciseId);if(!e)throw Error('Oefening niet beschikbaar: '+p.exerciseId);if(p.form==='Cardio'){let x=cNew(e.name);if(p.coachCardio){
 for(const key of Object.keys(CF))if(key in x)x[key]='';
 x.device=p.coachCardio.device;x.program=p.coachCardio.program;
 x.resistance=p.coachCardio.resistance??'';
}x.minutes=p.minutes;x.rpe='';return x}if(p.form==='Mobiliteit'){let x=mobNew(e.id);x.sets=Array.from({length:p.sets},(_,i)=>mixedClone35(x.sets[i]||x.sets[0]));return x}let n=makeItem({...advice(e),sets:p.sets,target:p.target??e.min,weight:p.weight??e.weight});n.skip=false;return n;}
function mixedPersist35(silent=false){mixedClock35?.flush();try{const write=typeof window!=='undefined'&&window.coachWrite35;
if(write)write('rg-mixed35',JSON.stringify(mixed35));else (typeof disk36==='undefined'?localStorage:disk36).setItem('rg-mixed35',JSON.stringify(mixed35));return true}catch(e){console.warn(e);if(!silent)alert("Slimme training kon niet lokaal worden opgeslagen.");return false}}
function mixedStart35(){if(typeof Schedule39!=='undefined'&&!Schedule39.ready(smartOptions35?.appointment371))return;if(mixed35||S.draft||MD||CD)return alert('Rond eerst de open training af.');if(!smartProposal35?.items.length)return;
if(typeof Gear362!=='undefined'){
 const current=libRows();
 if(smartProposal35.items.some(i=>!current.some(e=>e.active&&e.id===i.exerciseId&&e.locations.includes(smartOptions35.location)&&Skills37.allowed(e)&&e.name===i.name)))return alert('Je materiaal of bibliotheek is gewijzigd. Maak opnieuw een voorstel.')
}
if(!confirm('Slimme training starten?'))return;try{refreshLibrary();mixed35={id:uid(),analysis36:{planned:smartProposal35.estimatedMinutes,original:smartProposal35.original36||[],accepted:smartProposal35.items.map(i=>[i.exerciseId,i.sets,i.minutes,i.estimatedMinutes]),actions:[]},epochs:{...S.planner?.resetAt},removed:[...new Set(smartProposal35.removed||[])],startedAt:new Date().toISOString(),options:mixedClone35(smartOptions35),index:0,warmup:{minutes:smartProposal35.warmupMinutes||0,status:"open"},items:smartProposal35.items.map(mixedBuild35)};if(!mixedPersist35()){mixed35=null;return}mixedOverview35()}catch(e){mixed35=null;alert(e.message)}}
function mixedDetach35(){
  if(typeof Timing380!=="undefined")Timing380.detach();
  if(mixedClock35?.running()){
    mixedClock35.select(null);
    mixedWarming35=false;
    delete mixed35.runningIndex;
    if(!mixedAttached35)mixedPersist35();
  }
  if(!mixedAttached35)return;
  delete mixed35.runningIndex;
  S.draft=null;MD=null;CD=null;mixedAttached35=false;mixedPersist35()}
function mixedCurrent35(){return mixed35.items[mixed35.index]}
function mixedRender35(){if(!mixed35)return;if(!mixedAttached35&&(S.draft||MD||CD))return alert('Rond eerst de handmatige training af.'); mixedDetach35();let x=mixedCurrent35();if(!x||!mixedRemaining35(x)&&!mixedCompleted35(x))return mixedOverview35();mixedAttached35=true;mixedPaused35=false;let loc=mixed35.options.location;if(x.plan.form==='Cardio'){CD={place:loc,index:0,items:[x.native]};cRender()}else if(x.plan.form==='Mobiliteit'){MD={mode:x.native.mode310||'train',index:0,items:[x.native]};mobRender()}else{S.draft={mixedId:mixed35.id,type:loc==='home'?'Thuis':loc==='out'?'Buiten':'Gym',index:0,items:[x.native],startedAt:mixed35.startedAt,context:{energy:mixed35.options.energy,...(mixed35.options.appointment371?{appointment371:mixed35.options.appointment371}:{})}};session()}}
function mixedCompleted35(x){let n=x.native;if(x.plan.form==='Cardio')return n.status==='done'?1:0;if(x.plan.form==='Mobiliteit')return n.sets.filter(s=>s.done).length;return n.setData.filter(s=>s.done).length}
function mixedRemaining35(x){let n=x.native;if(x.plan.form==='Cardio')return n.status==='done'||n.status==='skip'?0:1;return (x.plan.form==='Mobiliteit'?n.sets:n.setData).filter(s=>!s.done).length}
function mixedOverview35(){if(!mixedAttached35&&(S.draft||MD||CD))return alert("Rond eerst de handmatige training af.");mixedDetach35();releaseWake();$('timer').hidden=true;v.innerHTML=`<section><h2>Slimme training</h2>
<p>Gemeten · <span id="mixedActive35">${smartDuration35(mixedTotal35())}</span></p>
<p class="muted">De tijd loopt tijdens een oefening of een gestarte warming-up. In dit overzicht staat de oefentijd stil.</p>${mixedWarmupHTML35()}${mixed35.items.map((x,i)=>`<div class="grow312"><button class="full alt" onclick="mixedJump35(${i})">${esc(x.plan.name)} · ${mixedCompleted35(x)} afgerond · ${mixedRemaining35(x)} open</button>${Guide312.button(x.plan.exerciseId,true)}</div>`).join('')}<button class="full" onclick="mixedFinish35()">Training afronden</button><button class="full alt" onclick="mixedAdjust35('short')">Inkorten</button><button class="full alt" onclick="mixedAdjust35('long')">Verlengen</button><button class="full alt" onclick="mixedAdjust35('easy')">Intensiteit verlagen</button><button class="full alt" onclick="show(0)">Pauzeren</button></section>`}
function mixedJump35(i){if(!mixedRemaining35(mixed35.items[i])&&!mixedCompleted35(mixed35.items[i]))return; mixedDetach35();mixed35.index=i;mixedPersist35();mixedRender35()}
function mixedDecorate35(){if(!mixedAttached35)return;mixedSyncClock35();let x=mixedCurrent35();/* Remove native session-level controls, retain registration fields. */
for(let b of v.querySelectorAll('button')){let a=b.getAttribute('onclick')||'';if(/^(show\([01]\)|releaseWake|finish\(|move\(|jump\(|chooseExercise\(|alternatives\(|removeExercise\(|reorder\(|mobSelect\(|mobPick\(|mobRemove\(|mobMove\(|mobFinish\(|cPick\(|cRemove\(|cMove\(|cFinish\(|CD.index=|mobSkip\(|cSkip\()/.test(a))b.remove()}
for(let el of v.querySelectorAll('input[onchange="update(\'skip\',this.checked)"]'))el.closest('label').remove();
v.insertAdjacentHTML('afterbegin',`<section><b>Slimme training · ${mixed35.index+1}/${mixed35.items.length}</b>
<p>Gemeten · <span id="mixedActive35">${smartDuration35(mixedTotal35())}</span> · Deze oefening <span id="mixedItem35">${smartDuration35(x.activeMs)}</span></p>
<button class="full alt" id="mixedPause35" onclick="mixedToggle35()">${mixedPauseLabel35()}</button>
<small class="muted" id="mixedNotice35"></small>
<button class="full alt" onclick="mixedOverview35()">Trainingsoverzicht</button></section>`);v.insertAdjacentHTML('beforeend',`<section><button class="full alt" onclick="mixedPick35()">Alternatief voor resterend onderdeel</button><button class="full alt" onclick="mixedSkip35()">Resterend onderdeel overslaan</button><button class="full" onclick="mixedNext35()">Volgende / overzicht</button></section>`);mixedPaint35();mixedPersist35()}
function mixedNext35(){
  const next=mixed35.items.findIndex((x,i)=>i>mixed35.index&&mixedRemaining35(x));
  if(next>=0)mixedJump35(next);else mixedOverview35()
}
function mixedTrim35(x){x.omitted=(x.omitted||0)+mixedRemaining35(x);let n=x.native;if(x.plan.form==='Cardio'){if(n.status!=='done')n.status='skip'}else if(x.plan.form==='Mobiliteit'){n.sets=n.sets.filter(s=>s.done)}else n.setData=n.setData.filter(s=>s.done)}
function mixedSkip35(){
  mixedClock35?.select(null);
  if(!confirm('Alleen resterende onderdelen overslaan?'))return mixedSyncClock35();mixedTrim35(mixedCurrent35());mixedNext35()}
function mixedPick35(){mixedDetach35();let x=mixedCurrent35(),e=libRows().find(e=>e.id===x.plan.exerciseId);mixedChoices35=libRows().filter(a=>(typeof Skills37==='undefined'||Skills37.allowed(a))&&a.active&&a.locations.includes(mixed35.options.location)&&a.id!==e.id&&linked345(e,a)&&SmartPlanner.form(a)===x.plan.form);v.innerHTML=`<section><h2>Alternatieven</h2>${mixedChoices35.map((a,i)=>`<div class="grow312"><button class="full alt" onclick="mixedReplace35(${i})">${esc(a.name)}</button>${Guide312.button(a,true)}</div>`).join('')||'Geen gekoppelde alternatieven.'}<button onclick="mixedRender35()">Terug</button></section>`}
function mixedReplace35(i){let x=mixedCurrent35(),e=mixedChoices35[i],remaining=mixedRemaining35(x);if(!remaining)return alert('Geen resterende sets.');let p=smartPlan35({...mixed35.options,allowed:[x.plan.form],required:[],avoid:[],fixed:[{exerciseId:e.id}],minutes:5}).items.find(a=>a.exerciseId===e.id);if(!p)return alert('Alternatief niet beschikbaar.');p.sets=remaining;if(p.form==='Cardio')p.minutes=x.plan.minutes;p.locked=false;
p.choice=Learning35.choose(x.plan,true,!!mixedCompleted35(x));
let next=mixedBuild35(p);
if(!mixedCompleted35(x))mixed35.replacedMs=(mixed35.replacedMs||0)+(x.activeMs||0);if(mixedCompleted35(x)){mixedTrim35(x);mixed35.items.splice(++mixed35.index,0,next)}else mixed35.items[mixed35.index]=next;mixedPersist35();mixedRender35()}
function mixedAdjust35(mode){mixedDetach35();if(mode==='long'){let m=Number(prompt('Extra minuten',15));if(!(m>=5&&m<=120))return mixedOverview35();let p=smartPlan35({...mixed35.options,minutes:m,required:[],excludeIds:mixed35.items.map(x=>x.plan.exerciseId),warmupDone:!!mixed35.warmup?.minutes});let a=p.items.filter(i=>!mixed35.items.some(x=>x.plan.exerciseId===i.exerciseId));
if(p.warmupMinutes&&!mixed35.warmup?.minutes)mixed35.warmup={minutes:p.warmupMinutes,status:'open'};
if(a.length)mixed35.analysis36?.actions.push("long");mixed35.items.push(...a.map(mixedBuild35));if(!a.length)alert('Geen passende aanvullende oefeningen.')}else if(mode==='short'){const input=prompt('Resterende beschikbare minuten',15);if(input===null)return mixedOverview35();let m=Number(input);if(!(m>=0&&m<=120))return mixedOverview35();mixed35.analysis36?.actions.push("short");const times=smartLearning35(mixed35.options.location).timings;let open=mixed35.items.filter(x=>mixedRemaining35(x)).sort((a,b)=>(a.plan.recovery||0)-(b.plan.recovery||0));for(let x of open){let t=SmartPlanner.estimate({...x.plan,sets:mixedRemaining35(x)},libRows().find(e=>e.id===x.plan.exerciseId),times);if(t<=m)m-=t;else mixedTrim35(x)}}else{mixed35.analysis36?.actions.push("easy");for(let x of mixed35.items){let n=x.native;if(x.plan.form==='Cardio'){if(n.status==='open'){n.minutes=Math.max(1,Math.floor(+n.minutes*.7));x.plan.minutes=n.minutes}}else{let a=x.plan.form==='Mobiliteit'?n.sets:n.setData;let open=a.filter(s=>!s.done);let keep=Math.max(1,Math.round(open.length*.67));let next=a.filter(s=>s.done||open.indexOf(s)<keep);x.omitted=(x.omitted||0)+a.length-next.length;for(let s of next.filter(s=>!s.done)){if(x.plan.form!=="Mobiliteit"){if(n.type==="weight"&&n.registration==="assist"){s.weight=+s.weight+(+n.step||1)}else if(n.type==="weight"&&Number.isFinite(+s.weight)&&s.weight!==null&&s.weight!==""){let step=n.step||2.5;s.weight=Math.max(0,Math.floor(+s.weight*.9/step)*step)}else if(+s.reps>0)s.reps=Math.max(1,Math.floor(+s.reps*.8));if(+s.right>0)s.right=Math.max(1,Math.floor(+s.right*.8));s.effort="easy"}}if(x.plan.form==='Mobiliteit')n.sets=next;else n.setData=next}}}mixedPersist35();mixedOverview35()}
function mixedEntries35(){
  const groups={};
  for(const x of mixed35.items){
    const n=x.native,f=x.plan.form,place=mixed35.options.location;
    const type=['Cardio','Mobiliteit'].includes(f)?f:place==='home'?'Thuis':place==='out'?'Buiten':'Gym';
    const g=groups[type]??={entries:[],skipped:[],smartLearning:{version:1,epochs:mixed35.epochs,observations:[],activeMs:0}};
    g.smartLearning.activeMs+=Math.round(x.activeMs||0);
    let entry,omitted=x.omitted||0;
    if(f==='Cardio'){
      if(n.status==='done'&&Number.isFinite(+n.minutes)&&+n.minutes>0&&+n.rpe>=1&&+n.rpe<=10)
        entry=cEntry(n);
      else omitted=Math.max(1,omitted);
    }else if(f==='Mobiliteit'){
      const e=mobilityCatalog.find(e=>e.id===n.id);
      const sets=n.sets.filter(s=>e&&s.done&&mobValid(e,s));
      omitted+=n.sets.length-sets.length;
      if(sets.length)entry={id:e.id,name:e.name,type:'mobility',mobMode:n.mode310||'train',mobInfo374:snapshot374(e),mobSets:sets,note:mobNote(e,sets)};
    }else{
      const sets=n.setData.filter(s=>s.done&&validSet(s,n));
      omitted+=n.setData.length-sets.length;
      if(sets.some(s=>!s.warm))entry=summarize({...n,setData:sets});
    }
    if(entry){
      g.entries.push(entry);
      if(typeof Learning35!=='undefined')g.smartLearning.observations.push(Learning35.observe(x,entry,omitted));
    }
    if(!entry||omitted)g.skipped.push({id:n.id,name:x.plan.name,all:!entry,sets:omitted});
  }
  // Record explicit deletions once, only when something was actually performed.
  const owner=Object.values(groups).find(g=>g.entries.length);
  if(owner)owner.smartLearning.removed=(mixed35.removed||[]).filter(id=>!mixed35.items.some(x=>x.plan.exerciseId===id));
  for(const g of Object.values(groups))g.smartLearning.sessionMs=mixedTotal35();
  return groups;
}
function mixedFinish35(){
  if(!mixedAttached35&&(S.draft||MD||CD))return alert('Rond eerst de handmatige training af.');
  mixedDetach35();
  const groups=mixedEntries35();
  if(!confirm('Training afronden? Alleen afgeronde prestaties worden opgeslagen.'))return mixedOverview35();
  const id=mixed35.id;
  if(!S.history.some(h=>h.mixedId===id)){
    const levels=[...S.levels], length=S.history.length,profile37=S.performance36;
    const date=new Date().toISOString();
    mixedSkills35(groups);
    for(const [type,g] of Object.entries(groups))if(g.entries.length||g.skipped.length)
      S.history.push({id:uid(),mixedId:id,analysis36:mixed35.analysis36,date,startedAt:mixed35.startedAt,type,
        place:mixed35.options.location,context:{energy:mixed35.options.energy,...(mixed35.options.appointment371?{appointment371:mixed35.options.appointment371}:{})},
        warmup:mixedClone35(mixed35.warmup||null),...(typeof Timing380==="undefined"?{}:Timing380.capture(mixed35)),...g});
    if(typeof Skills37!=='undefined')Skills37.consume(Object.values(groups).flatMap(g=>g.entries),mixed35.options.location);
    if(typeof Journal310!=='undefined')Journal310.stamp(S.history[length],levels,mixed35.items);
    if(save()===false){
      S.performance36=profile37;
      S.history.length=length;
      S.levels=levels;
      return mixedOverview35();
    }
  }
  mixed35=null;
  mixedPersist35();
  if(typeof Journal310!=="undefined")Journal310.latest();else{show(3);if(typeof D36!=="undefined")D36.summary()}
}
function mixedInstall35(){mixedClockInstall35();const baseShow=show,baseSession=session,baseMob=mobRender,baseCardio=cRender;show=function(i){mixedDetach35();baseShow(i);if(mixed35&&(i===0||i===1))v.insertAdjacentHTML('afterbegin','<button class="full" onclick="mixedOverview35()">Hervat slimme training</button>')};session=function(){baseSession();mixedDecorate35();Timing380.mount(S.draft,"strength")};mobRender=function(){baseMob();mixedDecorate35();Timing380.mount(MD,"mob")};cRender=function(){baseCardio();mixedDecorate35();Timing380.mount(CD,"cardio")};try{mixed35=JSON.parse((typeof disk36==='undefined'?localStorage:disk36).getItem('rg-mixed35')||'null');if(mixed35&&S.history.some(h=>h.mixedId===mixed35.id)){mixed35=null;mixedPersist35()}
// A 4B draft may contain work completed before the clock existed.
for(const x of mixed35?.items||[])if(x.activeMs==null&&mixedCompleted35(x))x.invalidTime=true;
if(mixed35?.runningIndex!=null){
  const interrupted=mixed35.items[mixed35.runningIndex];
  if(interrupted)interrupted.invalidTime=true;
  delete mixed35.runningIndex;
}
if(S.draft?.mixedId){if(!mixed35&&!S.history.some(h=>h.mixedId===S.draft.mixedId))alert("Slimme sessie ontbreekt; controleer je back-up.");else{S.draft=null;save()}}}catch(e){mixed35=null}}

function mixedWarmupHTML35(){let w=mixed35.warmup;if(!w?.minutes)return '';return `<div class="setcard"><b>Warming-up · ${w.minutes} min</b><p>Rustig opwarmen, daarna zo nodig specifieke opwarmsets in het registratiescherm.</p>
<p>Gemeten · <span id="mixedWarmTime35">${smartDuration35(w.activeMs)}</span></p>
${w.status==='open'?'<button class="full alt" id="mixedWarmButton35" onclick="mixedWarmClock35()">Start tijdmeting warming-up</button>':''}<button class="alt" onclick="mixedWarmup35('done')">${w.status==='done'?'✓ Afgerond':'Afgerond'}</button><button class="alt" onclick="mixedWarmup35('skip')">${w.status==='skip'?'✓ Overgeslagen':'Overslaan'}</button></div>`}
function mixedWarmup35(status){mixed35.warmup.status=status;mixedPersist35();mixedOverview35()}
function mixedSkills35(groups){let seen=new Set();for(let g of Object.values(groups))for(let e of g.entries){if(e.group===undefined||e.autoProgress===false||seen.has(e.group)||!G[e.group]||S.levels[e.group]!==e.level)continue;seen.add(e.group);let p=last(e.id);if((typeof D36==='undefined'||D36.gate(e))&&e.effort==='easy'&&e.sets>=3&&Math.min(...e.reps)>=e.max&&e.level<G[e.group].l.length-1){if(!mobilityReady(e.group,e.level+1).ok){alert('Volgende variant: mobiliteit nog niet bevestigd of beperkt.');continue}if(e.group===4&&e.level>=3&&!confirm('Volgende handstandvariant vereist veilige techniek. Doorgaan?'))continue;if(typeof Skills37==='undefined'||!Skills37.deleted("lv37-h"+e.group+"-"+(e.level+1)))S.levels[e.group]++}else if(p?.level===e.level&&Math.min(...p.reps)<e.min&&Math.min(...e.reps)<e.min&&e.effort!=='pain')if(typeof Skills37==='undefined'||!Skills37.deleted("lv37-h"+e.group+"-"+(e.level-1)))S.levels[e.group]=Math.max(0,e.level-1)}}
function mixedMutation35(){
  if(mixedAttached35){mixedSyncClock35();mixedPersist35()}
}

// The overview is paused by default. Only an explicit warm-up can run there.
let mixedClock35=null,mixedPaused35=false,mixedWarming35=false;
function mixedBuild35(plan){
  const e=libRows().find(x=>x.id===plan.exerciseId);
  return {plan:mixedClone35(plan),native:mixedNative35(plan),activeMs:0,variant:Learning35.variant(e)};
}
function mixedTotal35(){
  return Math.round((mixed35.replacedMs||0)+(mixed35.warmup?.activeMs||0)+
    mixed35.items.reduce((sum,x)=>sum+(x.activeMs||0),0));
}
function mixedSyncClock35(){
  if(!mixedClock35)return;
  const x=mixedAttached35?mixedCurrent35():null;
  if(x){
    const done=mixedCompleted35(x);
    if(mixedPaused35&&done>(x.lastCompleted||0))x.invalidTime=true;
    x.lastCompleted=done;
  }
  const run=x&&!mixedPaused35&&!document.hidden&&mixedRemaining35(x)>0;
  mixedClock35.select(run?x:null);
  if(run)mixed35.runningIndex=mixed35.index;
  else if(mixed35)delete mixed35.runningIndex;
  mixedPaint35();
}
function mixedPauseLabel35(){
  return mixedPaused35?'Gepauzeerd · Hervat tijdmeting':'Tijdmeting pauzeren';
}
function mixedPaint35(){
  if(!mixed35||typeof document==='undefined')return;
  const text=(id,value)=>{const el=$(id);if(el&&el.textContent!==value)el.textContent=value};
  text('mixedActive35',smartDuration35(mixedTotal35()));
  text('mixedWarmTime35',smartDuration35(mixed35.warmup?.activeMs));
  text('mixedWarmButton35',mixedWarming35?'Tijdmeting pauzeren':'Start tijdmeting warming-up');
  if(mixedAttached35){
    const x=mixedCurrent35();
    text('mixedItem35',smartDuration35(x.activeMs));
    text('mixedPause35',mixedPauseLabel35());
    text('mixedNotice35',x.invalidTime?'Onvolledige tijdmeting. Je prestatie blijft bewaard, deze tijd telt niet mee voor je tempo.':
      mixedRemaining35(x)?'Pauzeer bij een onderbreking. Rust tussen sets telt mee.':'Tijdmeting gestopt.');
    if($('mixedPause35'))$('mixedPause35').hidden=true;
  }
}
function mixedToggle35(){
  mixedPaused35=!mixedPaused35;
  mixedSyncClock35();
  Timing380.paint();mixedPersist35();
}
function mixedWarmClock35(){
  mixedWarming35=!mixedWarming35&&!document.hidden;
  mixedClock35.select(mixedWarming35?mixed35.warmup:null);
  mixedPaint35();
  mixedPersist35();
}
function mixedClockInstall35(){
  mixedClock35=Learning35.clock(()=>performance.now(),delta=>Timing380.count(delta));
  let ticks=0;
  setInterval(()=>{
    if(!mixedClock35.running())return;
    mixedClock35.flush();
    mixedPaint35();
    if(++ticks%5===0)mixedPersist35(true);
  },1000);
  function suspend(){
    if(!mixedClock35.running())return;
    if(mixedAttached35){
      // A locked phone can hide unmeasured work. Do not teach a too-fast pace.
      mixedCurrent35().invalidTime=true;
      mixedPaused35=true;
    }
    mixedWarming35=false;
    mixedClock35.select(null);
    delete mixed35.runningIndex;
    mixedPersist35(true);
    mixedPaint35();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
  window.addEventListener('pagehide',suspend);
}
function smartDuration35(ms){
  const sec=Math.floor(Math.max(0,Number(ms)||0)/1000);
  return Math.floor(sec/60)+' min '+String(sec%60).padStart(2,'0')+' s';
}
