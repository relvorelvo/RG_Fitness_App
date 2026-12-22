/* RG Fitness 3.5 | Shared document v3. No access tokens, UI state or live drafts. */
const RGSync35 = (() => {
  'use strict';
  const fields=['location','minutes','focus','intensity','forms','avoid'];
  const resets=['preferences','timings'];
  const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const number=x=>Number.isSafeInteger(x)&&x>=0;
  const list=(a,p)=>Array.isArray(a)&&a.every(p);
  const id=x=>typeof x==='string'&&x.length>0;
  const canonical=x=>JSON.stringify(x,(_,v)=>object(v)
    ?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
  const eq=(x,y)=>canonical(x)===canonical(y);
  const clone=x=>JSON.parse(JSON.stringify(x));
  const get=(p,k)=>k==='forms'?(p?.allowed?{allowed:p.allowed,required:p.required||[]}:undefined):p?.[k];
  function put(o,k,v){
    if(k==='forms')Object.assign(o,v);
    else o[k]=v;
  }
  function cleanOptions(o){
    const out={};
    for(const k of fields)if(get(o,k)!==undefined)put(out,k,get(o,k));
    return out;
  }
  // A pair of form lists is one setting. Never combine 'required' with a
  // different device's incompatible 'allowed'. Do not restamp unchanged values.
  function remember(planner,options,opened,now=Date.now()){
    const p={...planner}, values=cleanOptions(p.options), marks={...p.optionMarks};
    for(const k of fields){
      const value=get(options,k), old=get(p.options,k);
      if(value===undefined||eq(value,old)||(old!==undefined&&opened&&eq(value,get(opened,k))))continue;
      put(values,k,value);
      marks[k]={revision:(marks[k]?.revision||0)+1,at:now};
    }
    return {...p,options:values,optionMarks:marks};
  }
  function mergePlanner(l={},r={},base={}){
    const options={},optionMarks={},resetAt={};
    for(const k of fields){
      const a=get(l.options,k),b=get(r.options,k),prev=get(base.options,k);
      const left=l.optionMarks?.[k],right=r.optionMarks?.[k];
      const rank=(left?.revision||0)-(right?.revision||0)||
                 (left?.at||0)-(right?.at||0);
      let local;
      if(a===undefined&&b===undefined)continue;
      if(a===undefined||b===undefined)local=b===undefined;
      else if(rank)local=rank>0;
      else if(prev!==undefined&&eq(a,prev)!==eq(b,prev))local=eq(b,prev);
      else local=canonical(a)>=canonical(b);
      put(options,k,local?a:b);
      const stamp=local?left:right;
      if(stamp)optionMarks[k]=stamp;
    }
    for(const k of resets){
      const at=Math.max(l.resetAt?.[k]||0,r.resetAt?.[k]||0,base.resetAt?.[k]||0);
      if(at)resetAt[k]=at;
    }
    const p={};
    if(Object.keys(options).length)p.options=options;
    if(Object.keys(optionMarks).length)p.optionMarks=optionMarks;
    if(Object.keys(resetAt).length)p.resetAt=resetAt;
    return p;
  }
  function validPlanner(p){
    if(p===undefined)return true;
    if(!object(p))return false;
    const o=p.options;
    if(o!==undefined){
      if(!object(o))return false;
      if(o.location!==undefined&&!['home','gym','out'].includes(o.location))return false;
      if(o.minutes!==undefined&&(!Number.isInteger(o.minutes)||o.minutes<5||o.minutes>120))return false;
      if(o.focus!==undefined&&!smartFocus35.includes(o.focus))return false;
      if(o.intensity!==undefined&&!['auto','low','normal','high'].includes(o.intensity))return false;
      if(o.allowed!==undefined&&(!list(o.allowed,x=>smartForms35.includes(x))||!o.allowed.length))return false;
      if(o.required!==undefined&&!list(o.required,x=>o.allowed?.includes(x)))return false;
      if(o.avoid!==undefined&&!list(o.avoid,x=>muscles.includes(x)))return false;
    }
    return (p.resetAt===undefined||object(p.resetAt)&&Object.values(p.resetAt).every(number))&&
      (p.optionMarks===undefined||object(p.optionMarks)&&Object.values(p.optionMarks).every(
         m=>object(m)&&number(m.revision)&&number(m.at)));
  }
  function validHistory(h){
    if(!object(h)||!id(h.id)||!id(h.date)||!Number.isFinite(Date.parse(h.date)))return false;
    if(h.rows!==undefined&&!Array.isArray(h.rows))return false;
    if(h.entries===undefined&&!Array.isArray(h.rows))return false;
    if(h.entries!==undefined&&!list(h.entries,e=>object(e)&&
      (e.reps===undefined||Array.isArray(e.reps))&&
      ['setData','mobSets'].every(k=>e[k]===undefined||list(e[k],object))))return false;
    if(h.skipped!==undefined&&!list(h.skipped,object))return false;
    const d=h.smartLearning;
    return d===undefined||object(d)&&d.version===1&&list(d.observations,o=>object(o)&&id(o.id))&&
      (d.removed===undefined||list(d.removed,id))&&
      (d.epochs===undefined||object(d.epochs)&&Object.values(d.epochs).every(number));
  }
  function valid(x){
    return x?.version===3&&list(x.history,validHistory)&&
      (x.deletedHistory===undefined||list(x.deletedHistory,id))&&
      list(x.custom,e=>object(e)&&id(e.id))&&list(x.routines,e=>object(e)&&id(e.name)&&list(e.ids,id))&&
      (x.library===undefined||list(x.library,e=>object(e)&&id(e.id)&&
        (e.locations===undefined||list(e.locations,k=>['home','out','gym'].includes(k)))&&
        ['fields','qualityOptions','alts','excluded'].every(k=>e[k]===undefined||list(e[k],id))))&&
      Array.isArray(x.levels)&&x.levels.length===G.length&&
      x.levels.every((n,i)=>Number.isInteger(n)&&n>=0&&n<G[i].l.length)&&
      [2,3].includes(x.sets)&&validPlanner(x.planner);
  }
  function share(state){
    const {version,history,custom,routines,library,deletedHistory=[],sets,levels}=state;
    const out={version,history,custom,routines,library:library||[],deletedHistory,sets,levels,draft:null};
    if(state.performance36)out.performance36=state.performance36;const p=mergePlanner(state.planner);
    if(Object.keys(p).length)out.planner=p;
    return clone(out);
  }
  function merge(local,remote,base,conflicts=[]){
    if(!remote)return share(local);
    const out=share(local);
    if(local.performance36||remote.performance36){
      const combined=new Map();
      for(const src of [remote,local])for(const [k,v] of Object.entries(src.performance36||{})){
        const old=combined.get(k);
        if(v&&Number.isFinite(v.at)&&(!old||v.at>old.at||v.at===old.at&&canonical(v)>canonical(old)))combined.set(k,v);
      }
      out.performance36=Object.fromEntries(combined);
    }
    const removed=new Set([...(base?.deletedHistory||[]),...(remote.deletedHistory||[]),...(local.deletedHistory||[])]);
    out.deletedHistory=[...removed].sort();
    for(const k of ['history','custom','routines','library']){
      const key=x=>k==='routines'?x.name:x.id;
      const byId=a=>new Map((a||[]).map(e=>[key(e),e]));
      const result=byId(remote[k]),previous=byId(base?.[k]);
      for(const row of local[k]||[]){
        const uid=key(row),peer=result.get(uid),old=previous.get(uid);
        if(k==='history'&&removed.has(uid))continue;
        if(!peer||eq(old,peer)){result.set(uid,row);continue}
        if(eq(row,peer)||eq(row,old))continue;
        // Two independent edits to the same record. Save the alternative locally.
        const time=x=>Number(x.modified)||Date.parse(x.editedAt)||0;
        const preferLocal=time(row)!==time(peer)?time(row)>time(peer):canonical(row)>canonical(peer);
        if(k==='history'||k==='library')
          conflicts.push({collection:k,id:uid,record:preferLocal?peer:row});
        if(preferLocal)result.set(uid,row);
      }
      out[k]=[...result.values()];
    }
    out.history=out.history.filter(h=>!removed.has(h.id)).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
    const defaults=fresh();
    function scalar(a,b,previous,initial){
      if(a===b)return a;
      if(previous!==undefined)return a===previous?b:a;
      if(a===initial)return b;
      if(b===initial)return a;
      return local.history.length? a:b;
    }
    out.sets=scalar(local.sets,remote.sets,base?.sets,defaults.sets);
    out.levels=local.levels.map((n,i)=>scalar(n,remote.levels[i],base?.levels[i],defaults.levels[i]));
    const p=mergePlanner(local.planner,remote.planner,base?.planner);
    if(Object.keys(p).length)out.planner=p;
    return clone(out);
  }
  return {eq,share,valid,merge,remember,mergePlanner};
})();

(()=>{
'use strict';
if(typeof inDemo36!=='undefined'&&inDemo36){window.coachWrite35=(k,v)=>disk36.setItem(k,v);return}
const key='3urlf3n6lo5kbbd', redirect=new URL('./',location.href).href, path='/coach-v3.json';
const authKey='coach-dropbox-auth',baseKey='coach-sync-base',docKey='coach-v3',mixedKey='rg-mixed35';
const pendingKey='rg-pending35',lastKey='rg-synced35',conflictKey='rg-conflicts35';
const {eq,share,valid,merge}=RGSync35;
const status=s=>document.getElementById('syncstatus').textContent=s;
const detail=s=>document.getElementById('syncdetail35').textContent=s;
function noStorage(){
  status('Lokale opslag niet beschikbaar');
  const notice=document.getElementById('localnotice35');
  if(notice){notice.hidden=false;notice.textContent='Opslag is geblokkeerd. Wijzigingen kunnen niet worden bewaard.'}
  window.coachWrite35=()=>{throw Error('Opslag geblokkeerd')};
}
let store;
try{store=localStorage}catch{noStorage();return}
const read=k=>{try{return JSON.parse(store.getItem(k))}catch{return null}};
const snapshot=new Map();
try{for(const k of [docKey,mixedKey])snapshot.set(k,store.getItem(k))}
catch{noStorage();return}
let active=null,queued=false,timer,token='',expires=0,session=0,generation=0,controller;
const linked=()=>!!read(authKey)?.refresh_token;
const pending=()=>!!read(pendingKey);
const offline=()=>navigator.onLine===false;
const stale=()=>[docKey,mixedKey].some(k=>snapshot.get(k)!==store.getItem(k));
const changedElsewhere='Gewijzigd in een ander tabblad. Herlaad voordat je doorgaat.';
const warnings=new Map();
function storageNotice(){
  const notice=document.getElementById('localnotice35');
  if(!notice)return;
  notice.hidden=!warnings.size;
  notice.textContent=[...new Set(warnings.values())].join(' ');
}
function write(k,value){
  if(!snapshot.has(k)){store.setItem(k,value);return}
  try{
    if(stale()){status(changedElsewhere);throw Error(changedElsewhere)}
    store.setItem(k,value);
    snapshot.set(k,value);
    if(warnings.delete(k))storageNotice();
  }catch(e){
    warnings.set(k,e.message===changedElsewhere?changedElsewhere:
      'Lokale opslag mislukt. Houd de app open en maak ruimte vrij voordat je verdergaat.');
    storageNotice();
    throw e;
  }
}
window.coachWrite35=write;
function metadata(){
  const time=read(lastKey);
  const copies=read(conflictKey)||[];
  const button=document.getElementById('conflict35');
  if(button)button.hidden=!copies.length;
  detail([time?'Laatste synchronisatie op '+new Date(time).toLocaleString('nl-NL'):'',
    pending()&&linked()?'Lokale wijzigingen wachten op synchronisatie.':'',
    copies.length?'Bij gelijktijdige bewerking is een extra kopie op dit apparaat bewaard.':''
  ].filter(Boolean).join(' '));
}
window.saveConflicts35=()=>{
  const data=read(conflictKey);
  if(!data?.length)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download='RG-conflictkopieen.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
function preserve(conflicts){
  if(!conflicts.length)return;
  const copies=read(conflictKey)||[];
  for(const item of conflicts)if(!copies.some(x=>eq(x,item)))copies.push(item);
  write(conflictKey,JSON.stringify(copies));
  metadata();
}
function markPending(){
  try{write(pendingKey,'true')}catch{/* The local document is itself the durable queue. */}
}
function idle(){
  if(!linked())status(offline()?'Offline · Dropbox niet gekoppeld':'Dropbox niet gekoppeld');
  else if(offline())status(pending()?'Offline · wijzigingen wachten':'Offline · lokaal beschikbaar');
  else if(pending())status('Lokaal opgeslagen · synchronisatie volgt');
  metadata();
}
function checkSession(id){
  if(session!==id||!linked())throw Error('Dropbox ontkoppeld');
  if(stale())throw Error(changedElsewhere);
}
async function request(url,options){
  const task=typeof AbortController==='function'?new AbortController():null;
  controller=task;
  const timeout=setTimeout(()=>task?.abort(),18000);
  try{return await fetch(url,{...options,...(task?{signal:task.signal}:{})})}
  finally{clearTimeout(timeout);if(task===controller)controller=null}
}
const b64=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function exchange(params){let r=await request('https://api.dropboxapi.com/oauth2/token',{method:'POST',body:new URLSearchParams({...params,client_id:key})});if(!r.ok)throw Error('Dropbox-autorisatie mislukt');return r.json()}
window.connectDropbox=async()=>{if(offline())return status('Maak eerst verbinding met internet.');try{let verifier=b64(crypto.getRandomValues(new Uint8Array(48))),state=b64(crypto.getRandomValues(new Uint8Array(24)));sessionStorage.setItem('coach-pkce',JSON.stringify({verifier,state}));let challenge=b64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));location.href='https://www.dropbox.com/oauth2/authorize?'+new URLSearchParams({client_id:key,response_type:'code',redirect_uri:redirect,code_challenge:challenge,code_challenge_method:'S256',state,token_access_type:'offline',scope:'files.metadata.read files.content.read files.content.write'})}catch(e){status(e.message)}};
async function access(){
  if(token&&Date.now()<expires)return token;
  const a=read(authKey),started=session;
  if(!a?.refresh_token)throw Error('Dropbox koppelen');
  const t=await exchange({grant_type:'refresh_token',refresh_token:a.refresh_token});
  checkSession(started);
  if(!t.access_token)throw Error('Dropbox opnieuw koppelen.');
  token=t.access_token;
  expires=Date.now()+(t.expires_in-60)*1000;
  return token;
}

async function transfer(id,op,argument,body){
  for(let attempt=0;attempt<2;attempt++){
    checkSession(id);
    const bearer=await access();
    checkSession(id);
    const res=await request('https://content.dropboxapi.com/2/files/'+op,{
      method:'POST',headers:{Authorization:'Bearer '+bearer,'Dropbox-API-Arg':JSON.stringify(argument),
        ...(body?{'Content-Type':'application/octet-stream'}:{})},...(body?{body}:{})});
    checkSession(id);
    if(res.status!==401)return res;
    token='';expires=0;
  }
  throw Error('Koppel Dropbox opnieuw.');
}
async function download(id){
  const res=await transfer(id,'download',{path});
  if(!res.ok){
    if(res.status===409&&(await res.json()).error_summary?.startsWith('path/not_found'))
      return {remote:null,rev:null};
    throw Error('Download mislukt');
  }
  const rev=JSON.parse(res.headers.get('Dropbox-API-Result'))?.rev;
  const remote=await res.json();
  if(!rev||!valid(remote))throw Error('Cloudbestand ongeldig of onbekend. Niets overschreven.');
  return {remote,rev};
}
function refresh(before,after){
  if(eq(before,after))return;
  if(!eq(before.library,after.library))refreshLibrary();
  if(S.draft||MD||CD||document.querySelector('#view input:focus, #view select:focus'))return;
  if(tab===3&&document.querySelector('#view h2')?.textContent==='Trainingslogboek'||
     tab===0&&document.querySelector('#view .tag')?.textContent==='VANDAAG'||
     tab===2&&document.getElementById('chartpick'))show(tab);
}
async function cycle(id){
  // A revision conflict always starts with a fresh download. Never force overwrite.
  for(let attempt=0;attempt<3;attempt++){
    const {remote,rev}=await download(id);
    checkSession(id);
    const base=read(baseKey),before=share(S),start=generation,conflicts=[];
    if(!valid(before))throw Error('Controleer de lokale gegevens.');
    const payload=merge(before,remote,valid(base)?base:null,conflicts);
    if(!valid(payload))throw Error('Samenvoegen mislukt. Gegevens behouden.');
    preserve(conflicts);
    if(!eq(payload,remote)){
      const res=await transfer(id,'upload',{path,mode:rev?{'.tag':'update',update:rev}:'add',
        autorename:false,mute:true,strict_conflict:true},JSON.stringify(payload));
      if(res.status===409)continue;
      if(!res.ok)throw Error('Upload mislukt');
    }
    checkSession(id);
    // Never install a downloaded snapshot over an edit made during the upload.
    const extra=[];
    const next=generation===start?payload:merge(share(S),payload,before,extra);
    preserve(extra);
    const draft=S.draft;
    const disk=JSON.stringify({...next,draft:draft?.mixedId?null:draft});
    if(disk!==snapshot.get(docKey))write(docKey,disk);
    S={...next,draft};
    refresh(before,next);
    // Advance the merge base only after the local document was committed.
    const baseText=JSON.stringify(payload);
    if(store.getItem(baseKey)!==baseText)write(baseKey,baseText);
    if(!eq(payload,next)){
      markPending();queued=true;idle();
    }else{
      store.removeItem(pendingKey);
      write(lastKey,String(Date.now()));
      status('Gesynchroniseerd · '+new Date().toLocaleTimeString('nl-NL'));metadata();
    }
    return;
  }
  throw Error('Gelijktijdige wijzigingen. Nieuwe poging volgt.');
}
function sync(){
  if(!linked()||offline()){idle();return Promise.resolve()}
  if(active){queued=true;return active}
  const id=session;
  status('Synchroniseren…');
  active=cycle(id).catch(e=>{
    if(id!==session)return;
    status('Sync niet voltooid · '+(e.name==='AbortError'?'Verbinding onderbroken':e.message));
    metadata();
  }).finally(()=>{
    active=null;
    if(queued){queued=false;queue()}
  });
  return active;
}
function queue(){
  clearTimeout(timer);
  if(linked()&&!offline())timer=setTimeout(sync,900);
}
window.coachChanged=()=>{
  generation++;
  if(linked()){markPending();idle();queue()}
};
window.syncNow=sync;
window.disconnectDropbox=()=>{
  if(!confirm('Dropbox ontkoppelen? Lokale gegevens blijven behouden.'))return;
  session++;clearTimeout(timer);queued=false;controller?.abort();
  for(const k of [authKey,baseKey,lastKey,pendingKey])store.removeItem(k);
  token='';expires=0;idle();
};
addEventListener('storage',e=>{
  if(e?.key===authKey){session++;controller?.abort();token='';expires=0;idle()}
  if(stale()){
    warnings.set('tab',changedElsewhere);storageNotice();status(changedElsewhere);
  }
});
addEventListener('online',sync);
addEventListener('offline',idle);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
setInterval(()=>{if(!document.hidden&&!active&&linked())sync()},30000);
(async()=>{
  idle();
  const p=new URLSearchParams(location.search);
  if(p.has('code')||p.has('error')){
    try{
      const saved=JSON.parse(sessionStorage.getItem('coach-pkce'));
      if(!saved||saved.state!==p.get('state')||!p.has('code'))throw Error('Autorisatie geannuleerd of ongeldig');
      const t=await exchange({grant_type:'authorization_code',code:p.get('code'),code_verifier:saved.verifier,redirect_uri:redirect});
      if(!t.refresh_token)throw Error('Geen offline toegang ontvangen');
      write(authKey,JSON.stringify({refresh_token:t.refresh_token}));
      store.removeItem(baseKey);store.removeItem(lastKey);
    }catch(e){status(e.message);return}
    finally{
      try{sessionStorage.removeItem('coach-pkce')}catch{/* Storage is disabled. */}
      history.replaceState(null,'',location.pathname);
    }
  }
  if(linked())sync();
})();
})();

// A waiting build takes over on the next clean start, or when requested.
// Never reload an active registration in response to a background update.
(()=>{
  'use strict';
  const notice=document.getElementById('offline35'),panel=document.getElementById('update35');
  const label=text=>{if(notice)notice.textContent=text};
  if(!navigator.serviceWorker){
    label('Offline installatie is niet beschikbaar in deze browser.');
    return;
  }
  const sw=navigator.serviceWorker;
  let registration,reloadRequested=false;
  const verify=()=>{
    if(registration?.active){
      label('Offline bestanden controleren…');
      registration.active.postMessage({type:'RG_VERIFY'});
    }
  };
  function offer(){
    if(!registration?.waiting)return;
    panel.hidden=false;
    label('Nieuwe offline versie staat klaar. Sluit alle appvensters of kies App bijwerken.');
  }
  window.applyUpdate35=()=>{
    if(!registration?.waiting)return;
    if(S.draft||MD||CD||mixed35)
      return alert('Rond je open training eerst af. Je kunt ondertussen doortrainen.');
    if(!confirm('App opnieuw laden? Sla open bewerkingen eerst op. Een ongestart voorstel vervalt.'))return;
    reloadRequested=true;
    registration.waiting.postMessage({type:'RG_ACTIVATE'});
  };
  sw.addEventListener('controllerchange',()=>{
    if(reloadRequested){reloadRequested=false;location.reload();return}
    panel.hidden=true;
    verify();
  });
  sw.addEventListener('message',e=>{
    if(e.data?.type!=='RG_READY'||e.source!==registration?.active)return;
    label(e.data.ok?'Offline beschikbaar op dit apparaat.':
      'Offline bestanden onvolledig. Open de app opnieuw met internet.');
    if(registration.waiting)offer();
  });
  sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
    registration=reg;
    const watch=()=>{
      const worker=reg.installing;
      if(!worker)return;
      worker.addEventListener('statechange',()=>{
        if(worker.state==='installed')offer();
        if(worker.state==='redundant'&&!reg.waiting)
          label('Update niet voltooid. Controleer je verbinding en probeer opnieuw.');
      });
    };
    watch();reg.addEventListener('updatefound',watch);
    if(reg.waiting)offer();
    sw.ready.then(()=>{if(reg.waiting)offer();else verify()});
    addEventListener('online',()=>{verify();reg.update().catch(()=>{})});
  }).catch(()=>label('Offline installatie mislukt. Controleer je verbinding en heropen de app.'));
})();
