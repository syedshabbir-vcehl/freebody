/* Deep content: Vibrations. */
{
const G=FB.DEEP=FB.DEEP||{},{ri,pick}=FB,{f,lv,out,Y}=FB.dh,R=Math.PI/180,TAU=2*Math.PI;
const MF=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2),TR=(r,z)=>Math.sqrt(1+(2*z*r)**2)/Math.sqrt((1-r*r)**2+(2*z*r)**2);

/* ================= Free vibration ================= */
G.sdof={
 out:{wn:v=>f(Math.sqrt(v.k/v.m),2)+' rad/s',fn:v=>f(Math.sqrt(v.k/v.m)/TAU,2)+' Hz',cc:v=>f(2*Math.sqrt(v.k*v.m),1)+' N·s/m'},
  sec:{
  0:{fig:false},3:{fig:false},
  1:{fig:false,lad:{o:['Free-body diagram','Newton\'s 2nd law','Material law','Algebra'],st:[
    {t:'Displace the mass by x and give it velocity ẋ. Forces on it: spring \\(-kx\\), damper \\(-c\\dot x\\).',a:0,e:'Measure x from the static equilibrium position so that gravity and the static spring stretch cancel.'},
    {t:'The spring and damper laws:',m:'F_s = -kx,\\qquad F_d = -c\\dot x',a:2,e:'Linear spring and viscous damper, both resisting motion.'},
    {t:'Newton\'s second law:',m:'m\\ddot x = -kx - c\\dot x',a:1,e:'Sum of forces = mass × acceleration.'},
    {t:'Rearrange into the standard form:',m:'m\\ddot x + c\\dot x + kx = 0',a:3,e:'Every single-degree-of-freedom vibration problem lands here.'}]}},
  2:{lad:{o:['Trial solution','Algebra','Definition'],st:[
    {t:'With c = 0, try \\(x = A\\cos\\omega t\\):',m:'-m\\omega^2A\\cos\\omega t + kA\\cos\\omega t = 0',a:0,e:'Substitute into \\(m\\ddot x + kx = 0\\).'},
    {t:'A non-trivial solution needs',m:'\\omega^2 = \\frac{k}{m}',a:1,e:'Divide through by \\(A\\cos\\omega t\\).'},
    {t:'Natural frequency and period:',m:'\\omega_n = \\sqrt{\\frac{k}{m}},\\qquad f_n = \\frac{\\omega_n}{2\\pi},\\qquad T_n = \\frac{1}{f_n}',a:2,e:'Stiffer means faster; heavier means slower.'}]},x:`<p>Live: \\(m\\) = ${lv('m')} on \\(k\\) = ${lv('k')} gives \\(\\omega_n\\) = ${out('wn')}, or ${out('fn')}.</p>`},
  5:{fig:false,co:[{k:'tip',b:'Static deflection shortcut',p:'Since \\(k\\delta_{st} = mg\\), \\(\\omega_n = \\sqrt{g/\\delta_{st}}\\). A machine that sags 10 mm on its mounts has \\(f_n \\approx 5\\) Hz, whatever its mass.'}]},
  7:{fig:false,lad:{o:['Damped solution','Definition','Algebra','Approximation'],st:[
    {t:'Under-damped motion decays as \\(e^{-\\zeta\\omega_nt}\\). Two peaks one period apart have the ratio',m:'\\frac{x_1}{x_2} = e^{\\zeta\\omega_nT_d}',a:0,e:'The cosine repeats; only the envelope changes.'},
    {t:'Define the logarithmic decrement:',m:'\\delta = \\ln\\frac{x_1}{x_2} = \\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}',a:1,e:'With \\(T_d = 2\\pi/(\\omega_n\\sqrt{1-\\zeta^2})\\).'},
    {t:'For light damping:',m:'\\zeta \\approx \\frac{\\delta}{2\\pi}',a:3,e:'Good to 1% for ζ < 0.1. Over n cycles use \\(\\delta = \\tfrac1n\\ln(x_0/x_n)\\).'}]}}},
 ex:[
  (()=>{const wn=Math.sqrt(800/2),cc=2*Math.sqrt(800*2);return {h:'Frequencies of a simple system',set:{m:2,k:800,z:0.08,x0:30,v0:0},q:'A 2 kg mass on an 800 N/m spring has a damping coefficient of 6.4 N·s/m. Find ωn, fn, ζ and the damped frequency.',steps:[
    {s:`\\(\\omega_n = \\sqrt{800/2} = ${f(wn,1)}\\) rad/s, \\(f_n = ${f(wn/TAU,2)}\\) Hz.`,w:Y('Why √(k/m)?',['Spring force must balance inertia at every instant','By definition of frequency','Because damping is small'],0,'From substituting a harmonic solution.')},
    {s:`\\(c_c = 2\\sqrt{km} = ${f(cc,0)}\\) N·s/m, so \\(\\zeta = 6.4/80 = 0.08\\).`,w:Y('What is c_c physically?',['The smallest damping that stops oscillation','The damping of steel','The maximum allowed damping'],0,'At c = c_c the system returns without overshoot.')},
    {s:`\\(\\omega_d = \\omega_n\\sqrt{1-\\zeta^2} = ${f(wn*Math.sqrt(1-0.0064),2)}\\) rad/s: almost the same.`,w:Y('Why does light damping barely change the frequency?',['√(1−ζ²) ≈ 1 for small ζ','Damping only affects amplitude','It does change it a lot'],0,'At ζ = 0.08 the shift is only 0.3%.')}]}})(),
  (()=>{const fn=Math.sqrt(9.81/0.004)/TAU;return {h:'From sag to frequency',q:'A machine sags 4 mm when placed on its rubber mounts. Estimate the natural frequency of vertical vibration.',steps:[
    {s:'\\(k\\delta = mg\\), so \\(k/m = g/\\delta\\).'},
    {p:'Natural frequency',ans:fn,unit:'Hz',hint:'\\(f_n = \\frac{1}{2\\pi}\\sqrt{g/\\delta}\\) with δ = 0.004 m.',sol:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{9.81/0.004} = ${f(fn,2)}\\) Hz.`}]}})(),
  (()=>{const d=Math.log(30/9)/5,z=d/Math.sqrt(4*Math.PI**2+d*d);return {h:'Measuring damping',q:'A free-vibration record shows a peak of 30 mm, and five cycles later a peak of 9 mm. Find the log decrement and the damping ratio.',steps:[
    {p:'Logarithmic decrement',ans:d,unit:'',hint:'Over n cycles: \\(\\delta = \\tfrac1n\\ln(x_0/x_n)\\).',sol:`\\(\\delta = \\tfrac15\\ln(30/9) = ${f(d,4)}\\).`},
    {p:'Damping ratio',ans:z,unit:'',hint:'\\(\\zeta = \\delta/\\sqrt{4\\pi^2+\\delta^2}\\), or ≈ δ/2π.',sol:`\\(\\zeta = ${f(z,4)}\\).`}]}})()],
 exam:[
  ()=>{const m=ri(0.5,20,0.5),k=ri(100,10000,100);return{q:`A ${m} kg mass on a spring of stiffness ${k} N/m. What is its natural frequency in Hz?`,ans:Math.sqrt(k/m)/TAU,unit:'Hz',mis:[[Math.sqrt(k/m),'That is ωn in rad/s. Divide by 2π for hertz.'],[Math.sqrt(k/m)*TAU,'Divide by 2π, do not multiply.']],why:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{k/m} = ${f(Math.sqrt(k/m)/TAU,3)}\\) Hz.`}},
  ()=>{const d=ri(0.5,20,0.5);return{q:`A machine sags ${d} mm on its springs. What is its vertical natural frequency in Hz?`,ans:Math.sqrt(9.81/(d/1000))/TAU,unit:'Hz',mis:[[Math.sqrt(9.81/d)/TAU,'The sag must be in metres: '+d+' mm = '+d/1000+' m.'],[Math.sqrt(9.81/(d/1000)),'That is ωn in rad/s. Divide by 2π for hertz.']],why:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{g/\\delta} = ${f(Math.sqrt(9.81/(d/1000))/TAU,3)}\\) Hz.`}},
  ()=>{const m=ri(1,20),k=ri(500,10000,500),c=ri(5,100,5);return{q:`m = ${m} kg, k = ${k} N/m, c = ${c} N·s/m. What is the damping ratio ζ?`,ans:c/(2*Math.sqrt(k*m)),unit:'',mis:[[c/Math.sqrt(k*m),'c_c = 2√(km): you left out the 2.'],[c/(2*Math.sqrt(k/m)),'It is √(k m), not √(k/m).']],why:`\\(\\zeta = c/(2\\sqrt{km}) = ${f(c/(2*Math.sqrt(k*m)),4)}\\).`}},
  ()=>{const x0=ri(10,50),n=ri(2,10),xn=ri(2,x0-2);const d=Math.log(x0/xn)/n;return{q:`Successive peaks fall from ${x0} mm to ${xn} mm over ${n} cycles. What is the damping ratio?`,ans:d/Math.sqrt(4*Math.PI**2+d*d),unit:'',tol:0.02,mis:[[Math.log(x0/xn),'Spread the decay over the '+n+' cycles: δ = (1/n) ln(x₀/xₙ).'],[d,'That is the log decrement δ. Convert it: ζ = δ / √(4π² + δ²).']],why:`\\(\\delta = \\tfrac1n\\ln(x_0/x_n) = ${f(d,4)}\\), \\(\\zeta = \\delta/\\sqrt{4\\pi^2+\\delta^2} = ${f(d/Math.sqrt(4*Math.PI**2+d*d),4)}\\).`}},
  ()=>{const m=ri(1,10),k=ri(500,5000,500),z=ri(0.05,0.5,0.05),wn=Math.sqrt(k/m);return{q:`m = ${m} kg, k = ${k} N/m, ζ = ${z}. What is the damped natural frequency in rad/s?`,ans:wn*Math.sqrt(1-z*z),unit:'rad/s',mis:[[wn,'Multiply by √(1 − ζ²). (For light damping the difference is small.)',1],[wn*(1-z*z),'Take the square root: ωd = ωn √(1 − ζ²).',1],[wn*Math.sqrt(1-z*z)/TAU,'That is in hertz. The question asks for rad/s.']],why:`\\(\\omega_d = \\omega_n\\sqrt{1-\\zeta^2} = ${f(wn,3)}\\times${f(Math.sqrt(1-z*z),4)} = ${f(wn*Math.sqrt(1-z*z),3)}\\) rad/s.`}},
  ()=>({q:'You double the mass on a spring. The natural frequency becomes…',type:'mc',o:['1/√2 of the original','half','double','unchanged'],a:0,diag:[null,'Frequency goes as 1/√m, not 1/m.','More mass makes it slower, not faster.','Mass appears directly in ωn = √(k/m).'],why:'\\(\\omega_n \\propto 1/\\sqrt m\\).'}),
  ()=>({q:'A critically damped system, displaced and released, will…',type:'mc',o:['return to rest as fast as possible without overshooting','oscillate with decaying amplitude','oscillate forever','creep back very slowly, slower than any other damping'],a:0,diag:[null,'That is under-damped (ζ < 1).','That is undamped (ζ = 0).','That describes heavy over-damping (ζ > 1).'],why:'ζ = 1 is the boundary: fastest non-oscillating return. Door closers and gauges aim near it.'})],
 lim:[{b:'Linear springs and viscous damping',p:'Real damping is often friction (constant force) or material hysteresis. The equivalent ζ is a fit, valid near one amplitude and frequency.'},
  {b:'One degree of freedom',p:'A real machine on mounts can also rock and sway. The SDOF model captures one mode at a time.'},
  {b:'Massless springs',p:'If the spring is heavy compared with the mass, add a third of its mass (see the Rayleigh chapter).'}],
 sum:['\\(m\\ddot x + c\\dot x + kx = 0\\).','\\(\\omega_n = \\sqrt{k/m} = \\sqrt{g/\\delta_{st}}\\), \\(f_n = \\omega_n/2\\pi\\).','\\(\\zeta = c/c_c\\), \\(c_c = 2\\sqrt{km}\\); \\(\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}\\).','ζ < 1 oscillates; ζ = 1 fastest return; ζ > 1 creeps.','Log decrement \\(\\delta = \\tfrac1n\\ln(x_0/x_n)\\), \\(\\zeta \\approx \\delta/2\\pi\\).']};

/* ================= Forced vibration ================= */
G.forced={
 out:{mf:v=>f(MF(v.r,v.z),2),tr:v=>f(TR(v.r,v.z),3),ph:v=>f(Math.atan2(2*v.z*v.r,1-v.r*v.r)/R,1)+'°'},
 sec:{
  0:{fig:false},3:{fig:false},6:{fig:false},
  1:{lad:{o:['Equation of motion','Trial solution','Algebra','Definition'],st:[
    {t:'Add a harmonic force to the free-vibration equation:',m:'m\\ddot x + c\\dot x + kx = F_0\\cos\\omega t',a:0,e:'Newton\'s second law with the extra force.'},
    {t:'After the transient dies away, the response has the forcing frequency, with a lag φ:',m:'x = X\\cos(\\omega t - \\phi)',a:1,e:'The steady state.'},
    {t:'Substitute and match the cos and sin terms. With \\(r = \\omega/\\omega_n\\):',m:'\\frac{X}{F_0/k} = \\frac{1}{\\sqrt{(1-r^2)^2 + (2\\zeta r)^2}}',a:2,e:'Magnification factor: how many times the static deflection the motion is.'},
    {t:'and the phase lag',m:'\\tan\\phi = \\frac{2\\zeta r}{1-r^2}',a:2,e:'0° well below resonance, 90° at resonance, 180° well above.'}]},x:`<p>Live: at \\(r\\) = ${lv('r')} with \\(\\zeta\\) = ${lv('z')}, the magnification is ${out('mf')} and the lag ${out('ph')}.</p>`},
  2:{fig:false,co:[{k:'warn',b:'Resonance is about damping',p:'At r = 1 the magnification is exactly \\(1/2\\zeta\\). With 2% damping that is 25 times the static deflection: only damping limits it.'}]},
  5:{lad:{o:['Kinematics','Equation of motion','Algebra'],st:[
    {t:'If the base moves as \\(y = Y\\cos\\omega t\\), the spring and damper feel the relative motion:',m:'m\\ddot x + c(\\dot x-\\dot y) + k(x-y) = 0',a:1,e:'Only stretching of the spring and damper produces force.'},
    {t:'Solving as before gives the transmissibility:',m:'T = \\frac{X}{Y} = \\frac{\\sqrt{1+(2\\zeta r)^2}}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}',a:2,e:'The same expression gives the force passed to the floor by a vibrating machine.'},
    {t:'T < 1 only when',m:'r > \\sqrt2',a:2,e:'Isolation needs soft mounts: the natural frequency must be well below the forcing frequency.'}]},x:`<p>Transmissibility here: ${out('tr')}.</p>`},
  6:{co:[{k:'tip',b:'Isolator rule of thumb',p:'Aim for r ≈ 3 or more: about 90% isolation with light damping. Then check what happens during start-up, when the machine passes through r = 1.'}]}},
 ex:[
  (()=>{const k=2e6,m=500,wn=Math.sqrt(k/m),w=1500*TAU/60,r=w/wn,mf=MF(r,0.05),X=5000/k*mf*1000;return {h:'A machine on springs',set:{md:'f',z:0.05,r:Math.min(3,+r.toFixed(2)),X:5},q:'A 500 kg machine on springs of total stiffness 2 MN/m (ζ = 0.05) is shaken by a 5 kN force at 1500 rpm. Find the amplitude.',steps:[
    {s:`\\(\\omega_n = \\sqrt{2\\times10^6/500} = ${f(wn,1)}\\) rad/s; \\(\\omega = 1500\\times2\\pi/60 = ${f(w,1)}\\) rad/s; \\(r = ${f(r,3)}\\).`,w:Y('Why compute r first?',['The response depends only on r and ζ','To check units','Because ω is given'],0,'The whole response curve is a function of the frequency ratio.')},
    {s:`Magnification \\(= 1/\\sqrt{(1-r^2)^2+(2\\zeta r)^2} = ${f(mf,3)}\\).`,w:Y('Why is it below 1?',['r > √2: the mass cannot keep up with the force','Damping is high','The force is small'],0,'Above resonance, inertia dominates.')},
    {s:`Static deflection \\(F_0/k = 2.5\\) mm, so \\(X = ${f(X,3)}\\) mm.`}]}})(),
  (()=>{const z=0.05,r=1500*TAU/60/Math.sqrt(2e6/500),t=TR(r,z);return {h:'How much reaches the floor?',set:{md:'b',z:0.05,r:Math.min(3,+r.toFixed(2)),X:5},q:'For the same machine, what fraction of the 5 kN force is transmitted to the floor?',steps:[
    {p:'Transmissibility',ans:t,unit:'',hint:'\\(T = \\sqrt{1+(2\\zeta r)^2}/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}\\).',sol:`\\(T = ${f(t,3)}\\), so about ${f(5000*t,0)} N reaches the floor.`},
    {s:'Softer mounts would lower ωn, raise r, and reduce T further.'}]}})(),
  (()=>{const m=200,w=1200*TAU/60,wn=w/3,k=m*wn*wn,d=9.81/wn**2*1000;return {h:'Designing an isolator',q:'A 200 kg compressor runs at 1200 rpm. Choose the mount stiffness for r = 3, and find the static sag.',steps:[
    {s:`\\(\\omega = 125.7\\) rad/s, so the target is \\(\\omega_n = \\omega/3 = ${f(wn,2)}\\) rad/s.`},
    {p:'Total mount stiffness',ans:k/1000,unit:'kN/m',hint:'\\(k = m\\omega_n^2\\).',sol:`\\(k = 200\\times${f(wn,2)}^2 = ${f(k/1000,1)}\\) kN/m.`},
    {p:'Static sag on the mounts',ans:d,unit:'mm',hint:'\\(\\delta = g/\\omega_n^2\\).',sol:`\\(\\delta = ${f(d,2)}\\) mm.`}]}})()],
 exam:[
  ()=>{const r=ri(0.2,3,0.1),z=ri(0.02,0.5,0.02);return{q:`What is the magnification factor at r = ${r} with ζ = ${z}?`,ans:MF(r,z),unit:'',mis:[...(Math.abs(1-r*r)>0.05?[[1/Math.abs(1-r*r),'Include the damping term (2ζr)².',1]]:[]),[1/Math.sqrt((1-r*r)**2+(z*r)**2),'The damping term is (2ζr)², with the 2.',1]],why:`\\(1/\\sqrt{(1-r^2)^2+(2\\zeta r)^2} = ${f(MF(r,z),4)}\\).`}},
  ()=>{const z=ri(0.01,0.3,0.01);return{q:`What is the magnification at resonance (r = 1) for ζ = ${z}?`,ans:1/(2*z),unit:'',mis:[[1/z,'At resonance MF = 1/(2ζ): you left out the 2.']],why:`At r = 1: \\(1/2\\zeta = ${f(1/(2*z),3)}\\).`}},
  ()=>{const r=ri(1.5,5,0.1),z=ri(0.02,0.2,0.02);return{q:`What is the transmissibility at r = ${r}, ζ = ${z}?`,ans:TR(r,z),unit:'',mis:[[MF(r,z),'That is the magnification factor. Transmissibility has √(1 + (2ζr)²) on top.'],[1/(r*r-1),'Include the damping terms.',1]],why:`\\(T = \\sqrt{1+(2\\zeta r)^2}/\\sqrt{(1-r^2)^2+(2\\zeta r)^2} = ${f(TR(r,z),4)}\\).`}},
  ()=>{const m=ri(50,1000,50),N=ri(600,3000,100),r=pick([2.5,3,4]);const w=N*TAU/60;return{q:`A ${m} kg machine runs at ${N} rpm. What total mount stiffness gives r = ${r}?`,ans:m*(w/r)**2/1000,unit:'kN/m',mis:[[m*w*w/1000,'Use the mount frequency ωn = ω/r, not the running speed.'],[m*(N/60/r)**2/1000,'Convert rpm to rad/s: ω = 2πN/60.']],why:`\\(\\omega_n = \\omega/r = ${f(w/r,2)}\\) rad/s; \\(k = m\\omega_n^2 = ${f(m*(w/r)**2/1000,2)}\\) kN/m.`}},
  ()=>{const r=ri(0.2,3,0.1),z=ri(0.05,0.5,0.05),ph=Math.atan2(2*z*r,1-r*r)/R;return{q:`What is the phase lag at r = ${r}, ζ = ${z} (0° to 180°)?`,ans:ph,unit:'°',tol:0.02,mis:[[Math.atan(2*z*r/(1-r*r))/R,'That is the calculator value of tan⁻¹. Above resonance (r > 1) the lag is between 90° and 180°: add 180°.',1]],why:`\\(\\phi = \\tan^{-1}\\frac{2\\zeta r}{1-r^2} = ${f(ph,2)}^\\circ\\), taking the second quadrant when r > 1.`}},
  ()=>({q:'Adding damping to an isolator running at r = 4 will…',type:'mc',o:['slightly increase the force transmitted','reduce the force transmitted','have no effect','eliminate resonance'],a:0,diag:[null,'Damping helps near resonance, but above r = √2 it couples the machine more firmly to the floor.','The curves for different ζ separate clearly above r = √2.','Damping limits the peak but does not remove resonance.'],why:'Above r = √2, the (2ζr)² term in the numerator grows faster: more damping, more transmission.'}),
  ()=>({q:'A machine shakes most violently near r = 1. Which change moves it furthest from resonance?',type:'mc',o:['Make the mounts much softer so r is large','Make the mounts slightly stiffer','Add a little mass','Run it slightly faster'],a:0,diag:[null,'A small change in stiffness moves r only slightly and may make it worse.','A little mass moves ωn only a little.','A small speed change keeps r near 1.'],why:'Moving r well above √2 by softening the mounts gives isolation; small changes stay near the peak.'})],
 lim:[{b:'Steady state only',p:'The formulas ignore the start-up transient. A machine that runs above resonance passes through it every time it starts and stops.'},
  {b:'Linear system',p:'Rubber mounts stiffen with amplitude and frequency; large motions make the response non-linear.'},
  {b:'One force, one frequency',p:'Real machines have harmonics (2×, 3× running speed). Each one has its own r; check them all.'}],
 sum:['\\(X/(F_0/k) = 1/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}\\), \\(r = \\omega/\\omega_n\\).','At resonance: magnification \\(1/2\\zeta\\), lag 90°.','Transmissibility \\(T = \\sqrt{1+(2\\zeta r)^2}/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}\\).','Isolation needs \\(r > \\sqrt2\\); aim for r ≈ 3.','Above √2, extra damping slightly worsens isolation.']};

/* ================= Rayleigh ================= */
G.rayleigh={
 out:{k:v=>f(3*v.EI/v.L**3,0)+' N/m',me:v=>f(v.M+33/140*v.mb,3)+' kg',fr:v=>f(Math.sqrt(3*v.EI/v.L**3/(v.M+33/140*v.mb))/TAU,2)+' Hz'},
 sec:{
  3:{fig:false},4:{fig:false},
  1:{fig:false,lad:{o:['Energy conservation','Kinematics','Algebra'],st:[
    {t:'For harmonic motion \\(x = X\\sin\\omega t\\), the maximum kinetic energy (at mid-swing) is',m:'T_{max} = \\tfrac12m\\omega^2X^2',a:1,e:'Maximum speed is ωX.'},
    {t:'and the maximum potential energy (at the extremes) is',m:'U_{max} = \\tfrac12kX^2',a:1,e:'All in the spring when the velocity is zero.'},
    {t:'With no losses they must be equal:',m:'\\tfrac12m\\omega^2X^2 = \\tfrac12kX^2 \\;\\Rightarrow\\; \\omega^2 = \\frac km',a:0,e:'The frequency follows without writing any equation of motion.'}]}},
  2:{fig:false,lad:{o:['Assumed shape','Energy','Calculus','Algebra'],st:[
    {t:'A spring of mass \\(m_s\\) and length L: assume the velocity at distance s from the fixed end is proportional to s:',m:'v(s) = \\dot x\\,\\frac sL',a:0,e:'The fixed end does not move; the free end moves with the mass.'},
    {t:'Kinetic energy of the spring:',m:'T_s = \\int_0^L \\tfrac12\\frac{m_s}{L}\\left(\\dot x\\frac sL\\right)^2 ds = \\tfrac12\\frac{m_s}{3}\\dot x^2',a:2,e:'Integrate over the coils.'},
    {t:'So the spring adds a third of its mass:',m:'\\omega_n = \\sqrt{\\frac{k}{m + m_s/3}}',a:3,e:'An excellent approximation for any reasonable spring.'}]}},
  5:{x:`<p>Live: a cantilever with \\(EI\\) = ${lv('EI')}, length ${lv('L')}, tip mass ${lv('M')} and beam mass ${lv('mb')} has tip stiffness ${out('k')}, effective mass ${out('me')}, and \\(f_n\\) ≈ ${out('fr')}.</p>`,co:[{k:'tip',b:'Rayleigh is an upper bound',p:'Any assumed shape that satisfies the support conditions (deflection, and slope at clamps) gives a frequency at or above the true fundamental one. A better guess gives a lower, closer answer; the static deflection shape is usually excellent.'}]}},
 ex:[
  (()=>{const k=3*200/1,me=1+33/140*2,f1=Math.sqrt(k/me)/TAU,f0=Math.sqrt(k/1)/TAU;return {h:'Cantilever with a tip mass',set:{M:1,mb:2,L:1,EI:200},q:'A 1 m cantilever (EI = 200 N·m², mass 2 kg) carries a 1 kg tip mass. Find fn, with and without the beam\'s mass.',steps:[
    {s:'Tip stiffness: \\(k = 3EI/L^3 = 600\\) N/m.',w:Y('Why 3EI/L³?',['It is the inverse of the cantilever tip deflection under a unit load','It is a table value for springs','EI over length'],0,'\\(\\delta = PL^3/3EI\\), so \\(k = P/\\delta\\).')},
    {s:`Effective mass: \\(M + \\tfrac{33}{140}m_b = ${f(me,3)}\\) kg.`,w:Y('Where does 33/140 come from?',['Integrating the beam\'s kinetic energy with the static deflected shape','It is a measured value','One third, rounded'],0,'Rayleigh with the cubic static deflection shape.')},
    {s:`\\(f_n = ${f(f1,2)}\\) Hz; ignoring the beam gives ${f(f0,2)} Hz, ${f(100*(f0-f1)/f1,0)}% too high.`}]}})(),
  (()=>{const fn=Math.sqrt(2000/(0.5+0.3/3))/TAU;return {h:'Heavy spring',q:'A 0.5 kg mass hangs on a 2000 N/m spring that itself weighs 0.3 kg. Find fn.',steps:[
    {p:'Natural frequency',ans:fn,unit:'Hz',hint:'\\(\\omega_n = \\sqrt{k/(m + m_s/3)}\\).',sol:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{2000/0.6} = ${f(fn,2)}\\) Hz.`},
    {s:`Ignoring the spring mass would give ${f(Math.sqrt(2000/0.5)/TAU,2)} Hz.`}]}})(),
  (()=>{const EI=50,L=0.6,k=48*EI/L**3,me=2+17/35*1.5,fn=Math.sqrt(k/me)/TAU;return {h:'A simply supported beam with a central mass',q:'A 0.6 m simply supported beam (EI = 50 N·m², mass 1.5 kg) carries a 2 kg mass at mid-span. Use Rayleigh\'s method with effective mass M + (17/35)m_b.',steps:[
    {p:'Mid-span stiffness',ans:k,unit:'N/m',hint:'\\(k = 48EI/L^3\\).',sol:`\\(k = 48\\times50/0.216 = ${f(k,0)}\\) N/m.`},
    {p:'Natural frequency',ans:fn,unit:'Hz',hint:'\\(f_n = \\frac{1}{2\\pi}\\sqrt{k/(M + 17m_b/35)}\\).',sol:`Effective mass ${f(me,3)} kg, \\(f_n = ${f(fn,2)}\\) Hz.`}]}})()],
 exam:[
  ()=>{const m=ri(0.2,5,0.1),k=ri(200,5000,100),ms=ri(0.1,2,0.1);return{q:`A ${m} kg mass on a ${k} N/m spring of mass ${ms} kg. What is fn (in Hz), including the spring's mass?`,ans:Math.sqrt(k/(m+ms/3))/TAU,unit:'Hz',mis:[[Math.sqrt(k/m)/TAU,'Include a third of the spring’s mass.'],[Math.sqrt(k/(m+ms/3)),'That is in rad/s. Divide by 2π for hertz.'],[Math.sqrt(k/(m+ms))/TAU,'Only a third of the spring’s mass counts.']],why:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{k/(m + m_s/3)} = ${f(Math.sqrt(k/(m+ms/3))/TAU,3)}\\) Hz.`}},
  ()=>{const EI=ri(20,500,10),L=ri(0.3,2,0.1),M=ri(0.2,5,0.1),mb=ri(0.2,5,0.1),k=3*EI/L**3,me=M+33/140*mb;return{q:`A cantilever (EI = ${EI} N·m², L = ${f(L,1)} m, mass ${mb} kg) carries ${M} kg at its tip. Using Rayleigh's method, what is fn in Hz?`,ans:Math.sqrt(k/me)/TAU,unit:'Hz',mis:[[Math.sqrt(k/M)/TAU,'Include 33/140 of the beam’s mass at the tip.'],[Math.sqrt(k/(M+mb))/TAU,'Only 33/140 of the beam’s mass counts.'],[Math.sqrt(k/me),'That is in rad/s. Divide by 2π for hertz.']],why:`\\(k = 3EI/L^3 = ${f(k,1)}\\) N/m; \\(m_{eff} = M + 33m_b/140 = ${f(me,3)}\\) kg; \\(f_n = ${f(Math.sqrt(k/me)/TAU,3)}\\) Hz.`}},
  ()=>{const EI=ri(20,500,10),L=ri(0.3,2,0.1);return{q:`What is the tip stiffness of a cantilever with EI = ${EI} N·m² and L = ${f(L,1)} m?`,ans:3*EI/L**3,unit:'N/m',mis:[[48*EI/L**3,'48EI/L³ is a simply supported beam at mid-span. A cantilever tip: 3EI/L³.'],[EI/L**3,'A cantilever tip stiffness is 3EI/L³.'],[3*EI/L**2,'The length is cubed: 3EI/L³.']],why:`\\(k = 3EI/L^3 = ${f(3*EI/L**3,2)}\\) N/m.`}},
  ()=>{const d=ri(1,30);return{q:`A structure's static deflection under its own weight is ${d} mm at the point of interest. Using \\(f_n = \\frac{1}{2\\pi}\\sqrt{g/\\delta}\\), estimate its fundamental frequency in Hz.`,ans:Math.sqrt(9.81/(d/1000))/TAU,unit:'Hz',mis:[[Math.sqrt(9.81/d)/TAU,'The deflection must be in metres.'],[Math.sqrt(9.81/(d/1000)),'That is in rad/s. Divide by 2π for hertz.']],why:`\\(f_n = \\frac{1}{2\\pi}\\sqrt{g/\\delta} = ${f(Math.sqrt(9.81/(d/1000))/TAU,3)}\\) Hz.`}},
  ()=>({q:'Rayleigh\'s method with an assumed (not exact) mode shape that fits the supports gives a natural frequency that is…',type:'mc',o:['at or above the true value','at or below the true value','exact','unpredictably above or below'],a:0,diag:[null,'An imperfect shape adds artificial stiffness, raising the estimate.','Only the exact mode shape gives the exact frequency.','The error always has the same sign: it is an upper bound.'],why:'Rayleigh\'s quotient is minimised by the true mode, so any other shape gives a higher value.'}),
  ()=>({q:'Ignoring a spring\'s mass when estimating fn makes the estimate…',type:'mc',o:['too high','too low','exact if the spring is steel','unaffected'],a:0,diag:[null,'Less mass gives a higher frequency, not a lower one.','The material does not change the kinetic energy of the moving coils.','The coils move, so they carry kinetic energy.'],why:'Leaving mass out raises √(k/m).'})],
 lim:[{b:'Fundamental mode only',p:'Rayleigh\'s method with one shape finds the lowest mode. For higher modes use Rayleigh–Ritz with several shapes, or finite elements.'},
  {b:'Quality of the assumed shape',p:'The static deflection shape works well for beams carrying their own weight; a poor guess can give 10–20% errors.'},
  {b:'Conservative systems',p:'The energy balance ignores damping. Real natural frequencies are slightly lower, but usually negligibly.'}],
 sum:['\\(T_{max} = U_{max}\\) gives ω without an equation of motion.','Spring mass: add \\(m_s/3\\).','Cantilever tip mass: \\(m_{eff} = M + \\tfrac{33}{140}m_b\\), \\(k = 3EI/L^3\\).','Simply supported central mass: \\(m_{eff} = M + \\tfrac{17}{35}m_b\\), \\(k = 48EI/L^3\\).','With a shape that fits the supports, Rayleigh frequencies are upper bounds on the fundamental.']};

/* ================= Rotating unbalance ================= */
const UB=(r,z)=>r*r*MF(r,z);
G.unbalance={
 out:{ratio:v=>f(UB(v.r,v.z),3),X:v=>f(v.me/v.M*UB(v.r,v.z)*1000,3)+' mm'},
 sec:{
  3:{fig:false},5:{fig:false},6:{fig:false},
  0:{fig:false,co:[{k:'tip',b:'Unbalance in g·mm',p:'Balancing standards quote unbalance as mass × radius, often in g·mm. A 10 g mass 100 mm off-centre is 1000 g·mm = 0.001 kg·m.'}]},
  1:{lad:{o:['Kinematics','Equation of motion','Algebra'],st:[
    {t:'An unbalanced mass \\(m_0\\) at radius e spins at ω inside a machine of total mass M. Its centripetal acceleration gives a rotating force on the machine of size',m:'F = m_0e\\,\\omega^2',a:0,e:'The vertical component \\(m_0e\\omega^2\\sin\\omega t\\) drives vertical motion.'},
    {t:'Equation of motion of the machine:',m:'M\\ddot x + c\\dot x + kx = m_0e\\omega^2\\sin\\omega t',a:1,e:'Like forced vibration, but the force amplitude grows with ω².'},
    {t:'Using the forced-vibration result with \\(F_0 = m_0e\\omega^2\\) and \\(\\omega^2 = r^2\\omega_n^2 = r^2k/M\\):',m:'\\frac{MX}{m_0e} = \\frac{r^2}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}',a:2,e:'Zero at r = 0, peaks just above r = 1 (at \\(r = 1/\\sqrt{1-2\\zeta^2}\\)), and tends to 1 at high speed.'}]},x:`<p>Live: at \\(r\\) = ${lv('r')} and \\(\\zeta\\) = ${lv('z')}, \\(MX/m_0e\\) = ${out('ratio')}, so the machine moves ${out('X')}.</p>`},
  4:{co:[{k:'tip',b:'High speed: the centre stays still',p:'As r → ∞, MX → m₀e: the machine and the unbalance rotate about their combined centre of mass, which stays put. The amplitude stops growing with speed.'}]}},
 ex:[
  (()=>{const v=UB(0.8,0.1),X=0.1/50*v*1000;return {h:'Below resonance',set:{M:50,me:0.1,z:0.1,r:0.8,fn:10},q:'A 50 kg machine has an unbalance of 0.1 kg·m, ζ = 0.1, and runs at 80% of its natural frequency. Find the amplitude.',steps:[
    {s:`\\(MX/m_0e = r^2/\\sqrt{(1-r^2)^2+(2\\zeta r)^2} = 0.64/0.394 = ${f(v,3)}\\).`,w:Y('Why r² on top?',['The unbalance force grows with ω²','For dimensional reasons','Because of damping'],0,'\\(F = m_0e\\omega^2\\) increases with speed.')},
    {s:`\\(X = ${f(v,3)}\\times0.1/50 = ${f(X,2)}\\) mm.`}]}})(),
  (()=>{const v=UB(3,0.1),X=0.1/50*v*1000;return {h:'Well above resonance',set:{M:50,me:0.1,z:0.1,r:3,fn:10},q:'The same machine now runs at three times its natural frequency. Find the amplitude.',steps:[
    {p:'Amplitude',ans:X,unit:'mm',hint:'Same formula with r = 3.',sol:`\\(MX/m_0e = ${f(v,3)}\\), so \\(X = ${f(X,3)}\\) mm: close to the high-speed limit of \\(m_0e/M = 2\\) mm.`}]}})(),
  (()=>{const M=200,me=0.05,fn=8,N=1800,w=N*TAU/60,r=w/(fn*TAU),z=0.08,X=me/M*UB(r,z),Ft=me*w*w*TR(r,z);return {h:'Force on the foundation',q:'A 200 kg fan (unbalance 0.05 kg·m) on mounts with fn = 8 Hz and ζ = 0.08 runs at 1800 rpm. Find the vibration amplitude and the force on the floor.',steps:[
    {s:`\\(\\omega = 188.5\\) rad/s, \\(\\omega_n = 50.3\\) rad/s, \\(r = ${f(r,3)}\\).`},
    {p:'Amplitude',ans:X*1000,unit:'mm',hint:'\\(X = (m_0e/M)\\cdot r^2/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}\\).',sol:`\\(X = ${f(X*1000,4)}\\) mm.`},
    {p:'Force transmitted to the floor',ans:Ft,unit:'N',hint:'Unbalance force \\(m_0e\\omega^2\\) times the transmissibility.',sol:`\\(F_T = ${f(me*w*w,0)}\\times${f(TR(r,z),4)} = ${f(Ft,1)}\\) N.`}]}})()],
 exam:[
  ()=>{const me=ri(0.01,1,0.01),N=ri(300,3000,100);const w=N*TAU/60;return{q:`An unbalance of ${me} kg·m spins at ${N} rpm. What is the rotating force?`,ans:me*w*w,unit:'N',mis:[[me*w,'The speed is squared: F = m₀eω².'],[me*(N/60)**2,'Convert rpm to rad/s with 2π: ω = 2πN/60.']],why:`\\(F = m_0e\\omega^2 = ${me}\\times${f(w,2)}^2 = ${f(me*w*w,1)}\\) N.`}},
  ()=>{const M=ri(20,500,10),me=ri(0.01,0.5,0.01),r=ri(0.3,4,0.1),z=ri(0.02,0.3,0.02);return{q:`A ${M} kg machine with unbalance ${me} kg·m runs at r = ${r} with ζ = ${z}. What is the amplitude in mm?`,ans:me/M*UB(r,z)*1000,unit:'mm',mis:[[me/M*MF(r,z)*1000,'That is the fixed-force curve. With unbalance the force grows with speed: put r² on top.'],[me/M*1000,'That is the high-speed limit, m₀e/M. At this speed use the full expression.',1]],why:`\\(X = \\frac{m_0e}{M}\\frac{r^2}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}} = ${f(me/M*UB(r,z)*1000,4)}\\) mm.`}},
  ()=>{const M=ri(20,500,10),me=ri(0.01,0.5,0.01),z=ri(0.02,0.3,0.02);return{q:`A ${M} kg machine with unbalance ${me} kg·m and ζ = ${z} runs exactly at its natural frequency (r = 1). What is the amplitude in mm?`,ans:me/M/(2*z)*1000,unit:'mm',mis:[[me/M/z*1000,'At resonance the factor is 1/(2ζ): you left out the 2.'],[me/M*1000,'That is the high-speed limit. At resonance it is (m₀e/M)/(2ζ).']],why:`At r = 1: \\(MX/m_0e = 1/2\\zeta\\), so \\(X = ${f(me/M/(2*z)*1000,3)}\\) mm.`}},
  ()=>{const M=ri(20,500,10),me=ri(0.01,0.5,0.01);return{q:`A ${M} kg machine with unbalance ${me} kg·m runs very far above resonance. What amplitude does it approach (mm)?`,ans:me/M*1000,unit:'mm',mis:[[0,'It does not die away: far above resonance the machine circles the combined centre of mass, with X → m₀e/M.'],[M/me*1000,'Inverted: X → m₀e/M.']],why:`As r → ∞, \\(X \\to m_0e/M = ${f(me/M*1000,3)}\\) mm.`}},
  ()=>{const M=ri(50,300,50),me=ri(0.02,0.2,0.02),r=ri(2,4,0.5),z=0.05,fn=ri(5,15);const w=r*fn*TAU;return{q:`A ${M} kg machine (unbalance ${me} kg·m, fn = ${fn} Hz, ζ = 0.05) runs at r = ${r}. What force reaches the floor?`,ans:me*w*w*TR(r,z),unit:'N',mis:[[me*w*w,'That is the unbalance force on the machine. Multiply by the transmissibility to get what reaches the floor.'],[me*(fn*TAU)**2*TR(r,z),'Use the running speed ω = r ωn, not the natural frequency.']],why:`\\(m_0e\\omega^2 = ${f(me*w*w,1)}\\) N times \\(T = ${f(TR(r,z),4)}\\) gives ${f(me*w*w*TR(r,z),1)} N.`}},
  ()=>({q:'Speeding up a machine that already runs well above resonance changes its vibration amplitude…',type:'mc',o:['hardly at all: it approaches m₀e/M','in proportion to speed squared','to zero','in proportion to speed'],a:0,diag:[null,'The force grows as ω², but the machine\'s inertia grows to match.','The amplitude levels off rather than vanishing.','There is no regime where it grows linearly at high speed.'],why:'MX/m₀e → 1 as r → ∞.'})],
 lim:[{b:'Rigid rotor',p:'Flexible shafts have their own whirling speeds and bend under unbalance; then the rotor itself must be modelled.'},
  {b:'Single plane',p:'A long rotor can be balanced statically yet still wobble (couple unbalance). Two-plane balancing fixes both.'},
  {b:'Vertical motion only',p:'The rotating force also shakes the machine sideways; if horizontal and vertical stiffnesses differ, the orbit is an ellipse.'}],
 sum:['Unbalance force \\(m_0e\\omega^2\\).','\\(MX/m_0e = r^2/\\sqrt{(1-r^2)^2+(2\\zeta r)^2}\\).','At resonance \\(X = m_0e/(2\\zeta M)\\); at high speed \\(X \\to m_0e/M\\).','Floor force = \\(m_0e\\omega^2\\) × transmissibility.','Fix it: balance first, then isolate (r > √2), and pass resonance quickly.']};

/* ================= Two-DOF ================= */
const eig=v=>{const a=(v.k1+v.k2)/v.m1,b=v.k2/v.m1,c=v.k2/v.m2,d=(v.k2+v.k3)/v.m2,tr=a+d,det=a*d-b*c,disc=Math.sqrt(tr*tr/4-det);return[tr/2-disc,tr/2+disc]};
G.twodof={
 out:{f1:v=>f(Math.sqrt(eig(v)[0])/TAU,2)+' Hz',f2:v=>f(Math.sqrt(eig(v)[1])/TAU,2)+' Hz'},
 sec:{
  2:{fig:false},6:{fig:false},
  0:{fig:false,lad:{o:['Free-body diagram','Newton\'s 2nd law','Matrix form'],st:[
    {t:'Mass 1 feels spring 1 (to ground) and spring 2 (stretched by x₂ − x₁):',m:'m_1\\ddot x_1 = -k_1x_1 + k_2(x_2-x_1)',a:1,e:'Each spring pulls according to its own stretch.'},
    {t:'Mass 2 feels spring 2 and spring 3 (to the far wall):',m:'m_2\\ddot x_2 = -k_2(x_2-x_1) - k_3x_2',a:1,e:'Equal and opposite spring-2 force.'},
    {t:'In matrix form:',m:'\\begin{bmatrix}m_1&0\\\\0&m_2\\end{bmatrix}\\ddot{\\mathbf x} + \\begin{bmatrix}k_1+k_2&-k_2\\\\-k_2&k_2+k_3\\end{bmatrix}\\mathbf x = \\mathbf 0',a:2,e:'\\(M\\ddot x + Kx = 0\\): the template for any number of masses.'}]}},
  1:{lad:{o:['Trial solution','Algebra','Linear algebra'],st:[
    {t:'Try \\(\\mathbf x = \\boldsymbol\\phi\\cos\\omega t\\), both masses in step:',m:'(K - \\omega^2M)\\boldsymbol\\phi = \\mathbf 0',a:0,e:'A normal mode: everything moves at one frequency.'},
    {t:'A non-zero φ needs a singular matrix:',m:'\\det(K - \\omega^2M) = 0',a:2,e:'The characteristic equation: a quadratic in ω².'},
    {t:'Each root ω² gives a mode shape from either row, e.g.',m:'\\frac{\\phi_2}{\\phi_1} = \\frac{k_1+k_2-\\omega^2m_1}{k_2}',a:1,e:'Only the ratio is fixed; the size is arbitrary.'}]},x:`<p>Live: with \\(m_1\\) = ${lv('m1')}, \\(m_2\\) = ${lv('m2')}, \\(k_1\\) = ${lv('k1')}, \\(k_2\\) = ${lv('k2')}, the two natural frequencies are ${out('f1')} and ${out('f2')}.</p>`},
  5:{fig:false,co:[{k:'tip',b:'Why modes matter',p:'Mode shapes are orthogonal with respect to M and K. Writing the motion as a sum of modes splits a coupled system into independent single-DOF systems: modal analysis.'}]}},
 ex:[
  (()=>{const v={m1:2,m2:1,k1:1000,k2:500,k3:0},[a,b]=eig(v);return {h:'An unsymmetric chain',set:{m1:2,m2:1,k1:1000,k2:500,k3:0,mode:'1'},q:'m₁ = 2 kg, m₂ = 1 kg, k₁ = 1000 N/m (to ground), k₂ = 500 N/m (between them), no k₃. Find both natural frequencies and mode shapes.',steps:[
    {s:'\\(K - \\omega^2M = \\begin{bmatrix}1500-2\\omega^2 & -500\\\\ -500 & 500-\\omega^2\\end{bmatrix}\\).',w:Y('Why does k₂ appear off the diagonal?',['It couples the two masses','It is negative stiffness','By convention'],0,'Coupling terms come from springs between masses.')},
    {s:'Determinant = 0: \\(2\\omega^4 - 2500\\omega^2 + 500\\,000 = 0\\).'},
    {s:`\\(\\omega^2 = ${f(a,0)}\\) and \\(${f(b,0)}\\), so \\(f_1 = ${f(Math.sqrt(a)/TAU,2)}\\) Hz, \\(f_2 = ${f(Math.sqrt(b)/TAU,2)}\\) Hz.`},
    {s:`Mode 1: \\(\\phi_2/\\phi_1 = (1500-2\\times${f(a,0)})/500 = ${f((1500-2*a)/500,2)}\\): in phase. Mode 2: ${f((1500-2*b)/500,2)}: opposite.`,w:Y('What does a negative ratio mean?',['The masses move in opposite directions','The mode is unstable','An error'],0,'Mode 2 has a node between the masses.')}]}})(),
  (()=>{const m=1,k=1000,w1=Math.sqrt(k/m),w2=Math.sqrt(3*k/m);return {h:'Symmetric pair',set:{m1:1,m2:1,k1:1000,k2:1000,k3:1000,mode:'2'},q:'Two 1 kg masses between walls, joined by three equal 1000 N/m springs. Find the two natural frequencies.',steps:[
    {s:'By symmetry the modes are "together" (1 : 1) and "against" (1 : −1).'},
    {p:'Mode 1 frequency',ans:w1/TAU,unit:'Hz',hint:'Moving together, the middle spring is never stretched: \\(\\omega^2 = k/m\\).',sol:`\\(f_1 = ${f(w1/TAU,2)}\\) Hz.`},
    {p:'Mode 2 frequency',ans:w2/TAU,unit:'Hz',hint:'Moving apart, each mass feels its wall spring plus twice the middle spring: \\(\\omega^2 = 3k/m\\).',sol:`\\(f_2 = ${f(w2/TAU,2)}\\) Hz, √3 times higher.`}]}})(),
  (()=>{const v={m1:3,m2:1,k1:2000,k2:1000,k3:0},[a,b]=eig(v);return {h:'Your turn: a floor and a machine',set:{m1:3,m2:1,k1:2000,k2:1000,k3:0,mode:'1'},q:'A 3 kg floor element on a 2000 N/m support carries a 1 kg machine on a 1000 N/m mount. Find both natural frequencies.',steps:[
    {p:'Lower natural frequency',ans:Math.sqrt(a)/TAU,unit:'Hz',hint:'\\(\\det\\begin{bmatrix}3000-3\\omega^2&-1000\\\\-1000&1000-\\omega^2\\end{bmatrix}=0\\).',sol:`\\(3\\omega^4 - 6000\\omega^2 + 2\\times10^6 = 0\\): \\(\\omega_1^2 = ${f(a,1)}\\), \\(f_1 = ${f(Math.sqrt(a)/TAU,2)}\\) Hz.`},
    {p:'Higher natural frequency',ans:Math.sqrt(b)/TAU,unit:'Hz',hint:'The other root.',sol:`\\(\\omega_2^2 = ${f(b,1)}\\), \\(f_2 = ${f(Math.sqrt(b)/TAU,2)}\\) Hz.`}]}})()],
 exam:[
  ()=>{const m1=ri(1,5),m2=ri(1,5),k1=ri(500,3000,100),k2=ri(200,2000,100);const [a]=eig({m1,m2,k1,k2,k3:0});return{q:`m₁ = ${m1} kg on k₁ = ${k1} N/m to ground, m₂ = ${m2} kg attached to m₁ by k₂ = ${k2} N/m. What is the lower natural frequency in Hz?`,ans:Math.sqrt(a)/TAU,unit:'Hz',mis:[[Math.sqrt(a),'That is ω₁ in rad/s. Divide by 2π for hertz.'],[Math.sqrt(k1/m1)/TAU,'The second mass changes the frequencies: solve det(K − ω²M) = 0.',1],[Math.sqrt(k1/(m1+m2))/TAU,'The masses don’t simply add: m₂ is on its own spring. Solve det(K − ω²M) = 0.',1]],why:`Solve \\(\\det(K-\\omega^2M) = 0\\): \\(\\omega_1^2 = ${f(a,2)}\\), \\(f_1 = ${f(Math.sqrt(a)/TAU,3)}\\) Hz.`}},
  ()=>{const m1=ri(1,5),m2=ri(1,5),k1=ri(500,3000,100),k2=ri(200,2000,100);const [,b]=eig({m1,m2,k1,k2,k3:0});return{q:`Same type of chain: m₁ = ${m1} kg, k₁ = ${k1} N/m, m₂ = ${m2} kg, k₂ = ${k2} N/m. What is the higher natural frequency in Hz?`,ans:Math.sqrt(b)/TAU,unit:'Hz',mis:[[Math.sqrt(b),'That is ω₂ in rad/s. Divide by 2π for hertz.']],why:`\\(\\omega_2^2 = ${f(b,2)}\\), \\(f_2 = ${f(Math.sqrt(b)/TAU,3)}\\) Hz.`}},
  ()=>{const m=ri(0.5,5,0.5),k=ri(200,5000,100);return{q:`Two ${m} kg masses between walls, joined by three springs of ${k} N/m. What is the higher natural frequency (Hz)?`,ans:Math.sqrt(3*k/m)/TAU,unit:'Hz',mis:[[Math.sqrt(k/m)/TAU,'That is the lower, in-phase mode.'],[Math.sqrt(2*k/m)/TAU,'The middle spring is stretched from both ends: k + 2k = 3k.'],[Math.sqrt(3*k/m),'That is in rad/s. Divide by 2π for hertz.']],why:`Out-of-phase mode: \\(\\omega^2 = 3k/m\\), \\(f = ${f(Math.sqrt(3*k/m)/TAU,3)}\\) Hz.`}},
  ()=>{const m1=ri(1,5),m2=ri(1,5),k1=ri(500,3000,100),k2=ri(200,2000,100);const [a]=eig({m1,m2,k1,k2,k3:0});return{q:`For m₁ = ${m1} kg, k₁ = ${k1} N/m, m₂ = ${m2} kg, k₂ = ${k2} N/m (no k₃), what is the mode-1 shape ratio x₂/x₁?`,ans:(k1+k2-a*m1)/k2,unit:'',tol:0.02,mis:[[(k1+k2-a*m2)/k2,'The first equation of motion uses m₁: (k₁ + k₂ − ω²m₁) x₁ = k₂ x₂.',1]],why:`\\(x_2/x_1 = (k_1+k_2-\\omega_1^2m_1)/k_2 = ${f((k1+k2-a*m1)/k2,4)}\\).`}},
  ()=>({q:'In the higher mode of a two-mass chain, the masses usually…',type:'mc',o:['move in opposite directions','move together with equal amplitude','do not move','move at different frequencies'],a:0,diag:[null,'That describes the lower mode (roughly).','A mode with no motion is not a mode.','In a normal mode every point moves at the same frequency.'],why:'The higher mode stretches the coupling spring, so the masses move against each other.'}),
  ()=>({q:'A system of three masses connected by springs has how many natural frequencies?',type:'mc',o:['3','1','2','6'],a:0,diag:[null,'One per degree of freedom, not one per system.','Each mass adds a degree of freedom.','Count masses (degrees of freedom), not springs or springs + masses.'],why:'One natural frequency per degree of freedom.'})],
 lim:[{b:'Lumped masses',p:'Real structures have distributed mass. Two lumps capture two modes; more modes need more lumps or continuous models (Strings & beam modes).'},
  {b:'Undamped modes',p:'With general damping the modes become complex (masses not exactly in or out of phase). For light damping the undamped modes are a good approximation.'},
  {b:'Linear springs',p:'Large motions, gaps or contacts make the system non-linear; then modes are not independent.'}],
 sum:['\\(M\\ddot x + Kx = 0\\); modes from \\(\\det(K - \\omega^2M) = 0\\).','One frequency per degree of freedom.','Mode shape ratio from either row of \\((K-\\omega^2M)\\phi = 0\\).','Lower mode: roughly in phase; higher mode: out of phase.','Modes are orthogonal: modal analysis decouples the equations.']};

/* ================= Vibration absorber ================= */
G.absorber={
 out:{fo:v=>f(1/(1+v.mu),3),zo:v=>f(Math.sqrt(3*v.mu/(8*(1+v.mu)**3)),3)},
 sec:{
  3:{fig:false},5:{fig:false},
  1:{fig:false,lad:{o:['Equation of motion','Trial solution','Algebra'],st:[
    {t:'Main mass M on spring K, forced by \\(F_0\\cos\\omega t\\); absorber m on spring k attached to it. Undamped:',m:'(K+k-M\\omega^2)X_1 - kX_2 = F_0,\\quad -kX_1 + (k-m\\omega^2)X_2 = 0',a:0,e:'Steady-state amplitudes for harmonic forcing.'},
    {t:'Solve for the main mass amplitude:',m:'X_1 = \\frac{F_0(k - m\\omega^2)}{(K+k-M\\omega^2)(k-m\\omega^2)-k^2}',a:2,e:'Cramer\'s rule.'},
    {t:'X₁ = 0 when the absorber is tuned to the forcing frequency:',m:'\\omega = \\sqrt{\\frac km}',a:2,e:'The absorber spring then pushes on M with a force exactly cancelling F₀.'}]},co:[{k:'tip',b:'Where the force goes',p:'At perfect tuning, the absorber mass moves with amplitude \\(X_2 = -F_0/k\\). Its spring must handle that stroke: size it for the motion, not just the frequency.'}]},
  2:{co:[{k:'warn',b:'Two new peaks',p:'An undamped absorber only works at one frequency. It splits the old resonance into two peaks either side. If the machine speed drifts, it can land on one of them.'}]},
  4:{lad:{o:['Optimisation','Algebra','Definition'],st:[
    {t:'With damping in the absorber, every response curve passes through two fixed points P and Q, whatever the damping.',a:0,e:'Den Hartog\'s observation.'},
    {t:'Choose the tuning so P and Q are equally high:',m:'f_{opt} = \\frac{1}{1+\\mu}',a:0,e:'μ = m/M; f is the absorber frequency over the main frequency.'},
    {t:'Then choose damping so the curve is flat at P and Q:',m:'\\zeta_{opt} = \\sqrt{\\frac{3\\mu}{8(1+\\mu)^3}}',a:1,e:'The classic optimally damped absorber.'}]},x:`<p>Live: with mass ratio \\(\\mu\\) = ${lv('mu')}, the optimum tuning is ${out('fo')} and the optimum damping ratio ${out('zo')}.</p>`}},
 ex:[
  (()=>{const w=1500*TAU/60,k=1.2e5,ma=k/w**2,X2=200/k*1000;return {h:'Tuning an absorber',set:{mu:0.05,f:1,za:0,r:1},q:'A machine runs at 1500 rpm and is shaken by a 200 N force at that speed. Design an undamped absorber with a 120 kN/m spring.',steps:[
    {s:'\\(\\omega = 1500\\times2\\pi/60 = 157.1\\) rad/s.',w:Y('Why does the main system\'s stiffness not matter here?',['Perfect tuning makes X₁ = 0 at that frequency regardless of K and M','It is too small','It is already tuned'],0,'The cancellation only needs \\(k/m = \\omega^2\\).')},
    {s:`Absorber mass \\(m = k/\\omega^2 = ${f(ma,2)}\\) kg.`,w:Y('Why k/ω²?',['Tuning condition ω = √(k/m)','Static deflection','Energy balance'],0,'Make the absorber\'s own natural frequency equal to the forcing frequency.')},
    {s:`Absorber stroke \\(|X_2| = F_0/k = ${f(X2,2)}\\) mm.`}]}})(),
  (()=>{const mu=0.1,fo=1/(1+mu),zo=Math.sqrt(3*mu/(8*(1+mu)**3));return {h:'Optimum damped absorber',set:{mu:0.1,f:+fo.toFixed(3),za:+zo.toFixed(3),r:1},q:'Design an optimally damped absorber with mass ratio μ = 0.1.',steps:[
    {p:'Optimum frequency ratio f',ans:fo,unit:'',hint:'\\(f = 1/(1+\\mu)\\).',sol:`\\(f = ${f(fo,4)}\\).`},
    {p:'Optimum absorber damping ratio',ans:zo,unit:'',hint:'\\(\\zeta = \\sqrt{3\\mu/(8(1+\\mu)^3)}\\).',sol:`\\(\\zeta = ${f(zo,4)}\\).`}]}})(),
  (()=>{const mu=0.02,M=400e3,m=mu*M,fn=0.2,fo=1/(1+mu),k=m*(fo*fn*TAU)**2,zo=Math.sqrt(3*mu/(8*(1+mu)**3));return {h:'A building\'s tuned mass damper',q:'A tower\'s first mode has an effective mass of 400 t at 0.2 Hz. A tuned mass damper with μ = 0.02 is added. Find its mass, stiffness and damping ratio.',steps:[
    {p:'Damper mass',ans:m/1000,unit:'t',hint:'\\(m = \\mu M\\).',sol:`\\(m = ${f(m/1000,1)}\\) t.`},
    {p:'Spring stiffness',ans:k/1000,unit:'kN/m',tol:0.03,hint:'Tune to \\(f_{opt}f_n = 0.2/(1.02)\\) Hz: \\(k = m(2\\pi f)^2\\).',sol:`\\(k = ${f(k/1000,1)}\\) kN/m.`},
    {p:'Damping ratio',ans:zo,unit:'',hint:'\\(\\zeta = \\sqrt{3\\mu/(8(1+\\mu)^3)}\\).',sol:`\\(\\zeta = ${f(zo,4)}\\).`}]}})()],
 exam:[
  ()=>{const N=ri(600,3000,100),k=ri(20,500,10)*1000,w=N*TAU/60;return{q:`An undamped absorber with a ${k/1000} kN/m spring must cancel vibration at ${N} rpm. What absorber mass is needed?`,ans:k/w**2,unit:'kg',mis:[[k/w,'The speed is squared: m = k/ω².'],[k/(N/60)**2,'Convert rpm to rad/s with 2π.']],why:`\\(m = k/\\omega^2 = ${k}/${f(w,2)}^2 = ${f(k/w**2,3)}\\) kg.`}},
  ()=>{const F=ri(50,2000,50),k=ri(20,500,10)*1000;return{q:`A tuned absorber with a ${k/1000} kN/m spring cancels a ${F} N harmonic force. What is the absorber's amplitude in mm?`,ans:F/k*1000,unit:'mm',mis:[[k/F,'Inverted: X₂ = F₀/k.']],why:`At tuning \\(|X_2| = F_0/k = ${f(F/k*1000,3)}\\) mm.`}},
  ()=>{const mu=ri(0.01,0.3,0.01);return{q:`What is the optimum tuning ratio f for a damped absorber with μ = ${mu}?`,ans:1/(1+mu),unit:'',mis:[[1+mu,'Inverted: f_opt = 1/(1 + μ).']],why:`\\(f_{opt} = 1/(1+\\mu) = ${f(1/(1+mu),4)}\\).`}},
  ()=>{const mu=ri(0.01,0.3,0.01);return{q:`What is the optimum absorber damping ratio for μ = ${mu}?`,ans:Math.sqrt(3*mu/(8*(1+mu)**3)),unit:'',mis:[[3*mu/(8*(1+mu)**3),'Take the square root.'],[Math.sqrt(3*mu/8),'Include (1 + μ)³ in the denominator.',1]],why:`\\(\\zeta = \\sqrt{3\\mu/(8(1+\\mu)^3)} = ${f(Math.sqrt(3*mu/(8*(1+mu)**3)),4)}\\).`}},
  ()=>({q:'An undamped absorber tuned to the machine\'s running speed. The speed drops by 15%. What is the risk?',type:'mc',o:['The system may hit one of the two new resonance peaks','The absorber stops moving','The main mass stops completely','Nothing: absorbers work at all speeds'],a:0,diag:[null,'Off-tuning makes it move more, not less.','Cancellation only happens exactly at the tuned speed.','An undamped absorber is effective only in a narrow band.'],why:'The absorber splits the original resonance into two peaks close to the operating speed.'}),
  ()=>({q:'Increasing the absorber mass ratio μ mainly…',type:'mc',o:['spreads the two peaks further apart, widening the useful band','moves both peaks to the same frequency','removes the need for damping','reduces the absorber\'s stroke to zero'],a:0,diag:[null,'A bigger absorber pushes the peaks apart, not together.','Damping still controls how high the peaks are.','Stroke depends on F₀/k, not on μ alone.'],why:'Larger μ separates the two natural frequencies, so small speed changes are less dangerous.'})],
 lim:[{b:'One frequency (undamped)',p:'Cancellation is exact only at the tuned frequency. Variable-speed machines need damped or adaptive absorbers.'},
  {b:'Main system damping ignored',p:'Den Hartog\'s optimum assumes an undamped main system. With significant main damping the optimum shifts slightly.'},
  {b:'Absorber stroke and fatigue',p:'The absorber mass moves a lot. Its spring must survive that motion for millions of cycles.'}],
 sum:['Tune: \\(\\sqrt{k/m} = \\omega\\) cancels the main mass motion.','Absorber stroke \\(X_2 = F_0/k\\).','Two new peaks either side; larger μ spreads them.','Optimum damped: \\(f = 1/(1+\\mu)\\), \\(\\zeta = \\sqrt{3\\mu/8(1+\\mu)^3}\\).']};

/* ================= Strings & beam modes ================= */
const BL=[1.875,4.694,7.855,10.996,14.137];
G.modes={
 out:{c:v=>f(Math.sqrt(v.T/v.mul),1)+' m/s',f1:v=>f(Math.sqrt(v.T/v.mul)/(2*v.L),1)+' Hz'},
 sec:{
  1:{fig:false},5:{fig:false},6:{fig:false},
  0:{lad:{o:['Newton\'s 2nd law','Geometry','Approximation'],st:[
    {t:'A small element dx of string, tension T, mass per length μ. The tension pulls along the string at slightly different angles at its two ends:',m:'\\mu\\,dx\\,\\frac{\\partial^2y}{\\partial t^2} = T\\sin\\theta_2 - T\\sin\\theta_1',a:0,e:'Vertical Newton\'s law on the element.'},
    {t:'For small angles \\(\\sin\\theta \\approx \\partial y/\\partial x\\):',m:'\\mu\\frac{\\partial^2y}{\\partial t^2} = T\\frac{\\partial^2y}{\\partial x^2}',a:2,e:'The difference in slopes over dx is the curvature times dx.'},
    {t:'The wave equation, with wave speed',m:'c = \\sqrt{\\frac T\\mu}',a:1,e:'Tighter or lighter strings carry faster waves.'}]},x:`<p>Live: tension ${lv('T')} on a string of ${lv('mul')} gives \\(c\\) = ${out('c')}; at length ${lv('L')} the fundamental is ${out('f1')}.</p>`},
  2:{fig:false,lad:{o:['Boundary conditions','Algebra','Definition'],st:[
    {t:'Standing wave \\(y = \\sin(kx)\\cos\\omega t\\). Both ends fixed: y(0) = y(L) = 0 needs',m:'kL = n\\pi',a:0,e:'A whole number of half-waves fits the string.'},
    {t:'With \\(\\omega = ck\\):',m:'f_n = \\frac{n}{2L}\\sqrt{\\frac T\\mu}',a:1,e:'Harmonics are exact multiples of the fundamental.'},
    {t:'Mode n has n − 1 nodes inside the span, at',m:'x = \\frac{jL}{n},\\quad j = 1,\\dots,n-1',a:2,e:'Pluck at a node of a mode and that mode is not excited.'}]}},
  3:{co:[{k:'tip',b:'Beams are not harmonic',p:'Beam frequencies go as \\(n^2\\) (simply supported) or as \\((\\beta_nL)^2\\) (cantilever), not as n. That is why struck beams and bells sound "clangy" rather than musical.'}]},
  4:{lad:{o:['Beam theory','Boundary conditions','Definition'],st:[
    {t:'Euler–Bernoulli beam vibration:',m:'EI\\frac{\\partial^4y}{\\partial x^4} + m\\frac{\\partial^2y}{\\partial t^2} = 0',a:0,e:'m is mass per unit length; bending replaces tension as the restoring force.'},
    {t:'Cantilever: clamped (y = y\' = 0) at the root, free (M = V = 0) at the tip, gives',m:'\\cos\\beta L\\cosh\\beta L = -1 \\;\\Rightarrow\\; \\beta_1L = 1.875,\\ 4.694,\\ 7.855\\ldots',a:1,e:'Solved numerically; memorise the first two.'},
    {t:'Frequencies:',m:'\\omega_n = (\\beta_nL)^2\\sqrt{\\frac{EI}{mL^4}}',a:2,e:'The second cantilever mode is 6.27 times the first.'}]}}},
 ex:[
  (()=>{const T=70,mu=0.0004,L=0.65,f1=Math.sqrt(T/mu)/(2*L);return {h:'A guitar string',set:{sys:'string',n:1,L:0.65,T:70,mul:0.001},q:'A guitar string is 650 mm long, has a mass of 0.4 g/m and is tensioned to 70 N. Find its fundamental and the 3rd harmonic.',steps:[
    {s:`\\(c = \\sqrt{70/0.0004} = ${f(Math.sqrt(T/mu),0)}\\) m/s.`,w:Y('Why in kg/m?',['The formula needs SI mass per length','To make c smaller','By convention only'],0,'μ must be in kg/m for c in m/s.')},
    {s:`\\(f_1 = c/2L = ${f(f1,1)}\\) Hz.`,w:Y('Why 2L?',['The fundamental fits half a wavelength between the fixed ends','The string is doubled','Two ends'],0,'λ₁ = 2L.')},
    {s:`\\(f_3 = 3f_1 = ${f(3*f1,1)}\\) Hz, with nodes at 217 mm and 433 mm.`}]}})(),
  (()=>{const EI=100,m=1,L=1,w1=1.875**2*Math.sqrt(EI/(m*L**4)),w2=4.694**2*Math.sqrt(EI/(m*L**4));return {h:'A cantilever',set:{sys:'cant',n:1,L:1,EI:100,ml:1},q:'A 1 m cantilever has EI = 100 N·m² and 1 kg/m. Find its first two natural frequencies.',steps:[
    {s:'\\(\\sqrt{EI/mL^4} = 10\\) rad/s.'},
    {p:'First natural frequency',ans:w1/TAU,unit:'Hz',hint:'\\(\\omega_1 = 1.875^2\\times10\\).',sol:`\\(\\omega_1 = ${f(w1,2)}\\) rad/s, \\(f_1 = ${f(w1/TAU,3)}\\) Hz.`},
    {p:'Second natural frequency',ans:w2/TAU,unit:'Hz',hint:'\\(\\omega_2 = 4.694^2\\times10\\).',sol:`\\(f_2 = ${f(w2/TAU,2)}\\) Hz, 6.27 times higher.`}]}})(),
  (()=>{const EI=500,m=2,L=3,a=Math.sqrt(EI/(m*L**4)),f1=Math.PI**2*a/TAU,f2=4*f1;return {h:'A simply supported footbridge plank',set:{sys:'ss',n:1,L:3,EI:500,ml:2},q:'A 3 m simply supported plank (EI = 500 N·m², 2 kg/m). Find f₁ and f₂. Would walking at 2 Hz excite it?',steps:[
    {p:'Fundamental frequency',ans:f1,unit:'Hz',hint:'\\(\\omega_n = (n\\pi)^2\\sqrt{EI/mL^4}\\).',sol:`\\(f_1 = ${f(f1,3)}\\) Hz.`},
    {p:'Second frequency',ans:f2,unit:'Hz',hint:'\\(f_2 = 4f_1\\) for a simply supported beam.',sol:`\\(f_2 = ${f(f2,2)}\\) Hz.`},
    {s:`${f1>3?'Walking at 2 Hz is well below f₁, so it is unlikely to resonate.':'f₁ is close to walking pace: the plank may bounce noticeably.'}`}]}})()],
 exam:[
  ()=>{const T=ri(20,1000,10),mu=ri(0.001,0.05,0.001),L=ri(0.3,2,0.1),n=ri(1,4);return{q:`A string, ${f(L,1)} m long, has tension ${T} N and mass ${mu} kg/m. What is the frequency of its mode ${n}?`,ans:n/(2*L)*Math.sqrt(T/mu),unit:'Hz',mis:[[1/(2*L)*Math.sqrt(T/mu),'Multiply by the mode number: fₙ = (n/2L)√(T/μ).',1],[n*n/(2*L)*Math.sqrt(T/mu),'Strings are harmonic: n, not n².',1]],why:`\\(f_n = \\frac{n}{2L}\\sqrt{T/\\mu} = ${f(n/(2*L)*Math.sqrt(T/mu),2)}\\) Hz.`}},
  ()=>{const f0=ri(80,400,10),k=pick([1.21,1.44,2,4]);return{q:`A string sounds at ${f0} Hz. Its tension is multiplied by ${k}. What is the new frequency?`,ans:f0*Math.sqrt(k),unit:'Hz',mis:[[f0*k,'Frequency goes with the square root of tension: f ∝ √T.'],[f0/Math.sqrt(k),'More tension raises the pitch: multiply by √'+k+'.']],why:`\\(f \\propto \\sqrt T\\): ${f0} × √${k} = ${f(f0*Math.sqrt(k),2)} Hz.`}},
  ()=>{const EI=ri(10,1000,10),m=ri(0.1,5,0.1),L=ri(0.3,3,0.1);return{q:`A cantilever (EI = ${EI} N·m², ${m} kg/m, L = ${f(L,1)} m). What is its first natural frequency in Hz?`,ans:1.875**2*Math.sqrt(EI/(m*L**4))/TAU,unit:'Hz',mis:[[1.875**2*Math.sqrt(EI/(m*L**4)),'That is ω₁ in rad/s. Divide by 2π for hertz.'],[Math.PI**2*Math.sqrt(EI/(m*L**4))/TAU,'π² is a simply supported beam. A cantilever uses 1.875².'],[1.875*Math.sqrt(EI/(m*L**4))/TAU,'Square the eigenvalue: 1.875² = 3.516.']],why:`\\(\\omega_1 = 1.875^2\\sqrt{EI/mL^4} = ${f(1.875**2*Math.sqrt(EI/(m*L**4)),3)}\\) rad/s, \\(f_1 = ${f(1.875**2*Math.sqrt(EI/(m*L**4))/TAU,3)}\\) Hz.`}},
  ()=>{const EI=ri(10,1000,10),m=ri(0.1,5,0.1),L=ri(0.3,3,0.1),n=ri(1,3);return{q:`A simply supported beam (EI = ${EI} N·m², ${m} kg/m, L = ${f(L,1)} m). What is the frequency of mode ${n} in Hz?`,ans:(n*Math.PI)**2*Math.sqrt(EI/(m*L**4))/TAU,unit:'Hz',mis:[[(n*Math.PI)**2*Math.sqrt(EI/(m*L**4)),'That is ωₙ in rad/s. Divide by 2π for hertz.'],[n*Math.PI**2*Math.sqrt(EI/(m*L**4))/TAU,'Beam frequencies go as n²: (nπ)².',1]],why:`\\(\\omega_n = (n\\pi)^2\\sqrt{EI/mL^4}\\), \\(f = ${f((n*Math.PI)**2*Math.sqrt(EI/(m*L**4))/TAU,3)}\\) Hz.`}},
  ()=>({q:'Halving the length of a cantilever (same section) multiplies its natural frequencies by…',type:'mc',o:['4','2','8','√2'],a:0,diag:[null,'That is a string (f ∝ 1/L). Beams go as 1/L².','8 would need L³.','Far more than that.'],why:'\\(\\omega \\propto 1/L^2\\) for beams.'}),
  ()=>{const n=ri(2,5);return{q:`How many nodes (excluding the ends) does mode ${n} of a string fixed at both ends have?`,type:'mc',o:[String(n-1),String(n),String(n+1),String(2*n)],a:0,diag:[null,'n is the number of loops (antinodes), not nodes.','Too many: the ends are not counted.','That is twice the loops.'],why:`Mode n has n loops and n − 1 interior nodes: ${n-1}.`}}],
 lim:[{b:'Small amplitudes',p:'Large-amplitude strings stretch, raising the tension and the pitch: why a hard-plucked string sounds slightly sharp.'},
  {b:'Ideal boundaries',p:'Real supports are not perfectly fixed. A slightly flexible "clamp" lowers every frequency, especially of beams.'},
  {b:'Slender beams',p:'Euler–Bernoulli ignores shear and rotary inertia; for higher modes or stubby beams, use Timoshenko theory.'}],
 sum:['String: \\(c = \\sqrt{T/\\mu}\\), \\(f_n = nc/2L\\), harmonics are integer multiples.','Mode n: n loops, n − 1 interior nodes.','SS beam: \\(\\omega_n = (n\\pi)^2\\sqrt{EI/mL^4}\\).','Cantilever: \\(\\beta_nL = 1.875, 4.694, 7.855\\); \\(\\omega = (\\beta L)^2\\sqrt{EI/mL^4}\\).','Strings ∝ 1/L; beams ∝ 1/L².']};

/* ================= FFT ================= */
G.fft={
 out:{ny:v=>f(v.fs/2,1)+' Hz',df:v=>f(1/v.T,3)+' Hz'},
 sec:{
  6:{fig:false},
  2:{x:`<p>Live: sampling at ${lv('fs')} gives a Nyquist frequency of ${out('ny')}; recording for ${lv('T')} gives a resolution of ${out('df')}.</p>`,lad:{o:['Definition','Sampling','Algebra'],st:[
    {t:'You need at least two samples per cycle to see a sine wave at all:',m:'f_s > 2f_{max}',a:1,e:'The Nyquist criterion.'},
    {t:'The highest frequency you can represent is the Nyquist frequency:',m:'f_N = \\frac{f_s}{2}',a:0,e:'Anything above it is not lost; it is misrepresented (aliased).'},
    {t:'In practice choose',m:'f_s \\approx 2.5\\text{ to }5\\times f_{max}',a:2,e:'Anti-alias filters are not perfectly sharp, so leave margin.'}]}},
  3:{lad:{o:['Sampling','Algebra','Definition'],st:[
    {t:'A sine at f, sampled at \\(f_s\\), gives the same samples as one at \\(f - f_s\\):',m:'\\sin(2\\pi f\\,n/f_s) = \\sin(2\\pi(f-f_s)\\,n/f_s)',a:0,e:'Adding a whole number of cycles per sample changes nothing at the sample points.'},
    {t:'So a frequency above Nyquist folds back to',m:'f_{alias} = |f - kf_s|\\quad\\text{(nearest)}',a:1,e:'Fold around \\(f_s/2\\): 160 Hz sampled at 200 Hz appears at 40 Hz.'},
    {t:'Once sampled, an alias is indistinguishable from a real signal.',a:2,e:'The only cure is an analogue low-pass filter before sampling.'}]},co:[{k:'warn',b:'Filter before you sample',p:'No software can remove an alias after the fact. Every data acquisition system needs an analogue anti-alias filter below \\(f_s/2\\).'}]},
  4:{co:[{k:'tip',b:'Resolution is set by time, not by fs',p:'\\(\\Delta f = 1/T\\). Sampling faster widens the frequency range but does not separate close peaks. Only a longer record does.'}]},
  5:{co:[{k:'tip',b:'Which window?',p:'Hann for general vibration spectra; flat-top for accurate amplitudes of a single tone; rectangular only for transients that die out inside the record (e.g. hammer tests).'}]}},
 ex:[
  {h:'Choosing a sampling rate',set:{f1:10,A1:1,f2:35,A2:0.5,fs:200,T:1,noise:0.1,win:'hann'},q:'You must measure vibration up to 80 Hz and resolve peaks 0.5 Hz apart. Choose the sampling rate, record length and number of samples.',steps:[
    {s:'Nyquist: \\(f_s > 2\\times80 = 160\\) Hz; with filter margin choose \\(f_s = 256\\) Hz.',w:Y('Why not exactly 160 Hz?',['Real anti-alias filters roll off gradually','160 is not a power of 2','It would be too slow'],0,'Leave room between \\(f_{max}\\) and \\(f_s/2\\) for the filter.')},
    {s:'Resolution: \\(\\Delta f = 1/T = 0.5\\) Hz, so \\(T = 2\\) s.',w:Y('Why does T decide resolution?',['Frequency bins are spaced 1/T apart','Longer records have less noise','By convention'],0,'An FFT of a record of length T has lines every 1/T Hz.')},
    {s:'Samples: \\(N = f_sT = 512\\), conveniently a power of 2.'}]},
  {h:'Where does an alias land?',set:{f1:150,A1:1,f2:10,A2:0,fs:200,T:1,noise:0.05,win:'hann'},q:'A 150 Hz vibration is sampled at 200 Hz with no anti-alias filter. Where does it appear in the spectrum?',steps:[
    {s:'Nyquist is 100 Hz, so 150 Hz is above it and will fold.'},
    {p:'Apparent frequency',ans:50,unit:'Hz',hint:'\\(|150 - 200|\\).',sol:'\\(f_{alias} = 200 - 150 = 50\\) Hz: indistinguishable from a real 50 Hz signal.'}]},
  {h:'Separating close peaks',set:{f1:20,A1:1,f2:21,A2:0.8,fs:100,T:4,noise:0.05,win:'hann'},q:'Two components at 20 Hz and 21 Hz. With fs = 100 Hz, what is the minimum record length that can separate them, and how many samples is that? (With a Hann window, allow about 2 bins between peaks.)',steps:[
    {p:'Required resolution',ans:0.5,unit:'Hz',hint:'Peaks 1 Hz apart, at least 2 bins between them.',sol:'\\(\\Delta f \\le 0.5\\) Hz.'},
    {p:'Record length',ans:2,unit:'s',hint:'\\(T = 1/\\Delta f\\).',sol:'\\(T = 2\\) s, so \\(N = 100\\times2 = 200\\) samples (or round up to 256).'}]}],
 exam:[
  ()=>{const fm=ri(20,2000,10);return{q:`You must capture vibration up to ${fm} Hz. What is the minimum theoretical sampling rate?`,ans:2*fm,unit:'Hz',mis:[[fm,'You need more than two samples per cycle: fs > 2 f_max.'],[fm/2,'Twice the highest frequency, not half.']],why:`Nyquist: \\(f_s > 2f_{max} = ${2*fm}\\) Hz (use 2.5–5× in practice).`}},
  ()=>{const fs=ri(100,1000,50);let fr;do{fr=ri(fs/2+5,fs*1.5,5)}while(fr%fs===0);let a=fr%fs;if(a>fs/2)a=fs-a;return{q:`A ${fr} Hz signal is sampled at ${fs} Hz with no anti-alias filter. At what frequency does it appear?`,ans:a,unit:'Hz',mis:[[fr,'Above fs/2 it can’t appear at its true frequency: fold it back into 0 to fs/2.'],[Math.abs(fr-fs/2),'Fold about multiples of fs: the nearest image of f is |f − k fs|.',1]],why:`Fold about multiples of \\(f_s\\): the nearest image is at ${a} Hz, inside 0–${fs/2} Hz.`}},
  ()=>{const T=ri(0.1,10,0.1);return{q:`A record lasts ${f(T,1)} s. What is the FFT frequency resolution?`,ans:1/T,unit:'Hz',mis:[[T,'Inverted: Δf = 1/T.']],why:`\\(\\Delta f = 1/T = ${f(1/T,4)}\\) Hz.`}},
  ()=>{const fs=pick([256,512,1024,2048]),T=pick([0.5,1,2,4]);return{q:`Sampling at ${fs} Hz for ${T} s gives how many samples?`,ans:fs*T,unit:'',mis:[[fs/T,'Multiply: N = fs × T.',1]],why:`\\(N = f_sT = ${fs*T}\\).`}},
  ()=>{const df=pick([0.1,0.25,0.5,1,2]);return{q:`To resolve peaks ${df} Hz apart (one bin), how long must the record be?`,ans:1/df,unit:'s',mis:[[df,'Inverted: T = 1/Δf.']],why:`\\(T = 1/\\Delta f = ${f(1/df,2)}\\) s.`}},
  ()=>({q:'You double the sampling rate but keep the record length the same. The frequency resolution…',type:'mc',o:['stays the same','halves (gets finer)','doubles (gets coarser)','depends on the window'],a:0,diag:[null,'Resolution is 1/T; sampling faster only extends the range.','Twice as many samples are spread over twice the frequency range.','The window changes peak shape, not bin spacing.'],why:'\\(\\Delta f = 1/T\\), independent of \\(f_s\\).'}),
  ()=>({q:'Why does a pure tone that is not an exact multiple of 1/T spread over several bins?',type:'mc',o:['Leakage: the record contains a non-whole number of cycles','Aliasing','Noise','The sampling rate is too low'],a:0,diag:[null,'Aliasing moves frequencies; it does not smear one tone across bins.','Noise adds a floor; it does not spread a clean tone.','Sampling rate sets the range, not the spreading.'],why:'The FFT assumes the record repeats; a partial cycle creates a jump that leaks energy into neighbouring bins. Windows reduce it.'})],
 lim:[{b:'Stationary signals',p:'The FFT assumes the signal statistics do not change during the record. For run-ups and transients use short-time FFTs (spectrograms) or order tracking.'},
  {b:'Amplitude accuracy',p:'With a Hann window, a tone between bins can read up to 15% low. Use a flat-top window when amplitudes matter.'},
  {b:'Noise needs averaging',p:'A single FFT of a noisy signal is itself noisy. Average several records (Welch\'s method) for a stable spectrum.'}],
 sum:['Nyquist: \\(f_s > 2f_{max}\\); \\(f_N = f_s/2\\).','Aliases fold about multiples of \\(f_s\\); filter before sampling.','Resolution \\(\\Delta f = 1/T\\); samples \\(N = f_sT\\).','Leakage: use a window (Hann by default).','Average to reduce noise.']};
}
