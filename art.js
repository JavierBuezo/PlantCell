/* Original pixel-art cell atlas, membrane machinery and animated molecular paths. */
const Art=(()=>{
const C={ink:'#132b24',gold:'#ffd58a',cream:'#f4f1d2',leaf:'#b6df62',cyan:'#9ee5e5',red:'#f5a48c',proton:'#f7ca55',electron:'#8cdeff',muted:'#b2cbb5'};
const mix=(a,b,t)=>a+(b-a)*t;
const atlasImage=typeof Image!=='undefined'?new Image():null;
if(atlasImage)atlasImage.src='assets/cell-atlas.webp?v=1.1-beta.0';
function hasAtlas(){return !!(atlasImage&&atlasImage.complete&&atlasImage.naturalWidth);}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function poly(c,p,fill,stroke=null,width=2){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.lineJoin='miter';c.stroke();}}
function line(c,p,color,width=2,dash=[]){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.lineJoin='miter';c.stroke();c.setLineDash([]);}
function text(c,s,x,y,color=C.cream,size=14,align='left',bold=false){c.font=`${bold?'bold ':''}${size}px ui-monospace, Consolas, monospace`;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
function bevel(c,x,y,w,h,fill,edge,highlight){poly(c,[[x+5,y],[x+w-5,y],[x+w,y+5],[x+w,y+h-5],[x+w-5,y+h],[x+5,y+h],[x,y+h-5],[x,y+5]],fill,edge,3);line(c,[[x+6,y+3],[x+w-7,y+3],[x+w-3,y+7]],highlight,2);}
function ellipse(c,x,y,rx,ry,fill,stroke,width=2){const p=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2;p.push([Math.round((x+Math.cos(a)*rx)/2)*2,Math.round((y+Math.sin(a)*ry)/2)*2]);}poly(c,p,fill,stroke,width);}
function rand(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function texture(c,x,y,w,h,n,seed,col1,col2){const r=rand(seed);for(let i=0;i<n;i++)rect(c,x+r()*w,y+r()*h,2+(i%5===0?2:0),2,i%5?col1:col2);}
function mito(c,x,y,w,h,active=false,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(w/150,h/80);poly(c,[[-70,-10],[-58,-31],[-30,-39],[12,-37],[46,-28],[68,-9],[71,14],[55,32],[17,39],[-31,36],[-56,24],[-68,14]],'#bb704d','#542d2b',4);ellipse(c,0,0,63,32,'#e7ab73','#f4c18b',2);ellipse(c,0,2,57,25,'#934b3e','#783a34',3);for(let i=0;i<4;i++){const a=-42+i*27;line(c,[[a,-22],[a+8,-10],[a+8,15],[a+16,20]],'#f5c48d',9);line(c,[[a,-22],[a+8,-10],[a+8,15],[a+16,20]],'#bb7852',3);}texture(c,-48,-16,95,33,23,27,'#edc68d55','#52282a88');if(active){line(c,[[-60,-21],[-33,-35],[19,-34],[50,-22]],'#ffe0a2',3);}c.restore();}
function chloro(c,x,y,w,h,active=false,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(w/150,h/80);poly(c,[[-72,0],[-60,-24],[-31,-36],[17,-38],[51,-26],[70,-8],[70,16],[47,32],[13,39],[-35,35],[-62,21]],'#527d39','#26482d',4);ellipse(c,0,0,64,32,'#a1c65b','#d5e28b',2);ellipse(c,0,0,56,25,'#5b9149','#336a3e',2);line(c,[[-47,5],[-5,5],[2,-7],[47,-7]],'#a7c963',4);for(let i=0;i<3;i++){let xx=-44+i*36,yy=i===1?-15:-7;for(let j=0;j<4;j++){bevel(c,xx,yy+j*6,28,6,'#236949','#184e39','#90c95c');}}texture(c,-50,-18,100,35,20,91,'#b2d36e66','#244d3788');if(active)line(c,[[-55,-22],[-30,-33],[23,-34],[49,-24]],'#e0f6a4',3);c.restore();}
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
function renderOrgIcon(canvas,key){const c=canvas.getContext('2d');c.clearRect(0,0,80,52);(key==='chloro'?chloro:mito)(c,40,26,74,40,true,key==='chloro'?-.08:.12);}
function labelPill(c,label,x,y,col='#d8ead2',size=12){c.font=`bold ${size}px ui-monospace, Consolas, monospace`;const w=c.measureText(label).width+14;rect(c,x-w/2,y-10,w,20,'#102b25d9');line(c,[[x-w/2,y-10],[x+w/2,y-10]],'#78947a88',1);text(c,label,x,y,col,size,'center',true);}
function guide(c,points,color){c.save();c.globalAlpha=.55;arrow(c,points,color,2,[5,6]);c.restore();}
function mapFlow(c,points,p,label,color,count=2,r=14){guide(c,points,color);for(let i=0;i<count;i++){const q=(p*1.8+i/count)%1,[x,y]=along(points,q);ellipse(c,x,y,r+4,r+4,color+'20',color+'60',1);token(c,x,y,label,color,r);}}
function fallbackMap(c,t){rect(c,0,0,760,440,'#132f26');bevel(c,12,12,736,416,'#456f48','#a3cc74','#d2db84');bevel(c,30,30,700,380,'#254f36','#648c51','#a4bf70');ellipse(c,275,216,139,172,'#358f90','#8fc6bd',4);ellipse(c,117,127,65,58,'#50678a','#9ba0c0',4);ellipse(c,112,125,23,20,'#523c75','#aa92bf',3);for(let i=0;i<5;i++)line(c,[[55,220+i*10],[87,209+i*10],[126,220+i*10],[161,208+i*10]],'#7889b3',6);chloro(c,560,108,257,123,true);mito(c,556,314,266,126,true,.12);}
function atlas(c,time,t,s){
 if(hasAtlas())c.drawImage(atlasImage,0,0,760,440);else fallbackMap(c,t);
 if(!s.light)rect(c,0,0,760,440,'#08192155');else{c.save();c.globalAlpha=.12;poly(c,[[370,0],[404,0],[586,145],[524,151]],'#ffe59c');poly(c,[[430,0],[459,0],[664,142],[627,145]],'#ffdd6c');c.restore();}
 const a=s.auto,photo=a.jobs.chloro,gly=a.jobs.gly,resp=a.jobs.mito,pa=PlantEngine.autoAllowed(s,'chloro')&&!!photo,ga=PlantEngine.autoAllowed(s,'gly')&&!!gly,ma=PlantEngine.autoAllowed(s,'mito')&&!!resp;
 const co2='#f2a28f',water='#83dcfc',carbon='#c6ed75',pyr='#94e3d6',oxy='#91bbff',gold='#ffd46c';
 // Only the active machinery is highlighted. Motion comes from the actual job clock.
 if(pa){ellipse(c,556,108,133,67,'#d7f27812','#bdf57288',3);}
 if(ma){ellipse(c,557,314,139,67,'#ffb96a12','#ffd39c88',3);}
 const any=a.on.chloro||a.on.mito;
 if(any||a.jobs.gly){bevel(c,469,196,138,39,ga?'#214e3f':'#16362e','#70aa8d','#add0b7');text(c,t.glyLabel||'Glycolysis',538,208,ga?carbon:C.muted,12,'center',true);text(c,'G3P → '+(t.shortPyr||'Pyr'),538,224,'#9bdecf',10,'center');}
 if(pa){const f=PlantEngine.autoProgress(s,'chloro');
  // Water always arrives from the environment, CO2 prefers the cellular gas reserve.
  if(f<.63){mapFlow(c,[[416,0],[424,38],[479,75]],f*1.6,'H₂O',water,2,13);
   if(photo.co2.external)mapFlow(c,[[756,62],[723,64],[678,84]],f*1.6,'CO₂',co2,2,13);
   if(photo.co2.reused)mapFlow(c,[[704,252],[713,205],[713,154],[674,122]],f*1.5,'CO₂',co2,2,13);
  }
  if(f>.47){mapFlow(c,[[515,151],[502,176],[503,195]],(f-.47)*2,'G3P',carbon,2,13);mapFlow(c,[[641,144],[666,176],[679,220]],(f-.47)*2,'O₂',oxy,2,13);}
 }
 if(ga){const f=PlantEngine.autoProgress(s,'gly');if(f<.55)mapFlow(c,[[515,151],[503,174],[506,196]],f*1.8,'G3P',carbon,1,13);else mapFlow(c,[[539,232],[540,250],[547,270]],(f-.55)*2.2,t.shortPyr,pyr,1,13);}
 if(ma){const f=PlantEngine.autoProgress(s,'mito');
  if(f<.64){mapFlow(c,[[540,232],[539,251],[549,270]],f*1.6,t.shortPyr,pyr,2,13);
   if(resp.o2.reused)mapFlow(c,[[679,206],[679,242],[657,273]],f*1.6,'O₂',oxy,2,13);
   if(resp.o2.external)mapFlow(c,[[758,303],[722,301],[688,305]],f*1.6,'O₂',oxy,1,13);
  }
  if(f>.43){mapFlow(c,[[461,282],[446,263],[422,242]],(f-.43)*1.8,'ATP',gold,2,15);mapFlow(c,[[676,278],[704,265],[713,217]],(f-.43)*1.8,'CO₂',co2,2,13);}
 }
 // Static anatomical labels stay unobtrusive and away from flowing molecules.
 labelPill(c,t.nucleus,115,171,'#e1dded',12);labelPill(c,t.vacuole,279,215,'#d4f4ef',13);labelPill(c,t.golgi,96,358,'#f8d3e2',11);
}
function complex(c,x,y,w,h,name,fill,active=false){if(active){rect(c,x-4,y-4,w+8,h+8,'#e9df7970');}bevel(c,x,y,w,h,fill,'#172d29',active?'#fff5b0':'#b8c5a1');rect(c,x+5,y+9,4,h-16,'#ffffff25');rect(c,x+w-10,y+12,4,h-22,'#00000025');text(c,name,x+w/2,y+h/2,C.cream,15,'center',true);}
function membrane(c,y,theme){rect(c,29,y,702,42,theme==='mito'?'#9c674b':'#42643e');for(let x=34;x<730;x+=13){rect(c,x,y+7,2,28,'#ddba7766');rect(c,x+5,y+7,2,28,'#ddba7766');rect(c,x-2,y+2,8,8,theme==='mito'?'#e1ac79':'#b3d96e');rect(c,x-2,y+32,8,8,theme==='mito'?'#e1ac79':'#b3d96e');}line(c,[[29,y],[731,y]],'#d8d194',2);line(c,[[29,y+42],[731,y+42]],'#d8d194',2);}
function rotor(c,x,y,f,active,theme){complex(c,x-22,y,44,47,'F₀',theme==='mito'?'#9f8656':'#708b46',active);rect(c,x-7,y+46,14,34,'#c7da9a');ellipse(c,x,y+86,37,25,'#648c72','#d0e7ac',3);for(let i=0;i<6;i++){let a=i/6*Math.PI*2+(active?f*14:0);rect(c,x+Math.cos(a)*23-4,y+86+Math.sin(a)*13-3,8,6,'#d6e5ad');}text(c,'F₁',x,y+86,'#fff4c6',13,'center',true);}
function wheel(c,x,y,r,f,active,label,color){ellipse(c,x,y,r,r,'#1c3e32',color,3);for(let i=0;i<6;i++){const a=i/6*Math.PI*2+(active?f*4:0),b=a+.55;arrow(c,[[x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75],[x+Math.cos(b)*r*.75,y+Math.sin(b)*r*.75]],color,2);token(c,x+Math.cos(a)*r,y+Math.sin(a)*r,'',color,4);}text(c,label,x,y,color,12,'center',true);}
function zoomBase(c,t,s){let m=s.view==='mito';let dark=!m&&!s.light;rect(c,0,0,760,440,m?'#342f29':'#233e31');texture(c,0,0,760,440,150,192,'#b4b98311','#050e0a22');bevel(c,14,12,732,55,m?'#4b382f':'#2b4a31','#152c22',m?'#be9464':'#91bd6c');(m?mito:chloro)(c,70,39,92,42,true);if(hasAtlas()){const box=m?[.536,.548,.383,.336]:[.552,.084,.370,.328];c.drawImage(atlasImage,box[0]*atlasImage.naturalWidth,box[1]*atlasImage.naturalHeight,box[2]*atlasImage.naturalWidth,box[3]*atlasImage.naturalHeight,21,17,100,45);}text(c,m?t.mitoTitle:t.chloroTitle,130,30,m?C.gold:C.leaf,17,'left',true);text(c,t.membraneZoom,130,51,C.muted,12);
 bevel(c,24,81,712,344,m?'#523d33':'#355c43',m?'#bd8b62':'#8ebc69',m?'#f0b77c':'#c8dc85');rect(c,30,87,700,110,m?'#795340':'#285745');rect(c,30,241,700,177,m?'#5c4538':'#3e7953');texture(c,31,90,699,106,140,129,'#b3c18b17','#171f1d27');texture(c,31,242,699,175,185,69,'#b3c18b17','#171f1d27');text(c,m?t.ims:t.lumen,40,103,C.cream,13,'left',true);text(c,m?t.matrix:t.stroma,40,270,C.cream,13,'left',true);membrane(c,198,m?'mito':'chloro');text(c,m?t.inner:t.thylakoid,721,113,C.cream,10,'right');if(dark){rect(c,30,87,700,331,'#0b182529');}}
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
return {frame,icon,renderLogo,renderSun,renderOrgIcon};})();
