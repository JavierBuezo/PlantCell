/* Original pixel-art cell atlas, membrane machinery and animated molecular paths. */
const Art=(()=>{
const C={ink:'#132b24',gold:'#ffd58a',cream:'#f4f1d2',leaf:'#b6df62',cyan:'#9ee5e5',red:'#f5a48c',proton:'#f7ca55',electron:'#8cdeff',muted:'#b2cbb5'};
const mix=(a,b,t)=>a+(b-a)*t;
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function poly(c,p,fill,stroke=null,width=2){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.lineJoin='miter';c.stroke();}}
function line(c,p,color,width=2,dash=[]){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.lineJoin='miter';c.stroke();c.setLineDash([]);}
function text(c,s,x,y,color=C.cream,size=14,align='left',bold=false){c.font=`${bold?'bold ':''}${size}px ui-monospace, Consolas, monospace`;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
function bevel(c,x,y,w,h,fill,edge,highlight){poly(c,[[x+5,y],[x+w-5,y],[x+w,y+5],[x+w,y+h-5],[x+w-5,y+h],[x+5,y+h],[x,y+h-5],[x,y+5]],fill,edge,3);line(c,[[x+6,y+3],[x+w-7,y+3],[x+w-3,y+7]],highlight,2);}
function ellipse(c,x,y,rx,ry,fill,stroke,width=2){const p=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2;p.push([Math.round((x+Math.cos(a)*rx)/2)*2,Math.round((y+Math.sin(a)*ry)/2)*2]);}poly(c,p,fill,stroke,width);}
function rand(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function texture(c,x,y,w,h,n,seed,col1,col2){const r=rand(seed);for(let i=0;i<n;i++)rect(c,x+r()*w,y+r()*h,2+(i%5===0?2:0),2,i%5?col1:col2);}
// Original 2D pixel sprites. Chunky silhouettes and only a few deliberate shades.
function mito(c,x,y,w,h,active=false,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(w/150,h/80);
 const shape=[[-73,-8],[-68,-24],[-54,-34],[-28,-40],[17,-40],[43,-33],[63,-21],[74,-3],[72,15],[60,30],[36,39],[-14,41],[-42,35],[-64,23],[-73,10]];
 poly(c,shape,'#643d36','#203c30',5);poly(c,shape.map(([x,y])=>[x*.94,y*.88-2]),'#c59163','#7b4c39',3);
 ellipse(c,0,1,63,29,'#89513c','#f0b976',3);
 const folds=[[-45,-7],[-23,-15],[0,-19],[23,-16],[46,-8]];
 for(let i=0;i<folds.length;i++){const [x,y]=folds[i],top=i%2===0;const path=top?[[x-9,-23],[x-3,-14],[x-3,13],[x+5,19],[x+11,14],[x+11,-18]]:[[x-9,24],[x-4,17],[x-4,-9],[x+3,-16],[x+10,-10],[x+10,20]];line(c,path,'#4e372c',9);line(c,path,'#e9ad70',6);line(c,path,'#b7794d',2);}
 line(c,[[-62,-18],[-48,-29],[-23,-34],[20,-34],[47,-27]],active?'#ffe0a2':'#dfaa70',4);line(c,[[-63,17],[-43,29],[-10,33],[32,30],[58,17]],'#ad704c',4);
 if(active){line(c,[[-62,-30],[-29,-42],[18,-42],[52,-35]],'#ffda9070',3);rect(c,-29,-32,7,3,'#fff0b0');}
 c.restore();}
function chloro(c,x,y,w,h,active=false,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(w/150,h/80);
 const shape=[[-72,-5],[-63,-24],[-45,-36],[-14,-41],[21,-39],[47,-31],[66,-17],[74,2],[68,22],[49,34],[20,40],[-24,39],[-49,31],[-65,16]];
 poly(c,shape,'#294d36','#19392d',5);poly(c,shape.map(([x,y])=>[x*.94,y*.88-2]),'#a4c65c','#506d3c',3);ellipse(c,0,0,63,29,'#4d8848','#d0df7a',3);ellipse(c,0,0,56,24,'#47794a','#78b654',2);
 line(c,[[-47,5],[-12,5],[0,-8],[47,-8]],'#9bc85b',5);line(c,[[-45,11],[-1,11],[10,-1],[47,-1]],'#2f6744',3);
 for(const [x,y,n] of [[-36,-6,4],[0,-15,5],[35,-4,4]]){for(let j=n-1;j>=0;j--){const yy=y+j*5;ellipse(c,x,yy,14,6,'#2c6944','#1d4d36',2);line(c,[[x-11,yy-2],[x-3,yy-5],[x+8,yy-3]],'#9acd67',2);}ellipse(c,x,y,13,5,'#91ba56','#c3db78',2);line(c,[[x-7,y],[x+7,y]],'#5d9147',2);}
 line(c,[[-61,-20],[-40,-32],[-15,-35],[23,-33],[48,-25]],active?'#e7f398':'#b2ce6a',4);line(c,[[-58,18],[-39,29],[-11,34],[22,32],[50,21]],'#65964b',4);if(active)rect(c,-23,-33,10,3,'#f3f5b2');c.restore();}
function renderLogo(canvas){const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;chloro(c,32,31,59,39,true,-.4);}
function token(c,x,y,label,color,r=12){ellipse(c,x,y,r,r,'#17352b',color,2);text(c,label,x,y,color,label.length>3?9:11,'center',true);}
function atom(c,x,y,r,col){ellipse(c,x,y,r,r,col,'#192e29',2);rect(c,x-r/3,y-r/2,Math.max(2,r/3),Math.max(2,r/3),'#ffffff80');}
function mol(c,key,x,y,size=1){c.save();c.translate(x,y);c.scale(size,size);const carbon='#758c99',oxy='#e38e76',hyd='#e9eac9';const bonds=(p)=>line(c,p,'#d8e6bf',5);
 if(key==='o2'){bonds([[-8,0],[8,0]]);atom(c,-8,0,9,oxy);atom(c,8,0,9,oxy);}else if(key==='co2'){bonds([[-15,0],[15,0]]);atom(c,-15,0,8,oxy);atom(c,15,0,8,oxy);atom(c,0,0,8,carbon);}else if(key==='water'){bonds([[-12,8],[0,-3],[12,8]]);atom(c,-12,8,6,hyd);atom(c,12,8,6,hyd);atom(c,0,-3,10,oxy);}else if(key==='pyr'){bonds([[-15,6],[0,-6],[15,6]]);atom(c,-15,6,8,carbon);atom(c,0,-6,9,carbon);atom(c,15,6,8,carbon);atom(c,0,-17,5,oxy);atom(c,15,-5,5,oxy);atom(c,22,10,5,oxy);}else if(key==='glucose'||key==='g3p'){const n=key==='glucose'?6:3;for(let i=0;i<n;i++){let a=i/n*Math.PI*2;atom(c,Math.cos(a)*13,Math.sin(a)*13,7,i===0?oxy:carbon);}}else token(c,0,0,key==='atp'?'ATP':key.toUpperCase(),C.gold,20);c.restore();}
function icon(canvas,key){const c=canvas.getContext('2d');c.clearRect(0,0,48,48);mol(c,key,24,24,.87);}
function arrow(c,points,color,width=2,dash=[]){line(c,points,color,width,dash);const a=points.at(-2),b=points.at(-1),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);poly(c,[b,[b[0]-9*Math.cos(angle-.6),b[1]-9*Math.sin(angle-.6)],[b[0]-9*Math.cos(angle+.6),b[1]-9*Math.sin(angle+.6)]],color);}
function along(points,f){const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));let dist=Math.max(0,Math.min(.99999,f))*lengths.reduce((a,b)=>a+b,0);for(let i=0;i<lengths.length;i++){if(dist<=lengths[i])return [mix(points[i][0],points[i+1][0],dist/lengths[i]),mix(points[i][1],points[i+1][1],dist/lengths[i])];dist-=lengths[i];}return points.at(-1);}
function stream(c,p,f,col,label,count=3,r=10){for(let i=0;i<count;i++){const q=(f*1.65+i/count)%1,[x,y]=along(p,q);token(c,x,y,label,col,r);}}
function flow(c,p,f,col,label,count=3,r=10){arrow(c,p,col,2,[5,4]);stream(c,p,f,col,label,count,r);}
/* Landscape game atlas with activity-dependent molecular traffic. The background is
   original concept art; moving particles and status are driven by the model, not baked in. */
function renderSun(canvas,on){const c=canvas.getContext('2d');c.clearRect(0,0,64,64);c.imageSmoothingEnabled=false;
 const edge=on?'#724f25':'#43534b',ray=on?'#ffcd64':'#63766a',center=on?'#f9b845':'#839386';
 if(on){ellipse(c,32,32,28,28,'#edac351c','#eea73c36',1);ellipse(c,32,32,23,23,'#f1ae3b24','#edae3c44',1);}
 for(let i=0;i<8;i++){const a=i*Math.PI/4;const p=[32+Math.cos(a)*21,32+Math.sin(a)*21],q=[32+Math.cos(a)*28,32+Math.sin(a)*28];line(c,[p,q],edge,7);line(c,[p,q],ray,4);}
 ellipse(c,32,32,15,15,center,edge,3);ellipse(c,29,28,10,9,on?'#ffda79':'#a0a99a',on?'#ffd477':'#a0a99a',1);rect(c,24,23,6,3,on?'#fff5b4':'#c0c6b8');
 if(!on)line(c,[[18,45],[45,18]],'#34443b',5);
}
function renderTap(canvas,on){const c=canvas.getContext('2d');c.clearRect(0,0,48,48);c.imageSmoothingEnabled=false;
 const metal=on?'#86b4ac':'#8c9283',edge='#213f39',hi=on?'#d1e6d6':'#b9bca6';
 bevel(c,5,17,13,12,metal,edge,hi);bevel(c,12,14,24,17,metal,edge,hi);bevel(c,31,23,10,12,metal,edge,hi);
 rect(c,19,7,5,9,metal);bevel(c,on?12:18,on?4:1,on?19:8,on?6:14,on?'#72c2bb':'#b76e60',edge,on?'#d3eee3':'#e5b7a4');
 rect(c,6,20,5,4,hi);rect(c,34,32,5,3,'#254a41');
 if(on){poly(c,[[36,36],[32,42],[34,46],[39,46],[41,42]],'#82daf0','#387d9f',1);rect(c,35,41,2,2,'#d7f0ff');}
 else line(c,[[29,37],[43,45]],'#e69c86',3);
}
function renderOrgIcon(canvas,key){const c=canvas.getContext('2d');c.clearRect(0,0,80,52);(key==='chloro'?chloro:mito)(c,40,26,74,40,true,key==='chloro'?-.08:.12);}
function labelPill(c,label,x,y,col='#d8ead2',size=12){c.font=`bold ${size}px ui-monospace, Consolas, monospace`;const w=c.measureText(label).width+14;rect(c,x-w/2,y-10,w,20,'#102b25d9');line(c,[[x-w/2,y-10],[x+w/2,y-10]],'#78947a88',1);text(c,label,x,y,col,size,'center',true);}
function guide(c,points,color){c.save();c.globalAlpha=.55;arrow(c,points,color,2,[5,6]);c.restore();}
function mapFlow(c,points,p,label,color,count=2,r=14){guide(c,points,color);for(let i=0;i<count;i++){const q=(p*1.8+i/count)%1,[x,y]=along(points,q);ellipse(c,x,y,r+4,r+4,color+'20',color+'60',1);token(c,x,y,label,color,r);}}
// Clean BioFactory-style overview. Only the two playable organelles are foreground sprites.
function cellBackground(c){rect(c,0,0,760,440,'#132b25');
 const wall=[[31,3],[729,3],[756,30],[756,410],[729,437],[31,437],[4,410],[4,30]];
 poly(c,wall,'#628b54','#233e31',6);poly(c,[[31,12],[729,12],[746,30],[746,410],[729,428],[31,428],[14,410],[14,30]],'#a8c976','#516e47',3);
 poly(c,[[35,26],[725,26],[732,36],[732,402],[721,415],[39,415],[28,402],[28,38]],'#386650','#233f32',5);
 line(c,[[34,28],[724,28],[731,37]],'#c5d98b',3);line(c,[[28,402],[40,415],[721,415],[732,402]],'#779e64',3);
 texture(c,41,39,678,361,115,41,'#8caf7138','#284d3c59');
 c.save();c.globalAlpha=.25;
 // Other organelles are intentionally small and faded, with no labels or click targets.
 ellipse(c,90,77,43,33,'#368c86','#94c4a4',3);ellipse(c,90,77,35,26,'#438e88','#376e68',2);ellipse(c,102,79,12,11,'#3b6369','#83b4a2',2);
 for(let i=0;i<4;i++){const yy=55+i*7;line(c,[[39,yy],[53,yy-8],[70,yy-6]],'#a8c58a',3);}
 poly(c,[[308,371],[323,348],[370,341],[418,351],[442,372],[436,393],[414,406],[333,404],[310,392]],'#47938e','#8fc7b2',3);line(c,[[322,370],[337,358],[375,353],[414,361]],'#a0d4c2',4);
 for(let i=0;i<5;i++){const y=365+i*6;line(c,[[658,y],[678,y-5],[703,y],[713,y+5]],'#d2b988',4);}
 for(let i=0;i<4;i++){const y=367+i*6;line(c,[[64,y],[89,y-8],[123,y-3],[145,y+4]],'#a6b0aa',3);}
 c.restore();}
function staticRoute(c,points,col){c.save();c.globalAlpha=.29;arrow(c,points,col,2,[5,6]);c.restore();}
function glyMachine(c,t,s,running){
 const f=PlantEngine.autoProgress(s,'gly'),on=s.auto.on.gly,alert=PlantEngine.autoAlert(s,'gly');
 const col=running?'#c9ef81':'#a8c7a6',muted='#a9c8b3';
 // Glycolysis is linear, not a cycle: G3P oxidation and the two ATP-producing steps.
 const box=[[264,147],[496,147],[508,159],[508,276],[496,288],[264,288],[252,276],[252,159]];
 poly(c,box,alert?'#493830':running?'#28533f':'#30523e',alert?'#ed9a83':running?'#8fbd78':'#678e67',2);
 line(c,[[265,149],[495,149],[505,160]],running?'#bbdc93':'#789a72',2);
 text(c,t.glyLabel,380,162,alert?'#ffc0a8':col,13,'center',true);
 text(c,t.cytosol,380,177,muted,9,'center');
 const nodes=[{x:277,l:'G3P',k:'g3p'},{x:336,l:'1,3-BPG'},{x:407,l:'3-PG → PEP'},{x:480,l:t.shortPyr,k:'pyr'}];
 const links=[[[290,219],[319,219]],[[353,219],[379,219]],[[436,219],[463,219]]];
 for(let i=0;i<links.length;i++){const lit=running&&Math.floor(f*3)===i;arrow(c,links[i],lit?'#e7f7a4':'#81ac83',lit?3:2);}
 for(let i=0;i<nodes.length;i++){const n=nodes[i],lit=running&&Math.min(3,Math.floor(f*4))===i;ellipse(c,n.x,219,i===2?21:15,15,lit?'#53733b':'#234938',lit?'#e6f4a1':'#77a37c',2);
 if(n.k)mol(c,n.k,n.x,219,.48);else{for(let j=0;j<3;j++)atom(c,n.x-8+j*8,219+(j===1?-4:3),4,'#a1be73');if(i===1)rect(c,n.x-1,211,4,4,'#eec776');}text(c,n.l,n.x,241,i===0||i===3?col:muted,i===2?9:10,'center',true);}
 // Cofactor labels and visible products, not a new resource-management mechanic.
 text(c,'NAD⁺ + Pi',303,190,'#bce3d6',9,'center');arrow(c,[[303,195],[303,205]],'#83c7b9',1);
 for(const x of [371,449]){text(c,'ADP',x,190,'#e4d59b',9,'center');arrow(c,[[x,195],[x,205]],'#d1be83',1);}
 for(const [x,col] of [[303,C.cyan],[371,C.gold],[449,C.gold]])arrow(c,[[x,248],[x,259]],col,1);
 token(c,303,272,'NADH',C.cyan,13);token(c,371,272,'ATP',C.gold,13);token(c,449,272,'ATP',C.gold,13);
 // The carbon packet moves continuously across the lower pathway. A paused
 // reaction retains its packet at its actual position rather than deleting it.
 if(s.auto.jobs.gly&&!s.auto.jobs.gly.pending){const p=along([[277,219],[336,219],[407,219],[480,219]],f);token(c,p[0],p[1],running?'C₃':'C₃',running?col:'#9bac91',10);
  for(const [x,begin,end,lab,colour] of [[303,.15,.48,'NADH',C.cyan],[371,.38,.72,'ATP',C.gold],[449,.7,.98,'ATP',C.gold]])if(f>=begin&&f<end){const q=(f-begin)/(end-begin);token(c,x,mix(230,260,q),lab,colour,10);}
 }
}
// The map's named routes match the actual trips in the deterministic engine.
const ROUTES={waterIn:[[42,12],[42,123],[64,156]],co2In:[[184,13],[184,126],[175,151]],g3pOut:[[228,203],[242,162],[256,125],[278,125]],g3pIn:[[278,125],[263,150],[266,195],[277,219]],pyrOut:[[480,219],[509,219],[516,265],[531,299]],pyrIn:[[531,299],[548,282],[547,255],[557,233]],o2Out:[[194,149],[230,83],[480,83],[565,119]],o2In:[[565,119],[598,139],[612,157]],co2Out:[[596,257],[577,340],[420,340],[165,340]],co2Recycle:[[165,340],[145,317],[145,263]],atpOut:[[677,249],[696,277],[710,307]]};
const FLOW_COL={co2:'#f3b29c',water:'#a0e9fb',g3p:'#d0ed8a',pyr:'#a6e5d6',o2:'#9cc6ff',atpM:'#ffd46c'};
function pool(c,x,y,label,count,color,alert=false,maxW=90){const txt=label+' '+count,edge=alert?'#f29982':color,fill=alert?'#512f2a':'#173e32';
 c.font='bold 11px ui-monospace, Consolas, monospace';const w=Math.min(maxW,Math.max(51,c.measureText(txt).width+14));
 // A compact pile makes accumulation visibly distinct from molecules still travelling.
 for(let i=0;i<Math.min(3,count);i++){const xx=x-w/2+9+i*12;ellipse(c,xx,y-14-(i%2)*4,5,5,alert?'#d68c75':color,fill,1);}
 bevel(c,x-w/2,y-10,w,21,fill,edge,alert?'#ffb49e60':color+'55');
 text(c,txt,x,y+.5,alert?'#ffd0bc':color,11,'center',true);
}
function movingPacket(c,f,t){if(f.elapsed<0)return;const path=ROUTES[f.path];if(!path)return;const prog=Math.min(1,f.elapsed/f.duration),[x,y]=along(path,prog),color=FLOW_COL[f.key],label=f.key==='pyr'?t.shortPyr:f.key==='atpM'?'ATP':f.key==='g3p'?'G3P':f.key==='co2'?'CO₂':f.key==='o2'?'O₂':'H₂O';
 c.save();const fade=Math.min(1,.5+prog*4);c.globalAlpha=fade;ellipse(c,x,y,15,15,color+'18',color+'55',1);token(c,x,y,label,color,12);if(f.n>1){rect(c,x+6,y-16,13,10,'#17352b');text(c,'×'+f.n,x+12,y-11,color,8,'center',true);}c.restore();
}
function atlas(c,time,t,s){
 cellBackground(c);
 const a=s.auto,photo=a.jobs.chloro,gly=a.jobs.gly,resp=a.jobs.mito,ps=PlantEngine.autoStatus(s,'chloro'),gs=PlantEngine.autoStatus(s,'gly'),ms=PlantEngine.autoStatus(s,'mito'),pa=ps==='autoRunning',ga=gs==='autoRunning',ma=ms==='autoRunning';
 const pAlert=PlantEngine.autoAlert(s,'chloro'),gAlert=PlantEngine.autoAlert(s,'gly'),mAlert=PlantEngine.autoAlert(s,'mito');
 if(!s.light)rect(c,0,0,760,440,'#102b3032');
 else{c.save();c.globalAlpha=.11;poly(c,[[103,0],[140,0],[105,153],[65,153]],'#ffeb9c');poly(c,[[150,0],[176,0],[163,150],[133,150]],'#ffda73');c.restore();}
 const cols={waterIn:'water',co2In:'co2',g3pOut:'g3p',g3pIn:'g3p',pyrOut:'pyr',pyrIn:'pyr',o2Out:'o2',o2In:'o2',co2Out:'co2',co2Recycle:'co2',atpOut:'atpM'};
 for(const [key,path] of Object.entries(ROUTES))staticRoute(c,path,cols[key]==='water'&&!s.waterOpen?'#b97e69':FLOW_COL[cols[key]]);
 labelPill(c,'H₂O',42,91,s.waterOpen?FLOW_COL.water:'#efa892',11);labelPill(c,'CO₂',184,91,FLOW_COL.co2,11);
 if(!s.waterOpen){line(c,[[33,42],[51,58]],'#f09683',3);line(c,[[51,42],[33,58]],'#f09683',3);}
 if(pAlert||pa||ps==='autoLoading')ellipse(c,139,205,108,66,pAlert?'#e26f4820':'#c9ed7520',pAlert?'#f39581':'#a4da6b77',3);
 if(mAlert||ma||ms==='autoLoading')ellipse(c,623,205,108,66,mAlert?'#e26f4820':'#ffd18216',mAlert?'#f39581':'#ffc78288',3);
 c.save();c.globalAlpha=a.on.chloro?1:.78;chloro(c,139,205,203,111,pa,-.08);c.restore();
 c.save();c.globalAlpha=a.on.mito?1:.78;mito(c,623,205,203,111,ma,.06);c.restore();
 glyMachine(c,t,s,ga);
 // Arrivals flash briefly at the endpoint and are then represented by the real pool count.
 for(const a of s.auto.arrivals){const path=ROUTES[a.path];if(!path)continue;const [x,y]=path.at(-1),f=a.elapsed/350;c.save();c.globalAlpha=(1-f)*.65;ellipse(c,x,y,10+f*10,10+f*10,'#00000000',FLOW_COL[a.key],2);c.restore();}
 pool(c,278,125,t.poolG3P,s.reserve.g3p,FLOW_COL.g3p,gAlert&&s.reserve.g3p>0);
 pool(c,531,299,t.shortPyr,s.reserve.pyr,FLOW_COL.pyr,mAlert&&(s.reserve.pyr<2||!a.on.mito));
 pool(c,565,119,t.poolO2,s.reserve.o2,FLOW_COL.o2,mAlert&&(s.reserve.o2<5||!a.on.mito));
 pool(c,165,340,t.poolCO2,s.reserve.co2,FLOW_COL.co2,false);
 pool(c,699,315,t.poolATP,s.reserve.atpM,FLOW_COL.atpM,false,68);
 // Trips have independent timers, so disabling a producer never makes its output vanish.
 for(const f of a.flights)movingPacket(c,f,t);
}
// Membrane machinery: original pixel silhouettes, facets, channels and embedded lipid heads.
const profiles={
 'I':[[0,.20],[.12,.06],[.30,.06],[.33,.18],[.55,.18],[.62,.35],[.59,.48],[.94,.48],[1,.65],[.92,.88],[.72,.98],[.15,.98],[.04,.82]],
 'II':[[.07,.20],[.24,.07],[.67,.04],[.7,.16],[.88,.18],[.98,.42],[.93,.74],[.75,.95],[.34,1],[.14,.86],[.01,.57]],
 'III':[[0,.30],[.13,.12],[.32,.08],[.43,.17],[.57,.02],[.83,.08],[.97,.28],[.98,.69],[.85,.89],[.58,.98],[.43,.83],[.27,.97],[.08,.82]],
 'IV':[[.04,.16],[.27,.04],[.48,.10],[.67,.03],[.88,.15],[.98,.39],[.93,.74],[.78,.92],[.39,.98],[.12,.83],[.01,.61]],
 'PSII':[[0,.35],[.14,.18],[.18,.06],[.37,.02],[.45,.14],[.61,.07],[.82,.14],[.97,.34],[1,.70],[.85,.94],[.62,1],[.49,.87],[.26,.98],[.08,.83]],
 'PSI':[[.01,.32],[.16,.11],[.37,.03],[.58,.12],[.73,.02],[.91,.16],[1,.42],[.94,.71],[.79,.93],[.44,1],[.19,.9],[.01,.63]],
 'b₆f':[[.02,.27],[.18,.06],[.43,.14],[.62,.03],[.85,.15],[.98,.34],[.93,.79],[.78,.94],[.56,.86],[.35,.99],[.13,.86],[.01,.66]],
 'FNR':[[.02,.31],[.17,.09],[.43,.03],[.65,.13],[.82,.05],[.98,.26],[1,.70],[.79,.93],[.46,1],[.14,.86],[0,.65]]
};
function shade(hex,k){const v=parseInt(hex.slice(1),16);const a=[v>>16,(v>>8)&255,v&255].map(n=>Math.max(0,Math.min(255,Math.round(k>0?n+(255-n)*k:n*(1+k)))));return '#'+a.map(n=>n.toString(16).padStart(2,'0')).join('');}
function complex(c,x,y,w,h,name,fill,active=false){const shape=profiles[name]||profiles.IV,pts=shape.map(([a,b])=>[x+a*w,y+b*h]);
 if(active){c.save();c.globalAlpha=.35;poly(c,pts.map(([a,b])=>[x+w/2+(a-x-w/2)*1.13,y+h/2+(b-y-h/2)*1.13]),'#f4d67e','#f2df95',5);c.restore();}
 poly(c,pts,shade(fill,-.44),'#102e25',4);poly(c,pts.map(([a,b])=>[x+w/2+(a-x-w/2)*.89,y+h/2+(b-y-h/2)*.83-1]),fill,shade(fill,-.15),2);
 c.save();poly(c,pts,fill+'00');c.clip();
 const hi=shade(fill,.34),mid=shade(fill,.13),lo=shade(fill,-.22);
 poly(c,[[x+2,y+h*.32],[x+w*.15,y+h*.13],[x+w*.37,y+h*.07],[x+w*.36,y+h*.24],[x+w*.18,y+h*.40],[x+w*.03,y+h*.55]],hi);
 poly(c,[[x+w*.60,y+h*.12],[x+w*.79,y+h*.12],[x+w*.95,y+h*.31],[x+w*.83,y+h*.40],[x+w*.57,y+h*.28]],mid);
 poly(c,[[x+w*.5,y+h*.49],[x+w*.71,y+h*.52],[x+w*.73,y+h],[x+w*.44,y+h]],lo);
 line(c,[[x+w*.18,y+h*.35],[x+w*.34,y+h*.28],[x+w*.45,y+h*.38]],shade(fill,.49),3);
 texture(c,x+w*.12,y+h*.14,w*.76,h*.73,9,Math.round(x+y),'#f4f0c12b','#132f252e');
 c.restore();line(c,[[x+w*.18,y+h*.18],[x+w*.31,y+h*.09]],active?'#fff5b0':hi,3);
 const labelW=Math.min(w-8,Math.max(25,name.length*8+9)),labelY=y+h*(name==='FNR'?.63:.73);rect(c,x+w*.5-labelW/2,labelY-8,labelW,16,'#152c25d9');text(c,name,x+w/2,labelY,C.cream,12,'center',true);
}
function membrane(c,y,theme){const m=theme==='mito',base=m?'#896044':'#456e43',head=m?'#e5ad77':'#a9d06d',edge=m?'#a16c4e':'#547d49';
 rect(c,29,y,702,42,shade(base,-.25));rect(c,29,y+14,702,14,base);rect(c,29,y+19,702,4,shade(base,.15));
 for(let x=35;x<730;x+=13){for(const [yy,dir] of [[y+5,1],[y+37,-1]]){line(c,[[x-2,yy+dir*4],[x-3,yy+dir*10],[x,yy+dir*16]],edge,2);line(c,[[x+2,yy+dir*4],[x+4,yy+dir*11],[x+2,yy+dir*16]],shade(head,-.27),2);poly(c,[[x-4,yy-3],[x+3,yy-3],[x+5,yy],[x+3,yy+4],[x-4,yy+4],[x-6,yy]],head,shade(head,-.30),1);rect(c,x-3,yy-2,4,2,shade(head,.45));}}
 line(c,[[29,y],[731,y]],shade(head,.2),2);line(c,[[29,y+42],[731,y+42]],shade(head,-.1),2);
}
function rotor(c,x,y,f,active,theme){const m=theme==='mito',fill=m?'#c09b61':'#9dbb69';
 if(active)ellipse(c,x,y+54,43,62,'#f7dd7624','#ffd98355',2);
 // F₀ membrane channel with a central proton pore and a visibly turning F₁ head.
 bevel(c,x-25,y-1,50,45,shade(fill,-.35),'#18382c',shade(fill,.4));
 for(let i=0;i<5;i++){const xx=x-19+i*9;rect(c,xx,y+4,6,36,shade(fill,i%2?.15:-.08));rect(c,xx,y+4,3,6,shade(fill,.5));}
 rect(c,x-5,y+2,10,41,'#294e3d');rect(c,x-2,y+5,4,34,active?'#ffe391':'#67916a');text(c,'F₀',x,y+21,'#f8f2d3',12,'center',true);
 rect(c,x-6,y+44,12,33,'#263d2b');rect(c,x-3,y+44,6,33,shade(fill,.35));line(c,[[x+19,y+40],[x+20,y+65],[x+26,y+78]],'#85a586',4);
 ellipse(c,x,y+86,37,25,'#254a3b','#19372a',3);
 for(let i=0;i<6;i++){let a=i/6*Math.PI*2+(active?f*14:0);const xx=x+Math.cos(a)*21,yy=y+86+Math.sin(a)*12;ellipse(c,xx,yy,14,11,i%2?shade(fill,-.2):fill,'#426449',2);rect(c,xx-5,yy-6,6,3,shade(fill,.42));}
 ellipse(c,x,y+86,13,10,'#385e4c','#d2dd9d',2);text(c,'F₁',x,y+86,'#fff3c9',12,'center',true);
}
function wheel(c,x,y,r,f,active,label,color){ellipse(c,x,y,r,r,'#203f32','#182f24',3);ellipse(c,x,y,r-3,r-3,'#294b36',active?color:shade(color,-.35),2);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2,b=a+.66;arrow(c,[[x+Math.cos(a)*r*.77,y+Math.sin(a)*r*.77],[x+Math.cos(b)*r*.77,y+Math.sin(b)*r*.77]],active?color:shade(color,-.25),2);const xx=x+Math.cos(a)*r*.88,yy=y+Math.sin(a)*r*.88;atom(c,xx,yy,5,shade(color,i%2?-.23:.12));}
 if(active){const a=f*Math.PI*2;token(c,x+Math.cos(a)*r*.73,y+Math.sin(a)*r*.73,'C',color,9);}
 ellipse(c,x,y,r*.54,r*.48,'#19392b','#63845a',1);text(c,label,x,y,color,10,'center',true);
}
function zoomBase(c,t,s){let m=s.view==='mito';let dark=!m&&!s.light;rect(c,0,0,760,440,m?'#342f29':'#233e31');texture(c,0,0,760,440,150,192,'#b4b98311','#050e0a22');bevel(c,14,12,732,55,m?'#4b382f':'#2b4a31','#152c22',m?'#be9464':'#91bd6c');(m?mito:chloro)(c,70,39,92,42,true);text(c,m?t.mitoTitle:t.chloroTitle,130,30,m?C.gold:C.leaf,17,'left',true);text(c,t.membraneZoom,130,51,C.muted,12);
 bevel(c,24,81,712,344,m?'#523d33':'#355c43',m?'#bd8b62':'#8ebc69',m?'#f0b77c':'#c8dc85');rect(c,30,87,700,110,m?'#654a3b':'#2c5846');rect(c,30,241,700,177,m?'#4c3b32':'#35654a');rect(c,30,87,700,8,m?'#8c6245':'#497853');rect(c,30,241,700,7,m?'#765039':'#4a7c4c');texture(c,31,90,699,106,140,129,'#b3c18b17','#171f1d27');texture(c,31,242,699,175,185,69,'#b3c18b17','#171f1d27');text(c,m?t.ims:t.lumen,40,103,C.cream,13,'left',true);text(c,m?t.matrix:t.stroma,40,270,C.cream,13,'left',true);membrane(c,198,m?'mito':'chloro');text(c,m?t.inner:t.thylakoid,721,113,C.cream,10,'right');if(dark){rect(c,30,87,700,331,'#0b18252c');}}
function drawMito(c,t,s,f,stage,active){zoomBase(c,t,s);const pdh=active&&stage==='pdh',krebs=active&&stage==='krebs',resp=active&&stage==='resp',atp=active&&stage==='atpM';const co2=s.output.co2||0;
 complex(c,85,184,64,68,'I','#9a7958',resp);complex(c,174,208,55,46,'II','#8f684f',resp);complex(c,316,183,68,70,'III','#a07f59',resp);complex(c,474,182,69,72,'IV','#9d735d',resp);rotor(c,652,195,f,atp,'mito');text(c,t.synthase,652,314,C.gold,13,'center',true);
 token(c,269,220,'Q','#e4bf87',12);token(c,431,182,'cyt c','#e4bf87',17);arrow(c,[[150,220],[253,220]],'#afc49d',2);arrow(c,[[229,231],[258,226]],'#afc49d',2);arrow(c,[[281,220],[315,220]],'#afc49d',2);arrow(c,[[383,206],[418,182],[474,206]],'#afc49d',2);
 const hp=[[117,181],[117,133]],h2=[[350,182],[350,133]],h3=[[509,181],[509,133]];for(const p of [hp,h2,h3])arrow(c,p,'#e3c36a',2,[5,4]);if(resp){for(const p of [hp,h2,h3]){stream(c,p,f,C.proton,'H⁺',2,11);}flow(c,[[117,291],[117,220],[269,220],[350,220],[431,182],[509,220],[509,285]],f,C.electron,'e⁻',5,9);flow(c,[[202,288],[202,231],[269,220]],f,C.electron,'e⁻',2,9);}
 // Concentration gradually builds in the intermembrane space, then dissipates through F0.
 let gradient=stage==='resp'?f:stage==='atpM'?1-f:0;if(s.done)gradient=0;for(let i=0;i<Math.round(gradient*17);i++){const x=48+(i*39)%620,y=132+(i%3)*16;token(c,x,y,'H⁺',C.proton,10);}
 const rx=652;if(atp){flow(c,[[rx,137],[rx,217],[rx,269],[rx,320]],f,C.proton,'H⁺',4,10);flow(c,[[rx+3,328],[704,365]],f,C.gold,'ATP',2,13);}else arrow(c,[[rx,156],[rx,194]],'#c5ad62',2,[5,4]);
 bevel(c,40,282,150,117,'#372f29','#9d7551','#ba8f61');text(c,'PDH',115,302,pdh?C.gold:C.cream,16,'center',true);text(c,t.acetyl,115,376,C.muted,12,'center');mol(c,'pyr',67,337,.66);arrow(c,[[91,339],[135,339]],'#c9d4a9',2);token(c,155,337,'AcCoA',C.gold,16);if(pdh){stream(c,[[43,321],[72,338],[110,338]],f,C.gold,'C₃',2,12);stream(c,[[153,338],[205,338]],f,C.gold,'C₂',1,12);flow(c,[[151,328],[189,291],[218,270]],f,C.red,'CO₂',2,12);}
 wheel(c,271,347,55,f,krebs,t.cycle,C.gold);arrow(c,[[188,352],[211,352]],'#bacba4',2);if(krebs){flow(c,[[270,294],[270,270],[322,270]],f,C.red,'CO₂',2,12);flow(c,[[312,321],[363,311],[410,295]],f,C.cyan,'NADH',2,14);flow(c,[[314,361],[366,379]],f,C.gold,'ATP',1,12);}
 text(c,'NADH',117,275,C.cyan,11,'center');text(c,'FADH₂',202,275,C.cyan,11,'center');mol(c,'o2',507,278,.7);text(c,'O₂',507,300,C.cream,12,'center');arrow(c,[[507,266],[507,246]],'#a2d0bd',2);if(resp){flow(c,[[508,279],[508,247]],f,C.cyan,'O₂',2,10);flow(c,[[534,249],[553,285],[579,307]],f,C.cyan,'H₂O',2,13);}mol(c,'water',575,318,.7);text(c,'H₂O',575,339,C.cyan,12,'center');
 text(c,t.adp,652,350,C.muted,12,'center');token(c,652,383,'ATP',C.gold,22);if(atp){ellipse(c,652,383,27,27,'#edc95735',C.gold,2);token(c,652,383,'ATP',C.gold,22);}if(co2)text(c,'CO₂ × '+co2,394,395,C.red,14,'center',true);
}
function drawChloro(c,t,s,f,stage,active){zoomBase(c,t,s);const ps2=active&&stage==='ps2',ps1=active&&stage==='ps1',atp=active&&stage==='atpC',calvin=active&&stage==='calvin';
 complex(c,62,179,73,78,'PSII','#557f4e',ps2||ps1);complex(c,257,182,80,73,'b₆f','#738a4c',ps1||atp);complex(c,437,179,73,78,'PSI','#507f68',ps1||atp);rotor(c,652,195,f,atp,'chloro');text(c,t.synthase,652,314,C.gold,13,'center',true);token(c,191,219,'PQ','#d4e091',14);token(c,386,176,'PC','#9ce0d4',13);arrow(c,[[135,220],[175,220]],'#b9ce93',2);arrow(c,[[205,220],[257,220]],'#b9ce93',2);arrow(c,[[337,200],[386,176],[437,200]],'#b9ce93',2);
 for(const x of [98,473]){const col=s.light?C.gold:'#758278';if(s.light&&(ps2||ps1||atp)){for(let j=0;j<3;j++)line(c,[[x-14+j*12,113],[x-21+j*12,133],[x-10+j*12,133],[x-16+j*12,163]],col,3);}else arrow(c,[[x,116],[x,167]],col,2,[5,4]);}
 mol(c,'water',60,141,.65);text(c,'H₂O',60,163,C.cyan,12,'center');mol(c,'o2',164,139,.65);text(c,'O₂',164,161,C.cream,12,'center');if(ps2){flow(c,[[60,142],[98,173]],f,C.cyan,'H₂O',2,12);flow(c,[[105,174],[160,138]],f,C.cyan,'O₂',2,12);flow(c,[[99,180],[99,132],[132,117]],f,C.proton,'H⁺',3,10);}
 arrow(c,[[297,182],[297,131]],'#d8cb67',2,[5,4]);if(ps1||atp){stream(c,[[297,184],[297,132]],f,C.proton,'H⁺',3,10);}
 const wire=[[98,218],[191,219],[297,218],[386,176],[473,220],[489,276],[548,276]];if(ps1)flow(c,wire,f,C.electron,'e⁻',6,9);
 if(atp){flow(c,[[474,249],[418,290],[332,290],[191,239],[297,218],[386,176],[473,220]],f,C.electron,'e⁻',5,9);} // cyclic PSI route, illustrative
 let g=stage==='ps2'?f*.3:stage==='ps1'?.3+f*.7:stage==='atpC'?1-f:0;if(s.done)g=0;for(let i=0;i<Math.round(g*18);i++)token(c,53+(i*39)%610,120+(i%3)*22,'H⁺',C.proton,10);
 if(atp){flow(c,[[652,132],[652,220],[652,270],[652,321]],f,C.proton,'H⁺',4,10);flow(c,[[652,324],[688,357]],f,C.gold,'ATP',2,12);}else arrow(c,[[652,150],[652,194]],'#d8cb67',2,[5,4]);
 complex(c,510,266,72,36,'FNR','#477e68',ps1);text(c,'NADP⁺',546,316,C.muted,11,'center');token(c,546,347,'NADPH',C.cyan,23);if(ps1)flow(c,[[546,302],[546,347]],f,C.cyan,'NADPH',2,15);
 text(c,t.adp,652,350,C.muted,12,'center');token(c,652,383,'ATP',C.gold,22);
 wheel(c,278,345,60,f,calvin,t.calvinCycle,C.leaf);text(c,'RuBP',278,381,C.muted,11,'center');mol(c,'co2',75,340,.8);text(c,'CO₂',75,367,C.red,13,'center');arrow(c,[[100,340],[210,340]],'#d5b9a2',2);if(calvin){flow(c,[[96,340],[219,341]],f,C.red,'CO₂',3,12);flow(c,[[545,347],[380,322],[332,333]],f,C.cyan,'NADPH',3,14);flow(c,[[650,382],[422,385],[333,361]],f,C.gold,'ATP',3,13);flow(c,[[278,405],[388,405]],f,C.leaf,'G3P',2,13);}token(c,410,402,'G3P',C.leaf,18);if(s.output.g3p)text(c,'× '+s.output.g3p,443,402,C.leaf,13);
}
function frame(canvas,s,t,time,drop){const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;const st=s.run&&PlantEngine.stage(s),f=st?Math.min(1,s.run.elapsed/st.ms):0;const active=!!st&&!s.done&&!PlantEngine.blocked(s); if(s.view==='cell')atlas(c,time,t,s);else if(s.view==='mito')drawMito(c,t,s,f,st?.id,active);else drawChloro(c,t,s,f,st?.id,active);if(drop&&time-drop.time<700&&s.view!=='cell'){const p=Math.max(0,Math.min(1,(time-drop.time)/700));const x=mix(730,400,p),y=mix(75,280,p);mol(c,drop.key,x,y,1.15-p*.35);}}
return {frame,icon,renderLogo,renderSun,renderTap,renderOrgIcon};})();
