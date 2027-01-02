/* RG Fitness 3.10. Advice is recomputed from actual records. No predicted performance is written as history. */
const Adaptive310=(()=>{
'use strict';
const tags={light:'Bewust lichter',sleep:'Weinig geslapen',low:'Weinig energie',high:'Veel energie',sore:'Spierpijn',short:'Weinig tijd',machine:'Ander apparaat',return:'Terug na pauze'};
const switches={strength:'Progressie en stagnatie',rest:'Persoonlijke rustadviezen',peers:'Overdracht tussen oefeningen',recovery:'Persoonlijk herstel',cardio:'Persoonlijk cardioadvies',mob:'Mobiliteitsadvies',skill:'Ondersteuning van skills'};
const pref=k=>S.performance36?.['a310.'+k]?.value!==false;
const noteKey=h=>'log310.'+(h.mixedId?'m.'+h.mixedId:'s.'+h.id);
const note=h=>S.performance36?.[noteKey(h)]?.value||{};
const flags=h=>Array.isArray(note(h).tags)?note(h).tags:[];
const useful=e=>!e.tags310?.some(k=>['light','short','machine','return'].includes(k));
const age=e=>(Date.now()-Date.parse(e.date))/DAY;
const mean=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:0;
const clamp=(a,b,c)=>Math.min(c,Math.max(a,b));
const round=n=>+n.toFixed(2);
const safeSet=e=>(e.setData||[]).filter(s=>!s.warm&&s.done!==false);
const pain=e=>e?.effort==='pain'||e?.setData?.some(s=>s.effort==='pain')||e?.mobSets?.some(s=>s.feeling==='pain');
const key=e=>JSON.stringify([e.group!=null?'group'+e.group:e.id,e.type,e.level??'',e.registration||'']);
const steady=e=>workSets(e).every(s=>['easy','normal'].includes(s.effort||e.effort));
const total=e=>workSets(e).reduce((a,s)=>a+ +s.reps,0);
const weights=e=>workSets(e).map(s=>+s.weight||0);
const kg=e=>Math.min(...weights(e));
const rating=e=>{const a=workSets(e).map(s=>({easy:1,normal:2,hard:3,failed:4})[s.effort||e.effort]).filter(Number.isFinite);return a.length?mean(a):NaN};
const rowsFor=()=>history361().flatMap(h=>(h.entries||[]).map(e=>({...e,date:h.date,sid310:h.mixedId||h.id,tags310:flags(h)}))).sort((a,b)=>a.date.localeCompare(b.date));
let cache;
function batch(fn){
 if(cache)return fn();
 cache={data:rowsFor(),groups:new Map(),load:new Map()};
 try{return fn()}finally{cache=null}
}
function library(){
 if(!cache)return Gear362.available();
 return (cache.lib??=Gear362.available()).slice()
}
function rows310(){return cache?.data||rowsFor()}
function filtered(e){
 const k=key(e);
 if(cache?.groups.has(k))return cache.groups.get(k);
 const a=rows310().filter(x=>x.type===e.type&&key(x)===k&&!pain(x)&&useful(x)&&age(x)>=0&&workSets(x).length);
 const unique=[...new Map(a.map(x=>[x.sid310||x.date,x])).values()];
 cache?.groups.set(k,unique);return unique
}
function score310(e){
 const a=workSets(e).filter(x=>(x.effort||e.effort)!=='failed');
 if(!a.length)return 0;
 const r=e.registration;
 if(e.type!=='weight')return mean(a.map(s=>+s.reps));
 if(r==='distance')return mean(a.map(s=>(+s.weight||1)*s.reps));
 if(r==='assist')return mean(a.map(s=>(1+s.reps/30)/(1+(+s.weight||0))));
 if(r==='weighted'){
   const bw=Object.entries(S.performance36||{}).filter(([k,v])=>k.startsWith('mass:')&&k.slice(5)<=(e.date||new Date().toISOString()).slice(0,10)&&+v.value>0).sort().at(-1)?.[1]?.value;
   return mean(a.map(s=>(bw?+bw+(+s.weight||0):1)*(1+Math.min(s.reps,20)/30)))
 }
 return mean(a.map(s=>(+s.weight||1)*(1+Math.min(s.reps,20)/30)))
}
function model(m){
 if(cache?.load.has(m))return cache.load.get(m);
 const result=classicMuscle310(m);
 if(!pref('recovery'))result.hours=48;
 const source=strengthRows().filter(e=>e.map?.[m]>0&&age(e)>=0);
 let heavy=0;
 result.burden=source.reduce((n,e)=>{
  const sets=workSets(e);
  const load=sets.reduce((a,s)=>a+(!pref('recovery')?1:({easy:.85,hard:1.15,failed:1.25})[s.effort||e.effort]||1),0)*e.map[m];
  if(age(e)<2&&load>=3.3)heavy++;
  return n+load*Math.max(0,1-age(e)*24/result.hours)
 },0);
 result.personal=result.hours!==48;result.heavy=heavy;
 cache?.load.set(m,result);return result
}
function recovery310(){
 if(cache?.rec)return cache.rec;
 const r=classicRecovery310();
 if(cache)cache.rec=r;
 return r
}
function transfer(e){
 if(!pref('peers'))return;
 const own=filtered(e);if(own.length<3)return;
 const candidates=new Map();
 for(const x of rows310()){
  if(!x.reps||x.id===e.id||age(x)>42||e.excluded?.includes(x.id)||x.excluded?.includes(e.id))continue;
  const overlap=Object.entries(e.map||{}).reduce((s,[m,w])=>s+w*(x.map?.[m]||0),0);
  if(overlap<.5)continue;
  const rel=e.relations?.[x.id]||x.relations?.[e.id]||(linked345(e,x)?'direct':'muscle');
  const factor=({direct:1,accent:.8,personal:.65,muscle:.45})[rel]||.45;
  const w=Math.min(overlap,1.5)*factor*(e.registration===x.registration?1:.85)*Math.max(0,1-age(x)/42);
  if(w>.2)candidates.set(key(x),{x,w,rel})
 }
 let best;
 for(const {x,w,rel} of candidates.values()){
  const b=filtered(x),t=change(b);if(t==null||t<.025||age(b.at(-1))>28)continue;
  let pairs=0,hits=0;
  for(let i=1;i<own.length;i++){
   const prev=own[i-1],now=own[i],lo=b.filter(z=>z.date<=prev.date).at(-1),hi=b.filter(z=>z.date<=now.date).at(-1);
   if(!lo||!hi||hi.date<=prev.date||age(lo)-age(prev)>28||age(prev)-age(now)>28||age(now)>120)continue;
   if(!score(prev)||!score(lo)||!score(now)||!score(hi))continue;
   const a=score(now)/score(prev)-1,d=score(hi)/score(lo)-1;
   if(Math.abs(a)<.01||Math.abs(d)<.01)continue;
   pairs++;if(a*d>0)hits++
  }
  const impact=w*(pairs>=3?hits/pairs:.3);
  if(pairs>=3&&hits/pairs<.66)continue;
  if(!best||impact>best.impact)best={name:x.name,n:pairs,rel,impact,learned:pairs>=3&&impact>.35}
 }
 return best
}
function skillHint(e){
 if(!pref('skill')||!e.skill37)return '';
 const n=Skills37.by[e.skill37];if(!n)return '';
 const attempts=rows310().filter(x=>x.skill37===n.id&&x.proof37&&workSets(x).length&&useful(x)).slice(-2);
 if(attempts.length===2&&attempts.every(x=>!steady(x)||workSets(x).filter(s=>s.reps>=e.min).length<2))
   return 'Twee lastige proeven. Oefen eerst '+(Skills37.by[n.parent]?.name||'de vorige stap')+' opnieuw.';
 if(e.state37==='try'||e.proof37)return 'Proef · '+(e.count37||0)+' van 2 geslaagde trainingen. Twee werksets op het instapniveau per proef.';
 const a=filtered(e).at(-1);
 if(e.state37==='now'&&a&&workSets(a).length>=3&&steady(a)&&workSets(a).every(s=>s.reps>=e.max))
  return 'Bovengrens gehaald. Bekijk de voorwaarden voor de volgende proef op de skillkaart.';
 return ''
}
function strength(e){
 if(pain(last(e.id)))return {...e,blocked:true,note:'Pijn gemeld. Controleer de oorzaak voor hervatting.'};
 const base=classicAdvice310(e);
 if(base.blocked||e.autoProgress===false||!pref('strength'))return base;
 const seq=filtered(e),a=seq.at(-1),prev=seq.at(-2),recent=seq.slice(-4);
 const raw=rows310().filter(x=>key(x)===key(e)&&age(x)>=0).at(-1);
 if(pain(raw))return {...base,blocked:true,note:'Pijn gemeld. Controleer de oorzaak voor hervatting.'};
 const msg=[],tip=skillHint(e);
 if(tip)msg.push(tip);
 const out={...base},unit=e.type==='static'?'sec':e.registration==='distance'?'m':'herh.';
 const step=+e.step||1,assist=e.registration==='assist',carry=e.registration==='distance',weight=e.type==='weight';
 if(raw&&useful(raw)&&safeSet(raw).length&&safeSet(raw).every(s=>(s.effort||raw.effort)==='failed'||+s.reps===0||(s.right!=null&&+s.right===0))){
   const lastWeight=+safeSet(raw)[0].weight||0;
   return {...base,sets:Math.max(1,e.sets-1),target:e.min,weight:weight?Math.max(0,round(lastWeight+(assist?step:-step))):e.weight,note:'Geen werkset gehaald. Probeer minder volume en een lichtere stap.'}
 }
 if(!a){
  if(raw&&!useful(raw))return {...e,target:e.min,note:'Alleen afwijkende sessies. Controleer het startniveau.'};
  return {...out,note:[base.note,tip].filter(Boolean).join(' ')}
 }
 const rec=recovery310(),heavy=Object.entries(e.map||{}).some(([m,w])=>w*load(m)>=3);
 const keep=()=>{if(weight)out.weight=assist?Math.max(...weights(a)):kg(a);out.target=clamp(e.min,Math.floor(total(a)/workSets(a).length),e.max)};
 const down=()=>{keep();if(weight)out.weight=Math.max(0,round(out.weight+(assist?step:-step)));out.sets=Math.max(1,e.sets-1);out.target=e.min};
 const gap=age(a);
 const comparableSets=(x,y)=>x&&y&&workSets(x).length===workSets(y).length&&weights(x).join()===weights(y).join();
 const easing=prev&&comparableSets(prev,a)&&total(a)>=total(prev)&&rating(a)<rating(prev)-.4;
 const recentEnd=recent.map(endurance).filter(Number.isFinite);
 const stalled=recent.length===4&&recent.every(x=>age(x)<=70&&comparableSets(x,a)&&workSets(x).length>=e.sets)&&
  Math.max(...recent.map(total))<=total(recent[0])+1&&total(a)<=total(recent[0])&&rating(a)>=rating(recent[0])&&!easing;
 const drop=prev&&score(a)<.93*score(prev)&&age(prev)-gap<28;
 const persistent=drop&&seq.length>=3&&score(prev)<.95*score(seq.at(-3));
 const prior=seq.findLastIndex(x=>x.intervention310?.start&&age(x)<70);
 const trial=seq[prior]?.intervention310,attempt=trial?seq.slice(prior).length:0;
 const easyTop=steady(a)&&workSets(a).length>=e.sets&&workSets(a).every(s=>s.reps>=e.max);
 if(raw&&!useful(raw))msg.push('Afwijkende sessie overgeslagen voor progressie.');
 if(gap>27){
  down();msg.push('Na '+Math.floor(gap)+' dagen opnieuw rustig instappen. Het behaalde niveau blijft staan.')
 }else if(rec.light||heavy||rec.affected.some(m=>e.map?.[m]>=.5)){
  if(rec.light&&(assist||carry))down();
  else if(!rec.light){keep();out.sets=Math.max(1,e.sets-1)}
  msg.push(rec.light?'Lichtere periode van '+rec.days+' dagen.':heavy?'Recente belasting gaat voor op progressie. Minder sets.':'Meerdere dalende trends in dezelfde spiergroep. Eén set minder.')
 }else if(persistent){
  down();msg.push('Twee dalingen op rij. Eén stap terug en minder volume.')
 }else if(trial&&attempt<=3&&!easyTop){
  const improved=score(a)>trial.score*1.025||Number.isFinite(trial.effort)&&rating(a)<trial.effort-.4&&score(a)>=trial.score*.99;
  if(improved)msg.push('Evaluatie · meer prestatie of minder inspanning sinds de aanpassing.');
  else if(attempt<3){
   keep();out.sets=trial.sets;out.rest310=pref('rest')?trial.rest:0;msg.push('Aanpassing evalueren na '+(3-attempt)+' extra training(en).')
  }else{
   keep();msg.push('Na drie trainingen nog geen verbetering. Probeer een beschikbaar alternatief of plan extra herstel.');out.swap310=true
  }
 }else if(drop&&!stalled&&workSets(a).every(s=>s.effort!=='failed')){
  if(weight)out.weight=kg(prev);out.target=clamp(e.min,Math.floor(total(prev)/workSets(prev).length),e.max);
  msg.push('Eén mindere training. Herhaal eerst het eerdere niveau.')
 }else if(stalled&&!easyTop){
  keep();
  const rest=safeSet(a).map(s=>s.restMs310).filter(n=>n>0);
  const canRest=recentEnd.length>=3&&mean(recentEnd)<.86&&pref('rest')&&(!rest.length||mean(rest)<112000);
  if(canRest){out.rest310=120;msg.push('De laatste sets vallen terug. Probeer 120 sec rust.')}
  else if(rating(a)>=2.5&&weight){down();out.target=Math.min(e.max,e.min+2);msg.push('Probeer een lichtere stap met meer herhalingen en één set minder.')}
  else if(rating(a)<=2&&e.sets<4){out.sets=e.sets+1;msg.push('Probeer één extra werkset.')}
  else {out.swap310=true;out.sets=Math.max(1,e.sets-1);msg.push('Minder volume. Probeer een verwante variant.')}
  out.intervention310={start:true,score:score(a),effort:Number.isFinite(rating(a))?rating(a):null,rest:out.rest310||0,sets:out.sets};
  msg.unshift('Vier vergelijkbare trainingen zonder duidelijke groei.')
 }else{
  if(carry||assist){
   keep();
   if(easyTop){out.weight=Math.max(0,round(out.weight+(assist?-step:step)));out.target=e.min}
   else if(steady(a))out.target=Math.min(e.max,out.target+(carry?5:1));
   msg.push(assist?'Minder ondersteuning is zwaarder.':'Eerst afstand opbouwen, daarna gewicht verhogen.')
  }else msg.push(base.note);
  if(easing)msg.push('Dezelfde belasting kost minder moeite.');
  if(!carry&&!assist&&prev&&[prev,a].every(x=>steady(x)&&rating(x)===1)&&!easyTop&&out.sets<=e.sets){
    out.target=Math.min(e.max,out.target+1);msg.push('Tweemaal makkelijk. Extra '+unit+' binnen de ingestelde grens.')
  }
  const peer=transfer(e);
  if(peer){
   msg.push('Verwant aan '+peer.name+(peer.learned?' · gelijklopende trend in '+peer.n+' vergelijkingen.':' · nog onvoldoende eigen samenhang voor een verhoging.'));
   if(peer.learned&&!easyTop&&steady(a)&&!drop&&out.sets<=e.sets)out.target=Math.min(e.max,out.target+1)
  }
 }
 if(e.registration?.endsWith('-side')){
  const sides=safeSet(a).filter(s=>s.right!=null);
  if(sides.some(s=>s.right!=s.reps))msg.push('De minst sterke zijde bepaalt de volgende stap.')
 }
 if(e.registration==='netassist')msg.push('Gebruik het effectieve gewicht na aftrek van de ondersteuning.');
 if(e.registration==='weighted')msg.push('Alleen extra gewicht invullen.');
 if(out.swap310){
   const alt=libRows().find(x=>x.id!==e.id&&x.cat==='strength'&&x.active&&x.auto!==false&&linked345(e,x)&&Skills37.allowed(x)&&e.locations?.some(l=>x.locations.includes(l))&&status345(x)[0]!==2&&!pain(last(x.id)));
   if(alt){msg.push('Mogelijk alternatief · '+alt.name+'.');out.alt310=alt.id}
 }
 msg.push(seq.length+' vergelijkbare trainingen · laatste '+new Date(a.date).toLocaleDateString('nl-NL')+'.');
 return {...out,note:msg.join(' ')}
}
function cardio(e){
 const legacy=classicCardio310(e);
 if(!pref('cardio')||libRows().find(x=>x.id===e.id)?.autoProgress===false)return legacy;
 const all=cAll().filter(x=>useful(x)&&age(x)>=0),own=all.filter(x=>cKey(x)===cKey(e)),p=own.at(-1);
 const byActivity=all.filter(x=>x.id===e.id&&age(x)<56);
 const around=all.filter(x=>age(x)<42);
 const difficulty=x=>clamp(.65,x.rpe/5,1.6);
 const capacity=xs=>xs.length?xs.reduce((s,x)=>s+x.minutes*difficulty(x)**.5,0)/xs.reduce((s,x)=>s+difficulty(x),0):0;
 const minutesFrom=xs=>clamp(5,Math.round(capacity(xs)*.6),20);
 if(!p){
  let group=byActivity.length>=2?byActivity:around;
  const enough=group.length>=3,base=enough?minutesFrom(group):15;
  return {minutes:recovery().light?Math.floor(base*.8):base,level:null,n:0,reason:enough?'Rustige start op basis van duur en inspanning bij '+group.length+(group===byActivity?' sessies met deze activiteit.':' recente cardiosessies.')+' Niveau zelf kiezen voor dit profiel.':'Nieuw profiel. Rustig beginnen en het niveau zelf kiezen.'}
 }
 let minutes=+p.minutes,level=p.resistance??null;
 const peers=own.filter(x=>(x.resistance??null)===(p.resistance??null)&&(x.incline??null)===(p.incline??null)&&age(x)<60&&Math.abs(x.minutes-p.minutes)<=p.minutes*.15).slice(-3);
 const easy=peers.length===3&&peers.every(x=>x.rpe<=5);
 const oldest=peers[0];
 const hrRise=oldest&&p.heart>0&&oldest.heart>0&&p.heart>oldest.heart+10&&p.minutes===oldest.minutes&&p.distance===oldest.distance&&p.watts===oldest.watts;
 const comparable=peers.filter(x=>x.minutes===p.minutes&&x.distance>0);
 const slowing=comparable.length>=2&&p.distance>0&&p.distance<comparable[0].distance*.95;
 let reason='Behoud de laatste duur en instelling.';
 if(recovery().light||age(p)>28){minutes=Math.max(1,Math.floor(minutes*.8));reason='Rustig hervatten wegens herstel of een langere pauze.'}
 else if(peers.slice(-2).length===2&&peers.slice(-2).every(x=>x.rpe>=8)){minutes=Math.max(1,Math.floor(minutes*.9));reason='Tweemaal zwaar bij deze instelling. Kortere duur.'}
 else if(hrRise||slowing)reason='Stabiel houden. '+(hrRise?'De gemeten hartslag lag hoger bij dezelfde geregistreerde belasting.':'Minder afstand bij dezelfde duur.');
 else if(easy){
  if(level!==null&&peers.every(x=>x.minutes>=30&&x.rpe<=4)){level=+level+1;reason='Drie lichte sessies. Houd de duur gelijk en probeer één niveau hoger.'}
  else {minutes+=Math.max(1,Math.round(minutes*.05));reason='Drie lichte sessies. Alleen de duur stijgt.'}
 }
 const others=around.filter(x=>x.id!==e.id);
 if(others.length>=4&&byActivity.length>=2){
  const ownEffort=mean(byActivity.map(x=>+x.rpe)),other=mean(others.map(x=>+x.rpe));
  if(ownEffort>other+1&&(minutes>p.minutes||level>p.resistance)){minutes=+p.minutes;level=p.resistance??null;reason='Deze activiteit voelt doorgaans zwaarder. Houd de duur aan.'}
  if(!easy&&peers.length>=2&&peers.every(x=>x.rpe<=6)&&p.rpe<=5&&!hrRise&&!slowing&&age(p)<14&&capacity(others)>minutes*1.25&&minutes===p.minutes&&ownEffort<=other+1&&!recovery().light){
   minutes++;reason='Andere recente cardio en je eigen inspanning laten ruimte voor één minuut extra.'
  }
  reason+=' Vergelijking met '+others.length+' andere cardiosessies op duur en ervaren inspanning.'
 }
 return {p,minutes,level,n:own.length,reason:reason+' '+peers.length+' recente metingen met vergelijkbare duur, hetzelfde apparaat, programma en niveau.'}
}
function mobility(e){
 const raw=last(e.id),blocked=pain(raw);
 let note='',target=e.target;
 if(blocked)return {blocked:true,note:'Pijn gemeld. Beoordeel dit eerst.'};
 if(!pref('mob')||e.autoProgress===false)return {note:'Basisinstelling zonder aanpassingen.',target};
 const xs=rows310().filter(x=>x.id===e.id&&x.mobSets?.length&&useful(x)&&!pain(x)&&(!x.mobInfo374||JSON.stringify(x.mobInfo374)===JSON.stringify(snapshot374(e)))).slice(-4);
 const sets=xs.map(x=>x.mobSets.filter(s=>s.done!==false&&s.feeling!=='pain'));
 const values=sets.map(a=>a.map(s=>s.values||[]));
 if(['reps','hold'].includes(e.kind)&&!test374(e)){
  let prev=values.at(-1)?.flat().filter(x=>+x>0).map(Number);
  if(prev?.length){
   const amount=Math.min(...prev);
   target=amount;
   if(sets.at(-1).some(s=>s.feeling==='hard'))target=Math.max(1,Math.floor(amount*.85));
   else if(sets.length>=3&&sets.slice(-3).every(a=>a.length&&a.every(s=>s.feeling==='easy')))target=Math.min(Math.max(amount,Math.round((e.target||amount)*1.5)),amount+(e.kind==='hold'?5:1));
   note='Voorstel · '+target+(e.kind==='hold'?' sec':' herhalingen')+(target>amount?' na drie lichte uitvoeringen.':target<amount?' na veel spanning.':' op basis van de laatste uitvoering.')
  }
 }else note='Meet je huidige bereik. Dit staat los van de duur van een oefening.';
 const obs=sets.map(a=>a[0]).filter(Boolean).map(s=>['quality','reach'].includes(e.kind)?s.quality:s.values).filter(a=>a?.length&&a.every(x=>x!==''&&x!=null&&isFinite(+x)));
 if(obs.length>=3&&e.bilateral&&[1,-1].some(d=>obs.slice(-3).every(a=>(a[0]-a[1])*d>0)))note+=' Bij drie metingen bleef '+(+obs.at(-1)[0]<+obs.at(-1)[1]?'links':'rechts')+' achter.';
 if(obs.length>=4&&obs.every(x=>x.join()===obs[0].join()))note+=' Vier gelijke metingen. Controleer de uitvoering of probeer een variant.';
 return {target,note,blocked:false}
}
function support(model,library,options,ad){
 if(!pref('skill'))return model;
 const fav=S.performance36?.skillFav?.value||[],goals=S.performance36?.goals?.value||[],boosts={...model.boosts};
 let index=new Map(library.map(x=>[x.skill37,x]));
 for(let n of Object.values(Skills37.by)){
  const goal=fav.includes(n.key)||goals.some(g=>g.skill37===n.id&&+g.priority>0);
  const x=index.get(n.id),struggle=x?.state37==='try'&&skillHint(x).startsWith('Twee');
  if(!goal&&!struggle)continue;
  const ids=new Set();
  for(let a=n;a;a=Skills37.by[a.parent]){
   ids.add(a.id);if(a.mob)ids.add(a.mob);
   const ex=index.get(a.id);
   if(ex?.state37==='now')break
  }
  for(const s of Object.values(Skills37.by))if(s.mobility&&ids.has(s.ref))ids.add(s.id);
  for(const id of ids){
   const row=index.get(id);if(!row||!ad[row.id]||row.auto===false||row.autoProgress===false||!['mob','now'].includes(row.state37))continue;
   boosts[row.id]=Math.max(boosts[row.id]||0,row.cat==='mob'?2.5:3);
   ad[row.id].note=(ad[row.id].note||'')+' Ondersteunt '+n.name+'.'
  }
 }
 return {...model,boosts}
}
function control(k){
 const key='a310.'+k,before=S.performance36;
 S.performance36={...before,[key]:{value:!pref(k),at:Math.max(Date.now(),(before?.[key]?.at||0)+1)}};
 if(save()===false)S.performance36=before;
 panel()
}
const effectsR3={
 strength:'Uit geeft basisadvies zonder extra aanpassingen bij stagnatie of terugval.',
 rest:'Uit houdt de ingestelde rust aan, ook als je in latere sets minder herhalingen haalt.',
 peers:'Uit laat prestaties bij verwante oefeningen buiten het persoonlijke krachtadvies.',
 recovery:'Uit gebruikt een vaste schatting van 48 uur. De geregistreerde inspanning verandert de weging van een set dan niet.',
 cardio:'Uit gebruikt het standaardadvies voor de activiteit zonder de extra persoonlijke bijsturing.',
 mob:'Uit houdt de ingestelde duur of herhalingen aan bij volgende mobiliteitsoefeningen.',
 skill:'Uit stopt extra aanwijzingen bij proeftrainingen en de extra voorkeur voor ondersteunende oefeningen. Je skillkaart blijft behouden.'
};
function panel(){
 $('title').textContent='Trainingsadvies';
 v.innerHTML='<section><h2>Persoonlijke modellen</h2><p>Aanpassingen gelden voor nieuwe adviezen. Je eerdere prestaties blijven bewaard. Per oefening kun je automatische progressie ook geheel uitschakelen via Oefeningenbeheer. Een pijnmelding blijft altijd zichtbaar.</p>'+
 Object.entries(switches).map(([k,label])=>'<label class="row310"><span>'+label+'<small class="modelR3">'+effectsR3[k]+'</small></span><input type="checkbox" '+(pref(k)?'checked':'')+' onchange="Adaptive310.control(\''+k+'\')"></label>').join('')+
 '<p class="muted">Afwijkende sessies blijven meetellen voor de feitelijke belasting. Bewust lichter, weinig tijd, ander apparaat en terug na pauze blijven buiten de prestatievergelijking. Slechte slaap, weinig energie en spierpijn tellen mee voor herstel. Vrije tekst wordt niet geanalyseerd.</p><button class="full alt" onclick="show(4)">Terug naar Meer</button></section>'
}
return {library,pref,tags,noteKey,note,flags,key,useful,pain,batch,rows:rows310,score:score310,filtered,model,recovery:recovery310,transfer,strength,cardio,mobility,skillHint,support,panel,control}
})();
