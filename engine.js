/* Deterministic teaching model. Amounts are batch equivalents, not kinetic rates. */
(function(root){
'use strict';
const recipes={mito:{needs:{pyr:2,o2:5},stages:[{id:'pdh',ms:3300,products:{co2:2,nadh:2}},{id:'krebs',ms:4500,products:{co2:4,nadh:6,fadh:2,atpM:2}},{id:'resp',ms:5200,products:{water:10}},{id:'atpM',ms:4700,products:{atpM:23}}]},chloro:{needs:{water:6,co2:3},stages:[{id:'ps2',ms:3600,light:true,products:{o2:3}},{id:'ps1',ms:4400,light:true,products:{nadph:6}},{id:'atpC',ms:4600,light:true,products:{atpC:9}},{id:'calvin',ms:5000,products:{g3p:1}}]}};
const moleculeKeys=['pyr','o2','water','co2','glucose','atp'];
const zeros=()=>({pyr:0,o2:0,water:0,co2:0});
// Overview: input trips reserve actual substrates; output trips deliver to visible
// stores when they arrive. Trips advance independently of the source's switches.
const AUTO_MS={chloro:4800,gly:2800,mito:4400};
const PATH_MS={waterIn:850,co2In:850,co2Recycle:700,g3pOut:650,g3pIn:450,pyrOut:600,pyrIn:450,o2Out:1450,o2In:450,co2Out:1650,atpOut:550};
const AUTO_KEYS=['chloro','gly','mito'];
function makeAuto(){return {on:{chloro:false,gly:true,mito:false},jobs:{chloro:null,gly:null,mito:null},totals:{chloro:0,gly:0,mito:0},external:{water:0,co2:0,o2:0},flights:[],arrivals:[],nextId:1};}
function toggleAuto(s,org){if(s.view!=='cell'||!(org in s.auto.on))return false;s.auto.on[org]=!s.auto.on[org];return true;}
function toggleWater(s){if(s.view!=='cell')return false;s.waterOpen=!s.waterOpen;return true;}
function autoAllowed(s,k){if(s.view!=='cell'||!s.auto.on[k])return false;if(k==='chloro')return s.light&&(s.waterOpen||!!s.auto.jobs.chloro);return true;}
function autoStatus(s,k){
 const a=s.auto,j=a.jobs[k];
 if(!a.on[k]){
  if(k==='gly'&&s.reserve.g3p>0)return 'autoBacklogG3P';
  if(k==='mito'&&s.reserve.pyr>0)return 'autoBacklogPyr';
  if(k==='mito'&&s.reserve.o2>0)return 'autoBacklogO2';
  return 'autoOff';
 }
 if(s.view!=='cell')return 'autoPaused';
 if(k==='chloro'&&!s.light)return 'autoDark';
 if(k==='chloro'&&!s.waterOpen&&!j)return 'autoNoWater';
 if(j)return j.pending?'autoLoading':'autoRunning';
 if(k==='gly'&&s.reserve.g3p<1)return 'autoWaitingG3P';
 if(k==='mito'){
  if(s.reserve.pyr<2&&s.reserve.o2<5)return 'autoWaitingBoth';
  if(s.reserve.pyr<2)return 'autoWaitingPyr';
  if(s.reserve.o2<5)return 'autoWaitingO2';
 }
 return 'autoReady';
}
function autoAlert(s,k){if(s.view!=='cell')return false;const st=autoStatus(s,k);if(['autoBacklogG3P','autoBacklogPyr','autoBacklogO2','autoDark','autoNoWater'].includes(st))return true;
 if(st==='autoWaitingG3P')return (!s.auto.on.chloro||!s.light||!s.waterOpen)&&!!(s.auto.on.mito||s.auto.totals.chloro||s.auto.totals.gly);
 if(st.startsWith('autoWaiting')&&k==='mito')return !s.auto.on.chloro||!s.auto.on.gly||!s.light||!s.waterOpen;
 return false;}
function autoProgress(s,k){const j=s.auto.jobs[k];return j?Math.min(1,j.elapsed/AUTO_MS[k]):0;}
function inTransit(s,key){return s.auto.flights.reduce((sum,f)=>sum+(f.kind==='store'&&f.key===key?f.n:0),0);}
function launch(s,key,n,path,job=null){
 // Quantities are grouped into at most three readable packets, with staggered starts.
 if(!n)return;
 const count=Math.min(3,n);let left=n;
 for(let i=0;i<count;i++){const amount=Math.ceil(left/(count-i));left-=amount;const f={id:s.auto.nextId++,key,n:amount,path,elapsed:-i*170,duration:PATH_MS[path],kind:job?'input':'store',target:job?.target??null,jobId:job?.id??null};s.auto.flights.push(f);if(job)job.pending++;}
}
function takeGas(s,key,n){const reused=Math.min(s.reserve[key],n);s.reserve[key]-=reused;s.auto.external[key]+=n-reused;return {reused,external:n-reused};}
function autoStart(s,k){if(!autoAllowed(s,k)||s.auto.jobs[k])return false;
 if(k==='gly'&&s.reserve.g3p<1)return false;
 if(k==='mito'&&(s.reserve.pyr<2||s.reserve.o2<5))return false;
 const job={id:s.auto.nextId++,target:k,elapsed:0,pending:0};s.auto.jobs[k]=job;
 if(k==='chloro'){const co2=takeGas(s,'co2',3);s.auto.external.water+=6;launch(s,'water',6,'waterIn',job);launch(s,'co2',co2.reused,'co2Recycle',job);launch(s,'co2',co2.external,'co2In',job);}
 else if(k==='gly'){s.reserve.g3p--;launch(s,'g3p',1,'g3pIn',job);}
 else{s.reserve.pyr-=2;s.reserve.o2-=5;launch(s,'pyr',2,'pyrIn',job);launch(s,'o2',5,'o2In',job);}
 return true;
}
function autoFinish(s,k){s.auto.jobs[k]=null;s.auto.totals[k]++;
 if(k==='chloro'){launch(s,'g3p',1,'g3pOut');launch(s,'o2',3,'o2Out');}
 else if(k==='gly'){launch(s,'pyr',1,'pyrOut');}
 else{launch(s,'atpM',25,'atpOut');launch(s,'co2',6,'co2Out');}
}
function advanceFlights(s,step,events){
 const remaining=[];
 s.auto.arrivals=s.auto.arrivals.filter(a=>(a.elapsed+=step)<350);
 for(const f of s.auto.flights){f.elapsed+=step;if(f.elapsed<f.duration){remaining.push(f);continue;}
  s.auto.arrivals.push({path:f.path,key:f.key,elapsed:0});
  if(f.kind==='store'){s.reserve[f.key]+=f.n;events.push('arrival:'+f.key);}
  else{const j=s.auto.jobs[f.target];if(j&&j.id===f.jobId){j.pending--;if(!j.pending)events.push('loaded:'+f.target);}}
 }
 s.auto.flights=remaining;
}
function tickAuto(s,dt){if(s.view!=='cell')return [];const events=[];
 let left=Math.max(0,Number(dt)||0);while(left>0){const step=Math.min(left,50);left-=step;
  advanceFlights(s,step,events);
  for(const k of AUTO_KEYS)if(autoStart(s,k))events.push('autoStart:'+k);
  for(const k of AUTO_KEYS){const j=s.auto.jobs[k];if(!j||j.pending||!autoAllowed(s,k))continue;j.elapsed+=step;if(j.elapsed>=AUTO_MS[k]){autoFinish(s,k);events.push('autoDone:'+k);}}
 }return events;
}
function create(){return {view:'cell',input:zeros(),recycled:zeros(),reserve:{o2:0,co2:0,atpM:0,g3p:0,pyr:0},auto:makeAuto(),output:{},light:false,waterOpen:true,run:null,paused:false,done:false,mode:'missions',mission:0,completed:[],flags:{dark:false,recycledO2:false,recycledCO2:false},cycles:{mito:0,chloro:0}};}
function open(s,view){if(s.run&&!s.done || !['cell','mito','chloro'].includes(view))return false;if(s.view===view)return true;if(!s.run)returnRecycled(s);s.view=view;s.input=zeros();s.recycled=zeros();s.output={};s.run=null;s.done=false;s.paused=false;return true;}
function add(s,key,source='external'){const r=recipes[s.view];if(!r||s.run)return 'busy';if(!(key in r.needs))return 'wrong';if(s.input[key]>=r.needs[key])return 'full';if(source==='reserve'){if(!['o2','co2','pyr'].includes(key)||!s.reserve[key])return 'empty';s.reserve[key]--;s.recycled[key]++;}s.input[key]++;return 'added';}
function returnRecycled(s){for(const k of ['co2','o2','pyr'])s.reserve[k]+=s.recycled[k];}
function clear(s){if(s.run)return false;returnRecycled(s);s.input=zeros();s.recycled=zeros();return true;}
function ready(s){const r=recipes[s.view];return !!r&&!s.run&&Object.entries(r.needs).every(([k,n])=>s.input[k]>=n);}
function start(s){if(!ready(s))return false;s.run={stage:0,elapsed:0,org:s.view,recycled:{...s.recycled}};s.input=zeros();s.recycled=zeros();s.output={};s.done=false;s.paused=false;return true;}
function blocked(s){return !!(s.run&&!s.done&&recipes[s.run.org].stages[s.run.stage].light&&!s.light);}
function stage(s){return s.run?recipes[s.run.org].stages[s.run.stage]:null;}
function tick(s,dt){if(s.view==='cell')return tickAuto(s,dt);if(!s.run||s.done||s.paused)return [];
 const events=[];if(blocked(s)){s.flags.dark=true;return events;}let remaining=Math.max(0,dt);
 while(remaining>0&&!s.done){if(blocked(s)){s.flags.dark=true;break;}const st=stage(s);const used=Math.min(remaining,st.ms-s.run.elapsed);s.run.elapsed+=used;remaining-=used;if(s.run.elapsed<st.ms)break;
  for(const [k,n] of Object.entries(st.products)){s.output[k]=(s.output[k]||0)+n;if(k in s.reserve)s.reserve[k]+=n;}
  // Electron carriers are regenerated by respiration; Calvin consumes ATP and NADPH.
  if(st.id==='resp'){s.output.nadh=0;s.output.fadh=0;}
  if(st.id==='calvin'){s.output.atpC=0;s.output.nadph=0;}
  events.push(st.id);
  if(s.run.stage===recipes[s.run.org].stages.length-1){s.done=true;s.cycles[s.run.org]++;if(s.run.org==='mito'&&s.run.recycled.o2>0)s.flags.recycledO2=true;if(s.run.org==='chloro'&&s.run.recycled.co2>0)s.flags.recycledCO2=true;events.push('done');}
  else{s.run.stage++;s.run.elapsed=0;}
 }
 return events;
}
function replay(s){if(s.run&&!s.done)return false;if(!s.run)return false;s.run=null;s.done=false;s.paused=false;s.output={};s.input=zeros();s.recycled=zeros();return true;}
function choose(s,mission,mode='missions'){if(s.run&&!s.done)return false;clear(s);s.view='cell';s.run=null;s.done=false;s.paused=false;s.output={};s.input=zeros();s.recycled=zeros();s.mode=mode;s.mission=mission;s.flags={dark:false,recycledO2:false,recycledCO2:false};s.cycles={mito:0,chloro:0};return true;}
function missionMet(s){if(s.mode!=='missions')return false;return [s.cycles.mito>0,s.cycles.chloro>0,s.cycles.chloro>0&&s.flags.dark,s.flags.recycledO2&&s.flags.recycledCO2][s.mission]||false;}
function progress(s){if(!s.run)return 0;if(s.done)return 1;const stages=recipes[s.run.org].stages;const total=stages.reduce((a,x)=>a+x.ms,0);return (stages.slice(0,s.run.stage).reduce((a,x)=>a+x.ms,0)+s.run.elapsed)/total;}
const api={recipes,moleculeKeys,create,open,add,clear,ready,start,blocked,stage,tick,replay,choose,missionMet,progress,AUTO_MS,PATH_MS,toggleAuto,toggleWater,autoAllowed,autoStatus,autoAlert,autoProgress,inTransit};if(typeof module!=='undefined')module.exports=api;else root.PlantEngine=api;
})(typeof window!=='undefined'?window:globalThis);
