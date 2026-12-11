/* New Vibrations chapters: Rayleigh, rotating unbalance, two-DOF modes, absorber, strings & beams, FFT */
{
const {$,D2R,reduce,fmt,n0,arrow,tip,hatch,zig,arc,chart,fig,ri,pick,add}=FB;const CH=FB.CH=FB.CH||{};

/* horizontal chain of masses and springs: wall - k - m1 - k - m2 (- k - wall) */
function chain(s,o){const W=s.clientWidth||600,H=s.clientHeight||170,cy=H/2+6,mw=Math.min(56,W*0.1),n=o.n,wl=30,wr=o.right?W-30:W-20-mw,span=wr-wl,xe=[];for(let i=0;i<n;i++)xe.push(wl+span*(i+1)/(n+(o.right?1:0.6)));
  let g=hatch(wl-14,cy-mw/2-10,14,mw+20)+(o.right?hatch(wr,cy-mw/2-10,14,mw+20):'')+`<line x1="10" x2="${W-10}" y1="${cy+mw/2+3}" y2="${cy+mw/2+3}" class="ax"/>`;
  xe.forEach((x,i)=>{g+=`<line x1="${x}" x2="${x}" y1="${cy-mw/2-12}" y2="${cy+mw/2+8}" style="stroke:var(--mut);stroke-dasharray:3 4"/>`});
  for(let i=0;i<=n-(o.right?0:1);i++)g+=`<path class="sp${i}" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round"/>`;
  xe.forEach((x,i)=>{g+=`<g class="m${i}"><rect x="${-mw/2}" y="${cy-mw/2}" width="${mw}" height="${mw}" rx="6" style="fill:${i===0?'var(--blue)':'var(--teal)'}"/><text x="0" y="${cy+5}" text-anchor="middle" style="fill:#fff;stroke:none;font-weight:700">${o.labels?o.labels[i]:'m'+(i+1)}</text></g>`});
  g+='<g class="fa"></g>';s.innerHTML=g;const q=c=>s.querySelector('.'+c),amp=Math.min(span/(n+1)*0.28,40);
  return{amp,set(d,F){const xs=xe.map((x,i)=>x+d[i]);xs.forEach((x,i)=>q('m'+i).setAttribute('transform',`translate(${x.toFixed(1)},0)`));
    const ends=[wl,...xs.flatMap(x=>[x-mw/2,x+mw/2])];for(let i=0;i<=n-(o.right?0:1);i++){const a=i===0?wl:xs[i-1]+mw/2,b=i<n?xs[i]-mw/2:wr;const el=q('sp'+i);if(el)el.setAttribute('d',zig(a,b,cy,6,7))}
    if(F!=null){const x0=xs[0];q('fa').innerHTML=Math.abs(F)>3?arrow(x0,cy-mw/2-16,x0+F,cy-mw/2-16,'var(--red)',3,10)+`<text class="k" x="${x0}" y="${cy-mw/2-24}" text-anchor="middle">F</text>`:''}}}}

/* ---------- Rayleigh's energy method ---------- */
let RY={};
add({id:'rayleigh',s:'vib',t:'Energy (Rayleigh) method',short:'Natural frequency from energy balance; effective mass.',
lede:'A cantilever with a mass on its tip. Its energy sloshes between motion and bending. Balance the two peaks and the natural frequency appears, including the beam’s own mass.',
c:[{id:'M',l:'Tip mass M',min:0.1,max:10,st:0.1,v:1,u:'kg'},{id:'mb',l:'Beam mass',min:0,max:10,st:0.1,v:2,u:'kg'},{id:'L',l:'Length L',min:0.2,max:2,st:0.05,v:1,u:'m'},{id:'EI',l:'Bending stiffness EI',min:10,max:1000,st:5,v:200,u:'N·m²'}],
predict:{q:"You estimate how fast a diving board vibrates by sketching a guess of the shape it bends into. If your sketch is a little off, your estimate will be…",o:["a little too high","a little too low","exactly right anyway","completely random"],a:0,why:"Forcing the board into a shape it would not choose makes it act stiffer than it really is, so a guessed shape always overestimates the frequency. The better the guess, the closer you get, always from above."},
eq:'\\[T_{max}=V_{max}\\ \\Rightarrow\\ \\omega_n^2=\\frac{k}{m_{eff}}\\]\\[k_{cant}=\\frac{3EI}{L^3},\\qquad m_{eff}=M+\\tfrac{33}{140}m_b\\]\\[m_{eff}=m+\\tfrac13 m_s\\ \\text{(spring mass)}\\]',
mis:['Ignoring a heavy beam’s or spring’s own mass.','Treating the effective mass as the full beam mass: most of the beam moves much less than the tip.'],
try:['Set the beam mass to zero: the simple √(k/M) result.','Make the beam heavier than the tip mass: how wrong is the simple answer now?','Double L: the frequency drops by nearly 3×.'],
reflect:['Why does energy sloshing between kinetic and potential let you skip the equation of motion?','Where else might you guess a vibration shape to estimate a frequency, such as a building or a diving board?'],
quiz:[
 ()=>{const k=ri(500,5000,100),m=ri(1,10,1),ms=ri(0.5,3,0.5);return{q:`A ${m} kg mass sits on a spring of stiffness ${k} N/m whose own mass is ${ms} kg. Estimate ωn using Rayleigh’s method.`,type:'num',ans:Math.sqrt(k/(m+ms/3)),unit:'rad/s',why:`m_eff = m + m_s/3 = ${fmt(m+ms/3)} kg, so ωn = √(k/m_eff) = ${fmt(Math.sqrt(k/(m+ms/3)))} rad/s.`}},
 ()=>{const EI=ri(50,500,50),L=ri(0.5,1.5,0.25),M=ri(0.5,5,0.5),k=3*EI/L**3;return{q:`A light cantilever (EI = ${EI} N·m², L = ${L} m) carries ${M} kg at its tip. What is ωn? (ignore the beam’s mass)`,type:'num',ans:Math.sqrt(k/M),unit:'rad/s',why:`k = 3EI/L³ = ${fmt(k)} N/m, so ωn = √(k/M) = ${fmt(Math.sqrt(k/M))} rad/s.`}},
 ()=>({q:'In Rayleigh’s method, the natural frequency comes from equating…',type:'mc',o:['maximum kinetic energy and maximum potential energy','kinetic energy and work done by damping','forces at the mass','momentum before and after'],a:0,why:'Without damping, total energy is constant, so the peak kinetic energy (at the centre) equals the peak strain energy (at the extremes).'}),
 ()=>{const mb=ri(1,10,1);return{q:`What effective mass does a ${mb} kg uniform cantilever add at its tip, using the static deflection shape? (×33/140)`,type:'num',ans:mb*33/140,unit:'kg',why:`m_eff = 33/140 × ${mb} = ${fmt(mb*33/140)} kg. Most of the beam moves much less than the tip.`}}],
fig:()=>fig('ry1',260)+`<p class="ft">Frequency against beam mass</p>`+fig('ry2',200)+`<p class="cap">Top: the cantilever vibrating in its assumed shape, with kinetic (teal) and strain (blue) energy trading places. Bottom: ignoring the beam’s mass (dashed) overestimates the frequency more and more as the beam gets heavier.</p>`,
draw(v){
  const k=3*v.EI/v.L**3,me=v.M+33/140*v.mb,w=Math.sqrt(k/me),w0=Math.sqrt(k/v.M);
  const s=$('#ry1'),W=s.clientWidth,H=s.clientHeight,x0=46,x1=W*(W>=560?0.62:0.9),cy=H*0.46;
  let g=hatch(x0-16,cy-50,16,100)+`<line x1="${x0}" x2="${x1}" y1="${cy}" y2="${cy}" style="stroke:var(--mut);stroke-dasharray:4 5"/><path class="bm" style="fill:none;stroke:var(--blue);stroke-width:7;stroke-linecap:round"/><circle class="tm" r="${8+6*Math.sqrt(v.M)}" style="fill:var(--teal)"/>`;
  const bars=W>=560,bx=bars?W*0.7:x0,bw=bars?W*0.24:W*0.5,by=bars?50:H-46;
  g+=`<text class="k" x="${bx}" y="${by-14}">Energy</text><rect class="eT" x="${bx}" y="${by}" height="14" rx="3" style="fill:var(--teal)"/><rect class="eV" x="${bx}" y="${by+26}" height="14" rx="3" style="fill:var(--blue)"/><text x="${bx}" y="${by+56}">kinetic + strain = constant</text>`;
  s.innerHTML=g;RY={s,x0,x1,cy,bw,A:Math.min(60,H*0.25),w,q:c=>s.querySelector('.'+c)};paintRY(0.6);
  const ms=[],a=[],b=[];for(let m=0;m<=10;m+=0.1){ms.push(m);a.push(Math.sqrt(k/(v.M+33/140*m))/(2*Math.PI));b.push(w0/(2*Math.PI))}
  chart($('#ry2'),{x:ms,series:[{y:b,c:'var(--mut)',dash:'6 4',w:1.8},{y:a,c:'var(--teal)',w:2.8}],xl:'beam mass (kg)',yl:'fₙ (Hz)',ymin:0,mk:[{x:v.mb,y:w/(2*Math.PI),c:'var(--amber)',t:`${fmt(w/(2*Math.PI))} Hz`}]});
  return{ro:[['Natural frequency (Rayleigh)',fmt(w/(2*Math.PI)),'Hz',1],['ωₙ',fmt(w),'rad/s'],['Tip stiffness k = 3EI/L³',fmt(k),'N/m'],['Effective mass',fmt(me),'kg'],['Ignoring the beam mass',fmt(w0/(2*Math.PI)),'Hz'],['Error from ignoring it',fmt((w0/w-1)*100),'%']]}
}});
function paintRY(ph){const R=RY;if(!R.s||!R.s.isConnected)return;const y=R.A*Math.sin(ph),L=R.x1-R.x0;let d='';for(let i=0;i<=30;i++){const z=i/30;d+=(i?'L':'M')+(R.x0+L*z).toFixed(1)+','+(R.cy-y*(3*z*z-z*z*z)/2).toFixed(1)}R.q('bm').setAttribute('d',d);const tm=R.q('tm');tm.setAttribute('cx',R.x1);tm.setAttribute('cy',(R.cy-y).toFixed(1));
  const kin=Math.cos(ph)**2;R.q('eT').setAttribute('width',(R.bw*kin).toFixed(1));R.q('eV').setAttribute('width',(R.bw*(1-kin)).toFixed(1))}
FB.T.rayleigh.tick=t=>paintRY(t*2*Math.PI/1.6);
CH.rayleigh={hook:'Lord Rayleigh found a shortcut: you don’t need the equation of motion to find a natural frequency. Balance the peak kinetic and peak strain energies and the frequency drops out, even for awkward systems like heavy beams.',
ch:[
 {h:'Energy sloshes back and forth',set:{M:1,mb:2,L:1,EI:200},b:'With no damping, total energy stays constant. At the extremes the system is momentarily still and all the energy is strain energy. At the centre it moves fastest and it is all kinetic. The bars show the trade.'},
 {h:'Peak kinetic = peak potential',set:{},b:'Assume harmonic motion x = X sin ωt. The peak kinetic energy is ½mω²X² and the peak potential energy is ½kX². Equate them and X cancels, leaving the natural frequency.',eq:'\\tfrac12 m\\omega^2X^2=\\tfrac12kX^2\\ \\Rightarrow\\ \\omega_n=\\sqrt{k/m}',key:'Equate the two energy peaks and the amplitude cancels.'},
 {h:'Massive springs',set:{},b:'A real spring has mass too. Its coils near the fixed end barely move, while those near the mass move fully. Assuming the motion varies linearly along the spring, it adds a third of its mass.',eq:'m_{eff}=m+\\tfrac13 m_{spring}'},
 {h:'Assume a shape',set:{mb:4},b:'For a beam, guess its vibration shape. The static deflection curve is a good guess. Integrating the beam’s kinetic energy along that shape gives its effective mass at the tip: 33/140 of the beam mass for a cantilever.',eq:'T=\\tfrac12\\int_0^L \\mu\\,\\dot y^2dx\\ \\Rightarrow\\ m_{eff}=M+\\tfrac{33}{140}m_b'},
 {h:'Rayleigh’s quotient',set:{},b:'The guessed shape has one firm rule: it must fit the supports (zero deflection at a clamp or pin, and zero slope at a clamp), and be smooth enough to bend. Any such shape gives a frequency at or above the true fundamental, because a wrong shape forces the system to bend unnaturally and makes it seem stiffer. The better the guess, the closer the answer.',eq:'\\omega^2=\\frac{V_{max}}{T^{*}}\\ \\ge\\ \\omega_{true}^2'},
 {h:'When the beam’s mass matters',set:{mb:10,M:0.5},b:'With a heavy beam and a light tip mass, ignoring the beam overestimates the frequency badly (see the dashed line). Rayleigh’s correction is almost free and catches most of the error.'}],
ex:[
 {h:'Cantilever with a tip mass',set:{M:1,mb:2,L:1,EI:200},q:'A 1 m cantilever (EI = 200 N·m², mass 2 kg) carries 1 kg at its tip. Estimate fₙ with and without the beam’s mass.',steps:['\\(k = 3EI/L^3 = 600\\) N/m.','Ignoring the beam: \\(\\omega = \\sqrt{600/1} = 24.5\\) rad/s (3.90 Hz).','Rayleigh: \\(m_{eff} = 1 + 0.236\\times2 = 1.47\\) kg, so \\(\\omega = 20.2\\) rad/s (3.21 Hz).','The simple answer was 21% too high.']},
 {h:'Heavy spring',set:{},q:'A 4 kg mass hangs on a 2000 N/m spring that itself weighs 1.5 kg. Find ωn.',steps:['\\(m_{eff} = 4 + 1.5/3 = 4.5\\) kg.','\\(\\omega_n = \\sqrt{2000/4.5} = 21.1\\) rad/s.','Ignoring the spring’s mass gives 22.4 rad/s, about 6% high.']}]};

/* ---------- Rotating unbalance ---------- */
let UB={};
add({id:'unbalance',s:'vib',t:'Rotating unbalance',short:'Off-centre masses, the m₀eω² force and foundation loads.',
lede:'A machine with an off-centre mass on its rotor, sitting on springs. Speed it up through resonance and watch how much it shakes, and how hard it pushes on the floor.',
c:[{id:'M',l:'Machine mass M',min:10,max:200,st:1,v:50,u:'kg'},{id:'me',l:'Unbalance m₀e',min:0.01,max:1,st:0.01,v:0.1,u:'kg·m'},{id:'z',l:'Damping ratio ζ',min:0.01,max:0.5,st:0.01,v:0.1,u:''},{id:'r',l:'Speed ratio r = ω/ωₙ',min:0,max:3,st:0.01,v:0.8,u:''},{id:'fn',l:'Natural frequency fₙ',min:2,max:50,st:0.5,v:10,u:'Hz'}],
predict:{q:"A washing machine with a lumpy load spins very fast, far beyond the speed where it wobbles most. What happens to the shaking?",o:["It settles to a steady wobble that stops growing","It gets worse and worse with speed","It stops shaking completely","It shakes most at top speed"],a:0,why:"At very high speed the drum and machine spin around their combined centre of mass, which stays still, so the wobble levels off at a size set by how lopsided the load is. The worst shaking happens on the way up, while passing through resonance."},
eq:'\\[F=m_0e\\,\\omega^2\\]\\[\\frac{MX}{m_0e}=\\frac{r^2}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}\\]\\[F_T=m_0e\\,\\omega^2\\,\\frac{\\sqrt{1+(2\\zeta r)^2}}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}\\]',
mis:['Using the forced-vibration magnification curve: the unbalance force itself grows with ω².','Mixing up rpm and rad/s: ω = 2πN/60.'],
try:['Sweep r from 0 to 3 and watch the amplitude peak, then settle.','Double the machine mass: does that help at high speed?','Find the speed above which less force reaches the floor than the unbalance produces.'],
reflect:['Why does a washing machine shake hardest during spin-up rather than at full speed?','Name two ways to reduce the force a fan transmits to its mounting.'],
quiz:[
 ()=>{const m=ri(0.01,0.2,0.01),e=ri(5,50,5),N=ri(600,3000,300),w=2*Math.PI*N/60;return{q:`A ${fmt(m*1000)} g mass sits ${e} mm off-centre on a rotor spinning at ${N} rpm. What is the rotating unbalance force?`,type:'num',ans:m*e/1000*w*w,unit:'N',why:`F = m₀eω² with ω = ${fmt(w)} rad/s, so F = ${fmt(m*e/1000*w*w)} N.`}},
 ()=>{const r=pick([0.5,0.8,1.5,2,3]),z=pick([0.05,0.1,0.2]),H=r*r/Math.sqrt((1-r*r)**2+(2*z*r)**2);return{q:`For r = ${r} and ζ = ${z}, what is MX/(m₀e)?`,type:'num',ans:H,unit:'',why:`r²/√((1 − r²)² + (2ζr)²) = ${fmt(H)}.`}},
 ()=>{const N=ri(300,3600,300);return{q:`Convert ${N} rpm into rad/s.`,type:'num',ans:2*Math.PI*N/60,unit:'rad/s',why:`ω = 2πN/60 = ${fmt(2*Math.PI*N/60)} rad/s.`}},
 ()=>({q:'Far above resonance, an unbalanced machine’s amplitude…',type:'mc',o:['tends to m₀e/M','keeps growing with speed','drops to zero','equals the static deflection'],a:0,why:'MX/(m₀e) → 1 as r → ∞: the machine circles its combined centre of mass.'})],
fig:()=>fig('ub1',260)+`<p class="ft">Amplitude ratio MX/(m₀e) against speed</p>`+fig('ub2',230)+`<p class="cap">Top: the machine on springs and a damper, with its rotor and off-centre mass (amber). Motion is exaggerated. Bottom: grey curves for ζ = 0.05, 0.1, 0.2 and 0.5; teal is yours.</p>`,
draw(v){
  const Hf=(r,z)=>r*r/Math.sqrt((1-r*r)**2+(2*z*r)**2),TR=(r,z)=>Math.sqrt(1+(2*z*r)**2)/Math.sqrt((1-r*r)**2+(2*z*r)**2),ph=Math.atan2(2*v.z*v.r,1-v.r*v.r);
  const Hv=Hf(v.r,v.z),X=v.me/v.M*Hv,wn=2*Math.PI*v.fn,w=v.r*wn,F=v.me*w*w,FT=F*TR(v.r,v.z);
  const s=$('#ub1'),W=s.clientWidth,H=s.clientHeight,cx=W/2,gy=H-22,bw=Math.min(170,W*0.4),bh=74,by=gy-bh-70;
  let g=`<line x1="${cx-bw}" x2="${cx+bw}" y1="${gy}" y2="${gy}" style="stroke:var(--ink);stroke-width:2"/><g class="mc"><rect x="${cx-bw/2}" y="${by}" width="${bw}" height="${bh}" rx="8" style="fill:var(--blue)"/><circle cx="${cx}" cy="${by+bh/2}" r="26" style="fill:var(--panel);stroke:var(--ink);stroke-width:2"/><line class="arm" x1="${cx}" y1="${by+bh/2}" style="stroke:var(--ink);stroke-width:3"/><circle class="em" r="8" style="fill:var(--amber);stroke:var(--ink)"/></g><path class="ks" style="fill:none;stroke:var(--ink);stroke-width:2"/><path class="ks2" style="fill:none;stroke:var(--ink);stroke-width:2"/><text class="k" x="16" y="24">${fmt(v.r*v.fn*60)} rpm</text>`;
  s.innerHTML=g;UB={s,cx,by,bh,bw,gy,amp:Math.min(26,H*0.12)*Math.min(1,Hv/Math.max(Hv,2.5))*1.6,ph,q:c=>s.querySelector('.'+c),Hv};paintUB(0);
  const rs=[...Array(301).keys()].map(i=>i/100),ser=[0.05,0.1,0.2,0.5].map(zz=>({y:rs.map(q=>Hf(q,zz)),c:'var(--mut)',w:1.2}));ser.push({y:rs.map(q=>Hf(q,v.z)),c:'var(--teal)',w:3});
  chart($('#ub2'),{x:rs,series:ser,ymin:0,ymax:Math.min(Math.max(Hf(Math.sqrt(1/Math.max(1-2*v.z*v.z,0.05)),v.z)*1.1,2.5),10),xl:'r = ω/ωₙ',yl:'MX/(m₀e)',mk:[{x:v.r,y:Hv,c:'var(--amber)',t:fmt(Hv)}],vl:[{x:1,t:'r = 1'}]});
  return{ro:[['Vibration amplitude X',fmt(X*1000),'mm',1],['MX / (m₀e)',fmt(Hv),''],['Unbalance force m₀eω²',fmt(F),'N'],['Force reaching the floor',fmt(FT),'N'],['Phase lag',fmt(ph/D2R),'°']]}
}});
function paintUB(t){const U=UB;if(!U.s||!U.s.isConnected)return;const a=2*Math.PI*t/1.4,y=-U.amp*Math.sin(a-U.ph),c=U.by+U.bh/2+y;U.q('mc').setAttribute('transform',`translate(0,${y.toFixed(1)})`);const ex=U.cx+18*Math.cos(a),ey=U.by+U.bh/2-18*Math.sin(a);U.q('arm').setAttribute('x2',ex.toFixed(1));U.q('arm').setAttribute('y2',ey.toFixed(1));U.q('em').setAttribute('cx',ex.toFixed(1));U.q('em').setAttribute('cy',ey.toFixed(1));
  const top=U.by+U.bh+y,vz=(x0)=>{let d=`M${x0},${top.toFixed(1)}`;const n=8,h=U.gy-top;for(let i=1;i<=n;i++)d+=`L${x0+(i<n?(i%2?9:-9):0)},${(top+h*i/n).toFixed(1)}`;return d};U.q('ks').setAttribute('d',vz(U.cx-U.bw*0.3));U.q('ks2').setAttribute('d',vz(U.cx+U.bw*0.3))}
FB.T.unbalance.tick=paintUB;
CH.unbalance={hook:'Washing machines walk across the floor, ceiling fans wobble and car wheels need balancing weights. A tiny off-centre mass on a fast rotor creates a surprisingly large rotating force.',
ch:[
 {h:'The unbalance force',set:{M:50,me:0.1,z:0.1,r:0.3,fn:10},b:'A mass m₀ at radius e, spinning at ω, needs a centripetal force m₀eω² to stay on its circle. The rotor supplies it, and the reaction shakes the machine. Because it grows with ω², fast machines must be balanced carefully.',eq:'F=m_0e\\,\\omega^2'},
 {h:'Equation of motion',set:{},b:'Only the vertical component shakes a machine that can only move vertically. It is a harmonic force, but its amplitude depends on speed.',eq:'M\\ddot x+c\\dot x+kx=m_0e\\,\\omega^2\\sin\\omega t'},
 {h:'The response curve',set:{r:0.8},b:'Divide through and the steady amplitude depends only on r and ζ. At low speed there is hardly any force, so hardly any motion.',eq:'\\frac{MX}{m_0e}=\\frac{r^2}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}'},
 {h:'Through resonance',set:{r:1},b:'Near r = 1 the amplitude shoots up, limited only by damping. (Strictly, the peak sits just above r = 1, at r = 1/√(1 − 2ζ²); for light damping that is almost exactly 1.) Machines must pass through this speed quickly on start-up and shut-down. That’s the thud you hear from a washing machine starting its spin.',key:'Unbalanced machines shake hardest while passing through resonance.'},
 {h:'Far above resonance',set:{r:3},b:'At high speed the amplitude settles to m₀e/M: the whole machine circles around the combined centre of mass. Adding mass to the machine (a heavy concrete base) cuts this directly.'},
 {h:'Force on the foundation',set:{r:2},b:'What the floor feels is the spring and damper force, not the unbalance force itself. Above r = √2 it is less than m₀eω², which is the same isolation idea as base excitation.',eq:'F_T=m_0e\\,\\omega^2\\cdot TR(r,\\zeta)'},
 {h:'Fixing it',set:{z:0.2,r:1},b:'Three levers. Balance the rotor (cut m₀e at the source). Run far from resonance (change k or M). Isolate with soft mounts and enough damping to get through resonance safely.'}],
ex:[
 {h:'Below resonance',set:{M:50,me:0.1,z:0.1,r:0.8,fn:10},q:'A 50 kg machine has an unbalance of 0.1 kg·m and ζ = 0.1, and runs at r = 0.8. Find its amplitude.',steps:['\\(MX/(m_0e) = 0.64/\\sqrt{0.36^2 + 0.16^2} = 0.64/0.394 = 1.62\\).','\\(X = 1.62\\times0.1/50 = 3.25\\) mm.','Approaching resonance: the response is already above its high-speed value of 2 mm.']},
 {h:'Well above resonance',set:{M:50,me:0.1,z:0.1,r:3,fn:10},q:'The same machine runs at r = 3. Find the amplitude.',steps:['\\(MX/(m_0e) = 9/\\sqrt{64+0.36} = 1.12\\).','\\(X = 1.12\\times0.1/50 = 2.24\\) mm.','Close to the limit m₀e/M = 2 mm.']}]};

/* ---------- Two-DOF systems & modes ---------- */
let TD={};
function eig2(m1,m2,k1,k2,k3){const a=m1*m2,b=-(m1*(k2+k3)+m2*(k1+k2)),c=(k1+k2)*(k2+k3)-k2*k2,dsc=Math.sqrt(Math.max(b*b-4*a*c,0)),l1=(-b-dsc)/(2*a),l2=(-b+dsc)/(2*a),r=l=>k2>1e-9?(k1+k2-l*m1)/k2:0;return{w:[Math.sqrt(Math.max(l1,0)),Math.sqrt(Math.max(l2,0))],phi:[[1,r(l1)],[1,r(l2)]]}}
add({id:'twodof',s:'vib',t:'Two-DOF systems & modes',short:'Two masses, two natural frequencies, two mode shapes.',
lede:'Two masses joined by springs. Each natural frequency comes with its own pattern of motion, and any vibration is a mix of the two.',
c:[{id:'m1',l:'Mass m₁',min:0.5,max:10,st:0.1,v:2,u:'kg'},{id:'m2',l:'Mass m₂',min:0.5,max:10,st:0.1,v:1,u:'kg'},{id:'k1',l:'Spring k₁ (wall–m₁)',min:100,max:5000,st:50,v:1000,u:'N/m'},{id:'k2',l:'Spring k₂ (m₁–m₂)',min:50,max:5000,st:50,v:500,u:'N/m'},{id:'k3',l:'Spring k₃ (m₂–wall)',min:0,max:5000,st:50,v:0,u:'N/m'},{id:'mode',l:'Show',v:'1',opts:[['1','Mode 1'],['2','Mode 2'],['mix','Both modes together']]}],
predict:{q:"Two carts are joined by a spring, and one is also tied to a wall by a spring. You shake them slowly, then faster and faster. At how many speeds do they shake wildly?",o:["Two","One","Infinitely many","None, if there is any friction"],a:0,why:"Each cart that can move adds one way of vibrating, each with its own natural frequency. In one way the carts move together; in the other, against each other."},
eq:'\\[\\mathbf M\\ddot{\\mathbf x}+\\mathbf K\\mathbf x=\\mathbf 0\\]\\[\\det(\\mathbf K-\\omega^2\\mathbf M)=0\\]\\[(\\mathbf K-\\omega_i^2\\mathbf M)\\boldsymbol\\phi_i=\\mathbf 0,\\qquad \\boldsymbol\\phi_1^T\\mathbf M\\boldsymbol\\phi_2=0\\]',
mis:['Expecting each mass to have its own frequency. Both masses share both frequencies.','Treating a mode shape as fixed amplitudes. Only the ratio between the masses is fixed.'],
try:['Make the system symmetric (equal masses, k₁ = k₃): see the in-phase and out-of-phase modes.','Weaken the coupling spring k₂: the two frequencies move closer together.','Show both modes together and look for beating.'],
reflect:['A tall building has several sway modes. Which would you expect an earthquake to excite most, and why?','How might a change in mode shape reveal damage in a structure?'],
quiz:[
 ()=>{const m=ri(1,5,1),k=ri(500,3000,500),kc=ri(100,1000,100);return{q:`Two equal ${m} kg masses are each held to a wall by springs of ${k} N/m and joined by a ${kc} N/m spring. What is the higher natural frequency, in rad/s?`,type:'num',ans:Math.sqrt((k+2*kc)/m),unit:'rad/s',why:`The out-of-phase mode stretches the coupling spring from both ends: ω₂ = √((k + 2k_c)/m) = ${fmt(Math.sqrt((k+2*kc)/m))} rad/s.`}},
 ()=>{const m=ri(1,5,1),k=ri(500,3000,500);return{q:`For the same symmetric system (m = ${m} kg, wall springs ${k} N/m), what is the lower natural frequency?`,type:'num',ans:Math.sqrt(k/m),unit:'rad/s',why:`In the in-phase mode the coupling spring doesn’t stretch, so ω₁ = √(k/m) = ${fmt(Math.sqrt(k/m))} rad/s.`}},
 ()=>({q:'In the second mode of a two-mass chain, the masses move…',type:'mc',o:['in opposite directions','in the same direction','one moves and one stays still','at different frequencies'],a:0,why:'The higher mode has one node between the masses: they move out of phase.'}),
 ()=>({q:'Why is mode orthogonality useful?',type:'mc',o:['It lets coupled equations be split into independent single-DOF equations','It makes damping zero','It doubles the frequencies','It removes the need for a mass matrix'],a:0,why:'In modal coordinates the mass and stiffness matrices become diagonal, so each mode behaves like its own mass–spring system.'})],
fig:()=>fig('td1',180)+`<p class="ft">Displacements over time</p>`+fig('td2',220)+`<p class="cap">Blue m₁, teal m₂. Motion is slowed down but keeps the true frequency ratio.</p>`,
draw(v){
  const e=eig2(v.m1,v.m2,v.k1,v.k2,v.k3),ph=e.phi.map(p=>{const s=Math.max(Math.abs(p[0]),Math.abs(p[1]));return[p[0]/s,p[1]/s]});
  const C=chain($('#td1'),{n:2,right:v.k3>0});const base=1.6,T1=base,T2=base*e.w[0]/Math.max(e.w[1],1e-9);
  const pos=t=>{let a=[0,0];if(v.mode!=='2'){const s=Math.sin(2*Math.PI*t/T1);a=[a[0]+ph[0][0]*s,a[1]+ph[0][1]*s]}if(v.mode!=='1'){const s=Math.sin(2*Math.PI*t/T2);a=[a[0]+ph[1][0]*s,a[1]+ph[1][1]*s]}const k=v.mode==='mix'?0.5:1;return[a[0]*k,a[1]*k]};
  TD={C,pos};C.set(pos(0.4).map(q=>q*C.amp));
  const ts=[],x1=[],x2=[],Tr=3*2*Math.PI/Math.max(e.w[0],1e-9);for(let i=0;i<=400;i++){const t=Tr*i/400;ts.push(t);let a=[0,0];if(v.mode!=='2'){const s=Math.sin(e.w[0]*t);a=[ph[0][0]*s,ph[0][1]*s]}if(v.mode!=='1'){const s=Math.sin(e.w[1]*t);a=[a[0]+ph[1][0]*s,a[1]+ph[1][1]*s]}x1.push(a[0]);x2.push(a[1])}
  chart($('#td2'),{x:ts,series:[{y:x1,c:'var(--blue)',w:2.5},{y:x2,c:'var(--teal)',w:2.5}],xl:'time (s)',yl:'relative displacement',ymin:-2.1,ymax:2.1});
  const shape=p=>`1 : ${fmt(p[1]/p[0])}`;
  return{ro:[['Mode 1 frequency',fmt(e.w[0]/(2*Math.PI)),'Hz',1],['Mode 2 frequency',fmt(e.w[1]/(2*Math.PI)),'Hz'],['ω₁, ω₂',`${fmt(e.w[0])}, ${fmt(e.w[1])}`,'rad/s'],['Mode 1 shape (m₁ : m₂)',shape(e.phi[0]),''],['Mode 2 shape (m₁ : m₂)',shape(e.phi[1]),''],['Frequency ratio ω₂/ω₁',fmt(e.w[1]/Math.max(e.w[0],1e-9)),'']]}
},
tick(t){if(!TD.C)return;TD.C.set(TD.pos(t).map(q=>q*TD.C.amp))}});
CH.twodof={hook:'Real structures have many ways to vibrate: a building sways, twists and bends. Two masses are enough to see the big idea: each system has its own set of natural frequencies, and each comes with a shape.',
ch:[
 {h:'Two masses, two equations',set:{m1:2,m2:1,k1:1000,k2:500,k3:0,mode:'1'},b:'Write Newton’s law for each mass. The coupling spring k₂ appears in both equations, so they can’t be solved separately. Matrices keep it tidy.',eq:'\\begin{bmatrix}m_1&0\\\\0&m_2\\end{bmatrix}\\ddot{\\mathbf x}+\\begin{bmatrix}k_1+k_2&-k_2\\\\-k_2&k_2+k_3\\end{bmatrix}\\mathbf x=\\mathbf 0'},
 {h:'Normal modes',set:{},b:'Look for motions where both masses move at the same frequency: x = φ sin ωt. That turns the problem into an eigenvalue problem, and the determinant condition gives exactly two frequencies.',eq:'\\det(\\mathbf K-\\omega^2\\mathbf M)=0',key:'Each natural frequency comes with its own shape.'},
 {h:'Mode 1: moving together',set:{mode:'1'},b:'In the lower mode both masses move the same way, here with m₂ swinging twice as far. The coupling spring barely works, so the frequency is low.'},
 {h:'Mode 2: moving against each other',set:{mode:'2'},b:'In the higher mode the masses move in opposite directions and the coupling spring is stretched hard. More stiffness is involved, so the frequency is higher. There is a node between the masses that stays still.'},
 {h:'Any motion is a mix',set:{mode:'mix'},b:'Pluck the system any way you like and the motion is a sum of the two modes, each at its own frequency. When the two frequencies are close, they drift in and out of step: beating.'},
 {h:'Orthogonality and modal analysis',set:{k1:1000,k2:200,k3:1000,m1:1,m2:1,mode:'2'},b:'Mode shapes are orthogonal with respect to the mass and stiffness matrices. Switch to modal coordinates and the coupled equations split into independent single-DOF systems. This is how finite-element software, and structural health monitoring, handle structures with millions of DOF.',eq:'\\boldsymbol\\phi_i^T\\mathbf M\\boldsymbol\\phi_j=0\\ \\ (i\\ne j)'},
 {h:'From two to many',set:{mode:'1'},b:'n degrees of freedom give n modes. For large structures only the first few usually matter: a building’s first sway mode, a bridge’s first bending mode. Design and monitoring focus there.'}],
ex:[
 {h:'An unsymmetric chain',set:{m1:2,m2:1,k1:1000,k2:500,k3:0,mode:'1'},q:'m₁ = 2 kg and m₂ = 1 kg, with k₁ = 1000 N/m (wall to m₁) and k₂ = 500 N/m (m₁ to m₂). Find both natural frequencies and mode shapes.',steps:['\\(\\det\\begin{bmatrix}1500-2\\lambda&-500\\\\-500&500-\\lambda\\end{bmatrix}=0\\Rightarrow 2\\lambda^2-2500\\lambda+500000=0\\).','\\(\\lambda = 250\\) or \\(1000\\), so \\(\\omega_1 = 15.8\\) and \\(\\omega_2 = 31.6\\) rad/s.','Mode 1: \\(\\phi_2/\\phi_1 = (1500-500)/500 = 2\\), so [1, 2]. Mode 2: \\((1500-2000)/500 = -1\\), so [1, −1].']},
 {h:'Symmetric pair',set:{m1:1,m2:1,k1:1000,k2:200,k3:1000,mode:'mix'},q:'Two 1 kg masses each have a 1000 N/m spring to a wall and are joined by a 200 N/m spring. Find both frequencies.',steps:['In phase: the coupling spring is unstretched, so \\(\\omega_1 = \\sqrt{1000/1} = 31.6\\) rad/s.','Out of phase: each mass feels k + 2k<sub>c</sub>, so \\(\\omega_2 = \\sqrt{1400} = 37.4\\) rad/s.','The frequencies are close, so mixing them gives clear beats.']}]};

/* ---------- Vibration absorber ---------- */
let AB={};
const cx=(a,b)=>[a[0]+b[0],a[1]+b[1]],cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cd=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},cabs=a=>Math.hypot(a[0],a[1]);
function absorb(g,mu,f,za){const ka=mu*f*f,ca=2*za*mu,kc=[ka,g*ca],a11=cx([1-g*g,0],kc),a22=[ka-mu*g*g,g*ca],det=cx(cm(a11,a22),cm(kc,kc).map(q=>-q));const X1=cd(a22,det),X2=cd(kc,det);return{X1,X2}}
add({id:'absorber',s:'vib',t:'Vibration absorber',short:'Tuned mass dampers: cancel resonance with a small mass.',
lede:'A machine shaking at resonance. Hang a small, tuned mass-spring on it and the machine goes still, as long as you mind the two new peaks this creates.',
c:[{id:'mu',l:'Mass ratio μ = mₐ/M',min:0.01,max:0.5,st:0.01,v:0.1,u:''},{id:'f',l:'Tuning ωₐ/ωₙ',min:0.5,max:1.5,st:0.005,v:1,u:''},{id:'za',l:'Absorber damping ζₐ',min:0,max:0.3,st:0.005,v:0.02,u:''},{id:'r',l:'Forcing ratio ω/ωₙ',min:0,max:2,st:0.01,v:1,u:''}],
predict:{q:"A machine shakes badly because it runs right at its natural frequency. You hang a small weight on a spring from it, tuned to that same frequency. What happens to the machine’s shaking?",o:["It almost stops","It gets worse","Nothing changes","It drops to about half"],a:0,why:"The small weight swings against the motion, and its spring pulls on the machine exactly opposite to the shaking force. The machine goes still while the small weight does all the moving. Tall buildings use the same trick."},
eq:'\\[\\omega_a=\\sqrt{k_a/m_a}=\\omega\\ \\Rightarrow\\ X_1=0,\\quad X_2=-\\frac{F_0}{k_a}\\]\\[f_{opt}=\\frac{1}{1+\\mu},\\qquad \\zeta_{opt}=\\sqrt{\\frac{3\\mu}{8(1+\\mu)^3}}\\]',
mis:['Expecting an undamped absorber to help at all speeds. It creates two new resonances either side.','Forgetting that the absorber mass itself moves a lot and needs room.'],
try:['With ζₐ = 0 and f = 1, sweep r: zero at r = 1, peaks either side.','Increase μ: the two peaks move further apart.','Set f and ζₐ to the optimum values in the panel and watch the peaks flatten.'],
reflect:['Taipei 101 has a 660-tonne pendulum near its top. Explain in two sentences what it does.','Why might a designer prefer a damped absorber even though it no longer cancels vibration perfectly at one speed?'],
quiz:[
 ()=>{const m=ri(5,50,5),N=pick([1200,1500,1800,2400,3000]),w=2*Math.PI*N/60;return{q:`A machine runs at ${N} rpm. What spring stiffness tunes a ${m} kg absorber to that speed? (kN/m)`,type:'num',ans:m*w*w/1000,unit:'kN/m',why:`k = m ω² = ${m} × ${fmt(w)}² = ${fmt(m*w*w/1000)} kN/m.`}},
 ()=>{const F=ri(50,500,50),k=ri(50,500,50);return{q:`A tuned absorber with k = ${k} kN/m cancels a ${F} N harmonic force. What is its own amplitude, in mm?`,type:'num',ans:F/(k*1000)*1000,unit:'mm',why:`X₂ = F₀/kₐ = ${F}/${k*1000} = ${fmt(F/k)} mm.`}},
 ()=>{const mu=pick([0.05,0.1,0.2,0.25]);return{q:`What is Den Hartog’s optimum tuning ratio ωₐ/ωₙ for a mass ratio μ = ${mu}?`,type:'num',ans:1/(1+mu),unit:'',why:`f_opt = 1/(1 + μ) = ${fmt(1/(1+mu))}.`}},
 ()=>({q:'Why does an undamped absorber produce two resonance peaks?',type:'mc',o:['The combined system has two degrees of freedom, so two natural frequencies','The absorber doubles the forcing frequency','Damping splits the peak','The spring becomes nonlinear'],a:0,why:'Adding a mass–spring makes a two-DOF system, which has two natural frequencies either side of the original one.'})],
fig:()=>fig('ab1',170)+`<p class="ft">Main mass amplitude X₁/(F₀/k)</p>`+fig('ab2',250)+`<p class="cap">Dashed: the machine without an absorber. Coral: with the absorber. The amber dot is your operating speed. In the animation the main mass is blue and the absorber teal.</p>`,
draw(v){
  const R=absorb(v.r,v.mu,v.f,v.za),a1=cabs(R.X1),a2=cabs(R.X2),p1=Math.atan2(R.X1[1],R.X1[0]),p2=Math.atan2(R.X2[1],R.X2[0]);
  const C=chain($('#ab1'),{n:2,right:false,labels:['M','mₐ']}),sc=C.amp/Math.max(a1,a2,1);AB={C,a1:a1*sc,a2:a2*sc,p1,p2};C.set([0,0],0);
  const gs=[],w=[],wo=[];for(let i=0;i<=400;i++){const g=i/200;gs.push(g);w.push(cabs(absorb(g,v.mu,v.f,v.za).X1));wo.push(1/Math.abs(1-g*g))}
  chart($('#ab2'),{x:gs,series:[{y:wo,c:'var(--mut)',dash:'6 4',w:1.6},{y:w,c:'var(--red)',w:2.8}],ymin:0,ymax:Math.min(Math.max(...w)*1.1,15),xl:'forcing ratio ω/ωₙ',yl:'X₁ / (F₀/k)',mk:[{x:v.r,y:a1,c:'var(--amber)',t:fmt(a1)}]});
  const fo=1/(1+v.mu),zo=Math.sqrt(3*v.mu/(8*(1+v.mu)**3));
  return{ro:[['Main mass X₁/(F₀/k)',fmt(a1),'',1],['Absorber X₂/(F₀/k)',fmt(a2),''],['Without an absorber',isFinite(1/Math.abs(1-v.r*v.r))?fmt(1/Math.abs(1-v.r*v.r)):'∞',''],['Optimum tuning f',fmt(fo),''],['Optimum damping ζₐ',fmt(zo),''],['Worst peak with this setup',fmt(Math.max(...w)),'']]}
},
tick(t){if(!AB.C)return;const a=2*Math.PI*t/1.6;AB.C.set([AB.a1*Math.sin(a+AB.p1),AB.a2*Math.sin(a+AB.p2)],34*Math.sin(a))}});
CH.absorber={hook:'Taipei 101 and Shanghai Tower hide giant pendulums near their tops, and power lines carry little dumbbell-shaped weights. A small, tuned mass can calm a big structure’s vibration. This is the tuned mass damper.',
ch:[
 {h:'A machine stuck at resonance',set:{mu:0.1,f:1,za:0.02,r:1},b:'Suppose a machine must run at exactly its natural frequency. Without help its response is limited only by its tiny damping: the dashed curve shoots off the chart at r = 1.'},
 {h:'Add a tuned absorber',set:{za:0},b:'Attach a small mass mₐ on a spring kₐ, tuned so √(kₐ/mₐ) equals the forcing frequency. At that frequency the main mass stands still. The absorber swings in anti-phase, and its spring force exactly cancels the applied force.',eq:'k_aX_2=-F_0\\ \\Rightarrow\\ X_1=0',key:'At the tuned frequency, the absorber cancels the force; the main mass stays still.'},
 {h:'The catch: two new peaks',set:{r:0.85},b:'You now have a two-DOF system, so there are two natural frequencies either side of the old one. Drift off the tuned speed and the response climbs to a new resonance. Undamped absorbers suit constant-speed machines only.'},
 {h:'A bigger absorber spreads the peaks',set:{mu:0.3,r:1},b:'A larger mass ratio pushes the two peaks further apart, giving a wider calm band, at the cost of more added mass and a bigger stroke for the absorber.'},
 {h:'Damping the absorber',set:{mu:0.1,za:0.1},b:'Add damping to the absorber and the two peaks flatten, but the perfect zero at r = 1 disappears. Den Hartog found the optimum tuning and damping that make both peaks equal and as low as possible.',eq:'f_{opt}=\\frac{1}{1+\\mu},\\qquad \\zeta_{opt}=\\sqrt{\\frac{3\\mu}{8(1+\\mu)^3}}'},
 {h:'Tuned mass dampers in the real world',set:{f:0.909,za:0.168},b:'Tall buildings use tuned pendulums or sloshing water tanks against wind sway. London’s Millennium Bridge was retrofitted with dampers after it wobbled under footsteps. Stockbridge dampers stop power lines galloping in the wind.'}],
ex:[
 {h:'Tuning an absorber',set:{mu:0.1,f:1,za:0,r:1},q:'A 100 kg machine runs at 3000 rpm, right at resonance, with a 200 N unbalance force. Design a 10 kg absorber.',steps:['\\(\\omega = 2\\pi\\times3000/60 = 314.2\\) rad/s.','\\(k_a = m_a\\omega^2 = 10\\times314.2^2 = 987\\) kN/m.','Absorber amplitude: \\(X_2 = F_0/k_a = 200/987000 = 0.20\\) mm. The machine stands still.']},
 {h:'Optimum damped absorber',set:{mu:0.1,f:0.909,za:0.168,r:1},q:'For μ = 0.1, find Den Hartog’s optimum tuning and damping.',steps:['\\(f_{opt} = 1/1.1 = 0.909\\).','\\(\\zeta_{opt} = \\sqrt{0.3/(8\\times1.331)} = 0.168\\).','The peak response is now only about \\(\\sqrt{1+2/\\mu} = 4.6\\) times static, at every speed.']}]};

/* ---------- Strings & beam modes ---------- */
let MD={};
const BL=[1.8751,4.6941,7.8548,10.9955,14.1372];
function shapeOf(sys,n,z){if(sys!=='cant')return Math.sin(n*Math.PI*z);const b=BL[n-1],s=(Math.cosh(b)+Math.cos(b))/(Math.sinh(b)+Math.sin(b)),x=b*z;return Math.cosh(x)-Math.cos(x)-s*(Math.sinh(x)-Math.sin(x))}
function freqs(v){const out=[];for(let n=1;n<=5;n++){if(v.sys==='string')out.push(n/(2*v.L)*Math.sqrt(v.T/v.mul));else if(v.sys==='ss')out.push((n*Math.PI/v.L)**2*Math.sqrt(v.EI/v.ml)/(2*Math.PI));else out.push((BL[n-1]/v.L)**2*Math.sqrt(v.EI/v.ml)/(2*Math.PI))}return out}
add({id:'modes',s:'vib',t:'Strings & beam modes',short:'Continuous systems: harmonics, nodes and beam frequency ratios.',
lede:'A guitar string, a simply supported beam and a cantilever, each vibrating in its own modes. See the nodes, and why only strings sound musical.',
c:[{id:'sys',l:'System',v:'string',opts:[['string','Taut string'],['ss','Simply supported beam'],['cant','Cantilever beam']]},{id:'n',l:'Mode number n',min:1,max:5,st:1,v:1,u:''},{id:'L',l:'Length L',min:0.2,max:5,st:0.05,v:1,u:'m'},{id:'T',l:'String tension T',min:10,max:1000,st:5,v:100,u:'N'},{id:'mul',l:'String mass per length',min:0.001,max:0.1,st:0.001,v:0.01,u:'kg/m'},{id:'EI',l:'Beam EI',min:10,max:1000,st:5,v:100,u:'N·m²'},{id:'ml',l:'Beam mass per length',min:0.1,max:10,st:0.1,v:1,u:'kg/m'}],
predict:{q:"Pluck a guitar string and you hear a clear note. Strike a metal ruler clamped to a desk and it sounds more like a clang. Why?",o:["The ruler’s higher vibrations are not neat multiples of its lowest one","The ruler is too short to make a note","Metal cannot make musical notes","The ruler vibrates too slowly to hear"],a:0,why:"A string’s overtones are neat multiples of its lowest note (twice, three times and so on), which we hear as one clear note. A clamped bar’s second vibration is about 6.3 times its first, not a whole number, so the sounds clash."},
eq:'\\[f_n=\\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}\\ \\text{(string)}\\]\\[\\omega_n=\\left(\\frac{n\\pi}{L}\\right)^2\\sqrt{\\frac{EI}{m}}\\ \\text{(simply supported)}\\]\\[\\omega_n=\\left(\\frac{\\beta_nL}{L}\\right)^2\\sqrt{\\frac{EI}{m}},\\ \\beta_1L=1.875\\ \\text{(cantilever)}\\]',
mis:['Assuming beam overtones are harmonics. They go with n², not n.','Placing a sensor at a node of the mode you want to measure.'],
try:['Step a string through n = 1 to 5: frequencies 1:2:3:4:5.','Switch to the cantilever: compare the ratios.','Quadruple the string tension: the pitch doubles.'],
reflect:['Why do you press a guitar string halfway along to play an octave higher?','If you were placing one accelerometer on a bridge deck, where would you avoid putting it, and why?'],
quiz:[
 ()=>{const L=ri(0.5,1,0.05),T=ri(50,150,10),mu=pick([0.0005,0.001,0.002]);return{q:`A string ${L} m long has tension ${T} N and ${mu*1000} g/m mass. What is its fundamental frequency?`,type:'num',ans:1/(2*L)*Math.sqrt(T/mu),unit:'Hz',why:`f₁ = (1/2L)√(T/μ) = ${fmt(1/(2*L)*Math.sqrt(T/mu))} Hz.`}},
 ()=>{const f=ri(80,300,10),n=ri(2,5,1);return{q:`A string’s fundamental is ${f} Hz. What is the frequency of mode ${n}?`,type:'num',ans:f*n,unit:'Hz',why:`String modes are harmonics: fₙ = n f₁ = ${f*n} Hz.`}},
 ()=>{const f=ri(5,50,5),n=ri(2,4,1);return{q:`A simply supported beam’s first mode is ${f} Hz. What is mode ${n}?`,type:'num',ans:f*n*n,unit:'Hz',why:`Simply supported beam frequencies go with n²: ${f} × ${n*n} = ${f*n*n} Hz.`}},
 ()=>({q:'A node of a vibration mode is a point that…',type:'mc',o:['does not move in that mode','moves the most','is always at a support','has the highest stress'],a:0,why:'Nodes stay still in that mode, so a sensor there cannot see the mode at all.'})],
fig:()=>fig('mdn',250)+`<p class="ft">First five natural frequencies</p>`+fig('mdf',200)+`<p class="cap">Top: the selected mode, animated, with its envelope (dashed) and nodes (amber). Bottom: frequency against mode number. Strings rise in a straight line, beams curve upward.</p>`,
draw(v){
  const n=Math.round(v.n),F=freqs(v),z=[...Array(121).keys()].map(i=>i/120),sh=z.map(q=>shapeOf(v.sys,n,q)),mx=Math.max(...sh.map(Math.abs))||1;
  const s=$('#mdn'),W=s.clientWidth,H=s.clientHeight,x0=46,x1=W-46,cy=H/2+6,A=Math.min(H*0.3,70);
  let env='',env2='';z.forEach((q,i)=>{const x=x0+(x1-x0)*q;env+=(i?'L':'M')+x.toFixed(1)+','+(cy-A*sh[i]/mx).toFixed(1);env2+=(i?'L':'M')+x.toFixed(1)+','+(cy+A*sh[i]/mx).toFixed(1)});
  let g=`<path d="${env}" style="fill:none;stroke:var(--mut);stroke-dasharray:4 5"/><path d="${env2}" style="fill:none;stroke:var(--mut);stroke-dasharray:4 5"/><line x1="${x0}" x2="${x1}" y1="${cy}" y2="${cy}" style="stroke:var(--line)"/>`;
  if(v.sys==='string')g+=`<rect x="${x0-10}" y="${cy-30}" width="10" height="60" style="fill:var(--mut)"/><rect x="${x1}" y="${cy-30}" width="10" height="60" style="fill:var(--mut)"/>`;
  else if(v.sys==='ss')g+=`<polygon points="${x0},${cy+4} ${x0-12},${cy+24} ${x0+12},${cy+24}" style="fill:var(--panel);stroke:var(--ink)"/><polygon points="${x1},${cy+4} ${x1-12},${cy+24} ${x1+12},${cy+24}" style="fill:var(--panel);stroke:var(--ink)"/>`;
  else g+=hatch(x0-18,cy-40,18,80);
  g+=`<path class="md" style="fill:none;stroke:${v.sys==='string'?'var(--teal)':'var(--blue)'};stroke-width:${v.sys==='string'?3:7};stroke-linecap:round"/>`;
  for(let i=1;i<120;i++){if(sh[i]*sh[i+1]<0||(Math.abs(sh[i])<1e-3*mx&&i>2)){const x=x0+(x1-x0)*z[i];g+=`<circle cx="${x.toFixed(1)}" cy="${cy}" r="6" style="fill:var(--amber);stroke:var(--bg);stroke-width:2"/>`}}
  g+=`<text class="k" x="16" y="24">Mode ${n}: ${fmt(F[n-1])} Hz</text>`;s.innerHTML=g;
  MD={s,x0,x1,cy,A,sh,mx,z,el:s.querySelector('.md')};paintMD(0.25);
  chart($('#mdf'),{x:[1,2,3,4,5],series:[{y:F,c:'var(--teal)',w:2.5}],xl:'mode number n',yl:'frequency (Hz)',ymin:0,mk:F.map((f,i)=>({x:i+1,y:f,c:i===n-1?'var(--amber)':'var(--teal)',t:i===n-1?`${fmt(f)} Hz`:''}))});
  const ro=[['Frequency of mode '+n,fmt(F[n-1]),'Hz',1],['Fundamental f₁',fmt(F[0]),'Hz'],['fₙ / f₁',fmt(F[n-1]/F[0]),''],['Nodes inside the span',String(n-1),'']];
  if(v.sys==='string')ro.push(['Wave speed √(T/μ)',fmt(Math.sqrt(v.T/v.mul)),'m/s']);
  return{ro,note:v.sys==='string'?'String: uses T and mass per length; EI is ignored.':'Beam: uses EI and mass per length; string tension is ignored.'}
}});
function paintMD(t){const M=MD;if(!M.el||!M.el.isConnected)return;const s=Math.sin(2*Math.PI*t/1.2);let d='';M.z.forEach((q,i)=>{d+=(i?'L':'M')+(M.x0+(M.x1-M.x0)*q).toFixed(1)+','+(M.cy-M.A*s*M.sh[i]/M.mx).toFixed(1)});M.el.setAttribute('d',d)}
FB.T.modes.tick=paintMD;
CH.modes={hook:'A guitar string, a diving board, a bridge deck. Continuous systems have infinitely many modes, and the pattern of their frequencies is why a guitar sounds musical and a struck metal bar clangs.',
ch:[
 {h:'Waves on a string',set:{sys:'string',n:1,L:1,T:100,mul:0.01},b:'Pluck a taut string and waves run along it at a speed set by tension and mass per length. Tighter or lighter means faster.',eq:'c=\\sqrt{T/\\mu}'},
 {h:'Standing waves',set:{},b:'Waves reflecting from both fixed ends interfere. Only patterns that fit a whole number of half-wavelengths into L survive: the modes. The fundamental is half a wavelength.',eq:'L=n\\frac{\\lambda}{2}\\ \\Rightarrow\\ f_n=\\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}'},
 {h:'Harmonics and nodes',set:{n:3},b:'String frequencies go 1 : 2 : 3 : 4. They are harmonics, which our ears hear as one pleasant note. Mode n has n − 1 nodes inside the span. Touch a string lightly at a node and you play that harmonic alone.',key:'Strings: frequencies in whole-number ratios. Beams: they spread out like n².'},
 {h:'Beams bend instead',set:{sys:'ss',n:1,EI:100,ml:1},b:'A beam resists by bending stiffness, not tension. Its equation has a fourth derivative, so frequencies grow with the square of mode number: 1 : 4 : 9 : 16 for a simply supported beam.',eq:'EI\\frac{\\partial^4w}{\\partial x^4}+m\\frac{\\partial^2w}{\\partial t^2}=0'},
 {h:'Cantilevers',set:{sys:'cant',n:1},b:'Fixed at one end and free at the other, the mode shapes are not sines and the ratios are 1 : 6.27 : 17.5. The overtones are far from harmonic, which is why tuning forks (two cantilevers) sound pure: their high modes die out quickly.',eq:'\\beta_1L=1.875,\\ \\ \\beta_2L=4.694,\\ \\ \\beta_3L=7.855'},
 {h:'Nodes and where to measure',set:{n:2},b:'A sensor at a node cannot see that mode. Engineers place accelerometers away from the nodes of the modes they care about, and use several sensors to separate one mode from another. This is the starting point of structural health monitoring.'},
 {h:'Tuning a system',set:{sys:'string',n:1,T:400},b:'To raise a frequency, stiffen the system (more tension, more EI) or lighten it. Frequency goes with the square root of stiffness over mass, and with 1/L for strings but 1/L² for beams. Halving a beam’s length quadruples its frequencies.'}],
ex:[
 {h:'A guitar string',set:{sys:'string',n:1,L:0.65,T:100,mul:0.001},q:'A 0.65 m string has a tension of 100 N and a mass of 1 g/m. Find its fundamental and third harmonic.',steps:['Wave speed: \\(c = \\sqrt{100/0.001} = 316\\) m/s.','\\(f_1 = c/2L = 316/1.3 = 243\\) Hz.','\\(f_3 = 3f_1 = 730\\) Hz.']},
 {h:'A cantilever',set:{sys:'cant',n:1,L:1,EI:100,ml:1},q:'A 1 m cantilever has EI = 100 N·m² and m = 1 kg/m. Find its first two natural frequencies.',steps:['\\(\\omega_1 = 1.875^2\\sqrt{100/1} = 35.2\\) rad/s, so \\(f_1 = 5.6\\) Hz.','\\(\\omega_2 = 4.694^2\\times10 = 220\\) rad/s, so \\(f_2 = 35.1\\) Hz.','A ratio of 6.27, far from a musical harmonic.']}]};

/* ---------- FFT basics ---------- */
function fftMag(sig){let N=1;while(N<sig.length)N<<=1;const re=new Float64Array(N),im=new Float64Array(N);sig.forEach((s,i)=>re[i]=s);
  for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]]}}
  for(let len=2;len<=N;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<N;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const ur=re[i+k],ui=im[i+k],vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci,vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr;re[i+k]=ur+vr;im[i+k]=ui+vi;re[i+k+len/2]=ur-vr;im[i+k+len/2]=ui-vi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}
  const out=[];for(let k=0;k<=N/2;k++)out.push(Math.hypot(re[k],im[k]));return{mag:out,N}}
add({id:'fft',s:'vib',t:'Measuring vibration: FFT',short:'Sampling, Nyquist, aliasing, resolution and windows.',
lede:'A vibration signal looks like a scribble in time. The FFT turns it into a few clean peaks. Here’s how to sample it so those peaks tell the truth.',
c:[{id:'f1',l:'Frequency 1',min:1,max:150,st:0.5,v:10,u:'Hz'},{id:'A1',l:'Amplitude 1',min:0,max:2,st:0.05,v:1,u:''},{id:'f2',l:'Frequency 2',min:1,max:150,st:0.5,v:35,u:'Hz'},{id:'A2',l:'Amplitude 2',min:0,max:2,st:0.05,v:0.5,u:''},{id:'fs',l:'Sampling rate fs',min:20,max:400,st:5,v:200,u:'Hz'},{id:'T',l:'Record length',min:0.2,max:4,st:0.1,v:1,u:'s'},{id:'noise',l:'Noise level',min:0,max:1,st:0.05,v:0.1,u:''},{id:'win',l:'Window',v:'hann',opts:[['hann','Hann window'],['rect','None (rectangular)']]}],
predict:{q:"In videos, a fast-spinning wheel sometimes seems to turn slowly, or even backwards. Why?",o:["The camera takes too few pictures per second to keep up","The wheel really does slow down","The camera lens bends the light","Our eyes are too slow"],a:0,why:"A camera samples the scene a fixed number of times a second. If the wheel turns too far between frames, the pictures fit a slower motion better. Vibration sensors have the same problem, called aliasing: a fast signal sampled too slowly shows up at a false, lower frequency."},
eq:'\\[f_{Nyquist}=\\frac{f_s}{2},\\qquad \\Delta f=\\frac{1}{T}\\]\\[f_{alias}=|f-kf_s|\\]',
mis:['Sampling just above twice the highest frequency. In practice use 2.5–10 times, with an anti-aliasing filter.','Expecting fine frequency detail from a short record: resolution is 1/T.'],
try:['Push frequency 2 past fs/2 and watch where its peak lands.','Shorten the record until the two peaks merge.','Set frequency 1 to 10.5 Hz and toggle the window: watch the leakage.'],
reflect:['Your phone’s accelerometer samples at 100 Hz. Which vibrations can it measure honestly?','Why would an engineer record a bridge for minutes, rather than seconds, to find its first natural frequency?'],
quiz:[
 ()=>{const fs=pick([100,200,256,500,1000]);return{q:`A data logger samples at ${fs} Hz. What is the highest frequency it can measure without aliasing?`,type:'num',ans:fs/2,unit:'Hz',why:`Nyquist: fs/2 = ${fs/2} Hz.`}},
 ()=>{const fs=pick([100,200,250]),f=fs/2+ri(5,fs/2-5,5);return{q:`A ${f} Hz vibration is sampled at ${fs} Hz. At what frequency does it appear?`,type:'num',ans:Math.abs(f-fs),unit:'Hz',why:`It folds back about fs/2: |${f} − ${fs}| = ${Math.abs(f-fs)} Hz.`}},
 ()=>{const T=pick([0.5,1,2,4,8]);return{q:`What is the frequency resolution of an FFT of a ${T} s record?`,type:'num',ans:1/T,unit:'Hz',why:`Δf = 1/T = ${fmt(1/T)} Hz.`}},
 ()=>({q:'Why is a window such as Hann applied before an FFT?',type:'mc',o:['To reduce leakage from cutting the signal off mid-cycle','To increase the sampling rate','To remove aliasing','To raise the amplitude of the peaks'],a:0,why:'Tapering the ends removes the sudden jump at the record boundary, so energy stays near the true frequency.'})],
fig:()=>fig('ff1',200)+`<p class="ft">Spectrum (FFT magnitude)</p>`+fig('ff2',240)+`<p class="cap">Top: the true signal (line) and the samples actually recorded (dots), first half-second shown. Bottom: the FFT up to the Nyquist frequency. Amber lines mark where the true frequencies would be.</p>`,
draw(v){
  const N=Math.max(8,Math.min(2048,Math.round(v.fs*v.T))),dt=1/v.fs;let seed=12345;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647-0.5};
  const sig=[],ts=[];for(let i=0;i<N;i++){const t=i*dt;ts.push(t);sig.push(v.A1*Math.sin(2*Math.PI*v.f1*t)+v.A2*Math.sin(2*Math.PI*v.f2*t+0.7)+v.noise*2*rnd())}
  const wv=sig.map((s,i)=>v.win==='hann'?s*0.5*(1-Math.cos(2*Math.PI*i/(N-1))):s),ws=v.win==='hann'?N/2:N,R=fftMag(wv),df=v.fs/R.N,fr=R.mag.map((_,k)=>k*df),amp=R.mag.map(m=>2*m/ws);
  const show=Math.min(v.T,0.5),cont=[],ct=[];for(let i=0;i<=600;i++){const t=show*i/600;ct.push(t);cont.push(v.A1*Math.sin(2*Math.PI*v.f1*t)+v.A2*Math.sin(2*Math.PI*v.f2*t+0.7))}
  const ch=chart($('#ff1'),{x:ct,series:[{y:cont,c:'var(--mut)',w:1.4}],xl:'time (s)',yl:'signal',ymin:-(v.A1+v.A2+v.noise)*1.1-0.05,ymax:(v.A1+v.A2+v.noise)*1.1+0.05});
  let dots='';ts.forEach((t,i)=>{if(t<=show)dots+=`<circle cx="${ch.sx(t).toFixed(1)}" cy="${ch.sy(sig[i]).toFixed(1)}" r="${N>400?1.8:2.8}" style="fill:var(--teal)"/>`});$('#ff1').insertAdjacentHTML('beforeend',dots);
  const al=f=>{const r=f%v.fs;return r>v.fs/2?v.fs-r:r},a1=al(v.f1),a2=al(v.f2);
  const pk=[];for(let k=1;k<amp.length-1;k++)if(amp[k]>amp[k-1]&&amp[k]>=amp[k+1]&&amp[k]>0.15){const la=Math.log(amp[k-1]+1e-12),lb=Math.log(amp[k]),lc=Math.log(amp[k+1]+1e-12),dn=la-2*lb+lc,d=dn<0?Math.max(-0.5,Math.min(0.5,0.5*(la-lc)/dn)):0;pk.push([amp[k],(k+d)*df])}pk.sort((a,b)=>b[0]-a[0]);
  chart($('#ff2'),{x:fr,series:[{y:amp,c:'var(--blue)',fill:1,w:2}],ymin:0,xl:'frequency (Hz)',yl:'amplitude',vl:[{x:v.f1,t:''},{x:v.f2,t:''}].filter(q=>q.x<=v.fs/2),mk:pk.slice(0,2).map(p=>({x:p[1],y:p[0],c:'var(--amber)',t:`${fmt(p[1])} Hz`}))});
  const warn=[v.f1,v.f2].filter(f=>f>v.fs/2);
  return{ro:[['Nyquist frequency',fmt(v.fs/2),'Hz',1],['Frequency resolution 1/T',fmt(1/v.T),'Hz'],['Samples recorded',String(N),''],['Largest peaks found',pk.slice(0,2).map(p=>fmt(p[1])).join(' and ')||'none','Hz'],['Where the inputs should appear',`${fmt(a1)} and ${fmt(a2)}`,'Hz']],note:warn.length?`Aliasing: ${warn.map(f=>fmt(f)+' Hz').join(' and ')} is above Nyquist and shows up at a false, lower frequency.`:''}
}});
CH.fft={hook:'Bridges, engines and wind turbines are watched by accelerometers. The raw signal looks like noise, but the Fourier transform turns it into a few sharp peaks. Each one is a frequency that tells you something about the structure.',
ch:[
 {h:'Any signal is a sum of sines',set:{f1:10,A1:1,f2:35,A2:0,fs:200,T:1,noise:0,win:'hann'},b:'Fourier’s insight: any repeating signal can be built from sine waves of different frequencies. Start with just one: a single peak at 10 Hz.'},
 {h:'From time to frequency',set:{A2:0.5},b:'Add a second sine and the time trace gets messy, but the spectrum shows two clean peaks at the right heights. The FFT is a fast algorithm for computing this spectrum from samples.',key:'Messy in time, simple in frequency.'},
 {h:'Sampling and Nyquist',set:{fs:200},b:'A logger records samples (the dots), not a continuous signal. To capture a frequency you need more than two samples per cycle. The highest frequency you can trust is half the sampling rate.',eq:'f_{max}<\\frac{f_s}{2}'},
 {h:'Aliasing',set:{f2:130},b:'Push frequency 2 to 130 Hz with fs = 200 Hz. Its samples look exactly like a 70 Hz wave, and the spectrum shows a false peak there. Once sampled, there’s no way to tell. That’s why loggers filter out high frequencies before sampling.',eq:'f_{alias}=|f-f_s|=70\\ \\text{Hz}',key:'Sampled too slowly, fast vibrations disguise themselves as slow ones.'},
 {h:'Frequency resolution',set:{f2:13,A2:0.8,T:0.3},b:'The FFT’s frequency bins are 1/T apart. With a 0.3 s record they are 3.3 Hz apart, and 10 Hz and 13 Hz smear into one lump. Record longer to separate close peaks.',eq:'\\Delta f=\\frac1T'},
 {h:'Leakage and windows',set:{f2:35,A2:0.5,f1:10.5,T:1,win:'rect'},b:'If the record doesn’t hold a whole number of cycles, the cut-off ends create a jump, and energy leaks into neighbouring frequencies (wide skirts on the peak). Switch on the Hann window: the ends taper to zero and the leakage drops.'},
 {h:'Noise and averaging',set:{win:'hann',f1:10,noise:0.8},b:'Real signals are noisy, but noise spreads thinly over all frequencies while a real vibration concentrates in one bin. Longer records, and averaging many spectra, make true peaks stand out. Modal testing of bridges relies on exactly this.'}],
ex:[
 {h:'Choosing a sampling rate',set:{f1:25,A1:1,f2:50,A2:0.4,fs:250,T:1,noise:0.1,win:'hann'},q:'A motor runs at 1500 rpm and you expect vibration at 1× and 2× running speed. Choose a sampling rate.',steps:['1× = 1500/60 = 25 Hz, so 2× = 50 Hz.','Nyquist needs fs > 100 Hz. In practice use 2.5–10× the highest frequency.','fs = 250 Hz is a safe choice; check the two peaks in the spectrum.']},
 {h:'Separating close peaks',set:{f1:10,A1:1,f2:10.5,A2:1,fs:100,T:4,noise:0,win:'hann'},q:'Two modes sit at 10 Hz and 10.5 Hz. How long must you record to separate them?',steps:['Resolution needed: Δf ≤ 0.5 Hz, so T ≥ 1/0.5 = 2 s.','A window widens peaks by about one or two bins, so allow 2–4 times more: about 4–8 s.','At T = 4 s (shown) the two peaks are distinct.']}]};
}
