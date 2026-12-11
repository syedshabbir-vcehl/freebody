/* Chapter relationships and further reading, shared by the app (app.js) and the build (bending pilot). */
(function(G){
const HS=['R. C. Hibbeler','Engineering Mechanics: Statics'],HD=['R. C. Hibbeler','Engineering Mechanics: Dynamics'],
 BJ=['F. P. Beer & E. R. Johnston','Vector Mechanics for Engineers'],MK=['J. L. Meriam & L. G. Kraige','Engineering Mechanics'],
 GG=['J. M. Gere & B. J. Goodno','Mechanics of Materials'],HM=['R. C. Hibbeler','Mechanics of Materials'],
 BM=['F. P. Beer, E. R. Johnston & J. T. DeWolf','Mechanics of Materials'],TG=['S. P. Timoshenko & J. M. Gere','Theory of Elastic Stability'],
 RA=['S. S. Rao','Mechanical Vibrations'],TH=['W. T. Thomson & M. D. Dahleh','Theory of Vibration with Applications'],
 IN=['D. J. Inman','Engineering Vibration'],DH=['J. P. Den Hartog','Mechanical Vibrations'],
 BR=['A. Brandt','Noise and Vibration Analysis'],EW=['D. J. Ewins','Modal Testing: Theory, Practice and Application'];
const r=(b,t)=>[b[0],b[1],t];
G.FB_REL={
 forces:{pre:[],next:['moments','fbd','tensile'],read:[r(HS,'force vectors and resultants'),r(MK,'force systems')]},
 moments:{pre:['forces'],next:['fbd','beam','section'],read:[r(HS,'moments and equilibrium of a rigid body'),r(BJ,'rigid bodies: equivalent systems of forces')]},
 fbd:{pre:['forces','moments'],next:['friction','truss','beam'],read:[r(HS,'equilibrium of a rigid body'),r(MK,'equilibrium')]},
 friction:{pre:['fbd'],next:['frames','energy'],read:[r(HS,'friction, including wedges and belts'),r(BJ,'friction')]},
 truss:{pre:['fbd'],next:['frames','virtual'],read:[r(HS,'structural analysis: trusses'),r(MK,'structures')]},
 frames:{pre:['truss','fbd'],next:['virtual'],read:[r(HS,'structural analysis: frames and machines'),r(BJ,'analysis of structures')]},
 section:{pre:['moments'],next:['bending','buckling'],read:[r(HS,'centre of gravity, centroid and moments of inertia'),r(BJ,'distributed forces: moments of inertia')]},
 virtual:{pre:['frames'],next:['energy','rayleigh'],read:[r(HS,'virtual work'),r(MK,'virtual work')]},
 kinematics:{pre:[],next:['kinetics','energy','sdof'],read:[r(HD,'kinematics of a particle'),r(MK,'kinematics of particles')]},
 kinetics:{pre:['kinematics','fbd','section'],next:['energy','impact','sdof'],read:[r(HD,'planar kinetics of a rigid body: force and acceleration'),r(MK,'plane kinetics of rigid bodies')]},
 energy:{pre:['kinematics','kinetics'],next:['impact','sdof','rayleigh'],read:[r(HD,'work and energy; impulse and momentum'),r(BJ,'kinetics of particles: energy and momentum methods')]},
 impact:{pre:['kinetics','energy'],next:['transient','sdof'],read:[r(HD,'impulse and momentum; impact'),r(MK,'impulse and momentum')]},
 tensile:{pre:['forces'],next:['thermal','torsion','thin'],read:[r(GG,'tension, compression and shear'),r(HM,'stress, strain and mechanical properties')]},
 thermal:{pre:['tensile'],next:['thin'],read:[r(GG,'statically indeterminate axial members and thermal effects'),r(HM,'axial load: thermal stress')]},
 beam:{pre:['moments','fbd'],next:['bending','shear','deflection'],read:[r(GG,'shear forces and bending moments'),r(HM,'bending: shear and moment diagrams')]},
 bending:{pre:['beam','section'],next:['shear','deflection','mohr'],read:[r(GG,'stresses in beams'),r(BM,'pure bending')]},
 shear:{pre:['bending'],next:['mohr'],read:[r(GG,'shear stresses in beams'),r(HM,'transverse shear')]},
 torsion:{pre:['tensile'],next:['mohr','thin'],read:[r(GG,'torsion'),r(HM,'torsion')]},
 mohr:{pre:['bending','torsion'],next:['combined','thin'],read:[r(GG,'analysis of stress and strain'),r(HM,'stress transformation')]},
 combined:{pre:['mohr','bending','torsion'],next:['fatigue'],read:[r(GG,'combined loadings; stress concentrations'),r(HM,'combined loadings and stress concentrations')]},
 deflection:{pre:['bending'],next:['indet','buckling','rayleigh'],read:[r(GG,'deflections of beams'),r(HM,'deflection of beams and shafts')]},
 indet:{pre:['deflection','beam'],next:['buckling'],read:[r(GG,'statically indeterminate beams; energy methods'),r(HM,'statically indeterminate beams and shafts; energy methods (Castigliano)')]},
 buckling:{pre:['section','deflection'],next:[],read:[r(GG,'columns'),r(TG,'buckling of bars')]},
 thin:{pre:['tensile','mohr'],next:['fatigue'],read:[r(GG,'pressure vessels; strain energy'),r(HM,'thin-walled pressure vessels; energy methods')]},
 fatigue:{pre:['tensile','combined'],next:[],read:[r(['R. G. Budynas & J. K. Nisbett','Shigley’s Mechanical Engineering Design'],'fatigue failure resulting from variable loading'),r(['N. E. Dowling','Mechanical Behavior of Materials'],'fatigue of materials: stress-based approach')]},
 sdof:{pre:['kinematics','energy'],next:['forced','rayleigh','fft'],read:[r(RA,'free vibration of single-degree-of-freedom systems'),r(IN,'introduction to vibration and the free response')]},
 forced:{pre:['sdof'],next:['transient','unbalance','twodof'],read:[r(RA,'harmonically excited vibration'),r(TH,'harmonically excited vibration')]},
 transient:{pre:['sdof','forced'],next:['fft'],read:[r(RA,'vibration under general forcing conditions'),r(['A. K. Chopra','Dynamics of Structures'],'response to impulsive excitation; response spectra')]},
 rayleigh:{pre:['sdof','deflection'],next:['modes'],read:[r(RA,'Rayleigh’s energy method'),r(TH,'Rayleigh’s method')]},
 unbalance:{pre:['forced'],next:['absorber'],read:[r(RA,'response to rotating unbalance'),r(DH,'forced vibration and rotating machinery')]},
 twodof:{pre:['forced'],next:['absorber','mdof','modes'],read:[r(RA,'two-degree-of-freedom systems'),r(IN,'multiple-degree-of-freedom systems')]},
 absorber:{pre:['twodof'],next:[],read:[r(DH,'the dynamic vibration absorber'),r(RA,'vibration control: absorbers')]},
 mdof:{pre:['twodof'],next:['modes','frf'],read:[r(['A. K. Chopra','Dynamics of Structures'],'multi-degree-of-freedom systems; modal analysis'),r(RA,'multidegree-of-freedom systems; determination of natural frequencies and mode shapes')]},
 modes:{pre:['twodof','rayleigh'],next:['fft'],read:[r(RA,'continuous systems'),r(IN,'distributed-parameter systems')]},
 fft:{pre:['sdof','forced'],next:['frf'],read:[r(BR,'frequency analysis and the DFT'),r(EW,'signal processing for modal testing')]}
 ,frf:{pre:['fft','mdof'],next:[],read:[r(EW,'FRFs, modal analysis and modal parameter extraction'),r(['R. Brincker & C. Ventura','Introduction to Operational Modal Analysis'],'operational modal analysis')]}
};
})(typeof window!=='undefined'?window:globalThis);
