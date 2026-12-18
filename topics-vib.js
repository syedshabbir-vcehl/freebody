/* Vibrations topics */
{
const {$,D2R,reduce,fmt,chart,fig,rig,ri,pick,add}=FB;

let SD={};
function sdofX(wn,z,x0,v0){if(z<0.999){const wd=wn*Math.sqrt(1-z*z),B=(v0+z*wn*x0)/wd;return t=>Math.exp(-z*wn*t)*(x0*Math.cos(wd*t)+B*Math.sin(wd*t))}if(z<=1.001)return t=>(x0+(v0+wn*x0)*t)*Math.exp(-wn*t);const q=wn*Math.sqrt(z*z-1),s1=-z*wn+q,s2=-z*wn-q,A=(v0-s2*x0)/(s1-s2),B=x0-A;return t=>A*Math.exp(s1*t)+B*Math.exp(s2*t)}
add({id:'sdof',s:'vib',t:'Free vibration & damping',short:'Mass-spring-damper: natural frequency, damping ratio, decay.',
lede:'Pull the mass aside and let go. Change the mass, stiffness and damping, and watch the motion and its time history together.',
c:[{id:'m',l:'Mass m',min:0.5,max:20,st:0.5,v:2,u:'kg'},{id:'k',l:'Stiffness k',min:100,max:5000,st:50,v:800,u:'N/m'},{id:'z',l:'Damping ratio ζ',min:0,max:2,st:0.01,v:0.08,u:''},{id:'x0',l:'Initial displacement x₀',min:-50,max:50,st:1,v:30,u:'mm'},{id:'v0',l:'Initial velocity v₀',min:-1000,max:1000,st:10,v:0,u:'mm/s'}],
predict:{q:"You load a car’s boot with heavy luggage and push down on it. Compared with the empty car, it bounces…",o:["more slowly","faster","at the same rate","not at all"],a:0,why:"Same springs, more mass to move: the extra mass makes each bounce take longer, so the natural frequency drops."},
lesson:[
 {set:{m:2,k:800,z:0,x0:30,v0:0},say:'A 2 kg mass on an 800 N/m spring, pulled 30 mm and released. With no damping it oscillates forever at \\(\\omega_n = \\sqrt{k/m} = 20\\) rad/s.'},
 {set:{k:3200},say:'Make the spring four times stiffer and it oscillates twice as fast: \\(\\omega_n\\) goes with \\(\\sqrt{k}\\).'},
 {set:{k:800,z:0.08},say:'Add a damper. Each swing loses the same <i>fraction</i> of its amplitude, so the peaks fall along an exponential envelope, \\(e^{-\\zeta\\omega_n t}\\).'},
 {set:{z:1},say:'At <b>critical damping</b>, \\(\\zeta = 1\\), the mass returns as fast as possible without overshooting. Car suspensions sit a little below this.'},
 {set:{z:2},say:'<b>Over-damped</b>: with too much damping, the mass creeps back slowly.'},
 {set:{z:0.05},say:'Real structures have \\(\\zeta \\approx 0.01\\)–0.05. Take two successive peaks: \\(\\delta = \\ln(x_n/x_{n+1})\\) and \\(\\zeta \\approx \\delta/2\\pi\\). That is how engineers measure the damping of real bridges.'}],
eq:'\\[m\\ddot x+c\\dot x+kx=0\\]\\[\\omega_n=\\sqrt{k/m},\\quad \\zeta=\\frac{c}{2\\sqrt{km}},\\quad \\omega_d=\\omega_n\\sqrt{1-\\zeta^2}\\]\\[\\delta=\\ln\\frac{x_n}{x_{n+1}}=\\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}\\]',
mis:['Mixing up ω (rad/s) and f (Hz): f = ω/2π.','Expecting damping to change the frequency much. At ζ = 0.1, ωd is still 99.5% of ωn.','Thinking the peaks shrink by the same amount each cycle. They shrink by the same ratio: the decay is exponential.','Adding gravity to the equation of motion. Measured from the static equilibrium position, gravity and the spring’s initial stretch cancel.','Combining springs the wrong way round: parallel springs add, series springs combine like resistors in parallel.','Assuming more damping always settles faster. Beyond critical (ζ > 1) the return gets slower again.'],
try:['Set ζ = 0: no energy loss.','Compare ζ = 1 with ζ = 1.5.','Quadruple k and check that the period halves.'],
reflect:['Why does a stiffer, lighter structure vibrate at a higher pitch?','Where would you want high damping, and where low?'],
quiz:[
 ()=>{const m=ri(1,10,1),k=ri(200,5000,100);return{q:`A ${m} kg mass hangs on a spring of stiffness ${k} N/m. What is its natural frequency in rad/s?`,type:'num',ans:Math.sqrt(k/m),unit:'rad/s',mis:[[k/m,'Take the square root: ωn = √(k/m).'],[Math.sqrt(k/m)/(2*Math.PI),'That is in hertz. The question asks for rad/s: ωn = √(k/m).'],[Math.sqrt(m/k),'Inverted: ωn = √(k/m).']],why:`ωn = √(k/m) = √(${k}/${m}) = ${fmt(Math.sqrt(k/m))} rad/s.`}},
 ()=>{const m=ri(1,10,1),k=ri(200,5000,100);return{q:`A ${m} kg mass on a ${k} N/m spring. What is its natural frequency in Hz?`,type:'num',ans:Math.sqrt(k/m)/(2*Math.PI),unit:'Hz',mis:[[Math.sqrt(k/m),'That is ωn in rad/s. Divide by 2π for hertz.'],[Math.sqrt(k/m)*2*Math.PI,'Divide by 2π to go from rad/s to Hz, do not multiply.'],[Math.sqrt(k/m)/Math.PI,'Divide by 2π, not π.']],why:`f = ωn/2π = ${fmt(Math.sqrt(k/m))}/2π = ${fmt(Math.sqrt(k/m)/(2*Math.PI))} Hz.`}},
 ()=>{const m=ri(1,10,1),k=ri(200,5000,100);return{q:`What is the critical damping coefficient for m = ${m} kg and k = ${k} N/m?`,type:'num',ans:2*Math.sqrt(k*m),unit:'N·s/m',mis:[[Math.sqrt(k*m),'c_c = 2√(km): you left out the 2.'],[2*Math.sqrt(k/m),'It is √(k m), not √(k/m).']],why:`c_c = 2√(km) = 2√(${k} × ${m}) = ${fmt(2*Math.sqrt(k*m))} N·s/m.`}},
 ()=>{const a=ri(20,50,1),b=ri(10,a-2,1),d=Math.log(a/b);return{q:`Two successive peaks of a decaying vibration are ${a} mm and ${b} mm. Estimate the damping ratio ζ.`,type:'num',ans:d/Math.sqrt(4*Math.PI**2+d*d),unit:'',tol:0.04,mis:[[d,'That is the log decrement δ. Convert it: ζ = δ / √(4π² + δ²).'],[(a-b)/a,'That is the fractional drop. Use δ = ln(x₁/x₂), then ζ = δ / √(4π² + δ²).']],why:`δ = ln(${a}/${b}) = ${fmt(d)}, so ζ = δ/√(4π² + δ²) = ${fmt(d/Math.sqrt(4*Math.PI**2+d*d))}.`}}],
fig:()=>fig('sd',170)+`<p class="ft">Displacement x(t)</p>`+fig('sd2',270)+`<p class="cap">Dashed lines are the decay envelope. The animation plays the six periods shown in a 4-second loop.</p>`,
draw(v){
  const m=v.m,k=v.k,z=v.z,wn=Math.sqrt(k/m),cc=2*Math.sqrt(k*m),c=z*cc,f=sdofX(wn,z,v.x0/1000,v.v0/1000),tE=6*2*Math.PI/wn;
  const t=[],x=[],ep=[],en=[];let X=0;if(z<0.999){const wd=wn*Math.sqrt(1-z*z),B=(v.v0+z*wn*v.x0)/wd;X=Math.hypot(v.x0,B)}
  for(let i=0;i<=500;i++){const ti=tE*i/500;t.push(ti);x.push(f(ti)*1000);if(z<0.999&&z>0){const e=X*Math.exp(-z*wn*ti);ep.push(e);en.push(-e)}}
  const xm=Math.max(...x.map(Math.abs),1e-9),ym=Math.max(xm*1.15,1);
  const ser=[{y:x,c:'var(--blue)',w:2.8}];if(ep.length)ser.unshift({y:ep,c:'var(--mut)',dash:'5 4',w:1.2},{y:en,c:'var(--mut)',dash:'5 4',w:1.2});
  const ch=chart($('#sd2'),{x:t,series:ser,ymin:-ym,ymax:ym,xl:'time t (s)',yl:'x (mm)'});
  $('#sd2').insertAdjacentHTML('beforeend','<circle class="cur" r="6" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/>');
  const R=rig($('#sd'),{});SD={f,tE,ch,R,xm:xm/1000,cur:$('#sd2 .cur')};R.set(0,v.x0/1000/SD.xm*R.amp,null);
  SD.cur.setAttribute('cx',ch.sx(0));SD.cur.setAttribute('cy',ch.sy(x[0]));
  const reg=z<0.999?(z===0?'Undamped: oscillates forever':'Under-damped: oscillates and decays'):z<=1.001?'Critically damped: fastest return, no overshoot':'Over-damped: creeps back slowly';
  const ro=[['Behaviour',reg,'',1],['Natural frequency ωₙ',fmt(wn),'rad/s'],['fₙ = ωₙ / 2π',fmt(wn/2/Math.PI),'Hz'],['Period Tₙ',fmt(2*Math.PI/wn),'s'],['Damping coefficient c',fmt(c),'N·s/m'],['Critical damping c꜀',fmt(cc),'N·s/m']];
  if(z<0.999)ro.push(['Damped frequency ω_d',fmt(wn*Math.sqrt(1-z*z)),'rad/s'],['Log decrement δ',fmt(2*Math.PI*z/Math.sqrt(1-z*z)),'']);
  return{ro}
},
tick(ts){if(!SD.R||!SD.cur||!SD.cur.isConnected)return;const t=(ts%4)/4*SD.tE,x=SD.f(t);SD.R.set(0,x/SD.xm*SD.R.amp,null);SD.cur.setAttribute('cx',SD.ch.sx(t).toFixed(1));SD.cur.setAttribute('cy',SD.ch.sy(x*1000).toFixed(1))}
});

let FD={};
add({id:'forced',s:'vib',t:'Forced vibration & resonance',short:'Frequency response, phase and vibration isolation.',
lede:'Shake the system at different frequencies. Find resonance, watch the phase lag change, then shake the base instead to see how isolation works.',
c:[{id:'md',l:'Excitation',v:'f',opts:[['f','Harmonic force on the mass'],['b','Moving base (isolation)']]},{id:'z',l:'Damping ratio ζ',min:0.01,max:1,st:0.01,v:0.1,u:''},{id:'r',l:'Frequency ratio r = ω/ωₙ',min:0,max:3,st:0.01,v:0.85,u:''},{id:'X',l:'Input amplitude (F₀/k or Y)',min:1,max:20,st:0.5,v:5,u:'mm'}],
predict:{q:"You push a child on a swing exactly in time with its natural rhythm, every single time. What stops the swing going higher and higher forever?",o:["Air resistance and friction (damping)","The child’s weight","The stiffness of the chains","Nothing: it keeps growing forever"],a:0,why:"Pushing in rhythm adds a little energy every swing. Damping removes more energy as the swings get bigger, and the swing levels off where the two balance. Without damping it really would keep growing."},
lesson:[
 {set:{md:'f',z:0.1,r:0.2,X:5},say:'Drive the mass slowly (r = 0.2). The spring dominates: the mass follows the force, and the amplitude is about the static deflection.'},
 {set:{r:0.9},say:'Approach the natural frequency. The response grows quickly.'},
 {set:{r:1},say:'At \\(r = 1\\), inertia and the spring cancel and only damping resists. The amplitude is \\(1/(2\\zeta) = 5\\) times static, and the mass lags the force by exactly 90°.'},
 {set:{r:2.5},say:'Well above resonance, the mass can’t keep up. It moves against the force with a small amplitude: inertia dominates.'},
 {set:{md:'b'},say:'Now shake the base instead. Above \\(r = \\sqrt2\\), the mass moves <i>less</i> than the base: <b>isolation</b>. Machine mounts are made soft for exactly this reason.'},
 {set:{z:0.5},say:'Here more damping makes isolation <i>worse</i>. Damping helps at resonance but hurts above √2: a real design trade-off.'}],
eq:'\\[m\\ddot x+c\\dot x+kx=F_0\\sin\\omega t\\]\\[\\frac{X}{F_0/k}=\\frac{1}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}},\\quad \\tan\\phi=\\frac{2\\zeta r}{1-r^2}\\]\\[TR=\\frac{\\sqrt{1+(2\\zeta r)^2}}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}\\]',
mis:['Thinking the peak is exactly at r = 1. With damping it sits at r = √(1 − 2ζ²).','Adding damping to improve isolation at high r. It helps at resonance but hurts above √2.','Making isolator mounts stiff to “hold the machine steady”. Stiff mounts raise ωₙ towards the running speed; isolation needs soft mounts.','Expecting the steady vibration at the natural frequency. It is at the forcing frequency; the natural frequency only sets how big it is.','Forgetting the phase. At resonance the motion lags the force by 90°, whatever the damping.','Using ω in rpm or Hz when r needs both in the same units. Convert before dividing.'],
try:['ζ = 0.05: sweep r through 1.','Watch the animation at r = 0.3, 1 and 2.','In base mode, find where every curve crosses 1.'],
reflect:['Why do soldiers break step when marching across a bridge?','Your PC fan rattles the desk at one speed only. Explain what is happening and two ways to fix it.'],
quiz:[
 ()=>{const r=pick([0.5,0.8,1.5,2]),z=pick([0.05,0.1,0.2]),H=1/Math.sqrt((1-r*r)**2+(2*z*r)**2);return{q:`A system with ζ = ${z} is driven at r = ${r}. What is the magnification factor X/(F₀/k)?`,type:'num',ans:H,unit:'',mis:[[1/Math.abs(1-r*r),'Include the damping term (2ζr)² under the root.',1],[1/Math.sqrt((1-r*r)**2+(z*r)**2),'The damping term is (2ζr)², with the 2.',1]],why:`MF = 1/√((1 − r²)² + (2ζr)²) = ${fmt(H)}.`}},
 ()=>{const z=pick([0.02,0.05,0.1,0.25]);return{q:`About how many times the static deflection is the resonant amplitude of a system with ζ = ${z}?`,type:'num',ans:1/(2*z),unit:'×',tol:0.03,mis:[[1/z,'At resonance MF = 1/(2ζ): you left out the 2.']],why:`At resonance MF ≈ 1/(2ζ) = ${fmt(1/(2*z))}.`}},
 ()=>{const N=pick([600,900,1200,1500,1800,2400,3000]),f=N/60;return{q:`A machine runs at ${N} rpm. For its mounts to isolate vibration, their natural frequency must be below what value, in Hz?`,type:'num',ans:f/Math.SQRT2,unit:'Hz',mis:[[f,'That is the running frequency. For isolation the mounts must be well below it: fn < f/√2.'],[f*Math.SQRT2,'Divide by √2: isolation needs f/fn > √2.'],[N/Math.SQRT2,'Convert rpm to Hz first: divide by 60.']],why:`Isolation needs r = f/fn > √2, so fn < ${fmt(f)}/√2 = ${fmt(f/Math.SQRT2)} Hz.`}},
 ()=>({q:'At resonance (r = 1), the steady-state response lags the applied force by…',type:'mc',o:['90°','0°','180°','45°'],a:0,diag:[null,'0° is the low-frequency limit, r ≪ 1.','180° is the high-frequency limit, r ≫ 1.','45° happens below resonance, not at it.'],why:'tan φ = 2ζr/(1 − r²) goes to infinity at r = 1, so φ = 90° whatever the damping.'})],
fig:()=>fig('fd',170)+`<p class="ft" id="fdt">Amplitude ratio</p>`+fig('fd2',270)+`<div class="cmp row"><button class="btn" type="button" id="fdsave">Save this curve to compare</button><button class="btn" type="button" id="fdclr" hidden>Clear saved curve</button><span class="cmpq" id="fdq" hidden></span></div><p class="cap">Grey curves: ζ = 0.05, 0.1, 0.2, 0.5 and 1. Red: your ζ. Blue dashed: a curve you saved. The amber dot is your operating point.</p><p class="ft">Phase lag φ (degrees)</p>`+fig('fd3',190),
draw(v){
  const z=v.z,r=v.r,base=v.md==='b';
  const Hf=(r,z)=>{const den=Math.sqrt((1-r*r)**2+(2*z*r)**2);return base?Math.sqrt(1+(2*z*r)**2)/den:1/den};
  const Pf=(r,z)=>(base?Math.atan2(2*z*r**3,1-r*r+(2*z*r)**2):Math.atan2(2*z*r,1-r*r))/D2R;
  const rs=[...Array(301).keys()].map(i=>i/100),fam=[0.05,0.1,0.2,0.5,1],cur=rs.map(q=>Hf(q,z)),Hv=Hf(r,z),ph=Pf(r,z),pk=Math.max(...cur);
  const ser=fam.map(zz=>({y:rs.map(q=>Hf(q,zz)),c:'var(--mut)',w:1.2}));ser.push({y:cur,c:'var(--red)',w:3});if(base)ser.push({y:rs.map(()=>1),c:'var(--ink)',dash:'3 4',w:1});
  $('#fdt').textContent=base?'Transmissibility X/Y':'Magnification factor X/(F₀/k)';
  const sv=FB.FCMP&&FB.FCMP.md===v.md?FB.FCMP:null,Hs=sv?Hf(r,sv.z):null;let pks=pk;const mks=[{x:r,y:Hv,c:'var(--amber)',t:fmt(Hv)}];
  if(sv){const sc=rs.map(q=>Hf(q,sv.z)),am=a=>a.indexOf(Math.max(...a)),is=am(sc),ic=am(cur);pks=Math.max(pk,...sc);ser.push({y:sc,c:'var(--blue)',w:2.6,dash:'7 5'});
   if(Math.abs(sv.z-z)>1e-9){mks.unshift({x:rs[is],y:sc[is],c:'var(--blue)',t:'saved ζ = '+fmt(sv.z)});if(Math.abs(rs[ic]-r)<0.2||rs[ic]<0.02)mks[mks.length-1].t=fmt(Hv)+', now ζ = '+fmt(z);else mks.push({x:rs[ic],y:cur[ic],c:'var(--red)',t:'now ζ = '+fmt(z)})}}
  chart($('#fd2'),{x:rs,series:ser,ymin:0,ymax:Math.min(Math.max(pks*1.1,2.5),sv?30:12),xl:'frequency ratio r = ω/ωₙ',yl:base?'X / Y':'X / (F₀/k)',mk:mks,vl:base?[{x:Math.SQRT2,t:'r = √2'}]:[{x:1,t:'r = 1'}]});
  {const bs=$('#fdsave'),bc=$('#fdclr'),q=$('#fdq');if(bs&&!bs.dataset.w){bs.dataset.w=1;bs.addEventListener('click',()=>{const V=FB.vals();FB.FCMP={z:V.z,md:V.md};FB.setVal('z',V.z)});bc.addEventListener('click',()=>{FB.FCMP=null;FB.setVal('z',FB.vals().z)})}
   if(bc){bc.hidden=!sv;q.hidden=!sv;bs.textContent=sv?'Save this curve instead':'Save this curve to compare';if(sv)q.textContent=Math.abs(sv.z-z)<1e-9?'Now change only ζ and compare the two curves.':`At r = ${fmt(r)}: ${fmt(Hs)} saved vs ${fmt(Hv)} now (${fmt(Hv/Hs)}×). Why did changing only ζ do that?`}}
  chart($('#fd3'),{x:rs,series:[...fam.map(zz=>({y:rs.map(q=>Pf(q,zz)),c:'var(--mut)',w:1.2})),{y:rs.map(q=>Pf(q,z)),c:'var(--red)',w:3}],ymin:0,ymax:180,xl:'frequency ratio r',yl:'φ (°)',mk:[{x:r,y:ph,c:'var(--amber)',t:`${fmt(ph)}°`}]});
  const R=rig($('#fd'),{base}),u=R.amp/Math.max(1,Hv);FD={R,u,Hv,ph:ph*D2R,base};R.set(0,0,base?null:0);
  const ro=[[base?'Transmissibility':'Magnification factor',fmt(Hv),'',1],['Response amplitude X',fmt(Hv*v.X),'mm'],['Phase lag φ',fmt(ph),'°']];if(sv)ro.push(['Saved curve (ζ = '+fmt(sv.z)+') at this r',fmt(Hs),'']);
  if(!base){if(z<Math.SQRT1_2)ro.push(['Peak at r',fmt(Math.sqrt(1-2*z*z)),''],['Peak magnification',fmt(1/(2*z*Math.sqrt(1-z*z))),'']);else ro.push(['Resonance peak','none (ζ ≥ 0.707)',''])}
  const note=base?(r>Math.SQRT2?'Isolating: the mass moves less than the base.':'Not isolating: isolation needs r above √2.'):(r<0.8?'Below resonance: the mass moves with the force.':r<=1.2?'Near resonance: large motion, about a quarter cycle behind the force.':'Above resonance: the mass moves against the force.');
  return{ro,note}
},
tick(ts){if(!FD.R)return;const w=2*Math.PI/1.6,a=w*ts;FD.R.set(FD.base?FD.u*Math.sin(a):0,FD.u*FD.Hv*Math.sin(a-FD.ph),FD.base?null:46*Math.sin(a))}
});
}
