/* Deterministic teaching model. Amounts are batch equivalents, not kinetic rates. */
(function(root){
'use strict';
const recipes={mito:{needs:{pyr:2,o2:5},stages:[{id:'pdh',ms:3300,products:{co2:2,nadh:2}},{id:'krebs',ms:4500,products:{co2:4,nadh:6,fadh:2,atpM:2}},{id:'resp',ms:5200,products:{water:10}},{id:'atpM',ms:4700,products:{atpM:23}}]},chloro:{needs:{water:6,co2:3},stages:[{id:'ps2',ms:3600,light:true,products:{o2:3}},{id:'ps1',ms:4400,light:true,products:{nadph:6}},{id:'atpC',ms:4600,light:true,products:{atpC:9}},{id:'calvin',ms:5000,products:{g3p:1}}]}};
const moleculeKeys=['pyr','o2','water','co2','glucose','atp'];
const zeros=()=>({pyr:0,o2:0,water:0,co2:0});
// Automatic overview uses the same batch equivalents as the manual laboratory.
// A separate timed job per process reserves its substrates at the start; jobs pause
// while a manual laboratory is open so they cannot silently consume manual inputs.
const AUTO_MS={chloro:6000,gly:2200,mito:5400};
function makeAuto(){return {on:{chloro:false,mito:false},jobs:{chloro:null,gly:null,mito:null},totals:{chloro:0,gly:0,mito:0},external:{water:0,co2:0,o2:0}};}
function toggleAuto(s,org){if(s.view!=='cell'||!(org in s.auto.on))return false;s.auto.on[org]=!s.auto.on[org];return true;}
function autoAllowed(s,k){if(s.view!=='cell')return false;if(k==='gly')return s.auto.on.chloro||s.auto.on.mito;if(k==='chloro')return s.auto.on.chloro&&s.light;return s.auto.on.mito;}
function autoStatus(s,k){if(k==='gly'){if(!autoAllowed(s,k))return 'autoOff';return s.auto.jobs.gly?'autoRunning':s.reserve.g3p>0?'autoReady':'autoWaitingG3P';}if(!s.auto.on[k])return 'autoOff';if(s.view!=='cell')return 'autoPaused';if(k==='chloro'&&!s.light)return 'autoDark';if(s.auto.jobs[k])return 'autoRunning';if(k==='mito'&&s.reserve.pyr<2)return 'autoWaitingPyr';return 'autoReady';}
function autoProgress(s,k){return s.auto.jobs[k]?Math.min(1,s.auto.jobs[k].elapsed/AUTO_MS[k]):0;}
function takeGas(s,key,n){const reused=Math.min(s.reserve[key],n);s.reserve[key]-=reused;s.auto.external[key]+=n-reused;return {reused,external:n-reused};}
function autoStart(s,k){if(!autoAllowed(s,k)||s.auto.jobs[k])return false;
 let job={elapsed:0};
 if(k==='chloro'){job.co2=takeGas(s,'co2',3);s.auto.external.water+=6;}
 else if(k==='gly'){if(s.reserve.g3p<1)return false;s.reserve.g3p--;}
 else{if(s.reserve.pyr<2)return false;s.reserve.pyr-=2;job.o2=takeGas(s,'o2',5);}
 s.auto.jobs[k]=job;return true;
}
function autoFinish(s,k){s.auto.jobs[k]=null;s.auto.totals[k]++;
 if(k==='chloro'){s.reserve.g3p++;s.reserve.o2+=3;}
 else if(k==='gly'){s.reserve.pyr++;}
 else{s.reserve.atpM+=25;s.reserve.co2+=6;}
}
function tickAuto(s,dt){if(s.view!=='cell')return [];const events=[];
 // A small fixed maximum step makes concurrent jobs deterministic and avoids
 // processing a newly produced substrate for time before it actually existed.
 let left=Math.max(0,Number(dt)||0);while(left>0){const step=Math.min(left,50);left-=step;
  for(const k of ['chloro','gly','mito'])if(autoStart(s,k))events.push('autoStart:'+k);
  for(const k of ['chloro','gly','mito']){const job=s.auto.jobs[k];if(!job||!autoAllowed(s,k))continue;job.elapsed+=step;if(job.elapsed>=AUTO_MS[k]){autoFinish(s,k);events.push('autoDone:'+k);}}
 }return events;
}
function create(){return {view:'cell',input:zeros(),recycled:zeros(),reserve:{o2:0,co2:0,atpM:0,g3p:0,pyr:0},auto:makeAuto(),output:{},light:false,run:null,paused:false,done:false,mode:'missions',mission:0,completed:[],flags:{dark:false,recycledO2:false,recycledCO2:false},cycles:{mito:0,chloro:0}};}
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
const api={recipes,moleculeKeys,create,open,add,clear,ready,start,blocked,stage,tick,replay,choose,missionMet,progress,AUTO_MS,toggleAuto,autoAllowed,autoStatus,autoProgress};if(typeof module!=='undefined')module.exports=api;else root.PlantEngine=api;
})(typeof window!=='undefined'?window:globalThis);
