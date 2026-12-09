/* Purpose-built figures: Strength of Materials */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const stack=(nar,W,H)=>nar?[{x:60,y:30,w:W-90,h:(H-110)/2},{x:60,y:30+(H-110)/2+50,w:W-90,h:(H-110)/2}]:[{x:70,y:30,w:W/2-110,h:H-80},{x:W/2+60,y:30,w:W/2-110,h:H-80}];

/* ---------- Stress–strain ---------- */
const eng=e=>{const E=200000,sy=250,su=410;if(e<=sy/E)return E*e;if(e<=0.02)return sy;if(e<=0.2){const u=(e-0.02)/0.18;return sy+(su-sy)*(1-(1-u)**2)}return su-(su-330)*((e-0.2)/0.1)**1.6};
const tru=e=>e<=0.2?eng(e)*(1+e):eng(0.2)*1.2+(e-0.2)*2600;
M.tensile=[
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
  return {svg:g,ro:[['Engineering stress',f(eng(e),0)+' MPa'],['True stress',f(tru(e),0)+' MPa'],['Region',e<0.00125?'elastic':e<0.02?'yield plateau':e<0.2?'strain hardening':'necking']]}}}];

/* ---------- Thermal ---------- */
M.thermal=[
{after:0,id:'bimetal',title:'A bimetallic strip',cap:'Brass (top) expands more than steel (bottom). Bonded together, they cannot both have their free length, so the strip curls towards the steel. Thermostats and old kettle switches work this way. Curvature is exaggerated.',h:[280,300],
 c:[{k:'dT',l:'Temperature rise',min:-100,max:200,st:5,v:80,u:'°C'}],
 draw:({v,W,H})=>{const da=(19-12)*1e-6,h=1,Ls=100,k=1.5*da*v.dT/h,kv=-k*400;let g='';const cx=W/2,y0=H/2+40,len=(W-120);
  const pts=(off)=>{const p=[];for(let i=0;i<=60;i++){const s=-len/2+len*i/60;if(Math.abs(kv)<1e-6){p.push([cx+s,y0+off])}else{const Rr=1/(kv/len*2),th=s/Rr;p.push([cx+(Rr-off)*Math.sin(th),y0-(Rr-(Rr-off)*Math.cos(th))])}}return p};
  const top=pts(-10),mid=pts(0),bot=pts(10);g+=P([...top,...mid.slice().reverse()],AM,0.55,AM,1)+P([...mid,...bot.slice().reverse()],MU,0.45,MU,1);
  g+=T(cx,y0-50,'brass (α = 19 × 10⁻⁶)',{a:'middle',c:AM,k:1})+T(cx,y0+44,'steel (α = 12 × 10⁻⁶)',{a:'middle'});
  return {svg:g,ro:[['Curvature (100 mm strip, 1 mm thick)',f(k*1000,3)+' 1/m'],['Tip deflection of a 100 mm strip',f(k*Ls*Ls/2,3)+' mm'],['Bends towards',v.dT>=0?'steel (lower α)':'brass']]}}},
{after:6,id:'bolt',title:'Bolt and sleeve',cap:'A 20 mm steel bolt through an aluminium sleeve (20 mm bore, 40 mm outside), snug at room temperature. Heating makes the aluminium want to grow more: the bolt is stretched and the sleeve squeezed by the same force.',h:[300,360],
 c:[{k:'dT',l:'Temperature rise',min:0,max:150,st:5,v:100,u:'°C'}],
 draw:({v,W,H,nar})=>{const As=Math.PI*100,Aa=Math.PI*(400-100),Es=200000,Ea=70000,Pf=(23e-6-12e-6)*v.dT/(1/(As*Es)+1/(Aa*Ea));let g='';
  const x0=nar?40:150,x1=W-(nar?40:150),cy=H/2;g+=R(x0+30,cy-50,x1-x0-60,100,AM,0.3,INK)+R(x0,cy-14,x1-x0,28,MU,0.5,INK);
  g+=R(x0-12,cy-34,14,68,MU,0.8,INK)+R(x1-2,cy-34,14,68,MU,0.8,INK);g+=T((x0+x1)/2,cy-62,'aluminium sleeve: compression',{a:'middle',c:AM,k:1})+T((x0+x1)/2,cy+5,'steel bolt: tension',{a:'middle',k:1});
  const s=Math.min(70,Pf/300);g+=A(x0+30,cy+70,x0+30+s,cy+70,RD,2.4)+A(x1-30,cy+70,x1-30-s,cy+70,RD,2.4)+T((x0+x1)/2,cy+76,`P = ${f(Pf/1000,2)} kN`,{a:'middle',c:RD,k:1});
  return {svg:g,ro:[['Bolt stress',f(Pf/As,1)+' MPa tension'],['Sleeve stress',f(Pf/Aa,1)+' MPa compression']]}}}];

/* ---------- Shear force & bending moment ---------- */
const BM={L:8,a:3,P:30,w:4};BM.RB=(BM.P*BM.a+BM.w*BM.L*BM.L/2)/BM.L;BM.RA=BM.P+BM.w*BM.L-BM.RB;
const Vx=x=>BM.RA-BM.w*x-(x>BM.a?BM.P:0),Mx=x=>BM.RA*x-BM.w*x*x/2-(x>BM.a?BM.P*(x-BM.a):0);
M.beam=[
{after:1,id:'cut',title:'Cut the beam anywhere',cap:'An 8 m beam with 4 kN/m and 30 kN at 3 m. Slide the cut: the left piece must be in equilibrium, so the shear V and moment M at the cut are whatever balances everything to its left.',h:[330,380],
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
{after:4,id:'area',title:'Moment = area under the shear diagram',cap:'Top: shear force. The shaded area up to x equals the bending moment at x (bottom). Where V crosses zero, M stops rising: that is the maximum.',h:[340,520],
 c:[{k:'x',l:'Position',min:0,max:8,st:0.1,v:3,u:'m'}],
 draw:({v,W,H,nar})=>{const [b1,b2]=nar?stack(true,W,H):[{x:70,y:20,w:W-110,h:(H-80)/2},{x:70,y:20+(H-80)/2+40,w:W-110,h:(H-80)/2}];
  const pv=[],pm=[],pa=[];for(let i=0;i<=160;i++){const x=BM.L*i/160;pv.push([x,Vx(x)]);pm.push([x,Mx(x)]);if(x<=v.x)pa.push([x,Vx(x)])}
  const p1=plot(b1,[0,8],[-40,40],[{pts:pa.length?pa:[[0,0]],c:B,w:0.1,fill:1,op:0.3},{pts:pv,c:B,w:2.4}],{xt:[0,2,4,6,8],yt:[-40,0,40],yl:'V (kN)'});
  const p2=plot(b2,[0,8],[0,90],[{pts:pm,c:RD,w:2.4}],{xt:[0,2,4,6,8],yt:[0,45,90],xl:'x (m)',yl:'M (kN·m)'});
  return {svg:p1.s+p2.s+L(p1.X(v.x),p1.Y(40),p1.X(v.x),p1.Y(-40),MU,1,D)+dot(p2.X(v.x),p2.Y(Mx(v.x))),ro:[['Area under V from 0 to x',f(Mx(v.x),2)+' kN·m'],['M(x)',f(Mx(v.x),2)+' kN·m'],['V(x)',f(Vx(v.x),2)+' kN']]}}}];

/* ---------- Shear stress ---------- */
const SEC={rect:[[0,150,0,300]],I:[[0,150,280,300],[70,80,20,280],[0,150,0,20]]};
const secQ=(k,yc)=>{let A=0,Q=0,I=0,Ab=0,Qn=0;const H=300,yb=150;SEC[k].forEach(([x0,x1,y0,y1])=>{const b=x1-x0;I+=b*(y1-y0)**3/12+b*(y1-y0)*((y0+y1)/2-yb)**2;const lo=Math.max(y0,yc),hi=y1;if(hi>lo){Q+=b*(hi-lo)*((hi+lo)/2-yb)}});
  let w=0;SEC[k].forEach(([x0,x1,y0,y1])=>{if(yc>=y0&&yc<=y1)w=Math.max(w,x1-x0)});return{Q,I,b:w}};
M.shear=[
{after:2,id:'q',title:'Q: the area beyond the cut',cap:'Shaded: the area above the cut. Q is that area times the distance of its centroid from the neutral axis. τ = VQ/Ib follows the same pattern, except where the width b jumps at the web of an I-beam.',h:[330,560],
 c:[{k:'s',l:'Section',opts:[['rect','Rectangle'],['I','I-beam']],v:'rect'},{k:'y',l:'Cut height',min:0,max:300,st:2,v:200,u:'mm'}],
 draw:({v,W,H,nar})=>{const V=60000;let g='';const sc=0.9,ox=nar?W/2-70:90,oy=nar?300:H-30,Y=y=>oy-y*sc;
  SEC[v.s].forEach(([x0,x1,y0,y1])=>{g+=R(ox+x0*sc,Y(y1),(x1-x0)*sc,(y1-y0)*sc,MU,0.15,INK);const lo=Math.max(y0,v.y);if(y1>lo)g+=R(ox+x0*sc,Y(y1),(x1-x0)*sc,(y1-lo)*sc,B,0.45,B,1)});
  g+=L(ox-20,Y(v.y),ox+150*sc+20,Y(v.y),RD,2)+T(ox+150*sc+24,Y(v.y)+4,'cut',{c:RD})+L(ox-14,Y(150),ox+150*sc+14,Y(150),TL,1.5,D);
  const b=nar?{x:60,y:20,w:W-100,h:230}:{x:420,y:20,w:430,h:H-60};const pts=[];for(let i=0;i<=150;i++){const yc=300*i/150,q=secQ(v.s,yc);pts.push([q.b?V*q.Q/(q.I*q.b):0,yc])}
  const tm=Math.max(...pts.map(p=>p[0]))*1.1;const pl=plot(b,[0,tm],[0,300],[{pts,c:B,w:2.4,fill:1,op:0.12}],{yt:[0,150,300],xl:'τ (MPa)',yl:'height (mm)',xt:[0,+(tm/2).toFixed(1),+tm.toFixed(1)]});
  const q=secQ(v.s,v.y),tau=q.b?V*q.Q/(q.I*q.b):0;g+=pl.s+dot(pl.X(tau),pl.Y(v.y));
  return {svg:g,ro:[['Q above the cut',f(q.Q/1e3,0)+' × 10³ mm³'],['Width b at the cut',f(q.b,0)+' mm'],['τ at the cut (V = 60 kN)',f(tau,2)+' MPa']]}}},
{after:5,id:'nails',title:'Nail spacing from shear flow',cap:'Two 100 × 100 mm timbers nailed into a 100 × 200 mm beam. Shear flow q = VQ/I is the force per millimetre the nails must carry along the joint; spacing = nail capacity / q.',h:[260,300],
 c:[{k:'V',l:'Shear force',min:1,max:20,st:0.5,v:4,u:'kN'},{k:'Fn',l:'Per nail',min:0.5,max:2,st:0.1,v:1.2,u:'kN'}],
 draw:({v,W,H,nar})=>{const I=100*200**3/12,Q=100*100*50,q=v.V*1000*Q/I,sp=v.Fn*1000/q;let g='';const x0=30,x1=W-30,y0=H/2-50,hh=100;
  g+=R(x0,y0,x1-x0,hh/2,AM,0.3,INK)+R(x0,y0+hh/2,x1-x0,hh/2,AM,0.2,INK);const px=(x1-x0)/1500;
  for(let x=sp/2;x<1500;x+=sp){g+=L(x0+x*px,y0+6,x0+x*px,y0+hh-6,INK,2)+C(x0+x*px,y0+6,3,INK,'var(--ink)')}
  g+=T(x0,y0+hh+24,'1.5 m of beam',{});return {svg:g,ro:[['Shear flow q',f(q,1)+' N/mm'],['Nail spacing',f(sp,1)+' mm'],['Nails per metre',f(1000/sp,1)]]}}}];

/* ---------- Torsion ---------- */
M.torsion=[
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
  return {svg:pl.s+dot(pl.X(v.k),pl.Y(wr(v.k)*100),TL),ro:[['Outer diameter vs solid',f(dr(v.k),3)+' ×'],['Weight vs solid',f(wr(v.k)*100,1)+'%'],['Saving',f(100-wr(v.k)*100,1)+'%']]}}}];

/* ---------- Mohr ---------- */
M.mohr=[
{after:1,id:'curves',title:'Stresses on every plane',cap:'As the plane turns through θ, σ (blue) and τ (red) trace out sinusoids with period 180°. Principal planes are where τ = 0; there σ is at its largest and smallest. Maximum shear is 45° away.',h:[320,360],
 c:[{k:'sx',l:'σx',min:-150,max:150,st:5,v:80,u:'MPa'},{k:'sy',l:'σy',min:-150,max:150,st:5,v:-40,u:'MPa'},{k:'tx',l:'τxy',min:-100,max:100,st:5,v:50,u:'MPa'},{k:'t',l:'θ',min:0,max:180,st:1,v:20,u:'°'}],
 draw:({v,W,H,nar})=>{const c=(v.sx+v.sy)/2,d=(v.sx-v.sy)/2,sn=t=>c+d*Math.cos(2*t*RAD)+v.tx*Math.sin(2*t*RAD),ts=t=>-d*Math.sin(2*t*RAD)+v.tx*Math.cos(2*t*RAD);
  const p1=[],p2=[];for(let i=0;i<=180;i++){p1.push([i,sn(i)]);p2.push([i,ts(i)])}const Rr=Math.hypot(d,v.tx),lim=Math.max(50,Math.ceil((Math.abs(c)+Rr)/50)*50);
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,180],[-lim,lim],[{pts:p1,c:B,w:2.4},{pts:p2,c:RD,w:2.4}],{xt:[0,45,90,135,180],yt:[-lim,0,lim],xl:'θ (°)',yl:'MPa'});
  let g=pl.s+L(pl.X(v.t),pl.Y(lim),pl.X(v.t),pl.Y(-lim),MU,1,D)+dot(pl.X(v.t),pl.Y(sn(v.t)),B)+dot(pl.X(v.t),pl.Y(ts(v.t)),RD);
  const tp=((Math.atan2(2*v.tx,v.sx-v.sy)/2/RAD)+180)%180;g+=dot(pl.X(tp),pl.Y(sn(tp)),TL,6)+T(pl.X(tp)+6,pl.Y(sn(tp))-10,'σ₁',{c:TL,k:1});
  return {svg:g,ro:[['σ on this plane',f(sn(v.t),1)+' MPa'],['τ on this plane',f(ts(v.t),1)+' MPa'],['σ₁ at θ',f(tp,1)+'°']]}}},
{after:7,id:'fail',title:'Will it yield? Tresca and von Mises',cap:'The principal stresses (σ₁, σ₂) plotted against two yield criteria for σY = 250 MPa. Inside the hexagon (Tresca) or ellipse (von Mises) the material stays elastic. Von Mises is a little less conservative and matches ductile metals better.',h:[360,460],
 c:[{k:'sx',l:'σx',min:-250,max:250,st:5,v:120,u:'MPa'},{k:'sy',l:'σy',min:-250,max:250,st:5,v:-60,u:'MPa'},{k:'tx',l:'τxy',min:-150,max:150,st:5,v:60,u:'MPa'}],
 draw:({v,W,H,nar})=>{const sy=250,c=(v.sx+v.sy)/2,Rr=Math.hypot((v.sx-v.sy)/2,v.tx),s1=c+Rr,s2=c-Rr;const sz=Math.min(W,H)-60,b={x:(W-sz)/2,y:20,w:sz,h:sz-20},lim=320;
  const vm=[];for(let i=0;i<=120;i++){const a=i/120*2*Math.PI,u=Math.cos(a),w=Math.sin(a),k=sy/Math.sqrt(u*u-u*w+w*w);vm.push([k*u,k*w])}
  const tr=[[sy,0],[sy,sy],[0,sy],[-sy,0],[-sy,-sy],[0,-sy],[sy,0]];
  const pl=plot(b,[-lim,lim],[-lim,lim],[{pts:tr,c:RD,w:2},{pts:vm,c:B,w:2.4}],{xt:[-250,0,250],yt:[-250,250],xl:'σ₁',yl:'σ₂'});
  const svm=Math.sqrt(s1*s1-s1*s2+s2*s2),str=Math.max(Math.abs(s1),Math.abs(s2),Math.abs(s1-s2));
  return {svg:pl.s+dot(pl.X(s1),pl.Y(s2),svm>sy?RD:TL,7)+T(pl.X(-300),pl.Y(290),'Tresca',{c:RD,k:1})+T(pl.X(150),pl.Y(290),'von Mises',{c:B,k:1}),
   ro:[['σ₁, σ₂',f(s1,1)+', '+f(s2,1)+' MPa'],['von Mises stress',f(svm,1)+' MPa (FoS '+f(sy/svm,2)+')'],['Tresca equivalent',f(str,1)+' MPa (FoS '+f(sy/str,2)+')']],msg:svm>sy?'<b>Outside the ellipse:</b> the material yields.':''}}}];

/* ---------- Deflection ---------- */
M.deflection=[
{after:1,id:'chain',title:'Integrate four times',cap:'For a simply supported 6 m beam with 5 kN/m: load, shear, moment, slope and deflection, each the integral of the one above. The supports fix the constants: M = 0 and y = 0 at both ends.',h:[460,600],
 c:[{k:'x',l:'Position',min:0,max:6,st:0.1,v:2,u:'m'}],
 draw:({v,W,H,nar})=>{const Lb=6,w=5,EI=20000,F=[x=>-w,x=>w*Lb/2-w*x,x=>w*x/2*(Lb-x),x=>(w*Lb*x*x/4-w*x**3/6-w*Lb**3/24)/EI*1000,x=>(w*Lb*x**3/12-w*x**4/24-w*Lb**3*x/24)/EI*1000],nm=['load w','shear V','moment M','slope (mrad)','deflection (mm)'],cs=[MU,B,RD,AM,TL];
  let g='';const hh=(H-20)/5;F.forEach((fn,i)=>{const pts=[];for(let k=0;k<=60;k++){const x=Lb*k/60;pts.push([x,fn(x)])}const ys=pts.map(p=>p[1]),mx=Math.max(...ys.map(Math.abs),1e-9);
   const b={x:nar?60:150,y:10+i*hh,w:W-(nar?80:230),h:hh-22};const pl=plot(b,[0,6],[-mx*1.1,mx*1.1],[{pts,c:cs[i],w:2.4,fill:1,op:0.1}],{});g+=pl.s+T(nar?8:20,b.y+b.h/2+4,nm[i],{k:1,c:cs[i]})+dot(pl.X(v.x),pl.Y(fn(v.x)),cs[i],4);
   g+=T(b.x+b.w+6,pl.Y(fn(v.x))+4,f(fn(v.x),2),{})});
  return {svg:g,ro:[['Deflection here',f(F[4](v.x),3)+' mm'],['Max (mid-span)',f(F[4](3),3)+' mm']]}}},
{after:4,id:'super',title:'Superposition',cap:'A 6 m beam (EI = 20 000 kN·m²) with a central point load and a UDL. The deflected shapes from each load alone (dashed) simply add to give the total (solid).',h:[300,340],
 c:[{k:'P',l:'Point load',min:0,max:60,st:5,v:20,u:'kN'},{k:'w',l:'UDL',min:0,max:20,st:1,v:5,u:'kN/m'}],
 draw:({v,W,H,nar})=>{const Lb=6,EI=20000,yP=x=>{const a=x<=3?x:6-x;return -v.P*a*(3*Lb*Lb-4*a*a)/(48*EI)*1000},yw=x=>-v.w*x*(Lb**3-2*Lb*x*x+x**3)/(24*EI)*1000;
  const p1=[],p2=[],p3=[];for(let i=0;i<=60;i++){const x=6*i/60;p1.push([x,yP(x)]);p2.push([x,yw(x)]);p3.push([x,yP(x)+yw(x)])}const mn=Math.min(-1,...p3.map(p=>p[1]))*1.15;
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,6],[mn,0.5],[{pts:p1,c:RD,w:2,dash:1},{pts:p2,c:B,w:2,dash:1},{pts:p3,c:INK,w:3}],{xt:[0,3,6],xl:'x (m)',yl:'deflection (mm)',yt:[Math.round(mn),0]});
  return {svg:pl.s,ro:[['From P alone',f(yP(3),2)+' mm'],['From w alone',f(yw(3),2)+' mm'],['Total at mid-span',f(yP(3)+yw(3),2)+' mm']]}}}];

/* ---------- Buckling ---------- */
M.buckling=[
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
{after:6,id:'curve',title:'The column design curve',cap:'Failure stress against slenderness for steel (E = 200 GPa, σY = 250 MPa). Grey: squash and Euler. Blue: a realistic curve that allows for crookedness and residual stress. Real columns sit well below both lines near λc.',h:[320,360],
 c:[{k:'L',l:'Length',min:0.5,max:6,st:0.1,v:3,u:'m'},{k:'d',l:'Diameter',min:20,max:120,st:2,v:60,u:'mm'}],
 draw:({v,W,H,nar})=>{const E=200000,fy=250,lc=Math.PI*Math.sqrt(E/fy),eu=l=>Math.PI**2*E/l/l;const pr=l=>{const fe=eu(l),eta=0.0055*l,ph=(fy+(1+eta)*fe)/2;return ph-Math.sqrt(ph*ph-fy*fe)};
  const p1=[],p2=[],p3=[];for(let i=1;i<=150;i++){const l=250*i/150;p1.push([l,Math.min(400,eu(l))]);p3.push([l,pr(l)])}
  const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,250],[0,300],[{pts:[[0,fy],[250,fy]],c:MU,w:1.6,dash:1},{pts:p1,c:MU,w:1.8},{pts:p3,c:B,w:2.8}],{xt:[0,50,100,150,200,250],yt:[0,100,200,300],xl:'slenderness λ = L/r',yl:'failure stress (MPa)'});
  const lam=v.L*1000/(v.d/4);let g=pl.s+L(pl.X(lc),pl.Y(0),pl.X(lc),pl.Y(300),MU,1,D)+T(pl.X(lc)+4,pl.Y(285),'λc',{});
  const lp=Math.min(250,lam);g+=dot(pl.X(lp),pl.Y(pr(lp)),RD,6);const A0=Math.PI*v.d*v.d/4;
  return {svg:g,ro:[['Slenderness λ',f(lam,0)],['Euler stress',f(Math.min(eu(lam),9999),0)+' MPa'],['Realistic capacity',f(pr(lam)*A0/1000,1)+' kN'],['Ideal (min of Euler, squash)',f(Math.min(eu(lam),fy)*A0/1000,1)+' kN']]}}}];

/* ---------- Thin cylinders ---------- */
M.thin=[
{after:1,id:'half',title:'Half a cylinder in equilibrium',cap:'Cut the pipe in half. Pressure pushes the half outwards with a net force p × d × L (the projected area); the two cut walls, each t thick, hold it back with the hoop stress.',h:[320,360],
 c:[{k:'p',l:'Pressure',min:0.5,max:5,st:0.1,v:2,u:'MPa'},{k:'t',l:'Wall',min:4,max:30,st:1,v:10,u:'mm'}],
 draw:({v,W,H})=>{const d=1000,sh=v.p*d/(2*v.t);const cx=W/2,cy=H/2+60,r=120,tw=Math.max(4,v.t*0.8);let g='';
  let o='',i2='';for(let a=180;a<=360;a+=4){o+=`${cx+(r+tw)*Math.cos(a*RAD)},${cy+(r+tw)*Math.sin(a*RAD)} `;i2=`${cx+r*Math.cos(a*RAD)},${cy+r*Math.sin(a*RAD)} `+i2}
  g+=`<polygon points="${o}${i2}" style="fill:var(--amber);fill-opacity:.4;stroke:var(--ink);stroke-width:1.5"/>`;
  for(let a=200;a<=340;a+=20){const x=cx+r*Math.cos(a*RAD),y=cy+r*Math.sin(a*RAD);g+=A(x+(-Math.cos(a*RAD))*-0,y,x+Math.cos(a*RAD)*0,y,B,1)+A(cx+(r-40)*Math.cos(a*RAD),cy+(r-40)*Math.sin(a*RAD),x-Math.cos(a*RAD)*3,y-Math.sin(a*RAD)*3,B,1.6,7)}
  const s=Math.min(70,sh*0.5);[cx-r-tw/2,cx+r+tw/2].forEach(x=>g+=A(x,cy+4,x,cy+4+s,RD,3));
  g+=T(cx,cy-r-tw-14,'net pressure force p·d·L',{a:'middle',c:B,k:1})+T(cx-r-20,cy+30+s,'σh · t · L',{a:'end',c:RD,k:1})+T(cx+r+20,cy+30+s,'σh · t · L',{c:RD,k:1});
  return {svg:g,ro:[['Hoop stress pd/2t (d = 1 m)',f(sh,1)+' MPa'],['Force per metre on the cut',f(v.p*d,0)+' N/mm']]}}},
{after:0,id:'lame',title:'When is a wall thin?',cap:'The exact (Lamé) hoop stress through the wall of a pressurised cylinder, compared with the thin-wall average pd/2t (dashed). Thicken the wall and the inner surface works much harder than the formula says.',h:[300,340],
 c:[{k:'r',l:'Wall t / diameter d',min:0.01,max:0.3,st:0.01,v:0.05}],
 draw:({v,W,H,nar})=>{const p=10,ri=50,t=v.r*2*ri,ro=ri+t,lam=r=>p*ri*ri/(ro*ro-ri*ri)*(1+ro*ro/(r*r)),thin=p*2*ri/(2*t);const pts=[];for(let i=0;i<=40;i++){const r=ri+t*i/40;pts.push([(r-ri)/t,lam(r)])}
  const mx=Math.max(lam(ri),thin)*1.15;const b={x:nar?60:90,y:20,w:W-(nar?80:150),h:H-70};const pl=plot(b,[0,1],[0,mx],[{pts,c:B,w:2.8,fill:1,op:0.12},{pts:[[0,thin],[1,thin]],c:RD,w:2,dash:1}],{xt:[0,0.5,1],xf:t=>t===0?'inner':t===1?'outer':'mid',yt:[0,+(mx/2).toFixed(0),+mx.toFixed(0)],xl:'through the wall',yl:'hoop stress (MPa)'});
  const err=100*(lam(ri)-thin)/lam(ri);
  return {svg:pl.s,ro:[['Max (inner surface)',f(lam(ri),1)+' MPa'],['Thin-wall estimate',f(thin,1)+' MPa'],['Thin formula underestimates by',f(err,1)+'%']],msg:v.r<=0.05?'Thin-wall theory is fine here (t ≤ d/20).':'<b>Thick wall:</b> use Lamé\'s equations.'}}}];
}
