/* Figures for the new chapters (topics3.js). */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180,TAU=2*Math.PI,PI=Math.PI;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const push=(id,m)=>{(M[id]=M[id]||[]).push(m)};

/* ---------- Combined loading & stress concentrations ---------- */
push('combined',{after:-1,id:'hole',gate:true,title:'Test your guess',cap:'A wide plate with a small round hole, pulled with 100 MPa far from the hole. The curve is the stress along the line through the hole, across the load. Slide the probe out from the hole’s edge.',h:[320,520],
 c:[{k:'r',l:'Distance from the hole’s centre (in hole radii)',min:1,max:5,st:0.05,v:1}],
 draw:({v,W,nar})=>{const s0=100,sx=r=>s0/2*(2+1/(r*r)+3/r**4);let g='';const px=nar?40:60,pw=nar?150:260,ph=nar?150:240,py=30,cx=px+pw/2,cy=py+ph/2,a=nar?18:28;
  g+=R(px,py,pw,ph,'var(--panel)',1,INK,1.4)+C(cx,cy,a,INK,'var(--bg)',1.6);for(let i=0;i<5;i++){const x=px+pw*(i+0.5)/5;g+=A(x,py-4,x,py-24,B,1.6,7)+A(x,py+ph+4,x,py+ph+24,B,1.6,7)}
  g+=L(cx+a,cy,px+pw,cy,MU,1,D)+dot(cx+a*v.r,cy,RD,6);
  const b=nar?{x:60,y:py+ph+50,w:W-90,h:200}:{x:px+pw+90,y:30,w:W-px-pw-130,h:ph};const pts=[];for(let r=1;r<=5.001;r+=0.04)pts.push([r,sx(r)]);
  const pl=plot(b,[1,5],[0,320],[{pts,c:RD,w:2.6,fill:1,op:0.12},{pts:[[1,100],[5,100]],c:MU,w:1.2,dash:1}],{xt:[1,2,3,4,5],yt:[0,100,200,300],xl:'distance / hole radius',yl:'stress (MPa)'});
  g+=pl.s+dot(pl.X(v.r),pl.Y(sx(v.r)),RD,6)+T(pl.X(v.r)+10,pl.Y(sx(v.r))+(sx(v.r)>250?20:-8),f(sx(v.r),0)+' MPa',{k:1,s:12});
  return {svg:g,ro:[['Stress at the probe',f(sx(v.r),0)+' MPa'],['Far from the hole','100 MPa']],msg:'<b>Right at the edge of the hole: 300 MPa, three times the average.</b> A hole just one radius away is almost back to normal: the concentration is very local.'}}});
push('combined',{after:5,id:'ellipse',title:'Sharp holes are worse: Kt = 1 + 2a/b',cap:'An elliptical hole in a wide plate under tension (the load is up and down). Stretch it across the load and its ends get sharper; the peak stress at the ends climbs fast. A crack is the extreme case.',h:[280,420],
 c:[{k:'ab',l:'Shape a/b (width across the load ÷ height along it)',min:0.25,max:10,st:0.05,v:1}],
 draw:({v,W,nar})=>{const kt=1+2*v.ab,cx=nar?W/2:W*0.3,cy=nar?120:140,s=nar?42:55,a=Math.min(s*3.4,s*Math.sqrt(v.ab)),b=s/Math.sqrt(v.ab);let g=R(cx-(nar?190:220),cy-(nar?95:100),nar?380:440,nar?190:200,'var(--panel)',1,INK,1.2)+`<ellipse cx="${cx}" cy="${cy}" rx="${Math.max(2,a).toFixed(1)}" ry="${Math.max(1.5,b).toFixed(1)}" style="fill:var(--bg);stroke:var(--ink);stroke-width:1.6"/>`;
  [-0.8,-0.4,0,0.4,0.8].forEach(q=>{const x=cx+q*(nar?190:220);g+=A(x,cy-(nar?99:104),x,cy-(nar?118:128),B,2,8)+A(x,cy+(nar?99:104),x,cy+(nar?118:128),B,2,8)});g+=dot(cx+a,cy,RD,6)+dot(cx-a,cy,RD,6);
  const b2=nar?{x:60,y:270,w:W-90,h:120}:{x:W*0.6,y:30,w:W*0.35,h:210},pts=[];for(let q=0.25;q<=10.001;q+=0.05)pts.push([q,1+2*q]);const pl=plot(b2,[0,10],[0,22],[{pts,c:RD,w:2.4}],{xt:[0,2,4,6,8,10],yt:[0,5,10,15,20],xl:'a/b',yl:'Kt'});
  g+=pl.s+dot(pl.X(v.ab),pl.Y(kt),RD,6);
  return {svg:g,ro:[['Kt at the ends',f(kt,2)],['Peak stress for 100 MPa remote',f(100*kt,0)+' MPa']],msg:v.ab>=6?'<b>Crack-like.</b> A slot across the load concentrates stress enormously: this is why cracks grow, and why drilling a round hole at a crack tip (a/b = 1, Kt = 3) stops them.':v.ab<=0.5?'A slot lying <b>along</b> the load barely matters: Kt approaches 1.':''}}});
push('combined',FB.SKETCH({after:1,id:'skEcc',title:'Your turn: sketch the stress across an off-centre column',cap:'A short 100 × 200 mm column carries 100 kN (compression shown positive). Drag the handles to the compressive stress you expect across the 200 mm depth, at −100, −50, 0, 50 and 100 mm from the centre, towards the side the load is moved to.',
 xs:[-100,-50,0,50,100],xr:[-105,105],yr:[-5,15],st:0.1,unit:'MPa',xt:[-100,-50,0,50,100],yt:[-5,0,5,10,15],xl:'position across the depth (mm)',yl:'compressive stress (MPa)',lab:x=>(x>0?'+':'')+x+' mm',
 cases:[{n:'Load at the centre (e = 0)',f:()=>5,ok:'Uniform: P/A = 5 MPa everywhere.',hint:'With no offset there is no bending, so every point carries P/A.'},
  {n:'Load 33 mm off-centre (e = h/6)',f:y=>5+100000*33.333*y/(100*200**3/12),ok:'Exactly zero at the far face: e = h/6 is the edge of the middle third.',hint:'P/A = 5 MPa plus Pe·y/I, which reaches ±5 MPa at the faces.'},
  {n:'Load 50 mm off-centre',f:y=>5+100000*50*y/(100*200**3/12),ok:'12.5 MPa on the near face and −2.5 MPa (tension) on the far face: outside the middle third, part of the section pulls.',hint:'Bending adds ±7.5 MPa at the faces: 5 + 7.5 and 5 − 7.5.'}]}));
/* ---------- Statically indeterminate beams ---------- */
const sagUDL=(t,x)=>{const L=6,w=10,EI=20000;return (t==='ss'?-w*x*(L**3-2*L*x*x+x**3)/(24*EI):-w*x*x*(L-x)**2/(24*EI))*1000};
push('indet',{after:-1,id:'clamp',gate:true,title:'Test your guess',cap:'The same 6 m plank under the same spread load (10 kN/m), resting on two supports or clamped at both ends. Switch between them and compare the sag.',h:[260,320],
 c:[{k:'t',l:'Ends',opts:[['ss','Resting on supports'],['ff','Clamped']],v:'ss'}],
 draw:({v,W,nar})=>{const x0=nar?40:80,x1=W-(nar?40:80),y0=nar?110:100,X=x=>x0+x/6*(x1-x0),sc=nar?6:7;let g='';
  ['ss','ff'].forEach(t=>{const pts=[];for(let i=0;i<=60;i++){const x=i/10;pts.push([X(x),y0-sagUDL(t,x)*sc])}g+=PL(pts,t===v.t?B:MU,t===v.t?3:1.4,t===v.t?'':D)});
  if(v.t==='ss')g+=S.sup(x0,y0+4,'pin')+S.sup(x1,y0+4,'roller');else g+=S.wall(x0,y0-40,y0+40,-1)+S.wall(x1,y0-40,y0+40,1);
  for(let i=0;i<=12;i++){const x=x0+(x1-x0)*i/12;g+=A(x,y0-50,x,y0-14,RD,1.4,6)}
  const d=-sagUDL(v.t,3);g+=T(W/2,y0+90,'mid-span sag: '+f(d,2)+' mm',{a:'middle',k:1,s:14});
  return {svg:g,ro:[['Resting on supports','8.44 mm'],['Clamped','1.69 mm']],msg:'<b>About a fifth.</b> Clamped ends stop the plank tilting, so it must bend into an S near each end, which it resists strongly: 5wL⁴/384EI drops to wL⁴/384EI.'}}});
push('indet',{after:6,id:'settle',title:'What a sinking support does',cap:'The 6 m propped cantilever with 10 kN/m. Let the prop sink, as on soft ground. No load has changed, yet the reactions and the wall moment do.',h:[300,420],
 c:[{k:'dl',l:'Settlement of the prop',min:0,max:30,st:0.5,v:0,u:'mm'}],
 draw:({v,W,H,nar})=>{const L=6,w=10,EI=20000,RB=3*w*L/8-3*EI*v.dl/1000/L**3,MA=RB*L-w*L*L/2,Mx=x=>MA+(w*L-RB)*x-w*x*x/2;const b={x:nar?60:90,y:30,w:W-(nar?80:140),h:H-80},pts=[],p0=[];for(let i=0;i<=60;i++){const x=i/10;pts.push([x,Mx(x)]);p0.push([x,-45+37.5*x-5*x*x])}
  const pl=plot(b,[0,6],[-120,40],[{pts:p0,c:MU,w:1.4,dash:1},{pts,c:RD,w:2.6,fill:1,op:0.14}],{xt:[0,1,2,3,4,5,6],yt:[-120,-80,-40,0,40],xl:'x (m)',yl:'M (kN·m)'});
  return {svg:pl.s+dot(pl.X(0),pl.Y(MA),RD,6)+T(pl.X(0)+10,pl.Y(MA)+4,f(MA,1)+' kN·m',{k:1,s:12}),ro:[['Prop reaction',f(RB,2)+' kN'],['Wall moment',f(MA,1)+' kN·m'],['Change from no settlement',f(100*(MA/-45-1),0)+'%']],msg:v.dl>=10?'A 10 mm settlement, invisible to the eye, raises the wall moment by over a third. A simply supported beam would simply tilt and feel nothing.':''}}});
push('indet',FB.SKETCH({after:3,id:'skBM',title:'Your turn: sketch the moment diagram first',cap:'A 6 m beam with 10 kN/m. Drag the handles to the bending moment you expect at 0, 1.5, 3, 4.5 and 6 m (sagging positive, hogging negative) for each set of supports.',
 xs:[0,1.5,3,4.5,6],xr:[0,6],yr:[-60,60],st:0.5,unit:'kN·m',xt:[0,1.5,3,4.5,6],yt:[-60,-30,0,30,60],xl:'x (m)',yl:'M (kN·m)',lab:x=>'x = '+x+' m',
 cases:[{n:'Simply supported',f:x=>5*x*(6-x),ok:'A parabola peaking at wL²/8 = 45 kN·m, zero at both supports.',hint:'Pins and rollers carry no moment; the peak is wL²/8.'},
  {n:'Propped cantilever (fixed at x = 0)',f:x=>-45+37.5*x-5*x*x,ok:'−45 kN·m at the wall, crossing zero at 1.5 m, peaking at about 25 kN·m: the same parabola shifted down.',hint:'The fixed end carries −wL²/8 = −45 kN·m; the prop end carries nothing.'},
  {n:'Fixed at both ends',f:x=>-30+30*x-5*x*x,ok:'−30 kN·m at each end and +15 mid-span: the 45 kN·m “swing” is shared between ends and middle.',hint:'Ends −wL²/12 = −30, middle +wL²/24 = +15.'}]}));

/* ---------- Fatigue ---------- */
push('fatigue',{after:-1,id:'wohler',gate:true,title:'Test your guess',cap:'A steel bar (Su = 600 MPa) loaded back and forth at a fraction of its strength. Slide the load up and read off how many cycles it lasts.',h:[300,440],
 c:[{k:'q',l:'Peak stress, as a fraction of the strength',min:0.3,max:0.9,st:0.01,v:0.6}],
 draw:({v,W,H,nar})=>{const r=FB.FAT({Su:600,sa:600*v.q,sm:0,Kf:1}),b={x:nar?64:90,y:24,w:W-(nar?84:140),h:H-80},sn=[];for(let e=3;e<=8.001;e+=0.02)sn.push([e,e<=6?540*Math.pow(300/540,(e-3)/3):300]);
  const pl=plot(b,[3,8],[0,600],[{pts:sn,c:RD,w:2.6},{pts:[[3,600*v.q],[8,600*v.q]],c:AM,w:1.4,dash:1}],{xt:[3,4,5,6,7,8],xf:t=>'10'+['³','⁴','⁵','⁶','⁷','⁸'][t-3],yt:[0,300,600],xl:'cycles to failure',yl:'stress amplitude (MPa)'});
  const xN=isFinite(r.N)?Math.log10(r.N):8,hrs=isFinite(r.N)?r.N/10/3600:Infinity;
  return {svg:pl.s+dot(pl.X(xN),pl.Y(600*v.q),AM,7),ro:[['Cycles to failure',isFinite(r.N)?f(r.N,0):'no failure'],['Time for a train axle at 10 turns per second',isFinite(hrs)?f(hrs,1)+' hours':'never']],msg:isFinite(r.N)?'<b>It cracks and breaks</b>, at a stress well below its strength. Every cycle grows a tiny crack a little further.':'Below the endurance limit (about half the strength for steel) the bar survives indefinitely.'}}});
push('fatigue',{after:4,id:'goodman',title:'The Goodman diagram',cap:'Mean stress across, amplitude up. Every combination inside the triangle has infinite life (Su = 600 MPa, Se = 300 MPa); the factor of safety is how far your point sits from the line.',h:[320,420],
 c:[{k:'sm',l:'Mean stress σm',min:-200,max:600,st:5,v:150,u:'MPa'},{k:'sa',l:'Amplitude σa',min:0,max:400,st:5,v:200,u:'MPa'}],
 draw:({v,W,H,nar})=>{const b={x:nar?64:90,y:20,w:W-(nar?84:140),h:H-70},n=1/(v.sa/300+Math.max(0,v.sm)/600);
  const pl=plot(b,[-200,600],[0,400],[{pts:[[0,300],[600,0]],c:RD,w:2.6},{pts:[[-200,300],[0,300]],c:RD,w:1.6,dash:1},{pts:[[0,0],[v.sm,v.sa]],c:MU,w:1,dash:1}],{xt:[-200,0,200,400,600],yt:[0,100,200,300,400],xl:'mean stress σm (MPa)',yl:'amplitude σa (MPa)'});
  return {svg:P([[pl.X(0),pl.Y(0)],[pl.X(0),pl.Y(300)],[pl.X(600),pl.Y(0)]],TL,0.1,'none',0)+pl.s+dot(pl.X(v.sm),pl.Y(v.sa),n>=1?TL:RD,7),ro:[['Goodman factor of safety',f(n,2)],['Verdict',n>=1?'infinite life':'finite life']],msg:v.sm<0?'A compressive mean stress doesn’t hurt; designers usually take no credit for it beyond σm = 0 (dashed).':''}}});
push('fatigue',FB.SKETCH({after:4,id:'skG',title:'Your turn: sketch the safe amplitude against mean stress',cap:'For infinite life, how big can the amplitude be when the mean stress is 0, 150, 300, 450 and 600 MPa? Drag the handles (Su = 600 MPa, polished Se = 300 MPa).',
 xs:[0,150,300,450,600],xr:[0,620],yr:[0,350],st:1,unit:'MPa',xt:[0,150,300,450,600],yt:[0,100,200,300],xl:'mean stress σm (MPa)',yl:'allowed σa (MPa)',lab:x=>'σm = '+x,
 cases:[{n:'Polished specimen',f:m=>300*(1-m/600),ok:'A straight line from Se at zero mean to zero at Su: Goodman.',hint:'At σm = 0 the limit is Se = 300 MPa; at σm = Su = 600 there is nothing left for the amplitude.'},
  {n:'The same steel with a notch, Kf = 2',f:m=>150*(1-m/600),ok:'The notch halves every allowed amplitude.',hint:'Kf σa must satisfy Goodman, so each allowed σa is divided by 2.'}]}));

/* ---------- Transient response ---------- */
push('transient',{after:-1,id:'ramp',gate:true,title:'Test your guess',cap:'The box’s weight comes on over a rise time, from instantly (left) to slowly (right), compared with the scale’s natural period. Read the needle’s first peak as a multiple of the box’s weight.',h:[300,420],
 c:[{k:'b',l:'Time to apply the load ÷ natural period',min:0,max:3,st:0.01,v:0}],
 draw:({v,W,H,nar})=>{const daf=b=>b<1e-6?2:1+Math.abs(Math.sin(PI*b))/(PI*b),b0={x:nar?60:90,y:24,w:W-(nar?80:140),h:H-80},pts=[];for(let q=0;q<=3.0001;q+=0.01)pts.push([q,daf(q)]);
  const pl=plot(b0,[0,3],[0,2.2],[{pts,c:RD,w:2.6},{pts:[[0,1],[3,1]],c:MU,w:1.2,dash:1}],{xt:[0,1,2,3],yt:[0,1,2],xl:'rise time / natural period',yl:'peak ÷ weight'});
  return {svg:pl.s+dot(pl.X(v.b),pl.Y(daf(v.b)),AM,7),ro:[['First peak',f(daf(v.b),2)+' × the weight']],msg:v.b<0.05?'<b>About twice the weight.</b> Let go suddenly and the box overshoots the balance point before bouncing back.':v.b>=1?'Applied over a period or more, the needle hardly overshoots: the load is effectively static.':''}}});
push('transient',{after:5,id:'duhamel',title:'Building the response from impulses',cap:'A half-sine pulse (0.8 Tₙ long, ζ = 0.05) sliced into impulses. Each slice starts its own small free vibration (faint); adding them all gives the response (blue). With enough slices it matches the exact answer (dashed). That sum is Duhamel’s integral.',h:[320,440],
 c:[{k:'n',l:'Number of impulses',min:1,max:40,st:1,v:4}],
 draw:({v,W,H,nar})=>{const z=0.05,b=0.8,w=2*PI,wd=w*Math.sqrt(1-z*z),h=t=>t<0?0:Math.exp(-z*w*t)*Math.sin(wd*t)/wd,dt=b/v.n,ts=[];for(let i=0;i<=300;i++)ts.push(i/300*3);
  const imp=[...Array(v.n)].map((_,i)=>{const tau=(i+0.5)*dt;return [tau,Math.sin(PI*tau/b)*dt]}),sum=ts.map(t=>imp.reduce((s,[tau,I])=>s+I*w*w*h(t-tau),0)),ex=FB.TRN.sim('hsine',b,z,3);
  const b0={x:nar?60:90,y:24,w:W-(nar?80:140),h:H-80},ser=[{pts:ex.T.filter((_,i)=>i%4===0).map((t,i)=>[t,ex.X[i*4]]),c:MU,w:1.6,dash:1}];
  if(v.n<=12)imp.forEach(([tau,I])=>ser.push({pts:ts.map(t=>[t,I*w*w*h(t-tau)]),c:TL,w:1}));ser.push({pts:ts.map((t,i)=>[t,sum[i]]),c:B,w:2.6});
  const pl=plot(b0,[0,3],[-1.6,1.6],ser,{xt:[0,1,2,3],yt:[-1.5,0,1.5],xl:'t / Tₙ',yl:'x / (F₀/k)'});let g=pl.s;imp.forEach(([tau,I])=>{g+=L(pl.X(tau),pl.Y(0),pl.X(tau),pl.Y(0)-I/dt*28,RD,2)});
  const err=Math.max(...ts.map((t,i)=>Math.abs(sum[i]-(ex.X[Math.round(t*400)]||0))));
  return {svg:g,ro:[['Impulses',String(v.n)],['Largest error vs exact',f(err,3)]],msg:v.n>=20?'With 20 or more slices the sum is indistinguishable from the exact response. Shrink the slices to zero and the sum becomes the integral.':''}}});
const srs=(sh,b)=>sh==='rect'?(b>=0.5?2:2*Math.sin(PI*b)):FB.TRN.peak(sh,b,0).m;
push('transient',FB.SKETCH({after:6,id:'skSRS',title:'Your turn: sketch the shock response spectrum',cap:'An undamped system is hit by a pulse. Drag the handles to the peak response (× static) you expect for pulse durations of 0.1, 0.25, 0.5, 1 and 2 natural periods.',
 xs:[0.1,0.25,0.5,1,2],xr:[0,2.1],yr:[0,2.4],st:0.02,unit:'',xt:[0,0.5,1,1.5,2],yt:[0,0.5,1,1.5,2],xl:'pulse duration / natural period',yl:'peak ÷ static',lab:x=>'td = '+x+' Tₙ',fmt:x=>String(+(+x).toFixed(2)),
 cases:[{n:'Rectangular pulse',f:b=>srs('rect',b),ok:'Rises as 2 sin(π td/Tn), then levels off at 2 once the pulse lasts half a period.',hint:'Short pulses act as impulses; from td = Tn/2 the full step overshoot of 2 is reached.'},
  {n:'Half-sine pulse',f:b=>srs('hsine',b),ok:'A gentler rise, peaking near 1.77 around td ≈ 0.8 Tn, then falling back towards 1 for long, slow pulses.',hint:'A smooth pulse applied slowly is nearly static (≈ 1); the worst case is when its length is close to the natural period.'}]}));

/* ---------- MDOF ---------- */
push('mdof',{after:-1,id:'sway',gate:true,title:'Test your guess',cap:'A five-storey building swaying in its first mode, the way it mostly moves in an earthquake or a gust. Move through one cycle and watch which floors travel furthest.',h:[340,420],
 c:[{k:'t',l:'Time through one cycle',min:0,max:100,st:1,v:25,u:'%'}],
 draw:({v,W,H,nar})=>{const r=FB.BLD({N:5,m:10,k:20}),ph=r.modes[0],c=Math.cos(2*PI*v.t/100),cx=W/2,base=H-30,fh=(H-70)/5,amp=nar?50:70;let g=L(cx-130,base,cx+130,base,INK,3),prev=[cx,base];
  for(let j=0;j<5;j++){const y=base-(j+1)*fh,x=cx+amp*ph[j]*c;g+=L(prev[0]-55,prev[1],x-55,y,INK,2)+L(prev[0]+55,prev[1],x+55,y,INK,2)+R(x-62,y-7,124,13,B,0.85,B,1)+T(x+72,y+4,f(ph[j]*100,0)+'%',{s:12});prev=[x,y]}
  return {svg:g,ro:[['Roof movement','100%'],['First-floor movement',f(ph[0]*100,0)+'% of the roof']],msg:'<b>The top floors.</b> In its first mode the building sways like a ruler waved at its base: almost nothing at the ground, the most at the roof.'}}});
push('mdof',{after:4,id:'superpose',title:'Modal superposition, one mode at a time',cap:'The roof of the 5-storey building (10 t floors, 20 MN/m storeys, 2% damping in every mode) is pulled 10 mm and released. The roof’s motion is a sum of five modes; add them one by one and compare with the exact response (dashed).',h:[320,420],
 c:[{k:'n',l:'Modes included',min:1,max:5,st:1,v:1}],
 draw:({v,W,H,nar})=>{const r=FB.BLD({N:5,m:10,k:20}),z=0.02,coef=r.modes.map(ph=>ph[4]/ph.reduce((s,x)=>s+x*x,0)),xr=(t,n)=>{let s=0;for(let i=0;i<n;i++){const w=r.w[i],wd=w*Math.sqrt(1-z*z);s+=r.modes[i][4]*coef[i]*10*Math.exp(-z*w*t)*(Math.cos(wd*t)+z/Math.sqrt(1-z*z)*Math.sin(wd*t))}return s};
  const ts=[];for(let i=0;i<=600;i++)ts.push(i/600*1.2);const b={x:nar?60:90,y:24,w:W-(nar?80:140),h:H-80};
  const pl=plot(b,[0,1.2],[-11,11],[{pts:ts.map(t=>[t,xr(t,5)]),c:MU,w:1.4,dash:1},{pts:ts.map(t=>[t,xr(t,v.n)]),c:B,w:2.4}],{xt:[0,0.3,0.6,0.9,1.2],yt:[-10,0,10],xl:'time (s)',yl:'roof displacement (mm)'});
  const share=r.modes.map((ph,i)=>ph[4]*coef[i]*10);
  return {svg:pl.s,ro:[['Starting roof displacement from these modes',f(share.slice(0,v.n).reduce((a,b)=>a+b,0),2)+' of 10 mm'],['Mode 1 alone',f(share[0],2)+' mm']],msg:v.n===1?'Mode 1 alone gives the slow sway, but starts at only part of the 10 mm: the sudden local pull also excites higher, faster modes.':v.n>=5?'All five modes together reproduce the motion exactly: that is modal superposition.':''}}});
push('mdof',FB.SKETCH({after:2,id:'skPhi',title:'Your turn: sketch a mode shape',cap:'A uniform 5-storey building. Drag the handles to how far you expect each floor to move in the chosen mode, with the roof’s movement set to 1 (negative means the opposite way).',
 xs:[1,2,3,4,5],xr:[0.5,5.5],yr:[-1.4,1.4],st:0.02,unit:'',xt:[1,2,3,4,5],yt:[-1,0,1],xl:'floor',yl:'movement (roof = 1)',lab:x=>'floor '+x,v0:0,fmt:x=>String(+(+x).toFixed(2)),
 cases:[{n:'Mode 1',f:j=>Math.sin(PI*j/11)/Math.sin(5*PI/11),ok:'All floors the same way, growing smoothly from the ground to the roof.',hint:'In the first mode nothing changes direction; the lowest floor moves least.'},
  {n:'Mode 2',f:j=>Math.sin(3*PI*j/11)/Math.sin(15*PI/11),ok:'The lower floors swing the opposite way to the roof, with one node between floors 3 and 4.',hint:'Mode 2 has one node: below it the floors move against the roof, and the largest of them can even exceed the roof’s movement.'}]}));

/* ---------- FRF & modal testing ---------- */
push('frf',{after:-1,id:'tap',gate:true,title:'Test your guess',cap:'A glass with a natural frequency of 440 Hz, tapped once. Left: the sound it makes after the tap. Right: its spectrum. Change the damping and watch both.',h:[300,520],
 c:[{k:'z',l:'Damping ratio ζ',min:0.001,max:0.05,st:0.001,v:0.003}],
 draw:({v,W,H,nar})=>{const fn=440,w=2*PI*fn,ts=[],xs=[];for(let i=0;i<=800;i++){const t=i/800*0.1;ts.push(t);xs.push(Math.exp(-v.z*w*t)*Math.sin(w*Math.sqrt(1-v.z*v.z)*t))}
  const b1=nar?{x:50,y:20,w:W-70,h:190}:{x:60,y:20,w:W/2-90,h:H-70},b2=nar?{x:50,y:270,w:W-70,h:190}:{x:W/2+50,y:20,w:W/2-80,h:H-70};
  const p1=plot(b1,[0,0.1],[-1.1,1.1],[{pts:ts.map((t,i)=>[t,xs[i]]),c:B,w:1.2}],{xt:[0,0.05,0.1],yt:[-1,0,1],xl:'time (s)',yl:'sound'});
  const sp=[];for(let fq=300;fq<=580;fq+=1){const r=fq/fn;sp.push([fq,1/Math.sqrt((1-r*r)**2+(2*v.z*r)**2)/(1/(2*v.z))])}
  const p2=plot(b2,[300,580],[0,1.1],[{pts:sp,c:RD,w:2.4}],{xt:[300,440,580],yt:[0,0.5,1],xl:'frequency (Hz)',yl:'spectrum'});
  return {svg:p1.s+p2.s,ro:[['Ring time to fade to 1/10',f(Math.log(10)/(v.z*w)*1000,0)+' ms'],['Peak width (half-power)',f(2*v.z*fn,1)+' Hz']],msg:'<b>Both.</b> The pitch is the spectrum peak, which for a lightly damped glass is the natural frequency to within a fraction of a hertz. Light damping means a long ring and a narrow peak; more damping, a short thud and a wide peak.'}}});
push('frf',{after:2,id:'halfpower',title:'Explore damping: reading it from the peak’s width',cap:'This figure has its own damping slider, separate from the worked example above. A single-mode FRF near its 10 Hz peak. The dashed line is 0.707 of the peak (−3 dB); where it cuts the curve are the half-power points. Their spacing divided by twice the peak frequency estimates ζ. The dashed upright marks the natural frequency fₙ; the amber dot is the peak.',h:[300,400],
 c:[{k:'z',l:'Explore: true damping ratio ζ',min:0.005,max:0.15,st:0.005,v:0.03}],
 draw:({v,W,H,nar})=>{const fn=10,mag=fq=>{const r=fq/fn;return 1/Math.sqrt((1-r*r)**2+(2*v.z*r)**2)},pk=1/(2*v.z*Math.sqrt(1-v.z*v.z)),hp=pk/Math.SQRT2,pts=[];for(let fq=5;fq<=15;fq+=0.01)pts.push([fq,mag(fq)/pk]);
  let fa=NaN,fb=NaN;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];if((y0-0.7071)*(y1-0.7071)<0){const xc=x0+(0.7071-y0)/(y1-y0)*(x1-x0);if(isNaN(fa))fa=xc;else fb=xc}}
  const b={x:nar?60:90,y:20,w:W-(nar?80:140),h:H-70},pl=plot(b,[5,15],[0,1.1],[{pts,c:B,w:2.6},{pts:[[5,0.7071],[15,0.7071]],c:MU,w:1.2,dash:1}],{xt:[5,7.5,10,12.5,15],yt:[0,0.707,1],yf:t=>t===0.707?'0.707':String(t),xl:'frequency (Hz)',yl:'|H| ÷ peak'});
  let g=pl.s;if(isFinite(fa)&&isFinite(fb))g+=L(pl.X(fa),pl.Y(0),pl.X(fa),pl.Y(0.7071),RD,1.6)+L(pl.X(fb),pl.Y(0),pl.X(fb),pl.Y(0.7071),RD,1.6)+dot(pl.X(fa),pl.Y(0.7071),RD,5)+dot(pl.X(fb),pl.Y(0.7071),RD,5);
  const fr=fn*Math.sqrt(1-2*v.z*v.z);g+=L(pl.X(fn),pl.Y(0),pl.X(fn),pl.Y(1.1),MU,1.2,'stroke-dasharray="4 4"')+T(pl.X(fn)+6,pl.Y(1.05),'fₙ',{s:12})+dot(pl.X(fr),pl.Y(1),AM,6);
  const ze=(fb-fa)/(2*fr),er=(ze-v.z)/v.z*100;return {svg:g,ro:[['Half-power points',f(fa,2)+' and '+f(fb,2)+' Hz'],['Peak frequency',f(fr,3)+' Hz'],['Estimated ζ = Δf ÷ (2 × peak)',f(ze,4)],['True ζ',String(v.z)],['Relative error',(er>=0?'+':'−')+f(Math.abs(er),2)+' %']],msg:v.z>0.1?'At high damping the simple formula starts to drift: fit the whole curve instead.':''}}});
push('frf',FB.SKETCH({after:1,id:'skPh',title:'Your turn: sketch the phase through resonance',cap:'A single mode at 10 Hz. Drag the handles to the phase lag of the response behind the force (0° to 180°) at 5, 9, 10, 11 and 15 Hz.',
 xs:[5,9,10,11,15],xr:[4,16],yr:[0,180],st:1,unit:'°',xt:[5,9,10,11,15],yt:[0,45,90,135,180],xl:'frequency (Hz)',yl:'phase lag (°)',lab:x=>x+' Hz',
 cases:[{n:'Light damping, ζ = 0.02',f:fq=>{const r=fq/10;return Math.atan2(2*0.02*r,1-r*r)*180/PI},ok:'Almost 0° below, almost 180° above, with a sudden swing through 90° at resonance.',hint:'Light damping makes the phase change abruptly, right at 10 Hz.'},
  {n:'Heavy damping, ζ = 0.2',f:fq=>{const r=fq/10;return Math.atan2(2*0.2*r,1-r*r)*180/PI},ok:'Still 90° exactly at resonance, but the change is gradual on both sides.',hint:'The phase is 90° at fₙ for any damping; more damping spreads the transition out.'}]}));

}
