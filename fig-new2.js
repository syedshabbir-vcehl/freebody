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
}
