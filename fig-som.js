/* Purpose-built figures: Strength of Materials */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const stack=(nar,W,H)=>nar?[{x:60,y:30,w:W-90,h:(H-110)/2},{x:60,y:30+(H-110)/2+50,w:W-90,h:(H-110)/2}]:[{x:70,y:30,w:W/2-110,h:H-80},{x:W/2+60,y:30,w:W/2-110,h:H-80}];

/* ---------- Stress–strain ---------- */
const eng=e=>{const E=200000,sy=250,su=410;if(e<=sy/E)return E*e;if(e<=0.02)return sy;if(e<=0.2){const u=(e-0.02)/0.18;return sy+(su-sy)*(1-(1-u)**2)}return su-(su-330)*((e-0.2)/0.1)**1.6};
const tru=e=>e<=0.2?eng(e)*(1+e):eng(0.2)*1.2+(e-0.2)*2600;
M.tensile=[
{after:-1,id:'unload',gate:true,title:'Test your guess',cap:'Pull a mild steel wire to some strain, then let go. Below yield it springs back to zero. Past yield it unloads along a line parallel to the elastic slope (dashed) and keeps a permanent stretch.',h:[330,380],
 c:[{k:'e',l:'Strain reached before letting go',min:0,max:3,st:0.05,v:0.08,u:'%'}],
 draw:({v,W,nar})=>{const E=200000,e=v.e/100,s=eng(e),set=Math.max(0,e-s/E),b=nar?{x:60,y:30,w:370,h:290}:{x:80,y:30,w:520,h:260},pts=[];for(let q=0;q<=0.03001;q+=0.0002)pts.push([q*100,eng(q)]);
  const pl=plot(b,[0,3],[0,300],[{pts,c:B,w:2.6}],{xt:[0,1,2,3],yt:[0,100,200,300],xl:'strain (%)',yl:'stress (MPa)'});let g=pl.s+L(pl.X(e*100),pl.Y(s),pl.X(set*100),pl.Y(0),RD,2.4,D)+dot(pl.X(e*100),pl.Y(s),AM,6);
  if(set>1e-6)g+=L(pl.X(0),pl.Y(0)+14,pl.X(set*100),pl.Y(0)+14,RD,3)+T(pl.X(set*100)+6,pl.Y(0)+18,'permanent set '+f(set*100,2)+'%',{s:12,c:RD,k:1});
  if(!nar){const x0=650,y0=90,L0=180,ext=e*100*40,pe=set*100*40;g+=T(x0,y0-30,'A 1 m wire (stretch × 40)',{s:13,k:1})+R(x0,y0,L0+ext,8,B,0.6,B,1)+T(x0,y0+26,'loaded: +'+f(e*1000,1)+' mm',{s:12})+R(x0,y0+60,L0+pe,8,RD,0.5,RD,1)+T(x0,y0+86,'released: +'+f(set*1000,1)+' mm',{s:12,c:RD})+L(x0+L0,y0-8,x0+L0,y0+76,MU,1,D)}
  return {svg:g,ro:[['Stress reached',f(s,0)+' MPa'],['Springs back by',f(s/E*100,3)+'%'],['Permanent set',f(set*100,3)+'%']],msg:set>1e-6?'<b>Past yield, part of the stretch stays.</b> The atoms slid past one another (plastic flow); only the elastic part, σ/E, comes back.':'Still elastic: release it and it returns exactly to its original length.'}}},
{after:0,id:'sizes',title:'Divide out the size, and every bar gives the same curve',cap:'Three bars of the same steel: thin, thick, and long. Pulled, they give different force–extension curves. Divide force by area and extension by length, and all three collapse onto one stress–strain curve: a property of the material, not the bar.',h:[330,520],
 c:[{k:'vw',l:'Plot',opts:[['F','Force vs extension'],['S','Stress vs strain']],v:'F'}],
 draw:({v,W,nar})=>{const bars=[['thin: 50 mm², 100 mm',50,100,B],['thick: 100 mm², 100 mm',100,100,RD],['long: 50 mm², 200 mm',50,200,TL]],b=nar?{x:60,y:30,w:370,h:300}:{x:80,y:30,w:500,h:260};
  const ser=bars.map(([n,A0,L0,c])=>{const pts=[];for(let e=0;e<=0.0016;e+=0.00002){const s=Math.min(200000*e,250);pts.push(v.vw==='F'?[e*L0,s*A0/1000]:[e*100,s])}return {pts,c,w:2.6}});
  const pl=v.vw==='F'?plot(b,[0,0.32],[0,30],ser,{xt:[0,0.1,0.2,0.3],yt:[0,10,20,30],xl:'extension (mm)',yl:'force (kN)'}):plot(b,[0,0.16],[0,300],ser.map((q,i)=>({...q,w:i?2:4,dash:i>0})),{xt:[0,0.05,0.1,0.15],yt:[0,100,200,300],xl:'strain (%)',yl:'stress (MPa)'});
  let g=pl.s;bars.forEach(([n,,,c],i)=>g+=T(nar?70:620,nar?360+i*24:70+i*28,n,{s:13,c,k:1}));
  return {svg:g,ro:[['Yield stress (all three)','250 MPa'],['Young\'s modulus (all three)','200 GPa']],msg:v.vw==='S'?'One curve. That is why datasheets list stresses and strains, never forces.':''}}},
{after:1,id:'rod',title:'How much does a rod stretch?',cap:'δ = PL/(AE). Change the load, size or material. A rod behaves exactly like a spring of stiffness k = AE/L: double the length, half the stiffness.',h:[300,440],
 c:[{k:'mat',l:'Material',opts:[[200,'Steel'],[70,'Aluminium'],[110,'Copper']],v:200},{k:'P',l:'Load',min:5,max:100,st:5,v:40,u:'kN'},{k:'d',l:'Diameter',min:8,max:40,st:1,v:16,u:'mm'},{k:'Lr',l:'Length',min:0.5,max:5,st:0.5,v:2,u:'m'}],
 draw:({v,W,nar})=>{const A0=Math.PI*v.d*v.d/4,s=v.P*1000/A0,dl=v.P*1000*v.Lr*1000/(A0*v.mat*1000),k=A0*v.mat*1000/(v.Lr*1000)/1000;let g='';
  const x0=nar?30:60,y0=nar?80:90,len=(nar?300:520)*v.Lr/5,th=Math.max(4,v.d*0.6);g+=R(x0-16,y0-40,16,80,MU,0.3,MU,1)+R(x0,y0-th/2,len,th,v.mat===200?B:v.mat===70?MU:AM,0.6,INK,1)+R(x0+len,y0-th/2,Math.min(120,dl*20),th,RD,0.6,RD,1)+A(x0+len+Math.min(120,dl*20)+6,y0,x0+len+Math.min(120,dl*20)+60,y0,INK,3,11)+T(x0+len+Math.min(120,dl*20)+64,y0+5,v.P+' kN',{k:1,s:13});
  g+=T(x0+len+4,y0+th/2+22,'δ = '+f(dl,2)+' mm (shown × 20)',{s:12,c:RD,k:1});
  const tx=nar?20:60,ty=nar?170:190;['σ = P/A = '+f(s,0)+' MPa'+(s>250&&v.mat===200?'  (past yield for mild steel!)':''),'δ = PL/(AE) = '+v.P+'000 × '+v.Lr*1000+' / ('+f(A0,0)+' × '+v.mat+'000) = '+f(dl,2)+' mm','as a spring: k = AE/L = '+f(k,1)+' kN/mm'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?12.5:15,k:i===1}));
  return {svg:g,ro:[['Stress',f(s,0)+' MPa'],['Extension δ',f(dl,3)+' mm'],['Strain',f(dl/(v.Lr*1000)*1e6,0)+' × 10⁻⁶']]}}},
{after:2,id:'poisson',title:'Poisson\'s ratio',cap:'Dashed: the original square. Stretch it and it gets thinner (deformation drawn 10× larger). Rubber keeps its volume (ν = 0.5); cork barely narrows at all (ν ≈ 0), which is why it makes good bottle stoppers.',h:[300,330],
 c:[{k:'e',l:'Axial strain',min:0,max:5,st:0.1,v:2,u:'%'},{k:'nu',l:'Material',opts:[[0.3,'Steel 0.3'],[0.5,'Rubber 0.5'],[0.0,'Cork ≈ 0']],v:0.3}],
 draw:({v,W,H})=>{const e=v.e/100,lat=-v.nu*e,k=10,s=140,cx=W/2,cy=H/2;let g='';
  g+=`<g ${D}>${R(cx-s/2,cy-s/2,s,s,MU,0,MU,1.4)}</g>`;const w=s*(1+lat*k),h=s*(1+e*k);
  g+=R(cx-w/2,cy-h/2,w,h,B,0.18,B,2);g+=A(cx,cy-h/2,cx,cy-h/2-40,RD,2.4)+A(cx,cy+h/2,cx,cy+h/2+40,RD,2.4);
  if(Math.abs(lat)>1e-6)g+=A(cx-s/2-30,cy,cx-w/2-4,cy,TL,2)+A(cx+s/2+30,cy,cx+w/2+4,cy,TL,2);
  const dV=(1+e)*(1+lat)**2-1;
  return {svg:g,ro:[['Lateral strain',f(lat*100,3)+'%'],['Volume change',f(dV*100,3)+'%']]}}},
{after:5,id:'true',title:'Engineering vs true stress',cap:'Blue: engineering stress (load ÷ original area). Red: true stress (load ÷ actual area). After necking starts at the peak, the engineering curve falls, but the material in the neck keeps getting stronger.',h:[320,360],
 c:[{k:'e',l:'Strain',min:0,max:30,st:0.5,v:12,u:'%'}],
 draw:({v,W,H,nar})=>{const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70},p1=[],p2=[];for(let i=0;i<=150;i++){const e=0.3*i/150;p1.push([e*100,eng(e)]);p2.push([e*100,tru(e)])}
  const pl=plot(b,[0,30],[0,700],[{pts:p1,c:B,w:2.6},{pts:p2,c:RD,w:2.6}],{xt:[0,10,20,30],yt:[0,250,500],xl:'strain (%)',yl:'stress (MPa)'});
  const e=v.e/100;let g=pl.s+dot(pl.X(v.e),pl.Y(eng(e)),B)+dot(pl.X(v.e),pl.Y(tru(e)),RD)+L(pl.X(20),pl.Y(0),pl.X(20),pl.Y(700),MU,1,D)+T(pl.X(20)+4,pl.Y(660),'necking starts',{});
  return {svg:g,ro:[['Engineering stress',f(eng(e),0)+' MPa'],['True stress',f(tru(e),0)+' MPa'],['Region',e<0.00125?'elastic':e<0.02?'yield plateau':e<0.2?'strain hardening':'necking']]}}},
{after:6,id:'areas',title:'Resilience and toughness are areas',cap:'Resilience (teal) is the area up to yield: energy stored elastically and given back. Toughness (amber) is the whole area to fracture: energy absorbed before breaking. A high-strength steel is far more resilient but less tough than mild steel.',h:[340,520],
 c:[{k:'m',l:'Material',opts:[[0,'Mild steel'],[1,'High-strength steel'],[2,'Aluminium alloy']],v:0}],
 draw:({v,W,nar})=>{const MAT=[{n:'Mild steel',E:200000,sy:250,su:410,ef:0.30,c:B},{n:'High-strength steel',E:200000,sy:700,su:800,ef:0.12,c:RD},{n:'Aluminium alloy',E:70000,sy:270,su:310,ef:0.12,c:TL}],cur=(m,e)=>{const ey=m.sy/m.E;if(e<=ey)return m.E*e;const u=(e-ey)/(m.ef-ey);return m.sy+(m.su-m.sy)*Math.sin(Math.min(1,u*1.3)*Math.PI/2)-(u>0.77?(m.su-m.sy)*0.6*((u-0.77)/0.23)**2:0)};
  const b=nar?{x:60,y:30,w:370,h:300}:{x:80,y:30,w:520,h:270},ser=MAT.map((m,i)=>{const pts=[];for(let e=0;e<=m.ef;e+=m.ef/200)pts.push([e*100,cur(m,e)]);return {pts,c:m.c,w:i===v.m?3:1.4}});
  const pl=plot(b,[0,32],[0,900],ser,{xt:[0,10,20,30],yt:[0,300,600,900],xl:'strain (%)',yl:'stress (MPa)'}),m=MAT[v.m];
  const sh=[[pl.X(0),pl.Y(0)]];let tough=0,prev=0;for(let e=0;e<=m.ef+1e-9;e+=m.ef/200){const s=cur(m,e);sh.push([pl.X(e*100),pl.Y(s)]);tough+=(s+prev)/2*(m.ef/200);prev=s}sh.push([pl.X(m.ef*100),pl.Y(0)]);
  let g=P(sh,AM,0.22,'none',0)+P([[pl.X(0),pl.Y(0)],[pl.X(m.sy/m.E*100),pl.Y(m.sy)],[pl.X(m.sy/m.E*100),pl.Y(0)]],TL,0.7,TL,1)+pl.s;MAT.forEach((q,i)=>g+=T(pl.X(q.ef*100)+4,pl.Y(cur(q,q.ef))-6,'×',{s:14,c:q.c,k:1}));
  const res=m.sy**2/(2*m.E);if(!nar)g+=T(640,80,m.n,{k:1,s:16,c:m.c})+T(640,110,'Resilience σy²/2E = '+f(res,2)+' MJ/m³',{s:14,c:TL})+T(640,136,'Toughness ≈ '+f(tough,0)+' MJ/m³',{s:14,c:AM})+T(640,170,'(the steep start hides the teal',{s:12,c:MU})+T(640,188,'triangle; its area is tiny)',{s:12,c:MU});
  return {svg:g,ro:[['Resilience',f(res,2)+' MJ/m³'],['Toughness',f(tough,0)+' MJ/m³']]}}},
{after:7,id:'db',title:'Ductile or brittle',cap:'Mild steel stretches about 30% before breaking and necks first, leaving a cup-and-cone fracture. Cast iron breaks at under 1% strain with no warning, leaving a flat, grainy face. Ductility is what gives warning before failure.',h:[330,460],
 c:[{k:'m',l:'Material',opts:[['s','Mild steel'],['c','Cast iron']],v:'s'}],
 draw:({v,W,nar})=>{const b=nar?{x:60,y:30,w:370,h:230}:{x:80,y:30,w:460,h:260},ps=[],pc=[];for(let e=0;e<=0.3;e+=0.001)ps.push([e*100,eng(e)]);for(let e=0;e<=0.008;e+=0.0001)pc.push([e*100,Math.min(100000*e*(1-e*40),200)]);
  const pl=plot(b,[0,32],[0,450],[{pts:ps,c:B,w:v.m==='s'?3:1.4},{pts:pc,c:RD,w:v.m==='c'?3:1.4}],{xt:[0,10,20,30],yt:[0,150,300,450],xl:'strain (%)',yl:'stress (MPa)'});let g=pl.s+T(pl.X(30),pl.Y(330)-10,'steel ×',{a:'end',s:12,c:B,k:1})+T(pl.X(1.5),pl.Y(200)-8,'cast iron ×',{s:12,c:RD,k:1});
  const cx=nar?W/2:700,cy=nar?330:150;if(v.m==='s'){g+=P([[cx-30,cy-80],[cx+30,cy-80],[cx+30,cy-30],[cx+10,cy-6],[cx-10,cy-6],[cx-30,cy-30]],B,0.5,B,1.4)+P([[cx-30,cy+80],[cx+30,cy+80],[cx+30,cy+30],[cx+10,cy+8],[cx-10,cy+8],[cx-30,cy+30]],B,0.5,B,1.4)+T(cx,cy+104,'necked, cup and cone',{a:'middle',s:12})}
  else g+=R(cx-30,cy-80,60,76,RD,0.4,RD,1.4)+R(cx-30,cy+4,60,76,RD,0.4,RD,1.4)+T(cx,cy+104,'flat, no necking',{a:'middle',s:12});
  return {svg:g,ro:[['Strain at fracture',v.m==='s'?'≈ 30%':'< 1%'],['Warning before failure',v.m==='s'?'large stretch, necking':'none']]}}},
{after:8,id:'size',title:'Your turn: size the hanger rod',cap:'A steel rod hangs a load. Choose the diameter so the stress stays below the allowable stress (yield ÷ factor of safety). Then check. Round up to the next whole millimetre, as a designer would.',h:[300,400],
 c:[{k:'d',l:'Your diameter',min:6,max:40,st:1,v:12,u:'mm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New load',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const SZ=[[60,250,2],[25,250,1.5],[120,350,2],[40,250,2.5]],[P0,sy,n]=SZ[(v.k||0)%SZ.length],sa=sy/n,dmin=Math.sqrt(4*P0*1000/(Math.PI*sa)),A0=Math.PI*v.d*v.d/4,s=P0*1000/A0;let g='';
  const x0=nar?90:140,y0=30;g+=L(x0-50,y0,x0+50,y0,INK,3);for(let x=x0-50;x<x0+50;x+=8)g+=L(x,y0,x+7,y0-8,MU,1);g+=R(x0-Math.max(2,v.d*0.6)/2,y0,Math.max(2,v.d*0.6),170,s<=sa?TL:RD,0.6,INK,1)+R(x0-40,y0+170,80,50,AM,0.5,AM,1.4)+T(x0,y0+200,P0+' kN',{a:'middle',k:1,s:14});
  const tx=nar?200:320,ty=60;['Load '+P0+' kN, yield '+sy+' MPa, FoS '+n,'Allowable = '+sy+' / '+n+' = '+f(sa,0)+' MPa','Your stress = P/A = '+f(s,0)+' MPa'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13:15,k:i===2,c:i===2?(s<=sa?TL:RD):INK}));
  const bx=tx,by=ty+110,bw=nar?220:400;g+=R(bx,by,bw,14,MU,0.15,MU,1)+R(bx,by,Math.min(bw,bw*s/(sy*1.2)),14,s<=sa?TL:RD,0.6,'none',0)+L(bx+bw*sa/(sy*1.2),by-8,bx+bw*sa/(sy*1.2),by+22,INK,2)+T(bx+bw*sa/(sy*1.2),by+38,'allowable',{a:'middle',s:11})+L(bx+bw/1.2,by-8,bx+bw/1.2,by+22,RD,1.5,D)+T(bx+bw/1.2,by-12,'yield',{a:'middle',s:11,c:RD});
  let msg='';if(v.chk){const best=Math.ceil(dmin);msg=v.d===best?`<b>Exactly right.</b> d_min = √(4P/πσ_allow) = ${f(dmin,2)} mm, so ${best} mm.`:v.d>best?`<b>Safe, but heavier than needed.</b> d_min = ${f(dmin,2)} mm, so ${best} mm is enough.`:`<b>Too thin:</b> the stress ${f(s,0)} MPa exceeds ${f(sa,0)} MPa. You need d ≥ ${f(dmin,2)} mm, so ${best} mm.`}
  return {svg:g,ro:[['Stress / allowable',f(s/sa*100,0)+'%']],msg}}}];

/* ---------- Thermal ---------- */
const THM=[['Steel',12e-6,200,250,B],['Aluminium',23e-6,70,150,MU],['Copper',17e-6,110,70,AM],['Concrete',10e-6,30,3,INK],['Glass',9e-6,70,40,TL]];
const TQ=[[0,20,3,50],[1,10,2,60],[0,50,10,40],[2,5,0,30]];
M.thermal=[
{after:-1,id:'rails',gate:true,title:'Test your guess',cap:'Two steel rails, fixed at both ends, heated by the same amount. Left free, the long one would grow ten times more. Held, both are squeezed back by the same strain αΔT, so both reach the same stress.',h:[320,480],
 c:[{k:'dT',l:'Temperature rise',min:0,max:50,st:1,v:30,u:'°C'}],
 draw:({v,W,nar})=>{const a=12e-6,E=200000,s=E*a*v.dT;let g='';const rows=[['10 m rail',10],['100 m rail',100]],x0=nar?20:40,len=nar?300:520;
  rows.forEach(([n,Lr],i)=>{const y=50+i*110,fr=a*v.dT*Lr*1000,px=Math.min(160,fr*1.6);g+=T(x0,y-14,n,{k:1,s:14})+R(x0,y,len*(Lr===10?0.35:1),26,RD,0.15+v.dT/50*0.45,INK,1.2)+R(x0+len*(Lr===10?0.35:1),y,px,26,'none',0,MU,1).replace('stroke-width:1','stroke-width:1;stroke-dasharray:4 4')+T(x0+len*(Lr===10?0.35:1)+px+6,y+18,'free: +'+f(fr,1)+' mm',{s:12,c:MU});
   g+=T(x0+6,y+44,'held: σ = Eα ΔT = '+f(s,0)+' MPa',{s:13,c:RD,k:1})});
  if(!nar)g+=T(x0,290,'Length cancels: σ = E × (αΔT L) / L',{s:14,c:MU});
  return {svg:g,ro:[['Stress in both',f(s,0)+' MPa compression'],['Free growth ratio','10 : 1']],msg:'<b>Same stress.</b> Strain is extension per length: the long rail is prevented from growing 10× more, but over 10× the length, so the strain, and hence the stress, is identical.'}}},
{after:0,id:'atoms',title:'Why things expand: atoms sit further apart',cap:'A tiny patch of metal, its atoms drawn as circles (spacing change exaggerated 100×). Heat them and they vibrate harder (halos) and their average spacing grows: that is the thermal strain αΔT, about 0.1% for steel over 100 °C.',h:[300,380],
 c:[{k:'T',l:'Temperature rise',min:0,max:300,st:10,v:100,u:'°C'}],
 draw:({v,W,nar})=>{const a=12e-6,e=a*v.T,sp=26*(1+e*100),n=nar?8:12,rows=5,x0=nar?40:60,y0=36;let g='';
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){const x=x0+i*sp,y=y0+j*sp*0.9;g+=C(x,y,6+v.T/300*12,AM,AM,0).replace('fill:var(--amber)','fill:var(--amber);fill-opacity:.18')+C(x,y,6,INK,INK)}
  const wid=(n-1)*sp,w0=(n-1)*26;g+=L(x0,y0+rows*sp*0.9+10,x0+w0,y0+rows*sp*0.9+10,MU,2)+T(x0,y0+rows*sp*0.9+28,'cold width',{s:11,c:MU})+L(x0,y0+rows*sp*0.9+40,x0+wid,y0+rows*sp*0.9+40,RD,2.4)+T(x0,y0+rows*sp*0.9+58,'hot width (+'+f(e*100,3)+'%, exaggerated)',{s:11,c:RD});
  if(!nar)g+=T(560,80,'ε = α ΔT',{s:20,k:1})+T(560,110,'= 12 × 10⁻⁶ × '+v.T,{s:15})+T(560,136,'= '+f(e*1e6,0)+' × 10⁻⁶',{s:15,k:1})+T(560,170,'A 1 m steel bar grows '+f(e*1000,2)+' mm',{s:14,c:MU});
  return {svg:g,ro:[['Thermal strain',f(e*1e6,0)+' × 10⁻⁶'],['1 m bar grows',f(e*1000,2)+' mm']]}}},
{after:0,id:'bimetal',title:'A bimetallic strip',cap:'Brass (top) expands more than steel (bottom). Bonded together, they cannot both have their free length, so the strip curls towards the steel. Thermostats and old kettle switches work this way. Curvature is exaggerated.',h:[280,300],
 c:[{k:'dT',l:'Temperature rise',min:-100,max:200,st:5,v:80,u:'°C'}],
 draw:({v,W,H})=>{const da=(19-12)*1e-6,h=1,Ls=100,k=1.5*da*v.dT/h,kv=-k*400;let g='';const cx=W/2,y0=H/2+40,len=(W-120);
  const pts=(off)=>{const p=[];for(let i=0;i<=60;i++){const s=-len/2+len*i/60;if(Math.abs(kv)<1e-6){p.push([cx+s,y0+off])}else{const Rr=1/(kv/len*2),th=s/Rr;p.push([cx+(Rr-off)*Math.sin(th),y0-(Rr-(Rr-off)*Math.cos(th))])}}return p};
  const top=pts(-10),mid=pts(0),bot=pts(10);g+=P([...top,...mid.slice().reverse()],AM,0.55,AM,1)+P([...mid,...bot.slice().reverse()],MU,0.45,MU,1);
  g+=T(cx,y0-50,'brass (α = 19 × 10⁻⁶)',{a:'middle',c:AM,k:1})+T(cx,y0+44,'steel (α = 12 × 10⁻⁶)',{a:'middle'});
  return {svg:g,ro:[['Curvature (100 mm strip, 1 mm thick)',f(k*1000,3)+' 1/m'],['Tip deflection of a 100 mm strip',f(k*Ls*Ls/2,3)+' mm'],['Bends towards',v.dT>=0?'steel (lower α)':'brass']]}}},
{after:3,id:'tq',title:'Your turn: what is the stress?',cap:'A bar between two walls, with a small gap at one end. Find the free expansion, subtract the gap, and turn what is left into stress. Set your answer and check.',h:[260,300],
 c:[{k:'ans',l:'Your stress',min:0,max:200,st:1,v:50,u:'MPa'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New bar',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const q=TQ[(v.k||0)%TQ.length],m=THM[q[0]],Lr=q[1],gap=q[2],dT=q[3],fr=m[1]*dT*Lr*1000,ex=Math.max(0,fr-gap),s=m[2]*1000*ex/(Lr*1000);let g='';
  const x0=nar?30:50,len=nar?320:480,y=60;g+=R(x0-14,y-30,14,90,MU,0.3,MU,1)+R(x0+len+28,y-30,14,90,MU,0.3,MU,1)+R(x0,y,len,30,m[4],0.35,INK,1.2)+L(x0+len,y+44,x0+len+28,y+44,AM,2)+T(x0+len+14,y+62,'gap '+gap+' mm',{a:'middle',s:12,c:AM});
  const tx=nar?20:50,ty=nar?150:140;[m[0]+', L = '+Lr+' m, heated by '+dT+' °C','α = '+f(m[1]*1e6,0)+' × 10⁻⁶ /°C,  E = '+m[2]+' GPa'].forEach((l,i)=>g+=T(tx,ty+i*26,l,{s:nar?13.5:15,k:i===0}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-s)<=Math.max(2,0.05*s);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`Free growth αΔTL = ${f(fr,2)} mm; ${ex>0?`${gap?`the gap takes ${gap} mm, leaving ${f(ex,2)} mm`:`no gap, so all ${f(ex,2)} mm is`} squeezed out: σ = E ε = ${f(m[2]*1000,0)} MPa × ${f(ex,2)} / ${f(Lr*1000,0)} = ${f(s,1)} MPa compression.`:`that is less than the ${gap} mm gap, so the bar never touches: σ = 0.`}`}
  return {svg:g,ro:[['Your answer',v.ans+' MPa']],msg}}},
{after:5,id:'mats',title:'Same heat, very different stress',cap:'Each material fully restrained and heated (or cooled) by the same ΔT. Stress = EαΔT. Compare it with the material\'s strength (tick): concrete and glass crack after a modest change, which is why pavements have joints and oven glass is special.',h:[320,420],
 c:[{k:'dT',l:'Temperature change',min:5,max:100,st:5,v:30,u:'°C'}],
 draw:({v,W,nar})=>{const lx=nar?90:140,bx=lx+10,bw=nar?320:560,mx=300;let g=L(bx,20,bx,30+THM.length*50,INK,1.2);
  THM.forEach(([n,a,E,st,c],i)=>{const s=E*1000*a*v.dT,y=40+i*50,len=Math.min(bw,s/mx*bw),fail=s>st;g+=T(lx,y+5,n,{a:'end',s:13,k:1})+R(bx,y-11,len,22,fail?RD:c,fail?0.6:0.45,fail?RD:c,1)+L(bx+Math.min(bw,st/mx*bw),y-16,bx+Math.min(bw,st/mx*bw),y+16,INK,2)+T(bx+len+6,y+5,f(s,1)+' MPa'+(fail?'  exceeds strength':''),{s:12,c:fail?RD:INK,k:fail})});
  g+=T(bx,30+THM.length*50+18,'tick = strength (yield, or tensile strength for brittle materials)',{s:11,c:MU});
  return {svg:g,ro:[['Steel',f(200000*12e-6*v.dT,0)+' MPa'],['Concrete',f(30000*10e-6*v.dT,1)+' MPa']]}}},
{after:6,id:'bolt',title:'Bolt and sleeve',cap:'A 20 mm steel bolt through an aluminium sleeve (20 mm bore, 40 mm outside), snug at room temperature. Heating makes the aluminium want to grow more: the bolt is stretched and the sleeve squeezed by the same force.',h:[300,360],
 c:[{k:'dT',l:'Temperature rise',min:0,max:150,st:5,v:100,u:'°C'}],
 draw:({v,W,H,nar})=>{const As=Math.PI*100,Aa=Math.PI*(400-100),Es=200000,Ea=70000,Pf=(23e-6-12e-6)*v.dT/(1/(As*Es)+1/(Aa*Ea));let g='';
  const x0=nar?40:150,x1=W-(nar?40:150),cy=H/2;g+=R(x0+30,cy-50,x1-x0-60,100,AM,0.3,INK)+R(x0,cy-14,x1-x0,28,MU,0.5,INK);
  g+=R(x0-12,cy-34,14,68,MU,0.8,INK)+R(x1-2,cy-34,14,68,MU,0.8,INK);g+=T((x0+x1)/2,cy-62,'aluminium sleeve: compression',{a:'middle',c:AM,k:1})+T((x0+x1)/2,cy+5,'steel bolt: tension',{a:'middle',k:1});
  const s=Math.min(70,Pf/300);g+=A(x0+30,cy+70,x0+30+s,cy+70,RD,2.4)+A(x1-30,cy+70,x1-30-s,cy+70,RD,2.4)+T((x0+x1)/2,cy+76,`P = ${f(Pf/1000,2)} kN`,{a:'middle',c:RD,k:1});
  return {svg:g,ro:[['Bolt stress',f(Pf/As,1)+' MPa tension'],['Sleeve stress',f(Pf/Aa,1)+' MPa compression']]}}},
];

/* ---------- Shear force & bending moment ---------- */
const BM={L:8,a:3,P:30,w:4};BM.RB=(BM.P*BM.a+BM.w*BM.L*BM.L/2)/BM.L;BM.RA=BM.P+BM.w*BM.L-BM.RB;
const Vx=x=>BM.RA-BM.w*x-(x>BM.a?BM.P:0),Mx=x=>BM.RA*x-BM.w*x*x/2-(x>BM.a?BM.P*(x-BM.a):0);
const arc=(cx,cy,r,a1,a2,c=MU,w=1.5)=>{const n=Math.max(2,Math.ceil(Math.abs(a2-a1)/4)),p=[];for(let i=0;i<=n;i++){const a=(a1+(a2-a1)*i/n)*RAD;p.push([cx+r*Math.cos(a),cy-r*Math.sin(a)])}return PL(p,c,w)};
const bmBeam=(x0,x1,y,sup=['pin','roller'],c=INK)=>{let g=L(x0,y,x1,y,c,7);const su=(x,k)=>k==='pin'?`<path d="M${x},${y+4} l-11,18 h22z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`:k==='roller'?`<path d="M${x},${y+4} l-11,13 h22z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`+C(x-6,y+21,3.5,MU)+C(x+6,y+21,3.5,MU):'';if(sup[0])g+=su(x0,sup[0]);if(sup[1])g+=su(x1,sup[1]);return g};
const wall=(x,y)=>{let g=L(x,y-40,x,y+40,INK,3);for(let yy=y-40;yy<y+40;yy+=9)g+=L(x,yy,x-8,yy+8,MU,1);return g};
const SKC=[{n:'40 kN at 2 m from A',t:'ss',ld:[[2,40]],m:[0,60,40,20,0]},{n:'10 kN/m over the whole span',t:'ss',w:10,m:[0,60,80,60,0]},{n:'Two 20 kN loads at 2 m and 6 m',t:'ss',ld:[[2,20],[6,20]],m:[0,40,40,40,0]},{n:'Cantilever, 10 kN at the free tip',t:'ca',ld:[[8,10]],m:[-80,-60,-40,-20,0]}];
const skLay=(nar,W)=>{const x0=nar?60:150,x1=W-(nar?30:150);return {x0,x1,X:x=>x0+x/8*(x1-x0),b:{x:x0,y:nar?140:130,w:x1-x0,h:nar?250:200}}};
const skCase=v=>SKC[(v.k||0)%SKC.length],skKeys=['m0','m1','m2','m3','m4'];
const MATCH=[{n:'Point load at mid-span',a:0},{n:'Uniform load over the whole span',a:1},{n:'Two equal loads at the third points',a:2},{n:'Cantilever with a load at its tip',a:3}];
M.beam=[
{after:-1,id:'peak',gate:true,title:'Test your guess',cap:'An 8 m simply supported beam with a 40 kN load. Move the load: the moment diagram is always a triangle with its peak right under the load. The dashed curve traces that peak, Pa(L − a)/L, for every position: biggest when the load is at mid-span.',h:[330,480],
 c:[{k:'a',l:'Load position a',min:0.5,max:7.5,st:0.1,v:2,u:'m'}],
 draw:({v,W,nar})=>{const Lb=8,P=40,Mp=P*v.a*(Lb-v.a)/Lb,x0=nar?40:80,x1=W-(nar?40:80),X=x=>x0+x/Lb*(x1-x0);let g=bmBeam(x0,x1,70)+A(X(v.a),18,X(v.a),62,RD,3,11)+T(X(v.a)+8,30,P+' kN',{c:RD,k:1,s:13});
  const b={x:x0,y:nar?150:140,w:x1-x0,h:nar?250:170},env=[];for(let a=0;a<=8;a+=0.1)env.push([a,P*a*(Lb-a)/Lb]);
  const pl=plot(b,[0,8],[0,90],[{pts:env,c:MU,w:1.2,dash:1},{pts:[[0,0],[v.a,Mp],[8,0]],c:RD,w:2.6,fill:1,op:0.18}],{xt:[0,2,4,6,8],yt:[0,40,80],xl:'x (m)',yl:'M (kN·m)'});g+=pl.s+dot(pl.X(v.a),pl.Y(Mp),RD,6)+T(pl.X(v.a)+8,pl.Y(Mp)-8,f(Mp,1)+' kN·m',{s:12,k:1});
  return {svg:g,ro:[['Peak moment',f(Mp,1)+' kN·m at x = '+f(v.a,1)+' m'],['If the load were at mid-span','80 kN·m (PL/4)']],msg:'<b>Directly under the load.</b> Between point loads the shear is constant, so M is straight; it can only turn a corner where a load acts.'}}},
{after:0,id:'types',title:'Supports decide the reactions',cap:'The same 40 kN load on three common beams. A pin and roller each push back; a fixed end (cantilever) also resists rotation with a moment. On an overhang, a load beyond the support makes the far support pull down.',h:[260,320],
 c:[{k:'t',l:'Beam',opts:[['ss','Simply supported'],['ca','Cantilever'],['oh','Overhanging']],v:'ss'},{k:'a',l:'Load at',min:0.5,max:7.5,st:0.5,v:5,u:'m'}],
 draw:({v,W,nar})=>{const P=40,x0=nar?50:120,x1=W-(nar?30:120),X=x=>x0+x/8*(x1-x0),y=110;let g='',ro=[];
  if(v.t==='ss'){const RB=P*v.a/8,RA=P-RB;g+=bmBeam(x0,x1,y)+A(X(0),y+80,X(0),y+28,AM,3,11)+T(X(0)+8,y+72,f(RA,1)+' kN',{c:AM,k:1,s:13})+A(X(8),y+80,X(8),y+28,AM,3,11)+T(X(8)-8,y+72,f(RB,1)+' kN',{c:AM,k:1,s:13,a:'end'});ro=[['R_A, R_B',f(RA,1)+', '+f(RB,1)+' kN'],['Unknowns','3 (pin 2, roller 1)']]}
  else if(v.t==='ca'){const Mw=P*v.a;g+=wall(x0,y)+L(x0,y,x1,y,INK,7)+A(X(0)+18,y+80,X(0)+18,y+8,AM,3,11)+T(X(0)+26,y+72,f(P,0)+' kN',{c:AM,k:1,s:13})+arc(x0+8,y,30,100,260,AM,2.6)+T(x0-14,y-38,f(Mw,0)+' kN·m',{c:AM,k:1,s:13,a:'end'});ro=[['Wall force',P+' kN up'],['Wall moment',f(Mw,0)+' kN·m']]}
  else{const RB=P*v.a/6,RA=P-RB;g+=bmBeam(x0,X(6),y,['pin','roller'])+L(X(6),y,x1,y,INK,7);g+=A(X(0),RA>=0?y+80:y+28,X(0),RA>=0?y+28:y+80,RA>=0?AM:RD,3,11)+T(X(0)+8,y+72,f(Math.abs(RA),1)+' kN '+(RA>=0?'up':'down'),{c:RA>=0?AM:RD,k:1,s:13})+A(X(6),y+80,X(6),y+28,AM,3,11)+T(X(6)-8,y+72,f(RB,1)+' kN',{c:AM,k:1,s:13,a:'end'});ro=[['R_A',f(RA,1)+' kN'+(RA<0?' (holds the end down)':'')],['R_B',f(RB,1)+' kN']]}
  g+=A(X(v.a),y-60,X(v.a),y-8,RD,3,11)+T(X(v.a)+8,y-46,P+' kN',{c:RD,k:1,s:13});
  return {svg:g,ro}}},
{after:1,id:'cut',title:'Cut the beam anywhere',cap:'An 8 m beam with 4 kN/m and 30 kN at 3 m. Slide the cut: the left piece must be in equilibrium, so the shear V and moment M at the cut are whatever balances everything to its left.',h:[250,280],
 c:[{k:'x',l:'Cut at',min:0.2,max:7.8,st:0.1,v:4.5,u:'m'}],
 draw:({v,W,H,nar})=>{const x0=nar?30:80,x1=W-(nar?30:80),sx=(x1-x0)/BM.L,y=110;let g='';
  g+=`<rect x="${x0}" y="${y}" width="${v.x*sx}" height="12" style="fill:var(--amber);fill-opacity:.5;stroke:var(--ink);stroke-width:1.5"/>`+`<rect x="${x0+v.x*sx+16}" y="${y}" width="${(BM.L-v.x)*sx-16}" height="12" style="fill:var(--line);stroke:var(--mut);stroke-width:1" opacity=".5"/>`;
  for(let i=0;i<=16;i++){const xx=BM.L*i/16;if(xx<=v.x)g+=A(x0+xx*sx,y-30,x0+xx*sx,y-2,B,1.2,6)}g+=L(x0,y-30,x0+v.x*sx,y-30,B,1.2);
  if(BM.a<v.x)g+=A(x0+BM.a*sx,y-70,x0+BM.a*sx,y-2,RD,2.6)+T(x0+BM.a*sx+6,y-56,'30 kN',{c:RD,k:1});
  g+=S.sup(x0,y+12,'pin')+A(x0,y+90,x0,y+40,TL,2.4)+T(x0+8,y+86,'R_A '+f(BM.RA,1),{c:TL,k:1});
  const V=Vx(v.x),Mm=Mx(v.x),cx=x0+v.x*sx;g+=L(cx+8,y-20,cx+8,y+34,MU,1,D);
  g+=A(cx,y+6-Math.sign(V)*0,cx,y+6+Math.sign(V)*Math.min(60,Math.abs(V)*1.5+10),B,2.6)+T(cx+6,y+60,'V = '+f(V,1)+' kN',{c:B,k:1});
  g+=`<path d="M${cx-18},${y-22} A26,26 0 0 1 ${cx-18},${y+34}" style="fill:none;stroke:var(--red);stroke-width:2.4"/>`+T(cx+24,y-34,'M = '+f(Mm,1)+' kN·m',{c:RD,k:1});
  return {svg:g,ro:[['Shear at the cut',f(V,2)+' kN'],['Moment at the cut',f(Mm,2)+' kN·m'],['Check: R_A − loads on the left',f(BM.RA,2)+' − '+f(BM.w*v.x+(v.x>BM.a?BM.P:0),2)]]}}},
{after:3,id:'match',title:'Your turn: which moment diagram?',cap:'Read the loading, picture where the beam sags or hogs most, and pick its bending moment diagram. Then try the next one.',h:[330,400],
 c:[],act:{A:{l:'A'},B:{l:'B'},C:{l:'C'},D:{l:'D'},nx:{l:'Next loading',br:1,pri:1,f:v=>{v.k=(v.k||0)+1;v.on=[]}}},
 draw:({v,W,nar})=>{v.k=v.k||0;v.on=v.on||[];if(v.on.length>1)v.on=[v.on[v.on.length-1]];const cs=MATCH[v.k%MATCH.length],pick=v.on[0];let g='';const x0=nar?60:200,x1=W-(nar?60:200),X=x=>x0+x*(x1-x0),y=60;
  if(cs.a===3)g+=wall(x0,y)+L(x0,y,x1,y,INK,7)+A(X(1),y-50,X(1),y-8,RD,3,11);else{g+=bmBeam(x0,x1,y);if(cs.a===0)g+=A(X(0.5),y-50,X(0.5),y-8,RD,3,11);if(cs.a===1)for(let i=0;i<=10;i++)g+=A(X(i/10),y-30,X(i/10),y-6,RD,1.6,7);if(cs.a===2)g+=A(X(1/3),y-50,X(1/3),y-8,RD,3,11)+A(X(2/3),y-50,X(2/3),y-8,RD,3,11)}
  g+=T(W/2,y+50,cs.n,{a:'middle',k:1,s:14});
  const shapes=[t=>t<0.5?2*t:2-2*t,t=>4*t*(1-t),t=>t<1/3?3*t:t<2/3?1:3-3*t,t=>-(1-t)],labs=['A','B','C','D'],cw=nar?190:190,chh=70,gx=nar?[30,240,30,240]:[60,270,480,690],gy=nar?[150,150,270,270]:[160,160,160,160];
  shapes.forEach((fn,i)=>{const ox=gx[i],base=i===3?gy[i]+6:gy[i]+chh,pts=[];for(let t=0;t<=1.0001;t+=0.02)pts.push([ox+t*cw*0.8,base-fn(t)*chh]);const sel=pick===labs[i],c=sel?(i===cs.a?TL:RD):MU;
   g+=R(ox-12,gy[i]-14,cw*0.8+24,chh+38,sel?c:'none',sel?0.08:0,sel?c:'var(--line)',sel?2:1)+L(ox,base,ox+cw*0.8,base,INK,1)+P([[ox,base],...pts,[ox+cw*0.8,base]],RD,0.18,RD,2)+T(ox-4,gy[i]-2,labs[i],{k:1,s:14})});
  const msg=pick?(labs.indexOf(pick)===cs.a?'<b>Right.</b> '+['A single point load gives a triangle peaking under the load.','A uniform load gives a parabola (M changes as the square of x), peak wL²/8 at mid-span.','Two equal loads give a flat top between them: zero shear there, constant moment.','A cantilever hogs, with the largest moment at the wall and zero at the free tip.'][cs.a]:'<b>Not this one.</b> Think about where the shear is zero (M peaks there) and whether the beam sags or hogs.'):'';
  return {svg:g,ro:[['Loading',(v.k%MATCH.length+1)+' of '+MATCH.length]],msg,on:v.on}}},
{after:4,id:'sketch',drag:true,title:'Your turn: sketch the moment diagram first',cap:'Before any diagram appears, sketch it. Drag the five handles (or use the sliders) to where you think the bending moment is at x = 0, 2, 4, 6 and 8 m, then check. Use the rules above: zero at pins and free ends, straight between point loads, a parabola under a uniform load, a peak where the shear changes sign.',h:[400,480],
 c:skKeys.map((k,i)=>({k,l:'x = '+2*i+' m',min:-90,max:90,st:5,v:0,u:'kN·m'})),
 act:{chk:{l:'Check my sketch',pri:1,f:v=>{v.chk=1}},nx:{l:'Next beam',br:1,f:v=>{v.k=(v.k||0)+1;v.chk=0;skKeys.forEach(k=>v[k]=0)}}},
 drag:(v,p,ph)=>{if(ph==='end')return true;const o=skLay(p.nar,p.nar?460:900),Yv=py=>-90+(o.b.y+o.b.h-py)/o.b.h*180;
  if(ph==='start'){let best=-1,bd=40;skKeys.forEach((k,i)=>{const hx=o.X(2*i),hy=o.b.y+o.b.h-(v[k]+90)/180*o.b.h,d=Math.hypot(p.x-hx,p.y-hy);if(d<bd){bd=d;best=i}});if(best<0)return false;v._h=best}
  if(v._h==null)return false;v[skKeys[v._h]]=Math.max(-90,Math.min(90,Math.round(Yv(p.y)/5)*5));v.chk=0;return true},
 draw:({v,W,nar})=>{const cs=skCase(v),o=skLay(nar,W),y=62;let g='';
  if(cs.t==='ca')g+=wall(o.x0,y)+L(o.x0,y,o.x1,y,INK,7);else g+=bmBeam(o.x0,o.x1,y);
  (cs.ld||[]).forEach(([x,P])=>{g+=A(o.X(x),y-50,o.X(x),y-8,RD,3,11)+T(o.X(x)+8,y-38,P+' kN',{c:RD,k:1,s:13})});
  if(cs.w)for(let i=0;i<=10;i++)g+=A(o.X(i*0.8),y-30,o.X(i*0.8),y-6,RD,1.6,7);
  g+=T(W/2,y+46,cs.n+(cs.t==='ca'?' (wall at x = 0)':', span 8 m'),{a:'middle',k:1,s:14});
  const mine=skKeys.map((k,i)=>[2*i,v[k]]),tr=[];for(let i=0;i<=80;i++){const x=i/10;let M;if(cs.w)M=cs.w*x*(8-x)/2;else if(cs.t==='ca')M=-10*(8-x);else{const R=cs.ld.reduce((s,[a,P])=>s+P*(8-a)/8,0);M=R*x-cs.ld.reduce((s,[a,P])=>s+(x>a?P*(x-a):0),0)}tr.push([x,M])}
  const ser=[{pts:mine,c:AM,w:2.6}];if(v.chk)ser.unshift({pts:tr,c:RD,w:2.4,fill:1,op:0.15});
  const pl=plot(o.b,[0,8],[-90,90],ser,{xt:[0,2,4,6,8],yt:[-80,-40,0,40,80],xl:'x (m)',yl:'M (kN·m)'});g+=pl.s+L(pl.X(0),pl.Y(0),pl.X(8),pl.Y(0),MU,1);
  const err=skKeys.map((k,i)=>Math.abs(v[k]-cs.m[i]));skKeys.forEach((k,i)=>{const c=v.chk?(err[i]<=10?TL:RD):AM;g+=dot(pl.X(2*i),pl.Y(v[k]),c,7)});
  let msg='';if(v.chk){const bad=err.map((e,i)=>e>10?2*i:null).filter(x=>x!==null);
   msg=!bad.length?'<b>Spot on.</b> '+['A single load gives a triangle: straight lines that turn a corner under the load, peaking at R_A × a = 30 × 2 = 60 kN·m.','A uniform load gives a parabola: 60, 80, 60, symmetric, peaking at wL²/8 = 80 kN·m.','Between two equal loads the shear is zero, so the moment is flat at 20 × 2 = 40 kN·m.','A cantilever hogs: −PL = −80 kN·m at the wall, rising in a straight line to zero at the free tip.'][(v.k||0)%SKC.length]:`<b>Close, but check x = ${bad.join(', ')} m.</b> `+(bad.includes(0)&&cs.t==='ss'||bad.includes(8)?'A pin, a roller and a free end carry no moment. ':'')+'The red shading shows the real diagram. Compare its shape with yours, then try the next beam.'}
  return {svg:g,ro:[['Beam',((v.k||0)%SKC.length+1)+' of '+SKC.length],['Your values',skKeys.map(k=>v[k]).join(', ')+' kN·m']],msg}}},
{after:4,id:'area',title:'Moment = area under the shear diagram',cap:'Top: shear force. The shaded area up to x equals the bending moment at x (bottom). Where V crosses zero, M stops rising: that is the maximum.',h:[340,520],
 c:[{k:'x',l:'Position',min:0,max:8,st:0.1,v:3,u:'m'}],
 draw:({v,W,H,nar})=>{const [b1,b2]=nar?stack(true,W,H):[{x:70,y:20,w:W-110,h:(H-80)/2},{x:70,y:20+(H-80)/2+40,w:W-110,h:(H-80)/2}];
  const pv=[],pm=[],pa=[];for(let i=0;i<=160;i++){const x=BM.L*i/160;pv.push([x,Vx(x)]);pm.push([x,Mx(x)]);if(x<=v.x)pa.push([x,Vx(x)])}
  const p1=plot(b1,[0,8],[-40,40],[{pts:pa.length?pa:[[0,0]],c:B,w:0.1,fill:1,op:0.3},{pts:pv,c:B,w:2.4}],{xt:[0,2,4,6,8],yt:[-40,0,40],yl:'V (kN)'});
  const p2=plot(b2,[0,8],[0,90],[{pts:pm,c:RD,w:2.4}],{xt:[0,2,4,6,8],yt:[0,45,90],xl:'x (m)',yl:'M (kN·m)'});
  return {svg:p1.s+p2.s+L(p1.X(v.x),p1.Y(40),p1.X(v.x),p1.Y(-40),MU,1,D)+dot(p2.X(v.x),p2.Y(Mx(v.x))),ro:[['Area under V from 0 to x',f(Mx(v.x),2)+' kN·m'],['M(x)',f(Mx(v.x),2)+' kN·m'],['V(x)',f(Vx(v.x),2)+' kN']]}}},
{after:6,id:'canti',title:'A cantilever hogs',cap:'A 4 m cantilever with a tip load and a uniform load. Shear builds up toward the wall; the moment is negative (hogging, top in tension) and largest at the wall, where the fixed support must resist it.',h:[360,560],
 c:[{k:'P',l:'Tip load',min:0,max:20,st:1,v:10,u:'kN'},{k:'w',l:'Uniform load',min:0,max:5,st:0.5,v:2,u:'kN/m'}],
 draw:({v,W,nar})=>{const Lc=4,Vx2=x=>v.P+v.w*(Lc-x),Mx2=x=>-(v.P*(Lc-x)+v.w*(Lc-x)**2/2),x0=nar?50:90,x1=W-(nar?30:90),X=x=>x0+x/Lc*(x1-x0),y=60;let g=wall(x0,y)+L(x0,y,x1,y,INK,7);
  if(v.P)g+=A(x1,y-50,x1,y-8,RD,3,11)+T(x1-6,y-38,v.P+' kN',{c:RD,k:1,s:12,a:'end'});if(v.w)for(let i=0;i<=8;i++)g+=A(X(i/2),y-26,X(i/2),y-6,RD,1.4,7);
  const st=stack(nar,W,nar?560:360).map(b=>({...b,y:b.y+(nar?90:100),h:b.h-(nar?50:80)})),vp=[],mp=[];for(let x=0;x<=Lc+1e-9;x+=0.05){vp.push([x,Vx2(x)]);mp.push([x,Mx2(x)])}
  const p1=plot(st[0],[0,4],[0,Math.max(10,Vx2(0))*1.1],[{pts:vp,c:B,w:2.4,fill:1}],{xt:[0,2,4],yt:[0,Math.round(Vx2(0))],xl:'x (m)',yl:'V (kN)'}),mn=Math.min(-10,Mx2(0))*1.1,p2=plot(st[1],[0,4],[mn,0],[{pts:mp,c:RD,w:2.4,fill:1}],{xt:[0,2,4],yt:[Math.round(Mx2(0)),0],xl:'x (m)',yl:'M (kN·m)'});
  g+=p1.s+p2.s+T(p2.X(0.1),p2.Y(Mx2(0))-8,f(Mx2(0),1)+' at the wall',{s:12,k:1,c:RD});
  return {svg:g,ro:[['Wall shear',f(Vx2(0),1)+' kN'],['Wall moment (hogging)',f(-Mx2(0),1)+' kN·m'],['Check','PL + wL²/2 = '+f(v.P*4+v.w*8,1)]]}}},
{after:7,id:'defl',title:'Span matters cubed',cap:'Mid-span sag of a steel I-beam (EI = 16,200 kN·m²) carrying 40 kN in total. Double the span and a central point load sags 8× as much (PL³/48EI). Spread the same total load uniformly and it sags 5/8 as much.',h:[320,460],
 c:[{k:'L',l:'Span',min:2,max:12,st:0.5,v:6,u:'m'},{k:'ty',l:'Load',opts:[['p','40 kN at centre'],['u','40 kN spread evenly']],v:'p'}],
 draw:({v,W,nar})=>{const EI=16200,Wt=40,d=v.ty==='p'?Wt*v.L**3/(48*EI):5*Wt*v.L**3/(384*EI),x0=nar?40:80,xm=nar?W-40:520,x1=x0+(xm-x0)*v.L/12,y=60,sag=Math.min(150,d*1000*1.6);let g=bmBeam(x0,x1,y,['pin','roller'],'var(--line)');
  const pts=[];for(let t=0;t<=1.0001;t+=0.02){const s=v.ty==='p'?(t<=0.5?(3*t-4*t**3):(3*(1-t)-4*(1-t)**3)):(16/5)*(t-2*t**3+t**4);pts.push([x0+t*(x1-x0),y+sag*s])}g+=PL(pts,B,6);
  if(v.ty==='p')g+=A((x0+x1)/2,y+sag-56,(x0+x1)/2,y+sag-8,RD,3,11);else for(let i=0;i<=8;i++){const t=i/8,s=(16/5)*(t-2*t**3+t**4);g+=A(x0+t*(x1-x0),y+sag*s-26,x0+t*(x1-x0),y+sag*s-6,RD,1.4,7)}
  g+=T((x0+x1)/2+10,y+sag+20,f(d*1000,1)+' mm',{k:1,s:13,c:B});
  const b=nar?{x:60,y:230,w:370,h:200}:{x:590,y:30,w:280,h:240},cv=[];for(let L2=2;L2<=12.001;L2+=0.25)cv.push([L2,(v.ty==='p'?Wt*L2**3/(48*EI):5*Wt*L2**3/(384*EI))*1000]);const pl=plot(b,[0,12],[0,100],[{pts:cv,c:B,w:2.4}],{xt:[0,4,8,12],yt:[0,50,100],xl:'span (m)',yl:'sag (mm)'});g+=pl.s+dot(pl.X(v.L),pl.Y(d*1000),B,6);
  return {svg:g,ro:[['Mid-span sag',f(d*1000,1)+' mm'],['Span / sag',d>0?f(v.L/d,0):'—'],['Compared with a 6 m span',f((v.L/6)**3,2)+'×']]}}}];

/* ---------- Shear stress ---------- */
const SEC={rect:[[0,150,0,300]],I:[[0,150,280,300],[70,80,20,280],[0,150,0,20]]};
const secQ=(k,yc)=>{let A=0,Q=0,I=0,Ab=0,Qn=0;const H=300,yb=150;SEC[k].forEach(([x0,x1,y0,y1])=>{const b=x1-x0;I+=b*(y1-y0)**3/12+b*(y1-y0)*((y0+y1)/2-yb)**2;const lo=Math.max(y0,yc),hi=y1;if(hi>lo){Q+=b*(hi-lo)*((hi+lo)/2-yb)}});
  let w=0;SEC[k].forEach(([x0,x1,y0,y1])=>{if(yc>=y0&&yc<=y1)w=Math.max(w,x1-x0)});return{Q,I,b:w}};
const TQS=[[60,150,300],[20,100,200],[90,200,400],[12,50,150]];
const webP=(B,tw,H=300,tf=20)=>{const I=B*H**3/12-(B-tw)*(H-2*tf)**3/12,h2=H/2,Qy=y=>{const a=Math.abs(y);if(a>=h2)return 0;if(a>=h2-tf)return B*(h2-a)*(h2+a)/2;return B*tf*(h2-tf/2)+tw*((h2-tf)**2-a*a)/2},bw=y=>Math.abs(y)>h2-tf?B:tw;return {I,tau:(V,y)=>V*1000*Qy(y)/(I*bw(y)),bw,H,tf}};
M.shear=[
{after:-1,id:'cards',gate:true,title:'Test your guess',cap:'A beam made of a stack of layers, bent by a load in the middle (curvature exaggerated). Loose, each layer bends on its own and their ends fan out in a sawtooth: they slide. Glued, the end stays one straight line. The glue works hardest at the middle interface.',h:[330,440],
 c:[{k:'n',l:'Layers',min:2,max:8,st:1,v:6},{k:'g',l:'Layers are',opts:[[0,'Loose'],[1,'Glued']],v:0}],
 draw:({v,W,nar})=>{const x0=nar?40:60,Lp=nar?380:500,Hp=nar?90:110,y0=nar?70:80,sag=34,t=Hp/v.n,th=4*sag/Lp;let g='';const Y=(x,y)=>y0+y+sag*(1-(2*(x-x0)/Lp-1)**2);
  for(let k=0;k<v.n;k++){const yt=k*t,pts=[],pb=[];for(let x=x0;x<=x0+Lp+0.1;x+=Lp/40){pts.push([x,Y(x,yt)]);pb.push([x,Y(x,yt+t)])}g+=P([...pts,...pb.reverse()],k%2?B:TL,0.28,INK,1)}
  [x0,x0+Lp].forEach((xe,si)=>{const s=si?1:-1;if(v.g)g+=L(xe-s*(Hp/2)*th,Y(xe,0),xe+s*(Hp/2)*th,Y(xe,Hp),RD,2.6);else for(let k=0;k<v.n;k++){const yc=k*t+t/2,dx=s*(t/2)*th*v.n;g+=L(xe-dx,Y(xe,k*t),xe+dx,Y(xe,k*t+t),RD,2.6)}});
  g+=A(x0+Lp/2,y0-46,x0+Lp/2,y0-6,INK,3,11);
  const bx=nar?60:620,by=nar?260:60,bw=nar?300:220;g+=T(bx,by-12,'Slip the glue must stop',{k:1,s:13});for(let k=1;k<v.n;k++){const yy=k/v.n,q=yy*(1-yy)*4,hh=nar?Math.min(26,170/v.n):Math.min(26,200/v.n);g+=R(bx,by+(k-1)*(hh+4),bw*q,hh,v.g?TL:RD,0.55,v.g?TL:RD,1)+T(bx+bw*q+6,by+(k-1)*(hh+4)+hh*0.7,'interface '+k,{s:11,c:MU})}
  return {svg:g,ro:[['Largest slip',v.n%2===0?'middle interface (neutral axis)':'the two middle interfaces'],['At top and bottom faces','zero']],msg:'<b>Shear peaks at the neutral axis</b> and is zero at the top and bottom faces, where there is nothing beyond to slide against.'}}},
{after:0,id:'slices',title:'Why layers want to slide',cap:'Two faces of a short piece of beam. The bending moment is a little larger on the right face, so the bending stresses are larger there. Take the part above a cut (shaded): the push on its right end beats the push on its left, and only a horizontal shear along the cut can hold it.',h:[330,440],
 c:[{k:'y',l:'Cut height above the axis',min:-140,max:140,st:5,v:40,u:'mm'}],
 draw:({v,W,nar})=>{const H=300,s=nar?0.85:0.95,xl=nar?120:220,xr=nar?300:460,y0=nar?190:200,Y=y=>y0-y*s,k1=0.32,k2=0.45;let g='';
  g+=R(xl,Y(150),xr-xl,H*s,MU,0.12,MU,1.2)+L(xl-30,Y(0),xr+30,Y(0),MU,1,D)+R(xl,Y(150),xr-xl,(150-v.y)*s,AM,0.3,AM,1.2);
  for(let y=-150;y<=150;y+=25){const a1=-y*k1,a2=-y*k2;g+=(y>0?A(xl-y*k1,Y(y),xl,Y(y),RD,1.6,7)+A(xr+y*k2,Y(y),xr,Y(y),RD,1.6,7):y<0?A(xl,Y(y),xl+y*k1,Y(y),B,1.6,7)+A(xr,Y(y),xr-y*k2,Y(y),B,1.6,7):'')}
  const F=yc=>{const top=150;return (top*top-Math.max(yc,-150)**2)};const F1=F(v.y)*k1,F2=F(v.y)*k2,net=F2-F1;
  g+=L(xl,Y(v.y),xr,Y(v.y),AM,3)+A((xl+xr)/2-Math.max(8,70*(150*150-v.y*v.y)/22500),Y(v.y)+12,(xl+xr)/2+Math.max(8,70*(150*150-v.y*v.y)/22500),Y(v.y)+12,TL,3,11)+T((xl+xr)/2,Y(v.y)+32,'shear on the cut',{a:'middle',c:TL,s:12,k:1});
  g+=T(xl,Y(150)-12,'M',{a:'middle',k:1})+T(xr,Y(150)-12,'M + dM',{a:'middle',k:1});
  const Q=75*(150*150-v.y*v.y);if(!nar)g+=T(560,90,'Unbalanced push ∝ Q',{s:15,k:1})+T(560,116,'Q = area above × its lever arm',{s:14,c:MU})+T(560,142,'here Q = '+f(Q*2/1000,0)+' × 10³ mm³',{s:14})+T(560,180,'Q is largest when the cut',{s:14,c:MU})+T(560,202,'is at the neutral axis.',{s:14,c:MU});
  return {svg:g,ro:[['Q above the cut (150 mm wide)',f(Q*2/1000,0)+' × 10³ mm³'],['Relative shear',f((150*150-v.y*v.y)/(150*150)*100,0)+'% of the peak']]}}},
{after:1,id:'elem',title:'Shear never comes alone',cap:'A tiny square of material. Horizontal shear on its top and bottom faces alone forms a couple that would spin it. Equilibrium needs an equal shear on the vertical faces, turning the other way: τ on a horizontal plane = τ on the vertical plane.',h:[300,360],
 c:[{k:'s',l:'Shear on',opts:[[0,'Horizontal faces only'],[1,'All four faces']],v:0}],
 draw:({v,W,nar})=>{const cx=nar?W/2:300,cy=160,a=70,rot=v.s?0:-12;let g='';let body=R(cx-a,cy-a,2*a,2*a,B,0.15,B,1.6);
  body+=A(cx-40,cy-a-12,cx+40,cy-a-12,RD,3,11)+A(cx+40,cy+a+12,cx-40,cy+a+12,RD,3,11)+T(cx,cy-a-22,'τ',{a:'middle',c:RD,k:1})+T(cx,cy+a+34,'τ',{a:'middle',c:RD,k:1});
  if(v.s)body+=A(cx+a+12,cy+40,cx+a+12,cy-40,TL,3,11)+A(cx-a-12,cy-40,cx-a-12,cy+40,TL,3,11)+T(cx+a+22,cy+5,'τ',{c:TL,k:1})+T(cx-a-22,cy+5,'τ',{c:TL,k:1,a:'end'});
  g+=`<g transform="rotate(${rot} ${cx} ${cy})">${body}</g>`;if(!v.s)g+=arc(cx,cy,a+40,140,40,RD,2)+T(cx,cy-a-64,'unbalanced couple: it spins',{a:'middle',c:RD,s:13,k:1});
  if(!nar)g+=T(560,110,v.s?'Two couples cancel:':'Top and bottom shears',{s:15,k:1})+T(560,136,v.s?'(τ·dx)·dy = (τ·dy)·dx':'form a couple τ·dx·dy',{s:14})+T(560,162,v.s?'so the shear on the vertical':'that nothing balances.',{s:14,c:MU})+T(560,184,v.s?'faces equals that on the':'',{s:14,c:MU})+T(560,206,v.s?'horizontal faces.':'',{s:14,c:MU});
  return {svg:g,ro:[['Moment about the centre',v.s?'0: equilibrium':'τ dx dy: it rotates']]}}},
{after:2,id:'q',title:'Q: the area beyond the cut',cap:'Shaded: the area above the cut. Q is that area times the distance of its centroid from the neutral axis. τ = VQ/Ib follows the same pattern, except where the width b jumps at the web of an I-beam.',h:[330,560],
 c:[{k:'s',l:'Section',opts:[['rect','Rectangle'],['I','I-beam']],v:'rect'},{k:'y',l:'Cut height',min:0,max:300,st:2,v:200,u:'mm'}],
 draw:({v,W,H,nar})=>{const V=60000;let g='';const sc=0.9,ox=nar?W/2-70:90,oy=nar?300:H-30,Y=y=>oy-y*sc;
  SEC[v.s].forEach(([x0,x1,y0,y1])=>{g+=R(ox+x0*sc,Y(y1),(x1-x0)*sc,(y1-y0)*sc,MU,0.15,INK);const lo=Math.max(y0,v.y);if(y1>lo)g+=R(ox+x0*sc,Y(y1),(x1-x0)*sc,(y1-lo)*sc,B,0.45,B,1)});
  g+=L(ox-20,Y(v.y),ox+150*sc+20,Y(v.y),RD,2)+T(ox+150*sc+24,Y(v.y)+4,'cut',{c:RD})+L(ox-14,Y(150),ox+150*sc+14,Y(150),TL,1.5,D);
  const b=nar?{x:60,y:20,w:W-100,h:230}:{x:420,y:20,w:430,h:H-60};const pts=[];for(let i=0;i<=150;i++){const yc=300*i/150,q=secQ(v.s,yc);pts.push([q.b?V*q.Q/(q.I*q.b):0,yc])}
  const tm=Math.max(...pts.map(p=>p[0]))*1.1;const pl=plot(b,[0,tm],[0,300],[{pts,c:B,w:2.4,fill:1,op:0.12}],{yt:[0,150,300],xl:'τ (MPa)',yl:'height (mm)',xt:[0,+(tm/2).toFixed(1),+tm.toFixed(1)]});
  const q=secQ(v.s,v.y),tau=q.b?V*q.Q/(q.I*q.b):0;g+=pl.s+dot(pl.X(tau),pl.Y(v.y));
  return {svg:g,ro:[['Q above the cut',f(q.Q/1e3,0)+' × 10³ mm³'],['Width b at the cut',f(q.b,0)+' mm'],['τ at the cut (V = 60 kN)',f(tau,2)+' MPa']]}}},
{after:3,id:'tmax',title:'Your turn: the peak shear stress',cap:'A rectangular beam carrying a shear force V. The peak is at the neutral axis, 1.5 times the average V/A. Set your answer and check.',h:[260,300],
 c:[{k:'ans',l:'Your τ_max',min:0,max:5,st:0.05,v:1,u:'MPa'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New beam',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [V,b,h]=TQS[(v.k||0)%TQS.length],avg=V*1000/(b*h),tm=1.5*avg,s=0.42,x0=nar?40:80,y0=30;let g=R(x0,y0,b*s,h*s,B,0.2,B,1.4)+L(x0-10,y0+h*s/2,x0+b*s+10,y0+h*s/2,MU,1,D)+T(x0+b*s/2,y0+h*s+18,b+' mm',{a:'middle',s:12})+T(x0+b*s+8,y0+h*s/2+4,h+' mm',{s:12});
  const tx=nar?200:320;g+=T(tx,70,'V = '+V+' kN',{s:16,k:1})+T(tx,100,'Find τ_max.',{s:15,c:MU});
  let msg='';if(v.chk){const ok=Math.abs(v.ans-tm)<=Math.max(0.05,0.04*tm);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`Average V/A = ${V}000 / (${b} × ${h}) = ${f(avg,2)} MPa; peak = 1.5 × ${f(avg,2)} = ${f(tm,2)} MPa.${!ok&&Math.abs(v.ans-avg)<0.06?' You found the average: the parabola peaks 50% higher.':''}`}
  return {svg:g,ro:[['Your answer',f(v.ans,2)+' MPa']],msg}}},
{after:4,id:'web',title:'How much of the shear does the web carry?',cap:'An I-section 300 mm deep with 20 mm flanges. Shear stress (right) jumps where the width narrows from flange to web. Add up τ × width over each part: the thin web carries almost all of V, which is why the quick check τ ≈ V / (web area) works.',h:[330,520],
 c:[{k:'B',l:'Flange width',min:80,max:300,st:10,v:150,u:'mm'},{k:'tw',l:'Web thickness',min:6,max:30,st:1,v:10,u:'mm'}],
 draw:({v,W,nar})=>{const V=60,p=webP(v.B,v.tw),s=nar?0.7:0.85,x0=nar?40:70,y0=nar?230:260,Y=y=>y0-(y+150)*s;let g='';
  g+=R(x0,Y(150),v.B*s,20*s,AM,0.4,AM,1.2)+R(x0,Y(-130),v.B*s,20*s,AM,0.4,AM,1.2)+R(x0+(v.B-v.tw)/2*s,Y(130),v.tw*s,260*s,TL,0.5,TL,1.2);
  const pts=[];let Fw=0,Ff=0;for(let y=-150;y<=150;y+=1){const tt=p.tau(V,y);pts.push([y,tt]);const dF=tt*p.bw(y)*1;if(Math.abs(y)>130)Ff+=dF;else Fw+=dF}const tot=Fw+Ff;
  const px=nar?240:330,mx=Math.max(...pts.map(q=>q[1])),k=(nar?180:240)/mx;g+=L(px,Y(150),px,Y(-150),INK,1.2)+P([[px,Y(-150)],...pts.map(([y,tt])=>[px+tt*k,Y(y)]),[px,Y(150)]],TL,0.25,TL,1.6)+T(px+mx*k+6,Y(0)+4,f(mx,1)+' MPa',{s:12,k:1})+T(px+6,Y(150)-6,'τ across the depth',{s:12,c:MU});
  if(!nar)g+=T(650,90,'Web carries',{s:15})+T(650,124,f(Fw/tot*100,1)+'%',{s:28,k:1,c:TL})+T(650,154,'of V = 60 kN',{s:14,c:MU})+T(650,196,'Quick check V / (t_w d):',{s:14})+T(650,220,f(V*1000/(v.tw*300),1)+' MPa vs. exact '+f(mx,1),{s:14});
  return {svg:g,ro:[['Web share of V',f(Fw/tot*100,1)+'%'],['Peak τ',f(mx,1)+' MPa'],['V / (t_w d)',f(V*1000/(v.tw*300),1)+' MPa']]}}},
{after:5,id:'nails',title:'Nail spacing from shear flow',cap:'Two 100 × 100 mm timbers nailed into a 100 × 200 mm beam. Shear flow q = VQ/I is the force per millimetre the nails must carry along the joint; spacing = nail capacity / q.',h:[260,300],
 c:[{k:'V',l:'Shear force',min:1,max:20,st:0.5,v:4,u:'kN'},{k:'Fn',l:'Per nail',min:0.5,max:2,st:0.1,v:1.2,u:'kN'}],
 draw:({v,W,H,nar})=>{const I=100*200**3/12,Q=100*100*50,q=v.V*1000*Q/I,sp=v.Fn*1000/q;let g='';const x0=30,x1=W-30,y0=H/2-50,hh=100;
  g+=R(x0,y0,x1-x0,hh/2,AM,0.3,INK)+R(x0,y0+hh/2,x1-x0,hh/2,AM,0.2,INK);const px=(x1-x0)/1500;
  for(let x=sp/2;x<1500;x+=sp){g+=L(x0+x*px,y0+6,x0+x*px,y0+hh-6,INK,2)+C(x0+x*px,y0+6,3,INK,'var(--ink)')}
  g+=T(x0,y0+hh+24,'1.5 m of beam',{});return {svg:g,ro:[['Shear flow q',f(q,1)+' N/mm'],['Nail spacing',f(sp,1)+' mm'],['Nails per metre',f(1000/sp,1)]]}}},
{after:6,id:'gov',title:'When does shear decide the size?',cap:'A rectangular timber beam with a central load. The ratio of peak shear stress to peak bending stress is h / 2L: big for short, deep beams. Timber is about ten times weaker in shear than in bending, so shear governs below about L/h = 5.',h:[320,440],
 c:[{k:'r',l:'Span / depth L/h',min:1,max:20,st:0.5,v:8}],
 draw:({v,W,nar})=>{const b=nar?{x:60,y:30,w:370,h:300}:{x:80,y:30,w:520,h:270},pts=[];for(let r=1;r<=20.001;r+=0.25)pts.push([r,1/(2*r)]);
  const pl=plot(b,[0,20],[0,0.5],[{pts,c:B,w:2.6}],{xt:[0,5,10,15,20],yt:[0,0.1,0.2,0.3,0.4,0.5],xl:'L / h',yl:'τ_max / σ_max'});let g=R(pl.X(0),pl.Y(0.5),pl.X(5)-pl.X(0),pl.Y(0)-pl.Y(0.5),RD,0.08,'none',0)+pl.s+L(pl.X(0),pl.Y(0.1),pl.X(20),pl.Y(0.1),RD,1.4,D)+T(pl.X(19.8),pl.Y(0.1)-6,'timber: shear strength ≈ 0.1 × bending strength',{a:'end',s:12,c:RD})+T(pl.X(0.4),pl.Y(0.46),'shear governs',{s:12,c:RD,k:1});
  const rt=1/(2*v.r);g+=dot(pl.X(v.r),pl.Y(rt),rt>0.1?RD:B,6);if(!nar)g+=T(640,90,'τ_max = 3P / (4bh)',{s:14})+T(640,114,'σ_max = 3PL / (2bh²)',{s:14})+T(640,140,'ratio = h / (2L)',{s:15,k:1})+T(640,180,v.r<5?'Short and deep: check shear first.':'Long beam: bending governs.',{s:14,c:v.r<5?RD:B,k:1});
  return {svg:g,ro:[['τ_max / σ_max',f(rt,3)],['Governs',rt>0.1?'shear':'bending']]}}}];

/* ---------- Torsion ---------- */
const SSH=[[15,1450,40],[5,960,35],[50,3000,45],[2,300,30]];
M.torsion=[
{after:-1,id:'dbl',gate:true,title:'Test your guess',cap:'The same torque on shafts of different diameter (drawn to scale). The peak stress is 16T/(πd³): it falls with the cube of the diameter. Double the diameter and it drops to one eighth.',h:[320,520],
 c:[{k:'r',l:'Diameter (× the original)',min:0.5,max:2,st:0.05,v:1}],
 draw:({v,W,nar})=>{const t=1/v.r**3;let g='';const cx=nar?110:160,cy=150,R0=40;g+=C(cx,cy,R0,MU,'none',1.4).replace('stroke-width:1.4','stroke-width:1.4;stroke-dasharray:5 4')+C(cx,cy,R0*v.r,B,'var(--blue)',1.6).replace('fill:var(--blue)','fill:var(--blue);fill-opacity:.2')+T(cx,cy+R0*2+28,'dashed: original',{a:'middle',s:12,c:MU});
  const b=nar?{x:60,y:290,w:370,h:200}:{x:340,y:30,w:520,h:260},pts=[];for(let r=0.5;r<=2.001;r+=0.02)pts.push([r,1/r**3]);const pl=plot(b,[0.5,2],[0,8],[{pts,c:RD,w:2.6}],{xt:[0.5,1,1.5,2],yt:[0,2,4,6,8],xl:'d / d₀',yl:'τ / τ₀'});g+=pl.s+dot(pl.X(v.r),pl.Y(t),RD,6)+T(pl.X(v.r)+(v.r>1.6?-8:8),pl.Y(t)-10,f(t,3)+'×',{k:1,s:13,a:v.r>1.6?'end':'start'});
  return {svg:g,ro:[['Peak stress','× '+f(t,3)],['Polar moment J','× '+f(v.r**4,2)]],msg:v.r>=1.99?'<b>One eighth.</b> τ = Tr/J: r doubles but J = πd⁴/32 grows 16×, so τ falls 16/2 = 8 times.':''}}},
{after:0,id:'plane',title:'Why circles are special',cap:'End view of a twisted bar. A circular section stays flat and turns like a rigid disc: radii stay straight. A square one warps: its corners move in and out of the page (colours), the simple formulas no longer hold, and the corners carry no shear stress at all.',h:[300,360],
 c:[{k:'sh',l:'Section',opts:[['c','Circle'],['s','Square']],v:'c'},{k:'tw',l:'Twist',min:0,max:30,st:1,v:15,u:'°'}],
 draw:({v,W,nar})=>{const cx=nar?W/2:220,cy=160,R0=110,rot=-v.tw*RAD;let g='';
  if(v.sh==='c'){g+=C(cx,cy,R0,MU,'none',1.2).replace('stroke-width:1.2','stroke-width:1.2;stroke-dasharray:4 4')+C(cx,cy,R0,B,'var(--blue)',2).replace('fill:var(--blue)','fill:var(--blue);fill-opacity:.15');for(let k=0;k<8;k++){const a=k*Math.PI/4;g+=L(cx,cy,cx+R0*Math.cos(a),cy-R0*Math.sin(a),MU,1,D)+L(cx,cy,cx+R0*Math.cos(a+rot),cy-R0*Math.sin(a+rot),B,2.2)}}
  else{const h=R0*0.8,s2=v.tw/30;[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([sx,sy],q)=>{const c=(q%2?RD:B);g+=P([[cx,cy],[cx+sx*h,cy],[cx+sx*h,cy-sy*h],[cx,cy-sy*h]],c,0.12+0.4*s2,'none',0)});g+=R(cx-h,cy-h,2*h,2*h,'none',0,INK,2);for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=h/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));const pts=[];for(let t=0;t<=1.001;t+=0.1)pts.push([cx+rr*t*Math.cos(a+rot*t*(1-0.4*Math.abs(Math.sin(2*a)))),cy-rr*t*Math.sin(a+rot*t*(1-0.4*Math.abs(Math.sin(2*a))))]);g+=PL(pts,INK,1.6)}
   [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([sx,sy])=>g+=C(cx+sx*h,cy-sy*h,5,TL,TL));g+=T(cx,cy+h+26,'blue: bulges out, red: sinks in; teal corners: τ = 0',{a:'middle',s:12})}
  if(!nar)g+=T(520,90,v.sh==='c'?'Plane sections stay plane.':'Sections warp.',{s:16,k:1,c:v.sh==='c'?TL:RD})+T(520,118,v.sh==='c'?'Each radius stays straight and turns':'Radial lines curve; the face is no',{s:14,c:MU})+T(520,140,v.sh==='c'?'by the same angle: strain ∝ r.':'longer flat. τ = Tr/J does not apply.',{s:14,c:MU});
  return {svg:g,ro:[['τ = Tr/J valid?',v.sh==='c'?'yes':'no (needs warping theory)']]}}},
{after:2,id:'profile',title:'Stress grows with radius',cap:'Shear stress across the diameter for the same 5 kN·m torque on an 80 mm shaft. Hollowing it out removes the barely stressed core; the outer fibres work a little harder to make up for it.',h:[300,520],
 c:[{k:'k',l:'Inner/outer diameter',min:0,max:0.9,st:0.05,v:0}],
 draw:({v,W,H,nar})=>{const T0=5e6,ro=40,ri=v.k*ro,J=Math.PI/2*(ro**4-ri**4),tm=T0*ro/J;let g='';const cx=nar?W/2:170,cy=nar?120:H/2,sc=1.6;
  g+=C(cx,cy,ro*sc,INK,'var(--line)',2);if(ri>0)g+=C(cx,cy,ri*sc,INK,'var(--bg)',1.5);
  for(let rr=Math.max(ri,4);rr<=ro;rr+=6){for(let a=0;a<360;a+=30){const x=cx+rr*sc*Math.cos(a*RAD),y=cy+rr*sc*Math.sin(a*RAD),l=rr/ro*14;g+=A(x,y,x-l*Math.sin(a*RAD),y+l*Math.cos(a*RAD),B,1.2,5)}}
  const b=nar?{x:60,y:270,w:W-100,h:220}:{x:380,y:30,w:470,h:H-70};const pts=[];for(let i=-50;i<=50;i++){const r=ro*i/50;pts.push([r,Math.abs(r)>=ri?T0*Math.abs(r)/J*Math.sign(r):0])}
  const pl=plot(b,[-40,40],[-130,130],[{pts,c:B,w:2.4,fill:1,op:0.12}],{xt:[-40,0,40],yt:[-100,0,100],xl:'r (mm)',yl:'τ (MPa)'});
  const tsol=16*T0/(Math.PI*80**3),w=(1-v.k*v.k);
  return {svg:g+pl.s,ro:[['τmax',f(tm,1)+' MPa'],['Solid shaft τmax',f(tsol,1)+' MPa'],['Material used',f(100*w,0)+'% of solid'],['Strength (T at the same τ)',f(100*(1-v.k**4),0)+'% of solid']]}}},
{after:5,id:'hollow',title:'Equal strength, less weight',cap:'For the same torque and maximum stress, a hollow shaft needs a slightly larger outer diameter but far less material. The curve shows the weight relative to a solid shaft.',h:[300,340],
 c:[{k:'k',l:'Inner/outer diameter',min:0,max:0.9,st:0.05,v:0.6}],
 draw:({v,W,H,nar})=>{const wr=k=>(1/(1-k**4))**(2/3)*(1-k*k),dr=k=>(1/(1-k**4))**(1/3);const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70},pts=[];for(let i=0;i<=90;i++){const k=0.9*i/90;pts.push([k,wr(k)*100])}
  const pl=plot(b,[0,0.9],[0,100],[{pts,c:TL,w:2.6,fill:1,op:0.1}],{xt:[0,0.3,0.6,0.9],yt:[0,50,100],xl:'dᵢ / dₒ',yl:'weight (% of solid)'});
  return {svg:pl.s+dot(pl.X(v.k),pl.Y(wr(v.k)*100),TL),ro:[['Outer diameter vs solid',f(dr(v.k),3)+' ×'],['Weight vs solid',f(wr(v.k)*100,1)+'%'],['Saving',f(100-wr(v.k)*100,1)+'%']]}}},
{after:6,id:'pw',title:'Slow shafts must be thick',cap:'Power is torque times speed: P = Tω. For the same power, a slow shaft carries much more torque, so it needs a bigger diameter for the same allowable stress (40 MPa here). Ships\' propeller shafts are huge for this reason.',h:[320,520],
 c:[{k:'P',l:'Power',min:1,max:200,st:1,v:30,u:'kW'},{k:'N',l:'Speed',min:50,max:3000,st:50,v:1500,u:'rpm'}],
 draw:({v,W,nar})=>{const ta=40,w=2*Math.PI*v.N/60,Tq=v.P*1000/w,d=Math.cbrt(16*Tq*1000/(Math.PI*ta));let g='';const cx=nar?100:140,cy=130;g+=C(cx,cy,Math.min(110,d*0.9),B,'var(--blue)',2).replace('fill:var(--blue)','fill:var(--blue);fill-opacity:.2')+T(cx,cy+Math.min(110,d*0.9)+22,'d = '+f(d,0)+' mm',{a:'middle',k:1,s:14});
  const b=nar?{x:60,y:290,w:370,h:200}:{x:340,y:30,w:520,h:260},pts=[];for(let N=50;N<=3000;N+=25){const T2=v.P*1000/(2*Math.PI*N/60);pts.push([N,Math.cbrt(16*T2*1000/(Math.PI*ta))])}const top=Math.ceil(pts[0][1]/50)*50;
  const pl=plot(b,[0,3000],[0,top],[{pts,c:B,w:2.6}],{xt:[0,1000,2000,3000],yt:[0,top/2,top],xl:'speed (rpm)',yl:'diameter needed (mm)'});g+=pl.s+dot(pl.X(v.N),pl.Y(d),B,6);
  return {svg:g,ro:[['Torque T = P/ω',f(Tq,0)+' N·m'],['Diameter for 40 MPa',f(d,1)+' mm']]}}},
{after:6,id:'sz',title:'Your turn: size the motor shaft',cap:'A motor drives a machine through a solid steel shaft. Find the torque from the power and speed, then the smallest diameter that keeps the stress within the allowable. Round up to a whole millimetre.',h:[260,300],
 c:[{k:'d',l:'Your diameter',min:10,max:100,st:1,v:30,u:'mm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New motor',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [P,N,ta]=SSH[(v.k||0)%SSH.length],Tq=P*1000/(2*Math.PI*N/60),dm=Math.cbrt(16*Tq*1000/(Math.PI*ta)),tau=16*Tq*1000/(Math.PI*v.d**3);let g='';
  const cx=nar?80:110,cy=110;g+=C(cx,cy,Math.min(90,v.d*0.9),tau<=ta?TL:RD,tau<=ta?'var(--teal)':'var(--red)',2).replace(/fill:var\(--(teal|red)\)/,m=>m+';fill-opacity:.2');
  const tx=nar?190:280;[P+' kW at '+N+' rpm','allowable τ = '+ta+' MPa','your d gives τ = '+f(tau,1)+' MPa'].forEach((l,i)=>g+=T(tx,70+i*30,l,{s:nar?13.5:15,k:i===2,c:i===2?(tau<=ta?TL:RD):INK}));
  let msg='';if(v.chk){const best=Math.ceil(dm);msg=v.d===best?`<b>Exactly right.</b> T = P/ω = ${f(Tq,0)} N·m; d = ∛(16T/πτ) = ${f(dm,2)} mm → ${best} mm.`:v.d>best?`<b>Safe but oversized.</b> T = ${f(Tq,0)} N·m gives d_min = ${f(dm,2)} mm, so ${best} mm will do.`:`<b>Too thin:</b> τ = ${f(tau,1)} MPa. T = P/ω = ${P}000 / (2π × ${N}/60) = ${f(Tq,0)} N·m, so d ≥ ${f(dm,2)} mm → ${best} mm.`}
  return {svg:g,ro:[['Stress / allowable',f(tau/ta*100,0)+'%']],msg}}}];

/* ---------- Mohr ---------- */
const MOH=[[80,-40,50],[60,20,-30],[-30,-90,40],[100,0,0]];
const mohrAx=(ox,oy,s,sx,sy,txy,o={})=>{let g='';const S2=x=>ox+x*s,T2=t=>oy+t*s;g+=L(S2(-130),oy,S2(150),oy,MU,1.2)+L(ox,T2(-120),ox,T2(120),MU,1.2)+T(S2(150),oy-6,'σ',{a:'end',c:MU})+T(ox-6,T2(118),'τ (+ down)',{a:'end',s:11,c:MU});return {g,S2,T2}};
M.mohr=[
{after:-1,id:'hydro',gate:true,title:'Test your guess',cap:'Turn the element. With equal stresses and no shear, every face carries exactly 50 MPa and no shear: the Mohr\'s circle shrinks to a single point. Switch to unequal stresses to see a real circle for contrast.',h:[320,560],
 c:[{k:'th',l:'Rotate element',min:0,max:90,st:1,v:30,u:'°'},{k:'cs',l:'Stresses',opts:[[0,'σx = σy = 50'],[1,'σx = 80, σy = −40']],v:0}],
 draw:({v,W,nar})=>{const sx=v.cs?80:50,sy=v.cs?-40:50,C=(sx+sy)/2,Rr=(sx-sy)/2,t2=2*v.th*RAD,sxp=C+Rr*Math.cos(t2),txp=-Rr*Math.sin(t2),syp=C-Rr*Math.cos(t2);let g='';
  const cx=nar?W/2:200,cy=nar?150:160,a=50,r=-v.th;let el=R(cx-a,cy-a,2*a,2*a,B,0.15,B,1.6);const k=0.9,ar=(s,dir)=>{const L0=Math.abs(s)*k,out=s>0;return out?A(cx+dir*(a+4),cy,cx+dir*(a+4+L0),cy,s>0?B:RD,2.6,10):A(cx+dir*(a+4+L0),cy,cx+dir*(a+4),cy,RD,2.6,10)};
  el+=ar(sxp,1)+ar(sxp,-1)+`<g transform="rotate(90 ${cx} ${cy})">${ar(syp,1)+ar(syp,-1)}</g>`;if(Math.abs(txp)>0.5)el+=A(cx+a+8,cy+30*Math.sign(txp),cx+a+8,cy-30*Math.sign(txp),AM,2.4,9)+A(cx-a-8,cy-30*Math.sign(txp),cx-a-8,cy+30*Math.sign(txp),AM,2.4,9);
  g+=`<g transform="rotate(${r} ${cx} ${cy})">${el}</g>`+T(cx+a+50,cy-a-14,'σx′ = '+f(sxp,1),{s:12,k:1})+T(cx+a+50,cy-a+4,'τ = '+f(txp,1),{s:12,c:AM});
  const o=mohrAx(nar?200:600,nar?420:160,nar?1.3:1.1);g+=o.g;if(Rr>0.1)g+=C2c(o.S2(C),o.T2(0),Rr*(nar?1.3:1.1));g+=dot(o.S2(sxp),o.T2(txp),AM,7)+T(o.S2(sxp)+8,o.T2(txp)-8,'x′',{s:12,c:AM,k:1});
  return {svg:g,ro:[['Normal stress on the rotated face',f(sxp,1)+' MPa'],['Shear on it',f(txp,1)+' MPa']],msg:v.cs?'':'<b>50 MPa on every plane.</b> Equal stress in all directions is like water pressure: there is no preferred direction, so turning the element changes nothing.'}}},
{after:1,id:'curves',title:'Stresses on every plane',cap:'As the plane turns through θ, σ (blue) and τ (red) trace out sinusoids with period 180°. Principal planes are where τ = 0; there σ is at its largest and smallest. Maximum shear is 45° away.',h:[320,360],
 c:[{k:'sx',l:'σx',min:-150,max:150,st:5,v:80,u:'MPa'},{k:'sy',l:'σy',min:-150,max:150,st:5,v:-40,u:'MPa'},{k:'tx',l:'τxy',min:-100,max:100,st:5,v:50,u:'MPa'},{k:'t',l:'θ',min:0,max:180,st:1,v:20,u:'°'}],
 draw:({v,W,H,nar})=>{const c=(v.sx+v.sy)/2,d=(v.sx-v.sy)/2,sn=t=>c+d*Math.cos(2*t*RAD)+v.tx*Math.sin(2*t*RAD),ts=t=>-d*Math.sin(2*t*RAD)+v.tx*Math.cos(2*t*RAD);
  const p1=[],p2=[];for(let i=0;i<=180;i++){p1.push([i,sn(i)]);p2.push([i,ts(i)])}const Rr=Math.hypot(d,v.tx),lim=Math.max(50,Math.ceil((Math.abs(c)+Rr)/50)*50);
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,180],[-lim,lim],[{pts:p1,c:B,w:2.4},{pts:p2,c:RD,w:2.4}],{xt:[0,45,90,135,180],yt:[-lim,0,lim],xl:'θ (°)',yl:'MPa'});
  let g=pl.s+L(pl.X(v.t),pl.Y(lim),pl.X(v.t),pl.Y(-lim),MU,1,D)+dot(pl.X(v.t),pl.Y(sn(v.t)),B)+dot(pl.X(v.t),pl.Y(ts(v.t)),RD);
  const tp=((Math.atan2(2*v.tx,v.sx-v.sy)/2/RAD)+180)%180;g+=dot(pl.X(tp),pl.Y(sn(tp)),TL,6)+T(pl.X(tp)+6,pl.Y(sn(tp))-10,'σ₁',{c:TL,k:1});
  return {svg:g,ro:[['σ on this plane',f(sn(v.t),1)+' MPa'],['τ on this plane',f(ts(v.t),1)+' MPa'],['σ₁ at θ',f(tp,1)+'°']]}}},
{after:3,id:'twice',title:'Why the angle doubles',cap:'The same element (σx = 80, σy = −40, τxy = 50 MPa). Turn it and follow the blue face. Its stresses are the blue point on the circle. Stop at 90° and at 180° and ask: which face is the blue face now?',h:[330,520],
 c:[{k:'th',l:'Turn the element',min:0,max:180,st:5,v:0,u:'°'}],
 draw:({v,W,nar})=>{const sx=80,sy=-40,tx=50,Cc=20,Rr=Math.hypot(60,50),t=v.th*RAD,s2=Math.sin(2*t),c2=Math.cos(2*t),sp=Cc+60*c2+tx*s2,tp=-60*s2+tx*c2;
  const ex=nar?W/2:W*0.26,ey=nar?120:165,h=nar?46:56;let g='';
  const rot=(x,y)=>[ex+x*Math.cos(t)+y*Math.sin(t),ey-x*Math.sin(t)+y*Math.cos(t)];
  g+=P([rot(-h,-h),rot(h,-h),rot(h,h),rot(-h,h)],MU,0.08,INK,1.6)+L(...rot(h,-h),...rot(h,h),B,5);
  const k=0.45,nl=Math.max(6,Math.abs(sp)*k),o1=rot(h+4,0),o2=rot(h+4+nl,0);g+=sp>=0?A(...o1,...o2,B,2.4,9):A(...o2,...o1,B,2.4,9);
  const tl=Math.min(2*h-8,Math.abs(tp)*0.9),yc=h*0.45;if(tl>5){const a1=rot(h+9,tp>=0?yc+tl/2:yc-tl/2),a2=rot(h+9,tp>=0?yc-tl/2:yc+tl/2);g+=A(...a1,...a2,RD,2.4,9)}
  g+=L(ex-h-30,ey,ex+h+60,ey,MU,1,D)+arc(ex,ey,h+24,0,v.th,AM,2)+T(ex+(h+34)*Math.cos(t/2),ey-(h+34)*Math.sin(t/2),'θ = '+v.th+'°',{c:AM,k:1,s:13});
  const mx=nar?W/2:W*0.68,my=nar?370:165,sc=(nar?1.55:1.6),X=sv=>mx+(sv-Cc)*sc,Y=tv=>my+tv*sc;
  g+=L(X(-70),my,X(110),my,MU,1)+T(X(110),my-6,'σ',{a:'end',i:1})+L(X(0),my-Rr*sc-14,X(0),my+Rr*sc+14,MU,1)+T(X(0)+6,my+Rr*sc+12,'τ (down +)',{s:11,c:MU})+C(X(Cc),my,Rr*sc,INK,'none',1.6);
  g+=dot(X(sx),Y(tx),INK,4)+T(X(sx)+8,Y(tx)+14,'X: the x face',{s:12})+dot(X(sy),Y(-tx),INK,4)+T(X(sy)-8,Y(-tx)-8,'Y: the y face',{s:12,a:'end'});
  const a0=Math.atan2(-tx,sx-Cc)/RAD;g+=arc(X(Cc),my,34,a0,a0+2*v.th,AM,2.2)+T(X(Cc),my-42,'2θ = '+2*v.th+'°',{a:'middle',c:AM,k:1,s:13});
  g+=L(X(Cc),my,X(sp),Y(tp),B,1.4)+dot(X(sp),Y(tp),B,7);
  const msg=v.th===0?'The blue face is the <b>x face</b>, so its point is X.':v.th===90?'<b>A quarter turn: the blue face is now where the y face was.</b> So its stresses must be σy and −τxy: the point has reached Y, directly opposite X. A quarter turn of the element is a half turn of the circle. That is the doubling.':v.th===180?'<b>Half a turn: the blue face is the same plane as at 0°, just facing the other way.</b> Same stresses, so the point is back at X after one full lap. 180° of element = 360° of circle.':'';
  return {svg:g,ro:[['On the blue face: σ',f(sp,1)+' MPa'],['τ',f(tp,1)+' MPa'],['Element turned',v.th+'°'],['Around the circle',2*v.th+'°']],msg}}},
{after:5,id:'mtask',title:'Your turn: draw the circle',cap:'The two points X (σx, τxy) and Y (σy, −τxy) are plotted for you. Set the centre and radius of the circle that passes through both, then check. Its ends on the σ axis are the principal stresses.',h:[340,500],
 c:[{k:'c',l:'Centre C',min:-100,max:100,st:1,v:0,u:'MPa'},{k:'r',l:'Radius R',min:0,max:120,st:1,v:40,u:'MPa'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New stresses',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [sx,sy,t]=MOH[(v.k||0)%MOH.length],Cc=(sx+sy)/2,Rr=Math.hypot((sx-sy)/2,t);const s=nar?1.4:1.2,o=mohrAx(nar?W/2-20:300,nar?180:170,s);let g=o.g;
  g+=C(o.S2(v.c),o.T2(0),v.r*s,AM,'none',2.2)+dot(o.S2(v.c),o.T2(0),AM,4)+dot(o.S2(sx),o.T2(t),B,6)+T(o.S2(sx)+8,o.T2(t)+4,'X ('+sx+', '+t+')',{s:12,c:B,k:1})+dot(o.S2(sy),o.T2(-t),RD,6)+T(o.S2(sy)+8,o.T2(-t)+4,'Y ('+sy+', '+(-t)+')',{s:12,c:RD,k:1});
  if(v.chk)g+=C(o.S2(Cc),o.T2(0),Rr*s,TL,'none',1.6).replace('stroke-width:1.6','stroke-width:1.6;stroke-dasharray:6 4');
  if(!nar)g+=T(600,80,'σx = '+sx+', σy = '+sy+', τxy = '+t+' MPa',{s:15,k:1});
  let msg='';if(v.chk){const ok=Math.abs(v.c-Cc)<=2&&Math.abs(v.r-Rr)<=2;msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`C = (σx + σy)/2 = ${f(Cc,1)}; R = √(((σx − σy)/2)² + τ²) = ${f(Rr,1)} MPa. So σ₁ = ${f(Cc+Rr,1)}, σ₂ = ${f(Cc-Rr,1)}, τmax = ${f(Rr,1)} MPa.`}
  return {svg:g,ro:[['Your σ₁, σ₂',f(v.c+v.r,1)+', '+f(v.c-v.r,1)+' MPa']],msg}}},
{after:6,id:'chalk',title:'Which way does it break?',cap:'Ductile metals fail by sliding on the plane of maximum shear; brittle materials crack across the plane of maximum tension. In tension those planes are 45° apart, and so are they in torsion, which is why chalk snaps in a 45° spiral but a steel shaft shears straight across.',h:[300,420],
 c:[{k:'ld',l:'Load',opts:[['t','Tension'],['q','Torsion']],v:'q'},{k:'m',l:'Material',opts:[['b','Brittle (chalk)'],['d','Ductile (steel)']],v:'b'}],
 draw:({v,W,nar})=>{const x0=nar?40:80,x1=nar?W-40:520,y=nar?110:130,h=50;let g='';const mid=(x0+x1)/2;
  const crack=v.ld==='t'?(v.m==='b'?[[mid,y-h/2],[mid,y+h/2]]:[[mid-h/2,y-h/2],[mid+h/2,y+h/2]]):(v.m==='b'?null:[[mid,y-h/2],[mid,y+h/2]]);
  g+=R(x0,y-h/2,x1-x0,h,B,0.15,B,1.6);if(v.ld==='t')g+=A(x0-6,y,x0-56,y,INK,3,11)+A(x1+6,y,x1+56,y,INK,3,11);else{g+=arc(x0-14,y,30,120,240,INK,2.4)+arc(x1+14,y,30,-60,60,INK,2.4)+T(x1+24,y-36,'T',{k:1})}
  if(crack)g+=L(crack[0][0],crack[0][1],crack[1][0],crack[1][1],RD,3.4);else for(let k=-3;k<=3;k++){const xa=mid+k*h;g+=L(xa-h/2,y+h/2,xa+h/2,y-h/2,RD,3.4,k%2?'stroke-dasharray="5 4"':'')}
  const ang=v.ld==='t'?(v.m==='b'?'90° to the axis (flat)':'45° to the axis'):(v.m==='b'?'45° helix':'90° to the axis (flat)');
  const tx=nar?20:600,ty=nar?220:80;[(v.m==='b'?'Brittle: fails on max tension σ₁':'Ductile: fails on max shear τmax'),(v.ld==='t'?'Tension: σ₁ on cross-section, τmax at 45°':'Torsion: τmax on cross-section, σ₁ at 45°'),'Crack: '+ang].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13.5:15,k:i===2}));
  return {svg:g,ro:[['Fracture plane',ang]]}}},
{after:7,id:'fail',title:'Will it yield? Tresca and von Mises',cap:'The principal stresses (σ₁, σ₂) plotted against two yield criteria for σY = 250 MPa. Inside the hexagon (Tresca) or ellipse (von Mises) the material stays elastic. Von Mises is a little less conservative and matches ductile metals better.',h:[360,460],
 c:[{k:'sx',l:'σx',min:-250,max:250,st:5,v:120,u:'MPa'},{k:'sy',l:'σy',min:-250,max:250,st:5,v:-60,u:'MPa'},{k:'tx',l:'τxy',min:-150,max:150,st:5,v:60,u:'MPa'}],
 draw:({v,W,H,nar})=>{const sy=250,c=(v.sx+v.sy)/2,Rr=Math.hypot((v.sx-v.sy)/2,v.tx),s1=c+Rr,s2=c-Rr;const sz=Math.min(W,H)-60,b={x:(W-sz)/2,y:20,w:sz,h:sz-20},lim=320;
  const vm=[];for(let i=0;i<=120;i++){const a=i/120*2*Math.PI,u=Math.cos(a),w=Math.sin(a),k=sy/Math.sqrt(u*u-u*w+w*w);vm.push([k*u,k*w])}
  const tr=[[sy,0],[sy,sy],[0,sy],[-sy,0],[-sy,-sy],[0,-sy],[sy,0]];
  const pl=plot(b,[-lim,lim],[-lim,lim],[{pts:tr,c:RD,w:2},{pts:vm,c:B,w:2.4}],{xt:[-250,0,250],yt:[-250,250],xl:'σ₁',yl:'σ₂'});
  const svm=Math.sqrt(s1*s1-s1*s2+s2*s2),str=Math.max(Math.abs(s1),Math.abs(s2),Math.abs(s1-s2));
  return {svg:pl.s+dot(pl.X(s1),pl.Y(s2),svm>sy?RD:TL,7)+T(pl.X(-300),pl.Y(290),'Tresca',{c:RD,k:1})+T(pl.X(150),pl.Y(290),'von Mises',{c:B,k:1}),
   ro:[['σ₁, σ₂',f(s1,1)+', '+f(s2,1)+' MPa'],['von Mises stress',f(svm,1)+' MPa (FoS '+f(sy/svm,2)+')'],['Tresca equivalent',f(str,1)+' MPa (FoS '+f(sy/str,2)+')']],msg:svm>sy?'<b>Outside the ellipse:</b> the material yields.':''}}},
];
const C2c=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--blue);fill-opacity:.1;stroke:var(--ink);stroke-width:1.6"/>`;

/* ---------- Deflection ---------- */
const EIk=16200,ssP=(x,P,L)=>{const a=Math.min(x,L-x);return P*a*(3*L*L-4*a*a)/(48*EIk)},ssW=(x,w,L)=>w*x*(L**3-2*L*x*x+x**3)/(24*EIk),caP=(x,P,L)=>P*x*x*(3*L-x)/(6*EIk),caW=(x,w,L)=>w*x*x*(6*L*L-4*L*x+x*x)/(24*EIk);
const CTIP=[[10,2,20],[5,3,8],[20,1.5,40],[8,2.5,12]];
M.deflection=[
{after:-1,id:'lin',gate:true,title:'Test your guess',cap:'A 6 m beam (EI = 16,200 kN·m²) with 20 kN at mid-span and 5 kN/m along it. Dashed: each load\'s deflection on its own. Solid: the beam with both. The solid curve is exactly the sum of the dashed ones at every point, because the material stays linear and the slopes stay small.',h:[320,460],
 c:[{k:'P',l:'Point load',min:0,max:40,st:1,v:20,u:'kN'},{k:'w',l:'Uniform load',min:0,max:10,st:0.5,v:5,u:'kN/m'},{k:'m',l:'Material',opts:[[0,'Elastic'],[1,'Yielding']],v:0}],
 draw:({v,W,nar})=>{const L0=6,b=nar?{x:60,y:30,w:370,h:300}:{x:80,y:30,w:560,h:260},p1=[],p2=[],p3=[];for(let x=0;x<=L0+1e-9;x+=0.05){const a=ssP(x,v.P,L0)*1000,c=ssW(x,v.w,L0)*1000;p1.push([x,-a]);p2.push([x,-c]);p3.push([x,-a-c])}const Mm=v.P*1.5+v.w*4.5,yf=v.m&&Mm>40?1+0.25*((Mm-40)/40)**1.2:1,p4=p3.map(q=>[q[0],q[1]*yf]);
  const mn=Math.min(-1,...p3.map(q=>q[1]*yf));const pl=plot(b,[0,6],[mn*1.15,0.5],[{pts:p1,c:RD,w:1.8,dash:1},{pts:p2,c:B,w:1.8,dash:1},{pts:p3,c:v.m?MU:INK,w:v.m?1.8:3,dash:v.m?1:0},...(v.m?[{pts:p4,c:INK,w:3}]:[])],{xt:[0,2,4,6],yt:[Math.round(mn),0],xl:'x (m)',yl:'deflection (mm)'});
  const mid=-(ssP(3,v.P,L0)+ssW(3,v.w,L0))*1000*yf;let g=pl.s+dot(pl.X(3),pl.Y(mid),AM,6)+T(pl.X(3)+8,pl.Y(mid)+16,f(mid,2)+' mm',{s:12,k:1});
  if(!nar)g+=T(680,80,'At mid-span',{s:15,k:1})+T(680,108,'P alone: '+f(ssP(3,v.P,L0)*1000,2)+' mm',{s:14,c:RD})+T(680,132,'w alone: '+f(ssW(3,v.w,L0)*1000,2)+' mm',{s:14,c:B})+T(680,160,'both: '+f(-mid,2)+' mm',{s:15,k:1})+T(680,184,yf>1.001?'more than the sum!':'= the sum exactly',{s:14,c:yf>1.001?RD:TL});
  return {svg:g,ro:[['Mid-span, P alone + w alone',f(ssP(3,v.P,L0)*1000,2)+' + '+f(ssW(3,v.w,L0)*1000,2)+' mm'],['Both together',f(-mid,2)+' mm']],msg:yf>1.001?'<b>Yielding breaks superposition.</b> Once the steel yields, stiffness drops as the load grows, so the two loads together deflect more than the two deflections added (grey dashed = the sum).':v.m?'Still below yield here: raise the loads and watch the total pull away from the sum.':'Superposition works because EIy″ = M is <b>linear</b>: double M and you double y, and moments from separate loads simply add.'}}},
{after:1,id:'chain',title:'Integrate four times',cap:'For a simply supported 6 m beam with 5 kN/m: load, shear, moment, slope and deflection, each the integral of the one above. The supports fix the constants: M = 0 and y = 0 at both ends.',h:[460,600],
 c:[{k:'x',l:'Position',min:0,max:6,st:0.1,v:2,u:'m'}],
 draw:({v,W,H,nar})=>{const Lb=6,w=5,EI=20000,F=[x=>-w,x=>w*Lb/2-w*x,x=>w*x/2*(Lb-x),x=>(w*Lb*x*x/4-w*x**3/6-w*Lb**3/24)/EI*1000,x=>(w*Lb*x**3/12-w*x**4/24-w*Lb**3*x/24)/EI*1000],nm=['load w','shear V','moment M','slope (mrad)','deflection (mm)'],cs=[MU,B,RD,AM,TL];
  let g='';const hh=(H-20)/5;F.forEach((fn,i)=>{const pts=[];for(let k=0;k<=60;k++){const x=Lb*k/60;pts.push([x,fn(x)])}const ys=pts.map(p=>p[1]),mx=Math.max(...ys.map(Math.abs),1e-9);
   const b={x:nar?60:150,y:10+i*hh,w:W-(nar?80:230),h:hh-22};const pl=plot(b,[0,6],[-mx*1.1,mx*1.1],[{pts,c:cs[i],w:2.4,fill:1,op:0.1}],{});g+=pl.s+T(nar?8:20,b.y+b.h/2+4,nm[i],{k:1,c:cs[i]})+dot(pl.X(v.x),pl.Y(fn(v.x)),cs[i],4);
   g+=T(b.x+b.w+6,pl.Y(fn(v.x))+4,f(fn(v.x),2),{})});
  return {svg:g,ro:[['Deflection here',f(F[4](v.x),3)+' mm'],['Max (mid-span)',f(F[4](3),3)+' mm']]}}},
{after:3,id:'cases',title:'The four cases worth memorising',cap:'Each with EI = 16,200 kN·m², a 20 kN point load or a 5 kN/m uniform load. Lengthen the beam: point-load deflections grow with L³, uniform-load ones with L⁴. Cantilevers deflect far more than simply supported beams of the same span.',h:[300,350],
 c:[{k:'cs',l:'Case',opts:[[0,'SS, central P'],[1,'SS, UDL'],[2,'Cantilever, tip P'],[3,'Cantilever, UDL']],v:0},{k:'L',l:'Length',min:2,max:8,st:0.5,v:4,u:'m'}],
 draw:({v,W,nar})=>{const P=20,w=5,Lb=v.L,fn=[x=>ssP(x,P,Lb),x=>ssW(x,w,Lb),x=>caP(x,P,Lb),x=>caW(x,w,Lb)][v.cs],fm=['PL³/48EI','5wL⁴/384EI','PL³/3EI','wL⁴/8EI'][v.cs],dmax=[P*Lb**3/48,5*w*Lb**4/384,P*Lb**3/3,w*Lb**4/8][v.cs]/EIk*1000;
  const x0=nar?40:80,xs=(nar?380:520)/8,y0=70,X=x=>x0+x*xs,sc=Math.min(60,90/Math.max(dmax,1e-9));let g='';
  if(v.cs<2)g+=`<path d="M${x0},${y0+4} l-10,16 h20z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/><path d="M${X(Lb)},${y0+4} l-10,12 h20z" style="fill:none;stroke:var(--mut);stroke-width:1.6"/>`;else{g+=L(x0,y0-40,x0,y0+40,INK,3);for(let yy=y0-40;yy<y0+40;yy+=9)g+=L(x0,yy,x0-8,yy+8,MU,1)}
  g+=L(x0,y0,X(Lb),y0,'var(--line)',4);const pts=[];for(let x=0;x<=Lb+1e-9;x+=Lb/60)pts.push([X(x),y0+fn(x)*1000*sc]);g+=PL(pts,B,5);
  if(v.cs===0)g+=A(X(Lb/2),y0+dmax*sc-50,X(Lb/2),y0+dmax*sc-6,RD,3,11);if(v.cs===2)g+=A(X(Lb),y0+dmax*sc-50,X(Lb),y0+dmax*sc-6,RD,3,11);if(v.cs%2===1)for(let i=0;i<=10;i++){const x=Lb*i/10;g+=A(X(x),y0+fn(x)*1000*sc-24,X(x),y0+fn(x)*1000*sc-5,RD,1.4,7)}
  const tx=nar?20:620,ty=nar?260:80;g+=T(tx,ty,'δmax = '+fm,{s:16,k:1})+T(tx,ty+28,'= '+f(dmax,2)+' mm',{s:15})+T(tx,ty+54,'(curve drawn '+f(sc,0)+'× deeper)',{s:12,c:MU});
  return {svg:g,ro:[['Max deflection',f(dmax,2)+' mm'],['Span / deflection','L/'+f(Lb*1000/dmax,0)]]}}},
{after:4,id:'super',title:'Superposition',cap:'A 6 m beam (EI = 20 000 kN·m²) with a central point load and a UDL. The deflected shapes from each load alone (dashed) simply add to give the total (solid).',h:[300,340],
 c:[{k:'P',l:'Point load',min:0,max:60,st:5,v:20,u:'kN'},{k:'w',l:'UDL',min:0,max:20,st:1,v:5,u:'kN/m'}],
 draw:({v,W,H,nar})=>{const Lb=6,EI=20000,yP=x=>{const a=x<=3?x:6-x;return -v.P*a*(3*Lb*Lb-4*a*a)/(48*EI)*1000},yw=x=>-v.w*x*(Lb**3-2*Lb*x*x+x**3)/(24*EI)*1000;
  const p1=[],p2=[],p3=[];for(let i=0;i<=60;i++){const x=6*i/60;p1.push([x,yP(x)]);p2.push([x,yw(x)]);p3.push([x,yP(x)+yw(x)])}const mn=Math.min(-1,...p3.map(p=>p[1]))*1.15;
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,6],[mn,0.5],[{pts:p1,c:RD,w:2,dash:1},{pts:p2,c:B,w:2,dash:1},{pts:p3,c:INK,w:3}],{xt:[0,3,6],xl:'x (m)',yl:'deflection (mm)',yt:[Math.round(mn),0]});
  return {svg:pl.s,ro:[['From P alone',f(yP(3),2)+' mm'],['From w alone',f(yw(3),2)+' mm'],['Total at mid-span',f(yP(3)+yw(3),2)+' mm']]}}},
{after:5,id:'marea',title:'Moment-area: slope from the area, deflection from its moment',cap:'A cantilever with a tip load P. Its M/EI diagram is a triangle. The change in slope from the wall to the tip equals the triangle\'s area; the tip deflection equals that area times the distance from its centroid to the tip.',h:[340,520],
 c:[{k:'P',l:'Tip load P',min:5,max:30,st:1,v:15,u:'kN'},{k:'L',l:'Length',min:1,max:4,st:0.5,v:3,u:'m'}],
 draw:({v,W,nar})=>{const Lb=v.L,area=v.P*Lb*Lb/(2*EIk),xb=2*Lb/3,dt=area*xb;let g='';const x0=nar?50:90,xs=(nar?360:480)/4,X=x=>x0+x*xs,y0=60;
  g+=L(x0,y0-36,x0,y0+36,INK,3);for(let yy=y0-36;yy<y0+36;yy+=9)g+=L(x0,yy,x0-8,yy+8,MU,1);const pts=[];for(let x=0;x<=Lb+1e-9;x+=Lb/40)pts.push([X(x),y0+caP(x,v.P,Lb)*1000*3]);g+=PL(pts,B,5)+L(x0,y0,X(Lb)+30,y0,MU,1.2,D)+A(X(Lb),y0+dt*3000-48,X(Lb),y0+dt*3000-6,RD,3,11)+T(X(Lb)+8,y0+dt*3000/2+4,'δ = '+f(dt*1000,1)+' mm (×3)',{s:12,c:B,k:1});
  const by=nar?240:230,bh=nar?120:90,mk=bh/(v.P*4/EIk*1e3);g+=L(x0,by,X(4),by,INK,1.2)+P([[X(0),by],[X(0),by+v.P*Lb/EIk*1e3*mk],[X(Lb),by]],RD,0.25,RD,1.6)+T(x0,by-8,'M/EI diagram (hogging, drawn below)',{s:12,c:MU});
  const cx=X(Lb/3);g+=C(cx,by+v.P*Lb/EIk*1e3*mk/3,5,INK,INK)+L(cx,by+v.P*Lb/EIk*1e3*mk/3+10,X(Lb),by+v.P*Lb/EIk*1e3*mk/3+10,AM,2)+T((cx+X(Lb))/2,by+v.P*Lb/EIk*1e3*mk/3+26,'x̄ = 2L/3 from the tip',{a:'middle',s:12,c:AM});
  const tx=nar?20:620,ty=nar?400:90;['Area = PL²/2EI = '+f(area*1000,2)+' mrad','= slope at the tip','Area × x̄ = PL³/3EI','= '+f(dt*1000,2)+' mm tip deflection'].forEach((l,i)=>g+=T(tx,ty+i*26,l,{s:nar?14:15,k:i%2===0}));
  return {svg:g,ro:[['Tip slope',f(area*1000,2)+' mrad'],['Tip deflection',f(dt*1000,2)+' mm']]}}},
{after:6,id:'ctip',title:'Your turn: tip deflection of a cantilever',cap:'A steel cantilever (E = 200 GPa) with a load at its tip. Use δ = PL³/3EI, keep the units consistent (N and mm work well), set your answer and check.',h:[250,300],
 c:[{k:'ans',l:'Your δ',min:0,max:40,st:0.1,v:5,u:'mm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New cantilever',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [P,Lb,I]=CTIP[(v.k||0)%CTIP.length],d=P*1000*(Lb*1000)**3/(3*200000*I*1e6);let g='';const x0=nar?40:70,x1=nar?260:360,y0=90;
  g+=L(x0,y0-36,x0,y0+36,INK,3);for(let yy=y0-36;yy<y0+36;yy+=9)g+=L(x0,yy,x0-8,yy+8,MU,1);g+=L(x0,y0,x1,y0,INK,7)+A(x1,y0-50,x1,y0-8,RD,3,11)+T(x1+8,y0-36,P+' kN',{c:RD,k:1,s:13})+T((x0+x1)/2,y0+28,'L = '+Lb+' m',{a:'middle',s:13});
  const tx=nar?20:420;g+=T(tx,nar?170:70,'I = '+I+' × 10⁶ mm⁴, E = 200 GPa',{s:14,k:1});
  let msg='';if(v.chk){const ok=Math.abs(v.ans-d)<=Math.max(0.1,0.04*d);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`δ = ${P}000 × ${Lb*1000}³ / (3 × 200,000 × ${I} × 10⁶) = ${f(d,2)} mm.${!ok&&Math.abs(v.ans-d/16)<0.15*d/16?' You may have used the simply supported formula PL³/48EI.':''}`}
  return {svg:g,ro:[['Your answer',f(v.ans,1)+' mm']],msg}}}];

/* ---------- Buckling ---------- */
const KS=[['Pinned–pinned',1,s=>Math.sin(Math.PI*s)],['Fixed–free',2,s=>1-Math.cos(Math.PI*s/2)],['Fixed–pinned',0.7,s=>Math.sin(Math.PI*s)*Math.pow(s,0.55)],['Fixed–fixed',0.5,s=>(1-Math.cos(2*Math.PI*s))/2]];
const PCQ=[[40,2,1],[30,1.5,2],[50,3,0.7],[25,1,0.5]];
M.buckling=[
{after:-1,id:'ends',gate:true,title:'Test your guess',cap:'Four columns, identical except for their ends. The buckling load goes as 1/(KL)²: halving the effective length quadruples it. Going from fixed–free (K = 2) to fixed–fixed (K = 0.5) shrinks KL four times, so the load rises 16 times.',h:[330,500],
 c:[{k:'i',l:'Compare with fixed–free',opts:[[0,'Pinned–pinned'],[2,'Fixed–pinned'],[3,'Fixed–fixed']],v:3}],
 draw:({v,W,nar})=>{let g='';const H=nar?170:210,y0=nar?40:40,gap=nar?100:130,x0=nar?55:80;
  KS.forEach(([n,K,fn],i)=>{const cx=x0+i*gap,hi=i===1||i===v.i,pts=[];for(let s=0;s<=1.0001;s+=0.02)pts.push([cx+fn(s)*(nar?22:30),y0+H-s*H]);g+=L(cx,y0,cx,y0+H,MU,1,D)+PL(pts,hi?(i===1?RD:TL):'var(--line)',hi?4:2.5)+T(cx,y0+H+18,'K = '+K,{a:'middle',s:12,k:hi})+T(cx,y0+H+34,n.replace('–','–​'),{a:'middle',s:nar?9.5:11,c:MU});
   if(i===1||i===2||i===3){g+=L(cx-12,y0+H,cx+12,y0+H,INK,3)}if(i===3)g+=L(cx-12,y0,cx+12,y0,INK,3)});
  const bx=nar?60:620,by=nar?300:60,bw=nar?300:240;g+=T(bx,by-12,'Buckling load ÷ fixed–free',{k:1,s:13});KS.forEach(([n,K],i)=>{const r=(2/K)**2,hi=i===1||i===v.i;g+=R(bx,by+i*30,bw*r/16,20,hi?(i===1?RD:TL):MU,hi?0.6:0.2,'none',0)+T(bx+bw*r/16+6,by+i*30+15,f(r,1)+'×',{s:12,k:hi})});
  const r=(2/KS[v.i][1])**2;return {svg:g,ro:[['Effective length KL','2L → '+KS[v.i][1]+'L'],['Load ratio','(2 / '+KS[v.i][1]+')² = '+f(r,1)+'×']],msg:v.i===3?'<b>16 times.</b> P_cr = π²EI/(KL)²: KL drops from 2L to 0.5L, a factor of 4, and the load goes as its square.':''}}},
{after:0,id:'spring',title:'Stable until the load wins',cap:'The simplest column: a rigid bar on a hinge with a rotational spring (k = 100 N·m/rad), carrying a load P on top. Tilt it by θ: the spring pushes back with kθ, the load tips it over with PL sin θ. Below P = k/L the spring wins and the bar returns; above it, any nudge grows.',h:[320,520],
 c:[{k:'P',l:'Load P',min:0,max:160,st:1,v:60,u:'N'}],
 draw:({v,W,nar})=>{const k=100,Lb=1,Pc=k/Lb,st=v.P<Pc-0.5?'stable':v.P>Pc+0.5?'unstable':'neutral',th=st==='stable'?0.08:st==='neutral'?0.25:0.5;let g='';const bx=nar?90:120,by=nar?220:250,len=nar?150:180;
  const tip=[bx+len*Math.sin(th),by-len*Math.cos(th)];g+=L(bx-40,by,bx+40,by,INK,3)+C(bx,by,7,INK,'var(--bg)',2)+arc(bx,by,26,90-th/RAD,90,TL,3)+L(bx,by,tip[0],tip[1],B,7)+A(tip[0],tip[1]-50,tip[0],tip[1]-8,RD,3,11)+T(tip[0]+8,tip[1]-36,'P',{c:RD,k:1})+L(bx,by,bx,by-len,MU,1,D)+A(tip[0]+(st==='stable'?-10:10),tip[1]+20,tip[0]+(st==='stable'?-40:40),tip[1]+20,st==='stable'?TL:RD,2.4,9);
  const b=nar?{x:60,y:290,w:370,h:210}:{x:330,y:30,w:540,h:260},pr=[],po=[];for(let t=0;t<=0.6;t+=0.01){pr.push([t,k*t]);po.push([t,v.P*Lb*Math.sin(t)])}
  const pl=plot(b,[0,0.6],[0,90],[{pts:pr,c:TL,w:2.6},{pts:po,c:RD,w:2.6}],{xt:[0,0.2,0.4,0.6],yt:[0,30,60,90],xl:'tilt θ (rad)',yl:'moment (N·m)'});g+=pl.s+T(pl.X(0.58),pl.Y(58)-8,'spring kθ',{a:'end',s:12,c:TL,k:1})+T(pl.X(0.58),pl.Y(v.P*Math.sin(0.58))+16,'load PL sin θ',{a:'end',s:12,c:RD,k:1});
  return {svg:g,ro:[['Critical load k/L','100 N'],['State',st]],msg:st==='unstable'?'<b>Unstable.</b> The load\'s overturning moment grows faster than the spring\'s restoring moment: the tilt runs away. A real column does the same at P_cr.':st==='neutral'?'At exactly P = k/L the bar is happy at any small tilt: neutral equilibrium, the buckling point.':''}}},
{after:2,id:'mirror',title:'A flagpole is half a pinned column',cap:'A flagpole (fixed at the base, free at the top) buckles into a quarter-wave. Reflect it about its base and you get a half-wave, the shape of a pinned–pinned column twice as long. So its effective length is 2L and it carries a quarter of the load of a pinned column of the same length.',h:[400,420],
 c:[{k:'m',l:'Mirror image',opts:[[0,'Hide'],[1,'Show']],v:1}],
 draw:({v,W,nar})=>{const cx=nar?W/2-40:260,yb=nar?210:210,H=nar?150:150,amp=40;let g='';const up=[],dn=[];for(let s=0;s<=1.0001;s+=0.02){up.push([cx+amp*(1-Math.cos(Math.PI*s/2)),yb-s*H]);dn.push([cx+amp*(1-Math.cos(Math.PI*s/2)),yb+s*H])}
  g+=L(cx-40,yb,cx+40,yb,INK,3)+L(cx,yb-H-10,cx,yb+(v.m?H+10:10),MU,1,D)+PL(up,RD,5)+A(up[up.length-1][0],yb-H-56,up[up.length-1][0],yb-H-8,INK,3,11)+T(cx+amp+10,yb-H/2,'L',{k:1});
  if(v.m)g+=L(cx+amp,yb-H-4,cx+amp,yb+H+4,INK,1.4,'stroke-dasharray="2 4"')+T(cx+amp-6,yb+H+18,'load line',{a:'end',s:11,c:MU})+PL(dn,RD,3,'stroke-dasharray="6 5"')+L(cx+amp+60,yb-H,cx+amp+60,yb+H,AM,2)+L(cx+amp+52,yb-H,cx+amp+68,yb-H,AM,2)+L(cx+amp+52,yb+H,cx+amp+68,yb+H,AM,2)+T(cx+amp+74,yb+4,'2L: a pinned–pinned half-wave',{s:13,c:AM,k:1});
  if(!nar)g+=T(560,90,'K = 2 for a flagpole',{s:16,k:1})+T(560,118,'P_cr = π²EI / (2L)²',{s:15})+T(560,144,'= ¼ of the pinned value',{s:15,c:MU});
  return {svg:g,ro:[['Effective length','2L'],['Load vs pinned–pinned','¼']]}}},
{after:3,id:'shapes',title:'Buckled shapes and effective length',cap:'The effective length KL (amber bracket) is the length of the equivalent pinned column: the distance between inflection points of the buckled shape. Shorter KL, higher load, as 1/(KL)².',h:[360,380],
 c:[{k:'K',l:'Ends',opts:[[1,'Pinned–pinned'],[2,'Fixed–free'],[0.7,'Fixed–pinned'],[0.5,'Fixed–fixed']],v:1}],
 draw:({v,W,H})=>{const x0=W/2,yb=H-30,yt=40,Lc=yb-yt,amp=40;let g='';const K=+v.K;
  const k7=4.4934,ct=1/Math.tan(k7),w7=y=>-ct*Math.sin(k7*y)+Math.cos(k7*y)+k7*ct*y-1;let m7=0;for(let i=0;i<=100;i++)m7=Math.max(m7,Math.abs(w7(i/100)));
  const shape={1:y=>Math.sin(Math.PI*y),2:y=>1-Math.cos(Math.PI*y/2),0.7:y=>w7(y)/m7,0.5:y=>(1-Math.cos(2*Math.PI*y))/2}[K];
  const pts=[];for(let i=0;i<=60;i++){const y=i/60;pts.push([x0+amp*shape(y),yb-y*Lc])}g+=`<g ${D}>${L(x0,yb,x0,yt,MU,1.2)}</g>`+PL(pts,B,4);
  const fixedB=K!==1;
  g+=fixedB?S.L(x0-30,yb,x0+30,yb,INK,3)+[...Array(6)].map((_,i)=>L(x0-30+i*12,yb,x0-38+i*12,yb+9,MU,1)).join(''):S.sup(x0,yb,'pin');
  if(K===1||K===0.7)g+=A(x0,yt-36,x0,yt-4,RD,2.4)+C(x0,yt,5,INK,'var(--bg)');if(K===0.5)g+=L(x0-30,yt,x0+30,yt,INK,3)+A(x0,yt-40,x0,yt-6,RD,2.4);if(K===2)g+=A(x0+amp,yt-40,x0+amp,yt-6,RD,2.4);
  const le=K*Lc,ys=K===2?yb:K===0.5?yb-Lc*0.25:K===0.7?yt+le:yb;const yl=Math.max(yt-40,ys-le);
  g+=L(x0+90,ys,x0+90,yl,AM,3)+L(x0+82,ys,x0+98,ys,AM,2)+L(x0+82,yl,x0+98,yl,AM,2)+T(x0+100,(ys+yl)/2,'KL = '+K+'L',{c:AM,k:1});
  return {svg:g,ro:[['K',String(K)],['Buckling load vs pinned–pinned',f(1/(K*K),2)+' ×']]}}},
{after:5,id:'crush',title:'Short columns crush, long columns buckle',cap:'A 30 mm solid steel bar, pinned at both ends (σ_y = 250 MPa). Short, it fails by squashing at A·σ_y = 177 kN. Long, it buckles at the much lower Euler load. The changeover is at about 0.67 m, where the two lines cross.',h:[320,520],
 c:[{k:'L',l:'Length',min:0.2,max:4,st:0.05,v:1.5,u:'m'}],
 draw:({v,W,nar})=>{const d=30,A0=Math.PI*d*d/4,I=Math.PI*d**4/64,E=200000,Psq=A0*250/1000,Pe=x=>Math.PI**2*E*I/(x*1000)**2/1000,Pc=Math.min(Psq,Pe(v.L)),bk=Pe(v.L)<Psq;let g='';
  const cx=nar?80:110,yb=nar?250:270,H=Math.min(nar?210:230,v.L*60+40),w=18;if(bk){const pts=[];for(let s=0;s<=1.0001;s+=0.05)pts.push([cx+30*Math.sin(Math.PI*s),yb-s*H]);g+=PL(pts,B,w)}else g+=`<path d="M${cx-w/2},${yb} Q${cx-w},${yb-H/2} ${cx-w/2},${yb-H} L${cx+w/2},${yb-H} Q${cx+w},${yb-H/2} ${cx+w/2},${yb}z" style="fill:var(--blue);fill-opacity:.6"/>`;
  g+=A(cx,yb-H-56,cx,yb-H-8,RD,3,11)+T(cx,yb+22,bk?'buckles':'crushes',{a:'middle',k:1,c:bk?RD:AM,s:13});
  const b=nar?{x:60,y:290,w:370,h:210}:{x:280,y:30,w:590,h:260},pe=[];for(let x=0.2;x<=4.001;x+=0.02)pe.push([x,Math.min(400,Pe(x))]);
  const pl=plot(b,[0,4],[0,400],[{pts:pe,c:MU,w:1.4,dash:1},{pts:[[0,Psq],[4,Psq]],c:MU,w:1.4,dash:1},{pts:pe.map(q=>[q[0],Math.min(q[1],Psq)]),c:RD,w:3}],{xt:[0,1,2,3,4],yt:[0,100,200,300,400],xl:'length (m)',yl:'capacity (kN)'});g+=pl.s+dot(pl.X(v.L),pl.Y(Pc),RD,6)+T(pl.X(3.9),pl.Y(Psq)-6,'squash load A σ_y',{a:'end',s:12,c:MU});
  return {svg:g,ro:[['Capacity',f(Pc,1)+' kN'],['Fails by',bk?'buckling (Euler)':'crushing (yield)'],['Slenderness L/r',f(v.L*1000/7.5,0)]]}}},
{after:6,id:'curve',title:'The column design curve',cap:'Failure stress against slenderness for steel (E = 200 GPa, σY = 250 MPa). Grey: squash and Euler. Blue: a realistic curve that allows for crookedness and residual stress. Real columns sit well below both lines near λc.',h:[320,360],
 c:[{k:'L',l:'Length',min:0.5,max:6,st:0.1,v:3,u:'m'},{k:'d',l:'Diameter',min:20,max:120,st:2,v:60,u:'mm'}],
 draw:({v,W,H,nar})=>{const E=200000,fy=250,lc=Math.PI*Math.sqrt(E/fy),eu=l=>Math.PI**2*E/l/l;const pr=l=>{const fe=eu(l),eta=0.0055*l,ph=(fy+(1+eta)*fe)/2;return ph-Math.sqrt(ph*ph-fy*fe)};
  const p1=[],p2=[],p3=[];for(let i=1;i<=150;i++){const l=250*i/150;p1.push([l,Math.min(400,eu(l))]);p3.push([l,pr(l)])}
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,250],[0,300],[{pts:[[0,fy],[250,fy]],c:MU,w:1.6,dash:1},{pts:p1,c:MU,w:1.8},{pts:p3,c:B,w:2.8}],{xt:[0,50,100,150,200,250],yt:[0,100,200,300],xl:'slenderness λ = L/r',yl:'failure stress (MPa)'});
  const lam=v.L*1000/(v.d/4);let g=pl.s+L(pl.X(lc),pl.Y(0),pl.X(lc),pl.Y(300),MU,1,D)+T(pl.X(lc)+4,pl.Y(285),'λc',{});
  const lp=Math.min(250,lam);g+=dot(pl.X(lp),pl.Y(pr(lp)),RD,6);const A0=Math.PI*v.d*v.d/4;
  return {svg:g,ro:[['Slenderness λ',f(lam,0)],['Euler stress',f(Math.min(eu(lam),9999),0)+' MPa'],['Realistic capacity',f(pr(lam)*A0/1000,1)+' kN'],['Ideal (min of Euler, squash)',f(Math.min(eu(lam),fy)*A0/1000,1)+' kN']]}}},
{after:6,id:'pcr',title:'Your turn: will this strut buckle?',cap:'A solid steel rod (E = 200 GPa) used as a strut. Work out I, the effective length KL and the Euler load π²EI/(KL)². Set your answer and check.',h:[260,300],
 c:[{k:'ans',l:'Your P_cr',min:0,max:600,st:1,v:100,u:'kN'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New strut',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [d,Lb,K]=PCQ[(v.k||0)%PCQ.length],I=Math.PI*d**4/64,P=Math.PI**2*200000*I/(K*Lb*1000)**2/1000,sq=Math.PI*d*d/4*250/1000;let g='';const nm=KS.find(q=>q[1]===K)[0];
  const cx=nar?70:100,yb=210,H=160;g+=L(cx,yb,cx,yb-H,B,Math.max(4,d*0.3))+T(cx+20,yb-H/2,'L = '+Lb+' m',{s:13});
  const tx=nar?170:260;['d = '+d+' mm, '+nm+' (K = '+K+')','Find the Euler buckling load.'].forEach((l,i)=>g+=T(tx,80+i*28,l,{s:nar?13.5:15,k:i===0,c:i?MU:INK}));
  let msg='';if(v.chk){const ok=Math.abs(v.ans-P)<=Math.max(1,0.04*P);msg=(ok?'<b>Right.</b> ':'<b>Not quite.</b> ')+`I = πd⁴/64 = ${f(I,0)} mm⁴; KL = ${K} × ${Lb*1000} = ${f(K*Lb*1000,0)} mm; P_cr = π² × 200,000 × ${f(I,0)} / ${f(K*Lb*1000,0)}² = ${f(P,1)} kN.${P>sq?` Note: that is above the squash load (${f(sq,0)} kN), so this short strut would yield first.`:''}`}
  return {svg:g,ro:[['Your answer',v.ans+' kN']],msg}}}];

/* ---------- Thin cylinders ---------- */
const WT=[[2,1000,120],[1.5,600,100],[5,800,150],[0.8,400,60]];
M.thin=[
{after:-1,id:'split',gate:true,title:'Test your guess',cap:'A small piece of the pipe wall. Pressure stretches it around the pipe (hoop stress, pd/2t) twice as hard as along it (longitudinal stress, pd/4t). A crack opens perpendicular to the larger stress, so it runs along the length.',h:[320,520],
 c:[{k:'p',l:'Pressure',min:0,max:10,st:0.5,v:4,u:'MPa'}],
 draw:({v,W,nar})=>{const d=500,t=10,sh=v.p*d/(2*t),sl=v.p*d/(4*t);let g='';const x0=nar?40:60,y0=nar?80:100,Lp=nar?380:440,Hp=90;
  g+=`<ellipse cx="${x0}" cy="${y0+Hp/2}" rx="18" ry="${Hp/2}" style="fill:var(--blue);fill-opacity:.12;stroke:var(--ink);stroke-width:1.6"/>`+L(x0,y0,x0+Lp,y0,INK,1.6)+L(x0,y0+Hp,x0+Lp,y0+Hp,INK,1.6)+`<ellipse cx="${x0+Lp}" cy="${y0+Hp/2}" rx="18" ry="${Hp/2}" style="fill:var(--blue);fill-opacity:.2;stroke:var(--ink);stroke-width:1.6"/>`;
  const ex=x0+Lp*0.45,ey=y0+18,es=36;g+=R(ex,ey,es,es,AM,0.5,AM,1.4);const kh=Math.min(60,sh*0.3),kl=Math.min(60,sl*0.3);if(v.p>0)g+=A(ex+es/2,ey,ex+es/2,ey-kh,RD,2.8,10)+A(ex+es/2,ey+es,ex+es/2,ey+es+kh,RD,2.8,10)+A(ex,ey+es/2,ex-kl,ey+es/2,B,2.8,10)+A(ex+es,ey+es/2,ex+es+kl,ey+es/2,B,2.8,10)+T(ex+es/2+8,ey-kh+4,'σ_h = '+f(sh,0),{c:RD,s:12,k:1})+T(ex+es+kl+6,ey+es/2+4,'σ_l = '+f(sl,0),{c:B,s:12,k:1});
  if(v.p>=6)g+=PL([[x0+Lp*0.2,y0+Hp*0.55],[x0+Lp*0.35,y0+Hp*0.5],[x0+Lp*0.5,y0+Hp*0.58],[x0+Lp*0.7,y0+Hp*0.52]],RD,3)+T(x0+Lp*0.45,y0+Hp+26,'the crack runs along the pipe',{a:'middle',c:RD,k:1,s:13});
  if(!nar)g+=T(560,80,'d = 500 mm, t = 10 mm',{s:14,c:MU})+T(560,108,'hoop: pd/2t = '+f(sh,0)+' MPa',{s:15,c:RD,k:1})+T(560,134,'longitudinal: pd/4t = '+f(sl,0)+' MPa',{s:15,c:B,k:1})+T(560,170,'Hoop is always twice as big.',{s:14,c:MU});
  return {svg:g,ro:[['Hoop stress',f(sh,0)+' MPa'],['Longitudinal stress',f(sl,0)+' MPa']],msg:v.p>=6?'<b>Lengthwise.</b> The hoop stress, pulling the wall apart around the circumference, is twice the longitudinal stress, so the wall tears along a line parallel to the axis. Split sausages show the same thing.':''}}},
{after:0,id:'lame',title:'When is a wall thin?',cap:'The exact (Lamé) hoop stress through the wall of a pressurised cylinder, compared with the thin-wall average pd/2t (dashed). Thicken the wall and the inner surface works much harder than the formula says.',h:[300,340],
 c:[{k:'r',l:'Wall t / diameter d',min:0.01,max:0.3,st:0.01,v:0.05}],
 draw:({v,W,H,nar})=>{const p=10,ri=50,t=v.r*2*ri,ro=ri+t,lam=r=>p*ri*ri/(ro*ro-ri*ri)*(1+ro*ro/(r*r)),thin=p*2*ri/(2*t);const pts=[];for(let i=0;i<=40;i++){const r=ri+t*i/40;pts.push([(r-ri)/t,lam(r)])}
  const mx=Math.max(lam(ri),thin)*1.15;const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,1],[0,mx],[{pts,c:B,w:2.8,fill:1,op:0.12},{pts:[[0,thin],[1,thin]],c:RD,w:2,dash:1}],{xt:[0,0.5,1],xf:t=>t===0?'inner':t===1?'outer':'mid',yt:[0,+(mx/2).toFixed(0),+mx.toFixed(0)],xl:'through the wall',yl:'hoop stress (MPa)'});
  const err=100*(lam(ri)-thin)/lam(ri);
  return {svg:pl.s,ro:[['Max (inner surface)',f(lam(ri),1)+' MPa'],['Thin-wall estimate',f(thin,1)+' MPa'],['Thin formula underestimates by',f(err,1)+'%']],msg:v.r<=0.05?'Thin-wall theory is fine here (t ≤ d/20).':'<b>Thick wall:</b> use Lamé\'s equations.'}}},
{after:1,id:'half',title:'Half a cylinder in equilibrium',cap:'Cut the pipe in half. Pressure pushes the half outwards with a net force p × d × L (the projected area); the two cut walls, each t thick, hold it back with the hoop stress.',h:[320,360],
 c:[{k:'p',l:'Pressure',min:0.5,max:5,st:0.1,v:2,u:'MPa'},{k:'t',l:'Wall',min:4,max:30,st:1,v:10,u:'mm'}],
 draw:({v,W,H})=>{const d=1000,sh=v.p*d/(2*v.t);const cx=W/2,cy=H/2+60,r=120,tw=Math.max(4,v.t*0.8);let g='';
  let o='',i2='';for(let a=180;a<=360;a+=4){o+=`${cx+(r+tw)*Math.cos(a*RAD)},${cy+(r+tw)*Math.sin(a*RAD)} `;i2=`${cx+r*Math.cos(a*RAD)},${cy+r*Math.sin(a*RAD)} `+i2}
  g+=`<polygon points="${o}${i2}" style="fill:var(--amber);fill-opacity:.4;stroke:var(--ink);stroke-width:1.5"/>`;
  for(let a=200;a<=340;a+=20){const x=cx+r*Math.cos(a*RAD),y=cy+r*Math.sin(a*RAD);g+=A(x+(-Math.cos(a*RAD))*-0,y,x+Math.cos(a*RAD)*0,y,B,1)+A(cx+(r-40)*Math.cos(a*RAD),cy+(r-40)*Math.sin(a*RAD),x-Math.cos(a*RAD)*3,y-Math.sin(a*RAD)*3,B,1.6,7)}
  const s=Math.min(70,sh*0.5);[cx-r-tw/2,cx+r+tw/2].forEach(x=>g+=A(x,cy+4,x,cy+4+s,RD,3));
  g+=T(cx,cy-r-tw-14,'net pressure force p·d·L',{a:'middle',c:B,k:1})+T(cx-r-20,cy+30+s,'σh · t · L',{a:'end',c:RD,k:1})+T(cx+r+20,cy+30+s,'σh · t · L',{c:RD,k:1});
  return {svg:g,ro:[['Hoop stress pd/2t (d = 1 m)',f(sh,1)+' MPa'],['Force per metre on the cut',f(v.p*d,0)+' N/mm']]}}},
{after:2,id:'wall',title:'Your turn: how thick must the wall be?',cap:'Hoop stress governs, so set pd/2t equal to the allowable stress and solve for t. Round up to a whole millimetre, then check.',h:[250,300],
 c:[{k:'t',l:'Your wall t',min:1,max:40,st:1,v:5,u:'mm'}],act:{chk:{l:'Check',f:v=>{v.chk=1}},nw:{l:'New vessel',f:v=>{v.k=(v.k||0)+1;v.chk=0}}},
 draw:({v,W,nar})=>{const [p,d,sa]=WT[(v.k||0)%WT.length],tm=p*d/(2*sa),sh=p*d/(2*v.t);let g='';const cx=nar?90:120,cy=120,R0=nar?70:80,tw=Math.max(2,v.t*2);g+=C(cx,cy,R0,sh<=sa?TL:RD,'none',tw)+T(cx,cy+4,'d = '+d,{a:'middle',s:12});
  const tx=nar?190:260;['p = '+p+' MPa, allowable '+sa+' MPa','your t gives σ_h = '+f(sh,1)+' MPa'].forEach((l,i)=>g+=T(tx,80+i*30,l,{s:nar?13.5:15,k:i===1,c:i===1?(sh<=sa?TL:RD):INK}));
  let msg='';if(v.chk){const best=Math.ceil(tm-1e-9);msg=v.t===best?`<b>Exactly right.</b> t = pd/(2σ) = ${p} × ${d} / (2 × ${sa}) = ${f(tm,2)} mm → ${best} mm.`:v.t>best?`<b>Safe but heavy.</b> t = ${f(tm,2)} mm is enough, so ${best} mm.`:`<b>Too thin:</b> σ_h = ${f(sh,1)} MPa. t ≥ pd/(2σ) = ${f(tm,2)} mm → ${best} mm.`}
  return {svg:g,ro:[['Hoop / allowable',f(sh/sa*100,0)+'%']],msg}}},
{after:4,id:'grow',title:'Fatter, hardly longer',cap:'A steel pipe (d = 1 m, t = 10 mm) under pressure, deformation hugely exaggerated. The hoop stress stretches it around; Poisson\'s effect of the hoop stress shortens it along its length, almost cancelling the longitudinal stretch. So the diameter grows about four times as much, in strain, as the length.',h:[320,440],
 c:[{k:'p',l:'Pressure',min:0,max:4,st:0.1,v:2,u:'MPa'}],
 draw:({v,W,nar})=>{const E=200000,nu=0.3,sh=v.p*1000/20,sl=sh/2,eh=(sh-nu*sl)/E,el=(sl-nu*sh)/E,X=600;let g='';const x0=nar?40:50,y0=nar?70:80,Lp=nar?300:380,Hp=100;
  g+=R(x0,y0,Lp,Hp,MU,0.08,MU,1.2).replace('stroke-width:1.2','stroke-width:1.2;stroke-dasharray:5 4');const dH=Hp*eh*X,dL=Lp*el*X;g+=R(x0,y0-dH/2,Lp+dL,Hp+dH,B,0.15,B,2);
  g+=T(x0+Lp+dL+8,y0+Hp/2+4,'+'+f(el*1e6,0)+' µε along',{s:12,c:B,k:1})+T(x0+Lp/2,y0-dH/2-8,'+'+f(eh*1e6,0)+' µε around',{a:'middle',s:12,c:RD,k:1})+T(x0,y0+Hp+dH/2+24,'dashed: unpressurised; drawn '+X+'× exaggerated',{s:11,c:MU});
  const tx=nar?20:590,ty=nar?260:90;['ε_h = (σ_h − νσ_l)/E = (1 − 0.15)σ_h/E','ε_l = (σ_l − νσ_h)/E = (0.5 − 0.3)σ_h/E','ratio ε_h / ε_l = 0.85 / 0.2 = 4.25'].forEach((l,i)=>g+=T(tx,ty+i*28,l,{s:nar?13:14.5,k:i===2}));
  return {svg:g,ro:[['Diameter grows',f(eh*1000,3)+' mm'],['Every metre of length grows',f(el*1000,3)+' mm'],['Volume strain 2ε_h + ε_l',f((2*eh+el)*1e6,0)+' µε']]}}},
{after:5,id:'water',title:'Why proof tests use water, not air',cap:'Energy stored when a 100 litre vessel is pressurised. Water is nearly incompressible, so very little energy goes in: if the vessel fails, it leaks. Air, being compressible, stores thousands of times more, and a failure is an explosion.',h:[300,400],
 c:[{k:'p',l:'Test pressure',min:0.5,max:10,st:0.5,v:3,u:'MPa'}],
 draw:({v,W,nar})=>{const V=0.1,p=v.p*1e6,Ew=p*p*V/(2*2.2e9),Ea=(p+1e5)*V*Math.log((p+1e5)/1e5);let g='';const bx=nar?110:180,bw=nar?300:560,lg=x=>Math.max(0,Math.log10(x))/7;
  [['Water',Ew,B],['Air',Ea,RD]].forEach(([n,e,c],i)=>{const y=60+i*80;g+=T(bx-10,y+20,n,{a:'end',k:1,s:15})+R(bx,y,bw*lg(e),32,c,0.55,c,1)+T(bx+bw*lg(e)+8,y+22,f(e/1000>=1?e/1000:e,e/1000>=1?0:1)+(e/1000>=1?' kJ':' J'),{s:13,k:1})});
  for(let k=0;k<=7;k++)g+=L(bx+bw*k/7,40,bx+bw*k/7,230,'var(--line)',1)+T(bx+bw*k/7,250,'10'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][k],{a:'middle',s:11,c:MU});g+=T(bx,272,'energy (J), log scale',{s:11,c:MU});
  return {svg:g,ro:[['Water',f(Ew,1)+' J'],['Air',f(Ea/1000,0)+' kJ'],['Air ÷ water',f(Ea/Ew,0)+'×']]}}},
{after:6,id:'impact',title:'Suddenly applied and dropped loads',cap:'A 1 kN weight on a 2 m steel bar (A = 100 mm²). Lowered gently, the stress is W/A. Released suddenly from contact, it doubles. Dropped from a height h, the bar must absorb the extra energy Wh as strain energy, and the stress can be many times larger.',h:[320,440],
 c:[{k:'h',l:'Drop height',min:0,max:50,st:1,v:5,u:'mm'}],
 draw:({v,W,nar})=>{const Wt=1000,A0=100,Lb=2000,E=200000,s0=Wt/A0,s=s0*(1+Math.sqrt(1+2*v.h*A0*E/(Wt*Lb)));let g='';const cx=nar?80:110;g+=L(cx-40,40,cx+40,40,INK,3)+L(cx,40,cx,230,B,6)+L(cx-30,230,cx+30,230,INK,3)+R(cx-24,230-38-v.h*2.2,48,30,AM,0.6,AM,1.4)+T(cx+30,230-20-v.h*2.2,'1 kN',{s:12,k:1});if(v.h>0)g+=L(cx+34,230,cx+34,230-v.h*2.2,MU,1.2,D)+T(cx+40,230-v.h*1.1,'h = '+v.h+' mm',{s:11,c:MU});
  const b=nar?{x:60,y:270,w:370,h:150}:{x:260,y:40,w:600,h:240},bars=[['gentle',s0,MU],['sudden (h = 0)',2*s0,AM],['dropped',s,RD]],mx=Math.max(250,s*1.1);
  bars.forEach(([n,val,c],i)=>{const y=b.y+i*(b.h/3);g+=T(b.x,y+16,n,{s:13,k:i===2})+R(b.x+(nar?110:130),y+2,(b.w-(nar?170:200))*Math.min(1,val/mx),20,c,0.6,c,1)+T(b.x+(nar?116:136)+(b.w-(nar?170:200))*Math.min(1,val/mx),y+17,f(val,0)+' MPa',{s:12,k:1})});
  return {svg:g,ro:[['Static stress W/A',s0+' MPa'],['With the drop',f(s,0)+' MPa'],['Impact factor',f(s/s0,1)+'×']],msg:s>250?'<b>Above yield (250 MPa).</b> A drop of only '+v.h+' mm yields a bar that could carry the weight forever if lowered gently.':''}}}];

}
