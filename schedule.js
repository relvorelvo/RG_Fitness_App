/* RG Fitness 3.9. Civil dates only. Plans never become workout records on their own. */
const Schedule39=(()=>{
'use strict';
const prefix='cal39.plan.',change='cal39.once.',places={home:'Thuis',gym:'Gym',out:'Buiten'};
const short=['Ma','Di','Wo','Do','Vr','Za','Zo'],forms=smartForms35;
const stamp=d=>[d.getFullYear().toString().padStart(4,'0'),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>stamp(new Date()),date=d=>new Date(d+'T12:00:00'),valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&stamp(date(d))===d;
const add=(d,n)=>{let x=date(d);x.setDate(x.getDate()+n);return stamp(x)};
const dow=d=>(date(d).getDay()+6)%7,week=d=>add(d,-dow(d));
const days=(d,n)=>Array.from({length:n},(_,i)=>add(d,i));
const fmt=(d,full=false)=>date(d).toLocaleDateString('nl-NL',full?{weekday:'long',day:'numeric',month:'long',year:'numeric'}:{weekday:'short',day:'numeric',month:'short'});
const get=k=>S.performance36?.[k]?.value;
const routines=()=>S.routines||[],lookup=rid=>routines().find(r=>R371.key(r)===rid);
const recurring=p=>Array.isArray(p?.days)&&p.days.length>0;
const matches=(p,d)=>recurring(p)?d>=p.day&&(!p.end||d<=p.end)&&p.days.includes(dow(d)):p.day===d;
const ident=(p,d)=>recurring(p)?p.id+'@'+d:p.id;
const linked=()=>new Set(S.history.filter(h=>h.entries?.length).map(h=>h.context?.appointment371).filter(Boolean));
const draftId=()=>mixed35?.options?.appointment371||S.draft?.context?.appointment371;
function clean(p){
 let allowed=Array.isArray(p?.allowed)?forms.filter(x=>p.allowed.includes(x)):[...forms];
 return {location:Object.hasOwn(places,p?.location)?p.location:'home',minutes:Number.isInteger(p?.minutes)&&p.minutes>=5&&p.minutes<=240?p.minutes:30,
  focus:smartFocus35.includes(p?.focus)?p.focus:'Automatisch',intensity:['low','normal','high'].includes(p?.intensity)?p.intensity:'auto',
  allowed,required:allowed.filter(x=>p?.required?.includes?.(x)),avoid:muscles.filter(x=>p?.avoid?.includes?.(x)),
  muscle39:muscles.includes(p?.muscle39)?p.muscle39:'',...(p?.coach311?.title?{coach311:p.coach311}:{}),...(p?.routine310?{routine310:p.routine310}:{})}
}
function plans(){
 const list=[];
 for(const [k,row] of Object.entries(S.performance36||{})){
  let p=row?.value;
  if(!k.startsWith(prefix)||!p||typeof p.id!=='string'||prefix+p.id!==k||!valid(p.day)||!['smart','rest','routine'].includes(p.kind))continue;
  if(p.kind==='routine'&&!lookup(p.rid))continue;
  if(p.days!==undefined&&(!Array.isArray(p.days)||!p.days.every(i=>Number.isInteger(i)&&i>=0&&i<7)))continue;
  if(p.end&&!valid(p.end))continue;
  list.push(p)
 }
 for(const r of routines())for(const d of r.dates||[])if(valid(d.day))list.push({kind:'routine',rid:R371.key(r),id:d.id,day:d.day,legacy:true});
 return list
}
function occurrence(p,origin,done){
 const id=ident(p,origin),x=get(change+id);
 if(x?.deleted||!matches(p,origin))return null;
 const value=x?.override||p,day=valid(x?.day)?x.day:origin,r=value.kind==='routine'?lookup(value.rid):null;
 if(value.kind==='routine'&&!r)return null;
 return {id,day,origin,p,kind:value.kind,r,name:r?.name||value.name||(value.kind==='rest'?'Rustdag':'Slimme training'),options:clean(value.options),
  status:done.has(id)?'done':x?.skip?'skip':draftId()===id?'active':value.kind==='rest'?'rest':'open'}
}
// Resolve exceptions separately so a moved day stays visible outside its source month.
function entries(start,count=1){
 const visible=new Set(days(start,count)),done=linked(),result=[],all=plans();
 const moved=new Map();
 for(const [k,x] of Object.entries(S.performance36||{}))if(k.startsWith(change)&&visible.has(x?.value?.day)&&valid(x.value.origin)){
   const id=k.slice(change.length).split('@')[0];
   if(!moved.has(id))moved.set(id,new Set());
   moved.get(id).add(x.value.origin)
 }
 for(const p of all){
  const origins=recurring(p)?new Set([...visible,...(moved.get(p.id)||[])]):[p.day];
  for(const origin of origins){
   if(!matches(p,origin))continue;
   const o=occurrence(p,origin,done);
   if(o&&visible.has(o.day))result.push(o)
  }
 }
 return result.sort((a,b)=>a.day.localeCompare(b.day)||a.id.localeCompare(b.id))
}
function recorded(){
 return sessions35().filter(g=>g.some(r=>r.entries?.length)).map(g=>({day:stamp(new Date(g[0].date)),group:g}))
}
function put(k,value){
 const previous=S.performance36;
 S.performance36={...previous,[k]:{value,at:Math.max(Date.now(),(previous?.[k]?.at||0)+1)}};
 if(save()===false){S.performance36=previous;return false}return true
}
function once(o,props){
 return put(change+o.id,{...get(change+o.id),origin:o.origin,...props})
}
function routineDates(r){
 const rid=R371.key(r),now=today(),done=linked(),out=[];
 for(const p of plans())if(p.rid===rid&&!recurring(p)){
  const o=occurrence(p,p.day,done);if(o&&o.status==='open')out.push(o)
 }
 return out.concat(entries(now,28).filter(o=>recurring(o.p)&&o.p.rid===rid&&o.status==='open')).sort((a,b)=>a.day.localeCompare(b.day))
}
function signature(o){
 if(o.kind==='rest')return {};
 let weights={};
 function merge(m){for(const [k,v] of Object.entries(m||{}))if(+v>0)weights[k]=Math.max(weights[k]||0,+v)}
 if(o.r){
  const ids=new Set(o.r.ids);
  for(const e of libRows())if(ids.has(e.id)||ids.has(Skills37.stable(e)))merge(e.map)
 }else{
  const p=o.options;
  if(p.routine310){for(const x of p.routine310.items||[])merge(x.map);if(p.routine310.items?.some(x=>x.type==='cardio'))weights.Cardio=1;return weights}
  const sets={Push:[0,1,2],Pull:[3,4,14,15],Bovenlichaam:[0,1,2,3,4,14,15],Onderlichaam:[6,7,8,9,10,11,12,17],Armen:[1,4,14],Core:[5,18],Skills:[2,5]};
  if(p.allowed.some(f=>f==='Kracht'||f==='Calisthenics')){
   const indices=sets[p.focus]||[];
   if(p.muscle39)weights[p.muscle39]=1;
   if(muscles.includes(p.focus))weights[p.focus]=1;
   for(const i of indices)weights[muscles[i]]=1;
   if(!Object.keys(weights).length&&['Automatisch','Full body'].includes(p.focus))
    for(const m of muscles)weights[m]=.35
  }
  if(p.required.includes('Cardio')||p.focus==='Conditie'||p.allowed.length===1&&p.allowed[0]==='Cardio')weights.Cardio=1;
  for(const k of p.avoid)delete weights[k]
 }
 return weights
}
function context(day=today(),omit=''){
 const neighbors=entries(add(day,-2),5).filter(o=>o.id!==omit&&o.day>=today()&&o.status==='open');
 const loads={},sources=[];
 for(const o of neighbors){
  const m=signature(o);
  if(!Object.keys(m).length)continue;
  const weight=o.day===day?1.25:o.day===add(day,-1)||o.day===add(day,1)?1:.4;
  for(const [k,v] of Object.entries(m))loads[k]=Math.min(2,(loads[k]||0)+v*weight);
  sources.push({day:o.day,name:o.name,map:m})
 }
 return {loads,sources}
}
function evaluate(day,o,ctx,records,signature0){
 const map=signature0||signature(o),overlap=m=>Object.keys(map).filter(k=>map[k]>0&&m[k]>0);
 const tasks=entries(day).filter(t=>t.id!==o.id&&!['done','skip'].includes(t.status));
 const same=records.filter(t=>t.day===day);
 const recent=records.filter(t=>t.day>=add(day,-1)&&t.day<=day);
 const hit=new Set(),other=overlap(ctx.loads);
 for(const h of recent)for(const r of h.group)for(const e of r.entries||[]){
   for(const m of overlap(e.type==='cardio'?{Cardio:1}:e.map||{}))hit.add(m)
 }
 const reasons=[];
 if(tasks.length)reasons.push(tasks.some(t=>t.kind==='rest')?'Er staat een rustdag.':'Al ingepland op deze dag · '+tasks.map(t=>t.name).join(', ')+'.');
 if(same.length)reasons.push('Je hebt die dag al getraind.');
 if(hit.size)reasons.push('Ook getraind op deze of de vorige dag · '+[...hit].join(', ')+'.');
 if(other.length)reasons.push('Overlap met je planning · '+other.join(', ')+'.');
 return {day,reasons,cost:tasks.length*6+same.length*4+hit.size*2+other.reduce((s,k)=>s+ctx.loads[k]*map[k],0)}
}
function suggest(start,o){
 const records=recorded(),map=signature(o);
 return days(start,7).map(day=>evaluate(day,o,context(day,o.id),records,map)).sort((a,b)=>a.cost-b.cost||a.day.localeCompare(b.day))
}
let selected='',view='week',actions=[],editState=null,flash='',snapshot=null;
function btn(s,fn,primary=false,attr=''){
 return '<button type="button" class="'+(primary?'':'alt')+'" onclick="Schedule39.run('+(actions.push(fn)-1)+')" '+attr+'>'+esc(s)+'</button>'
}
const rail=(...buttons)=>'<div class="rail39">'+buttons.join('')+'</div>';
const el=(s,cl='')=>'<p class="'+cl+'">'+esc(s)+'</p>';
const nav=(body,title='Planning')=>{
 $('title').textContent=title;
 v.innerHTML='<div class="cal39">'+body+'</div>';
 window.scrollTo?.(0,0)
};
const summary=o=>o.kind==='rest'?'Een dag voor herstel':o.r?'Gym · '+o.r.ids.length+' oefeningen':places[o.options.location]+' · '+o.options.minutes+' min · '+(o.options.muscle39||o.options.focus);
const badge=o=>({active:'Bezig',skip:'Overgeslagen',done:'Uitgevoerd',rest:'Rust',open:o.day<today()?'Gemist':o.day===today()?'Vandaag':'Gepland'})[o.status];
const same=(a,b)=>a.name===b.name&&JSON.stringify(a.r?.ids)===JSON.stringify(b.r?.ids)&&a.id===b.id&&a.day===b.day&&a.status===b.status&&JSON.stringify(a.p)===JSON.stringify(b.p)&&JSON.stringify(a.options)===JSON.stringify(b.options);
function current(o){return entries(o.day).find(a=>same(a,o))}
function guard(o){
 if(!current(o)){alert('Deze afspraak is gewijzigd. Bekijk de bijgewerkte planning.');open(o.day);return false}
 return true
}
function after(day,msg){flash=msg;open(day)}
function resume(){if(mixed35)mixedOverview35();else if(S.draft)session()}
function launch(o,adapt=false){
 const fresh=current(o);
 if(!fresh)return guard(o);
 if(fresh.status==='active')return resume();
 if(fresh.status!=='open')return open(fresh.day);
 if(mixed35||S.draft||MD||CD)return alert('Rond je open training eerst af.');
 if(fresh.day!==today()&&!confirm('Deze afspraak staat op '+fmt(fresh.day,true)+'. Nu uitvoeren en op de werkelijke trainingsdatum registreren?'))return;
 snapshot=fresh;
 if(fresh.r)return adapt?R371.adapt(fresh.r,fresh):R371.start(fresh.r,fresh);
 if(fresh.options.routine310)return Journal310.replay(fresh.options.routine310,false,fresh.id,fresh.options);
 smartOpen35();
 const opt={...smartOptions35,...fresh.options,energy:'normal',appointment371:fresh.id};
 try{smartProposal35=smartPlan35({...opt,fromMap37:true});smartOptions35=opt;smartRender35()}
 catch{smartOptions35=opt;smartSettings35();$('smart_error').textContent='Controleer je materiaal en voorkeuren en maak een nieuw voorstel.'}
}
function ready(id){
 if(!id||snapshot?.id!==id)return true;
 return guard(snapshot)
}
function move(o){
 if(!guard(o))return;
 actions=[];
 nav('<section><div class="tag">Afspraak verplaatsen</div><h2>'+esc(o.name)+'</h2>'+el(fmt(o.day,true))+
 '<label>Nieuwe datum<input type="date" id="move39" min="'+today()+'" value="'+(o.day<today()?today():add(o.day,1))+'"></label>'+
 rail(btn('Verplaatsen',()=>{
  let day=$('move39').value;
  if(!valid(day)||day<today())return alert('Kies vandaag of een latere datum.');
  if(!guard(o)||!approveDay(day,o))return;
  if(once(o,{day,skip:false}))after(day,'Afspraak verplaatst.')
 },true),btn('Annuleren',()=>open(o.day)))+'</section>')
}
function approveDay(day,o){
 const others=entries(day).filter(t=>t.id!==o.id&&t.status!=='skip'&&t.status!=='done');
 if(o.kind==='routine'&&others.some(a=>a.r&&a.p.rid===o.p.rid)){alert('Deze routine staat al op deze datum.');return false}
 return !others.length||confirm('Al gepland op '+fmt(day)+': '+others.map(a=>a.name).join(', ')+'. Toch combineren?')
}
function skip(o){
 if(!guard(o))return;
 if(once(o,{skip:o.status!=='skip'}))after(o.day,o.status==='skip'?'Afspraak hersteld.':'Overgeslagen. Je kunt deze keuze hier herstellen.')
}
function remove(o){
 if(guard(o)&&confirm('Alleen deze afspraak verwijderen?')&&once(o,{deleted:true}))after(o.day,'Afspraak verwijderd.')
}
function activeSeries(p){return draftId()?.startsWith?.(p.id+'@')}
function endSeries(p){
 if(activeSeries(p))return alert('Rond eerst de lopende training van deze reeks af.');
 if(JSON.stringify(get(prefix+p.id))!==JSON.stringify(p))return open();
 if(confirm('De reeks en de bijbehorende afspraken verwijderen? Uitgevoerde trainingen blijven in je historie staan.')&&put(prefix+p.id,null))after(selected,'Reeks verwijderd.')
}
function card(o,records){
 const a=o.status==='active',repeat=recurring(o.p),openTask=o.status==='open',key=o.kind==='rest'?'rest':o.status;
 let info='';
 if(openTask&&!o.r){
  const q=o.options;
  const details=[q.required.length?'Verplicht · '+q.required.join(', '):q.allowed.join(', '),q.avoid.length?'Uitgesloten · '+q.avoid.join(', '):'',q.intensity==='auto'?'':'Intensiteit · '+({low:'Licht',normal:'Normaal',high:'Zwaar'})[q.intensity]].filter(Boolean);
  info='<details><summary>Trainingsvoorkeuren</summary>'+details.map(x=>el(x)).join('')+'</details>'
 }
 if(o.r&&openTask&&o.day===today())info=el(R371.check(o.r).status,'muted');
 if(openTask){
  const warning=evaluate(o.day,o,context(o.day,o.id),records).reasons;
  if(warning.length)info+='<details><summary>Let op bij het plannen</summary>'+warning.map(x=>el(x)).join('')+'</details>'
 }
 return '<article class="entry39 '+key+'39"><div class="tag">'+badge(o)+(repeat?' · Wekelijks':'')+'</div><h3>'+esc(o.name)+'</h3>'+
 el(summary(o),'muted')+info+
 (a?rail(btn('Hervatten',resume,true)):openTask?rail(btn(o.r?'Start routine':'Maak voorstel',()=>launch(o),true),o.r?btn('Slim aanpassen',()=>launch(o,true)):'',btn('Verplaatsen',()=>move(o))):'')+
 (a?'':'<details><summary>Afspraak beheren</summary>'+rail(
 o.status==='skip'?btn('Herstellen',()=>skip(o)):o.kind!=='rest'?btn('Overslaan',()=>skip(o)):'',
 o.kind==='rest'||o.status==='skip'?btn('Verplaatsen',()=>move(o)):'',
 o.p.legacy?'':btn(repeat?'Deze keer wijzigen':'Wijzigen',()=>editor(o,'once')),
 btn('Kopiëren',()=>editor(o,'copy')),btn('Deze afspraak wissen',()=>remove(o)),
 repeat?btn('Reeks wijzigen',()=>editor(o.p,'series')):'')+'</details>')+'</article>'
}
function toHistory(g){Journal310.from(g[0].id)}
function header(){
 return rail(btn('Week',()=>{view='week';open(selected)},view==='week'),btn('Maand',()=>{view='month';open(selected)},view==='month'),
 btn('Weekschema',()=>{view='series';open(selected)},view==='series'))
}
function series(){
 const all=plans().filter(recurring).sort((a,b)=>a.days[0]-b.days[0]);
 return '<section>'+header()+'<h2>Mijn weekschema</h2>'+el('Kies zelf op welke dagen iets terugkomt. Dagen zonder afspraak blijven vrij.','muted')+
 rail(btn('+ Wekelijkse afspraak',()=>editor(null,'weekly'),true))+'</section>'+
 (all.map(p=>'<section><div class="tag">'+esc(p.days.map(i=>short[i]).join(' · '))+'</div><h3>'+esc(lookup(p.rid)?.name||p.name)+'</h3>'+
 el(summary({...p,r:lookup(p.rid),options:clean(p.options)}))+
 el('Vanaf '+fmt(p.day,true)+(p.end?' t/m '+fmt(p.end,true):'')+(p.end&&p.end<today()?' · Afgelopen':''),'muted')+
 rail(btn('Reeks wijzigen',()=>editor(p,'series')),btn('Reeks verwijderen',()=>endSeries(p)))+'</section>').join('')||
 '<section><h3>Geen vast schema</h3>'+el('Begin bijvoorbeeld met calisthenics op maandag en mobiliteit op woensdag. Je kunt op de kalender altijd één keer afwijken.')+'</section>')
}
function shift(n){
 if(view==='week')return open(add(selected,n*7));
 const d=date(selected),num=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);
 d.setDate(Math.min(num,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));open(stamp(d))
}
function open(d=today(),mode){
 if(mixedAttached35||mixedWarming35||!$('timer').hidden)show(1);
 selected=valid(d)?d:today();if(mode)view=mode;else if(!arguments.length&&view==='series')view='week';
 actions=[];editState=null;
 const msg=flash?'<p role="status" class="flash39">'+esc(flash)+'</p>':'';flash='';
 if(view==='series')return nav(msg+series());
 const monthly=view==='month',first=monthly?selected.slice(0,7)+'-01':selected,start=week(first);
 const n=monthly?Math.ceil((dow(first)+new Date(date(first).getFullYear(),date(first).getMonth()+1,0).getDate())/7)*7:7;
 const slots=entries(start,n),history=recorded(),now=today();
 const grid=days(start,n).map(day=>{
  const events=slots.filter(o=>o.day===day&&o.status!=='done'),done=history.filter(h=>h.day===day);
  const flags=[events.some(o=>o.status==='open'||o.status==='active')&&[day<now?'Gemist':'Gepland',day<now?'late':'planned'],done.length&&['Uitgevoerd','done'],events.some(o=>o.status==='rest')&&['Rust','rest'],events.some(o=>o.status==='skip')&&['Overgeslagen','skip']].filter(Boolean);
  return '<button class="alt cell39 '+(monthly&&day.slice(0,7)!==selected.slice(0,7)?'outside39':'')+'" aria-label="'+esc(fmt(day,true)+' '+flags.map(f=>f[0]).join(' '))+'" aria-pressed="'+(day===selected)+'" '+(day===now?'aria-current="date"':'')+' onclick="Schedule39.open(\''+day+'\')">'+Number(day.slice(-2))+'<span>'+flags.map(f=>'<i class="'+f[1]+'39"></i>').join('')+'</span></button>'
 }).join('');
 const title=monthly?date(selected).toLocaleDateString('nl-NL',{month:'long',year:'numeric'}):fmt(start).slice(3)+' – '+fmt(add(start,6)).slice(3)+' '+add(start,6).slice(0,4);
 const previous=slots.filter(o=>o.day===selected&&o.status!=='done'),done=history.filter(h=>h.day===selected);
 const tools=rail(btn('Vandaag',()=>open(today())),btn('Kies datum',()=>{$('jump39').hidden=!$('jump39').hidden}));
 nav(msg+'<div class="layout39"><section>'+header()+'<div class="slide39">'+btn('‹',()=>shift(-1),false,'aria-label="Vorige periode"')+'<b>'+esc(title)+'</b>'+btn('›',()=>shift(1),false,'aria-label="Volgende periode"')+
 '</div><div class="grid39">'+short.map(s=>'<small>'+s+'</small>').join('')+grid+'</div>'+
 '<div class="legend39">'+[['planned','Gepland'],['done','Uitgevoerd'],['rest','Rust'],['late','Gemist'],['skip','Overgeslagen']].map(([k,l])=>'<span><i class="'+k+'39"></i>'+l+'</span>').join('')+'</div>'+tools+
 '<label id="jump39" hidden>Datum<input type="date" value="'+selected+'" onchange="if(this.value)Schedule39.open(this.value)"></label></section>'+
 '<section><div class="tag">'+(now===selected?'Vandaag':'Dagoverzicht')+'</div><h2>'+fmt(selected,true)+'</h2>'+
 (selected<now?'':rail(btn('+ Inplannen',()=>editor(),true),btn('Rustdag',()=>editor(null,'rest'))))+
 previous.map(o=>card(o,history)).join('')+
 done.map(h=>'<article class="entry39 done39"><div class="tag">Uitgevoerd</div><h3>'+esc(h.group.map(t=>t.type).join(' · '))+'</h3>'+el(h.group.reduce((a,t)=>a+(t.entries?.length||0),0)+' oefeningen')+rail(btn('Bekijk training',()=>toHistory(h.group)))+'</article>').join('')+
 (!previous.length&&!done.length?el(selected<now?'Geen training geregistreerd.':'Vrije dag. Je kunt altijd spontaan trainen.','muted'):'')+
 '</section></div>')
}
function select(id,label,values,value){
 return '<label>'+esc(label)+'<select id="'+id+'">'+values.map(([k,n])=>'<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>'
}
function editor(src=null,mode='new',seed=null,r=null){
 actions=[];
 const single=mode==='once',series=mode==='series',copy=mode==='copy';
 const day=series?src.day:single&&src.day>=today()?src.day:copy?add(src.day<today()?today():src.day,1):selected<today()?today():selected;
 const kind=src?.kind||(r?'routine':mode==='rest'?'rest':'smart');
 const opt=clean(seed||src?.options||smartDefaults35());
 const weekly=mode==='weekly'||series,rid=r?R371.key(r):src?.p?.rid||src?.rid;
 const options=[['smart','Slimme training'],...(routines().length?[['routine','Gymroutine']]:[]),['rest','Rustdag']];
 editState={src,mode,opt};
 const weekdays=series?src.days:[dow(day)];
 let chosenDays=false;
 const muscle=opt.muscle39;
 nav('<section class="form39"><h2>'+(series?'Reeks wijzigen':single?'Afspraak wijzigen':copy?'Afspraak kopiëren':'Inplannen')+'</h2>'+
 '<label>Datum<input type="date" id="date39" min="'+(series&&day<today()?day:today())+'" value="'+day+'"></label>'+
 select('kind39','Onderdeel',options,kind)+
 '<div id="routineBox39">'+select('rid39','Gymroutine',routines().map(x=>[R371.key(x),x.name]),rid)+el('Je actuele selectie en inzetbaarheid worden gecontroleerd bij het starten.','muted')+'</div>'+
 '<div id="smartBox39"><label>Naam (optioneel)<input id="name39" maxlength="60" placeholder="Slimme training" value="'+esc(src?.kind==='smart'?src.name:seed?.routine310?.name||opt.coach311?.title||'')+'"></label>'+
 '<div class="two39">'+select('place39','Locatie',Object.entries(places),opt.location)+'<label>Minuten<input id="min39" type="number" min="5" max="240" value="'+opt.minutes+'"></label></div>'+
 select('focus39','Focus',smartFocus35.map(f=>[f,f]),opt.focus)+(opt.coach311?el('Coach · '+opt.coach311.title+' · bij de start opnieuw getoetst aan je voorkeuren.','muted'):'')+
 (muscle?'<label><input id="muscle39" type="checkbox" checked> Extra aandacht voor '+esc(muscle)+'</label>':'')+
 '<details '+(opt.required.length||opt.allowed.length!==forms.length?'open':'')+'><summary>Trainingsvormen en intensiteit</summary>'+
 forms.map((f,i)=>select('form39_'+i,f,[['allow','Mogelijk'],['require','Verplicht'],['off','Uitsluiten']],opt.required.includes(f)?'require':opt.allowed.includes(f)?'allow':'off')).join('')+
 select('intensity39','Intensiteit',[['auto','Automatisch'],['low','Licht'],['normal','Normaal'],['high','Zwaar']],opt.intensity)+'</details>'+
 '<details><summary>Spieren uitsluiten ('+opt.avoid.length+')</summary>'+muscles.map((m,i)=>'<label><input type="checkbox" id="avoid39_'+i+'" '+(opt.avoid.includes(m)?'checked':'')+'> '+esc(m)+'</label>').join('')+'</details>'+
 el('Je bewaart de voorkeuren. Bij de start maakt de planner een nieuw voorstel met je huidige herstel, doelen en materiaal. Je kunt je energie dan aanpassen.','muted')+'</div>'+
 '<div id="freq39" '+(series||single?'hidden':'')+'><label><input type="checkbox" id="repeat39" '+(weekly?'checked':'')+'> Wekelijks herhalen</label></div>'+
 '<div id="repeatBox39"><p>Op welke dagen?</p><div class="weekdays39">'+short.map((s,i)=>'<label><input type="checkbox" id="day39_'+i+'" '+(weekdays.includes(i)?'checked':'')+'><span>'+s+'</span></label>').join('')+'</div>'+
 '<label>Tot en met (optioneel)<input type="date" id="end39" value="'+(series&&valid(src.end)?src.end:'')+'"></label>'+el('De eerste afspraak valt op de eerste gekozen weekdag vanaf de startdatum.','muted')+'</div>'+
 '<div id="suggestBox39">'+rail(btn('Vergelijk 7 dagen',compare))+'<div id="result39" aria-live="polite"></div></div>'+
 rail(btn('Opslaan',commit,true),btn('Annuleren',()=>open(selected)))+'</section>','Planning');
 $('kind39').disabled=single||series;
 $('rid39').disabled=single||series;
 $('date39').disabled=series;
 $('repeat39').onchange=$('kind39').onchange=refresh;
 short.forEach((s,i)=>$('day39_'+i).onchange=()=>{chosenDays=true});
 $('date39').onchange=()=>{if(!chosenDays&&!series&&valid($('date39').value))short.forEach((s,i)=>$('day39_'+i).checked=i===dow($('date39').value))};
 $('result39').closest?.('section')?.addEventListener('input',()=>{$('result39').innerHTML=''});
 refresh()
 if(opt.routine310)Journal310.configure(opt.routine310)
}
function refresh(){
 const k=$('kind39').value,w=$('repeat39').checked;
 $('smartBox39').hidden=k!=='smart';$('routineBox39').hidden=k!=='routine';
 $('repeatBox39').hidden=!w;$('suggestBox39').hidden=w||k==='rest'
}
function read(){
 const {src,mode,opt}=editState,series=mode==='series',day=$('date39').value,kind=$('kind39').value;
 if(!valid(day)||!series&&day<today())return alert('Kies vandaag of een latere datum.');
 const p={kind,day,name:'Rustdag',days:[]};
 if(kind==='smart'){
  const allowed=forms.filter((x,i)=>$('form39_'+i).value!=='off'),required=forms.filter((x,i)=>$('form39_'+i).value==='require');
  const minutes=+$('min39').value;
  if(!allowed.length||!Number.isInteger(minutes)||minutes<5||minutes>240)return alert('Kies minstens één trainingsvorm en 5–240 minuten.');
  p.name=$('name39').value.trim().slice(0,60)||'Slimme training';
  p.options=clean({coach311:opt.coach311,routine310:opt.routine310,location:$('place39').value,minutes,allowed,required,focus:$('focus39').value,intensity:$('intensity39').value,
   avoid:muscles.filter((m,i)=>$('avoid39_'+i).checked),muscle39:opt.muscle39&&$('muscle39').checked?opt.muscle39:''})
 }else if(kind==='routine'){
  p.rid=$('rid39').value;
  if(!lookup(p.rid))return alert('Kies een bestaande gymroutine.');
  p.name=lookup(p.rid).name
 }
 if($('repeat39').checked){
  p.days=short.map((_,i)=>i).filter(i=>$('day39_'+i).checked);
  p.end=$('end39').value;
  if(!p.days.length||p.end&&(!valid(p.end)||!days(day,7).some(d=>matches(p,d))))return alert('Kies minstens één weekdag binnen de gekozen periode.')
 }
 if(series)p.id=src.id;
 return p
}
function compare(){
 const p=read();if(!p)return;
 const o={...p,id:editState.mode==='once'?editState.src.id:'',r:lookup(p.rid)};
 const ranked=suggest(p.day,o);
 $('result39').innerHTML=el('Minste overlap bovenaan. De vergelijking gebruikt je historie en de verwachte belasting rond elke datum.','muted')+
 ranked.map((a,i)=>'<div class="choice39">'+btn(fmt(a.day),()=>{$('date39').value=a.day;$('date39').onchange();$('result39').innerHTML=el('Gekozen · '+fmt(a.day,true),'flash39')},i===0)+
 '<small>'+esc(a.reasons.join(' ')||'Geen bekende overlap')+'</small></div>').join('')
}
function commit(){
 const p=read();if(!p)return;
 const {mode,src}=editState;
 if(mode==='once'&&!guard(src))return;
 if(mode==='series'){
  if(activeSeries(src))return alert('Rond eerst de lopende training af.');
  if(JSON.stringify(get(prefix+p.id))!==JSON.stringify(src))return open();
  if(p.day<today()&&!confirm('Dit wijzigt de hele reeks, ook eerdere open afspraken. Je trainingshistorie blijft gelijk. Doorgaan?'))return
 }
 if(p.kind==='smart'){
  const q=p.options;
  const pool=libRows().filter(e=>e.active&&e.auto!==false&&e.locations.includes(q.location)&&Skills37.allowed(e)&&!q.avoid.some(m=>e.map?.[m]>=.5)&&e.state37!=='lock'&&!(e.cat==='mob'&&(/measurement|meting|test/i.test(e.purpose||'')||e.id.startsWith('t'))));
  const formsHere=pool.map(SmartPlanner.form);
  if((!q.allowed.some(f=>formsHere.includes(f))||q.required.some(f=>!formsHere.includes(f)))&&!confirm('Met je huidige materiaal of uitsluitingen is een trainingsvorm mogelijk niet beschikbaar. Toch de voorkeuren bewaren?'))return
 }
 let day=p.day;
 if(recurring(p)){
  const from=p.day<today()?today():p.day;
  day=days(from,7).find(d=>matches(p,d))||p.day;
  const conflict=entries(from,28).find(o=>o.p.id!==p.id&&matches(p,o.day)&&!['done','skip'].includes(o.status));
  if(conflict&&!confirm('Er is overlap in de komende vier weken, onder meer op '+fmt(conflict.day)+' met '+conflict.name+'. Toch bewaren?'))return
 }else if(!approveDay(day,{id:mode==='once'?src.id:'',kind:p.kind,p}))return;
 if(mode==='once'){
  if(!once(src,{day,override:p,skip:false}))return
 }else{
  p.id=p.id||uid();if(!put(prefix+p.id,p))return
 }
 view='week';after(day,recurring(p)?'Weekschema opgeslagen.':'Afspraak opgeslagen.')
}
function fromSmart(opt){selected=today();view='week';editor(null,'new',opt)}
function weeklyRoutine(r){selected=today();view='week';editor(null,'weekly',null,r)}
function nextToday(){
 const list=entries(today());
 return ['active','open','rest'].map(s=>list.find(x=>x.status===s)).find(Boolean)
}
function hero(icon){
 const o=nextToday();if(!o){
  if(entries(today()).some(t=>t.status==='done'))return '<section class="today372"><div class="tag">Vandaag</div><h2>Training afgerond</h2><p>Je resultaten staan in je historie.</p><button class="full" onclick="show(3)">Bekijk training '+icon(6)+'</button></section>';
  return ''
 }
 return '<section class="today372"><div class="tag">Vandaag ingepland</div><h2>'+esc(o.name)+'</h2><p>'+esc(summary(o))+'</p>'+
 '<button class="full" onclick="Schedule39.quick()">'+(o.status==='active'?'Hervatten':o.r?'Start routine':o.kind==='rest'?'Bekijk planning':'Maak voorstel')+' '+icon(6)+'</button></section>'
}
function quick(){const o=nextToday();return o&&o.kind!=='rest'?launch(o):open(today(),'week')}
function next(){
 const next=entries(today(),56).find(o=>o.status==='open'||o.status==='rest');
 return next?next.day===today()?'Vandaag':fmt(next.day):'Kalender'
}
function notice(opt){
 const sources=context(today(),opt.appointment371).sources;
 return (opt.appointment371?el('Ingeplande training · je kunt het voorstel voor vandaag nog aanpassen.','flash39'):'')+
 (sources.length?el('Ook in je planning · '+sources.map(x=>fmt(x.day)+' '+x.name).join(', ')+'. Bij vergelijkbaar herstel krijgen oefeningen met minder overlap voorrang.','muted'):'')+
 (opt.appointment371?'<button class="full alt" onclick="Schedule39.back()">Terug naar planning</button>':'<button class="full alt" onclick="Schedule39.fromSmart(smartOptions35)">Deze voorkeuren inplannen</button>')
}
return {back:()=>open(snapshot?.id===smartOptions35?.appointment371?snapshot?.day:today(),'week'),ready,open,editor,entries,context,routineDates,remove,launch,hero,quick,next,fromSmart,weeklyRoutine,notice,today,add,suggest,run:i=>actions[i]?.()}
})();
