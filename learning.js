/* Smart Training 3.5. Derive a disposable model from completed history.
   No absolute timer anchors or cached scores in history. */
(function(root){
'use strict';
const DAY=86400000, clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const dict=()=>Object.create(null);
const median=xs=>{
  const a=[...xs].sort((a,b)=>a-b), mid=Math.floor(a.length/2);
  return a.length%2?a[mid]:(a[mid-1]+a[mid])/2;
};
function variant(e){
  if(e.cat==='cardio'||e.type==='cardio')return JSON.stringify(['cardio',e.device||'',e.program||'']);
  if(e.cat==='mob'||e.type==='mobility')return JSON.stringify(['mob',e.kind||'',!!e.bilateral]);
  return JSON.stringify([e.type,e.registration||'',e.level??null]);
}
function base(e){return e.cat==='mob'?1.5:e.type==='static'?1.8:2.6}
function units(e){
  if(e.type==='cardio')return +e.minutes;
  return e.mobSets?.length??e.reps?.length??0;
}
function unsafe(e){
  return ['pain','failed'].includes(e.effort)||e.mobSets?.some(s=>s.feeling==='pain')||
    e.setData?.some(s=>['pain','failed'].includes(s.effort));
}
// Only the original suggestion in a chain A -> B -> C can receive a negative vote.
function choose(old,live=false,partial=false){
  const from=partial?null:old?.choice?.from??(old&&!old.choice?old.exerciseId:null);
  return {action:live?'alternative':old?'replace':'add',from};
}
function observe(x,entry,omitted){
  const {plan:p,native:n}=x;
  const choice=p.choice||{action:p.locked?'pin':'suggested'};
  const count=units(entry);
  const complete=!omitted&&!x.invalidTime&&!unsafe(entry)&&count>0&&
    !entry.setData?.some(s=>s.warm||!(+s.reps>0))&&!entry.reps?.some(r=>!(+r>0));
  return {id:entry.id,action:choice.action,from:choice.from||null,locked:!!p.locked,
    variant:entry.type==='cardio'?variant(entry):x.variant||variant(n),
    activeMs:Math.round(x.activeMs||0),units:count,complete,
    planned:p.form==='Cardio'?p.minutes:p.sets,edited:!!p.edited,moved:!!p.moved};
}
function sample(o,e){
  if(!o.complete||o.units!==units(e)||!(o.units>0)||unsafe(e)||
    !Number.isFinite(o.activeMs)||o.activeMs<=0)return null;
  const minutes=o.activeMs/60000;
  if(e.type==='cardio'){
    // Keep prescribed exercise minutes intact. Learn only measured extra time.
    const extra=minutes-o.units;
    return variant(e)===o.variant&&extra>=0&&extra<=6?extra:null;
  }
  const pace=minutes/o.units;
  return pace>=.25&&pace<=8?pace:null;
}
function derive(state,library,location,now=Date.now()){
  const resets=state.planner?.resetAt||{}, deleted=new Set(state.deletedHistory||[]);
  const eligible=new Map(library.map(e=>[e.id,e])), sessions=new Map();
  const preferences=dict(),timings=dict(),choices=dict();
  for(const h of state.history||[]){
    const data=h.smartLearning, end=Date.parse(h.date), start=Date.parse(h.startedAt);
    if(!h.mixedId||data?.version!==1||deleted.has(h.id)||h.place!==location||
       !Number.isFinite(start)||!Number.isFinite(end)||end>now||end<start||now-end>180*DAY||
       !Array.isArray(data.observations)||!h.entries?.length)continue;
    let group=sessions.get(h.mixedId);
    if(!group){
      group={end,votes:dict(),done:new Set(),paces:dict(),records:new Set()};
      sessions.set(h.mixedId,group);
    }
    if(group.records.has(h.id))continue;
    group.records.add(h.id);
    // A training that began before a reset must not teach the new model.
    // Older checkpoints only have start times. New sessions carry the last
    // observed reset per signal, so different device clocks cannot undo it.
    const current=k=>data.epochs?(data.epochs[k]||0)===(resets[k]||0):start>(resets[k]||0);
    const canVote=current('preferences'),canTime=current('timings');
    if(canVote&&Array.isArray(data.removed)){
      for(const id of data.removed)if(eligible.has(id)&&start>(state.performance36?.["resetpref"+location+id]?.value||0))group.votes[id]??=-.45;
    }
    const available=[...h.entries];
    for(const o of data.observations){
      const index=available.findIndex(e=>e.id===o?.id);
      if(index<0)continue;
      const [e]=available.splice(index,1);
      group.done.add(e.id);
      if(unsafe(e)||!eligible.has(e.id))continue;
      const reset36=k=>state.performance36?.['reset'+k+location+e.id]?.value||0;
      if(canVote&&start>reset36('pref')&&['pin','replace','add','alternative'].includes(o.action)){
        group.votes[e.id]=o.action==='pin' ? .55 : 1;
        if(start>(state.performance36?.["resetpref"+location+o.from]?.value||0)&&o.from&&o.from!==e.id&&eligible.has(o.from)&&!(group.votes[o.from]>0))
          group.votes[o.from]=-.8;
      }
      if(canTime&&start>reset36("time")&&!h.editedAt&&o.variant===variant(eligible.get(e.id))){
        const value=sample(o,e);
        if(value!==null)(group.paces[e.id]??=[]).push(value);
      }
    }
  }
  const times=dict();
  for(const g of [...sessions.values()].sort((a,b)=>b.end-a.end)){
    for(const [id,v] of Object.entries(g.votes)){
      if(v<0&&g.done.has(id))continue;
      const c=choices[id]??={positive:0,negative:0,score:0};
      c[v>0?'positive':'negative']++;
      c.score+=v*Math.pow(.5,(now-g.end)/(45*DAY));
    }
    for(const [id,values] of Object.entries(g.paces)){
      const arr=times[id]??=[];
      if(arr.length<9)arr.push(median(values));
    }
  }
  for(const [id,c] of Object.entries(choices)){
    // Require repeated evidence. Never affect the recovery tier.
    if(c.positive+c.negative>=2&&Math.abs(c.score)>=.35)
      preferences[id]=clamp(c.score*.65,-2,2);
  }
  for(const [id,values] of Object.entries(times)){
    const e=eligible.get(id), count=values.length, cardio=e.cat==='cardio';
    const initial=cardio?1:base(e), weight=count/(count+3);
    const center=clamp(median(values),cardio?0:initial*.5,cardio?5:initial*2);
    const adjusted=count<3?initial:initial+(center-initial)*weight;
    timings[id]={count,...(cardio?{extra:adjusted}:{perSet:adjusted})};
  }
  return {preferences,timings,choices};
}
// Clock anchors stay in this closure. A reload cannot accrue offline time.
function clock(now,onMeasured,wallTime=false){
  let current=null,last=0;
  function flush(){
    if(!current)return;
    const t=now(),delta=t-last;
    last=t;
    if(!Number.isFinite(delta)||delta<0||delta>(wallTime?86400000:30000)){
      current.invalidTime=true;
      return;
    }
    current.activeMs=(current.activeMs||0)+delta;
    if(onMeasured)onMeasured(delta);
  }
  function select(target){
    flush();
    current=target;
    last=now();
  }
  return {flush,select,running:()=>!!current};
}
const api={derive,variant,observe,choose,clock};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.Learning35=api;
})(globalThis);
