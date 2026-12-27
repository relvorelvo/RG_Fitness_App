/* RG Fitness 3.8. The only persisted clock values are elapsed durations.
   A running rest is a subset of measured time, not an additional interval. */
const Timing380=(()=>{
 'use strict';
 const key='rg-rest380', defaults={auto:true,signal:true};
 let settings={...defaults}, owner=null,kind='',exercise=null,manual,paused=false,rest=null,notice='',ticks=0;
 const num=x=>Number.isFinite(x)&&x>0?x:0;
 const fmt=ms=>{const s=Math.floor(num(ms)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const isSmart=()=>!!owner&&owner===mixed35;
 const clock=()=>isSmart()?mixedClock35:manual;
 const active=()=>isSmart()?mixedTotal35():num(owner?.time380?.activeMs);
 const running=()=>!!owner&&clock()?.running();
 const arr=x=>Array.isArray(x)?x:[];
 function advise(e,x){
   if(x.effort==='pain')return {sec:0,why:'Pijn gemeld · geen nieuwe rust gestart.'};
   const compound=Object.values(e.map||{}).filter(n=>+n>=.5).length>=2;
   let sec=x.warm?60:e.type==='weight'&&compound||e.registration==='distance'||e.proof37?120:
     e.type==='static'||(!compound&&e.type!=='weight')?60:90;
   const why=x.warm?'Warming-up':sec===120?'Zware variant':sec===60?'Korte basisrust':'Standaardrust';
   if(!x.warm&&e.rest310===120)return {sec:120,why:'Persoonlijk advies · setbehoud'};
   if(x.effort==='easy')return {sec:Math.max(60,sec-30),why:why+' · makkelijk'};
   if(x.effort==='hard'||x.effort==='failed')return {sec:120,why:x.effort==='hard'?'Zeer zwaar':'Niet gehaald'};
   return {sec,why}
 }
 function prefs(){
   const box=(k,label)=>'<label><input type="checkbox" '+(settings[k]?'checked':'')+' onchange="Timing380.set(\''+k+'\',this)"> '+label+'</label>';
   return '<h3>Rust tussen sets</h3>'+box('auto','Rusttimer automatisch starten')+box('signal','Trilling en kort geluid als de rust voorbij is')+
    '<p class="muted">Na een set kracht of calisthenics met nog een set te gaan. Ook bij Smart Training. Je kunt altijd zelf starten of bijstellen. Geluid en trillingen hangen af van je apparaat. Deze instellingen gelden op dit apparaat.</p>'+
    '<details><summary>Hoe kiest de timer de rust?</summary><p>60 s bij warming-up, statische of eenvoudige lichaamsgewichtsoefeningen. 90 s bij de overige gewone sets. 120 s bij samengestelde gewichtsoefeningen, loaded carries en proefniveaus.</p><p>Makkelijk verlaagt de basis met 30 s tot minimaal 60 s. Bij zeer zwaar of niet gehaald wordt het 120 s. Bij pijn start er geen timer.</p></details>'
 }
 function set(k,el){
   if(!Object.hasOwn(defaults,k))return;
   const next={...settings,[k]:!!el.checked};
   try{disk36.setItem(key,JSON.stringify(next));settings=next}
   catch{el.checked=settings[k];alert('De instelling kon niet worden opgeslagen.')}
 }
 function signal(){
   if(!settings.signal||document.hidden)return;
   try{navigator.vibrate?.(200)}catch{}
   try{const c=new AudioContext(),o=c.createOscillator(),gain=c.createGain();gain.gain.value=.08;
     o.connect(gain);gain.connect(c.destination);o.start();o.stop(c.currentTime+.2);o.onended=()=>c.close()}catch{}
 }
 function stop(msg=''){rest=null;notice=msg}
 // Called for each valid delta actually accepted by Learning35.clock.
 function count(delta){
   if(!owner||!rest)return;
   const ms=Math.min(delta,rest.left);
   owner.time380.restMs=num(owner.time380.restMs)+ms;
   if(rest.source)rest.source.restMs310=num(rest.source.restMs310)+ms;
   rest.left-=ms;
   if(rest.left<=0){stop('Rust klaar');signal()}
 }
 function sync(){if(owner)clock()?.flush()}
 function start(sec,why='Handmatig',source=null){
   sync();
   if(!running()||kind!=='strength'||![60,90,120].includes(sec))return;
   source=source||exercise?.setData?.filter(x=>x.done).at(-1);rest={left:sec*1000,total:sec*1000,why,source};
   notice='';if($('presets380'))$('presets380').hidden=true;paint()
 }
 function adjust(sec){
   sync();if(!rest)return;
   if(!sec||rest.left+sec*1000<=0)stop('Rust gestopt');
   else{
     const delta=Math.min(sec*1000,600000-rest.left);
     rest.left+=delta;rest.total+=delta
   }
   paint()
 }
 function done(e,x){
   if(!owner||kind!=='strength'||exercise!==e)return;
   sync();
   if(!x.done){undo(x);return}
   stop();
   if(x.effort==='pain'){notice='Pijn gemeld · geen timer';return}
   if(!settings.auto||!running()||e.skip||!e.setData.some(a=>!a.done))return;
   const a=advise(e,x);if(a.sec)start(a.sec,a.why,x)
 }
 function undo(x){
   if(rest?.source===x){sync();stop();paint()}
 }
 function remaining(){
   if(!exercise||document.hidden||paused)return false;
   if(kind==='strength')return !exercise.skip&&exercise.setData.some(s=>!s.done);
   if(kind==='mob')return exercise.status!=='skip'&&arr(exercise.sets).some(s=>!s.done);
   return !['done','skip'].includes(exercise.status)
 }
 function update(){
   if(!owner||isSmart())return;
   manual.select(remaining()?owner.time380:null);
   if(!manual.running()&&!paused)stop();
   paint()
 }
 function checkpoint(){
   if(owner!==S.draft||!owner||isSmart()||owner.editId)return;
   try{(window.coachWrite35||((k,v)=>disk36.setItem(k,v)))('coach-v3',JSON.stringify(S))}
   catch{const msg=$('localnotice35');if(msg){msg.hidden=false;msg.textContent='Tijdmeting kon niet lokaal worden opgeslagen. Controleer je opslagruimte.'}}
 }
 function detach(){
   if(!owner)return;
   sync();if(!isSmart()){manual.select(null);checkpoint()}
   owner=null;exercise=null;kind='';paused=false;stop();$('timer').hidden=true
 }
 function mount(d,k){
   const next=mixedAttached35?mixed35:d,e=d?.items[d.index];
   if(!d||d.editId||!e||d.mode==='test'){detach();$('timer').hidden=true;return}
   if(next!==owner){detach();owner=next;owner.startedAt??=new Date().toISOString();
    owner.time380??={activeMs:0,restMs:0};paused=!!document.hidden}
   sync();
   if(e!==exercise){stop();exercise=e;kind=k}
   if(!isSmart())update();
   else if(!running()&&!mixedPaused35)stop();
   const panel=$('timer');
   if(panel.hidden||panel.dataset?.view380!==k+isSmart()){
    if(panel.dataset)panel.dataset.view380=k+isSmart();
    panel.innerHTML='<div class="top380"><button class="alt" onclick="Timing380.pause()" id="pause380"></button>'+
     '<details id="details380"><summary><span id="elapsed380"></span> · Tijd</summary><div id="break380"></div></details>'+
     (k==='strength'?'<button class="alt" id="manual380" onclick="Timing380.presets()">Rust</button>':'')+'</div>'+
     (k==='strength'?'<div id="presets380" hidden>'+[60,90,120].map(n=>'<button class="alt" onclick="Timing380.start('+n+')">'+n+' s</button>').join('')+'</div>'+
      '<div id="rest380" hidden><div class="bar380"><strong id="clock"></strong><button class="alt" onclick="Timing380.adjust(-15)">−15 s</button><button class="alt" onclick="Timing380.adjust(15)">+15 s</button><button class="alt" onclick="Timing380.adjust(0)">Stop</button></div><progress id="progress380"></progress><small id="why380"></small></div><span class="notice380" id="notice380" role="status"></span>':'');
   }
   panel.hidden=false;paint()
 }
 function presets(){const el=$('presets380');el.hidden=!el.hidden;paint()}
 function pause(){
   if(!owner)return;
   if(isSmart()){if(mixedRemaining35(mixedCurrent35()))mixedToggle35()}
   else{paused=!paused;update();checkpoint()}
   paint()
 }
 function stats(d,total,stamp=Date.now()){
   const measured=Math.round(num(total)),warm=Math.min(measured,Math.round(num(d.warmup?.activeMs)));
   const duration=stamp-Date.parse(d.startedAt);
   return {activeMs:measured,restMs:Math.min(measured-warm,Math.round(num(d.time380?.restMs))),warmMs:warm,
     elapsedMs:Number.isFinite(duration)&&duration>=measured-1000?Math.max(measured,duration):null,
     partial:!!d.time380?.invalidTime||!!d.items?.some(x=>x.invalidTime)}
 }
 function breakdown(t,live=false){
   const line=(k,v)=>'<div><span>'+k+'</span><b>'+fmt(v)+'</b></div>';
   const active=num(t.activeMs),warm=num(t.warmMs),rest=num(t.restMs);
   return '<div class="split380">'+(Number.isFinite(t.elapsedMs)?line('Van start tot '+(live?'nu':'einde'),t.elapsedMs):'')+
     line('Gemeten trainingstijd',active)+line('Oefenen en invoeren',active-warm-rest)+line('Rust met timer',rest)+
     (warm?line('Losse warming-up',warm):'')+(Number.isFinite(t.elapsedMs)?line('Buiten de meting',t.elapsedMs-active):'')+
     '</div><p class="muted">De gemeten tijd omvat de open oefening, inclusief invoer en rust, en een gestarte warming-up. Rust zonder timer valt onder oefenen en invoeren. Pauzes, schermvergrendeling en tijd buiten de oefening tellen niet mee. Bij cardio blijft de ingevulde duur leidend voor de prestatie.</p>'+
     (t.partial?'<p class="warn">De tijdmeting is onderbroken. Alleen gemeten tijd is opgenomen.</p>':'')
 }
 function history(h){
   if(!h.time380)return '';
   return '<details class="report380"><summary>Gemeten tijd · '+fmt(h.time380.activeMs)+'</summary>'+breakdown(h.time380)+'</details>'
 }
 function capture(d){
   if(d===owner)sync();
   if(d.editId||!d.time380)return {};
   return {startedAt:d.startedAt,time380:stats(d,d===mixed35?mixedTotal35():d.time380.activeMs)}
 }
 function paint(){
   if(!owner)return;
   const text=(id,s)=>{const a=$(id);if(a&&a.textContent!==s)a.textContent=s};
   const run=running(),can=isSmart()?mixedRemaining35(mixedCurrent35()):exercise&&(kind==='strength'?!exercise.skip&&exercise.setData.some(x=>!x.done):kind==='mob'?mobStatus(exercise)==='Open'||mobStatus(exercise)==='Deels afgerond':exercise.status==='open');
   text('elapsed380',fmt(active()));
   text('pause380',run?'Pauzeer':can?'Hervat':'Gestopt');
   if($('pause380'))$('pause380').disabled=!can;
   if(!can&&rest)stop();
   if($('details380')?.open)$('break380').innerHTML=breakdown(stats(owner,active()),true);
   if(kind!=='strength')return;
   if($('manual380')){
    $('manual380').disabled=!run;
    $('manual380').setAttribute?.('aria-expanded',String(!$('presets380')?.hidden));
   }
   if($('presets380')&&!run)$('presets380').hidden=true;
   if($('rest380'))$('rest380').hidden=!rest;
   text('notice380',notice);
   if(!rest)return;
   text('clock',fmt(Math.ceil(rest.left/1000)*1000));
   text('why380',(run?'Rust':'Gepauzeerd')+' · '+rest.why+' · '+Math.round(rest.total/1000)+' s');
   const p=$('progress380');if(p){p.max=rest.total;p.value=rest.left}
 }
 function init(){
   try{const data=JSON.parse(disk36.getItem(key));for(const k in defaults)if(typeof data?.[k]==='boolean')settings[k]=data[k]}catch{}
   manual=Learning35.clock(()=>performance.now(),count);
   setInterval(()=>{
    if(!owner)return;
    sync();paint();if(++ticks%5===0&&running())checkpoint()
   },1000);
   function hide(){
    if(!owner)return;
    if(!isSmart()){paused=true;manual.select(null);checkpoint()}
    paint()
   }
   document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else paint()});
   window.addEventListener('pagehide',hide);
   document.addEventListener('toggle',e=>{if(e.target?.id==='details380')paint()},true)
 }
 return {init,prefs,set,advise,mount,update,detach,done,undo,adjust,pause,start,count,paint,presets,capture,history,
    get remainingMs(){return rest?.left||0},get measured(){return active()}};
})();
