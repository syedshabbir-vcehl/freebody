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

}
