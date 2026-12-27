/* Smart Training 3.5 – pure planning core; no storage or DOM access. */
(function(root){'use strict';
const forms=['Kracht','Calisthenics','Cardio','Mobiliteit'];
const num=(x,d=0)=>Number.isFinite(+x)&&x!==null&&x!==''?+x:d;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const form=e=>e.cat==='cardio'?'Cardio':e.cat==='mob'?'Mobiliteit':['body','static'].includes(e.type)?'Calisthenics':'Kracht';
const map=e=>e.map||{};
const overlap=(a,b)=>Object.entries(map(a)).reduce((s,[m,w])=>s+w*num(map(b)[m]),0);
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296};
function historyStats(history,now){const windows={};for(const d of [2,7,14,28])windows[d]={muscles:{},forms:{}};const byId={};for(const h of history||[]){const age=(now-Date.parse(h.date))/86400000;if(!Number.isFinite(age)||age<0)continue;for(const e of h.entries||[]){(byId[e.id]??=[]).push({...e,date:h.date});const f=e.type==='cardio'?'Cardio':e.type==='mobility'?'Mobiliteit':form(e);const sets=e.setData?e.setData.filter(s=>!s.warm&&s.done!==false&&num(s.reps)>0): (e.reps||[]).map(reps=>({reps,effort:e.effort}));const effort=s=>({easy:.75,normal:1,hard:1.25,pain:1.25}[s.effort]||1);const units=f==='Cardio'?num(e.minutes)*num(e.rpe,5)/10:f==='Mobiliteit'?(e.mobMode==='test'?0:(e.mobSets||[]).length):sets.reduce((a,s)=>a+effort(s),0);for(const d of [2,7,14,28])if(age<d){const w=windows[d];w.forms[f]=(w.forms[f]||0)+units;for(const [m,v] of Object.entries(map(e)))w.muscles[m]=(w.muscles[m]||0)+units*v;}}}for(const a of Object.values(byId))a.sort((x,y)=>Date.parse(x.date)-Date.parse(y.date));return {windows,byId};}
function plan(input){const p={...input};const now=num(p.now,Date.now()),budget=num(p.minutes),allowed=p.allowed||forms,required=[...new Set(p.required||[])],avoid=p.avoid||[],warnings=[],items=[];if(!['home','gym','out'].includes(p.location)||budget<5||!['low','normal','high'].includes(p.energy))throw Error('Ongeldige locatie, tijd of energie');const stats=historyStats(p.history,now),lib=p.library||[],ad=p.advice||{},prefs=p.preferences||{},warmupCost=p.warmupDone?0:Math.min(5,Math.floor(budget*.15));
const needsWarmup=f=>['Kracht','Calisthenics'].includes(f);
let used=0,warmup=0;
const excludedIds=new Set(p.excludeIds||[]);const factor=p.energy==='low'||p.intensity==='low'?.67:p.energy==='high'||p.intensity==='high'?1.15:1;
function focusMatch(e){const f=p.focus||'Automatisch',m=Object.keys(map(e));if(f==='Automatisch'||f==='Full body')return true;if(f==='Conditie')return form(e)==='Cardio';if(f==='Herstel')return form(e)==='Mobiliteit'||form(e)==='Cardio';if(f==='Skills')return form(e)==='Calisthenics';const patterns={'Bovenlichaam':/borst|rug|schouder|arm|bicep|tricep|lat|trapez/i,'Onderlichaam':/quad|hamstring|bil|glute|adduct|abduct|kuit|scheen|leg|calf/i,Push:/borst|schouder|tricep/i,Pull:/rug|bicep|lat|trapez/i,Armen:/arm|bicep|tricep/i,Core:/core|buik|romp|abs/i,Benen:/quad|hamstring|bil|glute|kuit/i};return m.some(x=>(patterns[f]||new RegExp(f.replace(/[^\p{L} ]/gu,''),'i')).test(x));}
function eligible(e,manual=false){return e&&!excludedIds.has(e.id)&&e.active!==false&&(manual||e.auto!==false)&&e.locations?.includes(p.location)&&allowed.includes(form(e))&&!avoid.some(m=>num(map(e)[m])>=.5)&&!(e.cat==='mob'&&(/measurement|meting|test/i.test(e.purpose||'')||e.id.startsWith('t')))&&!ad[e.id]?.blocked;}
function make(e,override={}){const f=form(e),a=ad[e.id]||{},strength=f==='Kracht'||f==='Calisthenics',sets=strength?clamp(Math.round(num(a.sets,num(e.sets,3))*factor),1,6):f==='Mobiliteit'?clamp(Math.round(num(e.setCount,2)*factor),1,5):1;const minutes=f==='Cardio'?clamp(Math.round(num(a.minutes,15)*factor),5,60):null;const item={rest310:a.rest310||0,itemId:'plan:'+e.id,exerciseId:e.id,name:e.name,form:f,sets,minutes,target:a.target??e.min??e.target??null,weight:a.weight??e.weight??null,resistance:a.level??null,device:a.p?.device??'',program:a.p?.program??'',effort:p.energy==='low'||p.intensity==='low'?'easy':'normal',map:{...map(e)},family:e.family||'',...override};item.estimatedMinutes=api.estimate(item,e,p.timings);return item;}
function score(e){const f=form(e),recent=Math.max(0,...Object.entries(map(e)).map(([m,w])=>num(stats.windows[2].muscles[m])*w)),native=ad[e.id]?.recovery;const cardioLoad=f==='Cardio'?num(stats.windows[2].forms.Cardio):0;const tier=Math.max(ad[e.id]?.personalWindow?0:recent>=3?2:recent>=1.5?1:0,native===2?2:native===1?1:0,cardioLoad>=45?2:cardioLoad>=20?1:0);const ms=Object.entries(map(e));const balance=ms.length?ms.reduce((s,[m,w])=>s+w*(4/(1+num(stats.windows[14].muscles[m]))+2/(1+num(stats.windows[28].muscles[m]))+1/(1+num(stats.windows[7].muscles[m]))),0)/Math.max(1,ms.reduce((s,x)=>s+x[1],0)):5/(1+num(stats.windows[14].forms[f]));const past=stats.byId[e.id]||[],reasons=[];reasons.push(tier?'Recente primaire/secundaire belasting: '+(tier===2?'zwaar belast':'beperkt inzetbaar'):past.length||ms.some(([m])=>stats.windows[28].muscles[m])?'Geen hoge recente spierbelasting':'Beperkte historie; voorzichtig voorstel');if(balance>3)reasons.push('Relatief weinig recente trainingsaandacht');if(past.length)reasons.push('Eigen trainingshistorie beschikbaar');if(ad[e.id]?.note||ad[e.id]?.reason)reasons.push(ad[e.id].note||ad[e.id].reason);if(e.group!==undefined)reasons.push('Huidige skillprogressie uit bibliotheek');if(focusMatch(e)&&p.focus&&p.focus!=='Automatisch')reasons.push('Past bij gekozen focus');if(num(prefs[e.id])>0)reasons.push('Je kiest deze oefening vaker op deze locatie.');
if(num(prefs[e.id])<0)reasons.push('Je hebt deze oefening hier vaker vervangen of verwijderd.');
if(p.boosts?.[e.id])reasons.push('Past bij je doel of gekozen spiergroep.');
const timing=p.timings?.[e.id];
if(timing?.count>=3)reasons.push('Persoonlijke '+(f==='Cardio'?'extra tijd':'tijd per set')+' op basis van '+timing.count+' vergelijkbare trainingen.');
const planned=p.schedule39?.loads;
const reserve=planned?Math.min(3,2.4*Math.max(0,...Object.entries(map(e)).map(([m,w])=>w*num(planned[m])),f==='Cardio'?num(planned.Cardio):0)):0;
if(reserve>0)reasons.push('Ook in je planning. Bij gelijk herstel hebben andere spiergroepen of trainingsvormen voorrang.');
const duplicate=items.reduce((s,i)=>s+overlap(e,i)*.8+(e.family&&e.family===i.family?3:0),0);return {tier,reasons,value:balance+num(p.boosts?.[e.id])+(past.length?1:0)+clamp(num(prefs[e.id]),-2,2)+(focusMatch(e)?2:-3)-reserve-duplicate+hash(`${p.seed||0}:${e.id}`)*1.5};}
function add(e,override={},force=false,limit=budget){let i=make(e,override),s=score(e);i.reasons=s.reasons;i.recovery=s.tier;
const extra=!warmup&&needsWarmup(i.form)?warmupCost:0;
if(!force){while(used+extra+i.estimatedMinutes>limit&&(i.form==='Cardio'?i.minutes>5:i.sets>1)){i=make(e,{...i,...(i.form==='Cardio'?{minutes:i.minutes-1}:{sets:i.sets-1})});i.reasons=s.reasons;i.recovery=s.tier;}if(used+extra+i.estimatedMinutes>limit)return false;}
warmup+=extra;items.push(i);used+=extra+i.estimatedMinutes;return true;}
for(const fixed of p.fixed||[]){const e=lib.find(x=>x.id===fixed.exerciseId);if(!eligible(e,true)){warnings.push('Vastgezette oefening niet beschikbaar: '+fixed.exerciseId);continue;}add(e,{...fixed,locked:true},true);}
const candidates=()=>lib.filter(e=>eligible(e)&&!items.some(i=>i.exerciseId===e.id));function choose(list){return list.map(e=>({e,...score(e)})).sort((a,b)=>a.tier-b.tier||b.value-a.value||a.e.id.localeCompare(b.e.id));}
// Reserve the cheapest valid dose of every outstanding form before expanding
// any of them. A common warm-up is charged once, only when strength is chosen.
const pending=required.filter(f=>!items.some(i=>i.form===f)).map(f=>{
  const rows=candidates().filter(e=>form(e)===f);
  const minimum=Math.min(...rows.map(e=>make(e,f==='Cardio'?{minutes:5}:{sets:1}).estimatedMinutes));
  return {f,rows,minimum};
});
const cost=list=>list.reduce((sum,r)=>sum+r.minimum,0)+
  (!warmup&&list.some(r=>needsWarmup(r.f))?warmupCost:0);
// At most four forms. Pick a feasible subset with maximal coverage, breaking
// ties in the user's order. An unavailable form never blocks the others.
let chosen=[];
for(let mask=1;mask<(1<<pending.length);mask++){
  const group=pending.filter((r,i)=>mask&(1<<i));
  if(group.length>chosen.length&&cost(group)+used<=budget)chosen=group;
}
for(const row of pending){
  let ok=false;
  if(chosen.includes(row)){
    const rest=chosen.slice(chosen.indexOf(row)+1);
    const reserve=cost(rest)-(!warmup&&needsWarmup(row.f)&&rest.some(r=>needsWarmup(r.f))?warmupCost:0);
    for(const {e} of choose(row.rows))if(add(e,{},false,budget-reserve)){ok=true;break}
  }
  if(!ok)warnings.push('Verplichte trainingsvorm niet haalbaar: '+row.f);
}
while(used<budget&&items.length<20){let ok=false;for(const {e,tier} of choose(candidates().filter(e=>focusMatch(e)||!p.focus||p.focus==='Automatisch'))){if(tier===2&&p.focus!=='Automatisch'&&p.focus!=='Full body'&&p.focus!=='Herstel'&&p.focus&&focusMatch(e)){/* explicit focus may override recovery */}else if(tier===2)continue;if(add(e)){ok=true;break;}}if(!ok)break;}
const order={'Calisthenics':0,'Kracht':1,'Cardio':2,'Mobiliteit':3};items.sort((a,b)=>order[a.form]-order[b.form]);if(used>budget)warnings.push('Vastgezette oefeningen overschrijden beschikbare tijd');if(!items.length)warnings.push('Geen passende oefeningen binnen de gekozen voorwaarden');if(items.some(i=>i.recovery===2))warnings.push('Hoge recente belasting: beoordeel herstel voordat je begint');return {items,warmupMinutes:warmup,estimatedMinutes:used,warnings,unfulfilled:required.filter(f=>!items.some(i=>i.form===f)),stats:stats.windows};}
function estimate(i,e,timings={}){const base=i.rest310===120?3.1:i.form==='Mobiliteit'?1.5:e?.type==='static'?1.8:2.6;const t=timings[i.exerciseId];return i.form==='Cardio'?Math.ceil(num(i.minutes)+(t?.count>=3?clamp(num(t.extra,1),0,5):1)):Math.ceil(num(i.sets)* (t?.count>=3?clamp(num(t.perSet,base),.5,8):base)+1)}
const api={plan,historyStats,form,estimate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SmartPlanner=api;
})(typeof globalThis!=='undefined'?globalThis:this);
