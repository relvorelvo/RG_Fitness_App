const Journal310=(()=>{

'use strict';
const A=Adaptive310;
const places={home:'Thuis',gym:'Gym',out:'Buiten','?':'Onbekend'};
const effort={unrated:'Niet beoordeeld',easy:'Makkelijk',normal:'Uitdagend',hard:'Zwaar',failed:'Niet gehaald',pain:'Pijn gemeld'};
const labels={Kracht:'Kracht',Cardio:'Cardio',Mobiliteit:'Mobiliteit',Meting:'Meting',Calisthenics:'Calisthenics'};
const icons={Kracht:'M5 8v8m3-11v14m8-14v14m3-11v8M2 12h3m3 0h8m3 0h3',Mobiliteit:'M4 17L7 9 15 7 19 3M5 8L12 12 16 21M11 12L8 16 3 19M12 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',Cardio:'M4 10L7 6 13 7 17 11 21 9M12 7l-4 6 6 2 2 6M9 13l-2 5-5 1M16 3a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',Calisthenics:'M3 4H21M6 5V10L12 13 18 10V5M12 13V18L6 21M12 18L18 21M14 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0',right:'M9 5l7 7-7 7',back:'M19 12H5M12 5l-7 7 7 7',search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',filter:'M3 6H14M18 6H21M3 12H6M10 12H21M3 18H14M18 18H21M14 4H18V8H14ZM6 10H10V14H6ZM14 16H18V20H14Z',calendar:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M7 15H10M14 15H17',up:'M4 17L11 10L15 14L21 6M14 6H21V13'};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k==='Meting'?'Mobiliteit':k]||icons.right}"/></svg>`;
const fmt=n=>(+n).toLocaleString('nl-NL',{maximumFractionDigits:2}),delta=n=>(n>0?'+':'')+fmt(n);
const date=(t,y=false)=>new Date(t).toLocaleDateString('nl-NL',y?{weekday:'long',day:'numeric',month:'long',year:'numeric'}:{day:'numeric',month:'short'}).replace(/\./g,'');
const iso=t=>{let d=new Date(t);return isFinite(+d)?new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10):''};
const dur=n=>{if(!Number.isFinite(n))return '';const m=Math.round(n/60000);return m<1&&n>0?'<1 min':(m>=60?Math.floor(m/60)+' u ':'')+m%60+' min'};
const uniq=a=>[...new Set(a)],join=(a,s=' · ')=>a.filter(Boolean).join(s),sum=a=>a.reduce((s,n)=>s+(+n||0),0);
const form=e=>Log125.measurement(e)?'Meting':e.type==='mobility'?'Mobiliteit':e.type==='cardio'?'Cardio':e.type==='weight'?'Kracht':'Calisthenics';
const unit=e=>e.type==='static'?'sec':e.registration==='distance'?'m':'herh.';
const allSets=e=>(e.setData||e.reps?.map(reps=>({reps,weight:e.weight,effort:e.effort}))||[]).filter(s=>s.done!==false);
const sets=e=>allSets(e).filter(x=>!x.warm);
const uniform=e=>{const a=uniq(sets(e).map(x=>x.weight));return a.length===1&&a[0]!=null?+a[0]:null};
const weight=(e,n)=>n==null?'':(e.registration==='weighted'?'+':'')+fmt(n)+' kg'+(e.registration==='assist'?' steun':e.registration==='netassist'?' netto':e.registration?.startsWith('dumbbell')?' per hand':'');
const meta=e=>e.mobInfo374||(e.mobSets&&mobilityCatalog.find(z=>z.id===e.id));
const variant=e=>{const m=meta(e);return JSON.stringify([A.key(e),e.device||'',e.program||'',e.resistance??null,e.incline??null,e.mobMode,m?.kind,m?.bilateral,m?.qualityOptions||mobQuality[m?.q]])};
const safe=e=>!A.pain(e)&&e.effort!=='failed'&&!sets(e).some(s=>s.effort==='failed')&&A.useful(e);
function brief(e){
 if(e.type==='cardio')return join([e.program,e.resistance!=null?'Niveau '+e.resistance:'',e.minutes+' min',e.distance>0?fmt(e.distance)+' km':'']);
 if(Log125.measurement(e))return Log125.result(e);
 if(e.mobSets)return e.note||'Mobiliteit';
 const a=sets(e),vals=a.map(s=>Log125.side(e,s)??s.reps);
 if(!a.length)return e.note||'Geen werksets';
 if(e.type==='weight'&&uniform(e)==null&&!e.registration?.endsWith('-side')&&!a.some(x=>x.right!=null))return a.length+' sets · wisselend gewicht';
 return join([(uniq(vals).length===1?a.length+' × '+vals[0]:vals.join(' / '))+(unit(e)==='herh.'?'':' '+unit(e)),weight(e,uniform(e))])
}
function diff(e,b){
 if(!b||!safe(e)||!safe(b)||variant(e)!==variant(b))return '';
 if(e.type==='cardio'){
  if(e.minutes===b.minutes&&e.distance>0&&b.distance>0&&Math.abs(e.distance-b.distance)>.0005)return delta(Math.round((e.distance-b.distance)*1000))+' m in '+fmt(e.minutes)+' min';
  if(e.distance===b.distance&&e.minutes===b.minutes&&e.rpe!==b.rpe)return 'Inspanning '+b.rpe+' → '+e.rpe;
  return e.minutes!==b.minutes?delta(e.minutes-b.minutes)+' min':''
 }
 if(Log125.measurement(e))return Log125.result(e,e.mobSets?.[0],b);
 if(e.mobSets){
  const u={cm:'cm',hold:'sec',reps:'herh.'}[meta(e)?.kind],a=e.mobSets[0]?.values||[],p=b.mobSets[0]?.values||[];
  if(!u||!a.length||a.length!==p.length)return '';
  return join(a.map((x,i)=>x!=null&&x!==''&&p[i]!=null&&p[i]!==''&&+x!==+p[i]?(a.length===1?'':i?'R ':'L ')+delta(x-p[i])+' '+u:''))
 }
 const a=sets(e),p=sets(b),w=uniform(e),v=uniform(b);
 const z=[w!=null&&v!=null&&w!==v?delta(w-v)+' kg'+(e.registration==='assist'?' steun':''):''];
 if(a.length!==p.length)return join([...z,delta(a.length-p.length)+' sets']);
 if(e.registration?.endsWith('-side'))return join([...z,...['reps','right'].map(k=>{const n=sum(a.map(s=>s[k]))-sum(p.map(s=>s[k]));return n?(k==='right'?'R ':'L ')+delta(n):''})]);
 const r=sum(a.map(s=>s.reps))-sum(p.map(s=>s.reps));
 if(r)z.push(delta(r)+' '+unit(e));
 if(!join(z)&&brief(e)===brief(b)&&e.effort==='easy'&&b.effort==='normal')z.push('Minder inspanning');
 return join(z)
}
function pack(){
 const groups=sessions35().map(records=>{
  const h=records[0],t=Date.parse(h.date),key=A.noteKey(h),day=iso(t),place=h.place||({Thuis:'home',Buiten:'out',Gym:'gym'})[h.type]||'?';
  const entries=records.flatMap(r=>(r.entries||[]).map(x=>({...classify361(Log125.normal(x,r)),rid:r.id,date:r.date,time:t,place,tags310:A.flags(h)})));
  entries.sort((a,b)=>(a.order310??Object.keys(labels).indexOf(form(a)))-(b.order310??Object.keys(labels).indexOf(form(b))));
  const kinds=uniq(entries.map(form)).sort((a,b)=>Object.keys(labels).indexOf(a)-Object.keys(labels).indexOf(b));
  const timing=Log125.time(records),isTest=kinds.length===1&&kinds[0]==='Meting'||(!entries.length&&/meting/i.test(h.type));
  const tests=Log125.testCount(entries),worked=entries.filter(e=>!Log125.measurement(e)).length;
  const title=isTest?(entries.length>1?'Mobiliteitsmetingen':'Mobiliteitsmeting'):h.title310||records.find(r=>r.title310)?.title310||(kinds.length>1?kinds.map((k,i)=>i?k.toLowerCase():k).join(' & '):kinds[0]==='Kracht'?'Krachttraining':kinds[0]==='Mobiliteit'&&entries.some(e=>e.mobMode==='test')?'Mobiliteitsmetingen':kinds[0]||h.type);
  return {h,key,records,t,day,place,title,entries,kinds,timing,isTest,tests,worked,time:timing.only?fmt(timing.minutes)+' min cardio':dur(timing.duration),note:A.note(h),tags:A.flags(h),pr:[],wins:records.flatMap(r=>r.wins310||[])}
 }).sort((a,b)=>a.t-b.t);
 const all=groups.flatMap(g=>g.entries),records=new Set(D36.records(all.filter(e=>safe(e)&&!Log125.measurement(e))).map(r=>r.e));
 const past=new Map();
 for(const g of groups){
  for(const e of g.entries){
   const list=past.get(variant(e))||[],size=list.length;
   Object.defineProperty(e,'before',{get:()=>list.slice(0,size)});
   Object.defineProperty(e,'prev',{value:list.at(-1)});e.change=diff(e,e.prev);
   if(records.has(e)&&e.registration!=='assist')g.pr.push(e.name)
  }
  for(const e of g.entries)if(safe(e)){const k=variant(e);if(!past.has(k))past.set(k,[]);past.get(k).push(e)}
 }
 return groups.reverse()
}
let groups=[],actions=[],active=null,filter={},max=12,scroll=0,base=0;
const act=fn=>'onclick="Journal310.run('+(actions.push(fn)-1)+',this)"';
const button=(s,fn,cl='alt',html=false)=>`<button type="button" class="${cl}" ${act(fn)}>${html?s:esc(s)}</button>`;
const row=(a,b)=>`<div class="row310"><span>${esc(a)}</span><b>${esc(b)}</b></div>`;
const p=(s,cl='muted')=>s?`<p class="${cl}">${esc(s)}</p>`:'';
const fold=(s,b,opened=false)=>b?`<details ${opened?'open':''}><summary>${esc(s)}</summary>${b}</details>`:'';
const rail=(...s)=>'<div class="rail310">'+s.join('')+'</div>';
function paint(body,title='Historie',pos=0){
 $('title').textContent=title;
 v.innerHTML='<div class="journal310">'+body+'</div>';
 window.scrollTo?.(0,pos)
}
function options(k,opts,label){
 return `<select aria-label="${esc(label)}" onchange="Journal310.filter('${k}',this.value)">`+Object.entries({'':label,...opts}).map(([x,n])=>`<option value="${esc(x)}" ${filter[k]===x?'selected':''}>${esc(n)}</option>`).join('')+'</select>'
}
function open(reset=true){
 if(reset){filter={};max=12;scroll=0}
 groups=pack();active=null;actions=[];
 const months=uniq(groups.map(g=>g.day.slice(0,7)).filter(Boolean));
 const routines=uniq(groups.map(g=>g.h.title310).filter(Boolean));
 const advanced=options('muscle',Object.fromEntries(muscles.map(m=>[m,m])),'Alle spieren')+
 options('routine',Object.fromEntries(routines.map(k=>[k,k])),'Alle routines')+
 options('method',{manual:'Handmatig',smart:'Slim',scheduled:'Ingepland'},'Alle trainingen')+
 options('record',{pr:'Persoonlijk record',win:'Nieuwe skill',notes:'Met notities'},'Alle resultaten');
 const bar=`<div class="head310"><label>${icon('search')}<input type="search" value="${esc(filter.text||'')}" placeholder="Zoek een oefening of training" aria-label="Zoek een oefening of training" oninput="Journal310.filter('text',this.value)"></label>`+
 button(icon('filter')+'<span class="sr310">Meer filters</span>',()=>{$('filters310').hidden=!$('filters310').hidden},'alt icon310',true)+'</div>';
 const body=`<div class="head310"><span></span>`+button(icon('calendar')+' Kalender',()=>Schedule39.open(undefined,'month'),'alt',true)+'</div>'+bar+
 '<div class="filters310">'+options('month',Object.fromEntries(months.map(m=>[m,new Date(m+'-01T12:00:00').toLocaleDateString('nl-NL',{month:'short',year:'numeric'})])),'Altijd')+options('place',places,'Alle locaties')+options('kind',labels,'Alle types')+'</div>'+
 '<div id="filters310" class="filters310 extra310" '+(['routine','method','muscle','record'].some(k=>filter[k])?'':'hidden')+'>'+advanced+'</div>'+
 '<div id="hits310"></div>'+templates();
 base=actions.length;
 paint(body);
 results();window.scrollTo?.(0,scroll)
}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function match(g){
 const f=filter;
 return (!f.month||g.day.startsWith(f.month))&&(!f.place||g.place===f.place)&&(!f.kind||g.kinds.includes(f.kind))&&
 (!f.muscle||g.entries.some(e=>+e.map?.[f.muscle]>0))&&(!f.routine||g.h.title310===f.routine)&&
 (!f.method||(f.method==='scheduled'?g.h.context?.appointment371:f.method==='smart'?g.h.mixedId:!g.h.mixedId))&&
 (!f.record||(f.record==='pr'?g.pr.length:f.record==='win'?g.wins.length:g.note.text||g.tags.length))&&
 (!f.text||norm([g.title,g.note.text,...g.entries.flatMap(e=>[e.name,e.program,e.device,...Object.keys(e.map||{})])].join(' ')).includes(norm(f.text)))
}
function results(){
 actions.length=base;
 const a=groups.filter(match);let last='';
 const cards=a.slice(0,max).map(g=>{
  const t=new Date(g.t),start=Schedule39.add(g.day||Schedule39.today(),-(t.getDay()+6)%7);
  const title=start===last?'':`<h3 class="week310">${esc(date(start+'T12:00:00')+' – '+date(Schedule39.add(start,6)+'T12:00:00')+' '+Schedule39.add(start,6).slice(0,4))}</h3>`;last=start;
  const found=filter.text&&g.entries.find(e=>norm(e.name).includes(norm(filter.text)));
  const item=found||g.entries.find(e=>e.change)||g.entries[0],change=item?.change;
  const hint=found?found.name+' · '+brief(found):g.wins.length?'Niveau bereikt · '+g.wins[0]:g.tags.includes('light')?'Bewust lichter getraind':item?item.name+' · '+(change||brief(item)):'Geen afgeronde oefeningen';
  const stat=join([g.time,g.worked?g.worked+(g.worked===1?' oefening':' oefeningen'):'',g.tests?g.tests+(g.tests===1?' meting':' metingen'):'',g.tags.length||g.note.text?'Notitie':'']);
  return title+button(`<span class="meta310"><i class="${g.kinds[0]||''}">${icon(g.kinds[0])}</i><span><small>${esc(new Date(g.t).toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'short'})+' · '+places[g.place])}</small><strong>${esc(g.title)}</strong></span>${icon('right')}</span><span class="stat310">${esc(stat)}</span><span class="hint310">${change&&change.startsWith('+')&&!found&&item.registration!=='assist'?icon('up'):''}${esc(hint)}</span>`,()=>{scroll=window.scrollY||0;detail(g)},'alt card310',true)
 }).join('');
 const filtered=Object.values(filter).some(Boolean);
 const n=a.filter(g=>g.worked).length,nt=sum(a.map(g=>g.tests));
 $('hits310').innerHTML=`<div class="head310"><small>${n} ${n===1?'training':'trainingen'}${nt?' · '+nt+(nt===1?' meting':' metingen'):''}</small>${filtered?button('Wis filters',()=>open()):''}</div><div class="list310">${cards}</div>`+(max<a.length?button('Meer resultaten tonen',()=>{max+=12;results()},'full alt'):'')+(!a.length?p(filtered?'Geen resultaten gevonden. Probeer minder filters.':'Hier komen je trainingen en metingen.'):'')
}


function back(label,fn,more=''){
 return `<div class="head310">${button(icon('back')+esc(label),fn,'alt back310',true)}${more?button('•••<span class="sr310">Beheer</span>',()=>{$('menu310').hidden=!$('menu310').hidden},'alt icon310',true):''}</div>`+(more?'<section id="menu310" hidden>'+more+'</section>':'')
}
function map(g){
 const load={};
 for(const e of g.entries)for(const [m,w] of Object.entries(e.map||{}))if(sets(e).length)load[m]=Math.max(load[m]||0,w);
 if(!Object.keys(load).length)return '';
 return '<div class="body310">'+D36.mapSVG371(m=>{const el=$('names310');if(el)el.textContent=m+' · '+(g.entries.filter(e=>e.map?.[m]).map(e=>e.name).join(', ')||'Geen geregistreerde belasting')},m=>load[m]>=1?'var(--accent)':load[m]?'var(--stroke)':'var(--soft)','')+'</div>'+p('Primair · '+Object.keys(load).filter(k=>load[k]>=1).join(', '),'')+p(Object.keys(load).some(k=>load[k]<1)?'Secundair · '+Object.keys(load).filter(k=>load[k]<1).join(', '):'')+'<p id="names310" aria-live="polite">Tik op een spier voor de bijbehorende oefeningen.</p>'
}
function manage(g){
 const actions=[];
 if(g.entries.length&&!g.isTest){
  actions.push(button('Exact herhalen',()=>replay(blueprint(g),true)),button('Herhalen met actueel advies',()=>replay(blueprint(g),false)),button('Opnieuw inplannen',()=>schedule(blueprint(g))),button('Als routine opslaan',()=>saveRoutine(g)))
 }
 actions.push(button('Notitie en omstandigheden',()=>editNote(g)));
 for(const h of g.records){
  const n=g.isTest?'Meting':g.records.length===1?'Training':h.type;
  if(h.entries?.length)actions.push(button(n+' aanpassen',()=>edit(g,h)));
  if(g.records.length>1)actions.push(button('Onderdeel verwijderen · '+h.type,()=>remove(g,h),'alt red310'))
 }
 return '<h3>'+(g.isTest?'Meting':'Training')+' beheren</h3>'+rail(...actions,button(g.isTest?'Meting verwijderen':'Volledige training verwijderen',()=>remove(g),'alt red310'))
}
function detail(g,finished=false){
 if(!g)return open();
 active=g;actions=[];
 const intro=back('Historie',()=>open(false),manage(g))+`<div class="date310">${esc(date(g.t,true))}</div><h2>${esc(g.title)}</h2>`+
 p(join([places[g.place],g.h.mixedId?'Slimme training':'Handmatig',g.time,g.h.context?.appointment371?'Ingepland':'']));
 const diffs=g.entries.filter(e=>e.change),dates=uniq(diffs.map(e=>date(e.prev.time)));
 const changes=diffs.slice(0,3).map(e=>row(e.name,e.change)).join('');
 const observe=changes?`<section class="obs310"><b>${icon('up')}${dates.length===1?'Vergeleken met '+esc(dates[0]):'Verschil per oefening'}</b>${changes}${dates.length>1?p('Per oefening vergeleken met de laatste passende uitvoering.'):''}</section>`:'';
 const list=g.kinds.map(k=>{
  const a=g.entries.filter(e=>form(e)===k),count=sum(a.map(e=>sets(e).length));
  const content=a.map(e=>button('<span>'+esc(e.name)+'</span><small>'+esc(brief(e))+'</small>'+icon('right'),()=>item(g,e),'alt line310',true)).join('');
  return `<div class="head310"><h3>${g.kinds.length===1?'Resultaten':k}</h3><small>${count?count+' werksets':a.length+' onderdeel'+(a.length===1?'':'en')}</small></div><div class="box310">${content}</div>`
 }).join('');
 const skipped=g.records.flatMap(h=>h.skipped||[]),warm=g.entries.filter(e=>allSets(e).some(s=>s.warm)),analysis=g.h.analysis36;
 const original=analysis?.accepted||[];
 const done=g.entries.map(e=>[e.id,e.type==='cardio'?e.minutes:e.mobSets?.length??sets(e).length]);
 const plan=original.map(([id,n,min])=>{
  const e=g.entries.find(x=>x.id===id),wanted=min??n,actual=done.find(x=>x[0]===id)?.[1]||0;
  return actual!==wanted?row(e?.name||skipped.find(x=>x.id===id)?.name||libRows().find(x=>x.id===id)?.name||id,wanted+' → '+actual+(min?' min':' sets')):''
 }).join('')+g.entries.filter(e=>!original.some(a=>a[0]===e.id)).map(e=>row(e.name,'Toegevoegd')).join('');
 const extra=g.records.flatMap(h=>h.rows||[]).map(x=>p(x)).join('');
 const goals=D36.won310(g.records.map(x=>x.id));
 const wins=uniq([...g.wins,...goals,...g.pr.map(n=>'Persoonlijk record · '+n)]);
 const notes=rail(button(g.note.text||g.tags.length?'Notitie wijzigen':'Notitie toevoegen',()=>editNote(g)),g.isTest?'':button('Herhalen',()=>{ $('menu310').hidden=false;window.scrollTo?.(0,0)}));
 const note=p(g.note.text,'text310')+p(g.tags.map(k=>A.tags[k]).join(' · '));
 const oldTiming=(g.h.time380?Timing380.history(g.h).replace('</details>',(g.h.smartLearning?.sessionMs!=null?row('Sessietijd',smartDuration35(g.h.smartLearning.sessionMs))+(g.h.time380?.version121?p('Per trainingsvorm zie je alleen de tijd in open oefeningen. De tijd in het overzicht telt mee in het totaal.'):'')+g.records.map(h=>row(h.type,smartDuration35(h.smartLearning?.activeMs||0))).join(''):'')+'</details>'):'')||(g.h.smartLearning?.sessionMs!=null?fold('Tijdverdeling',g.records.map(h=>row(h.type,dur(h.smartLearning?.activeMs))).join('')+p('Deze eerdere registratie bevat geen afzonderlijke rustmeting.')):'');
 const timing=g.isTest?'':(g.timing.minutes?row('Geregistreerde cardio',fmt(g.timing.minutes)+' min')+
  (Number.isFinite(g.timing.app)?row('App-tijd',Log125.clock(g.timing.app))+p(g.timing.only?'De ingevulde cardioduur telt als training. De app-tijd laat zien hoelang de sessie open was, zonder handmatige pauzes.':'De sessieklok bepaalt de trainingsduur. De cardiominuten zijn een onderdeel en worden niet bij de klok opgeteld.'):''):'')+(g.timing.only?(g.h.time380?.elapsedMs>g.timing.app?row('Gepauzeerd',Log125.clock(g.h.time380.elapsedMs-g.timing.app)):''):oldTiming);
 paint(intro+(finished?p(g.isTest?'Meting opgeslagen':'Training afgerond','flash39')+notes:'')+observe+list+extra+note+(!finished?notes:'')+
 fold('Prestaties en doelen',wins.map(s=>p(s,'')).join(''))+timing+fold('Getrainde spieren',map(g))+
 fold('Overgeslagen',skipped.map(x=>row(x.name,x.all?'Hele oefening':x.sets+' sets')).join(''))+
 fold('Warming-up',p(g.h.warmup?.minutes?'Warming-up · '+g.h.warmup.minutes+' min · '+(g.h.warmup.status==='done'?'afgerond':'niet afgerond'):'')+warm.map(e=>row(e.name,allSets(e).filter(x=>x.warm).map(s=>setText(e,s)).join(' · '))).join(''))+
 (original.length?fold('Plan en uitvoering',row('Geplande tijd',analysis.planned+' min')+p('Bij de start gekozen oefeningen en de werkelijk voltooide sets of minuten.')+(plan||p('De gekozen aantallen zijn uitgevoerd.'))):'')+
 rail(button('Open in kalender',()=>Schedule39.open(g.day,'week')),button('Terug naar logboek',()=>open(false))))
}
function setText(e,s){
 if(!s)return '—';
 return (s.weight!=null&&e.type==='weight'?weight(e,s.weight)+' × ':'')+(Log125.side(e,s)??fmt(s.reps))+(unit(e)==='herh.'?'':' '+unit(e))
}
function metric(e){
 if(e.type==='cardio')return e.distance>0?[+e.distance,'km']:[+e.minutes,'min'];
 if(e.mobSets){const a=e.mobSets[0]?.values?.[0],u={hold:'sec',reps:'herh.',cm:'cm'}[meta(e)?.kind];return a!=null&&a!==''&&u?[+a,u]:[]}
 return e.type==='weight'?[uniform(e),'kg']:[Math.max(0,...workSets(e).map(s=>+s.reps)),unit(e)]
}
function graph(e){
 const [value,u]=metric(e);
 if(!safe(e)||value==null||!isFinite(value))return '';
 const series=[...e.before,e].filter(x=>metric(x)[1]===u&&metric(x)[0]!=null).slice(-7);
 if(series.length<2)return '';
 const ns=series.map(x=>metric(x)[0]),lo=Math.min(...ns),hi=Math.max(...ns);
 const x=i=>12+245*i/(ns.length-1),y=i=>hi===lo?48:79-62*(ns[i]-lo)/(hi-lo);
 return '<div class="trend310"><div class="head310"><b>'+esc({kg:e.registration==='assist'?'Ondersteuning':e.registration==='weighted'?'Extra gewicht':'Werkgewicht',km:'Afstand',min:'Duur'}[u]||(e.mobSets?'Eerste meting'+(e.mobSets[0]?.values?.length===2?' links':''):'Beste set'))+'</b><strong>'+fmt(value)+' '+u+'</strong></div>'+
 `<svg viewBox="0 0 270 112" aria-label="Laatste ${ns.length} registraties"><path d="M12 17H257M12 79H257" stroke="var(--border)" fill="none"/><polyline fill="none" stroke="var(--accent)" stroke-width="2.4" points="${ns.map((n,i)=>x(i)+','+y(i)).join(' ')}"/>`+
 ns.map((n,i)=>`<g role="button" aria-label="${esc(date(series[i].time)+' '+fmt(n)+' '+u)}" tabindex="0" onkeydown="if(event.key==='Enter')this.dispatchEvent(new MouseEvent('click'))" ${act(()=>{$('read310').textContent=date(series[i].time,true)+' · '+fmt(n)+' '+u})}><circle cx="${x(i)}" cy="${y(i)}" r="13" fill="transparent"/><circle cx="${x(i)}" cy="${y(i)}" r="4" fill="${i===ns.length-1?'var(--primary)':'var(--surface)'}" stroke="var(--accent)" stroke-width="2"/></g>`).join('')+
 `<text x="12" y="106">${esc(date(series[0].time))}</text><text x="257" text-anchor="end" y="106">${esc(date(e.time))}</text></svg><small id="read310" aria-live="polite">Tik op een meetpunt voor datum en waarde.</small></div>`
}
function table(g,e,b){
 const previous=e.before.slice().reverse();
 const switcher=previous.length?`<select aria-label="Vergelijken met" onchange="Journal310.run(${actions.push(el=>item(g,e,previous[+el.value]))-1},this)">${previous.map((x,i)=>`<option value="${i}" ${x===b?'selected':''}>${esc(new Date(x.time).toLocaleDateString('nl-NL'))}</option>`).join('')}</select>`:'';
 const head=`<div class="head310"><h3>${e.reps?'Sets':'Resultaten'}${b?' vergelijken':''}</h3>${switcher}</div>`;
 const tr=(n,a,c)=>'<tr><th>'+esc(n)+'</th>'+(b?'<td>'+esc(a??'—')+'</td>':'')+'<td>'+esc(c??'—')+'</td></tr>';
 const rows=[];
 if(e.type==='cardio'){
  const fields={device:['Apparaat',''],program:['Programma',''],minutes:['Duur','min'],rpe:['Inspanning','/10'],...CF};
  for(const [k,[label]] of Object.entries(fields)){
   const val=x=>x?.[k]==null||x[k]===''?null:typeof x[k]==='number'?fmt(x[k]):x[k];
   if(val(b)!=null||val(e)!=null)rows.push(tr(({minutes:'Duur (min)',rpe:'Inspanning /10'})[k]||label,val(b),val(e)))
  }
 }else if(e.mobSets){
  const val=(x,i)=>{
   const s=x?.mobSets?.[i];if(!s)return null;
   if(Log125.measurement(x))return Log125.result(x,s);
   if(s.feeling==='pain')return 'Pijn gemeld';
   const m=x.mobInfo374||mobilityCatalog.find(z=>z.id===x.id);
   if(!m)return x.note;
   const opts=m.qualityOptions||mobQuality[m.q]||[];
   return join(Array.from({length:m.bilateral?2:1},(_,j)=>join([m.bilateral?(j?'R':'L'):'',s.values?.[j]!=null&&s.values[j]!==''?fmt(s.values[j])+' '+({cm:'cm',hold:'sec',reps:'herh.'}[m.kind]||''):'',opts[s.quality?.[j]]],' ')))
  };
  for(let i=0;i<Math.max(e.mobSets.length,b?.mobSets.length||0);i++)rows.push(tr(i+1,val(b,i),val(e,i)))
 }else{
  const cur=sets(e),prev=b?sets(b):[];
  for(let i=0;i<Math.max(cur.length,prev.length);i++)rows.push(tr(i+1,setText(b,prev[i]),setText(e,cur[i])));
  const count=x=>!x.length?'—':(e.registration?.endsWith('-side')||x.some(s=>s.right!=null)?['reps','right'].map((k,j)=>(j?'R':'L')+(x.every(s=>Log125.present(s[k]))?sum(x.map(s=>s[k])):'—')).join('/') :sum(x.map(s=>s.reps)))+' '+unit(e);
  rows.push(tr('Totaal',count(prev),count(cur)))
 }
 return head+'<div class="box310"><table><thead>'+tr(e.type==='cardio'?'Waarde':'Set',b?date(b.time):'',date(e.time))+'</thead><tbody>'+rows.join('')+'</tbody></table></div>'+
 p(b?diff(e,b)||(!safe(e)?'Afwijkende registratie. Geen automatische vergelijking.':'Geen eenduidig verschil voor deze maat.'):'Nog geen eerdere vergelijkbare uitvoering.')
}
function item(g,e,b=e.prev){
 actions=[];
 const n=Skills37.ref(e),s=allSets(e);
 let workNumber=0;
 const rest=s.map(x=>row(x.warm?'Warming-up':'Set '+(++workNumber),join([setText(e,x),x.effortSource==='chosen'?effort[x.effort]+' (zelf gekozen)':effort[x.effort],x.restMs310?Math.round(x.restMs310/1000)+' sec rust':'']))).join('');
 const extra=n&&e.reps?fold('Skillontwikkeling',p(n.name+' · '+(e.proof37?'Proefniveau':e.level!=null?'Niveau '+(e.level+1):'Uitgevoerd'),'')+p(A.skillHint(e))+button('Bekijk op de skillkaart',()=>Skills37.open(false,false,false,null,n.id))):'';
 const planned=e.prediction?row('Voorstel',join([e.prediction.sets+' sets',e.prediction.target!=null?e.prediction.target+' '+unit(e):'',weight(e,e.prediction.weight)])):'';
 paint(back(g.title,()=>detail(g),manage(g))+`<div class="date310">${esc(form(e)+' · '+date(e.time,true))}</div><h2>${esc(e.name)}</h2>`+
 p(join([s.length?sets(e).length+' werksets':'',effort[e.effort],e.mobSets||e.type==='cardio'?brief(e):'']))+graph(e)+table(g,e,b)+extra+
 fold('Uitvoering en rust',rest+(s.length?p('Rust is alleen zichtbaar voor een gebruikte rusttimer per set.'):''))+
 fold('Oorspronkelijk advies',planned+p(e.reps?e.note:''))+
 button('Bekijk volledige progressie',()=>D36.focus310(e),'full'))
}


function current(g){
 const now=S.history.filter(h=>A.noteKey(h)===g.key);
 if(now.length===g.records.length&&g.records.every(h=>now.some(r=>r.id===h.id&&JSON.stringify(r)===JSON.stringify(h))))return true;
 alert('Deze registratie is gewijzigd. Controleer je bijgewerkte logboek.');open(false);return false
}
function write(k,value){
 const before=S.performance36;
 S.performance36={...before,[k]:{value,at:Math.max(Date.now(),(before?.[k]?.at||0)+1)}};
 if(save()===false){S.performance36=before;return false}return true
}
function clearNote(h){
 const key=A.noteKey(h);
 if(S.performance36?.[key])S.performance36={...S.performance36,[key]:{value:null,at:Math.max(Date.now(),S.performance36[key].at+1)}}
}
function editNote(g){
 if(!current(g))return;
 actions=[];
 const original=JSON.stringify(g.note);
 const chips=Object.entries(A.tags).map(([k,name])=>`<label class="tag310"><input type="checkbox" id="tag310_${k}" ${g.tags.includes(k)?'checked':''} onchange="Journal310.toggle('${k}')"><span>${esc(name)}</span></label>`).join('');
 paint(back('Training',()=>detail(g))+`<section><h2>Hoe ging het?</h2><p>${esc(date(g.t,true))}</p><div class="tags310">${chips}</div>`+
 p('Bewust lichter, weinig tijd, ander apparaat en terug na pauze blijven buiten de prestatievergelijking. De werkelijke belasting telt wel mee. Slaap, lage energie en spierpijn tellen mee voor je herstel.')+
 `<label>Persoonlijke notitie<textarea id="text310" rows="5" maxlength="1600" placeholder="Wat wil je onthouden?">${esc(g.note.text||'')}</textarea></label>`+
 p('De app analyseert je tekst niet. Notities gaan mee in je back-up en, indien gekoppeld, naar Dropbox.')+
 rail(button('Opslaan',()=>{
  if(!current(g))return;
  if(JSON.stringify(A.note(g.h))!==original){alert('De notitie is op een ander apparaat gewijzigd. Open de training opnieuw.');return from(g.h.id)}
  const text=$('text310').value.trim().slice(0,1600),tags=Object.keys(A.tags).filter(k=>$('tag310_'+k).checked);
  if(write(g.key,text||tags.length?{text,tags}:null))from(g.h.id)
 },''),button('Annuleren',()=>detail(g)))+'</section>')
}
function remove(g,one){
 if(!current(g))return;
 if(one)return deleteHistory(S.history.findIndex(x=>x.id===one.id));
 const ids=g.records.map(h=>h.id);
 if([S.draft,CD,MD].some(d=>ids.includes(d?.editId)))return alert('Sluit eerst de bewerking af.');
 if(!confirm((g.isTest?'De meting van ':'De volledige training van ')+date(g.t,true)+' verwijderen, inclusief '+g.records.length+' onderdeel/onderdelen en je notitie? Dit wordt ook met Dropbox gesynchroniseerd.'))return;
 const prev=S;
 S={...S,history:S.history.filter(h=>!ids.includes(h.id)),deletedHistory:uniq([...(S.deletedHistory||[]),...ids])};
 clearNote(g.h);
 if(save()===false){S=prev;return}open(false)
}
function edit(g,h){
 if(!current(g))return;
 if(mixed35||S.draft||MD||CD)return alert('Rond je open training of bewerking eerst af.');
 const i=S.history.findIndex(x=>x.id===h.id);
 if(h.entries.every(e=>e.mobSets))mobEdit35(i);
 else if(h.entries.every(e=>e.type==='cardio'))cEdit(i);
 else editHistory(i)
}
function stamp(first,levels,items){
 if(!first)return;
 const records=first.mixedId?S.history.filter(h=>h.mixedId===first.mixedId):[first];
 for(const h of records){
  if(items){
   h.title310=mixed35.options.title310||'';
   h.entries.forEach(e=>{e.order310=items.findIndex(i=>i.native.id===e.id)})
  }else if(S.draft?.title310)h.title310=S.draft.title310;
  h.wins310=[];
  for(const e of h.entries){
   const j=e.group;
   if(j!=null&&levels[j]<S.levels[j])h.wins310.push(G[j].l[S.levels[j]][0]);
   if(e.skill37&&e.proof37&&j==null&&e.autoProgress!==false&&Skills37.ref(e)&&Skills37.progress310(e.skill37,S.history)>=2&&Skills37.progress310(e.skill37,S.history.filter(r=>!records.includes(r)))<2)h.wins310.push(e.name)
  }
 }
}
function blueprint(g,name=g.title){
 const items=g.entries.slice().sort((x,y)=>(x.order310||0)-(y.order310||0)).map(e=>{
  const base={id:e.id,stable:Skills37.stable(e),name:e.name,level:e.level,type:e.type,registration:e.registration,map:e.map,skill37:e.skill37};
  if(e.type==='cardio')return {...base,minutes:e.minutes,program:e.program,device:e.device,mode:e.mode,...Object.fromEntries(Object.keys(CF).filter(k=>k!=='heart').map(k=>[k,e[k]]))};
  if(e.mobSets)return {...base,mobMode:e.mobMode,mobInfo374:e.mobInfo374,mobSets:e.mobSets.map(s=>({values:s.values,quality:s.quality}))};
  return {...base,setData:allSets(e).map(s=>({weight:s.weight,reps:s.reps,right:s.right,warm:!!s.warm}))}
 });
 const t=g.timing.duration;
 return {name,place:g.place==='?'?'home':g.place,minutes:t?Math.min(120,Math.max(5,Math.ceil(t/60000))):45,items}
}
function saves(){return Object.entries(S.performance36||{}).filter(([k,r])=>k.startsWith('routine310.')&&r?.value?.items?.length)}
function saveRoutine(g){
 if(!current(g))return;
 const name=prompt('Naam van je routine',g.title)?.trim().slice(0,80);if(!name)return;
 if(saves().some(([,r])=>norm(r.value.name)===norm(name))||S.routines.some(r=>norm(r.name)===norm(name)))return alert('Deze routinenaam bestaat al.');
 const bp=blueprint(g,name);
 if(bp.place==='gym'&&g.entries.every(e=>e.reps)&&uniq(bp.items.map(e=>e.stable)).length===bp.items.length){
  const before=S.routines;
  S.routines=[...before,{rid:uid(),ids:bp.items.map(e=>e.stable),name,modified:Date.now()}];
  if(save()===false){S.routines=before;return}
  return R371.open()
 }
 if(write('routine310.'+uid(),bp))routinePage()
}
function templates(){
 if(!saves().length)return '';
 return fold('Mijn opgeslagen trainingen',saves().map(([k,r])=>`<section><h3>${esc(r.value.name)}</h3>`+p(join([places[r.value.place],r.value.items.map(x=>x.name).join(', ')]))+
 rail(button('Exact herhalen',()=>replay(r.value,true)),button('Met actueel advies',()=>replay(r.value,false)),button('Inplannen',()=>schedule(r.value)),button('Verwijderen',()=>{
  if(S.performance36[k]?.at!==r.at)return routinePage();
  if(confirm('Deze opgeslagen training wissen? Los ingeplande kopieën blijven staan.')&&write(k,null))routinePage()
 },'alt red310'))+'</section>').join(''),true)
}
function routinePage(){
 actions=[];paint(back('Historie',()=>open())+button('Mijn gymroutines',()=>R371.open(),'full alt')+(templates()||p('Via Historie → Training → ••• kun je een training als routine bewaren.')),'Routines')
}
function settings(bp){
 return {...smartDefaults35(),location:bp.place,minutes:bp.minutes,allowed:uniq(bp.items.map(form)),required:[],avoid:[],focus:'Automatisch',intensity:'auto',routine310:bp}
}
function schedule(bp){Schedule39.fromSmart(settings(bp))}
function configure(bp){
 $('kind39').disabled=true;
 const box=$('smartBox39');
 if(!box.querySelectorAll)return;
 for(const d of box.querySelectorAll('details'))d.hidden=true;
 const hint=box.querySelector('p.muted');
 if(hint)hint.textContent='Opnieuw inplannen met actuele adviezen. De gekozen oefeningen blijven bewaard. Bij de start controleert de app beschikbaarheid en belasting. '+bp.items.map(e=>e.name).join(' · ');
 $('focus39').closest?.('label')?.setAttribute('hidden','')
}
function resolve(x,lib){
 return lib.find(e=>e.id===x.id&&e.level===x.level&&(!x.skill37||e.skill37===x.skill37))||
 (x.stable!==x.id||x.skill37?lib.find(e=>Skills37.stable(e)===x.stable&&e.level===x.level):null)
}
function replay(bp,exact=false,appointment,planned){
 if(!bp?.items?.length)return alert('Geen oefeningen om te herhalen.');
 if(mixed35||S.draft||CD||MD)return alert('Rond eerst de open training af.');
 refreshLibrary();
 const opt={...settings(bp),...planned,appointment371:appointment,title310:bp.name,energy:'normal',seed:0};
 delete opt.routine310;
 const lib=libRows(),items=[],warnings=[],skipped=[];
 A.batch(()=>{
 for(const x of bp.items){
  const e=resolve(x,lib),f=form(x);
  if((x.setData&&!x.setData.some(s=>!s.warm))||(x.mobSets&&!x.mobSets.length)||!e||!e.active||!e.locations.includes(opt.location)||!Skills37.allowed(e)||(!exact&&e.auto===false)||!opt.allowed.includes(f)||opt.avoid.some(m=>e.map?.[m]>=.5)||
     (e.cat==='strength'&&(e.type!==x.type||(e.registration||'')!==(x.registration||'')))||
     (x.mobInfo374&&JSON.stringify(x.mobInfo374)!==JSON.stringify(snapshot374(e)))){
    skipped.push(x.name);continue
  }
  const ad=e.cat==='cardio'?cAdvice(x):e.cat==='mob'?A.mobility(e):advice(e);
  if(ad.blocked||A.pain(last(e.id))){skipped.push(x.name+' (pijnmelding)');continue}
  const manual=exact||x.mobMode==='test';
  const n=manual?(x.mobSets?.length||x.setData?.filter(s=>!s.warm).length||1):(ad.sets||e.setCount||1);
  const rec=f==='Kracht'||f==='Calisthenics'?status345(e)[0]:0;
  let t=manual?x.setData?.find(s=>!s.warm)?.reps:ad.target;
  const item={itemId:'again:'+uid(),exerciseId:e.id,form:f,name:e.name,sets:n,minutes:f==='Cardio'?(exact?+x.minutes:+ad.minutes):null,weight:manual?x.setData?.find(s=>!s.warm)?.weight:ad.weight,target:t,effort:'normal',map:e.map||{},family:e.family||'',locked:true,recovery:rec,
   rest310:ad.rest310||0,reasons:[manual?'De oorspronkelijke indeling. Controleer de instellingen.':ad.reason||ad.note||'Actueel advies.']};
  if(manual||f==='Cardio')item.repeat310=manual?x:{...x,minutes:item.minutes,resistance:ad.level,updated:true};
  if(rec===2)warnings.push(e.name+' · recente zware belasting.');
  items.push(item)
 }
 });
 if(!items.length)return alert('Geen beschikbare onderdelen. Controleer materiaal, instellingen en eventuele pijnmeldingen. '+skipped.join(', '));
 if(skipped.length)warnings.push('Niet beschikbaar of uitgesloten · '+skipped.join(', ')+'. Controleer het resterende voorstel.');
 warnings.unshift(exact?'Herhaling · controleer per oefening de oude waarden. Uitgevoerde sets staan weer open.':'Zelfde selectie met actuele adviezen. Bekijk belasting en tijd voor de start.');
 smartOpen35();smartOptions35=opt;
 smartProposal35={items,warnings,unfulfilled:[],warmupMinutes:0,estimatedMinutes:0};
 smartRecalc35();smartRender35();window.scrollTo?.(0,0)
}
function preview(p){
 const x=p.repeat310;
 if(x.type==='cardio')return join([x.device,x.program,x.resistance!=null?'Niveau '+x.resistance:'',p.minutes+' min']);
 if(x.mobSets)return x.mobMode==='test'?'Nieuwe meting · vul je actuele bereik in.':'Herhaal de geregistreerde mobiliteitssets.';
 return repeatSets(p).map(s=>(s.warm?'Warming-up · ':'')+setText(x,s)).join(' / ')
}
function repeatSets(p){
 let count=0;
 const a=p.repeat310.setData.filter(s=>s.warm||++count<=p.sets).map(s=>({...s,done:false,effort:'normal',effortSource:'default'}));
 const work=a.filter(s=>!s.warm);
 if(!work.length)throw Error('Geen werksets om te herhalen.');
 for(let i=work.length;i<p.sets;i++)a.push({...work.at(-1)});
 return a
}
function native(p){
 const x=p.repeat310,e=libRows().find(a=>a.id===p.exerciseId);
 if(x.type==='cardio'){
  const n=cNew(e.name);for(const k of Object.keys(CF))if(k in n)n[k]='';
  for(const k of ['mode','device','program',...Object.keys(CF)])if(k!=='heart'&&x[k]!=null&&(!x.updated||['mode','device','program','resistance','incline'].includes(k)))n[k]=x[k];
  n.heart='';n.minutes=p.minutes;n.rpe='';return n
 }
 if(x.mobSets){
  const n=mobNew(e.id);
  n.mode310=x.mobMode;
  n.sets=Array.from({length:p.sets},(_,i)=>{
   const s=x.mobSets[i]||x.mobSets.at(-1),test=x.mobMode==='test';
   return {values:Array.from({length:e.bilateral?2:1},(_,j)=>test?'':s.values?.[j]??''),quality:Array(e.bilateral?2:1).fill(''),feeling:'',done:false}
  });return n
 }
 const n=makeItem({...e,sets:p.sets,target:p.target,weight:p.weight,rest310:p.rest310,note:'Herhaling van de eerder geregistreerde sets.'});
 n.setData=repeatSets(p);
 return n
}
function from(id,finish=false){
 show(3);
 const g=groups.find(g=>g.records.some(r=>r.id===id));if(g)detail(g,finish)
}
return {open,from,run:(n,el)=>actions[n]?.(el),latest:()=>from(S.history.at(-1)?.id,true),clearNote,stamp,filter:(k,x)=>{filter[k]=x;max=12;results()},toggle:k=>{if(['low','high'].includes(k)&&$('tag310_'+k).checked)$('tag310_'+(k==='low'?'high':'low')).checked=false},replay,native,preview,configure,routinePage,pack,brief,diff,blueprint}

})();
