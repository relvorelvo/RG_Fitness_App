/* RG Fitness 3.11. Coaching has no stored scores. Only explicit preferences and feedback sync. */
const Coach311=(()=>{
'use strict';
const A=Adaptive310, C=Schedule39, forms=['Kracht','Calisthenics','Cardio','Mobiliteit'];
const get=(k,f)=>S.performance36?.['pc311.'+k]?.value??f;
const label={home:'Thuis',gym:'Gym',out:'Buiten'}, fmt=x=>Number(x).toLocaleString('nl-NL',{maximumFractionDigits:2});
const iso=t=>{const d=new Date(t);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const date=d=>new Date(d+'T12:00:00').toLocaleDateString('nl-NL',{day:'numeric',month:'short',year:'numeric'}).replaceAll('.','');
const gap=(d,f)=>Math.round((Date.parse(d)-Date.parse(f))/DAY);
const sum=a=>a.reduce((s,n)=>s+(+n||0),0);
const med=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n?(s[(n-1)>>1]+s[n>>1])/2:0};
const kind=e=>e.type==='cardio'?forms[2]:e.mobSets?forms[3]:e.type==='weight'?forms[0]:forms[1];
const group=(xs,key)=>{const m=new Map();for(const x of xs){const k=key(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return [...m.values()]};
const distinct=(xs,id)=>[...new Map(xs.map(x=>[id(x),x])).values()];
const validDate=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
function saveKey(k,value){
 const key='pc311.'+k,old=S.performance36;
 S.performance36={...old,[key]:{at:Math.max(Date.now(),(old?.[key]?.at||0)+1),value}};
 if(!save()){S.performance36=old;return false}return true
}
function sessions(){
 return sessions35().map(records=>{
  const h=records[0],t=Date.parse(h.date);
  if(!Number.isFinite(t)||t>Date.now())return null;
  const day=iso(t),sid=A.noteKey(h),place=h.place||({Thuis:'home',Gym:'gym',Buiten:'out'})[h.type]||'?';
  const entries=records.flatMap(r=>(r.entries||[]).filter(x=>!Log125.measurement(x,r)).map(x=>({...classify361(x),time:t,date:h.date,day,sid,place,rid:r.id,tags310:A.flags(h)})))
    .filter(x=>x.type==='cardio'?x.minutes>0:x.mobSets?x.mobSets.some(s=>s.done!==false):workSets(x).length||x.setData?.some(s=>s.done&&!s.warm));
  return entries.length?{day,t,sid,place,entries,ms:Log125.time(records).duration}:null
 }).filter(Boolean).sort((a,b)=>a.t-b.t)
}
function select(xs,opt={}){
 const today=C.today(),mode=opt.mode||'28',site=opt.site||'';
 const a=site?xs.filter(h=>h.place===site):xs;
 if(mode==='ten'){
  let cur=a.slice(-10);
  return {mode,site,cur,prior:a.slice(-20,-10),from:cur[0]?.day||today,to:cur.at(-1)?.day||today}
 }
 let from=mode==='custom'?opt.from:C.add(today,1-(+mode||28)),to=mode==='custom'?opt.to:today;
 if(!validDate(from)||!validDate(to)||from>to||to>today||from<'1900-01-01')throw Error('Kies een geldige periode tot en met vandaag.');
 let prev=C.add(from,-gap(to,from)-1);
 return {mode,site,from,to,partial:!xs.length||xs[0].day>prev,cur:a.filter(h=>h.day>=from&&h.day<=to),prior:a.filter(h=>h.day>=prev&&h.day<from)}
}
function counts(xs){
 const result={sessions:xs.length,days:new Set(xs.map(h=>h.day)).size,measured:xs.filter(h=>h.ms>0).length,
  minutes:Math.round(sum(xs.map(h=>h.ms))/60000),muscles:{},forms:{}};
 for(const f of forms){
  const en=xs.flatMap(h=>h.entries.filter(e=>kind(e)===f));
  const n=new Set(en.map(x=>x.sid)).size;
  result.forms[f]={n,amount:sum(en.map(e=>e.type==='cardio'?e.minutes:e.mobSets?e.mobSets.filter(s=>s.done!==false).length:workSets(e).length)),unit:f==='Cardio'?'min':f==='Mobiliteit'?'oefensets':'werksets'};
  if(f===forms[0]||f===forms[1])for(const e of en)for(const [m,w] of Object.entries(e.map||{})){
    if(!muscles.includes(m)||!(w>0))continue;
    result.muscles[m]=(result.muscles[m]||0)+w*workSets(e).length
  }
 }
 return result
}
const good=e=>A.useful(e)&&!A.pain(e)&&e.effort!=='failed'&&!e.setData?.some(s=>s.done!==false&&!s.warm&&s.effort==='failed');
const profile=(e,unit='')=>JSON.stringify([e.id,e.unit,e.sideMode,A.key(e),e.device||'',e.program||'',unit==='niveau'?'':e.resistance??'',e.incline??'',e.mobMode,e.mobInfo374?.kind,e.mobInfo374?.bilateral,e.mobInfo374?.qualityOptions]);
const describe=e=>[e.name,e.device,e.program,e.resistance!=null?'niveau '+e.resistance:'',e.incline!=null?'helling '+e.incline:''].filter(Boolean).join(' · ');
const unit=e=>e.type==='static'?'sec':e.registration==='distance'?'m':'herh.';
const point=(e,v)=>({day:e.day,sid:e.sid,rid:e.rid,v:+v});
function metrics(xs){
 const all=[];
 for(const a of group(xs.filter(good),profile)){
  const e=a.at(-1),f=kind(e);
  function collect(key,measure,u,context,type){
   for(const g of group(a,key)){
    const pts=distinct(g.map(x=>point(x,measure(x))).filter(p=>Number.isFinite(p.v)&&p.v>=0),p=>p.sid);
    if(!pts.length)continue;
    const last=g.findLast(x=>x.rid===pts.at(-1).rid);
    const delta=pts.at(-1).v-pts[0].v;
    all.push({e:last,f,pts,u,context:context(last),type,delta,from:pts[0].v,to:pts.at(-1).v,day:last.day})
   }
  }
  if(e.type==='cardio'){
   collect(x=>x.minutes,x=>x.distance>0?x.distance:NaN,'km',x=>fmt(x.minutes)+' min','distance');
   collect(x=>x.speed>0?Math.round(x.speed*10):'free',x=>x.minutes,'min',x=>x.speed>0?fmt(x.speed)+' km/u':'duur','time')
  }else if(e.mobSets){
   const m=e.mobInfo374||mobilityCatalog.find(z=>z.id===e.id);
   let u={cm:'cm',reps:'herh.',hold:'sec'}[m?.kind];
   if(u)collect(()=>0,x=>{
    const v=x.mobSets.filter(s=>s.done!==false).map(s=>s.values).filter(v=>v?.length&&v.length===(m.bilateral?2:1)&&v.every(y=>y!==''&&y!=null&&isFinite(+y))).map(v=>Math.min(...v));
    return v.length?Math.max(...v):NaN
   },u,()=>m.bilateral?'beste set · laagste kant':'beste set','mob')
  }else{
   const ws=x=>workSets(x),kg=x=>ws(x).map(z=>+z.weight||0);
   collect(x=>JSON.stringify([ws(x).length,kg(x)]),x=>ws(x).length?sum(ws(x).map(s=>s.reps)):NaN,unit(e),x=>ws(x).length+' sets'+(x.type==='weight'?' · '+(new Set(kg(x)).size===1?fmt(kg(x)[0])+' kg':'gelijke gewichten') :''),'total');
   if(e.type==='weight'&&e.registration!=='assist'){
    const floor=new Map();
    for(const x of a){
     const n=ws(x).length;
     if(!n)continue;
     floor.set(n,Math.min(floor.get(n)??Infinity,...ws(x).map(s=>+s.reps)))
    }
    collect(x=>ws(x).length,x=>ws(x).length&&kg(x).every(v=>v>0)?Math.min(...kg(x)):NaN,'kg',
      x=>ws(x).length+' × minimaal '+floor.get(ws(x).length)+' '+unit(x)+(x.registration==='weighted'?' · extra gewicht':x.registration==='netassist'?' · netto':''),'weight')
   }
  }
 }
 return all.sort((a,b)=>b.day.localeCompare(a.day)||b.pts.length-a.pts.length)
}
// Pairwise median slopes resist isolated extremes. Ranges are scenario bands, not confidence intervals.
function estimate(series,target){
 const points=distinct(series,p=>p.day).slice(-8),last=points.at(-1),n=points.length;
 const no=why=>({why,n,points});
 if(!n)return no('Nog geen passende meting.');
 if(last.v>=target)return {...no('Streefwaarde gehaald.'),done:true};
 if(n<4)return no('Nog '+(4-n)+' vergelijkbare trainingsdag'+(n<3?'en':'')+' nodig voor een eerste schatting.');
 if(gap(C.today(),last.day)>28)return no('Eerst opnieuw meten na de onderbreking.');
 const slopes=[],gaps=[];
 for(let i=1;i<n;i++){
  gaps.push(gap(points[i].day,points[i-1].day));
  for(let j=0;j<i;j++)slopes.push((points[i].v-points[j].v)/(i-j))
 }
 const rate=med(slopes),pace=med(gaps);
 if(Math.max(...gaps)>35||rate<=0||last.v<=points[0].v||last.v<points[n-2].v||last.v<=points[n-3].v||slopes.filter(a=>a>0).length<slopes.length*.55)return no('De ontwikkeling is nog te wisselend of vlak.');
 const center=(target-last.v)/rate;
 if(center>40)return no('Dit doel ligt te ver weg voor een bruikbare schatting.');
 const lo=Math.max(1,Math.floor(center*.8)),hi=Math.max(lo+1,Math.ceil(center*1.25));
 return {n,points,lo,hi,pace,rate,why:'Naar schatting '+lo+'–'+hi+' vergelijkbare trainingen.'}
}
function forecastGoals(entries,goals,lib){
 return goals.map(g=>{
  const matches=entries.filter(x=>D36.matchGoal(g,x)),e=matches.at(-1);
  const pts=matches.filter(good).map(x=>({x,v:D36.goalValues(g,x).sort((a,b)=>b-a)[(g.count||1)-1]})).filter(p=>Number.isFinite(p.v));
  const achieved=matches.some(x=>D36.goalValues(g,x).filter(v=>v>=g.value).length>=(g.count||1));
  const comparable=x=>JSON.stringify([profile(x,g.unit),x.type==='weight'&&g.unit!=='kg'?workSets(x).map(s=>+s.weight):null]);
  const series=pts.filter(p=>comparable(p.x)===comparable(e)).map(({x,v})=>point(x,v));
  const result=achieved?{done:true,why:'Doel behaald.'}:g.unit==='positie'||g.registration==='assist'?{why:'Gebruik de meetwaarden om dit doel te volgen.'}:estimate(series,g.value);
  if(!achieved&&result.lo&&e&&(!good(e)||series.at(-1)?.rid!==e.rid)){
   delete result.lo; delete result.hi; result.why='De laatste uitvoering viel buiten de voorwaarden. Meet eerst opnieuw.'
  }
  const remain=validDate(g.until)?gap(g.until,C.today()):null;
  let timing='',late=false;
  if(!achieved&&remain!=null){
   if(remain<0){late=true;timing='De streefdatum is voorbij.'}
   else if(result.lo){
    const slots=Math.floor((remain+Math.min(result.pace,gap(C.today(),series.at(-1).day)))/result.pace);
    late=slots<result.lo;
    timing=(late?'Krap bij je huidige ritme.':slots>=result.hi?'Haalbaar bij je huidige ritme.':'De datum valt binnen de geschatte marge.')+' Circa '+slots+' trainingsmomenten tot de streefdatum bij één keer per '+result.pace+' dag'+(result.pace===1?'':'en')+'.'
   }else timing='De haalbaarheid is nog onzeker.'
  }
  let target=lib.find(x=>g.skill37?x.skill37===g.skill37:x.id===g.exercise);
  if(target?.skill37&&['lock','try'].includes(target.state37)){
   let n=Skills37.by[target.skill37];
   while(n&&target?.state37!=='now'){n=Skills37.by[n.parent];target=n&&lib.find(x=>x.skill37===n.id)}
  }
  return {g,e,target,result,timing,late,series,description:D36.gTarget(g),stale:!achieved&&(!e||gap(C.today(),e.day)>=14)}
 })
}
function forecastSkills(entries,lib){
 const out=[];
 for(const e of lib.filter(x=>x.active&&x.skill37&&x.state37==='now'&&!Skills37.hidden(Skills37.by[x.skill37])&&x.autoProgress!==false&&x.cat==='strength')){
  const next=lib.filter(x=>x.active&&x.state37==='try'&&x.skill37&&!Skills37.hidden(Skills37.by[x.skill37])&&(e.group!=null?x.group===e.group&&x.level===e.level+1:Skills37.by[x.skill37]?.parent===e.skill37));
  if(!next.length)continue;
  const xs=entries.filter(x=>x.skill37?x.skill37===e.skill37:x.id===e.id&&x.level===e.level).filter(good);
  const series=xs.filter(x=>workSets(x).length>=3).map(x=>point(x,Math.min(...workSets(x).map(s=>s.reps))));
  if(!xs.length&&!next.some(x=>x.count37))continue;
  const result=estimate(series,e.max),missing=e.group!=null&&!mobilityReady(e.group,e.level+1).ok;
  out.push({e,next,series,result,missing,day:xs.at(-1)?.day||''})
 }
 return out.sort((a,b)=>b.day.localeCompare(a.day))
}
const primary=e=>Object.keys(e?.map||{}).sort((a,b)=>e.map[b]-e.map[a])[0];
const muted=id=>{const x=get('hide.'+id);return x&&(x.forever||x.until>C.today())};
const seriesText=m=>m.pts.slice(-5).map(p=>fmt(p.v)).join(' → ')+' '+m.u;
const available=e=>e&&(!e.skill37||!['try','lock'].includes(e.state37))&&e.active&&e.auto!==false&&e.locations?.length&&Skills37.allowed(e)&&!A.pain(last(e.id))&&(e.cat!=='mob'||!test374(e));
function analysis(opt={}){
 return A.batch(()=>{
  const xs=sessions(),sel=select(xs,opt),{cur,prior}=sel,now=counts(cur),prev=counts(prior);
  now.tests=Log125.testCount(S.history.filter(h=>{
    const d=iso(Date.parse(h.date));
    return sel.from&&d>=sel.from&&d<=sel.to&&Date.parse(h.date)<=Date.now()&&(!sel.site||h.place===sel.site)
  }).flatMap(h=>(h.entries||[]).map(e=>Log125.normal(e,h))));
  const local=cur.flatMap(h=>h.entries),all=xs.flatMap(h=>h.entries),lib=libRows();
  const recent=all.filter(x=>gap(C.today(),x.day)<=120);
  const trends=metrics(local),goals=forecastGoals(all,S.performance36?.goals?.value||[],lib),skills=forecastSkills(recent,lib);
  const projections=metrics(recent).filter(m=>['Kracht','Cardio'].includes(m.f)&&m.pts.length>=2&&m.to>0&&!recent.some(x=>x.time>m.e.time&&profile(x)===profile(m.e)))
    .map(m=>{
     const src=lib.find(e=>e.id===m.e.id);
     const increment=m.type==='weight'?(+src?.step||2.5):m.u==='km'?Math.max(.1,Math.round(m.to*.5)/10):m.u==='min'?Math.max(1,Math.round(m.to*.05)):m.u==='m'?5:1;
     const target=+(m.to+increment).toFixed(3);
     return {...m,target,result:estimate(m.pts,target)}
    }).sort((a,b)=>+!!b.result.lo-+!!a.result.lo||b.pts.length-a.pts.length);
  const forecasts=group(projections,m=>profile(m.e)).map(rows=>rows[0]);
  const cards=[],wins=[],rec=A.recovery();
  function add(id,rank,title,short,proof,options={}){
   if(cards.some(c=>c.id===id))return;
   cards.push({id,rank,title,short,proof,...options})
  }
  const elapsed=xs.length?gap(C.today(),xs.at(-1).day):0;
  const reason=conditions(rec);
  if(rec.light)add('recovery',100,'Vandaag liever lichter',reason.text+' Kies een korte, lichte training of neem rust.',[...reason.proof,'Herstel kan meespelen. Je logboek geeft geen uitsluitsel over de oorzaak.'],{light:true,current:true});
  else if(rec.down.length&&reason.proof.length)add('declines',79,'Bekijk je laatste werksets',reason.proof[0],[...reason.proof.slice(1),'Vergelijk de laatste twee prestaties met de twee eerdere. Herstel kan meespelen, net als uitvoering of belasting.'],{current:true,muscle:primary(rec.down[0].e),e:rec.down[0].e});
  if(elapsed>=14)add('break',96,'Pak je ritme rustig op','Je laatste training was '+elapsed+' dagen geleden.',[date(xs.at(-1).day)+' · laatste sessie met geregistreerde prestaties.','Begin korter dan gebruikelijk en beoordeel tijdens de training hoe het gaat.'],{light:true,current:true});
  const dates=distinct(xs,x=>x.day).map(x=>x.day),freq=dates.filter(d=>gap(C.today(),d)<7).length;
  const usual=dates.filter(d=>gap(C.today(),d)>=7&&gap(C.today(),d)<28).length/3;
  if(!rec.light&&dates.length>=8&&freq>=4&&freq>=usual+2)add('frequency',86,'Je traint vaker dan gewoonlijk','Plan ruimte voor herstel.',[freq+' trainingsdagen in de laatste 7 dagen.','Gemiddeld '+fmt(usual)+' dagen per week in de 3 weken daarvoor.'],{light:true,current:true});
  if(elapsed<14&&freq<usual-1&&usual>=2)add('rhythm',51,'Kies je volgende moment','Je hebt deze week minder vaak getraind.',[freq+' trainingsdagen in 7 dagen, eerder gemiddeld '+fmt(usual)+' per week over drie weken.'],{current:true});
  for(const z of goals){
   if(z.result.done)continue;
   if(z.late||z.stale||z.g.priority>0){
    const reason=z.late?'Bekijk je streefdatum':z.stale?'Geef je doel weer aandacht':'Werk aan je doel';
    add('goal.'+z.g.key,(z.late?87:z.stale?70:56)+Math.min(+z.g.priority||0,3),reason,z.g.title+' · '+z.description,[z.result.why,z.timing,z.e?'Laatst uitgevoerd op '+date(z.e.day)+'.':'Nog geen passende uitvoering.',z.target?'Oefening voor je volgende voorstel · '+z.target.name:'Controleer de oefening bij je doelen.'],{current:true,goal:z.g.key,exercise:z.target?.id,skill:z.target?.skill37,muscle:primary(z.target),e:z.e})
   }
  }
  const strengthDays=cur.filter(h=>h.entries.some(e=>e.map&&workSets(e).length)).length;
  const focus=S.performance36?.muscleGoals?.value||[];
  if(strengthDays>=3){
   const loads=now.muscles;
   for(const [a,b] of [['Borst','Rug'],['Quadriceps','Hamstrings'],['Biceps','Triceps'],['Centrale buikspieren','Schuine buikspieren']]){
    const [low,high]=[a,b].sort((x,y)=>(loads[x]||0)-(loads[y]||0));
    if(loads[high]>=6&&(loads[low]||0)<loads[high]*.4)
     add('balance.'+low,68,'Meer balans voor '+low.toLowerCase(),'Deze spiergroep kreeg minder werk dan '+high.toLowerCase()+'.',[low+' · '+fmt(loads[low]||0)+' gewogen sets.',high+' · '+fmt(loads[high])+' gewogen sets.','Een verschil is geen tekort. Kies deze nadruk als die bij je doel past.'],{muscle:low})
   }
   for(const m of [...new Set([...focus,'Rug','Borst','Quadriceps','Hamstrings','Centrale buikspieren','Schouders','Billen','Kuiten'])]){
    if(!muscles.includes(m)||(loads[m]||0)>=1.5||!lib.some(e=>e.active&&e.auto!==false&&e.map?.[m]>=.75))continue;
    add('muscle.'+m,focus.includes(m)?78:53,'Extra aandacht voor '+m.toLowerCase(),'Weinig belasting in de gekozen periode.',[fmt(loads[m]||0)+' gewogen sets in '+strengthDays+' trainingen met kracht of calisthenics.',focus.includes(m)?'Dit is een van je gekozen spiergroepen.':'Een optie voor meer spreiding in je training.'],{muscle:m})
   }
  }
  
  if(!sel.partial&&cur.length>=3&&prior.length>=3&&sel.mode!=='ten'&&cur.length<prior.length*.7)
   add('frequency.period',55,'Maak je planning haalbaar',cur.length+' trainingen tegenover '+prior.length+' in de vorige periode.',['Vergelijking met de direct voorafgaande periode van dezelfde lengte.','Probeer een korter trainingsmoment als tijd een rol speelt.'],{shorter:true});
  for(const m of trends){
   if(m.pts.length<2||local.some(x=>x.time>m.e.time&&profile(x)===profile(m.e)&&good(x)))continue;
   const e=m.e,source=lib.find(x=>x.id===e.id&&x.level===e.level),muscle=primary(e);
   const proof=[describe(e),m.context+' · '+seriesText(m),date(m.pts[0].day)+' t/m '+date(m.day)+' · '+m.pts.length+' sessies.'];
   const vals=m.pts.slice(-4).map(p=>p.v);
   const down=vals.length>=3&&vals.at(-1)<vals.at(-2)&&vals.at(-2)<vals.at(-3);
   const args={muscle,exercise:source?.id,skill:source?.skill37,e,form:m.f};
   if(down&&!['weight','time'].includes(m.type)&&!trends.some(y=>profile(y.e)===profile(e)&&y.day===m.day&&y.delta>0&&y.type!==m.type)){
    const ad=source?.cat==='strength'?advice(source):source?.cat==='mob'?A.mobility(source):source?.cat==='cardio'?{note:cAdvice(e).reason}:null;
    const hint=ad?.note||'Controleer de omstandigheden en vergelijk de uitvoering opnieuw.';
    const alt=source?.cat==='strength'&&lib.find(x=>x.id!==source.id&&x.cat==='strength'&&linked345(source,x)&&x.locations.some(l=>source.locations.includes(l))&&x.active&&Skills37.allowed(x)&&status345(x)[0]!==2);
    add('trend.'+profile(e),down?82:65,'Twee dalingen bij '+e.name,seriesText(m)+' · '+m.context,[...proof,'Huidig advies · '+hint],args);
    if(alt)add('alt.'+e.id,61,'Probeer '+alt.name,'Een verwante oefening voor '+e.name+'.',[...proof,'Je kunt afwisselen binnen je oefeningsfamilie. De eigen werkgewichten blijven apart.'],{...args,exercise:alt.id,skill:alt.skill37,form:SmartPlanner.form(alt)})
   }
   if(m.delta>0&&m.to>=Math.max(...vals)&&!down){
    const line=fmt(m.from)+' → '+fmt(m.to)+' '+m.u;
    wins.push({m,line});
    if(m.pts.length>=3)add('rise.'+profile(e),44,'Bouw voort op '+e.name,line+' · '+m.context,[...proof,'Behoud de uitvoering. De planner controleert de belasting opnieuw.'],args)
   }
  }
  if(cur.length&&now.forms.Cardio.n===0&&cur.length>=5)add('cardio',48,'Wissel af met cardio','Geen cardio geregistreerd in je selectie.',[cur.length+' trainingen. Kies een korte cardiosessie als conditie een van je doelen is.'],{form:'Cardio',shorter:true});
  if(!cards.length)add('start',10,xs.length?'Verzamel vergelijkbare metingen':'Begin met je eerste training','Kies een training die bij je past.',['Na een paar vergelijkbare trainingen kan de coach je ontwikkeling laten zien.']);
  cards.sort((a,b)=>b.rank-a.rank);
  const available=cards.filter(c=>!muted(c.id)),shown=[];
  const main=available.find(c=>c.light||c.rank>=75);
  const win=available.filter(c=>c.id.startsWith('rise.')&&c.e?.id!==main?.e?.id)
   .sort((a,b)=>Number(b.e.type==='weight')-Number(a.e.type==='weight'))[0];
  const step=main?.light?null:available.find(c=>c!==main&&c!==win&&!c.id.startsWith('rise.')&&(!main||c.muscle!==main.muscle||!c.muscle)&&!c.light);
  if(!step&&main&&!main.light)main.standalone=true;
  if(!step&&!main&&win)win.standalone=true;
  for(const [card,role] of [[win,'Vooruitgang'],[main,'Aandachtspunt'],[step,'Volgende stap']]){
    if(card){card.role=role;shown.push(card)}
  }
  return {sel,now,prev,goals,skills,forecasts,trends,wins:group(wins,x=>x.m.f).map(rows=>rows[0]),cards,shown,skipped:local.filter(x=>!good(x)).length}
 })
}
// A recommendation is a ranking preference. Eligibility, exclusions and recovery still win.
function boost(model,library,opt,ad){
 const c=opt.coach311;if(!c)return;
 const ids=new Set(),preferred=x=>c.skill?x.skill37===c.skill:c.exercise?x.id===c.exercise:c.muscle?x.map?.[c.muscle]>=.5:c.form?SmartPlanner.form(x)===c.form:false;
 model.boosts={...model.boosts};
 for(const x of library)if(ad[x.id]&&x.active&&x.auto!==false&&preferred(x)&&!ad[x.id].blocked&&ad[x.id].recovery!==2){
  if(x.cat==='cardio'&&c.cardio&&c.exercise===x.id){
    const base=cNew(x.name);
    const device=c.cardio.device||base.device,program=c.cardio.program||base.program;
    ad[x.id]={...cAdvice({...base,device,program}),coachDevice:device,coachProgram:program}
  }
  ids.add(x.id);model.boosts[x.id]=Math.max(model.boosts[x.id]||0,8)
 }
 return ids
}
function explain(plan,opt,ids,ad){
 if(!opt.coach311)return;
 const matches=plan.items.filter(i=>ids?.has(i.exerciseId));
 for(const i of matches){
  i.reasons.unshift('Coach · '+opt.coach311.title);
  const a=ad[i.exerciseId];
  if(a?.coachProgram||a?.coachDevice){
   const profile={device:a.coachDevice,program:a.coachProgram,resistance:a.level};
   i.coachCardio=profile;
   i.reasons.unshift([profile.device,profile.program,profile.resistance!=null?'niveau '+profile.resistance:''].filter(Boolean).join(' · '));
   if(opt.coach311.cardio.level!=null&&profile.resistance!==opt.coach311.cardio.level)plan.warnings.push('Controleer het niveau voor '+i.name+'. Het actuele trainingsadvies kan afwijken van de doelinstelling.')
  }
 }
 if(!matches.length&&(opt.coach311.exercise||opt.coach311.muscle||opt.coach311.form))plan.warnings.push('De coachsuggestie past nu niet binnen je beschikbare oefeningen, voorkeuren, herstelsituatie of tijd. Controleer het voorstel.')
}
function options(c,site){
 const o=smartDefaults35();
 const n=c.goal&&(S.performance36?.goals?.value||[]).find(g=>g.key===c.goal);
 const goal={title:c.goal?c.title+' · '+c.short.split(' · ')[0]:c.title,exercise:c.exercise,muscle:c.muscle,form:c.form,skill:c.skill};
 if(n&&(n.device||n.program||n.resistance)||c.e?.type==='cardio')goal.cardio={device:n?.device||c.e?.device||'',program:n?.program||c.e?.program||'',level:n?.resistance||c.e?.resistance||null};
 
 const loc=site||o.location;
 const focus=c.light?'Herstel':'Automatisch';
 return {...o,location:loc,energy:c.light?'low':'normal',focus,seed:0,intensity:c.light?'low':'auto',
 minutes:c.light||c.shorter?Math.min(o.minutes,25):o.minutes,coach311:goal,muscle39:c.muscle||'',required:[...o.required]}
}
function launch(c,plan){
 if(!plan&&(mixed35||S.draft||CD||MD))return alert('Rond je open training eerst af. Je kunt dit advies ook inplannen.');
 const o=options(c,c.homeR3?'':$('loc311')?.value||'');
 const minutes=c.homeR3?0:+$('budget311')?.value,energy=c.homeR3?null:$('energy311')?.value;
 if(!c.homeR3&&$('budget311')?.value&&(!Number.isInteger(minutes)||minutes<5||minutes>120))return alert('Kies 5 tot 120 minuten.');
 if(minutes)o.minutes=c.light||c.shorter?Math.min(minutes,25):minutes;
 if(energy&&!c.light)o.energy=energy;
 if(plan)return C.fromSmart(o);
 try{const proposal=smartPlan35({...o,fromMap37:true});show(1);smartProposal35=proposal;smartOptions35=o;smartRender35();window.scrollTo?.(0,0)}
 catch(err){alert('Controleer je trainingsvoorkeuren. '+err.message)}
}
const ranges={'7':'7 dagen','28':'28 dagen','90':'90 dagen',ten:'10 trainingen',custom:'Eigen periode'};
const readOpt=()=>get('period',{mode:'28',site:''});
const txt=x=>esc(String(x??''));
const note=x=>x?'<p class="muted">'+txt(x)+'</p>':'';
const fold=(title,body,open=false)=>'<details '+(open?'open':'')+'><summary>'+txt(title)+'</summary>'+body+'</details>';
let actions=[],panel='review',feedback='',custom=false;
const call=fn=>'Coach311.run('+(actions.push(fn)-1)+',this)';
const button=(text,fn,cl='alt')=>'<button type="button" class="'+cl+'" onclick="'+call(fn)+'">'+txt(text)+'</button>';
const pick=(id,title,items,sel,fn)=>'<label>'+txt(title)+'<select id="'+id+'" '+(fn?'onchange="'+call(fn)+'"':'')+'>'+Object.entries(items).map(([k,t])=>'<option value="'+txt(k)+'" '+(k===sel?'selected':'')+'>'+txt(t)+'</option>').join('')+'</select></label>';
const pair=(a,b)=>'<div class="pair311">'+a+b+'</div>';
const row=(a,b)=>'<div class="row311"><span>'+txt(a)+'</span><b>'+txt(b)+'</b></div>';
function redraw(){D36.jump(7)}
function upcoming(){panel='future';show(2);redraw()}
function open(){acknowledge();panel='review';custom=false;show(2);redraw()}
function range(mode,site,from,to){
 const opt={mode,site,from,to};
 try{select([],opt)}catch(e){return alert(e.message)}
 if(saveKey('period',opt)){custom=false;redraw()}
}
function respond(c,days){
 const until=days?C.add(C.today(),days):'';
 if(saveKey('hide.'+c.id,{title:c.title,until,forever:!days})){
  feedback=days?'Uitgesteld tot '+date(until)+'.':'Verborgen. Je kunt dit advies terugzetten via Voorkeuren.';
  redraw()
 }
}
function cadence(all){
 const n=all.length,mode=get('cadence','28'),last=get('seen',{}),delta=all.filter(h=>h.t>(last.t||0)||h.t===last.t&&!last.ids?.includes(h.sid)).length;
 if(mode==='off'||n<1)return '';
 if(mode==='ten')return delta>=10?'Evaluatie klaar · 10 trainingen':'';
 return n>0&&(!last.day||gap(C.today(),last.day)>=+mode)&&delta>0?'Evaluatie klaar · '+ranges[mode]:''
}
function conditions(rec){
 const proof=rec.down.slice(0,3).map(({e,t})=>{
   const recent=comparable(e).slice(-4),last=recent.at(-1),w=workSets(last);
   const sets=w.map(s=>s.reps).join(' / '),kg=w.length&&w.every(s=>+s.weight===+w[0].weight)&&+w[0].weight?' bij '+fmt(w[0].weight)+' kg':'';
   return e.name+' · prestatiescore circa '+Math.round(-100*t)+'% lager. Laatste sets op '+date(iso(Date.parse(last.date)))+' · '+sets+' '+unit(last)+kg+'.'
 });
 const signals=new Map();
 for(const h of S.history){
   const age=Date.now()-Date.parse(h.date);
   if(age<0||age>=7*DAY||!h.entries?.some(x=>!Log125.measurement(x,h)))continue;
   const tags=A.flags(h),ctx=h.context||{},why=[];
   if(ctx.energy==='low'||tags.includes('low'))why.push('weinig energie');
   if(ctx.sleep==='low'||tags.includes('sleep'))why.push('weinig slaap');
   if(ctx.soreness==='high'||tags.includes('sore'))why.push('spierpijn');
   if(why.length)signals.set(h.mixedId||h.id,date(iso(Date.parse(h.date)))+' · '+why.join(' en '))
 }
 if(rec.down.length)proof.push('De prestatiescore vergelijkt de laatste twee uitvoeringen met de twee daarvoor. Gewicht en herhalingen tellen samen mee bij krachtoefeningen.');
 proof.push(...[...signals.values()].slice(-3));
 const heavy=muscles.filter(m=>A.model(m).burden>=3).slice(0,2);
 const text=heavy.length?heavy.map((m,i)=>i?m.toLowerCase():m).join(' en ')+' recent zwaar belast.':signals.size?[...signals.values()].at(-1)+'.':'Meerdere oefeningen laten een lagere prestatie zien.';
 return {text,proof}
}
function todayAdvice(){
 const r=A.recovery(),xs=sessions(),last=xs.at(-1);
 if(r.light)return conditions(r).text;
 if(last&&gap(C.today(),last.day)>=14)return 'Je laatste training was op '+date(last.day)+'.';
 const n=distinct(xs,x=>x.day).map(x=>gap(C.today(),x.day));
 const freq=n.filter(d=>d<7).length;
 return n.length>=8&&freq>=4&&freq>=n.filter(d=>d>=7&&d<28).length/3+2?'Je trainde op '+freq+' dagen in de afgelopen week.':''
}
function home(){
 const all=sessions(),badge=cadence(all);
 if(!badge)return '';
 const mode=get('cadence','28'),r=analysis({mode}),best=r.shown.find(c=>!c.light&&c.id!=='start'&&!c.current&&c.e?.sid===all.at(-1)?.sid)
   ||r.wins.filter(w=>w.m.e.sid===all.at(-1)?.sid&&!muted('rise.'+profile(w.m.e))).map(w=>({title:w.m.e.name,short:w.line+' · '+w.m.context}))[0];
 if(!best)return '';
 return '<button class="alt home311" onclick="Coach311.open()"><span><small>Nieuw van de coach · '+txt(ranges[mode])+'</small><b>'+txt(best.title)+'</b><small>'+txt(best.short)+'</small></span><span aria-hidden="true">→</span></button>'
}
function filters(sel){
 const f=pick('period311','Periode',ranges,custom?'custom':sel.mode,el=>{
  if(el.value==='custom'){custom=true;redraw()}else range(el.value,sel.site)
 });
 let body=pair(f,pick('site311','Locatie',{'':'Alle locaties',...label},sel.site,el=>range(sel.mode,el.value,sel.from,sel.to)));
 if(custom||sel.mode==='custom'){
  body+=pair('<label>Van<input id="start311" type="date" min="1900-01-01" max="'+C.today()+'" value="'+sel.from+'"></label>','<label>Tot en met<input id="end311" type="date" max="'+C.today()+'" value="'+sel.to+'"></label>')+button('Periode toepassen',()=>range('custom',sel.site,$('start311').value,$('end311').value),'full alt')
 }
 return body
}
function hero(r){
 const {sel,now,prev}=r;
 const diff=now.sessions-prev.sessions;
 const title=sel.mode==='ten'?'Laatste tien · '+date(sel.from)+' – '+date(sel.to):date(sel.from)+' – '+date(sel.to);
 const compare=sel.partial?'De vorige periode is niet volledig gedekt door je logboek.':sel.mode==='ten'&&prev.sessions<10?'Nog geen tien eerdere trainingen.':prev.sessions?(diff===0?'Evenveel trainingen':Math.abs(diff)+(Math.abs(diff)===1?' training':' trainingen')+(diff>0?' meer':' minder'))+' dan in de voorgaande periode.':'Geen trainingen in de voorgaande periode.';
 const parts=forms.map((f,i)=>{
  const k=now.forms[f].n;
  return '<div class="bar311"><span>'+f+'</span><div><i style="width:'+100*k/Math.max(1,now.sessions)+'%"></i></div><b>'+k+'</b></div>'
 }).join('');
 const best=r.wins[0];
 return '<section class="hero311"><small>'+txt(title)+'</small><h2>'+now.sessions+(now.sessions===1?' training':' trainingen')+'</h2>'+
 note(now.days+(now.days===1?' trainingsdag':' trainingsdagen')+(now.measured?' · '+(now.minutes>=60?Math.floor(now.minutes/60)+' u ':'')+now.minutes%60+' min trainingsduur in '+now.measured+(now.measured===1?' sessie':' sessies'):'')+'. '+compare)+(now.tests?note('Apart geregistreerd · '+now.tests+(now.tests===1?' meting':' metingen')):'')+
 (now.sessions?parts+note('Een gecombineerde sessie telt bij elke uitgevoerde vorm mee.'):'')+
 (best?'<div class="win311"><b>Wat goed gaat</b><p>'+txt(best.m.e.name+' · '+best.line+' bij '+best.m.context)+'</p></div>':note(now.sessions?'Herhaal een oefening om je ontwikkeling te kunnen vergelijken.':'Kies een ruimere periode of registreer je eerste training.'))+'</section>'
}
function evidence(points,u){
 return points.slice(-8).reverse().map(p=>'<div class="row311">'+button(date(p.day),()=>Journal310.from(p.rid),'alt link311')+'<b>'+txt(fmt(p.v)+' '+u)+'</b></div>').join('')
}
function renderAdvice(c){
 const source=c.e;
 const info=c.proof.filter(Boolean).map(note).join('')+
 (source?button('Open training van '+date(source.day),()=>Journal310.from(source.rid),'alt full'):'')+
 (c.goal?button('Mijn doelen',()=>D36.jump(8)):'')+(c.muscle||c.light?button('Bekijk inzetbaarheid',()=>D36.jump(1)):'');
 const action=!c.standalone&&(c.role==='Vooruitgang'||(c.role==='Aandachtspunt'&&!c.light))?'':'<div class="actions311">'+button(c.light?'Lichte training maken':'Training samenstellen',()=>launch(c,false),'primary311')+button('Inplannen',()=>launch(c,true))+'</div>';
 return '<article class="tip311"><small>'+(c.role?c.role+' · ':'')+(c.current?'Vandaag · hele historie':'Gekozen periode')+'</small><h3>'+txt(c.title)+'</h3><p>'+txt(c.short)+'</p>'+
 '<details><summary>Bekijk analyse</summary>'+info+'</details>'+
 action+
 '<details class="defer311"><summary>Later of niet relevant</summary>'+button('Morgen opnieuw',()=>respond(c,1))+button('7 dagen uitstellen',()=>respond(c,7))+button('Niet relevant',()=>respond(c,0))+'</details></article>'
}
function development(r){
 return '<h2>Per trainingsvorm</h2>'+forms.map(f=>{
  const a=r.now.forms[f],b=r.prev.forms[f],groups=r.trends.filter(m=>m.f===f&&m.pts.length>=2);
  return fold(f+' · '+a.n+(a.n===1?' training':' trainingen'),row('In deze periode',fmt(a.amount)+' '+a.unit)+row(r.sel.partial||r.sel.mode==='ten'&&r.prev.sessions<10?'Vorige periode (onvolledig)':'Vorige periode',fmt(b.amount)+' '+b.unit)+
   (groups.length?groups.map(m=>fold(describe(m.e)+' · '+fmt(m.from)+' → '+fmt(m.to)+' '+m.u,note(m.context)+evidence(m.pts,m.u))).join(''):note('Nog geen vergelijkbare uitvoeringen binnen deze selectie.')))
 }).join('')+fold('Hoe is dit berekend?',note('We vergelijken met de direct voorafgaande periode van dezelfde lengte of de voorgaande tien trainingen. Bij tien trainingen kan de kalenderduur verschillen.')+
 note('De belasting telt werksets naar de bijdrage van de spier. Bij een bijdrage van 0,5 telt een set voor de helft. Vergelijkingen laten afwijkende sessies, pijn en mislukte sets buiten beschouwing. De werkelijk uitgevoerde training blijft in de totalen.')+
 row('Buiten de vergelijking',r.skipped+' registraties')+Object.entries(r.now.muscles).sort((a,b)=>b[1]-a[1]).map(([m,w])=>row(m,fmt(w)+' gewogen sets')).join(''))
}
function review(r,extra){
 const other=r.cards.filter(c=>!r.shown.includes(c)&&!muted(c.id));
 const {sel,now}=r;
 return '<section class="summaryR3"><small>Terugblik · '+txt(ranges[sel.mode]||'Eigen periode')+' · '+txt(label[sel.site]||'Alle locaties')+'</small><h2>'+now.sessions+(now.sessions===1?' training':' trainingen')+'</h2>'+note(date(sel.from)+' – '+date(sel.to)+' · logboek')+
 '<details '+(custom||sel.mode==='custom'?'open':'')+'><summary>Periode of locatie wijzigen</summary>'+filters(sel)+'</details>'+'</section>'+
 note('Advies voor vandaag gebruikt je hele logboek. De periode hierboven geldt voor de terugblik.')+
 pick('loc311','Waar wil je trainen?',label,r.sel.site||smartDefaults35().location)+
 fold('Tijd en energie',pair('<label>Minuten<input id="budget311" type="number" min="5" max="120" value="'+(+smartDefaults35().minutes||45)+'"></label>',pick('energy311','Energie',{low:'Laag',normal:'Normaal',high:'Hoog'},'normal'))+note('Een korte of herstelgerichte training duurt maximaal 25 minuten. Bij inplannen kies je de energie op de dag zelf.'))+
 (r.shown.length?r.shown.map(renderAdvice).join(''):note('Je hebt de beschikbare adviezen uitgesteld of verborgen.'))+
 fold('Alle analyses',hero(r)+development(r)+extra()+(other.length?fold('Andere suggesties ('+other.length+')',other.map(renderAdvice).join('')):''))
}
function future(r){
 const goals=r.goals.map(z=>{
  const {g,result,series}=z;
  const bar=series.length&&g.unit!=='positie'&&g.value>0?row('Laatst gemeten',fmt(series.at(-1).v)+' '+g.unit)+'<progress aria-label="Laatste passende meting richting doel" max="'+(+g.value)+'" value="'+Math.min(g.value,series.at(-1).v)+'"></progress>':'';
  return '<article class="tip311"><small>Persoonlijk doel</small><h3>'+txt(g.title)+'</h3><p>'+txt(z.description)+'</p>'+bar+'<b>'+txt(result.why)+'</b>'+
   note((validDate(g.until)?'Streefdatum '+date(g.until)+'. ':'')+z.timing)+
   fold('Bekijk analyse',note('Alleen uitvoeringen die aan de set- en meetvoorwaarden voldoen tellen mee voor deze schatting.')+evidence(series,g.unit)+button('Naar doelen',()=>D36.jump(8)))+'</article>'
 }).join('');
 const projections=['Kracht','Cardio'].map(f=>{
  const xs=r.forecasts.filter(m=>m.f===f);
  return '<h3>'+f+'</h3>'+(xs.length?xs.map(m=>fold(describe(m.e)+' · '+fmt(m.target)+' '+m.u,
   note(m.context+' · huidige waarde '+fmt(m.to)+' '+m.u)+ '<b>'+txt(m.result.why)+'</b>'+evidence(m.pts,m.u))).join(''):note('Herhaal een training met dezelfde instellingen voor een vooruitblik.'))
 }).join('');
 const skills=r.skills.map(s=>fold(s.e.name+' → '+s.next.map(x=>x.name).join(' / '),
  note('Richtpunt · drie werksets van '+s.e.max+' '+unit(s.e)+' met een makkelijke uitvoering.')+
  '<b>'+txt(s.result.done?'De aantallen zijn gehaald. Controleer de overige voorwaarden.':s.result.why)+'</b>'+
  note('Dit schat de tijd tot het richtpunt. Techniek, inspanning en eventuele mobiliteitseisen bepalen wanneer je kunt doorgaan.')+
  (s.missing?note('De mobiliteitseis is nog niet bevestigd.'):'')+
  s.next.map(x=>row(x.name+' · proef',Math.min(2,x.count37||0)+' van 2')).join('')+
  evidence(s.series,unit(s.e))+button('Bekijk op de skillkaart',()=>Skills37.open(false,false,false,null,s.e.skill37),'full alt'))).join('');
 return '<h2>Je doelen</h2>'+note('Actuele vooruitblik op basis van vergelijkbare trainingen op alle locaties. De periode van je evaluatie geldt alleen op het tabblad Evaluatie.')+
 (goals||note('Stel een doel met een streefdatum in om de haalbaarheid te volgen.'))+button('Mijn doelen',()=>D36.jump(8),'full alt')+
 '<h2>Volgende mijlpalen</h2>'+note('Deze rekenvoorbeelden laten zien wanneer een volgende stap in beeld kan komen. Je trainingsadvies blijft apart.')+projections+
 '<h3>Volgende skill</h3>'+(skills||note('Registreer je huidige niveau op de skillkaart en oefen de variant in een training.'))+
 fold('Zo lees je een prognose',note('Vanaf vier aparte trainingsdagen gebruiken we maximaal acht recente waarden. We nemen de middelste groeisnelheid van alle paren en ronden een ruime marge af op hele trainingen. Dit is een indicatie bij gelijkblijvende groei.')+
 note('Bij wisselende resultaten, een onderbreking of een ver doel laten we de termijn open. De datumcheck gebruikt je gebruikelijke tussenpoos. Kracht, cardio en skills kijken tot 120 dagen terug. Voor persoonlijke doelen telt de volledige historie.'))
}
function settings(){
 const hidden=Object.entries(S.performance36||{}).filter(([k,v])=>k.startsWith('pc311.hide.')&&v?.value&&muted(k.slice(11)));
 return '<h2>Evaluatiemoment</h2>'+pick('cadence311','Melding op Home',{'7':'Elke 7 dagen','28':'Elke 28 dagen','90':'Elke 90 dagen',ten:'Na 10 trainingen',off:'Uit'},get('cadence','28'),e=>{if(saveKey('cadence',e.value))redraw()})+
 note('Bij nieuwe trainingen zie je op Home wanneer je evaluatie klaarstaat. De app rekent bij het openen opnieuw. Je ontvangt geen pushberichten.')+
 '<h3>Uitgesteld en verborgen</h3>'+(hidden.map(([key,{value:x}])=>'<div class="tip311"><b>'+txt(x.title)+'</b>'+note(x.forever?'Niet relevant':'Tot '+date(x.until))+button('Terugzetten',()=>{if(saveKey(key.slice(6),null))redraw()})+'</div>').join('')||note('Je hebt geen adviezen verborgen.'))+
 note('Je voorkeuren en feedback gaan mee met je back-up en Dropbox. De berekeningen blijven op dit apparaat.')
}
function view(extra=()=>''){
 if(panel==='review'&&readOpt()?.mode===get('cadence','28')&&!readOpt()?.site&&cadence(sessions()))markSeen();
 actions=[];
 let r;
 if(panel!=='settings'){
  const opt=readOpt();
  r=analysis(opt?.mode==='custom'&&(!validDate(opt.from)||!validDate(opt.to)||opt.to>C.today()||opt.from>opt.to||opt.from<'1900-01-01')?{}:opt||{})
 }
 const nav='<div class="nav311">'+[['review','Evaluatie'],['future','Vooruitblik'],['settings','Voorkeuren']].map(([id,title])=>button(title,()=>{panel=id;redraw()},panel===id?'active311':'alt')).join('')+'</div>';
 const status=feedback;feedback='';
 return '<div class="coach311">'+nav+(status?'<p role="status">'+txt(status)+'</p>':'')+(panel==='future'?future(r):panel==='settings'?settings():review(r,extra))+'</div>'
}
function markSeen(){
 const all=sessions(),t=all.at(-1)?.t;
 if(t)saveKey('seen',{day:C.today(),t,ids:all.filter(h=>h.t===t).map(h=>h.sid)})
}
function acknowledge(){
 const all=sessions(),mode=get('cadence','28');
 if(!cadence(all))return;
 const t=all.at(-1).t;
 if(saveKey('period',{mode,site:''}))saveKey('seen',{day:C.today(),t,ids:all.filter(h=>h.t===t).map(h=>h.sid)})
}
return {home,todayAdvice,light:()=>launch({homeR3:true,light:true,title:"Licht trainen"},false),open,upcoming,view,analysis,select,estimate,sessions,options,boost,explain,acknowledge,run:(n,el)=>actions[n]?.(el)}
})();
