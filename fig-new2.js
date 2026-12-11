/* Figures for the chapters in topics4.js. */
{
const M=FB.MINI,S=FB.SV,{L,A,T,P,PL,C,R,f,plot,dot,D}=S,RAD=Math.PI/180,PI=Math.PI,G=9.81;
const B='var(--blue)',RD='var(--red)',TL='var(--teal)',AM='var(--amber)',INK='var(--ink)',MU='var(--mut)';
const push=(id,m)=>{(M[id]=M[id]||[]).push(m)};

/* ---------- Rigid-body kinetics ---------- */
push('kinetics',{after:-1,id:'race',gate:true,title:'Test your guess',cap:'Rolling down a 20° slope without slipping, every round object’s acceleration depends on one number: how far out its mass sits, k²/r². Slide it from a ball with all its mass at the centre (0) to a hoop with all of it at the rim (1).',h:[300,400],
 c:[{k:'k',l:'Mass spread k²/r²',min:0,max:1,st:0.01,v:1}],
 draw:({v,W,H,nar})=>{const th=20*RAD,a=k=>G*Math.sin(th)/(1+k),b0={x:nar?54:80,y:24,w:W-(nar?74:130),h:H-80},pts=[];for(let k=0;k<=1.0001;k+=0.01)pts.push([k,a(k)]);
  const pl=plot(b0,[0,1],[0,3.6],[{pts,c:RD,w:2.6}],{xt:[0,0.4,0.5,0.667,1],xf:t=>t===0.667?'⅔':f(t,1),yt:[0,1,2,3],xl:'k²/r²',yl:'acceleration (m/s²)'});let g=pl.s;
  [['sphere',0.4],['disc',0.5],['hollow',2/3],['hoop',1]].forEach(([n,k],i)=>{g+=dot(pl.X(k),pl.Y(a(k)),MU,4)+T(pl.X(k)+(i===3?-6:6),pl.Y(a(k))-10-(i%2)*14,n,{s:12,c:MU,a:i===3?'end':'start'})});
  g+=dot(pl.X(v.k),pl.Y(a(v.k)),AM,7);
  return {svg:g,ro:[['Acceleration',f(a(v.k),2)+' m/s²'],['Compared with a frictionless slide',f(100/(1+v.k),0)+'%']],msg:v.k>=0.99?'<b>The hoop accelerates at only half the rate</b> of something sliding without friction: half its energy goes into spin. A disc (0.5) beats it comfortably, whatever their masses or sizes.':v.k<=0.41&&v.k>=0.39?'A solid sphere: the fastest of the common shapes.':''}}});

push('kinetics',{after:5,id:'pivot',title:'Where to put the pivot',cap:'A uniform 1 m rod is released from rest, horizontal, pivoted at a distance d from its centre. The curves show its angular acceleration (blue) and the vertical force on the pivot as a share of the rod’s weight (amber) at the moment of release.',h:[340,470],
 c:[{k:'d',l:'Pivot distance from the centre d',min:0,max:0.5,st:0.005,v:0.5,u:'m'}],
 draw:({v,W,H,nar})=>{const Lr=1,kG=Lr*Lr/12,al=d=>G*d/(kG+d*d),Rf=d=>1-d*d/(kG+d*d);let g='';
  const rx=nar?30:50,rw=nar?W-60:Math.min(360,W*0.42),ry=50,sc=rw/Lr,px=rx+rw/2+v.d*sc;
  g+=R(rx,ry-6,rw,12,'var(--blue)',0.35,INK,1.4)+C(px,ry,6,INK,'var(--bg)',2)+L(px,ry+6,px,ry+30,MU,1.4)+L(px-14,ry+30,px+14,ry+30,MU,1.6)+dot(rx+rw/2,ry,INK,3)+T(rx+rw/2,ry-14,'G',{a:'middle',s:12})+T(px+10,ry+26,'pivot',{s:12,c:MU});
  if(v.d>0.005)g+=A(rx+rw/2,ry+14,rx+rw/2,ry+14+Math.min(50,8+al(v.d)*2.6*v.d),RD,2.2,8);
  const b0=nar?{x:54,y:118,w:W-74,h:H-170}:{x:rx+rw+80,y:24,w:W-rx-rw-110,h:H-80},pa=[],pr=[];for(let d=0;d<=0.5001;d+=0.005){pa.push([d,al(d)/17]);pr.push([d,Rf(d)])}
  const pl=plot(b0,[0,0.5],[0,1.05],[{pts:pa,c:B,w:2.4},{pts:pr,c:AM,w:2.4}],{xt:[0,0.1,0.2,0.3,0.4,0.5],yt:[0,0.5,1],yf:t=>t===0?'0':'',xl:'d (m)'});
  g+=pl.s+dot(pl.X(v.d),pl.Y(al(v.d)/17),B,6)+dot(pl.X(v.d),pl.Y(Rf(v.d)),AM,6)+T(b0.x+6,b0.y+4,'α (blue), R/mg (amber)',{s:12});
  const dm=Math.sqrt(kG);
  return {svg:g,ro:[['Angular acceleration α',f(al(v.d),2)+' rad/s²'],['Centre’s acceleration dα',f(al(v.d)*v.d,2)+' m/s²'],['Pivot force ÷ weight',f(Rf(v.d),3)]],
   msg:v.d>=0.495?'<b>Pivoted at its end:</b> α = 3g/2L = 14.7 rad/s², and the pivot carries only a quarter of the weight at that instant, because the rod is falling at ¾g.':v.d<0.01?'Pivoted at its centre the rod is balanced: no moment, no angular acceleration, and the pivot carries the full weight.':Math.abs(v.d-dm)<0.01?'<b>The fastest swing:</b> α peaks at d = L/√12 = 0.289 m, where the pivot sits one radius of gyration from G.':''}}});

const accR=(k,mu,thd)=>FB.ROLL(k,thd*RAD,mu).a;
push('kinetics',FB.SKETCH({after:4,id:'skRoll',title:'Your turn: sketch the acceleration against slope angle',cap:'μ = 0.2. Drag the handles to the acceleration you expect at slopes of 10°, 20°, 30°, 40° and 50°. Watch for the angle at which it starts to slip.',
 xs:[10,20,30,40,50],xr:[0,55],yr:[0,7],st:0.05,unit:'m/s²',xt:[0,10,20,30,40,50],yt:[0,2,4,6],xl:'slope angle θ (°)',yl:'acceleration (m/s²)',lab:x=>x+'°',fmt:x=>(+x).toFixed(2),
 cases:[{n:'Solid disc',f:th=>accR(0.5,0.2,th),ok:'⅔ g sin θ while it rolls, up to tan θ = 3μ = 0.6 (31°); after that it slips and a = g(sin θ − 0.2 cos θ), which rises faster.',hint:'Rolling: a = g sin θ/(1 + ½). It slips once tan θ exceeds μ(1 + r²/k²) = 0.6.'},
  {n:'Hoop',f:th=>accR(1,0.2,th),ok:'½ g sin θ while it rolls, up to tan θ = 2μ = 0.4 (21.8°); then it slips and catches up with the disc’s slipping curve.',hint:'Rolling: a = g sin θ/2. The hoop needs more friction, so it starts slipping at a gentler slope than the disc: tan θ = 2μ.'}]}));

/* ---------- Impulse, momentum & impact ---------- */
push('impact',{after:-1,id:'swap',gate:true,title:'Test your guess',cap:'A 1 kg ball at 4 m/s hits an identical ball at rest, head-on. Slide the coefficient of restitution from perfectly plastic (0, they stick) to perfectly elastic (1).',h:[290,400],
 c:[{k:'e',l:'Coefficient of restitution e',min:0,max:1,st:0.01,v:1}],
 draw:({v,W,H,nar})=>{const a=2*(1-v.e),b=2*(1+v.e),b0={x:nar?50:80,y:24,w:W-(nar?70:130),h:H-80};
  const pl=plot(b0,[0,1],[0,4.4],[{pts:[[0,2],[1,0]],c:B,w:2.6},{pts:[[0,2],[1,4]],c:TL,w:2.6}],{xt:[0,0.25,0.5,0.75,1],yt:[0,2,4],xl:'e',yl:'speed after (m/s)'});
  let g=pl.s+dot(pl.X(v.e),pl.Y(a),B,7)+dot(pl.X(v.e),pl.Y(b),TL,7)+T(pl.X(0.62),pl.Y(0.25),'ball A',{s:12,c:B})+T(pl.X(0.55),pl.Y(3.55),'ball B',{s:12,c:TL});
  return {svg:g,ro:[['Ball A after',f(a,2)+' m/s'],['Ball B after',f(b,2)+' m/s'],['Kinetic energy kept',f(100*(1+v.e*v.e)/2,0)+'%']],msg:v.e>=0.99?'<b>A stops dead; B leaves at 4 m/s.</b> Equal masses in an elastic collision swap velocities, as in Newton’s cradle.':v.e<=0.01?'Perfectly plastic: they move off together at 2 m/s and half the kinetic energy is gone.':''}}});

push('impact',{after:0,id:'airbag',title:'Stretch the stop',cap:'A 70 kg person moving at 15 m/s is brought to rest. The impulse is fixed at 1050 N·s; the shaded areas are equal. Make the stop take longer and see what happens to the peak force (a smooth, half-sine pulse is assumed).',h:[300,420],
 c:[{k:'t',l:'Stopping time',min:0.005,max:0.3,st:0.005,v:0.01,u:'s'}],
 draw:({v,W,H,nar})=>{const J=70*15,pk=t=>PI*J/(2*t),b0={x:nar?60:90,y:24,w:W-(nar?80:140),h:H-80},tm=0.32,ym=36000,pts=[];for(let q=0;q<=1.0001;q+=0.01)pts.push([q*v.t,pk(v.t)*Math.sin(PI*q)]);pts.push([tm,0]);
  const ref=[];for(let q=0;q<=1.0001;q+=0.02)ref.push([q*0.15,pk(0.15)*Math.sin(PI*q)]);
  const pl=plot(b0,[0,tm],[0,ym],[{pts:ref,c:MU,w:1.4,dash:1},{pts,c:RD,w:2.4,fill:1,op:0.2}],{xt:[0,0.1,0.2,0.3],yt:[0,10000,20000,30000],yf:t=>f(t/1000,0)+'k',xl:'time (s)',yl:'force (N)'});
  const g=pl.s+(pk(v.t)>ym?T(pl.X(v.t)+8,b0.y+12,'peak '+f(pk(v.t)/1000,0)+' kN, off the chart',{s:12,c:RD}):'')+T(pl.X(0.15)+6,pl.Y(pk(0.15))-6,'airbag, 0.15 s',{s:12,c:MU});
  const gs=pk(v.t)/(70*G);
  return {svg:g,ro:[['Peak force',f(pk(v.t)/1000,1)+' kN'],['Peak deceleration',f(gs,0)+' g'],['Average force',f(J/v.t/1000,1)+' kN']],msg:v.t<=0.015?'<b>Hitting something hard:</b> the stop takes about a hundredth of a second and the peak deceleration is well over 100 g.':v.t>=0.12?'With the stop stretched to around a tenth of a second or more, the peak stays near 15 g or below: survivable. Same impulse, a fraction of the force.':''}}});

push('impact',FB.SKETCH({after:3,id:'skCol',title:'Your turn: sketch the speeds after an elastic collision',cap:'Ball A at 1 m/s hits ball B at rest; e = 1. Drag the handles to the velocity you expect afterwards, for mass ratios mA/mB of 0.25, 0.5, 1, 2 and 4.',
 xs:[0.25,0.5,1,2,4],xr:[0,4.3],yr:[-1,2],st:0.01,unit:'m/s',xt:[0,1,2,3,4],yt:[-1,0,1,2],xl:'mass ratio mA/mB',yl:'velocity after (m/s)',lab:x=>'mA/mB = '+x,fmt:x=>(+x).toFixed(2),
 cases:[{n:'Ball B, the one that was hit',f:q=>2*q/(1+q),ok:'2q/(1+q): 0.4, 0.67, 1, 1.33, 1.6. A heavy ball can send a light one off at up to twice its own speed.',hint:'From momentum and e = 1: vB′ = 2mA/(mA + mB) × vA.'},
  {n:'Ball A, the one that hit',f:q=>(q-1)/(q+1),ok:'(q − 1)/(q + 1): a light ball bounces back (negative), equal masses stop dead, a heavy ball carries on more slowly.',hint:'vA′ = (mA − mB)/(mA + mB) × vA. It changes sign at equal masses.'}]}));


/* ---------- Energy methods ---------- */
push('energym',{after:-1,id:'tri',gate:true,title:'Test your guess',cap:'A beam that deflects 1 mm per kN. As the load grows from zero to P, the deflection grows with it. The work done, stored as strain energy, is the shaded area under the line.',h:[300,400],
 c:[{k:'P',l:'Final load P',min:0,max:10,st:0.1,v:5,u:'kN'}],
 draw:({v,W,H,nar})=>{const b0={x:nar?54:80,y:24,w:W-(nar?74:130),h:H-80};
  const pl=plot(b0,[0,10.5],[0,10.5],[{pts:[[0,0],[v.P,v.P]],c:RD,w:2.6,fill:1,op:0.25},{pts:[[0,0],[10,10]],c:MU,w:1.2,dash:1}],{xt:[0,2,4,6,8,10],yt:[0,5,10],xl:'deflection δ (mm)',yl:'load (kN)'});
  const U=0.5*v.P*v.P;let g=pl.s+dot(pl.X(v.P),pl.Y(v.P),AM,7);if(v.P>1.5)g+=T(pl.X(v.P*0.62),pl.Y(v.P*0.25),'U = ½Pδ',{a:'middle',s:12,c:RD});
  return {svg:g,ro:[['Deflection',f(v.P,1)+' mm'],['Strain energy U = ½Pδ',f(U,2)+' J'],['Compared with P = 5 kN',f(U/12.5,2)+'×']],msg:Math.abs(v.P-10)<0.05?'<b>Twice the load, four times the energy.</b> Doubling P doubles δ, and the triangle grows in both directions.':''}}});

push('energym',{after:6,id:'drop',title:'Dropping the load',cap:'A weight that would deflect a beam 2 mm if placed gently is dropped from a height h. The energy it brings, W(h + δ), must be stored by the beam as ½kδ². Slide the drop height.',h:[320,440],
 c:[{k:'h',l:'Drop height h',min:0,max:50,st:0.5,v:0,u:'mm'}],
 draw:({v,W,H,nar})=>{const st=2,fac=h=>1+Math.sqrt(1+2*h/st),b0={x:nar?54:80,y:24,w:W-(nar?74:130),h:H-80},pts=[];for(let h=0;h<=50.001;h+=0.5)pts.push([h,fac(h)]);
  const pl=plot(b0,[0,50],[0,9],[{pts,c:RD,w:2.6},{pts:[[0,1],[50,1]],c:MU,w:1.2,dash:1}],{xt:[0,10,20,30,40,50],yt:[0,1,2,4,6,8],xl:'drop height h (mm)',yl:'δmax ÷ δstatic'});
  const g=pl.s+dot(pl.X(v.h),pl.Y(fac(v.h)),AM,7)+T(pl.X(48),pl.Y(1)-6,'placed gently',{a:'end',s:12,c:MU});
  return {svg:g,ro:[['Impact factor',f(fac(v.h),2)],['Maximum deflection',f(st*fac(v.h),1)+' mm'],['Peak stress ÷ static stress',f(fac(v.h),2)]],msg:v.h<0.25?'<b>Released from touching (h = 0):</b> twice the static deflection and stress. A suddenly applied load is twice as severe as a gentle one.':v.h>=20?'A drop of only a couple of centimetres multiplies the stress by five or more: why dropped loads damage floors and crane hooks that easily carry the same weight hanging still.':''}}});

push('energym',FB.SKETCH({after:4,id:'skFrame',title:'Your turn: sketch how the tip moves as the post gets taller',cap:'L-frame with a 2 m arm, 10 kN at the tip, EI = 10 000 kN·m². Drag the handles to the deflection you expect for post heights of 1 to 5 m.',
 xs:[1,2,3,4,5],xr:[0,5.3],yr:[0,30],st:0.1,unit:'mm',xt:[0,1,2,3,4,5],yt:[0,10,20,30],xl:'post height H (m)',yl:'tip deflection (mm)',lab:x=>'H = '+x+' m',fmt:x=>(+x).toFixed(1),
 cases:[{n:'Vertical deflection',f:H=>(10*8/30000+10*4*H/10000)*1000,ok:'A straight line: 2.67 mm from the arm plus 4 mm for every metre of post (Pa²H/EI).',hint:'The arm’s share Pa³/3EI doesn’t depend on H; the post adds Pa²/EI per metre, because its moment Pa is the same all the way down.'},
  {n:'Horizontal deflection',f:H=>10*2*H*H/(2*10000)*1000,ok:'A parabola: PaH²/2EI = H² mm. Doubling the post quadruples the sway.',hint:'Only the post bends sideways: m from a horizontal unit load grows down the post, so δh = ∫Pa·y/EI dy.'}]}));


/* ---------- Unsymmetric bending & shear centre ---------- */
const secOutline=(q,X,Y)=>q.P.map(([x0,x1,y0,y1])=>R(X(x0-q.cx),Y(y1-q.cy),(x1-x0)*X.k,(y1-y0)*X.k,B,0.2,INK,1.3)).join('');
push('unsym',{after:-1,id:'tilt',gate:true,title:'Test your guess',cap:'The 150 × 100 × 12 angle, loaded in the direction of the red arrow. The amber arrow shows the direction it actually deflects. Turn the load.',h:[320,420],
 c:[{k:'phi',l:'Load direction from vertical',min:-90,max:90,st:1,v:0,u:'°'}],
 draw:({v,W,H,nar})=>{const q=FB.UNS({sec:'angle',M:10,phi:v.phi}),k=Math.min((H-60)/190,(W*(nar?0.8:0.45))/150),cx0=nar?W/2:W*0.3,cy0=H/2,X=x=>cx0+x*k,Y=y=>cy0-y*k;X.k=k;
  let g=secOutline(q,X,Y)+dot(X(0),Y(0),INK,4);const ph=v.phi*RAD,d=[Math.sin(ph),-Math.cos(ph)],dd=Math.hypot(q.a,q.b),u=[q.a/dd,q.b/dd],l=Math.min(110,H*0.32);
  g+=A(X(0)-d[0]*l*1.3,Y(0)+d[1]*l*1.3,X(0)-d[0]*14,Y(0)+d[1]*14,RD,2.6)+A(X(0),Y(0),X(0)+u[0]*l,Y(0)-u[1]*l,AM,3);
  const off=Math.acos(Math.max(-1,Math.min(1,d[0]*u[0]+d[1]*u[1])))/RAD;
  if(!nar)g+=T(W*0.62,60,'red: the load',{s:13,c:RD})+T(W*0.62,82,'amber: the way it deflects',{s:13,c:AM});
  return {svg:g,ro:[['Deflection off the load line',f(off,0)+'°'],['Peak stress (M = 10 kN·m)',f(q.peak,0)+' MPa']],msg:Math.abs(v.phi)<1?'<b>Down and sideways:</b> pushed straight down, the angle deflects about 44° off vertical, towards its weaker direction.':off<2?'<b>Along a principal axis:</b> now it deflects exactly along the load, with no sideways motion.':''}}});

push('unsym',{after:5,id:'shearc',title:'Where to push a channel',cap:'A 200 × 80 × 10 channel carrying 10 kN of shear. The amber arrows are the shear flow in the walls: along the flanges in opposite directions and down the web. Slide the line of the load across the section and read the twisting moment about the shear centre S.',h:[340,460],
 c:[{k:'x',l:'Load position, from the web centreline (negative = behind the web)',min:-60,max:80,st:1,v:40,u:'mm'}],
 draw:({v,W,H,nar})=>{const e=3*75*75/(6*75+190),k=Math.min((H-70)/220,(W*(nar?0.75:0.45))/170),ox=(nar?W*0.45:W*0.32),oy=H/2+10,X=x=>ox+x*k,Y=y=>oy-y*k;let g='';
  g+=R(X(-5),Y(100),10*k,200*k,B,0.2,INK,1.3)+R(X(5),Y(100),70*k,10*k,B,0.2,INK,1.3)+R(X(5),Y(-90),70*k,10*k,B,0.2,INK,1.3);
  g+=A(X(65),Y(95),X(15),Y(95),AM,2.2,8)+A(X(0),Y(70),X(0),Y(-70),AM,2.6,9)+A(X(15),Y(-95),X(65),Y(-95),AM,2.2,8);
  g+=dot(X(-e),Y(0),AM,6)+T(X(-e)-8,Y(0)+18,'S',{a:'end',s:12,c:AM});const cxg=(70*10*2*40)/(200*10+2*700);g+=dot(X(cxg),Y(0),INK,4)+T(X(cxg)+6,Y(0)+16,'G',{s:12});
  g+=A(X(v.x),Y(150),X(v.x),Y(108),RD,2.8)+L(X(v.x),Y(108),X(v.x),Y(-108),RD,1,D);const Tq=10*(v.x+e)/1000;
  if(Math.abs(Tq)>0.005){const r0=36,sg=Tq>0?1:-1,a0=-0.6,a1=0.9,cx=X(-e),cy=Y(0);g+=`<path d="M${(cx+r0*Math.cos(a0)).toFixed(1)},${(cy-r0*Math.sin(a0)).toFixed(1)} A${r0},${r0} 0 0 0 ${(cx+r0*Math.cos(a1)).toFixed(1)},${(cy-r0*Math.sin(a1)).toFixed(1)}" style="fill:none;stroke:${RD};stroke-width:2"/>`;
   g+=A(cx+r0*Math.cos(sg>0?a0+0.2:a1-0.2),cy-r0*Math.sin(sg>0?a0+0.2:a1-0.2),cx+r0*Math.cos(sg>0?a0:a1),cy-r0*Math.sin(sg>0?a0:a1),RD,2,8)}
  return {svg:g,ro:[['Shear centre behind the web',f(e,1)+' mm'],['Twisting moment about S',f(Math.abs(Tq),3)+' kN·m'],['Load offset from S',f(v.x+e,1)+' mm']],msg:Math.abs(v.x+e)<1.5?'<b>Through the shear centre:</b> the channel bends without twisting. S is outside the section, so a bracket is needed to put the load there.':Math.abs(v.x-cxg)<2?'Through the centroid G: it still twists, because G and S are on opposite sides of the web.':''}}});

push('unsym',FB.SKETCH({after:4,id:'skTilt',title:'Your turn: sketch the peak stress as the load tilts',cap:'M = 10 kN·m on a symmetric section. Drag the handles to the peak bending stress you expect with the load at 0°, 15°, 30°, 45° and 60° from vertical.',
 xs:[0,15,30,45,60],xr:[-3,63],yr:[0,40],st:0.1,unit:'MPa',xt:[0,15,30,45,60],yt:[0,10,20,30,40],xl:'load angle from vertical (°)',yl:'peak stress (MPa)',lab:x=>x+'°',fmt:x=>(+x).toFixed(1),
 cases:[{n:'Rectangle 100 × 200 (deep)',f:t=>15*Math.cos(t*RAD)+30*Math.sin(t*RAD),ok:'15 cos φ + 30 sin φ: it rises fast, to 28 MPa at 30° and a peak of 33.5 MPa near 63°. The weak axis takes over quickly.',hint:'Add the two components at the worst corner: My/Ix with M cos φ, and Mx/Iy with M sin φ, where the weak-axis term is twice as large per unit moment.'},
  {n:'Square 141 × 141 (same area)',f:t=>21.2*(Math.cos(t*RAD)+Math.sin(t*RAD)),ok:'21.2(cos φ + sin φ): worst at 45°, where the load points at a corner (30 MPa). Equal I in both directions, but corners still matter.',hint:'Here Ix = Iy, so both terms have the same coefficient, 21.2 MPa.'}]}));


/* ---------- Curved beams ---------- */
push('curved',{after:-1,id:'fibres',gate:true,title:'Test your guess',cap:'Two fibres in the back of a curved bar, one on the inside and one on the outside, each stretched by the same amount (the section rotates as a plane). Make the bar more sharply curved and compare their strains, which is extension divided by original length.',h:[280,380],
 c:[{k:'k',l:'Curvature: centroid radius ÷ depth',min:0.6,max:8,st:0.05,v:1.5}],
 draw:({v,W,H,nar})=>{const h=1,Rc=v.k*h,ri=Rc-h/2,ro=Rc+h/2,ei=1/ri,eo=1/ro,b0={x:nar?50:80,y:24,w:W-(nar?70:130),h:H-80},pi=[],po=[];for(let q=0.6;q<=8.0001;q+=0.05){pi.push([q,1/(q-0.5)]);po.push([q,1/(q+0.5)])}
  const pl=plot(b0,[0.6,8],[0,2.2],[{pts:pi,c:RD,w:2.6},{pts:po,c:B,w:2.6}],{xt:[1,2,4,6,8],yt:[0,1,2],xl:'Rc / h',yl:'strain (relative)'});
  const g=pl.s+dot(pl.X(v.k),pl.Y(Math.min(2.2,ei)),RD,7)+dot(pl.X(v.k),pl.Y(eo),B,7)+T(pl.X(1.1),pl.Y(2)+4,'inside fibre',{s:12,c:RD})+T(pl.X(5),pl.Y(1/5.5)-10,'outside fibre',{s:12,c:B});
  return {svg:g,ro:[['Inside ÷ outside strain',f(ro/ri,2)+'×']],msg:v.k<=1.05?'<b>The inside wins, by a lot:</b> its fibres are so much shorter that the same stretch is several times the strain.':v.k>=6?'Gently curved: the two fibres are almost the same length, so the beam behaves almost like a straight one.':''}}});

push('curved',FB.SKETCH({after:3,id:'skKi',title:'Your turn: sketch the curvature factor',cap:'For a rectangular section, how much bigger is the bending stress on the inner face than the straight-beam formula says? Drag the handles to the factor you expect at Rc/h = 0.75, 1, 1.5, 3 and 6.',
 xs:[0.75,1,1.5,3,6],xr:[0.5,6.3],yr:[0.8,2.2],st:0.01,unit:'',xt:[1,2,3,4,5,6],yt:[1,1.5,2],xl:'Rc / h',yl:'inner curvature factor',lab:x=>'Rc/h = '+x,fmt:x=>(+x).toFixed(2),
 cases:[{n:'Rectangle',f:k=>{const r=FB.CRV({sec:'rect',h:60,k,P:1});return (r.si-r.P/r.A)/(r.sti-r.P/r.A)},ok:'About 1.92, 1.52, 1.29, 1.14 and 1.07: steep below 1.5, and a few per cent once Rc is several depths.',hint:'At Rc/h = 1 the inner radius is only half the depth, so the inner fibres are very short. At Rc/h = 6 they are nearly as long as the outer ones.'},
  {n:'Circle',f:k=>{const r=FB.CRV({sec:'circ',h:60,k,P:1});return (r.si-r.P/r.A)/(r.sti-r.P/r.A)},ok:'Slightly higher than the rectangle at the same Rc/h (about 1.33 at 1.5): the circle has less material at the inner face to share the load.',hint:'Same trend as the rectangle, a little above it.'}]}));


/* ---------- Helical springs ---------- */
const zz=(x,y0,y1,w,turns)=>{const p=[[x,y0]];for(let i=1;i<turns*2;i++)p.push([x+(i%2?w:-w),y0+(y1-y0)*i/(turns*2)]);p.push([x,y1]);return p};
push('springs',{after:-1,id:'combo',gate:true,title:'Test your guess',cap:'Identical springs of 10 N/mm each, carrying a 20 N weight. Add springs and choose how they are joined.',h:[300,380],
 c:[{k:'N',l:'Number of springs',min:1,max:4,st:1,v:2},{k:'how',l:'Joined',opts:[['s','End to end (series)'],['p','Side by side (parallel)']],v:'s'}],
 draw:({v,W,H,nar})=>{const N=v.N,ser=v.how==='s',k=ser?10/N:10*N,dl=20/k,top=24,len=ser?Math.min(70,(H-110)/N-12):Math.min(120,H-150),sc=6;let g=L(W*0.15,top,W*(nar?0.6:0.45),top,INK,2.5);
  const xs=ser?[W*0.3]:[...Array(N)].map((_,i)=>W*0.3+(i-(N-1)/2)*Math.min(48,W*0.08));let y=top;
  if(ser){for(let i=0;i<N;i++){const L1=len+(20/10)*sc;g+=PL(zz(xs[0],y,y+L1,10,4),B,2);y+=L1;g+=dot(xs[0],y,INK,3)}}
  else{const L1=len+dl*sc;xs.forEach(x=>{g+=PL(zz(x,top,top+L1,8,5),B,2)});y=top+L1;g+=L(xs[0]-14,y,xs[xs.length-1]+14,y,INK,3)}
  g+=R(W*0.3-22,y,44,30,'var(--mut)',0.4,INK,1.2)+T(W*0.3,y+20,'20 N',{a:'middle',s:12});
  if(!nar)g+=T(W*0.6,60,'stretch: '+f(dl,1)+' mm',{s:16,k:1})+T(W*0.6,86,'combined stiffness: '+f(k,2)+' N/mm',{s:14});
  return {svg:g,ro:[['Combined stiffness',f(k,2)+' N/mm'],['Stretch under 20 N',f(dl,1)+' mm']],msg:ser&&N===2?'<b>Twice as far:</b> each spring carries the full 20 N and stretches 2 mm, so the pair stretches 4 mm. In series the combination is softer.':!ser&&N===2?'Side by side they share the load, 10 N each: half the stretch of one spring. In parallel, stiffnesses add.':''}}});

push('springs',{after:1,id:'wahl',title:'The price of a tight coil',cap:'Stress factors against the spring index C = D/d: Ks (direct shear only, dashed) and Wahl’s Kw (direct shear plus curvature, solid). Slide C.',h:[280,380],
 c:[{k:'C',l:'Spring index C = D/d',min:2.5,max:16,st:0.1,v:8}],
 draw:({v,W,H,nar})=>{const Kw=C=>(4*C-1)/(4*C-4)+0.615/C,Ks=C=>1+0.5/C,b0={x:nar?50:80,y:24,w:W-(nar?70:130),h:H-80},pw=[],ps=[];for(let C=2.5;C<=16.001;C+=0.1){pw.push([C,Kw(C)]);ps.push([C,Ks(C)])}
  const pl=plot(b0,[2.5,16],[1,1.75],[{pts:ps,c:MU,w:1.6,dash:1},{pts:pw,c:RD,w:2.6}],{xt:[4,8,12,16],yt:[1,1.25,1.5,1.75],xl:'C = D/d',yl:'stress factor'});
  let g=pl.s+P([[pl.X(4),b0.y],[pl.X(12),b0.y],[pl.X(12),b0.y+b0.h],[pl.X(4),b0.y+b0.h]],TL,0.07,'none',0)+T(pl.X(8),b0.y+14,'usual range',{a:'middle',s:12,c:TL})+dot(pl.X(v.C),pl.Y(Kw(v.C)),AM,7);
  return {svg:g,ro:[['Wahl factor Kw',f(Kw(v.C),3)],['Direct-shear factor Ks',f(Ks(v.C),3)],['Curvature’s share',f(100*(Kw(v.C)-Ks(v.C))/(Kw(v.C)-1),0)+'% of the increase']],msg:v.C<4?'A very tight coil: the inside of the wire carries 40% or more above the simple torsion stress, and it is hard to wind.':v.C>12?'A loose coil: the corrections are small, but the spring is floppy and prone to buckling and tangling.':''}}});

push('springs',FB.SKETCH({after:2,id:'skWire',title:'Your turn: sketch the deflection against wire diameter',cap:'A steel spring with 10 active coils carries 300 N. Drag the handles to the deflection you expect for wire diameters of 4 to 8 mm.',
 xs:[4,5,6,7,8],xr:[3.6,8.3],yr:[0,80],st:0.1,unit:'mm',xt:[4,5,6,7,8],yt:[0,20,40,60,80],xl:'wire diameter d (mm)',yl:'deflection (mm)',lab:x=>'d = '+x+' mm',fmt:x=>(+x).toFixed(1),
 cases:[{n:'Coil diameter 40 mm',f:d=>8*300*40**3*10/(79300*d**4),ok:'75.7, 31.0, 14.9, 8.1 and 4.7 mm: deflection falls with d⁴, so doubling the wire cuts it 16-fold.',hint:'δ = 8FD³n/(Gd⁴). Going from 4 to 8 mm divides it by 2⁴ = 16.'},
  {n:'Coil diameter 30 mm',f:d=>8*300*30**3*10/(79300*d**4),ok:'The same shape, scaled by (30/40)³ = 0.42: 31.9 mm at d = 4 down to 2.0 mm at d = 8.',hint:'A smaller coil is stiffer by the cube of the diameter ratio.'}]}));


/* ---------- Axial & torsional vibration of bars ---------- */
push('waves',{after:-1,id:'speed',gate:true,title:'Test your guess',cap:'Stiffness against density for some real materials. Every straight line through the origin is a line of constant wave speed c = √(E/ρ). Move your own material around.',h:[320,420],
 c:[{k:'E',l:'Young’s modulus E',min:1,max:220,st:1,v:69,u:'GPa'},{k:'rho',l:'Density ρ',min:500,max:9000,st:50,v:2700,u:'kg/m³'}],
 draw:({v,W,H,nar})=>{const b0={x:nar?54:80,y:24,w:W-(nar?70:130),h:H-80},cs=[2000,3000,4000,5000,6000],ser=cs.map(c=>{const x1=Math.min(9000,230e9/(c*c));return {pts:[[0,0],[x1,c*c*x1/1e9]],c:'var(--mut)',w:1,dash:1}});
  const pl=plot(b0,[0,9000],[0,230],ser,{xt:[0,3000,6000,9000],yt:[0,100,200],xl:'density ρ (kg/m³)',yl:'E (GPa)'});let g=pl.s;
  cs.forEach(c=>{const rr=Math.min(9000,230e9/(c*c));g+=T(pl.X(rr)+(rr>=9000?-4:-6),pl.Y(c*c*rr/1e9)+(rr>=9000?14:-4),f(c/1000,0)+' km/s',{s:11,c:MU,a:'end'})});
  [['steel',7850,200],['aluminium',2700,69],['titanium',4500,110],['copper',8900,117],['glass',2500,70],['concrete',2400,30]].forEach(([n,r,E])=>{g+=dot(pl.X(r),pl.Y(E),INK,4)+T(pl.X(r)+6,pl.Y(E)+(n==='glass'?14:-6),n,{s:11})});
  const c=Math.sqrt(v.E*1e9/v.rho);g+=dot(pl.X(v.rho),pl.Y(v.E),AM,7);
  return {svg:g,ro:[['Wave speed c = √(E/ρ)',f(c,0)+' m/s']],msg:Math.abs(c-5050)<150?'<b>Almost the same as steel.</b> Aluminium, titanium, glass and steel all sit close to the 5 km/s line: the stiffer metals are also the heavier ones.':''}}});

push('waves',{after:5,id:'pulse',title:'A pulse and its echo',cap:'A short compression pulse runs along a bar from the left at speed c. Slide time through one round trip (time in units of L/c) and choose what is at the far end. The curve is the stress along the bar.',h:[300,400],
 c:[{k:'t',l:'Time, in units of L/c',min:0,max:2.2,st:0.01,v:0.6},{k:'end',l:'Far end',opts:[['free','Free'],['fixed','Fixed']],v:'free'}],
 draw:({v,W,H,nar})=>{const w=0.25,g0=u=>u<=0&&u>=-w?Math.sin(PI*(u+w)/w):0,sg=v.end==='free'?1:-1,sig=x=>-g0(x-v.t)+sg*g0((2-x)-v.t),b0={x:nar?40:70,y:30,w:W-(nar?60:120),h:H-90},pts=[];for(let q=0;q<=300;q++){const x=q/300;pts.push([x,sig(x)])}
  const pl=plot(b0,[0,1],[-2.2,2.2],[{pts,c:B,w:2.6}],{xt:[0,0.5,1],xf:t=>t===0?'0':t===1?'L':'L/2',yt:[-2,-1,0,1,2],yl:'stress (× pulse)',xl:''});let g=pl.s;
  g+=R(b0.x,b0.y-22,b0.w,12,'var(--mut)',0.25,INK,1);if(v.end==='fixed')g+=S.wall(b0.x+b0.w+3,b0.y-28,b0.y+2,1);
  g+=T(b0.x+b0.w-4,pl.Y(-1.7),'compression',{a:'end',s:11,c:RD})+T(b0.x+b0.w-4,pl.Y(1.7),'tension',{a:'end',s:11,c:B});
  const mx=Math.max(...pts.map(p=>p[1])),mn=Math.min(...pts.map(p=>p[1]));
  return {svg:g,ro:[['Largest tension',f(Math.max(0,mx),2)+' × pulse'],['Largest compression',f(Math.max(0,-mn),2)+' × pulse']],msg:v.end==='free'&&v.t>1.1&&v.t<1.9?'<b>Back as tension.</b> The free end can’t carry stress, so the reflection cancels the pulse there and returns with its sign flipped.':v.end==='fixed'&&Math.abs(v.t-1+w/2)<0.06?'At the fixed end the incoming and reflected pulses add: the stress there briefly doubles.':''}}});

push('waves',FB.SKETCH({after:2,id:'skLen',title:'Your turn: sketch the first frequency against length',cap:'A steel bar (c = 5050 m/s) vibrating axially. Drag the handles to the lowest natural frequency you expect for lengths of 0.5, 1, 2, 3 and 4 m.',
 xs:[0.5,1,2,3,4],xr:[0,4.2],yr:[0,5500],st:10,unit:'Hz',xt:[0,1,2,3,4],yt:[0,1000,2000,3000,4000,5000],xl:'length L (m)',yl:'f₁ (Hz)',lab:x=>'L = '+x+' m',fmt:x=>String(Math.round(x)),
 cases:[{n:'Fixed at one end, free at the other',f:L=>5048/(4*L),ok:'c/4L: 2524, 1262, 631, 421 and 315 Hz. Halve the length and the frequency doubles.',hint:'A quarter of a wavelength fits a fixed–free bar, so λ = 4L and f = c/λ.'},
  {n:'Fixed at both ends',f:L=>5048/(2*L),ok:'c/2L: twice the fixed–free values at every length.',hint:'Half a wavelength fits between two fixed ends: λ = 2L.'}]}));


/* ---------- Rotor whirl ---------- */
push('whirl',{after:-1,id:'selfc',gate:true,title:'Test your guess',cap:'Looking along a whirling shaft: O is the bearing line, W the shaft centre, G the centre of mass, offset e from W (the offset is enlarged). Slide the speed up through the critical speed (ζ = 0.05).',h:[300,400],
 c:[{k:'q',l:'Speed ÷ critical speed',min:0,max:4,st:0.01,v:0.5}],
 draw:({v,W,H,nar})=>{const z=0.05,q=v.q,ra=q*q/Math.hypot(1-q*q,2*z*q),ph=Math.atan2(2*z*q,1-q*q),cx=nar?W/2:W*0.32,cy=H/2,e=Math.min(60,H*0.16),R=Math.min(e*Math.min(ra,3.4),H*0.4);
  let g=C(cx,cy,R,B,'none',1.4)+dot(cx,cy,INK,4)+T(cx-8,cy+16,'O',{a:'end',s:12});const wx=cx+R,wy=cy,gx=wx+e*Math.cos(ph),gy=wy-e*Math.sin(ph);
  g+=L(cx,cy,wx,wy,B,2)+L(wx,wy,gx,gy,RD,2)+dot(wx,wy,B,6)+dot(gx,gy,RD,6)+T(wx+4,wy+18,'W',{s:12,c:B})+T(gx+8,gy-8,'G',{s:12,c:RD});
  if(!nar)g+=T(W*0.62,60,'distance of G from O: '+f(Math.hypot(gx-cx,gy-cy)/e,2)+' e',{s:13,k:1})+T(W*0.62,84,'phase of the bow behind G: '+f(ph/RAD,0)+'°',{s:13});
  return {svg:g,ro:[['Whirl radius',f(ra,2)+' e'],['Phase lag',f(ph/RAD,0)+'°']],msg:q>=2.5?'<b>Self-centred:</b> the shaft whirls with radius close to e, but on the opposite side, so G sits almost on the bearing line O. The disc spins about its own centre of mass.':Math.abs(q-1)<0.03?'At the critical speed the whirl is limited only by damping (here 10 e, off the circle scale) and the bow lags G by 90°.':''}}});

push('whirl',{after:4,id:'runup',title:'Running up through the critical speed',cap:'A rotor (ζ = 0.02) is accelerated steadily from rest to 2.5 times its critical speed. Choose how long the run-up takes, counted in revolutions at the critical speed. Blue: the whirl during the run-up; dashed: the steady-state curve.',h:[300,420],
 c:[{k:'N',l:'Run-up length (revolutions at the critical speed)',min:5,max:600,st:5,v:40}],
 draw:({v,W,H,nar})=>{const z=0.02,qm=2.5,al=qm/(2*PI*v.N),T0=qm/al,dt=0.02,n=Math.ceil(T0/dt);let x=0,y=0,vx=0,vy=0,pk=0,pq=0;const pts=[[0,0]],every=Math.max(1,Math.floor(n/600));
  const acc=(t,x,y,vx,vy)=>{const Om=al*t,th=0.5*al*t*t,fx=Om*Om*Math.cos(th)+al*Math.sin(th),fy=Om*Om*Math.sin(th)-al*Math.cos(th);return [fx-2*z*vx-x,fy-2*z*vy-y]};
  for(let i=0;i<n;i++){const t=i*dt,a1=acc(t,x,y,vx,vy),x2=x+vx*dt/2,y2=y+vy*dt/2,u2=vx+a1[0]*dt/2,w2=vy+a1[1]*dt/2,a2=acc(t+dt/2,x2,y2,u2,w2),x3=x+u2*dt/2,y3=y+w2*dt/2,u3=vx+a2[0]*dt/2,w3=vy+a2[1]*dt/2,a3=acc(t+dt/2,x3,y3,u3,w3),x4=x+u3*dt,y4=y+w3*dt,u4=vx+a3[0]*dt,w4=vy+a3[1]*dt,a4=acc(t+dt,x4,y4,u4,w4);
   x+=dt/6*(vx+2*u2+2*u3+u4);y+=dt/6*(vy+2*w2+2*w3+w4);vx+=dt/6*(a1[0]+2*a2[0]+2*a3[0]+a4[0]);vy+=dt/6*(a1[1]+2*a2[1]+2*a3[1]+a4[1]);const r=Math.hypot(x,y);if(r>pk){pk=r;pq=al*(t+dt)}if(i%every===0)pts.push([al*(t+dt),r])}
  const ss=[];for(let q=0;q<=qm+1e-9;q+=0.01)ss.push([q,q*q/Math.hypot(1-q*q,2*z*q)]);const b0={x:nar?50:80,y:24,w:W-(nar?70:130),h:H-80};
  const pl=plot(b0,[0,qm],[0,26],[{pts:ss,c:MU,w:1.4,dash:1},{pts,c:B,w:1.6}],{xt:[0,0.5,1,1.5,2,2.5],yt:[0,5,10,15,20,25],xl:'speed ÷ critical speed',yl:'whirl ÷ e'});
  return {svg:pl.s+dot(pl.X(pq),pl.Y(Math.min(26,pk)),AM,7),ro:[['Peak whirl during run-up',f(pk,1)+' e'],['Steady-state peak',f(1/(2*z),1)+' e'],['Peak reached at',f(pq,2)+' × critical']],msg:v.N<=20?'<b>A quick run-up:</b> the rotor passes the critical speed before the whirl can build up, reaching only a fraction of the steady-state peak, a little above the critical speed.':v.N>=400?'A slow run-up gives the whirl time to grow almost to the full steady-state peak: the rotor is effectively dwelling at the critical speed.':''}}});

push('whirl',FB.SKETCH({after:3,id:'skWh',title:'Your turn: sketch the whirl against speed',cap:'Drag the handles to the whirl radius (as a multiple of the unbalance e) that you expect at 0.5, 0.8, 1.25, 2 and 3 times the critical speed.',
 xs:[0.5,0.8,1.25,2,3],xr:[0,3.2],yr:[0,4],st:0.01,unit:'× e',xt:[0,1,2,3],yt:[0,1,2,3,4],xl:'speed ÷ critical speed',yl:'r / e',lab:x=>x+' × critical',fmt:x=>(+x).toFixed(2),
 cases:[{n:'Light damping (ζ = 0.05)',f:q=>q*q/Math.hypot(1-q*q,0.1*q),ok:'0.33, 1.73, 2.75, 1.33, 1.12: up steeply to the critical speed (off the chart there), then falling back towards 1 as the rotor self-centres.',hint:'r/e = q²/|1 − q²| with little damping: at q = 2 that is 4/3, at q = 3, 9/8.'},
  {n:'Heavy damping (ζ = 0.3)',f:q=>q*q/Math.hypot(1-q*q,0.6*q),ok:'A much lower peak (about 1.7 e near the critical speed) but the same limit of 1 at high speed.',hint:'Damping caps the peak at about 1/2ζ = 1.7, and hardly matters far from the critical speed.'}]}));

}
