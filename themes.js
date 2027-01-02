/* RG Fitness 3.9.0. Appearance is local to the current storage namespace. */
const Theme372=(()=>{
 const key='rg-appearance', names={mint:'Mint',daglicht:'Daglicht',tempo:'Tempo',bries:'Bries'};
 const descriptions=['Rustig en vertrouwd','Speels en kleurrijk','Krachtig en compact','Fris en ruim'];
 const chrome={mint:['#eff7f5','#0c1922'],daglicht:['#fffcf6','#181830'],tempo:['#f3f3f2','#101011'],bries:['#ffffff','#061e2a']};
 const paths=["M3 10L12 3 21 10V21H15V14H9V21H3Z","M5 8v8m3-11v14m8-14v14m3-11v8M2 12h3m3 0h8m3 0h3","M3 20V4M3 20H21M6 14L11 9 14 12 21 5M16 5H21V10","M3 11A9 9 0 1 1 6 19M3 5V11H9M12 7V12L16 14","M3 6H14M18 6H21M3 12H6M10 12H21M3 18H14M18 18H21M14 4H18V8H14ZM6 10H10V14H6ZM14 16H18V20H14Z","M21 12A9 9 0 1 1 12 3M17 12A5 5 0 1 1 12 7M12 12L21 3M17 3H21V7","M9 5L16 12 9 19","M12 4A9 9 0 1 0 12.1 4M12 8V13L16 15M9 1H15","M6 20L11 15 9 10 6 13H3M10 10L15 6 18 10H22M11 15L16 16 19 21M16 3A1.5 1.5 0 1 0 16.1 3","M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M7 15H10M14 15H17","M4 6L12 10 20 6M12 10V15L7 22M12 15L17 22M10 4A2 2 0 1 1 14 4A2 2 0 1 1 10 4","M2 12H7L10 4 14 20 17 12H22","M4 13L9 18 20 6"];
 const icon=(n)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23"><path d="'+paths[n]+'" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const prefKey='rg-mode', modes={light:'Licht',dark:'Donker',system:'Systeem volgen'};
 const system=window.matchMedia?.('(prefers-color-scheme: dark)');
 let current='mint',store,preference;
 function selected(){return preference||(['daglicht','bries'].includes(current)?'light':'dark')}
 function actual(){return selected()==='system'?(system?.matches?'dark':'light'):selected()}
 function describe(){return names[current]+' · '+modes[actual()]+(selected()==='system'?' (systeem)':'')}
 function paint(){
   const mode=actual(),html=document.documentElement;
   if(html){
    html.dataset.theme=current;
    html.dataset.mode=mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',chrome[current][mode==='dark'?1:0]);
   }
   for(const b of document.querySelectorAll('[data-skin]'))b.setAttribute('aria-pressed',String(b.dataset.skin===current));
   for(const b of document.querySelectorAll('[data-appearance]'))b.setAttribute('aria-pressed',String(b.dataset.appearance===selected()));
   const label=document.getElementById('skinName'),msg=document.getElementById('skinStatus');
   if(label)label.textContent=describe();
   if(msg)msg.textContent=describe()+(inDemo36?' · Alleen in deze demo':'');
   document.getElementById('map37')?.recolor380?.()
 }
 function init(disk){
  store=disk;
  try{
   const a=disk.getItem(key),b=disk.getItem(prefKey);
   if(Object.hasOwn(names,a))current=a;
   if(Object.hasOwn(modes,b))preference=b;
  }catch{}
  paint();
  const update=()=>{if(selected()==='system')paint()};
  if(system?.addEventListener)system.addEventListener('change',update);
  else system?.addListener?.(update)
 }
 function write(k,x){
  try{store.setItem(k,x);return true}catch{
    const msg=document.getElementById('skinStatus');
    if(msg)msg.textContent='Opslaan lukt niet. Controleer je profiel en de opslagruimte van je browser.';
    return false
  }
 }
 function choose(name){
   if(!Object.hasOwn(names,name)||!write(key,name))return false;
   current=name;paint();return true
 }
 function mode(name){
   if(!Object.hasOwn(modes,name)||!write(prefKey,name))return false;
   preference=name;paint();return true
 }
 function quick(){
   return '<button class="switch380 alt" type="button" onclick="Theme372.toggle()"><span class="toDark380"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 17A9.5 9.5 0 0 1 7 3A10 10 0 1 0 21 16Z"/></svg><span>Donkere modus inschakelen</span></span><span class="toLight380"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M19 19L17.5 17.5M5 19L6.5 17.5M19 5L17.5 6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Lichte modus inschakelen</span></span></button>'
 }
 function options(){
  return '<h3>Kleurmodus</h3><div class="modes380" role="group" aria-label="Kleurmodus">'+Object.entries(modes).map(([k,label])=>'<button class="alt" data-appearance="'+k+'" aria-pressed="'+(selected()===k)+'" onclick="Theme372.mode(this.dataset.appearance)">'+label+'</button>').join('')+'</div><p class="muted">Systeem volgt de kleurmodus van dit apparaat. Met het zonnetje of maantje op Home kies je weer een vaste modus.</p>'
 }
 function picker(){
  return '<h3>Visueel thema</h3><p>'+(inDemo36?'In de demo geldt je keuze tot je de pagina verlaat.':'Je keuze geldt meteen voor de hele app. Elk profiel kan op dit apparaat een eigen thema gebruiken.')+'</p><div class="skins372">'+
  Object.keys(names).map((id,i)=>'<button type="button" class="alt" data-skin="'+id+'" aria-pressed="'+(id===current)+'" onclick="Theme372.choose(this.dataset.skin)"><span class="sample372" aria-hidden="true"><i></i><i></i><i></i></span><b>'+names[id]+'</b><small>'+descriptions[i]+'</small></button>').join('')+
  '</div>'+options()+'<p id="skinStatus" role="status">'+describe()+'</p>'
 }
 function home(){
  const now=new Date(),date=now.toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'short'}),h=now.getHours();
  const greeting=h<6?'Goedenacht':h<12?'Goedemorgen':h<18?'Goedemiddag':'Goedenavond';
  const log=Log125.home(),recent=log.last,last=recent?new Date(recent.date).toLocaleDateString('nl-NL',{day:'numeric',month:'short'}):'';
  const link=(text,i,to,desc='')=>'<button class="alt jump372" onclick="'+to+'">'+icon(i)+'<span>'+esc(text)+'</span><small>'+esc(desc)+'</small>'+icon(6)+'</button>';
  const open=Daily125.hero(icon),schedule=Schedule39.hero(icon);
  const pending=o=>o.status==='open'&&o.kind!=='rest';
  const upcoming=Schedule39.entries(Schedule39.today(),56).find(pending)||Schedule39.entries(Schedule39.add(Schedule39.today(),56),310).find(pending);
  const lighter=!open&&Coach311.todayAdvice();
  const rest=Schedule39.entries(Schedule39.today()).some(o=>o.status==='rest');
  const today=open||(lighter&&!rest?'<section class="today372"><div class="tag">Advies voor vandaag</div><h2>Vandaag liever lichter</h2><p>'+esc(lighter)+'</p><button class="full" onclick="Coach311.light()">Lichte training maken '+icon(6)+'</button><div class="grid lighterR3"><button class="alt" onclick="mobility()">Mobiliteit</button><button class="alt" onclick="Schedule39.open();Schedule39.editor(null,&quot;rest&quot;)">Rust inplannen</button></div></section>':schedule||'<section class="today372"><div class="tag">Voor vandaag</div><h2>Full-body training</h2><p>Basisprogramma thuis</p><button class="full" onclick="startHome()">Start thuistraining '+icon(6)+'</button></section>');
  const next=upcoming&&(!schedule||open||lighter||upcoming.day!==Schedule39.today())?'<div class="short372">'+link(upcoming.name,9,"Schedule39.open('"+upcoming.day+"')",upcoming.day===Schedule39.today()?'Vandaag ingepland':new Date(upcoming.day+'T12:00').toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'short'}))+'</div>':'';
  return '<div class="home372"><div class="hello372">'+quick()+'<span>'+esc(date)+'</span><h2>'+greeting+'<i>.</i></h2></div>'+today+next+
  '<button class="full alt smart372" onclick="smartOpen35()">'+icon(11)+'Slimme training samenstellen</button>'+
  (open?'':Coach311.home())+'<div class="short372"><h3>Snel naar</h3>'+link('Mijn planning',9,'Schedule39.open()',Schedule39.next())+link('Mijn coach',5,'Coach311.open()')+link('Mijn doelen',5,'show(2);D36.jump(8)')+link('Mijn progressie',2,'show(2)')+link(recent?'Laatste training':'Historie',3,'show(3)',last)+(log.tests?link('Mobiliteitsmetingen',2,'show(2);D36.jump(5)',String(log.tests)):'')+'</div></div>'+
  '<section><h3>Zelf samenstellen</h3><div class="grid">'+[['Thuistraining','chooseHome362()'],['Gym','startGym()'],['Cardio','cardio()'],['Mobiliteit','mobility()']].map(([n,f])=>'<button class="alt" onclick="'+f+'">'+n+'</button>').join('')+'</div></section>'
 }
 let focusItem=null,at=0,all=false;
 function sets(e){
   if(focusItem!==e){focusItem=e;at=e.setData[e.uiSet125]&&!e.setData[e.uiSet125].done?e.uiSet125:Math.max(0,e.setData.findIndex(x=>!x.done));all=false}
   at=Math.min(at,e.setData.length-1);
   return '<div class="setlist372" aria-label="Sets">'+e.setData.map((x,i)=>'<button class="alt" aria-pressed="'+(!all&&i===at)+'" onclick="Theme372.focus('+i+')" data-complete="'+!!x.done+'">'+(x.done?'✓ ':'')+Flow.setName(e,i)+'</button>').join('')+'<button class="alt" aria-pressed="'+all+'" onclick="Theme372.focus(-1)">Alle</button></div>'
 }
 function focus(i){all=i<0;if(!all){at=i;item().uiSet125=i;save()}session()}
 function appended(){if(!all)item().uiSet125=at=item().setData.length-1}
 function advance(i){
   if(!item().setData[i].done)return;all=false;
   const a=item().setData;
   let j=a.findIndex((x,k)=>k>i&&!x.done);if(j<0)j=a.findIndex(x=>!x.done);
   if(j>=0)item().uiSet125=at=j
 }
 function ring(e,i){
   let a=e.setData,step=360/a.length;
   return '<svg class="ring372" aria-hidden="true" viewBox="0 0 120 120">'+a.map((x,j)=>'<circle cx="60" cy="60" r="55" pathLength="360" fill="none" stroke="'+(x.done?'var(--positive)':j===i?'var(--accent)':'var(--border)')+'" stroke-dasharray="'+(step-Math.min(step*.16,4))+' 360" stroke-width="4" transform="rotate('+(step*j-90)+' 60 60)"/>').join('')+'</svg>'
 }
 return {get all(){return all},get current(){return current},get name(){return describe()},get appearance(){return actual()},get setting(){return selected()},mode,toggle:()=>mode(actual()==='dark'?'light':'dark'),init,choose,picker,home,icon,sets,focus,advance,appended,ring,visible:i=>all||at===i}
})();
