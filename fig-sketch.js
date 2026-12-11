/* Sketch-first tasks: one per chapter. The learner predicts a curve at a few points, then checks it. */
{
const M=FB.MINI,K=FB.SKETCH,R=Math.PI/180,add=(id,o)=>{(M[id]=M[id]||[]).push(K(o))};
const TAU=2*Math.PI,MF=(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2);

/* ---------- Engineering Mechanics ---------- */
add('forces',{after:2,id:'skR',title:'Your turn: sketch the resultant first',cap:'Two forces pull on one point. Before the curve appears, drag each handle to how big you think the resultant is when the angle between them is 0°, 45°, 90°, 135° and 180°. Think about the extremes first: side by side, and pulling against each other.',
 xs:[0,45,90,135,180],xr:[0,180],yr:[0,20],st:0.1,unit:'N',xt:[0,45,90,135,180],yt:[0,5,10,15,20],xl:'angle between them (°)',yl:'R (N)',lab:x=>x+'°',
 cases:[{n:'Two 10 N forces',f:a=>20*Math.cos(a*R/2),ok:'Side by side they add to 20 N; at right angles to √200 ≈ 14.1 N; head to head they cancel.',hint:'At 0° they simply add; at 180° they cancel exactly.'},
  {n:'A 10 N force and a 5 N force',f:a=>Math.sqrt(125+100*Math.cos(a*R)),ok:'From 15 N side by side down to 5 N opposed: unequal forces never cancel completely.',hint:'Opposed, the bigger one wins by the difference: 10 − 5 = 5 N.'}]});

add('moments',{after:3,id:'skM',title:'Your turn: sketch the moment as you tilt the pull',cap:'You pull on a spanner with 100 N, 0.3 m from the nut. Drag the handles to the moment you expect when the pull makes 0°, 30°, 60°, 90°, 120° and 150° with the handle. Only the perpendicular part of the pull turns the nut.',
 xs:[0,30,60,90,120,150],xr:[0,180],yr:[0,40],st:0.5,unit:'N·m',xt:[0,30,60,90,120,150,180],yt:[0,10,20,30,40],xl:'angle of pull (°)',yl:'M (N·m)',lab:x=>x+'°',
 cases:[{n:'100 N on a 0.3 m spanner',f:a=>30*Math.sin(a*R),ok:'Largest at 90°, zero when you pull along the handle: M = F r sin θ.',hint:'Pulling along the handle (0°) the line of action passes through the nut, so nothing turns.'},
  {n:'The same pull on a 0.2 m spanner',f:a=>20*Math.sin(a*R),ok:'Same shape, a third smaller: a shorter spanner means a smaller moment arm.',hint:'Every value scales with the spanner length.'}]});

add('friction',{after:3,id:'skF',title:'Your turn: sketch the friction as the slope tilts',cap:'A 10 kg block sits on a plank that you slowly tilt. Drag the handles to the friction force you expect at 0°, 10°, 20°, 30° and 40°. Ask at each angle: is it still holding (friction = whatever is needed), or sliding (friction = μk N)?',
 xs:[0,10,20,30,40],xr:[0,45],yr:[0,60],st:0.5,unit:'N',xt:[0,10,20,30,40],yt:[0,20,40,60],xl:'slope angle (°)',yl:'friction (N)',lab:x=>x+'°',
 cases:[{n:'μs = 0.5, μk = 0.4',f:t=>{const W=98.1,r=t*R;return Math.tan(r)<=0.5?W*Math.sin(r):0.4*W*Math.cos(r)},ok:'Friction rises with the pull until about 26.6°, then drops to μkN and falls as N shrinks.',hint:'Below the angle of repose, friction equals W sin θ; above it, the block slides and friction is μk W cos θ.'},
  {n:'μs = 0.3, μk = 0.2',f:t=>{const W=98.1,r=t*R;return Math.tan(r)<=0.3?W*Math.sin(r):0.2*W*Math.cos(r)},ok:'A slipperier surface lets go earlier, at about 16.7°, and the kinetic friction is lower.',hint:'tan θ = 0.3 at about 16.7°: beyond that it slides.'}]});

add('truss',{after:5,id:'skT',title:'Your turn: sketch the chord force against depth',cap:'The 9 m truss carries a load at mid-span. Drag the handles to the bottom-chord force you expect for depths of 1, 1.5, 2, 3 and 4 m. Use chord force ≈ M/h.',
 xs:[1,1.5,2,3,4],xr:[0.8,4.2],yr:[0,200],st:1,unit:'kN',xt:[1,2,3,4],yt:[0,50,100,150,200],xl:'truss depth h (m)',yl:'chord force (kN)',lab:x=>'h = '+x+' m',
 cases:[{n:'40 kN at mid-span (M = 90 kN·m)',f:h=>90/h,ok:'Halve the depth, double the force: F ≈ M/h.',hint:'M = 20 kN × 4.5 m = 90 kN·m, so F = 90/h.'},
  {n:'80 kN at mid-span (M = 180 kN·m)',f:h=>180/h,ok:'Double the load, double every chord force.',hint:'M = 40 × 4.5 = 180 kN·m, so F = 180/h.'}]});

add('frames',{after:4,id:'skS',title:'Your turn: sketch the strut force as its foot moves',cap:'A 10 kN load 1 m from the hinge; the strut meets the shelf at c from the wall. Drag the handles to the strut force you expect when its foot is 0.5, 1, 1.5, 2 and 3 m below the shelf. From moments about the hinge: F = P a ℓ / (c h).',
 xs:[0.5,1,1.5,2,3],xr:[0.3,3.2],yr:[0,40],st:0.5,unit:'kN',xt:[0.5,1,1.5,2,3],yt:[0,10,20,30,40],xl:'depth of strut foot h (m)',yl:'strut force (kN)',lab:x=>'h = '+x+' m',
 cases:[{n:'Strut meets the shelf 0.7 m out',f:h=>10*Math.hypot(0.7,h)/(0.7*h),ok:'A shallow strut works very hard; steepening it brings the force down towards P a / c.',hint:'At h = 0.5 m the strut is nearly flat and most of its force pushes uselessly into the wall.'},
  {n:'Strut meets the shelf under the load (1 m)',f:h=>10*Math.hypot(1,h)/h,ok:'Putting the strut under the load cuts the force everywhere.',hint:'With c = a the lever ratio is 1: F = P ℓ / h.'}]});

add('section',{after:4,id:'skI',title:'Your turn: sketch I against depth',cap:'A rectangular timber section, 100 mm wide. Drag the handles to the second moment of area you expect for depths of 100, 150, 200, 250 and 300 mm. Remember the cube.',
 xs:[100,150,200,250,300],xr:[80,320],yr:[0,500],st:1,unit:'×10⁶ mm⁴',xt:[100,200,300],yt:[0,100,200,300,400,500],xl:'depth h (mm)',yl:'I (×10⁶ mm⁴)',lab:x=>'h = '+x,
 cases:[{n:'Width b = 100 mm',f:h=>100*h**3/12/1e6,ok:'Triple the depth and I goes up 27 times: depth beats width.',hint:'I = bh³/12: doubling h multiplies I by 8.'},
  {n:'Width b = 200 mm',f:h=>200*h**3/12/1e6,ok:'Doubling the width only doubles I at every depth.',hint:'Width enters I to the first power only.'}]});

add('virtual',{after:6,id:'skQ',title:'Your turn: sketch how hard Q must push',cap:'The linkage lifts a 500 N load. Drag the handles to the force Q you expect at θ = 10°, 20°, 30°, 45° and 60°, using Q = (P/2) cot θ.',
 xs:[10,20,30,45,60],xr:[5,65],yr:[0,1500],st:10,unit:'N',xt:[10,20,30,45,60],yt:[0,500,1000,1500],xl:'linkage angle θ (°)',yl:'Q (N)',lab:x=>x+'°',
 cases:[{n:'Load P = 500 N',f:t=>250/Math.tan(t*R),ok:'Near flat, Q is enormous: that is why a scissor jack is hardest to start.',hint:'cot 10° ≈ 5.7, so Q ≈ 1400 N; cot 45° = 1, so Q = 250 N.'},
  {n:'Load P = 250 N',f:t=>125/Math.tan(t*R),ok:'Halve the load and every Q halves; the shape is set by cot θ.',hint:'Q = 125 cot θ.'}]});

add('kinematics',{after:4,id:'skP',title:'Your turn: sketch the flight path',cap:'A ball leaves the ground at 20 m/s. Drag the handles to its height at 10, 20, 30 and 40 m downrange (below zero means it has already landed and the path would continue below ground level). Use y = x tan θ − g x² / (2 v₀² cos² θ).',
 xs:[0,10,20,30,40],xr:[0,42],yr:[-10,25],st:0.1,unit:'m',v0:0,xt:[0,10,20,30,40],yt:[-10,0,10,20],xl:'x (m)',yl:'height (m)',lab:x=>'x = '+x+' m',
 cases:[{n:'Launched at 45°',f:x=>x-9.81*x*x/400,ok:'Range about 40.8 m, highest point 10.2 m at mid-range: a parabola.',hint:'At 45° the range is v₀²/g ≈ 40.8 m, so the height at 40 m is almost zero.'},
  {n:'Launched at 30°',f:x=>x*Math.tan(30*R)-9.81*x*x/(2*400*0.75),ok:'Flatter and shorter: it lands at about 35.3 m, the same spot as a 60° launch.',hint:'At 30° the range is v₀² sin 60° / g ≈ 35.3 m, so at 40 m it would be below ground.'}]});

add('energy',{after:4,id:'skE',title:'Your turn: sketch the kinetic energy up the ramp',cap:'The spring launches the 1 kg block with 20 J up a 30° ramp. Drag the handles to its kinetic energy after 0, 1, 2, 3 and 4 m. Every metre costs mg sin θ in height and μmg cos θ in heat.',
 xs:[0,1,2,3,4],xr:[0,4.2],yr:[0,25],st:0.1,unit:'J',xt:[0,1,2,3,4],yt:[0,5,10,15,20,25],xl:'distance up the ramp (m)',yl:'kinetic energy (J)',lab:x=>x+' m',
 cases:[{n:'μ = 0.1',f:s=>Math.max(0,20-s*9.81*(0.5+0.1*Math.cos(30*R))),ok:'It falls in a straight line, about 5.75 J per metre, and the block stops at about 3.5 m.',hint:'Energy used per metre: 9.81 × (0.5 + 0.1 × 0.866) ≈ 5.75 J. Once it reaches zero, it stays zero.'},
  {n:'μ = 0.3',f:s=>Math.max(0,20-s*9.81*(0.5+0.3*Math.cos(30*R))),ok:'More friction, steeper line: it stops at about 2.7 m.',hint:'Energy used per metre: 9.81 × (0.5 + 0.3 × 0.866) ≈ 7.45 J.'}]});

/* ---------- Strength of Materials ---------- */
add('tensile',{after:1,id:'skD',title:'Your turn: sketch the stretch',cap:'A 2 m rod with a 100 mm² cross-section hangs a load. Drag the handles to the extension you expect at 0, 5, 10, 15 and 20 kN, using δ = PL/AE. All of these stay below yield.',
 xs:[0,5,10,15,20],xr:[0,21],yr:[0,6],st:0.05,unit:'mm',xt:[0,5,10,15,20],yt:[0,2,4,6],xl:'load (kN)',yl:'extension (mm)',lab:x=>x+' kN',
 cases:[{n:'Steel, E = 200 GPa',f:P=>P*1000*2000/(100*200000),ok:'A straight line: 0.1 mm per kN for this rod.',hint:'δ = 10 000 N × 2000 mm / (100 mm² × 200 000 MPa) = 1 mm at 10 kN.'},
  {n:'Aluminium, E = 70 GPa',f:P=>P*1000*2000/(100*70000),ok:'Same loads, almost three times the stretch: aluminium is about a third as stiff.',hint:'200/70 ≈ 2.86 times the steel values.'}]});

add('thermal',{after:3,id:'skTh',title:'Your turn: sketch the stress as it warms',cap:'A 10 m steel bar (E = 200 GPa, α = 12 × 10⁻⁶ /°C) between two walls. Drag the handles to the compressive stress you expect after warming by 0, 20, 40, 60 and 80 °C.',
 xs:[0,20,40,60,80],xr:[0,85],yr:[0,200],st:1,unit:'MPa',xt:[0,20,40,60,80],yt:[0,50,100,150,200],xl:'temperature rise (°C)',yl:'stress (MPa)',lab:x=>'+'+x+' °C',
 cases:[{n:'A 2 mm gap at one end',f:t=>Math.max(0,200000*(12e-6*t*10000-2)/10000),ok:'Nothing until the gap closes (at about 17 °C), then a steady 2.4 MPa per degree.',hint:'Free growth is 0.12 mm per degree, so the 2 mm gap closes at about 16.7 °C.'},
  {n:'No gap: both ends fixed',f:t=>200000*12e-6*t,ok:'Straight from zero: E α ΔT, 2.4 MPa per degree, whatever the length.',hint:'σ = E α ΔT = 200 000 × 12 × 10⁻⁶ × ΔT.'}]});

add('shear',{after:3,id:'skV',title:'Your turn: sketch the shear stress across the depth',cap:'A 150 × 300 mm rectangular beam. Drag the handles to the shear stress you expect at the top face, a quarter of the way down, the neutral axis, three quarters down and the bottom face.',
 xs:[-150,-75,0,75,150],xr:[-160,160],yr:[0,5],st:0.05,unit:'MPa',xt:[-150,-75,0,75,150],yt:[0,1,2,3,4,5],xl:'height from the neutral axis (mm)',yl:'τ (MPa)',lab:x=>'y = '+x,
 cases:[{n:'Shear force V = 60 kN',f:y=>6*60000/(150*300**3)*(150*150-y*y),ok:'A parabola: zero at both faces, 1.5 × V/A = 2 MPa at the neutral axis.',hint:'The faces are free, so τ = 0 there; the peak is 1.5 V/A at mid-depth.'},
  {n:'Shear force V = 120 kN',f:y=>6*120000/(150*300**3)*(150*150-y*y),ok:'Double the shear force, double every value: still a parabola.',hint:'Peak = 1.5 × 120 000 / 45 000 = 4 MPa.'}]});

add('torsion',{after:2,id:'skTo',title:'Your turn: sketch the stress across the shaft',cap:'A solid 80 mm steel shaft carries a torque. Drag the handles to the shear stress you expect at radius 0, 10, 20, 30 and 40 mm.',
 xs:[0,10,20,30,40],xr:[0,42],yr:[0,120],st:0.5,unit:'MPa',xt:[0,10,20,30,40],yt:[0,40,80,120],xl:'radius r (mm)',yl:'τ (MPa)',lab:x=>'r = '+x,
 cases:[{n:'T = 5 kN·m',f:r=>5e6*r/(Math.PI*80**4/32),ok:'A straight line from zero at the centre to about 50 MPa at the surface: τ = Tr/J.',hint:'τ grows linearly with r; at the surface τ = 16T/(πd³) ≈ 49.7 MPa.'},
  {n:'T = 10 kN·m',f:r=>10e6*r/(Math.PI*80**4/32),ok:'Twice the torque, twice the stress at every radius.',hint:'Double every value of the first case.'}]});

add('deflection',{after:3,id:'skY',title:'Your turn: sketch the deflected shape',cap:'Drag the handles to the deflection you expect at five points along the beam (EI = 20 000 kN·m², downwards negative). Fix the supports first: what must the deflection be there?',
 xs:[0,1.5,3,4.5,6],xr:[0,6],yr:[-8,1],st:0.05,unit:'mm',xt:[0,1.5,3,4.5,6],yt:[-8,-6,-4,-2,0],xl:'x (m)',yl:'deflection (mm)',lab:x=>'x = '+x+' m',
 cases:[{n:'6 m simply supported beam, 20 kN at mid-span',f:x=>{const a=Math.min(x,6-x);return -20*a*(3*36-4*a*a)/(48*20000)*1000},ok:'Zero at both supports, largest at mid-span: PL³/48EI = 4.5 mm.',hint:'Pins and rollers can’t move. The sag at mid-span is PL³/48EI.'},
  {n:'6 m cantilever, 2 kN at the tip',f:x=>-2*x*x*(18-x)/(6*20000)*1000,ok:'Zero and flat at the wall, largest at the tip: PL³/3EI = 7.2 mm.',hint:'At a fixed end both the deflection and the slope are zero; the tip moves most.'}]});

add('buckling',{after:3,id:'skB',title:'Your turn: sketch the buckling load against length',cap:'A 60 mm solid steel bar used as a column. Drag the handles to the Euler load you expect for lengths of 2, 2.5, 3, 3.5 and 4 m. It is 140 kN at 3 m, pinned at both ends.',
 xs:[2,2.5,3,3.5,4],xr:[1.8,4.2],yr:[0,400],st:1,unit:'kN',xt:[2,2.5,3,3.5,4],yt:[0,100,200,300,400],xl:'length L (m)',yl:'Pcr (kN)',lab:x=>'L = '+x+' m',
 cases:[{n:'Pinned at both ends',f:L=>139.5*9/(L*L),ok:'Pcr ∝ 1/L²: the 2 m column takes 2.25 times the 3 m one.',hint:'Scale 140 kN by (3/L)².'},
  {n:'Fixed at the base, free at the top (flagpole)',f:L=>139.5*9/(4*L*L),ok:'K = 2 doubles the effective length, so every load is a quarter of the pinned value.',hint:'Effective length 2L: divide each pinned value by 4.'}]});

add('thin',{after:3,id:'skH',title:'Your turn: sketch the wall stress against thickness',cap:'A 1 m diameter vessel at 2 MPa. Drag the handles to the stress you expect for wall thicknesses of 5, 10, 15, 20 and 25 mm.',
 xs:[5,10,15,20,25],xr:[4,26],yr:[0,250],st:1,unit:'MPa',xt:[5,10,15,20,25],yt:[0,50,100,150,200,250],xl:'wall thickness t (mm)',yl:'stress (MPa)',lab:x=>'t = '+x,
 cases:[{n:'Cylinder: hoop stress',f:t=>2*1000/(2*t),ok:'σh = pd/2t: halve the wall and the stress doubles.',hint:'pd/2t = 1000/t MPa here.'},
  {n:'Sphere (or the cylinder’s longitudinal stress)',f:t=>2*1000/(4*t),ok:'pd/4t: exactly half the cylinder’s hoop stress, which is why spheres need half the wall.',hint:'pd/4t = 500/t MPa here.'}]});

/* ---------- Vibrations ---------- */
add('rayleigh',{after:5,id:'skRy',title:'Your turn: sketch the frequency as the tip mass grows',cap:'A 1 m cantilever (EI = 200 N·m², k = 3EI/L³ = 600 N/m). Drag the handles to the natural frequency you expect for tip masses of 0, 0.5, 1, 1.5 and 2 kg, using the effective mass M + (33/140)m_b.',
 xs:[0,0.5,1,1.5,2],xr:[0,2.1],yr:[0,8],st:0.05,unit:'Hz',xt:[0,0.5,1,1.5,2],yt:[0,2,4,6,8],xl:'tip mass M (kg)',yl:'fₙ (Hz)',lab:x=>'M = '+x+' kg',
 cases:[{n:'Beam mass 2 kg',f:M=>Math.sqrt(600/(M+33/140*2))/TAU,ok:'Even with no tip mass the beam has a frequency (5.7 Hz), set by its own effective mass of 0.47 kg.',hint:'At M = 0 only the beam’s effective mass, 33/140 × 2 ≈ 0.47 kg, vibrates.'},
  {n:'Beam mass 6 kg',f:M=>Math.sqrt(600/(M+33/140*6))/TAU,ok:'A heavier beam lowers every frequency, most of all when the tip mass is small.',hint:'Effective beam mass: 33/140 × 6 ≈ 1.41 kg.'}]});

add('unbalance',{after:4,id:'skU',title:'Your turn: sketch the unbalance response first',cap:'Drag the handles to MX/(m₀e) at r = 0.5, 1, 1.5, 2 and 3. Landmarks: it starts near zero, peaks near 1/(2ζ) at resonance, and settles towards 1 at high speed.',
 xs:[0.5,1,1.5,2,3],xr:[0,3.2],yr:[0,6],st:0.05,unit:'',xt:[0,1,2,3],yt:[0,1,2,3,4,5,6],xl:'speed ratio r',yl:'MX/(m₀e)',lab:x=>'r = '+x,
 cases:[{n:'ζ = 0.1',f:r=>r*r*MF(r,0.1),ok:'Unlike forced vibration, it starts at zero and settles to 1, not to zero.',hint:'At high speed the machine orbits the combined centre of mass: MX → m₀e.'},
  {n:'ζ = 0.3',f:r=>r*r*MF(r,0.3),ok:'More damping flattens the peak to about 1.7 but hardly changes the high-speed value.',hint:'Peak ≈ 1/(2ζ) ≈ 1.7; far above resonance it still tends to 1.'}]});

add('twodof',{after:5,id:'skK',title:'Your turn: sketch both frequencies as the coupling stiffens',cap:'Two 1 kg masses, each tied to a wall by a 1000 N/m spring, joined by a coupling spring k₂. Drag the handles to the frequency you expect for k₂ = 0, 250, 500, 750 and 1000 N/m. Think about how each mode uses the coupling spring.',
 xs:[0,250,500,750,1000],xr:[0,1050],yr:[0,10],st:0.05,unit:'Hz',xt:[0,250,500,750,1000],yt:[0,2,4,6,8,10],xl:'coupling stiffness k₂ (N/m)',yl:'frequency (Hz)',lab:x=>'k₂ = '+x,
 cases:[{n:'Mode 1: masses moving together',f:k=>Math.sqrt(1000)/TAU,ok:'A flat line at 5.03 Hz: moving together, the coupling spring is never stretched.',hint:'In mode 1 both masses move identically, so k₂ does nothing.'},
  {n:'Mode 2: masses moving against each other',f:k=>Math.sqrt(1000+2*k)/TAU,ok:'It rises with k₂: moving apart stretches the coupling spring twice as much.',hint:'ω² = (k₁ + 2k₂)/m in the opposed mode.'}]});

add('absorber',{after:3,id:'skA',title:'Your turn: sketch the machine’s response with an absorber',cap:'An undamped absorber is tuned to the machine’s natural frequency. Drag the handles to the machine’s amplitude (× static deflection) at r = 0.5, 0.8, 1, 1.2 and 1.5. Remember the notch, and the two new peaks either side.',
 xs:[0.5,0.8,1,1.2,1.5],xr:[0.3,1.7],yr:[0,10],st:0.05,unit:'',xt:[0.5,1,1.5],yt:[0,2,4,6,8,10],xl:'speed ratio r',yl:'X₁/(F₀/k)',lab:x=>'r = '+x,
 cases:[{n:'Mass ratio μ = 0.1',f:r=>Math.min(10.5,Math.abs((1-r*r)/((1-r*r)*(1.1-r*r)-0.1))),ok:'Zero exactly at r = 1, with tall peaks close by at about r = 0.85 and 1.17.',hint:'At r = 1 the machine stands still; the two new resonances sit just either side.'},
  {n:'Mass ratio μ = 0.3',f:r=>Math.min(10.5,Math.abs((1-r*r)/((1-r*r)*(1.3-r*r)-0.3))),ok:'A bigger absorber pushes the peaks further apart (about r = 0.76 and 1.31), widening the calm band.',hint:'With μ = 0.3 the upper peak moves beyond r = 1.2, so that point is much calmer, but the lower peak (r ≈ 0.76) now sits close to r = 0.8.'}]});

add('modes',{after:3,id:'skN',title:'Your turn: sketch the frequencies of the first five modes',cap:'Drag the handles to the frequency you expect for modes 1 to 5. Strings go with n; simply supported beams go with n².',
 xs:[1,2,3,4,5],xr:[0.8,5.2],yr:[0,420],st:1,unit:'Hz',xt:[1,2,3,4,5],yt:[0,100,200,300,400],xl:'mode number n',yl:'frequency (Hz)',lab:x=>'n = '+x,
 cases:[{n:'A string with f₁ = 50 Hz',f:n=>50*n,ok:'50, 100, 150, 200, 250: harmonics, which is why strings sound musical.',hint:'fₙ = n f₁ for a string.'},
  {n:'A simply supported beam with f₁ = 15.7 Hz',f:n=>15.7*n*n,ok:'15.7, 63, 141, 251, 393: spread out with n², which is why a struck bar clangs.',hint:'fₙ = n² f₁ for a simply supported beam.'}]});

add('fft',{after:3,id:'skAl',title:'Your turn: where will each tone appear?',cap:'A logger samples a pure tone. Drag the handles to the frequency the spectrum will show for true tones of 50, 100, 150, 200 and 250 Hz. Anything above half the sampling rate folds back below it.',
 xs:[50,100,150,200,250],xr:[30,270],yr:[0,120],st:1,unit:'Hz',xt:[50,100,150,200,250],yt:[0,25,50,75,100],xl:'true frequency (Hz)',yl:'apparent frequency (Hz)',lab:x=>x+' Hz',
 cases:[{n:'Sampling at 200 Hz (Nyquist 100 Hz)',f:x=>{const r=((x%200)+200)%200;return r>100?200-r:r},ok:'Up to 100 Hz it is honest; then it folds: 150 Hz shows as 50, 200 Hz as 0, 250 Hz as 50.',hint:'Above Nyquist the apparent frequency is |f − k fs| for the nearest multiple of fs.'},
  {n:'Sampling at 150 Hz (Nyquist 75 Hz)',f:x=>{const r=((x%150)+150)%150;return r>75?150-r:r},ok:'With a slower logger even 100 Hz is aliased, to 50 Hz.',hint:'Nyquist is now 75 Hz: 100 Hz folds to 150 − 100 = 50 Hz.'}]});
}
