/* RG Fitness 3.8. Local drafts retain a wall-clock reference. Shared records contain durations.
   A running rest is a subset of measured time, not an additional interval. */
const Timing380=(()=>{
 'use strict';
 const key='rg-rest380', defaults={auto:true,signal:true};
 let settings={...defaults}, owner=null,kind='',exercise=null,manual,paused=false,rest=null,notice='',ticks=0;
 const num=x=>Number.isFinite(x)&&x>0?x:0;
 const fmt=ms=>{const s=Math.floor(num(ms)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const isSmart=()=>!!owner&&owner===mixed35;
 const active=()=>num(owner?.time380?.activeMs);
 const running=()=>!!owner&&!paused;
 let restoring=false,detached=false,audio=null,pending=false;
 function prime(){
   if(!settings.signal||typeof AudioContext==='undefined')return;
   try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
 }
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
    '<p class="muted">Na een set kracht of calisthenics met nog een set te gaan. Ook bij Smart Training. Je kunt altijd zelf starten of bijstellen. De tijd loopt door bij vergrendeling. Je toestel kan het signaal uitstellen of blokkeren tot je terugkomt. Deze instellingen gelden op dit apparaat.</p>'+
    '<details><summary>Hoe kiest de timer de rust?</summary><p>60 s bij warming-up, statische of eenvoudige lichaamsgewichtsoefeningen. 90 s bij de overige gewone sets. 120 s bij samengestelde gewichtsoefeningen, loaded carries en proefniveaus.</p><p>Makkelijk verlaagt de basis met 30 s tot minimaal 60 s. Bij zeer zwaar of niet gehaald wordt het 120 s. Bij pijn start er geen timer.</p></details>'
 }
 function set(k,el){
   if(!Object.hasOwn(defaults,k))return;
   const next={...settings,[k]:!!el.checked};
   try{disk36.setItem(key,JSON.stringify(next));settings=next;if(k==='signal')scheduleTone()}
   catch{el.checked=settings[k];alert('De instelling kon niet worden opgeslagen.')}
 }
 // Ask the audio clock to play even when the browser delays JavaScript timers.
 let queued=null;
 function cancelTone(){
   try{queued?.osc.stop()}catch{}
   queued=null
 }
 function playTone(delay){
   const c=audio;
   if(!c||c.state!=='running')return false;
   try{
     const osc=c.createOscillator(),gain=c.createGain(),start=c.currentTime+delay;
     osc.frequency.value=690;gain.gain.setValueAtTime(0,start);
     gain.gain.linearRampToValueAtTime(.085,start+.012);
     gain.gain.exponentialRampToValueAtTime(.0001,start+.28);
     osc.connect(gain);gain.connect(c.destination);
     osc.start(start);osc.stop(start+.30);
     if(delay>0)queued={osc,start};
     return true
   }catch{return false}
 }
 function scheduleTone(){
   cancelTone();
   if(rest&&!paused&&settings.signal)playTone(rest.left/1000)
 }
 function signal(played=false){
   if(!settings.signal)return;prime();
   let sent=false;try{sent=!!navigator.vibrate?.(200)}catch{}
   pending=!(played||playTone(0)||sent)&&document.hidden
 }
 function stop(msg=''){cancelTone();rest=null;notice=msg;pending=false;store()}
 // Called for each valid delta actually accepted by Learning35.clock.
 function count(delta){
   if(!owner||!rest)return;
   const ms=Math.min(delta,rest.left);
   owner.time380.restMs=num(owner.time380.restMs)+ms;
   if(rest.source)rest.source.restMs310=num(rest.source.restMs310)+ms;
   rest.left-=ms;
   if(rest.left<=0){
     const played=queued&&audio.currentTime>=queued.start-.03;
     if(played)queued=null;
     stop('Rust klaar');signal(!!played)
   }
 }
 function store(){
   if(!owner)return;
   const live=owner.time380.live;
   live.paused=paused;
   live.rest=rest?{left:rest.left,total:rest.total,why:rest.why,
     index:owner.items.findIndex(x=>(isSmart()?x.native:x)===rest.exercise),set:rest.exercise?.setData?.indexOf(rest.source)}:null
 }
 function sync(){
   if(!owner)return;
   const t=owner.time380,now=Date.now(),delta=now-t.live.stamp;
   t.live.stamp=now;
   if(!paused){
     if(delta>=0&&delta<=86400000){t.activeMs=num(t.activeMs)+delta;count(delta)}
     else{t.invalidTime=true;stop('Controleer de tijd op je apparaat')}
   }
   store()
 }
 function end(d){
   if(owner!==d)return;
   sync();owner=null;exercise=null;kind='';paused=false;detached=false;stop();$('timer').hidden=true
 }
 function connect(next){
   if(next===owner)return;
   if(owner){sync();paused=true;persist();end(owner)}
   owner=next;
   owner.startedAt??=new Date().toISOString();
   owner.time380??={activeMs:isSmart()?mixedTotal35():0,restMs:0};
   const t=owner.time380;
   t.live??={stamp:Date.now(),paused:false};
   paused=!!t.live.paused;
   const a=t.live.rest;
   rest=null;kind='';exercise=null;
   if(a&&a.left>0){
     exercise=isSmart()?owner.items[a.index]?.native:owner.items[a.index];
     if(exercise?.setData){kind='strength';rest={...a,exercise,source:exercise.setData[a.set]}}
   }
   sync()
 }
 function persist(){if(restoring)return;store();if(isSmart())mixedPersist35(true);else checkpoint()}
 function overview(d){
   connect(d);sync();detached=false;
   const bar=$('timer');
   if(!rest){
    bar.innerHTML='<div class="top380"><strong id="elapsed380"></strong><small>Trainingstijd</small></div>';
    if(bar.dataset)bar.dataset.view380='overview'
   }
   bar.hidden=false;paint();persist()
 }
 function start(sec,why='Handmatig',source=null){
   sync();
   if(!running()||kind!=='strength'||![60,90,120].includes(sec))return;
   source=source||exercise?.setData?.filter(x=>x.done).at(-1);rest={exercise,left:sec*1000,total:sec*1000,why,source};
   prime();scheduleTone();notice='';persist();if($('presets380'))$('presets380').hidden=true;paint()
 }
 function adjust(sec){
   sync();if(!rest)return;
   if(!sec||rest.left+sec*1000<=0)stop('Rust gestopt');
   else{
     const delta=Math.min(sec*1000,600000-rest.left);
     rest.left+=delta;rest.total+=delta;scheduleTone()
   }
   persist();paint()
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
 function update(){if(owner){sync();paint()}}
 function checkpoint(){
   if(owner&&(owner===MD||owner===CD)){Daily125.saveLocal();return}
   if(owner!==S.draft||!owner||isSmart()||owner.editId)return;
   try{(window.coachWrite35||((k,v)=>disk36.setItem(k,v)))('coach-v3',JSON.stringify(S))}
   catch{const msg=$('localnotice35');if(msg){msg.hidden=false;msg.textContent='Tijdmeting kon niet lokaal worden opgeslagen. Controleer je opslagruimte.'}}
 }
 function detach(){
   if(!owner)return;
   if(![mixed35,S.draft,MD,CD].includes(owner)){end(owner);return}
   sync();if(!detached)persist();detached=true;paint()
 }
 function mount(d,k,forced){
   const next=forced||(mixedAttached35?mixed35:d),e=d?.items[d.index];
   if(!d||d.editId||!e||d.mode==='test'){detach();return}
   connect(next);sync();detached=false;
   if(e!==exercise){notice='';exercise=e}
   kind=k;
   const panel=$('timer');
   if(panel.hidden||panel.dataset?.view380!==k+isSmart()){
    if(panel.dataset)panel.dataset.view380=k+isSmart();
    panel.innerHTML='<div class="top380"><button class="alt" onclick="Timing380.pause()" id="pause380"></button>'+
     '<details id="details380"><summary><span id="elapsed380"></span> · Tijd</summary><div id="break380"></div></details>'+
     (k==='strength'?'<button class="alt" id="manual380" onclick="Timing380.presets()">Rust</button>':'')+'</div>'+
     (k==='strength'||rest?'<div id="presets380" hidden>'+[60,90,120].map(n=>'<button class="alt" onclick="Timing380.start('+n+')">'+n+' s</button>').join('')+'</div>'+
      '<div id="rest380" hidden><div class="bar380"><strong id="clock"></strong><button class="alt" onclick="Timing380.adjust(-15)">−15 s</button><button class="alt" onclick="Timing380.adjust(15)">+15 s</button><button class="alt" onclick="Timing380.adjust(0)">Stop</button></div><progress id="progress380"></progress><small id="why380"></small></div><span class="notice380" id="notice380" role="status"></span>':'');
   }
   panel.hidden=false;paint();persist();measureBar()
 }
 function presets(){const el=$('presets380');el.hidden=!el.hidden;paint()}
 function pause(){
   if(!owner)return;
   sync();paused=!paused;scheduleTone();
   if(isSmart()){mixedPaused35=paused;mixedSyncClock35()}
   paint();persist()
 }
 function stats(d,total,stamp=Date.now()){
   const measured=Math.round(num(total)),warm=Math.min(measured,Math.round(num(d.warmup?.activeMs)));
   const duration=stamp-Date.parse(d.startedAt);
   return {version121:true,activeMs:measured,restMs:Math.min(measured-warm,Math.round(num(d.time380?.restMs))),warmMs:warm,
     elapsedMs:Number.isFinite(duration)&&duration>=measured-1000?Math.max(measured,duration):null,
     partial:!!d.time380?.invalidTime||!!d.items?.some(x=>x.invalidTime)}
 }
 function breakdown(t,live=false){
   const line=(k,v)=>'<div><span>'+k+'</span><b>'+fmt(v)+'</b></div>';
   const active=num(t.activeMs),warm=num(t.warmMs),rest=num(t.restMs);
   return '<div class="split380">'+(Number.isFinite(t.elapsedMs)?line('Van start tot '+(live?'nu':'einde'),t.elapsedMs):'')+
     line('App-tijd',active)+line(t.version121?'Overige trainingstijd':'Oefenen en invoeren',active-warm-rest)+line('Rust met timer',rest)+
     (warm?line('Losse warming-up',warm):'')+(Number.isFinite(t.elapsedMs)?line('Buiten de meting',t.elapsedMs-active):'')+
     '</div><p class="muted">'+(t.version121?'De tijd loopt van start tot afronden, inclusief rust, andere schermen en schermvergrendeling. Alleen een handmatige pauze telt niet mee. Bij cardio telt de ingevulde duur voor je prestatie.':'De gemeten tijd omvat de open oefening, inclusief invoer en rust, en een gestarte warming-up. Rust zonder timer valt onder oefenen en invoeren. Pauzes, schermvergrendeling en tijd buiten de oefening tellen niet mee. Bij cardio blijft de ingevulde duur leidend voor de prestatie.')+'</p>'+
     (t.partial?'<p class="warn">De tijdmeting is onderbroken. Alleen gemeten tijd is opgenomen.</p>':'')
 }
 function history(h){
   if(!h.time380)return '';
   return '<details class="report380"><summary>Tijd in de app · '+fmt(h.time380.activeMs)+'</summary>'+breakdown(h.time380)+'</details>'
 }
 function capture(d){
   if(d===owner)sync();
   if(d.editId||!d.time380)return {};
   return {startedAt:d.startedAt,time380:stats(d,d.time380.activeMs)}
 }
 function paint(){
   if(!owner)return;
   const text=(id,s)=>{const a=$(id);if(a&&a.textContent!==s)a.textContent=s};
   const run=running();
   text('elapsed380',fmt(active()));text('pause380',run?'Pauzeer':'Hervat');
   text('overviewPause121',run?'Pauzeren':'Hervatten');
   if(detached)$('timer').hidden=!rest;
   if($('details380')?.open)$('break380').innerHTML=breakdown(stats(owner,active()),true);
   if(kind!=='strength'&&!$('rest380'))return;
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
 function measureBar(){
   const bar=$('timer');if(!bar?.getBoundingClientRect)return;
   document.documentElement.style.setProperty('--timer125',bar.hidden?'0px':bar.getBoundingClientRect().height+'px')
 }
 function init(){
   if(typeof ResizeObserver!=='undefined')new ResizeObserver(measureBar).observe($('timer'));
   try{const data=JSON.parse(disk36.getItem(key));for(const k in defaults)if(typeof data?.[k]==='boolean')settings[k]=data[k]}catch{}
   document.addEventListener('pointerdown',()=>{if(owner)prime()},{passive:true});
   const old=[S.draft,mixed35,MD,CD].filter(d=>d?.time380?.live).sort((a,b)=>Number(a.time380.live.paused)-Number(b.time380.live.paused)||b.time380.live.stamp-a.time380.live.stamp)[0];
   if(old?.time380?.live){
     const x=old===mixed35?old.items[old.index]?.native:old.items[old.index];
     if(x){
       restoring=true;connect(old);if(rest)mount({items:[x],index:0},'strength',old);detach();restoring=false
     }
   }
   setInterval(()=>{
    if(!owner)return;
    sync();if(rest&&!queued&&audio?.state==="running")scheduleTone();paint();if(++ticks%5===0&&running())persist()
   },1000);
   function refresh(){
     if(!owner)return;
     sync();if(rest&&!document.hidden)scheduleTone();if(!document.hidden&&pending){pending=false;signal()}
     paint();persist()
   }
   document.addEventListener('visibilitychange',refresh);window.addEventListener('pagehide',refresh);window.addEventListener('pageshow',refresh);
   document.addEventListener('toggle',e=>{if(e.target?.id==='details380')paint()},true)
 }
 return {end,overview,get paused(){return paused},init,prefs,set,advise,mount,update,detach,done,undo,adjust,pause,start,count,paint,presets,capture,history,
    get remainingMs(){return rest?.left||0},get measured(){return active()}};
})();
